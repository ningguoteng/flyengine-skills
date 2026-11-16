import http from 'node:http'
import https from 'node:https'
import { lookup } from 'node:dns/promises'
import { BlockList, isIP } from 'node:net'
import { performance } from 'node:perf_hooks'
import { brotliDecompressSync, gunzipSync, inflateSync } from 'node:zlib'
import { cookieMetadata } from './security.mjs'

const blockedIpv4 = new BlockList()
const blockedIpv6 = new BlockList()
for (const [address, prefix] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
  ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
  ['192.168.0.0', 16], ['192.88.99.0', 24], ['198.18.0.0', 15], ['198.51.100.0', 24], ['203.0.113.0', 24],
  ['224.0.0.0', 4], ['240.0.0.0', 4],
]) blockedIpv4.addSubnet(address, prefix, 'ipv4')
for (const [address, prefix] of [
  ['::', 96], ['::ffff:0:0', 96], ['64:ff9b::', 96], ['64:ff9b:1::', 48],
  ['100::', 64], ['2001::', 23], ['2001:db8::', 32], ['2002::', 16],
  ['fc00::', 7], ['fe80::', 10], ['ff00::', 8],
]) blockedIpv6.addSubnet(address, prefix, 'ipv6')

export function normalizeUrl(input, base) {
  const value = base || /^[a-z][a-z\d+.-]*:/i.test(input) ? input : `https://${input}`
  const url = new URL(value, base)
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('仅支持 HTTP 和 HTTPS 网址')
  if (url.username || url.password) throw new Error('网址不能包含登录凭据')
  url.hash = ''
  return url.href
}

export function isPublicAddress(address) {
  const family = isIP(address)
  if (!family) return false
  if (family === 6 && !/^[23][0-9a-f]{3}:/i.test(address)) return false
  if (family === 4) return !blockedIpv4.check(address, 'ipv4')
  return !blockedIpv6.check(address, 'ipv6')
}

async function resolveAddresses(hostname, signal) {
  signal.throwIfAborted()
  return await new Promise((resolve, reject) => {
    const abort = () => reject(signal.reason)
    signal.addEventListener('abort', abort, { once: true })
    lookup(hostname, { all: true }).then(resolve, reject).finally(() => {
      signal.removeEventListener('abort', abort)
    })
  })
}

function decodeBody(buffer, headers, maxBytes) {
  const encoding = String(headers['content-encoding'] ?? '').toLowerCase()
  let decoded = buffer
  const options = { maxOutputLength: maxBytes }
  if (encoding === 'gzip') decoded = gunzipSync(buffer, options)
  else if (encoding === 'br') decoded = brotliDecompressSync(buffer, options)
  else if (encoding === 'deflate') decoded = inflateSync(buffer, options)
  else if (encoding && encoding !== 'identity') throw new Error(`不支持的压缩编码 ${encoding}`)
  const charset = /charset\s*=\s*["']?([^\s;"']+)/i.exec(String(headers['content-type'] ?? ''))?.[1]
  const head = decoded.subarray(0, 2048).toString('ascii')
  const htmlCharset = /<meta[^>]+charset\s*=\s*["']?([^\s;"'/>]+)/i.exec(head)?.[1]
  return new TextDecoder(charset ?? htmlCharset ?? 'utf-8').decode(decoded)
}

async function requestOnce(url, options) {
  const hostname = url.hostname.replace(/^\[|\]$/g, '')
  const records = await resolveAddresses(hostname, options.signal)
  options.signal.throwIfAborted()
  if (!records.length) throw new Error('域名未解析到地址')
  if (!options.allowLocal && records.some(record => !isPublicAddress(record.address))) {
    throw new Error('仅允许访问公开网络地址')
  }
  const record = records[0]
  const start = performance.now()
  return await new Promise((resolve, reject) => {
    const transport = url.protocol === 'https:' ? https : http
    const request = transport.get(url, {
      agent: false,
      signal: options.signal,
      headers: {
        'user-agent': 'FlyengineWebsiteAudit/0.1 (+website-audit)',
        accept: 'text/html,application/xml,text/xml,text/plain;q=0.9,*/*;q=0.1',
        'accept-encoding': 'identity',
      },
      lookup(_hostname, lookupOptions, callback) {
        if (lookupOptions.all) callback(null, [record])
        else callback(null, record.address, record.family)
      },
    }, response => {
      const headers = { ...response.headers }
      const cookies = cookieMetadata(headers['set-cookie'] ?? [])
      delete headers['set-cookie']
      const xRobotsTags = []
      for (let index = 0; index < response.rawHeaders.length; index += 2) {
        if (response.rawHeaders[index].toLowerCase() === 'x-robots-tag') {
          xRobotsTags.push(response.rawHeaders[index + 1])
        }
      }
      const status = response.statusCode ?? 0
      const certificate = response.socket.getPeerCertificate?.()
      const tls = url.protocol === 'https:' ? {
        authorized: response.socket.authorized === true,
        validFrom: certificate?.valid_from,
        validTo: certificate?.valid_to,
      } : null
      const headerMs = Math.round(performance.now() - start)
      if ([301, 302, 303, 307, 308].includes(status) && headers.location) {
        response.destroy()
        resolve({ status, headers, text: '', tls, headerMs, bytes: 0, cookies })
        return
      }
      const chunks = []
      let bytes = 0
      response.on('data', chunk => {
        bytes += chunk.length
        if (bytes > options.maxBytes) {
          response.destroy(new Error('响应超过 2 MiB 限制'))
          return
        }
        chunks.push(chunk)
      })
      response.on('error', reject)
      response.on('end', () => {
        try {
          const text = decodeBody(Buffer.concat(chunks), headers, options.maxBytes)
          resolve({ status, headers, text, tls, headerMs, bytes, xRobotsTags, cookies })
        } catch (error) {
          reject(error)
        }
      })
    })
    request.on('error', reject)
  })
}

export async function fetchDocument(input, options = {}) {
  const started = performance.now()
  const redirects = []
  const visited = new Set()
  let current = input
  const timeout = AbortSignal.timeout(options.timeoutMs ?? 15000)
  const signal = options.signal ? AbortSignal.any([timeout, options.signal]) : timeout
  try {
    for (let step = 0; step <= 5; step += 1) {
      current = normalizeUrl(current)
      if (visited.has(current)) throw new Error('重定向循环')
      visited.add(current)
      signal.throwIfAborted()
      const response = await requestOnce(new URL(current), {
        signal,
        maxBytes: 2 * 1024 * 1024,
        allowLocal: options.allowLocal === true,
      })
      redirects.push({ url: current, status: response.status })
      if ([301, 302, 303, 307, 308].includes(response.status) && response.headers.location) {
        current = normalizeUrl(response.headers.location, current)
        continue
      }
      return {
        requestedUrl: input,
        finalUrl: current,
        ...response,
        redirects,
        elapsedMs: Math.round(performance.now() - started),
        error: null,
      }
    }
    throw new Error('重定向超过五次')
  } catch (error) {
    return {
      requestedUrl: input,
      finalUrl: current,
      redirects,
      status: null,
      text: '',
      headers: {},
      elapsedMs: Math.round(performance.now() - started),
      error: `${error.code ?? error.name}: ${error.message}`,
    }
  }
}

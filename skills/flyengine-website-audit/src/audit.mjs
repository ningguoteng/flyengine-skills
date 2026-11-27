import { randomUUID } from 'node:crypto'
import { XMLParser, XMLValidator } from 'fast-xml-parser'
import { fetchDocument, normalizeUrl } from './http.mjs'
import { parsePage, pageChecks } from './page.mjs'
import { robotsChecks } from './robots.mjs'
import { searchChecks } from './search-checks.mjs'
import { securityChecks, upgradeCheck } from './security.mjs'
import { staticChecks } from './static-page.mjs'
import { llmsEvidence, contentChecks } from './content.mjs'
import { consolidateChecks } from './consolidate.mjs'
import { experienceChecks } from './experience.mjs'

export const VERSION = '0.13.0'
export const UNAVAILABLE = [
  '浏览器渲染、电脑与手机截图、遮挡与移动适配',
  'Core Web Vitals 与真实用户性能数据',
  '资源请求级性能分析和完整死链扫描',
  '除通用及 Googlebot 以外的爬虫规则、缓存与错误恢复行为、完整索引指令及实际收录',
  'Microdata/RDFa 与完整 Schema 类型、属性、实体一致性校验',
  'AI 实际品牌提及与引用、网站完整综合评分',
]

function summarizeResponse(response) {
  const { text, ...metadata } = response
  return metadata
}

function isHtml(response) {
  const contentType = String(response.headers['content-type'] ?? '')
  if (contentType) return /(?:text\/html|application\/xhtml\+xml)/i.test(contentType)
  return /^\s*(?:<!doctype\s+html|<html)/i.test(response.text)
}

function fileCheck(response, id, title, inspect) {
  const check = { id, pageUrl: response.requestedUrl, title, recommendation: '' }
  if (response.error) return { ...check, status: 'unverified', evidence: response.error }
  if (response.status === 404 || response.status === 410) {
    return { ...check, status: 'advice', evidence: `HTTP ${response.status}，未找到文件`, recommendation: '根据网站用途评估补充。' }
  }
  if (response.status < 200 || response.status >= 300) {
    return { ...check, status: 'unverified', evidence: `HTTP ${response.status}，文件不可读取` }
  }
  if (isHtml(response) || !response.text.trim()) {
    return { ...check, status: 'issue', evidence: '返回 HTML 或空内容，未取得预期文件', recommendation: '检查文件路由，避免返回首页或错误页。' }
  }
  return { ...check, ...inspect(response.text) }
}

export function inspectSitemap(text) {
  if (/<!DOCTYPE|<!ENTITY/i.test(text)) return { status: 'unverified', evidence: '文件包含 DTD 或实体声明，本版不解析此类 XML' }
  const validation = XMLValidator.validate(text)
  if (validation !== true) return { status: 'issue', evidence: validation.err }
  const parser = new XMLParser({ processEntities: false, parseTagValue: false, removeNSPrefix: true })
  const parsed = parser.parse(text)
  const root = parsed.urlset ?? parsed.sitemapindex
  if (!root || typeof root !== 'object') return { status: 'issue', evidence: '未识别到有效 urlset 或 sitemapindex' }
  const items = root.url ?? root.sitemap ?? []
  const entries = [items].flat().filter(Boolean)
  return {
    status: 'pass',
    evidence: {
      type: parsed.urlset ? 'urlset' : 'sitemapindex',
      count: entries.length,
      sample: entries.slice(0, 20).map(item => item.loc ?? null),
      scope: '仅验证 XML 和根结构，条目有效性及目标可达性待检测',
    },
  }
}

export async function auditWebsite(input, options = {}) {
  if ((options.maxPages !== undefined && options.maxPages !== 1) || options.extraPages?.length) {
    throw new Error('第一版仅检测首页，不支持内页检测')
  }
  const url = new URL(normalizeUrl(input)).origin + '/'
  const startedAt = new Date().toISOString()
  const signal = AbortSignal.timeout(options.deadlineMs ?? 90000)
  const requestOptions = { signal, timeoutMs: options.timeoutMs, allowLocal: options.allowLocal }
  const progress = options.progress ?? (() => {})
  progress(`正在读取网站首页 ${url}`)
  const response = await fetchDocument(url, requestOptions)
  const page = { ...summarizeResponse(response), parsed: null }
  if (!response.error && response.status >= 200 && response.status < 300 && isHtml(response)) {
    page.parsed = parsePage(response.text, response.finalUrl)
  }
  const pages = [page]
  const checks = pageChecks(page)
  const root = new URL(response.finalUrl).origin
  progress('正在检查 robots.txt、Sitemap、llms.txt 和 llms-full.txt')
  const httpEntry = new URL(url)
  let probe
  if (httpEntry.protocol === 'https:' && httpEntry.port) {
    probe = Promise.resolve({ requestedUrl: null, finalUrl: null, status: null, redirects: [], skipped: 'HTTPS 使用非默认端口，无法可靠推定 HTTP 入口端口' })
  } else if (httpEntry.protocol === 'https:') {
    httpEntry.protocol = 'http:'
    probe = fetchDocument(httpEntry.href, requestOptions)
  } else {
    probe = Promise.resolve(response)
  }
  const [robots, llms, llmsFull, httpProbe] = await Promise.all([
    fetchDocument(`${root}/robots.txt`, requestOptions),
    fetchDocument(`${root}/llms.txt`, requestOptions),
    fetchDocument(`${root}/llms-full.txt`, requestOptions),
    probe,
  ])
  const declarations = robots.status === 200 && !isHtml(robots)
    ? [...robots.text.matchAll(/^\s*Sitemap:\s*(\S+)/gim)].map(match => match[1]) : []
  let sitemapUrl = `${root}/sitemap.xml`
  if (declarations.length) {
    try {
      sitemapUrl = normalizeUrl(declarations[0], root)
    } catch {}
  }
  const sitemap = await fetchDocument(sitemapUrl, requestOptions)
  checks.push(fileCheck(robots, 'E01', 'robots.txt 文件读取', text => ({
    status: 'pass', evidence: { sitemapDeclarations: declarations, excerpt: text.slice(0, 6000) },
    recommendation: '本次确认文件可读，具体爬虫权限尚未求值。',
  })))
  checks.push(fileCheck(sitemap, 'E05', 'Sitemap XML 与根结构', inspectSitemap))
  checks.push(fileCheck(llms, 'T01-T03', 'llms.txt 文件与基础结构', text => {
    const title = /^#\s+(.+)$/m.exec(text)?.[1]
    const linkCount = [...text.matchAll(/\[[^\]]+\]\(https?:\/\/[^\s)]+\)/g)].length
    return {
      status: title ? 'pass' : 'advice',
      evidence: { title: title ?? null, linkCount, excerpt: text.slice(0, 6000) },
      recommendation: '本次仅观察文件及一级标题，内容覆盖与链接有效性尚未验证。',
    }
  }))
  checks.push(...robotsChecks(page, robots), ...searchChecks(page, sitemap, { XMLParser, XMLValidator }))
  checks.push(upgradeCheck(page, httpProbe), ...securityChecks(page))
  checks.push(...staticChecks(page))
  checks.push(...experienceChecks(page))
  const llmsContent = llmsEvidence(llms)
  const llmsFullContent = llmsEvidence(llmsFull, 'full')
  checks.push(...contentChecks(page, llmsContent, llmsFullContent))
  const consolidated = consolidateChecks(checks)
  const counts = { pass: 0, issue: 0, advice: 0, unverified: 0 }
  for (const check of consolidated) counts[check.status] += 1
  return {
    schemaVersion: 1,
    toolVersion: VERSION,
    id: randomUUID(),
    inputUrl: url,
    startedAt,
    finishedAt: new Date().toISOString(),
    coverage: {
      mode: '原始 HTML 基础检测',
      requestedPages: 1,
      fetchedPages: pages.length,
      parsedPages: pages.filter(page => page.parsed).length,
      localTest: options.allowLocal === true,
      unavailable: UNAVAILABLE,
    },
    counts,
    pages,
    files: Object.fromEntries(Object.entries({ robots, sitemap, llms, llmsFull }).map(([key, value]) => [key, {
      ...summarizeResponse(value),
      text: key === 'llmsFull' && !llmsFullContent.readable ? '' : value.text.slice(0, 30000),
      textTruncated: key === 'llmsFull' && !llmsFullContent.readable ? false : value.text.length > 30000,
      ...(key === 'llmsFull' ? { textOmitted: !llmsFullContent.readable } : {}),
    }])),
    presentationVersion: 'consolidated-v1',
    observations: checks,
    checks: consolidated,
  }
}

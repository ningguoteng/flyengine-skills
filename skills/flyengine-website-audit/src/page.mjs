import { parse } from 'parse5'
import { normalizeUrl } from './http.mjs'
import { jsonLdChecks } from './jsonld.mjs'
import { staticPageFacts } from './static-page.mjs'
import { contentEvidence } from './content.mjs'
import { experienceFacts } from './experience.mjs'

function textContent(node) {
  if (node.nodeName === '#text') return node.value
  if (['script', 'style', 'template', 'noscript'].includes(node.tagName)) return ''
  return (node.childNodes ?? []).map(textContent).join(' ')
}

function compact(value) {
  return value.replace(/\s+/g, ' ').trim()
}

export function parsePage(html, url) {
  const document = parse(html)
  const nodes = []
  function walk(node) {
    if (node.tagName) nodes.push(node)
    for (const child of node.childNodes ?? []) walk(child)
  }
  walk(document)
  const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value ?? ''
  const find = tag => nodes.filter(node => node.tagName === tag)
  let base = url
  const declaredBase = find('base')[0]
  if (declaredBase) {
    try {
      base = normalizeUrl(attr(declaredBase, 'href'), url)
    } catch {}
  }
  function address(value) {
    if (!value) return null
    try {
      return normalizeUrl(value, base)
    } catch {
      return null
    }
  }
  const metas = find('meta')
  const meta = name => metas.filter(node => attr(node, 'name').toLowerCase() === name)
    .map(node => attr(node, 'content'))
  const canonicals = find('link')
    .filter(node => attr(node, 'rel').toLowerCase().split(/\s+/).includes('canonical'))
    .map(node => ({ raw: attr(node, 'href'), url: address(attr(node, 'href')) }))
  const links = []
  const seen = new Set()
  for (const node of find('a')) {
    const href = address(attr(node, 'href'))
    if (!href || seen.has(href)) continue
    seen.add(href)
    links.push({ url: href, text: compact(textContent(node)).slice(0, 160) })
  }
  const jsonLd = find('script')
    .filter(node => attr(node, 'type').toLowerCase().split(';')[0].trim() === 'application/ld+json')
    .map((node, index) => {
      const source = (node.childNodes ?? []).map(child => child.value ?? '').join('')
      try {
        const data = JSON.parse(source)
        const types = []
        function collect(value) {
          if (!value || typeof value !== 'object') return
          if (value['@type']) types.push(...[value['@type']].flat().map(String))
          for (const child of Object.values(value)) {
            if (Array.isArray(child)) child.forEach(collect)
            else collect(child)
          }
        }
        collect(data)
        return { index, validJson: true, types: [...new Set(types)], data, error: null }
      } catch (error) {
        return { index, validJson: false, types: [], source: source.slice(0, 4000), error: error.message }
      }
    })
  const resourceNodes = nodes.filter(node => ['img', 'script', 'iframe', 'link'].includes(node.tagName))
  const insecureResources = []
  for (const node of resourceNodes) {
    if (node.tagName === 'link' && !attr(node, 'rel').toLowerCase().split(/\s+/).includes('stylesheet')) continue
    const target = address(attr(node, node.tagName === 'link' ? 'href' : 'src'))
    if (target?.startsWith('http:')) insecureResources.push({ tag: node.tagName, url: target })
  }
  const contentRoot = find('main')[0] ?? find('article')[0] ?? find('body')[0] ?? document
  const body = compact(textContent(contentRoot))
  const formNodes = find('form')
  const formsById = new Map()
  for (const form of formNodes) {
    const id = attr(form, 'id')
    if (id && !formsById.has(id)) {
      formsById.set(id, form)
    }
  }
  const hasAttr = (node, name) => Boolean(node.attrs?.some(item => item.name === name))
  function target(raw) {
    try {
      const resolved = new URL(raw || url, raw ? base : url)
      return { raw, url: resolved.href, protocol: resolved.protocol, network: ['http:', 'https:'].includes(resolved.protocol) }
    } catch {
      return { raw, url: null, protocol: null, network: null }
    }
  }
  function formOwner(node) {
    if (hasAttr(node, 'form')) {
      const id = attr(node, 'form')
      return id ? formsById.get(id) : null
    }
    let parent = node.parentNode
    while (parent) {
      if (parent.tagName === 'form') {
        return parent
      }
      parent = parent.parentNode
    }
    return null
  }
  const controls = nodes.filter(node => ['input', 'button', 'select', 'textarea'].includes(node.tagName))
  const controlsByForm = new Map()
  for (const node of controls) {
    const owner = formOwner(node)
    if (owner) {
      if (!controlsByForm.has(owner)) {
        controlsByForm.set(owner, [])
      }
      controlsByForm.get(owner).push(node)
    }
  }
  const securityForms = formNodes.slice(0, 100).map((form, index) => {
    const owned = controlsByForm.get(form) ?? []
    const fields = owned.slice(0, 200).map(node => ({
      tag: node.tagName, type: attr(node, 'type').toLowerCase() || (node.tagName === 'button' ? 'submit' : 'text'),
      name: attr(node, 'name'), disabled: hasAttr(node, 'disabled'),
    }))
    const method = attr(form, 'method').toLowerCase()
    return {
      index, id: attr(form, 'id'), target: target(attr(form, 'action')),
      method: ['get', 'post', 'dialog'].includes(method) ? method : 'get', rawMethod: method,
      fields, fieldsTruncated: owned.length > 200,
      passwordDeclared: fields.some(field => field.type === 'password'),
      submitOverrides: owned.filter(node => (node.tagName === 'button' && !['button', 'reset'].includes(attr(node, 'type').toLowerCase())) || (node.tagName === 'input' && ['submit', 'image'].includes(attr(node, 'type').toLowerCase())))
        .filter(node => hasAttr(node, 'formaction') || hasAttr(node, 'formmethod')).slice(0, 200)
        .map(node => ({ type: attr(node, 'type') || 'submit', disabled: hasAttr(node, 'disabled'), target: hasAttr(node, 'formaction') ? target(attr(node, 'formaction')) : null, method: hasAttr(node, 'formmethod') ? attr(node, 'formmethod').toLowerCase() : null })),
    }
  })
  return {
    title: compact(textContent(find('title')[0] ?? {})),
    descriptions: meta('description'),
    keywords: meta('keywords'),
    robots: meta('robots'),
    crawlerRobots: metas.filter(node => ['googlebot', 'googlebot-news'].includes(attr(node, 'name').toLowerCase()))
      .map(node => ({ name: attr(node, 'name').toLowerCase(), content: attr(node, 'content') })),
    headings: nodes.filter(node => /^h[1-6]$/.test(node.tagName))
      .map(node => ({ level: Number(node.tagName[1]), text: compact(textContent(node)).slice(0, 500) })),
    canonicals,
    links: links.slice(0, 200),
    linksTruncated: links.length > 200,
    jsonLd,
    insecureResources,
    forms: find('form').map(node => ({
      action: address(attr(node, 'action')) ?? url,
      method: attr(node, 'method') || 'get',
    })),
    securityForms,
    securityFormsTruncated: formNodes.length > 100,
    staticFacts: staticPageFacts(nodes, url, base),
    contentEvidence: contentEvidence(nodes, url, base),
    experienceFacts: experienceFacts(nodes, html, base),
    text: body.slice(0, 30000),
    textTruncated: body.length > 30000,
  }
}

export function pageChecks(page) {
  const checks = []
  const add = (id, status, title, evidence, recommendation = '') => {
    checks.push({ id, pageUrl: page.finalUrl, status, title, evidence, recommendation })
  }
  if (page.error) {
    add('A02', 'unverified', '页面访问未完成', page.error, '确认网址与网络状态后重新检测。')
    return checks
  }
  add('A02', page.status >= 200 && page.status < 300 ? 'pass' : 'issue', '页面响应状态', {
    status: page.status, redirects: page.redirects, elapsedMs: page.elapsedMs,
  }, page.status >= 400 ? '检查该地址对应的页面及访问限制。' : '')
  const secure = new URL(page.finalUrl).protocol === 'https:'
  add('A05', secure ? 'pass' : 'issue', 'HTTPS 连接', page.tls ?? '当前落地页使用 HTTP',
    secure ? '' : '为网站配置有效 HTTPS，并检查 HTTP 到 HTTPS 的跳转。')
  if (page.tls?.validTo) {
    const remainingDays = Math.floor((Date.parse(page.tls.validTo) - Date.now()) / 86400000)
    add('A06', remainingDays <= 30 ? 'advice' : 'pass', '证书有效期', {
      validTo: page.tls.validTo, remainingDays,
    }, remainingDays <= 30 ? '证书距离到期不足或等于 30 天，请检查续期配置。' : '')
  }
  for (const [id, header, title] of [
    ['A11', 'strict-transport-security', 'HSTS 配置观察'],
    ['A12', 'content-security-policy', 'CSP 配置观察'],
    ['A14-MIME', 'x-content-type-options', 'MIME 防嗅探配置观察'],
    ['A14-REF', 'referrer-policy', '来源信息策略观察'],
  ]) {
    add(id, 'advice', title, page.headers[header] ?? '本次响应未声明',
      '结合站点用途评估配置。该项仅记录响应值，策略有效性尚未验证。')
  }
  if (!page.parsed) {
    add('PAGE', 'unverified', '业务页面解析', '未取得成功的 HTML 页面', '确认页面类型与访问状态。')
    return checks
  }
  const data = page.parsed
  add('E10', data.title ? 'pass' : 'advice', '页面标题存在性', data.title || '未找到有效标题',
    data.title ? '' : '补充能说明当前页面业务主题的标题。')
  const descriptions = data.descriptions.filter(value => value.trim())
  add('E11', descriptions.length === 1 ? 'pass' : 'advice', '页面描述存在性', descriptions,
    descriptions.length === 1 ? '' : '为当前页面提供一份有效、清晰的描述。')
  const keywordTags = data.keywords ?? []
  const keywordItems = keywordTags.flatMap(value => value.split(/[,，;；、\n]+/u))
    .map(value => compact(value.normalize('NFKC'))).filter(Boolean)
  const keywordCounts = new Map()
  for (const item of keywordItems) {
    const key = item.toLowerCase()
    keywordCounts.set(key, (keywordCounts.get(key) ?? 0) + 1)
  }
  const uniqueKeywords = [...new Map(keywordItems.map(item => [item.toLowerCase(), item])).values()]
  const duplicates = [...keywordCounts].filter(([, count]) => count > 1)
    .map(([keyword, count]) => ({ keyword, count }))
  const excessive = keywordItems.length > 20 || duplicates.some(item => item.count >= 3)
  add('E21', !keywordItems.length || duplicates.length || keywordTags.length > 1 || excessive ? 'advice' : 'pass',
    '关键词标签基础检查', {
      tagCount: keywordTags.length,
      keywords: uniqueKeywords.slice(0, 50),
      totalCount: keywordItems.length,
      duplicates: duplicates.slice(0, 50),
      excessive,
      truncated: uniqueKeywords.length > 50,
    }, '关键词标签缺失不直接扣分。重复三次或条目超过二十项仅作本产品的过度配置提示，请结合主营业务精简。')
  const locations = {
    title: data.title,
    description: descriptions.join(' '),
    heading: data.headings.filter(item => item.level <= 2).map(item => item.text).join(' '),
    body: data.text,
  }
  const usage = uniqueKeywords.slice(0, 50).map(keyword => ({
    keyword,
    foundIn: Object.entries(locations).filter(([, text]) => String(text ?? '').normalize('NFKC').toLowerCase()
      .includes(keyword.toLowerCase())).map(([name]) => name),
  }))
  add('E22', 'advice', '首页关键词表达观察', {
    usage,
    title: data.title,
    mainHeadings: data.headings.filter(item => item.level === 1).map(item => item.text),
    bodyTruncated: data.textTruncated,
    method: '仅检查已声明关键词的文本出现位置，不判断搜索量、排名或语义相关性',
  }, '结合首页标题、主标题和实际业务确认核心词。关键词无需出现在每个位置，同义词、品牌词和未出现的词需结合内容人工或 AI 确认。')
  add('E13', data.headings.some(item => item.level === 1) ? 'pass' : 'advice', '页面主标题观察',
    data.headings, '结合页面用途确认主标题及层级能否清楚表达主题；不机械要求唯一 H1 或绝不跳级，标签数量不证明视觉层级。')
  const targets = new Set(data.canonicals.map(item => item.url))
  let canonicalStatus = 'advice'
  if (data.canonicals.length && !targets.has(null) && targets.size === 1) canonicalStatus = 'pass'
  if (targets.has(null) || targets.size > 1) canonicalStatus = 'issue'
  add('E08', canonicalStatus, 'HTML Canonical 声明', data.canonicals,
    '确认规范地址与当前页面用途一致。本次仅校验 HTML 声明格式和冲突。')
  const directives = [...data.robots, String(page.headers['x-robots-tag'] ?? '')].filter(Boolean)
  add('E04', directives.some(value => /\bnoindex\b/i.test(value)) ? 'advice' : 'pass',
    '通用索引限制观察', directives, '结合公开展示意图判断声明；未发现 noindex 不代表可正常索引或已收录，nofollow 与禁止索引分别解释。')
  const invalid = data.jsonLd.filter(item => !item.validJson)
  let jsonStatus = 'pass'
  if (!data.jsonLd.length) jsonStatus = 'advice'
  if (invalid.length) jsonStatus = 'issue'
  add('D01-D02', jsonStatus, 'JSON-LD 存在与 JSON 语法', {
    count: data.jsonLd.length,
    types: data.jsonLd.flatMap(item => item.types),
    errors: invalid.map(item => ({ index: item.index, error: item.error })),
  }, data.jsonLd.length ? 'JSON 语法之外的 Schema 类型及属性完整性待进一步校验。'
    : '根据企业、产品或文章等实际页面用途，评估添加适用的结构化数据。')
  if (secure) add('A09', data.insecureResources.length ? 'advice' : 'pass', '原始 HTML 混合资源声明',
    data.insecureResources, '仅检查原始 HTML 中已识别的 HTTP 资源声明，不覆盖动态请求；浏览器实际加载或拦截尚未验证，不据此认证页面安全。')
  checks.push(...jsonLdChecks(page))
  return checks
}

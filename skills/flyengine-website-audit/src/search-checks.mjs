const DIRECTIVES = new Set(['index', 'noindex', 'follow', 'nofollow', 'none', 'all', 'nosnippet', 'noarchive', 'nocache', 'notranslate', 'noimageindex', 'indexifembedded', 'max-snippet', 'max-image-preview', 'max-video-preview', 'unavailable_after'])

export function indexDirectives(page) {
  const records = []
  function consume(raw, scope, source, header) {
    let agent = scope
    for (const part of raw.split(',')) {
      let value = part.trim().toLowerCase()
      const scoped = /^([\w-]+):\s*(.*)$/u.exec(value)
      if (header && scoped && !DIRECTIVES.has(scoped[1])) {
        agent = scoped[1]
        value = scoped[2]
      }
      const directive = /^([\w-]+)(?:\s*:\s*(.*))?$/u.exec(value)
      if (directive) {
        records.push({ agent, name: directive[1], value: directive[2] ?? null, recognized: DIRECTIVES.has(directive[1]), source, raw: part })
      } else if (value) {
        records.push({ agent, name: null, recognized: false, source, raw: part })
      }
    }
  }
  for (const raw of page.parsed.robots) {
    consume(raw, '*', 'meta robots', false)
  }
  for (const meta of page.parsed.crawlerRobots ?? []) {
    consume(meta.content, meta.name, `meta ${meta.name}`, false)
  }
  for (const raw of page.xRobotsTags ?? [page.headers['x-robots-tag'] ?? []].flat()) {
    consume(String(raw), '*', 'X-Robots-Tag', true)
  }
  const applicable = records.filter(record => ['*', 'googlebot'].includes(record.agent))
  const names = applicable.map(record => record.name)
  const snippetValues = applicable.filter(record => record.name === 'max-snippet' && /^-?\d+$/u.test(record.value ?? '')).map(record => Number(record.value)).filter(value => value >= -1)
  return {
    ruleVersion: 'index-directives-1', records,
    googlebot: {
      noindex: names.includes('noindex') || names.includes('none'),
      nofollow: names.includes('nofollow') || names.includes('none'),
      nosnippet: names.includes('nosnippet') || snippetValues.includes(0),
      maxSnippet: snippetValues.some(value => value >= 0) ? Math.min(...snippetValues.filter(value => value >= 0)) : snippetValues.length ? -1 : null,
      indexifembedded: names.includes('indexifembedded'),
    },
    scope: '按 Google 页面指令语义记录最严格限制；过期时间、其他爬虫语义、段落 data-nosnippet 和实际索引未验证',
  }
}

export function canonicalDeclarations(page) {
  const declarations = (page.parsed.canonicals ?? []).map(item => ({ ...item, source: 'HTML' }))
  // Split Link header only outside URI brackets and quoted parameter values.
  const parts = []
  let part = ''
  let quoted = false
  let angled = false
  let escaped = false
  for (const character of String(page.headers.link ?? '')) {
    if (character === ',' && !quoted && !angled) {
      parts.push(part)
      part = ''
      continue
    }
    part += character
    if (escaped) {
      escaped = false
    } else if (character === '\\' && quoted) {
      escaped = true
    } else if (character === '"') {
      quoted = !quoted
    } else if (!quoted && character === '<') {
      angled = true
    } else if (!quoted && character === '>') {
      angled = false
    }
  }
  parts.push(part)
  for (const value of parts) {
    const match = /^\s*<([^>]+)>(.*)$/u.exec(value)
    const rel = match && /;\s*rel\s*=\s*(?:"([^"]*)"|([^;\s]+))/iu.exec(match[2])
    if (!rel || !(rel[1] ?? rel[2]).toLowerCase().split(/\s+/u).includes('canonical')) {
      continue
    }
    let url = null
    try {
      const resolved = new URL(match[1], page.finalUrl)
      if (['http:', 'https:'].includes(resolved.protocol) && !resolved.username && !resolved.password) {
        url = resolved.href
      }
    } catch {}
    declarations.push({ raw: match[1], url, source: 'HTTP Link' })
  }
  const targets = [...new Set(declarations.map(item => item.url).filter(Boolean))]
  return {
    ruleVersion: 'canonical-homepage-1', declarations, targets,
    conflict: targets.length > 1 || declarations.some(item => !item.url),
    differsFromHomepage: targets.filter(target => target !== page.finalUrl),
    scope: '仅声明及已观察首页地址，不访问规范目标；不同地址或跨域不自动等于错误',
  }
}

export function sitemapEntries(response, { XMLParser, XMLValidator }) {
  const unavailable = { rows: [], issues: [], available: false, truncated: false, scope: '未取得可解析的 Sitemap；未请求地图条目' }
  if (response.error || response.status !== 200 || /html/iu.test(String(response.headers?.['content-type'] ?? '')) || /<!DOCTYPE|<!ENTITY/iu.test(response.text) || XMLValidator.validate(response.text) !== true) {
    return unavailable
  }
  let parsed
  try {
    parsed = new XMLParser({ processEntities: true, parseTagValue: false, removeNSPrefix: true }).parse(response.text)
  } catch {
    return unavailable
  }
  const type = Object.hasOwn(parsed, 'urlset') ? 'urlset' : 'sitemapindex'
  const root = parsed[type]
  if (!root || typeof root !== 'object') {
    return unavailable
  }
  const entries = [root[type === 'urlset' ? 'url' : 'sitemap'] ?? []].flat()
  const rows = []
  const issues = []
  for (let index = 0; index < Math.min(entries.length, 300); index += 1) {
    const entry = entries[index]
    const loc = entry?.loc
    const lastmod = entry?.lastmod
    const row = { index, loc: loc ?? null, lastmod: lastmod ?? null }
    try {
      const url = new URL(typeof loc === 'string' ? loc : '')
      if (!['http:', 'https:'].includes(url.protocol) || url.hash || url.username || url.password || loc.length >= 2048 || /[\s<>]/u.test(loc) || /%(?![0-9a-f]{2})/iu.test(loc)) {
        throw new Error('地址不是无片段和凭据的 HTTP/HTTPS 绝对地址，或长度超限')
      }
      row.url = url.href
    } catch {
      issues.push({ index, field: 'loc', value: loc ?? null, reason: '缺少单一有效绝对地址，或地址格式异常' })
    }
    if (lastmod !== undefined) {
      const match = typeof lastmod === 'string' && /^(\d{4}-\d{2}-\d{2})(?:T.*)?$/u.exec(lastmod)
      const date = match && new Date(`${match[1]}T00:00:00Z`)
      if (!date || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== match[1] || !Number.isFinite(Date.parse(lastmod))) {
        issues.push({ index, field: 'lastmod', value: lastmod, reason: '不符合本次支持的完整日期或日期时间格式，需结合协议确认' })
      }
    }
    rows.push(row)
  }
  return { ruleVersion: 'sitemap-fields-1', available: true, type, count: entries.length, rows, issues, truncated: entries.length > 300, scope: '仅检查前 300 个条目的 loc 和 lastmod；不请求条目，不推断真实更新时间、索引或全站覆盖' }
}

export function searchChecks(page, sitemap, xml) {
  const entries = sitemapEntries(sitemap, xml)
  const checks = [
    { id: 'E05-ENTRIES', title: 'Sitemap 条目地址格式', status: !entries.available || !entries.rows.length ? 'unverified' : entries.issues.some(issue => issue.field === 'loc') ? 'advice' : 'pass', evidence: entries },
    { id: 'E07', title: 'Sitemap 更新时间声明', status: entries.available && entries.rows.some(row => row.lastmod !== null) ? 'advice' : 'unverified', evidence: entries },
  ]
  if (page.parsed) {
    const directives = indexDirectives(page)
    const canonical = canonicalDeclarations(page)
    checks.push(
      { id: 'E04-DETAIL', title: '搜索索引与摘要指令', status: 'advice', evidence: directives },
      { id: 'E08-HEADER', title: 'HTML 与 HTTP 规范地址声明', status: canonical.conflict ? 'issue' : canonical.declarations.length ? 'pass' : 'advice', evidence: canonical },
      { id: 'E09', title: '首页与规范地址关系', status: canonical.conflict ? 'issue' : canonical.differsFromHomepage.length ? 'advice' : canonical.declarations.length ? 'pass' : 'unverified', evidence: { ...canonical, homepage: page.finalUrl, sitemapHomepageMatches: entries.rows.filter(row => row.url === page.finalUrl), sitemapSampleOnly: entries.truncated, ruleVersion: 'canonical-homepage-1' } },
    )
  }
  return checks.map(check => ({ ...check, pageUrl: page.finalUrl, recommendation: '根据保存的规则、声明及范围解释实际影响，区分配置条件与搜索引擎实际收录。' }))
}

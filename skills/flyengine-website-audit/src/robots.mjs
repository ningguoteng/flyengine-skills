function octets(value) {
  return value.replace(/[^\x00-\x7F]/gu, character => encodeURIComponent(character))
    .replace(/%([0-9a-f]{2})/giu, (match, hex) => {
      const character = String.fromCharCode(parseInt(hex, 16))
      return /[a-z0-9._~-]/iu.test(character) ? character : match.toUpperCase()
    })
}

export function parseRobots(text) {
  const groups = []
  const warnings = []
  const sitemaps = []
  let group = null
  let hasRules = false
  const lines = text.replace(/^\uFEFF/u, '').split(/\r?\n/u)
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].split('#')[0].trim()
    if (!line) {
      continue
    }
    const match = /^([^:]+):\s*(.*)$/u.exec(line)
    if (!match) {
      warnings.push({ line: index + 1, reason: '未识别的记录格式' })
      continue
    }
    const name = match[1].trim().toLowerCase()
    const value = match[2].trim()
    if (name === 'sitemap') {
      sitemaps.push({ line: index + 1, value })
      continue
    }
    if (name === 'user-agent') {
      if (!group || hasRules) {
        group = { agents: [], rules: [] }
        groups.push(group)
        hasRules = false
      }
      if (/^(?:\*|[a-z_-]+)$/iu.test(value)) {
        group.agents.push(value.toLowerCase())
      } else {
        warnings.push({ line: index + 1, reason: 'User-agent 不是支持的产品令牌' })
      }
      continue
    }
    if (!['allow', 'disallow'].includes(name)) {
      continue
    }
    hasRules = true
    if (!group?.agents.length) {
      warnings.push({ line: index + 1, reason: '规则前没有有效 User-agent' })
      continue
    }
    if (!value) {
      continue
    }
    if (!value.startsWith('/') || /%(?![0-9a-f]{2})/iu.test(value)) {
      warnings.push({ line: index + 1, reason: '路径未以 / 开头或含无效百分号编码，未求值' })
      continue
    }
    group.rules.push({ kind: name, pattern: value, line: index + 1 })
  }
  return { groups, warnings, sitemaps }
}

export function evaluateRobots(parsed, address, agent = 'googlebot') {
  const url = new URL(address)
  const path = octets(`${url.pathname}${url.search}`)
  const token = agent.toLowerCase()
  const specificity = group => Math.max(0, ...group.agents.filter(value => value !== '*' && token.includes(value)).map(value => value.length))
  const best = Math.max(0, ...parsed.groups.map(specificity))
  const groups = parsed.groups.filter(group => best ? specificity(group) === best : group.agents.includes('*'))
  const matches = []
  for (const group of groups) {
    for (const rule of group.rules) {
      const normalized = octets(rule.pattern)
      const anchored = normalized.endsWith('$')
      const body = anchored ? normalized.slice(0, -1) : normalized
      if (globMatches(path, anchored ? body : `${body}*`)) {
        const length = body.replace(/\*/gu, '').replace(/%[0-9A-F]{2}/gu, 'x').length
        matches.push({ ...rule, length })
      }
    }
  }
  matches.sort((a, b) => b.length - a.length || (a.kind === b.kind ? 0 : a.kind === 'allow' ? -1 : 1))
  return { agent, url: address, path, allowed: matches[0]?.kind !== 'disallow', selectedAgents: groups.map(group => group.agents), matchedRules: matches, decisiveRule: matches[0] ?? null }
}

function globMatches(value, pattern) {
  let input = 0
  let position = 0
  let star = -1
  let retry = 0
  while (input < value.length) {
    if (pattern[position] === '*') {
      star = position
      position += 1
      retry = input
    } else if (pattern[position] === value[input]) {
      input += 1
      position += 1
    } else if (star >= 0) {
      retry += 1
      input = retry
      position = star + 1
    } else {
      return false
    }
  }
  while (pattern[position] === '*') {
    position += 1
  }
  return position === pattern.length
}

export function robotsChecks(page, response) {
  const readable = !response.error && response.status === 200 && !/html/iu.test(String(response.headers?.['content-type'] ?? '')) && !/^\s*(?:<!doctype\s+html|<html)/iu.test(response.text)
  // Keep interpretation within the text actually retained in result.json.
  const truncated = response.text.length > 30000
  const parsed = readable ? parseRobots(response.text.slice(0, 30000)) : null
  const decisions = readable && !truncated ? ['*', 'googlebot'].map(agent => evaluateRobots(parsed, page.finalUrl, agent)) : []
  const limited = !readable || truncated || parsed.warnings.length > 0
  const evidence = {
    ruleVersion: 'robots-homepage-1',
    sources: ['https://www.rfc-editor.org/rfc/rfc9309.html', 'https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec'],
    parsed, decisions, truncated, status: response.status, error: response.error,
    scope: '仅首页最终地址的当前声明；未模拟爬虫网络、缓存和错误恢复，不代表实际收录；其他产品令牌和 AI 爬虫未验证',
  }
  return [
    { id: 'E02', title: 'robots 分组与路径规则', status: limited ? 'unverified' : 'pass' },
    { id: 'E03', title: '首页搜索抓取规则', status: limited ? 'unverified' : decisions.some(decision => !decision.allowed) ? 'advice' : 'pass' },
  ].map(check => ({ ...check, pageUrl: page.finalUrl, evidence, recommendation: '区分配置允许、禁止及未验证，结合公开展示意图说明，不把允许声明当成已收录。' }))
}

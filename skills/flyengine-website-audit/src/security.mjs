const REFERRER_VALUES = new Set(['no-referrer', 'no-referrer-when-downgrade', 'origin', 'origin-when-cross-origin', 'same-origin', 'strict-origin', 'strict-origin-when-cross-origin', 'unsafe-url'])

export function cookieMetadata(lines = []) {
  return [lines].flat().map(line => {
    const [pair, ...parts] = String(line).split(';')
    const equals = pair.indexOf('=')
    const candidate = equals > 0 ? pair.slice(0, equals).trim() : ''
    const name = /^[!#$%&'*+.^_`|~\da-z-]+$/iu.test(candidate) ? candidate : '[无效名称]'
    const attributes = new Map()
    const duplicates = []
    for (const part of parts) {
      const separator = part.indexOf('=')
      const key = (separator < 0 ? part : part.slice(0, separator)).trim().toLowerCase()
      if (attributes.has(key)) {
        duplicates.push(key)
      }
      attributes.set(key, separator < 0 ? '' : part.slice(separator + 1).trim())
    }
    return {
      name,
      secure: attributes.has('secure'),
      httpOnly: attributes.has('httponly'),
      sameSite: attributes.get('samesite')?.toLowerCase() ?? null,
      domain: attributes.get('domain') ?? null,
      path: attributes.get('path') ?? null,
      partitioned: attributes.has('partitioned'),
      duplicates,
      valueRedacted: true,
    }
  })
}

function policies(raw) {
  return String(raw ?? '').split(',').filter(value => value.trim()).map(value => {
    const directives = []
    const duplicates = []
    const seen = new Set()
    for (const segment of value.split(';')) {
      const tokens = segment.trim().split(/\s+/u)
      const name = tokens.shift()?.toLowerCase()
      if (!name) {
        continue
      }
      if (seen.has(name)) {
        duplicates.push(name)
      }
      seen.add(name)
      directives.push({ name, values: tokens })
    }
    return { directives, duplicates }
  })
}

export function headerSecurity(page) {
  const headers = page.headers
  const secure = new URL(page.finalUrl).protocol === 'https:'
  const hstsRaw = headers['strict-transport-security'] ?? null
  const hstsParts = String(hstsRaw ?? '').split(';').map(value => value.trim())
  const maxAge = hstsParts.filter(value => /^max-age\s*=/iu.test(value))
  const maxAgeMatch = maxAge.length === 1 ? /^max-age\s*=\s*(?:"(\d+)"|(\d+))$/iu.exec(maxAge[0]) : null
  const maxAgeValue = maxAgeMatch ? maxAgeMatch[1] ?? maxAgeMatch[2] : null
  const hsts = {
    raw: hstsRaw, secureResponse: secure,
    maxAge: maxAgeValue !== null && maxAgeValue !== undefined && Number.isSafeInteger(Number(maxAgeValue)) ? Number(maxAgeValue) : null,
    includeSubDomains: hstsParts.some(value => /^includesubdomains$/iu.test(value)),
    preloadDeclared: hstsParts.some(value => /^preload$/iu.test(value)),
    note: 'preload 仅为声明，不代表已加入浏览器列表；HTTP 上的 HSTS 不生效，子域是否适合覆盖需确认',
  }
  const enforced = policies(headers['content-security-policy'])
  const reportOnly = policies(headers['content-security-policy-report-only'])
  const frameAncestors = enforced.map(policy => policy.directives.find(directive => directive.name === 'frame-ancestors')).filter(Boolean)
  const xFrameOptions = String(headers['x-frame-options'] ?? '').trim()
  const xFrameValid = /^(deny|sameorigin)$/iu.test(xFrameOptions)
  const csp = {
    enforced, reportOnly,
    riskyTokens: enforced.flatMap(policy => policy.directives.filter(directive => ['script-src', 'default-src'].includes(directive.name)).flatMap(directive => directive.values.filter(value => ['*', "'unsafe-inline'", "'unsafe-eval'"].includes(value)).map(token => ({ directive: directive.name, token })))),
    note: '仅记录策略及宽泛来源线索，不展开完整 CSP 算法、不加载资源、不判定实际拦截或漏洞；nonce/hash 等组合可能改变效果',
  }
  const referrerTokens = String(headers['referrer-policy'] ?? '').split(',').map(value => value.trim().toLowerCase()).filter(Boolean)
  return {
    ruleVersion: 'security-headers-1', hsts, csp,
    frame: {
      xFrameOptions: xFrameOptions || null, xFrameValid, frameAncestors,
      reportOnlyAncestors: reportOnly.flatMap(policy => policy.directives.filter(directive => directive.name === 'frame-ancestors')),
      note: '有效且受支持的强制 frame-ancestors 优先于 X-Frame-Options；report-only 不构成实际防护；不验证浏览器行为及完整来源语法',
    },
    mime: { raw: headers['x-content-type-options'] ?? null, recognized: String(headers['x-content-type-options'] ?? '').trim().toLowerCase() === 'nosniff' },
    referrer: { raw: headers['referrer-policy'] ?? null, tokens: referrerTokens, effectiveRecognized: referrerTokens.filter(value => REFERRER_VALUES.has(value)).at(-1) ?? null, unknown: referrerTokens.filter(value => !REFERRER_VALUES.has(value)) },
  }
}

export function upgradeCheck(primary, probe) {
  const response = probe ?? primary
  const chain = response.redirects ?? []
  let downgrade = false
  for (let index = 1; index < chain.length; index += 1) {
    if (chain[index - 1].url.startsWith('https:') && chain[index].url.startsWith('http:')) {
      downgrade = true
    }
  }
  const completed = !response.error && response.status >= 200 && response.status < 300
  const upgraded = completed && response.finalUrl.startsWith('https:') && chain.length > 1
  return {
    id: 'A07', title: 'HTTP 首页加密跳转', pageUrl: primary.finalUrl,
    status: !completed || response.skipped ? 'unverified' : upgraded && !downgrade ? 'pass' : 'advice',
    evidence: {
      ruleVersion: 'http-upgrade-1', requestedUrl: response.requestedUrl, finalUrl: response.finalUrl,
      redirects: chain, status: response.status, error: response.error ?? null, skipped: response.skipped ?? null,
      upgraded, downgrade,
      scope: '仅 HTTP 首页入口及其正常跳转；不验证任意路径参数保留、缓存 HSTS、浏览器行为或用户身份',
    },
    recommendation: '根据实际跳转链说明是否升级、是否经过明文回退，未完成请求时保留未验证。',
  }
}

export function securityChecks(page) {
  if (page.error || !page.status) {
    return ['A11-DETAIL', 'A12-DETAIL', 'A13', 'A14-DETAIL', 'A15', 'A10'].map(id => ({ id, title: '首页安全配置', status: 'unverified', pageUrl: page.finalUrl, evidence: { error: page.error }, recommendation: '' }))
  }
  const headerEvidence = headerSecurity(page)
  const cookies = page.cookies ?? []
  const cookieIssues = cookies.flatMap(cookie => {
    const problems = []
    if (cookie.sameSite === 'none' && !cookie.secure) {
      problems.push('SameSite=None 未声明 Secure')
    }
    if (cookie.sameSite && !['strict', 'lax', 'none'].includes(cookie.sameSite)) {
      problems.push('SameSite 值未识别')
    }
    if (cookie.partitioned && !cookie.secure) {
      problems.push('Partitioned 未声明 Secure')
    }
    if (cookie.name.startsWith('__Secure-') && !cookie.secure) {
      problems.push('__Secure- 前缀缺少 Secure')
    }
    if (cookie.name.startsWith('__Host-') && (!cookie.secure || cookie.domain !== null || cookie.path !== '/')) {
      problems.push('__Host- 前缀不满足 Secure、Path=/、无 Domain 的声明条件')
    }
    return problems.map(reason => ({ name: cookie.name, reason }))
  })
  const forms = page.parsed?.securityForms ?? []
  const hsts = headerEvidence.hsts
  return [
    { id: 'A11-DETAIL', title: 'HSTS 配置值', status: hsts.raw && hsts.maxAge !== null && hsts.maxAge > 0 && hsts.secureResponse ? 'pass' : 'advice', evidence: headerEvidence },
    { id: 'A12-DETAIL', title: 'CSP 强制与报告策略', status: 'advice', evidence: headerEvidence },
    { id: 'A13', title: '页面嵌入防护声明', status: 'advice', evidence: headerEvidence },
    { id: 'A14-DETAIL', title: 'MIME 与来源策略配置值', status: 'advice', evidence: headerEvidence },
    { id: 'A15', title: '公开响应 Cookie 属性', status: cookies.length ? 'advice' : 'unverified', evidence: { ruleVersion: 'cookie-attributes-1', cookies, cookieIssues, scope: '仅本次最终响应的 Cookie 名称及属性，值已移除；无 Cookie 不代表没有会话；用途、JS Cookie、接受与发送行为未验证，缺少 HttpOnly 不自动判漏洞' } },
    { id: 'A10', title: '首页表单传输声明', status: page.parsed ? forms.length ? 'advice' : 'pass' : 'unverified', evidence: { ruleVersion: 'form-transport-1', forms, truncated: page.parsed?.securityFormsTruncated ?? false, scope: '仅 form、显式 form 关联控件及提交按钮的静态声明；不提交、不执行 JS，不证明实际传输、送达或无隐藏表单；disabled、按钮类型和 CSP 可能改变行为' } },
  ].map(check => ({ ...check, pageUrl: page.finalUrl, recommendation: '结合配置原值、网站用途和已验证范围分析，区分明确异常、条件建议及未知部分；合理现状无需强行修改。' }))
}

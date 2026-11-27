function attr(node, name) {
  return node.attrs?.find(item => item.name === name)?.value ?? ''
}

function excerpt(root, limit) {
  const stack = [root]
  let content = ''
  let truncated = false
  while (stack.length) {
    const node = stack.pop()
    if (['script', 'style', 'template', 'noscript', 'input', 'textarea', 'select'].includes(node.tagName)) {
      continue
    }
    if (node.nodeName === '#text') {
      content += ` ${node.value}`
      if (content.length > limit) {
        truncated = true
        content = content.slice(0, limit)
        break
      }
    } else {
      stack.push(...[...(node.childNodes ?? [])].reverse())
    }
  }
  return { text: content.replace(/\s+/gu, ' ').trim(), truncated }
}

export function contentEvidence(nodes, url, base) {
  const locator = node => ({ tag: node.tagName, id: attr(node, 'id') || null, sourceIndex: nodes.indexOf(node) })
  const roots = nodes.filter(node => ['header', 'nav', 'main', 'footer', 'article'].includes(node.tagName) || ['banner', 'navigation', 'main', 'contentinfo'].includes(attr(node, 'role')))
  if (!roots.length) {
    const body = nodes.find(node => node.tagName === 'body')
    if (body) {
      roots.push(body)
    }
  }
  let remaining = 30000
  const regions = roots.slice(0, 30).map(node => {
    const extracted = excerpt(node, Math.min(8000, Math.max(0, remaining)))
    remaining -= extracted.text.length
    return { ...locator(node), role: attr(node, 'role'), ...extracted }
  })
  const paragraphNodes = nodes.filter(node => /^(?:h[1-6]|p|li|dt|dd|figcaption)$/u.test(node.tagName))
  const paragraphs = paragraphNodes.slice(0, 160).map(node => ({ ...locator(node), ...excerpt(node, 600) }))
  const linkNodes = nodes.filter(node => node.tagName === 'a')
  const links = linkNodes.slice(0, 200).map(node => {
    const raw = attr(node, 'href')
    let target = null
    let kind = 'unsupported'
    try {
      const address = new URL(raw, base)
      if (raw && !address.username && !address.password) {
        if (['http:', 'https:'].includes(address.protocol)) {
          kind = 'web'
          target = address.href
        } else if (['tel:', 'mailto:'].includes(address.protocol)) {
          kind = address.protocol === 'tel:' ? 'phone' : 'email'
          target = address.href
        }
      }
    } catch {}
    return { ...locator(node), raw, target, kind, label: excerpt(node, 300).text, ariaLabel: attr(node, 'aria-label') }
  })
  const buttonNodes = nodes.filter(node => node.tagName === 'button' || attr(node, 'role') === 'button')
  const buttons = buttonNodes.slice(0, 80).map(node => ({ ...locator(node), label: excerpt(node, 300).text, ariaLabel: attr(node, 'aria-label'), type: attr(node, 'type') }))
  const sampledText = regions.map(region => region.text).join(' ')
  const title = nodes.find(node => node.tagName === 'title')
  const clueText = `${title ? excerpt(title, 500).text : ''} ${sampledText}`.toLowerCase()
  return {
    ruleVersion: 'homepage-content-1', homepage: url, regions, paragraphs, links, buttons,
    accessClues: {
      emptyRegionText: !sampledText.trim(),
      challengeTerms: ['captcha', 'verify you are human', 'checking your browser', '验证码', '访问验证'].filter(term => clueText.includes(term)),
      note: '仅原文词语线索，也可能出现在正常业务说明中；是否受限由模型结合完整页面判断，不凭关键词直接认定',
    },
    limits: { regions: roots.length > 30 || remaining <= 0 || regions.some(region => region.truncated), paragraphs: paragraphNodes.length > 160 || paragraphs.some(paragraph => paragraph.truncated), links: linkNodes.length > 200, buttons: buttonNodes.length > 80 },
    scope: 'DOM 标签、ID 和源顺序是取证位置，不是屏幕坐标；页头页脚、正文、链接与按钮仅为静态声明，不执行交互，不保存控件 value 属性',
  }
}

export function llmsEvidence(response, kind = 'index') {
  const readable = !response.error && response.status === 200 && Boolean(response.text.trim()) && !/html/iu.test(String(response.headers?.['content-type'] ?? '')) && !/^\s*(?:<!doctype\s+html|<html)/iu.test(response.text)
  const value = readable ? response.text.slice(0, 30000) : ''
  const lines = value.split(/\r?\n/u)
  const headings = []
  const links = []
  for (let index = 0; index < lines.length; index += 1) {
    const heading = /^(#{1,6})\s+(.+)$/u.exec(lines[index])
    if (heading && headings.length < 60) {
      headings.push({ line: index + 1, level: heading[1].length, text: heading[2] })
    }
    for (const match of lines[index].matchAll(/\[([^\]]*)\]\(([^\s)]+)\)([^\n]*)/gu)) {
      if (links.length >= 200) {
        break
      }
      let url = null
      try {
        const address = new URL(match[2], response.finalUrl)
        if (['http:', 'https:'].includes(address.protocol) && !address.username && !address.password) {
          url = address.href
        }
      } catch {}
      links.push({ line: index + 1, label: match[1], raw: match[2], url, description: match[3].trim().slice(0, 500) })
    }
  }
  return { ruleVersion: 'llms-content-1', kind, status: response.status, error: response.error ?? null, readable, textLength: response.text.length, inspectedLength: value.length, textTruncated: readable && response.text.length > 30000, headings, links, excerpt: value.slice(0, 6000), truncated: response.text.length > 30000 || links.length >= 200 || headings.length >= 60, scope: '仅当前文件已保存的文本与首页对照；正文最多保存 30000 字符，超限仅分析片段；不请求链接，不证明内页覆盖、内容真实性或 AI 采用' }
}

export function contentChecks(page, llms, llmsFull) {
  const available = Boolean(page.parsed?.contentEvidence)
  const homepage = '/pages/0/parsed/contentEvidence'
  return [
    ['C-DECISION', '客户决策信息与信任表达', available],
    ['B-ACTION', '咨询与下一步操作路径', available],
    ['G-READINESS', 'AI 内容理解与引用准备', available],
    ['T-CONTENT', 'AI 内容导航质量与建议', available || llms.readable || Boolean(llmsFull?.readable)],
  ].map(([id, title, ready]) => ({ id, title, pageUrl: page.finalUrl, status: ready ? 'advice' : 'unverified', evidence: { homepage, ...(id === 'T-CONTENT' ? { llms, ...(llmsFull ? { llmsFull } : {}) } : {}), scope: '组合评价入口，程序不替模型判断内容质量；先识别页面用途，列表不按文章深度评价；复用已有 C01/C02/B01/G05，避免同因重复建议' }, recommendation: '结合当前页面用途、首页原文和已取证资料判断；现状合理可直接肯定，不推断未读取内页质量，不把缺少证明写成事实错误。' }))
}

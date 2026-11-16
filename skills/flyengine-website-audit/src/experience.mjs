function attr(node, name) {
  return node.attrs?.find(item => item.name === name)?.value ?? ''
}

function has(node, name) {
  return Boolean(node.attrs?.some(item => item.name === name))
}

function sourceText(node) {
  return (node.childNodes ?? []).map(child => child.value ?? '').join('')
}

export function experienceFacts(nodes, html, base) {
  function address(raw) {
    try {
      const url = new URL(raw, base)
      return raw && ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : null
    } catch {
      return null
    }
  }
  const scriptNodes = nodes.filter(node => node.tagName === 'script')
  const stylesheetNodes = nodes.filter(node => node.tagName === 'link' && attr(node, 'rel').toLowerCase().split(/\s+/u).includes('stylesheet'))
  const styleNodes = nodes.filter(node => node.tagName === 'style')
  const scripts = scriptNodes.slice(0, 200).map((node, index) => {
    const type = attr(node, 'type').toLowerCase().split(';')[0].trim()
    const classic = ['', 'text/javascript', 'application/javascript', 'text/ecmascript', 'application/ecmascript'].includes(type)
    const src = attr(node, 'src')
    let parent = node.parentNode
    let inHead = false
    while (parent) {
      if (parent.tagName === 'head') {
        inHead = true
        break
      }
      parent = parent.parentNode
    }
    return {
      index, src, url: address(src), type, async: has(node, 'async'), defer: has(node, 'defer'), noModule: has(node, 'nomodule'), inHead,
      inlineUtf8Bytes: src ? 0 : Buffer.byteLength(sourceText(node), 'utf8'),
      parserBlockingCandidate: classic && !has(node, 'nomodule') && (!src || (!has(node, 'async') && !has(node, 'defer'))),
    }
  })
  const stylesheets = stylesheetNodes.slice(0, 200).map((node, index) => ({ index, href: attr(node, 'href'), url: address(attr(node, 'href')), media: attr(node, 'media'), disabled: has(node, 'disabled') }))
  const inlineLayoutNodes = nodes.filter(node => /(?:^|;)\s*(?:font-size|width|min-width|max-width|aspect-ratio)\s*:/iu.test(attr(node, 'style')))
  const inlineLayout = inlineLayoutNodes.slice(0, 100).map(node => ({ tag: node.tagName, id: attr(node, 'id'), style: attr(node, 'style').slice(0, 1000) }))
  return {
    ruleVersion: 'experience-static-1',
    documentUtf8Bytes: Buffer.byteLength(html, 'utf8'),
    scripts, stylesheets, inlineLayout,
    counts: { scriptDeclarations: scriptNodes.length, stylesheetDeclarations: stylesheetNodes.length },
    inlineStyleElementUtf8Bytes: styleNodes.reduce((sum, node) => sum + Buffer.byteLength(sourceText(node), 'utf8'), 0),
    inlineStyleAttributeUtf8Bytes: nodes.reduce((sum, node) => sum + Buffer.byteLength(attr(node, 'style'), 'utf8'), 0),
    mediaQueryHint: styleNodes.some(node => /@media\b/iu.test(sourceText(node))),
    truncated: { scripts: scriptNodes.length > 200, stylesheets: stylesheetNodes.length > 200, inlineLayout: inlineLayoutNodes.length > 100 },
    scope: '仅直接 HTML 引用和声明；UTF-8 重编码字节不是压缩传输体积。脚本为解析阻塞候选，不证明实际渲染阻塞；不读取外部 CSS、JS 或资源，不计算样式或加载时序。',
  }
}

export function experienceChecks(page) {
  const facts = page.parsed?.experienceFacts
  const images = page.parsed?.staticFacts
  return [
    {
      id: 'P-IMAGES', title: '图片使用与优化建议', pageUrl: page.finalUrl, status: images ? 'advice' : 'unverified',
      evidence: { ruleVersion: 'experience-static-1', images: images?.images ?? [], total: images?.counts?.images ?? null, truncated: images?.imagesTruncated ?? false, scope: '仅采样声明、替代文本、picture/srcset；不能从扩展名认定实际编码或体积，不能从缺尺寸或 lazy 认定缺陷，不确定首屏/LCP 位置。' },
      recommendation: '结合图片用途形成一项综合建议；有证据才建议，合理现状不强行修改，不一律要求改格式、懒加载或添加宽高。',
    },
    {
      id: 'P-PERFORMANCE', title: '加载性能基础观察', pageUrl: page.finalUrl, status: 'unverified',
      evidence: {
        ruleVersion: 'experience-static-1', declarations: facts ?? null,
        transferBytes: page.bytes ?? null, responseHeaderWaitMs: page.headerMs ?? null, singleRequestElapsedMs: page.elapsedMs ?? null,
        scope: '一次当前网络环境的文档请求参考，不是用户完整加载速度、完整 TTFB 或 Core Web Vitals；不包含图片/CSS/JS 请求和执行。',
      },
      recommendation: '只解释确有证据的文档和资源引用线索，不因 HTML 大小或脚本数量直接判加载慢；未测实际性能时说明范围，不凑优化问题。',
    },
  ]
}

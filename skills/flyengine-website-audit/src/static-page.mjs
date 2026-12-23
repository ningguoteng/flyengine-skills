function attr(node, name) {
  return node.attrs?.find(item => item.name === name)?.value ?? ''
}

function has(node, name) {
  return Boolean(node.attrs?.some(item => item.name === name))
}

function text(node) {
  if (node.nodeName === '#text') {
    return node.value
  }
  if (['script', 'style', 'template', 'noscript', 'input', 'textarea', 'select'].includes(node.tagName)) {
    return ''
  }
  return (node.childNodes ?? []).map(text).join(' ')
}

function compact(value) {
  return value.replace(/\s+/gu, ' ').trim().slice(0, 500)
}

export function staticPageFacts(nodes, url, base) {
  const ids = new Map()
  for (const node of nodes) {
    const id = attr(node, 'id')
    if (id && !ids.has(id)) {
      ids.set(id, node)
    }
  }
  function address(raw) {
    try {
      const result = new URL(raw, base)
      return raw && ['http:', 'https:'].includes(result.protocol) ? result.href : null
    } catch {
      return null
    }
  }
  const metas = nodes.filter(node => node.tagName === 'meta')
  const viewport = metas.filter(node => attr(node, 'name').toLowerCase() === 'viewport').map(node => {
    const raw = attr(node, 'content')
    const parts = raw.split(/[,;]/u).map(value => {
      const index = value.indexOf('=')
      return { name: (index < 0 ? value : value.slice(0, index)).trim().toLowerCase(), value: index < 0 ? null : value.slice(index + 1).trim().toLowerCase() }
    }).filter(part => part.name)
    return { raw, parts }
  })
  const html = nodes.find(node => node.tagName === 'html')
  const alternateNodes = nodes.filter(node => node.tagName === 'link' && attr(node, 'rel').toLowerCase().split(/\s+/u).includes('alternate') && has(node, 'hreflang'))
  const language = { lang: html ? attr(html, 'lang') : '', declared: html ? has(html, 'lang') : false, dir: html ? attr(html, 'dir') : '', alternates: alternateNodes.slice(0, 100).map(node => ({ language: attr(node, 'hreflang'), raw: attr(node, 'href'), url: address(attr(node, 'href')) })), alternatesTruncated: alternateNodes.length > 100 }
  const sharing = metas.map(node => ({ key: (attr(node, 'property') || attr(node, 'name')).toLowerCase(), content: attr(node, 'content') }))
    .filter(item => /^(?:og:|twitter:)/u.test(item.key)).slice(0, 100)
    .map(item => ({ ...item, url: ['og:url', 'og:image', 'og:image:url', 'og:image:secure_url', 'twitter:image', 'twitter:image:src'].includes(item.key) ? address(item.content) : undefined }))
  const imageNodes = nodes.filter(node => node.tagName === 'img')
  const images = imageNodes.slice(0, 400).map((node, index) => {
    let parent = node.parentNode
    let container = null
    while (parent) {
      if (['a', 'button'].includes(parent.tagName)) {
        container = { tag: parent.tagName, text: compact(text(parent)), ariaLabel: attr(parent, 'aria-label') }
        break
      }
      parent = parent.parentNode
    }
    const picture = node.parentNode?.tagName === 'picture' ? node.parentNode : null
    return {
      index, src: attr(node, 'src'), url: address(attr(node, 'src')), srcset: attr(node, 'srcset'), sizes: attr(node, 'sizes'),
      altPresent: has(node, 'alt'), alt: attr(node, 'alt'), role: attr(node, 'role'), ariaHidden: attr(node, 'aria-hidden'),
      ariaLabel: attr(node, 'aria-label'), title: attr(node, 'title'),
      width: has(node, 'width') ? attr(node, 'width') : null, height: has(node, 'height') ? attr(node, 'height') : null,
      style: attr(node, 'style').slice(0, 1000), loading: attr(node, 'loading'), decoding: attr(node, 'decoding'), fetchPriority: attr(node, 'fetchpriority'),
      pictureSources: picture ? (picture.childNodes ?? []).filter(child => child.tagName === 'source').slice(0, 20).map(child => ({ srcset: attr(child, 'srcset'), sizes: attr(child, 'sizes'), media: attr(child, 'media'), type: attr(child, 'type') })) : [],
      container,
    }
  })
  const isLabelable = node => ['button', 'select', 'textarea', 'meter', 'output', 'progress'].includes(node.tagName) || (node.tagName === 'input' && attr(node, 'type').toLowerCase() !== 'hidden')
  const labels = new Map()
  for (const label of nodes.filter(node => node.tagName === 'label')) {
    let owner
    if (has(label, 'for')) {
      const target = ids.get(attr(label, 'for'))
      owner = target && isLabelable(target) ? target : null
    } else {
      const stack = [...(label.childNodes ?? [])].reverse()
      while (stack.length) {
        const child = stack.pop()
        if (isLabelable(child)) {
          owner = child
          break
        }
        stack.push(...[...(child.childNodes ?? [])].reverse())
      }
    }
    if (owner) {
      if (!labels.has(owner)) {
        labels.set(owner, [])
      }
      labels.get(owner).push(compact(text(label)))
    }
  }
  const controlNodes = nodes.filter(node => ['input', 'button', 'select', 'textarea'].includes(node.tagName) && !(node.tagName === 'input' && attr(node, 'type').toLowerCase() === 'hidden'))
  const controls = controlNodes.slice(0, 400).map((node, index) => {
    const labelledBy = attr(node, 'aria-labelledby').trim().split(/\s+/u).filter(Boolean)
    return {
      index, tag: node.tagName, type: attr(node, 'type').toLowerCase(), id: attr(node, 'id'), name: attr(node, 'name'),
      labels: labels.get(node) ?? [], ariaLabel: attr(node, 'aria-label'),
      labelledBy: labelledBy.slice(0, 50).map(id => ({ id, found: ids.has(id), text: ids.has(id) ? compact(text(ids.get(id))) : null })),
      labelledByTruncated: labelledBy.length > 50,
      text: node.tagName === 'button' ? compact(text(node)) : '',
      imageAlternatives: node.tagName === 'button' ? (node.childNodes ?? []).filter(child => child.tagName === 'img').map(child => attr(child, 'alt')) : [],
      alt: node.tagName === 'input' && attr(node, 'type').toLowerCase() === 'image' ? attr(node, 'alt') : null,
      title: attr(node, 'title'), placeholder: attr(node, 'placeholder'), required: has(node, 'required'), disabled: has(node, 'disabled'),
      nativeValueNameUninspected: node.tagName === 'input' && ['button', 'submit', 'reset'].includes(attr(node, 'type').toLowerCase()),
    }
  })
  return {
    ruleVersion: 'static-homepage-1', viewport, language, sharing, images, controls,
    homepage: url,
    counts: { images: imageNodes.length, controls: controlNodes.length },
    imagesTruncated: imageNodes.length > 400, controlsTruncated: controlNodes.length > 400,
    sharingTruncated: metas.filter(node => /^(?:og:|twitter:)/u.test((attr(node, 'property') || attr(node, 'name')).toLowerCase())).length > 100,
    scope: '仅原始 HTML 静态声明；不加载图片、CSS、字体或内页，不计算布局和完整可访问名称，不执行交互，不采集控件 value 属性',
  }
}

export function staticChecks(page) {
  const facts = page.parsed?.staticFacts
  const ids = [
    ['U01', '移动端适配声明'], ['E17-LANG', '首页语言声明'],
    ['U11', '图片替代文本'], ['U10', '表单标签与控件名称线索'],
  ]
  return ids.map(([id, title]) => {
    let evidence
    if (!facts) {
      evidence = { error: page.error ?? '未取得可解析首页' }
    } else {
      const base = {
        ruleVersion: facts.ruleVersion,
        homepage: facts.homepage,
        scope: facts.scope,
      }
      if (id === 'U01') {
        evidence = { ...base, viewport: facts.viewport, counts: facts.counts }
      } else if (id === 'E17-LANG') {
        evidence = { ...base, language: facts.language }
      } else if (id === 'U11') {
        evidence = {
          ...base,
          imagesPath: '/pages/0/parsed/staticFacts/images',
          total: facts.counts?.images ?? null,
          sampled: facts.images?.length ?? 0,
          truncated: facts.imagesTruncated === true,
        }
      } else {
        evidence = {
          ...base,
          controls: facts.controls,
          total: facts.counts?.controls ?? null,
          sampled: facts.controls?.length ?? 0,
          truncated: facts.controlsTruncated === true,
        }
      }
    }
    return {
      id, title, pageUrl: page.finalUrl, status: facts ? 'advice' : 'unverified',
      evidence,
      recommendation: '结合实际声明及页面用途分析；空 alt、缺少可选标签或静态尺寸不自动判错，布局、资源与交互效果尚未验证。',
    }
  })
}

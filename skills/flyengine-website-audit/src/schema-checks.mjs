const SOURCES = {
  Organization: 'https://developers.google.com/search/docs/appearance/structured-data/organization',
  Article: 'https://developers.google.com/search/docs/appearance/structured-data/article',
  Product: 'https://developers.google.com/search/docs/appearance/structured-data/product-snippet',
}
const RECOMMENDED = {
  Organization: ['name', 'url', 'logo', 'address', 'telephone', 'sameAs'],
  Article: ['headline', 'author', 'datePublished', 'dateModified', 'image'],
  Product: ['image', 'description', 'brand'],
}

function valueAt(page, path) {
  return path.split('/').slice(3).reduce((value, part) => value[part.replace(/~1/g, '/').replace(/~0/g, '~')], page)
}

function hasValue(value) {
  if (value === null || value === undefined) {
    return false
  }
  if (typeof value === 'string') {
    return Boolean(value.trim())
  }
  return Array.isArray(value) ? value.some(hasValue) : true
}

export function schemaChecks(page, inventory) {
  const profiles = []
  const fields = []
  const ids = []
  const references = []
  const issues = []
  const candidates = []
  const skipped = []
  const dateFields = new Set(['datePublished', 'dateModified', 'foundingDate'])
  const urlFields = new Set(['url', 'sameAs', 'image', 'logo'])

  for (const node of inventory.nodes) {
    const data = valueAt(page, node.path)
    const scriptPath = node.path.split('/').slice(0, 6).join('/')
    const contexts = inventory.contexts.filter(context => context.path.startsWith(`${scriptPath}/`))
    // Scoped definitions and custom vocabularies need expansion; do not guess their meaning.
    const supported = contexts.length > 0 && contexts.every(context => typeof context.value === 'string' && /^https?:\/\/schema\.org\/?$/u.test(context.value))
    if (!supported) {
      skipped.push({ path: node.path, reason: '上下文缺失或含自定义定义，未执行 Schema 字段规则' })
      continue
    }

    const types = [data['@type'] ?? []].flat().filter(type => typeof type === 'string')
      .map(type => type.replace(/^https?:\/\/schema\.org\//u, ''))
    for (const type of types) {
      const profile = ['BlogPosting', 'NewsArticle'].includes(type) ? 'Article' : type
      if (!Object.hasOwn(SOURCES, profile)) {
        continue
      }
      const missingRequired = profile === 'Product' && !hasValue(data.name) ? ['name'] : []
      if (profile === 'Product' && !['offers', 'review', 'aggregateRating'].some(key => hasValue(data[key]))) {
        missingRequired.push('offers | review | aggregateRating（至少一项）')
      }
      profiles.push({
        path: node.path,
        type,
        source: SOURCES[profile],
        ruleVersion: 'google-schema-basic-2026-11-11',
        condition: profile === 'Product' ? '仅在希望获得 Google 商品摘要且页面适用时参考，不是 Schema 通用必填规则' : 'Google 对应类型指南没有统一必填字段；推荐字段按业务采用',
        missingRequired,
        missingRecommended: RECOMMENDED[profile].filter(key => !hasValue(data[key])),
        recommendationBasis: profile === 'Product' ? 'image、description、brand 是本产品的业务完善观察，不冒充 Google 商品摘要推荐字段全集' : '选取官方指南中的部分推荐字段，按业务需要采用',
        scope: '仅字段存在性，不代表嵌套实体、值或展示资格已通过验证',
      })
    }

    if (typeof data['@id'] === 'string') {
      try {
        const id = data['@id'].startsWith('_:') ? data['@id'] : new URL(data['@id'], page.finalUrl).href
        const record = { path: node.path, id, name: typeof data.name === 'string' ? data.name : null }
        if (Object.keys(data).every(key => key === '@id' || key === '@context')) {
          references.push(record)
        } else {
          ids.push(record)
        }
      } catch {
        issues.push({ path: `${node.path}/@id`, field: '@id', value: data['@id'], error: '标识无法按首页地址解析，需结合上下文确认' })
      }
    }

    for (const property of node.properties) {
      const key = property.name
      if (!dateFields.has(key) && !urlFields.has(key)) {
        continue
      }
      const values = [data[key]].flat()
      for (const value of values) {
        if (typeof value !== 'string' || !value.trim()) {
          fields.push({ path: property.path, field: key, outcome: '未按字符串规则验证', value })
          continue
        }
        let error = null
        if (urlFields.has(key)) {
          try {
            const url = new URL(value, page.finalUrl)
            if (!['http:', 'https:'].includes(url.protocol)) {
              error = '网站资源或页面地址不是 HTTP/HTTPS 地址，需确认用途'
            }
          } catch {
            error = '无法按首页地址解析 URL'
          }
        } else {
          const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/u.exec(value)
          if (match) {
            const day = `${match[1]}-${match[2]}-${match[3]}`
            const parsed = new Date(`${day}T00:00:00Z`)
            if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== day || !Number.isFinite(Date.parse(value))) {
              error = '日期或日期时间无法解析，或日历日期不存在'
            }
          } else {
            fields.push({ path: property.path, field: key, outcome: '非当前完整日期检查格式，需结合类型确认', value })
            continue
          }
        }
        const record = { path: property.path, field: key, value, error }
        fields.push(record)
        if (error) {
          issues.push(record)
        }
      }
    }
  }

  const groups = new Map()
  for (const entity of ids) {
    if (!groups.has(entity.id)) {
      groups.set(entity.id, [])
    }
    groups.get(entity.id).push(entity)
  }
  for (const [id, entities] of groups) {
    if (new Set(entities.map(entity => entity.name).filter(Boolean)).size > 1) {
      candidates.push({ id, paths: entities.map(entity => entity.path), reason: '同一标识存在不同名称；可能为别名或冲突，交给模型结合页面判断' })
    }
  }
  const unresolved = references.filter(reference => reference.id.startsWith(`${page.finalUrl.split('#')[0]}#`) && !ids.some(entity => entity.id === reference.id))
  const available = inventory.nodes.length > 0
  const evidence = {
    ruleVersion: 'schema-homepage-1',
    profiles, fields, issues, ids, references, unresolved, candidates, skipped,
    inventoryLimited: inventory.truncated || inventory.skippedScripts.length > 0,
    homepage: { title: '/pages/0/parsed/title', text: '/pages/0/parsed/text', descriptions: '/pages/0/parsed/descriptions' },
    scope: '仅首页原始 HTML；不加载上下文或引用资源，不证明企业事实真实，也不证明搜索展示资格',
  }
  return [
    ['D05', '结构化类型与首页用途', available ? 'advice' : 'unverified'],
    ['D06', '适用规则下的必填字段观察', profiles.length ? 'advice' : 'unverified'],
    ['D07', '结构化推荐信息', profiles.length ? 'advice' : 'unverified'],
    ['D08', '结构化地址与日期格式', issues.length ? 'advice' : fields.length ? 'advice' : 'unverified'],
    ['D09', '结构化信息与首页一致性', available ? 'advice' : 'unverified'],
    ['D10', '实体标识与本页引用', ids.length || references.length ? 'advice' : 'unverified'],
    ['D11', '重复实体与冲突线索', available ? 'advice' : 'unverified'],
    ['D14', '适合首页的结构化类型建议', 'advice'],
    ['D15', '结构化修改草稿', 'advice'],
  ].map(([id, title, status]) => ({
    id, title, status, pageUrl: page.finalUrl, evidence,
    recommendation: '依据已取证的首页与结构化字段分析，区分明确错误、条件建议及未知范围；无需调整时可以直接肯定。',
  }))
}

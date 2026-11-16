import { schemaChecks } from './schema-checks.mjs'

const RULE_VERSION = 'jsonld-shape-1'

function pointerPart(value) {
  return String(value).replace(/~/g, '~0').replace(/\//g, '~1')
}

function valueType(value) {
  if (value === null) {
    return 'null'
  }
  return Array.isArray(value) ? 'array' : typeof value
}

// Only inspect literal JSON-LD keywords. No remote contexts or vocabulary lookups.
export function inspectJsonLd(scripts) {
  const nodes = []
  const contexts = []
  const issues = []
  const skippedScripts = []
  let truncated = false
  let visited = 0

  for (let index = 0; index < scripts.length; index += 1) {
    const script = scripts[index]
    if (!script.validJson) {
      skippedScripts.push(index)
      continue
    }

    const rootPath = `/pages/0/parsed/jsonLd/${index}/data`
    const stack = [{ value: script.data, path: rootPath, depth: 0, requireNode: true }]

    while (stack.length) {
      const current = stack.pop()
      const value = current.value
      visited += 1
      if (visited > 2000 || current.depth > 64) {
        truncated = true
        continue
      }

      if (Array.isArray(value)) {
        for (let item = value.length - 1; item >= 0; item -= 1) {
          stack.push({ value: value[item], path: `${current.path}/${item}`, depth: current.depth + 1, requireNode: current.requireNode })
        }
        continue
      }

      if (!value || typeof value !== 'object') {
        if (current.requireNode) {
          issues.push({ path: current.path, code: 'node-shape', message: '文档根或 @graph 成员应为对象', actualType: valueType(value) })
        }
        continue
      }

      const keys = Object.keys(value)
      const isValue = Object.hasOwn(value, '@value')
      if (!isValue) {
        nodes.push({
          path: current.path,
          id: value['@id'] ?? null,
          types: value['@type'] ?? null,
          properties: keys.slice(0, 100).map(name => ({ name, valueType: valueType(value[name]), path: `${current.path}/${pointerPart(name)}` })),
          propertiesTruncated: keys.length > 100,
        })
      }

      if (Object.hasOwn(value, '@context')) {
        contexts.push({ path: `${current.path}/@context`, value: value['@context'] })
      }
      if (Object.hasOwn(value, '@id') && typeof value['@id'] !== 'string') {
        issues.push({ path: `${current.path}/@id`, code: 'id-shape', message: '@id 应为字符串', actualType: valueType(value['@id']) })
      }
      if (!isValue && Object.hasOwn(value, '@type')) {
        const types = Array.isArray(value['@type']) ? value['@type'] : [value['@type']]
        if (!types.every(type => typeof type === 'string')) {
          issues.push({ path: `${current.path}/@type`, code: 'type-shape', message: '节点 @type 应为字符串或字符串数组', actualType: valueType(value['@type']) })
        }
      }

      for (const key of keys.reverse()) {
        // Context definitions and @json literal payloads are not entity nodes.
        if (key === '@context' || key === '@value') {
          continue
        }
        const child = value[key]
        if ((child && typeof child === 'object') || key === '@graph') {
          stack.push({ value: child, path: `${current.path}/${pointerPart(key)}`, depth: current.depth + 1, requireNode: key === '@graph' })
        }
      }
    }
  }

  return {
    ruleVersion: RULE_VERSION,
    source: 'https://www.w3.org/TR/2020/REC-json-ld11-20200716/',
    nodes,
    contexts,
    issues,
    skippedScripts,
    truncated,
    scope: '仅检查原始 JSON 的节点形状、字面 @type/@id/@graph；不展开上下文、不验证词汇、必填属性或富媒体资格',
  }
}

export function jsonLdChecks(page) {
  const scripts = page.parsed.jsonLd
  const evidence = inspectJsonLd(scripts)
  const available = scripts.some(script => script.validJson)
  const limited = !available || evidence.truncated || evidence.skippedScripts.length > 0
  return [
    {
      id: 'D03',
      pageUrl: page.finalUrl,
      title: 'JSON-LD 类型声明观察',
      status: available ? 'advice' : 'unverified',
      evidence,
      recommendation: '结合实际类型、上下文与首页用途分析；类型名称被提取不代表词汇有效或适用。',
    },
    {
      id: 'D04',
      pageUrl: page.finalUrl,
      title: 'JSON-LD 基础节点结构',
      status: evidence.issues.length ? 'issue' : limited ? 'unverified' : 'pass',
      evidence,
      recommendation: evidence.issues.length ? '根据具体字段路径修正节点结构，再重新检测。' : '本次仅覆盖已列出的基础形状规则，完整 JSON-LD 语义仍需进一步验证。',
    },
    ...schemaChecks(page, evidence),
  ]
}

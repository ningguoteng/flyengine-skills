const RETIRED = new Set(['E18', 'P13-DECLARED', 'P11-DECLARED'])

export function consolidateChecks(observations) {
  const remaining = new Map(observations.filter(check => !RETIRED.has(check.id)).map(check => [check.id, check]))
  const observationIndex = new Map(observations.map((check, index) => [check.id, index]))
  const result = []

  function group(id, title, ids, preferred = ids[0], note = '') {
    const parts = ids.map(key => remaining.get(key)).filter(Boolean)
    if (!parts.length) {
      return
    }
    for (const key of ids) {
      remaining.delete(key)
    }
    const anchor = parts.find(check => check.id === preferred) ?? parts[0]
    const status = ['A11', 'E08'].includes(id) ? anchor.status : parts.some(check => check.status === 'issue') ? 'issue'
      : parts.some(check => check.status === 'advice') ? 'advice'
        : parts.some(check => check.status === 'pass') ? 'pass' : 'unverified'
    const combined = {
      id, title, status, pageUrl: anchor.pageUrl,
      sourceIds: parts.map(check => check.id),
      evidence: {
        ...(anchor.evidence && typeof anchor.evidence === 'object' && !Array.isArray(anchor.evidence) ? anchor.evidence : {}),
        // 来源检查只保留定位信息，完整证据仍保存在 observations 原路径，避免整份重复复制。
        components: parts.map(part => ({
          id: part.id,
          title: part.title,
          status: part.status,
          pageUrl: part.pageUrl,
          evidencePath: observationIndex.has(part.id) ? `/observations/${observationIndex.get(part.id)}/evidence` : null,
        })),
        note,
      },
      recommendation: '根据实际证据形成一条有价值的评价，合并同因建议；未执行的子检查仅说明范围，不当作独立问题。',
    }
    result.push(combined)
    return combined
  }

  group('A05', '访问加密与证书', ['A05', 'A06', 'A07'], 'A05', '汇总实际 HTTPS、证书和 HTTP 入口跳转证据，未知子验证不等于全部通过，不重复列多个正常或同因异常。')
  group('A11', '持续加密访问配置', ['A11', 'A11-DETAIL'], 'A11-DETAIL', 'includeSubDomains 和 preload 不是所有网站的强制项，不因缺少就自动要求改动。')
  group('A12', '内容加载安全策略', ['A12', 'A12-DETAIL'], 'A12-DETAIL')
  // MIME and referrer policies solve different problems: keep two independent rows.
  const details = remaining.get('A14-DETAIL')
  remaining.delete('A14-DETAIL')
  for (const [id, title, field] of [['A14-MIME', '资源类型识别保护', 'mime'], ['A14-REF', '访问来源信息策略', 'referrer']]) {
    const original = remaining.get(id)
    if (original) {
      remaining.set(id, { ...original, title, evidence: { original: original.evidence, details: details?.evidence?.[field] ?? null } })
    }
  }
  group('E01', '搜索抓取规则', ['E01', 'E02', 'E03'], 'E03')
  group('E04', '索引与摘要展示声明', ['E04', 'E04-DETAIL'], 'E04-DETAIL')
  const sitemap = group('E05', '站点地图', ['E05', 'E05-ENTRIES', 'E07'], 'E05', '文件不存在或不可解析时，只说明一次，条目和更新时间检查随之跳过，不要求补齐 lastmod。')
  if (sitemap && !observations.find(check => check.id === 'E05-ENTRIES')?.evidence?.available) {
    sitemap.evidence.components = sitemap.evidence.components.filter(check => check.id === 'E05')
  }
  const canonical = group('E08', '页面规范地址', ['E08', 'E08-HEADER', 'E09'], 'E08-HEADER', '规范声明缺失不等于错误，也不要求先补 Sitemap 才能评价 Canonical。没有声明时不再列一个无关系可对照的问题。')
  if (canonical && Array.isArray(canonical.evidence.declarations) && !canonical.evidence.declarations.length) {
    canonical.evidence.components = canonical.evidence.components.filter(check => check.id === 'E08-HEADER')
  }
  group('E21', '关键词与首页主题表达', ['E21', 'E22'], 'E21', '关键词标签缺失本身不直接扣分，结合实际主题与自然表达评价。')

  const structure = observations.find(check => check.id === 'D03')?.evidence
  const structuredIds = ['D01-D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'D09', 'D10', 'D11', 'D14', 'D15']
  if (!structure?.nodes?.length) {
    const structureGroup = group('D-STRUCTURE', '结构化信息与适用建议', structuredIds, 'D01-D02', '没有可用节点时合成一项。只说本次原始 HTML 未发现或未能解析 JSON-LD，不外推没有 Microdata/RDFa。不列一串无字段可查；需要时附同项草稿，草稿不算线上通过。')
    if (structureGroup) {
      structureGroup.evidence.components = structureGroup.evidence.components.filter(check => check.id === 'D01-D02' || (check.id === 'D04' && check.status === 'issue'))
    }
  } else {
    group('D-SYNTAX', '结构化语法与基础结构', ['D01-D02', 'D03', 'D04'], 'D04')
    group('D-TYPE', '结构化类型与字段适用性', ['D05', 'D06', 'D07', 'D08', 'D14', 'D15'], 'D06', '区分类型选择、条件必填与推荐信息，附草稿不单列问题或通过项。')
    group('D-CONSISTENCY', '结构化内容与实体一致性', ['D09', 'D10', 'D11'], 'D09', '与语法正确是不同判断；指出确有证据的矛盾，不把别名当冲突。')
  }
  group('T-CONTENT', 'AI 内容导航与采用建议', ['T01-T03', 'T-CONTENT'], 'T-CONTENT', 'llms.txt 与 llms-full.txt 都是可选补充。目录与全文文件在同项评价；缺少不扣分、不等于 AI 没有入口或不被收录。全文不强制套目录格式，草稿仍仅针对 llms.txt，不重复计问题。')
  if (remaining.has('P-IMAGES')) {
    group('P-IMAGES', '图片使用与优化建议', ['P-IMAGES', 'U11'], 'P-IMAGES', '替代文本和图片声明作为同一图片使用问题评价，不重复列 alt 项；缺少宽高、现代格式或 lazy 不是缺陷的充分证据。')
  }
  const mobile = remaining.get('U01')
  if (mobile) {
    remaining.set('U01', { ...mobile, evidence: { ...mobile.evidence, layout: observations.find(check => check.id === 'P-PERFORMANCE')?.evidence?.declarations ?? null, note: '仅移动适配声明与有限内联样式线索，不等于实际响应式布局；无内联字号不能推断默认 16px，无静态固定宽度不能证明没有溢出。' } })
  }

  result.push(...remaining.values())
  return result
}

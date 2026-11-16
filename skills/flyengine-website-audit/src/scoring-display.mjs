export const SCORE_DIMENSIONS = {
  website: [
    ['访问与基础安全', 15], ['加载性能与资源质量', 15], ['手机适配与可用性', 15],
    ['SEO 与搜索基础', 15], ['站点结构与链接', 10], ['内容表达与企业信任', 15], ['联系与转化路径', 15],
  ],
  ai: [
    ['可访问与可提取', 30], ['可发现与规范性', 20], ['内容可回答性', 25],
    ['主体表达与证据', 15], ['可引用与可追溯', 10],
  ],
}

export function gradeForScore(score) {
  if (!Number.isFinite(score) || score < 0 || score > 100) throw new Error('无效评分')
  const value = Math.floor(score)
  const levels = [[95, 'SSR', '卓越'], [90, 'SS', '优秀'], [80, 'S', '良好'], [70, 'A', '尚可'], [60, 'B', '待提升'], [0, 'C', '需重点改善']]
  const [, grade, label] = levels.find(([minimum]) => value >= minimum)
  return { value, grade, label }
}

// Only display a complete set of evaluated dimensions from a versioned scoring result.
export function scorePresentation(scoring, kind) {
  const definitions = SCORE_DIMENSIONS[kind]
  const source = scoring?.[kind]
  const dimensions = definitions.map(([name, weight]) => {
    const match = source?.dimensions?.find(item => item.name === name)
    const valid = Number.isFinite(match?.score) && match.score >= 0 && match.score <= 100
      && Number.isFinite(match?.coverage) && match.coverage >= 0.8 && match.coverage <= 1
    return { name, weight, score: valid ? match.score : null }
  })
  const ready = source?.status === 'ready' && typeof source.ruleVersion === 'string'
    && source.ruleVersion.trim().length > 0 && dimensions.every(item => item.score !== null)
  if (!ready) return { ready: false, dimensions }
  const total = dimensions.reduce((sum, item) => sum + item.score * item.weight / 100, 0)
  return { ready: true, dimensions, ruleVersion: source.ruleVersion, ...gradeForScore(total) }
}

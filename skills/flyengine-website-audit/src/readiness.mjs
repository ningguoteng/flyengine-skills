import { SCORE_DIMENSIONS } from './scoring-display.mjs'

export const READINESS_RULES = [
  { id: 'accessible', dimension: 0, weight: 0.5, source: 'program', meaning: '本次首页成功返回可解析 HTML' },
  { id: 'extractable', dimension: 0, weight: 0.5, source: 'program', meaning: '原始 HTML 可提取实际文本，不代表已验证 JS 页面完整性' },
  { id: 'indexDeclaration', dimension: 1, weight: 0.5, source: 'program', meaning: '本次通用/Googlebot 页面指令及可判断的 robots 声明没有显式阻断首页，文件 404/410 为未声明规则；不代表实际已收录或所有 AI 爬虫获准访问' },
  { id: 'topic', dimension: 1, weight: 0.5, source: 'model', meaning: '标题与首页主题和实际用途一致、明确，没有明显堆砌或夸大' },
  { id: 'audience', dimension: 2, weight: 0.4, source: 'model', meaning: '能理解面向谁、解决什么需求；个人站按读者目的判断' },
  { id: 'offer', dimension: 2, weight: 0.3, source: 'model', meaning: '按当前页面用途判断核心服务、产品、内容范围或作品是否说明清楚；列表不要求文章全文' },
  { id: 'questions', dimension: 2, weight: 0.3, source: 'model', meaning: '回答与本站目标相关的选择、使用或下一步问题，不强制 FAQ 形式' },
  { id: 'identity', dimension: 3, weight: 0.6, source: 'model', meaning: '企业/品牌/作者等主体及其业务关系清楚，不要求个人站具备企业资质' },
  { id: 'support', dimension: 3, weight: 0.4, source: 'model', meaning: '重要主张有适合该站的说明或可见依据，不核验经营或材料真实性' },
  { id: 'specificFacts', dimension: 4, weight: 0.5, source: 'model', meaning: '有适合当前用途的具体说明、事实或条件；列表可依据内容描述和摘要，不推断未读取文章质量，不强制公开价格和保密参数' },
  { id: 'traceability', dimension: 4, weight: 0.5, source: 'model', meaning: '当前可见说明能定位到主体、段落或清楚的内容入口，时效主张有必要日期或出处；入口存在不证明内页内容真实' },
]

export function computeReadiness(result, analysis) {
  const page = result.pages[0]
  const content = page?.parsed?.contentEvidence
  const contextReady = analysis?.readiness?.access === 'content' && Boolean(content) && Boolean(page.parsed) && !page.error && page.status >= 200 && page.status < 300
  const model = new Map((analysis?.readiness?.criteria ?? []).map(criterion => [criterion.id, criterion]))
  const converted = { met: 1, partial: 0.5, notMet: 0, unknown: null }
  const source = result.observations ?? result.checks
  const sourceKey = result.observations ? 'observations' : 'checks'
  const detail = source.find(check => check.id === 'E04-DETAIL')
  const robots = source.find(check => check.id === 'E03')
  const criteria = READINESS_RULES.map(rule => {
    let value = null
    let evidence = []
    let finding = '证据或上下文不足，未评分'
    if (contextReady && rule.source === 'program') {
      if (rule.id === 'accessible') {
        value = page.status >= 200 && page.status < 300 && !page.error ? 1 : null
        evidence = [{ path: '/pages/0/status' }]
        finding = '依据本次首页响应，不代表浏览器或真实爬虫访问'
      } else if (rule.id === 'extractable') {
        value = content.regions.some(region => region.text.trim()) || page.parsed.text?.trim() ? 1 : null
        evidence = [{ path: '/pages/0/parsed/contentEvidence/regions' }]
        finding = '仅依据原始 HTML 文本可提取性，不证明页面渲染完整'
      } else if (detail?.evidence?.googlebot) {
        const decision = robots?.evidence?.decisions?.find(decision => decision.agent === 'googlebot')
        const readable = robots && robots.status !== 'unverified' && decision
        const absent = robots && !robots.evidence.error && [404, 410].includes(robots.evidence.status)
        value = detail.evidence.googlebot.noindex ? 0 : readable ? (decision.allowed ? 1 : 0) : absent ? 1 : null
        evidence = [{ path: `/${sourceKey}/${source.indexOf(detail)}/evidence` }]
        if (robots) {
          evidence.push({ path: `/${sourceKey}/${source.indexOf(robots)}/evidence` })
        }
        finding = '只评价首页显式阻断线索；robots 缺失不自动扣分，错误或不完整规则保留未知，不等于已验证爬虫或 AI 引用'
      }
    } else if (contextReady && rule.source === 'model') {
      const supplied = model.get(rule.id)
      if (supplied) {
        value = converted[supplied.status]
        evidence = supplied.evidence
        finding = supplied.finding
      }
    }
    return { ...rule, value, evidence, finding }
  })
  const dimensions = SCORE_DIMENSIONS.ai.map(([name], index) => {
    const rules = criteria.filter(criterion => criterion.dimension === index)
    const known = rules.filter(criterion => criterion.value !== null)
    const coverage = known.reduce((sum, criterion) => sum + criterion.weight, 0)
    const score = coverage >= 0.8 ? known.reduce((sum, criterion) => sum + criterion.value * criterion.weight * 100, 0) / coverage : null
    return { name, score, coverage }
  })
  return {
    status: contextReady && dimensions.every(dimension => dimension.score !== null) ? 'ready' : 'pending',
    ruleVersion: 'ai-readiness-homepage-v1',
    scope: '首页静态与内容准备度，不是实际 AI 收录率、引用概率或网站完整综合分',
    dimensions, criteria,
  }
}

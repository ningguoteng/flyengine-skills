import { inspectJsonLd } from './jsonld.mjs'
import { READINESS_RULES } from './readiness.mjs'

const STATUSES = new Set(['pass', 'issue', 'advice', 'unverified'])
const CONTENT_CHECKS = new Set(['C01', 'C02', 'B01', 'G05'])

function text(value, field, limit) {
  if (typeof value !== 'string' || !value.trim() || value.length > limit) {
    throw new Error(`${field} 需要非空文本，最多 ${limit} 字符`)
  }
  return value.trim()
}

export function evidenceAt(result, pointer) {
  if (typeof pointer !== 'string' || !/^\/(pages|files|checks|observations)\//u.test(pointer)) {
    throw new Error('证据必须指向原始 pages、files、checks 或 observations 数据')
  }
  let value = result

  for (const encoded of pointer.slice(1).split('/')) {
    const key = encoded.replace(/~1/g, '/').replace(/~0/g, '~')
    if (!value || typeof value !== 'object' || !Object.hasOwn(value, key)) {
      throw new Error(`证据路径不存在 ${pointer}`)
    }
    value = value[key]
  }
  return value
}

export function validateAnalysis(result, input) {
  if (input?.schemaVersion !== 1 || input.resultId !== result.id) {
    throw new Error('分析必须对应当前检测编号及格式版本')
  }
  const summary = text(input.summary, 'summary', 1500)
  if (!Array.isArray(input.items) || input.items.length > 100) {
    throw new Error('items 需要最多一百项的数组')
  }
  const checkIds = new Set(result.checks.map(check => check.id))
  const seen = new Set()
  const items = input.items.map(item => {
    if (!item || typeof item !== 'object') {
      throw new Error('分析项目必须为对象')
    }
    const checkId = text(item.checkId, 'checkId', 50)
    if (result.presentationVersion === 'consolidated-v1' && !checkIds.has(checkId)) {
      throw new Error('新版本只分析 checks 中的合并项目，不再追加重复的旧可选评价')
    }
    if ((!checkIds.has(checkId) && !CONTENT_CHECKS.has(checkId)) || seen.has(checkId)) {
      throw new Error(`未知或重复的分析项 ${checkId}`)
    }
    seen.add(checkId)
    if (!STATUSES.has(item.status)) {
      throw new Error(`无效分析状态 ${checkId}`)
    }
    const needsChange = item.status === 'unverified' ? null : item.status !== 'pass'
    if (item.needsChange !== needsChange) {
      throw new Error(`是否调整与分析状态不一致 ${checkId}`)
    }
    if (!Array.isArray(item.evidence) || !item.evidence.length || item.evidence.length > 8) {
      throw new Error(`每项分析需要一至八条证据 ${checkId}`)
    }
    const evidence = item.evidence.map(reference => {
      const value = evidenceAt(result, reference?.path)
      if (reference.quote === undefined) {
        return { path: reference.path }
      }
      const quote = text(reference.quote, 'quote', 2000)
      const content = typeof value === 'string' ? value : JSON.stringify(value)
      if (!content.includes(quote)) {
        throw new Error(`证据摘录与资料不一致 ${checkId}`)
      }
      return { path: reference.path, quote }
    })
    const recommendation = item.recommendation ?? ''
    if (typeof recommendation !== 'string' || recommendation.length > 3000) {
      throw new Error('建议文本最多三千字符')
    }
    if (['issue', 'advice'].includes(item.status) && !recommendation.trim()) {
      throw new Error(`改善项需要具体建议 ${checkId}`)
    }
    let draft
    if (item.draft !== undefined) {
      if (!['D15', 'D-STRUCTURE', 'D-TYPE'].includes(checkId) || !item.draft || typeof item.draft !== 'object') {
        throw new Error('结构化草稿只允许用于结构化适用建议项')
      }
      const serialized = JSON.stringify(item.draft.data)
      if (!serialized || serialized.length > 16000 || !item.draft.data || typeof item.draft.data !== 'object') {
        throw new Error('草稿需要不超过 16000 字符的 JSON 对象或对象数组')
      }
      const inspected = inspectJsonLd([{ validJson: true, data: item.draft.data }])
      if (inspected.issues.length || inspected.truncated) {
        throw new Error('草稿存在基础结构异常或超出检查范围')
      }
      if (!Array.isArray(item.draft.missingFacts) || item.draft.missingFacts.length > 20) {
        throw new Error('草稿 missingFacts 需要最多二十项的数组')
      }
      draft = {
        data: item.draft.data,
        missingFacts: item.draft.missingFacts.map(value => text(value, 'missingFacts', 300)),
        status: 'pending-confirmation',
        validation: '仅验证 JSON 和基础节点形状，事实、适用性及完整属性需确认；尚未部署',
      }
    }
    return {
      checkId,
      status: item.status,
      needsChange,
      title: text(item.title, 'title', 120),
      finding: text(item.finding, 'finding', 3000),
      recommendation: recommendation.trim(),
      evidence,
      ...(draft ? { draft } : {}),
    }
  })
  for (const id of checkIds) {
    if (!seen.has(id)) {
      throw new Error(`分析遗漏已采集检查 ${id}`)
    }
  }
  const normalized = { schemaVersion: 1, resultId: result.id, summary, items }
  if (input.headline !== undefined) {
    const headline = text(input.headline, 'headline', 160)
    if (/[\r\n]/u.test(headline)) throw new Error('一句话结论需要单行文本')
    normalized.headline = headline
  }
  if (input.tasks !== undefined) {
    if (!Array.isArray(input.tasks) || input.tasks.length > 12) {
      throw new Error('整改任务需要最多十二项的数组')
    }
    const statusById = new Map(items.map(item => [item.checkId, item.status]))
    const used = new Set()
    normalized.tasks = input.tasks.map((task, taskIndex) => {
      const taskLabel = `第 ${taskIndex + 1} 个整改任务`
      if (!task || !['fix', 'verify', 'improve', 'optional'].includes(task.priority)) {
        throw new Error(`${taskLabel}需要有效优先级`)
      }
      if (!Array.isArray(task.checkIds) || !task.checkIds.length || task.checkIds.length > 12) {
        throw new Error(`${taskLabel}需要引用本次一至十二条不同的检查`)
      }
      const unknown = task.checkIds.filter(id => !statusById.has(id))
      if (unknown.length) {
        throw new Error(`${taskLabel}引用本次未分析的检查 ${unknown.join(', ')}`)
      }
      const duplicated = task.checkIds.filter((id, index) => task.checkIds.indexOf(id) !== index)
      if (duplicated.length) {
        throw new Error(`${taskLabel}引用了重复的检查 ${[...new Set(duplicated)].join(', ')}`)
      }
      const actionable = task.checkIds.filter(id => ['issue', 'advice'].includes(statusById.get(id)))
      const relevant = task.priority === 'verify'
        ? task.checkIds.filter(id => statusById.get(id) !== 'pass')
        : actionable
      if (!relevant.length) {
        throw new Error(`${taskLabel}没有可处理或待核查的检查（${task.checkIds.join(', ')} 当前为 pass；verify 需要非 pass）`)
      }
      const reused = relevant.filter(id => used.has(id))
      if (reused.length) {
        throw new Error(`${taskLabel}重复交办 ${reused.join(', ')}；同一检查只能出现在一个任务中`)
      }
      relevant.forEach(id => used.add(id))
      return {
        priority: task.priority,
        checkIds: task.checkIds,
        title: text(task.title, '任务标题', 120),
        finding: text(task.finding, '任务发现', 600),
        impact: text(task.impact, '任务影响', 600),
        action: text(task.action, '任务建议', 800),
        owner: text(task.owner, '建议执行角色', 80),
        acceptance: text(task.acceptance, '任务完成标准', 800),
      }
    })
  }
  if (input.overview !== undefined) {
    const keys = ['access', 'content', 'identity', 'action']
    if (!input.overview || typeof input.overview !== 'object' || Array.isArray(input.overview)
      || Object.keys(input.overview).some(key => !keys.includes(key))) {
      throw new Error('报告概览包含无效栏目')
    }
    normalized.overview = Object.fromEntries(Object.entries(input.overview).map(([key, entry]) => {
      if (!entry || !Array.isArray(entry.checkIds) || !entry.checkIds.length || entry.checkIds.length > 8
        || entry.checkIds.some(id => !seen.has(id))) {
        throw new Error('报告概览需要引用本次一至八条检查')
      }
      return [key, {
        title: text(entry.title, '概览结论', 90),
        finding: text(entry.finding, '概览说明', 240),
        checkIds: entry.checkIds,
      }]
    }))
  }
  if (input.priorityIds !== undefined) {
    if (!Array.isArray(input.priorityIds) || input.priorityIds.length > 5 || new Set(input.priorityIds).size !== input.priorityIds.length) {
      throw new Error('priorityIds 需要最多五个不重复的检查编号')
    }
    for (const id of input.priorityIds) {
      if (!items.some(item => item.checkId === id && ['issue', 'advice'].includes(item.status))) {
        throw new Error('优先建议必须引用本次已保存的改善项')
      }
    }
    normalized.priorityIds = input.priorityIds
  }
  if (input.readiness !== undefined) {
    const readiness = input.readiness
    if (!readiness || !['enterprise', 'personal', 'blog', 'portfolio', 'unknown'].includes(readiness.siteType) || !['content', 'limited', 'unknown'].includes(readiness.access)) {
      throw new Error('readiness 需要有效网站类型和可读范围')
    }
    const modelIds = new Set(READINESS_RULES.filter(rule => rule.source === 'model').map(rule => rule.id))
    const seenCriteria = new Set()
    if (!Array.isArray(readiness.criteria) || readiness.criteria.length > modelIds.size) {
      throw new Error('readiness.criteria 超出当前评分规则范围')
    }
    const criteria = readiness.criteria.map(criterion => {
      if (!criterion || !modelIds.has(criterion.id) || seenCriteria.has(criterion.id) || !['met', 'partial', 'notMet', 'unknown'].includes(criterion.status)) {
        throw new Error('无效或重复的评分准则，程序事实准则不能由模型提供')
      }
      seenCriteria.add(criterion.id)
      return { id: criterion.id, status: criterion.status, finding: text(criterion.finding, '准则 finding', 2000), evidence: supportingEvidence(result, criterion.evidence) }
    })
    normalized.readiness = {
      siteType: readiness.siteType, access: readiness.access,
      finding: text(readiness.finding, '上下文 finding', 2000), evidence: supportingEvidence(result, readiness.evidence), criteria,
    }
  }
  const llmsItem = input.items.find(item => item.checkId === 'T-CONTENT')
  if (llmsItem?.textDraft !== undefined) {
    const content = text(llmsItem.textDraft?.content, 'llms.txt 草稿', 20000)
    if (!/^#\s+\S/mu.test(content) || !Array.isArray(llmsItem.textDraft.missingFacts) || llmsItem.textDraft.missingFacts.length > 20) {
      throw new Error('llms 草稿需有标题和最多二十项待补资料')
    }
    const allowed = new Set([result.inputUrl, ...result.pages.map(page => page.finalUrl), ...result.pages.flatMap(page => page.parsed?.links?.map(link => link.url) ?? []), ...result.pages.flatMap(page => page.parsed?.contentEvidence?.links?.filter(link => link.kind === 'web').map(link => link.target) ?? [])])
    for (const check of result.checks) {
      if (check.id === 'T-CONTENT') {
        for (const link of [...(check.evidence?.llms?.links ?? []), ...(check.evidence?.llmsFull?.links ?? [])]) {
          allowed.add(link.url)
        }
      }
    }
    for (const link of content.matchAll(/\[[^\]]*\]\(([^\s)]+)\)/gu)) {
      if (!allowed.has(link[1])) {
        throw new Error('llms 草稿引用了未取得声明依据的链接')
      }
    }
    normalized.items.find(item => item.checkId === 'T-CONTENT').textDraft = {
      content, missingFacts: llmsItem.textDraft.missingFacts.map(value => text(value, '待补资料', 300)), status: 'pending-confirmation',
      validation: '仅校验标题、大小及 Markdown 链接来自已取证声明，事实和内容仍待确认；尚未部署',
    }
  }
  return normalized
}

function supportingEvidence(result, references) {
  if (!Array.isArray(references) || !references.length || references.length > 8) {
    throw new Error('上下文及评分准则需要一至八条真实证据')
  }
  return references.map(reference => {
    const value = evidenceAt(result, reference?.path)
    if (reference.quote === undefined) {
      return { path: reference.path }
    }
    const quote = text(reference.quote, 'quote', 2000)
    const source = typeof value === 'string' ? value : JSON.stringify(value)
    if (!source.includes(quote)) {
      throw new Error('评分证据摘录与资料不一致')
    }
    return { path: reference.path, quote }
  })
}

export function reportChecks(result) {
  if (!result.analysis) {
    return result.checks
  }
  const analysis = validateAnalysis(result, result.analysis)
  const original = new Map(result.checks.map(check => [check.id, check]))
  return analysis.items.map(item => ({
    ...original.get(item.checkId),
    id: item.checkId,
    pageUrl: original.get(item.checkId)?.pageUrl ?? result.pages[0]?.finalUrl ?? result.inputUrl,
    title: item.title,
    status: item.status,
    modelAnalysis: item,
  }))
}

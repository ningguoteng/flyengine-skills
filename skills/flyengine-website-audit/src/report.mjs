import { readFile, writeFile, rename, rm } from 'node:fs/promises'
import { createHash, randomUUID } from 'node:crypto'
import { renderWebsiteReport, reportTitle } from './bento-report.mjs'
import { reportChecks } from './analysis.mjs'
import { computeReadiness } from './readiness.mjs'

const labels = { pass: '表现正常', issue: '需要处理', advice: '可进一步完善', unverified: '暂未验证' }

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character])
}

function link(value, label = value) {
  try {
    const url = new URL(value)
    if (!['http:', 'https:'].includes(url.protocol)) return escapeHtml(label)
    return `<a href="${escapeHtml(url.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
  } catch {
    return escapeHtml(label)
  }
}

function statusCounts(checks) {
  const counts = { pass: 0, issue: 0, advice: 0, unverified: 0 }
  for (const check of checks) {
    if (!Object.hasOwn(counts, check.status)) throw new Error('检测结果包含未知状态')
    counts[check.status] += 1
  }
  return counts
}

function explain(check) {
  if (check.modelAnalysis) return { title: check.modelAnalysis.title, finding: check.modelAnalysis.finding, action: check.modelAnalysis.recommendation }
  const data = check.evidence ?? {}
  const present = check.status === 'pass'
  const unavailable = check.status === 'unverified'
  if (check.id === 'P-PERFORMANCE') {
    return { title: check.title, finding: '已取得单次文档请求及直接资源声明，页面实际加载与渲染性能尚未测量。', action: '' }
  }
  if (check.sourceIds) {
    return { title: check.title, finding: check.evidence?.note || '本次已记录相关声明及检查范围，待结合网站用途分析。', action: '' }
  }
  if (['E02', 'E03', 'E04-DETAIL', 'E05-ENTRIES', 'E07', 'E08-HEADER', 'E09', 'A07', 'A10', 'A11-DETAIL', 'A12-DETAIL', 'A13', 'A14-DETAIL', 'A15', 'U01', 'E17-LANG', 'E18', 'U11', 'P13-DECLARED', 'P11-DECLARED', 'U10', 'C-DECISION', 'B-ACTION', 'G-READINESS', 'T-CONTENT'].includes(check.id)) {
    return {
      title: check.title,
      finding: unavailable ? '现有证据不足以完成这项判断，缺失或受限情况已记录。' : '已记录本次首页和文件中的实际规则或声明，待结合网站用途分析。',
      action: '',
    }
  }
  if (unavailable) return { title: check.title, finding: '本次未能完成这项检查，当前证据不足以判断。', action: '请确认网站可以公开访问，稍后重新检测。' }
  switch (check.id) {
    case 'D03': return { title: '结构化类型声明', finding: `已整理 ${data.nodes?.length ?? 0} 个结构化对象及上下文，词汇有效性和页面适用性尚待分析。`, action: '根据实际声明及首页内容评价类型用途，不把类型名称存在视为验证通过。' }
    case 'D04': return { title: '结构化基础节点结构', finding: data.issues?.length ? `发现 ${data.issues.length} 处基础节点形状异常，具体字段路径已保存。` : '已检查本次可读取数据的基础节点形状，完整语义验证尚未执行。', action: data.issues?.length ? '按证据中的字段路径修正异常，再重新检测。' : '' }
    case 'A11': return { title: '加密访问的持续保护', finding: '已记录网站对后续加密访问的保护配置。', action: '请维护人员确认浏览器能持续优先使用安全连接，具体策略有效性尚待验证。' }
    case 'A12': return { title: '页面内容加载保护', finding: '已记录网站对脚本、图片等内容加载来源的限制配置。', action: '请维护人员结合第三方组件评估保护策略，避免影响正常业务功能。' }
    case 'A14-MIME': return { title: '文件类型安全保护', finding: '已记录网站对浏览器识别文件类型的保护配置。', action: '请维护人员检查相关保护设置及资源类型，当前尚未验证配置有效性。' }
    case 'A14-REF': return { title: '访问来源信息保护', finding: '已记录网站对外部请求携带访问来源信息的配置。', action: '请维护人员结合隐私需求和统计功能评估来源信息策略。' }
    case 'A02': return { title: '网站能否正常打开', finding: present ? '本次访问已成功打开页面。' : '本次访问收到异常响应，可能影响访客查看内容。', action: present ? '继续保持页面稳定可访问。' : '请网站维护人员检查该页面是否存在、访问限制及服务器状态。' }
    case 'A05': return { title: '访问连接是否加密', finding: present ? '页面使用有效的 HTTPS 加密连接。' : '页面当前使用未加密的 HTTP 连接。', action: present ? '保持证书自动续期，并确保重要页面使用加密连接。' : '配置 HTTPS，让访客通过加密连接访问网站。' }
    case 'A06': return { title: '安全证书是否有效', finding: `本次取得的证书距离到期约 ${Number(data.remainingDays)} 天。`, action: present ? '保留自动续期机制，定期关注证书状态。' : '请维护人员检查证书续期，避免到期后出现访问警告。' }
    case 'A09': return { title: '页面资源的加密声明', finding: present ? '本次读取的页面中，未发现明确使用非加密地址的已检查资源。' : `发现 ${Array.isArray(data) ? data.length : '部分'} 个资源声明使用非加密地址。`, action: '统一图片、脚本等资源的加密访问地址，浏览器实际加载情况需另行验证。' }
    case 'E10': return { title: '页面标题', finding: present ? `当前标题为“${String(data)}”。` : '当前页面缺少有效标题。', action: present ? '结合业务确认标题能准确表达当前页面主题。' : '补充品牌与本页业务主题，让访客和搜索工具更容易理解页面。' }
    case 'E11': return { title: '页面简介', finding: present ? `当前简介为“${data[0]}”。` : '当前页面缺少有效简介，或存在多份需要确认的简介。', action: '用简洁、具体的文字概括本页提供的产品、服务或内容。' }
    case 'E21': return {
      title: '关键词标签',
      finding: data.totalCount ? `首页设置了 ${Number(data.totalCount)} 个关键词条目，例如“${(data.keywords ?? []).slice(0, 6).join('、')}”。${data.duplicates?.length ? '其中有重复条目。' : ''}${data.tagCount > 1 ? '页面存在多份关键词标签。' : ''}${data.excessive ? '配置较多或重复较明显，建议确认是否需要精简。' : ''}` : '首页未设置有效的关键词标签。',
      action: '结合主营产品、服务和地区保留有意义的词，避免重复堆砌。缺少该标签本身不直接影响本报告评分。',
    }
    case 'E22': {
      const locationNames = { title: '标题', description: '简介', heading: '主要标题', body: '已提取正文' }
      const samples = (data.usage ?? []).slice(0, 5).map(item => `“${item.keyword}”${item.foundIn.length ? `出现在${item.foundIn.map(name => locationNames[name]).join('、')}` : '在已检查的标题、简介、主要标题和正文中未找到原词'}`)
      return {
        title: '首页关键词表达',
        finding: samples.length ? `${samples.join('；')}。` : `可从当前标题“${data.title || '未设置'}”及首页主标题梳理业务核心词。`,
        action: '优先让标题和正文自然表达主营业务。这里只观察原词出现位置，同义表达和业务相关性还需结合实际内容确认。',
      }
    }
    case 'E13': return { title: '主要内容标题', finding: present ? '页面已提供主要标题，便于识别内容主题。' : '当前未发现清晰的一级主标题。', action: '确认主要标题与实际业务一致，并用合理的小标题组织内容。' }
    case 'E08': return { title: '页面规范地址', finding: present ? '页面已声明格式一致的规范地址。' : check.status === 'issue' ? '发现无效或互相冲突的规范地址声明。' : '当前未发现规范地址声明。', action: '请维护人员根据页面是否存在多个访问地址，确认规范地址配置。' }
    case 'E04': return { title: '搜索展示限制', finding: present ? '本次检查的通用指令中，未发现禁止索引的声明。' : '页面声明了禁止搜索索引，需要确认是否符合预期。', action: '公开展示页可请维护人员确认索引设置，私有页面按实际需要保留限制。' }
    case 'D01-D02': return { title: '结构化信息', finding: present ? `发现 ${Number(data.count)} 份可解析的 JSON-LD 标记。` : check.status === 'issue' ? '页面已有结构化信息，但其中存在语法错误。' : '当前页面未发现 JSON-LD 结构化信息。', action: present ? '继续核对标记类型、字段及页面事实是否一致，完整属性验证尚未执行。' : '结合企业介绍、产品或文章用途，补充或修正对应的结构化信息。' }
    case 'E01': return { title: '搜索访问规则文件', finding: present ? '已取得网站的 robots.txt 文件。' : check.status === 'issue' ? '访问规则文件返回了异常内容。' : '当前未找到网站的 robots.txt 文件。', action: '根据需要配置搜索抓取规则；具体爬虫能否访问还需进一步检查。' }
    case 'E05': return { title: '网站内容地图', finding: present ? `已取得可解析的站点地图，其中包含 ${Number(data.count)} 个条目。` : check.status === 'issue' ? '站点地图内容存在格式或结构问题。' : '当前未找到站点地图。', action: '内容较多的网站可维护站点地图，帮助搜索工具发现重要页面。' }
    case 'T01-T03': return { title: 'AI 内容导航文件', finding: present ? '已取得 llms.txt，并识别到网站介绍标题。' : check.status === 'issue' ? 'AI 内容导航文件返回了异常内容。' : '当前未找到完整的 llms.txt 内容导航文件。', action: '可按需要整理企业简介与重要内容链接。文件的存在与 AI 实际引用分别验证。' }
    default: return { title: check.title, finding: '本次已记录该项配置，是否需要调整取决于网站用途。', action: '请维护人员结合现有功能评估配置，当前尚未完成策略有效性验证。' }
  }
}

export async function renderReport(result, templatePath) {
  if (result.schemaVersion !== 1 || !Array.isArray(result.checks) || !Array.isArray(result.pages)) throw new Error('不支持的检测结果格式')
  const template = await readFile(templatePath, 'utf8')
  const checks = reportChecks(result)
  const scoring = result.scoring?.ai?.ruleVersion === 'ai-readiness-homepage-v1'
    ? { ...result.scoring, ai: computeReadiness(result, result.analysis) }
    : result.scoring
  statusCounts(checks)
  const content = renderWebsiteReport(result, checks, scoring, { esc: escapeHtml, link, explain })
  const controls = /<script id="report-controls">([\s\S]*?)<\/script>/u.exec(template)?.[1]
  if (controls === undefined) throw new Error('报告模板缺少交互脚本')
  const scriptHash = createHash('sha256').update(controls.replace(/\r\n?/gu, '\n')).digest('base64')
  const slots = { SCRIPT_HASH: scriptHash, TITLE: escapeHtml(reportTitle(result)), CONTENT: content }
  return template.replace(/\{\{(SCRIPT_HASH|TITLE|CONTENT)\}\}/gu, (_, key) => slots[key])
}

export async function writeAtomic(path, content) {
  const temporary = `${path}.${randomUUID()}.tmp`
  try {
    await writeFile(temporary, content, { flag: 'wx' })
    await rename(temporary, path)
  } finally {
    await rm(temporary, { force: true })
  }
}




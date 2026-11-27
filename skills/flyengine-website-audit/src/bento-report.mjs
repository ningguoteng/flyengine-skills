import { scorePresentation } from './scoring-display.mjs'

const levels = {
  fix: { label: '优先处理', color: 'urgent' },
  verify: { label: '核查后处理', color: 'amber' },
  improve: { label: '建议改善', color: 'blue' },
  optional: { label: '按需完善', color: 'gray' },
}

const statuses = {
  pass: { label: '通过', css: 's-pass' },
  issue: { label: '需处理', css: 's-issue' },
  advice: { label: '建议改善', css: 's-advice' },
  unverified: { label: '未验证', css: 's-unverified' },
}

const overviewLabels = {
  access: '能否正常访问',
  content: '能否看懂内容',
  identity: '能否识别网站主体',
  action: '下一步入口是否清楚',
}

const dimensionLabels = {
  '可访问与可提取': '能否打开并读取首页',
  '可发现与规范性': '能否找到首页',
  '内容可回答性': '内容能否回答常见问题',
  '主体表达与证据': '企业身份和信息来源是否清楚',
  '可引用与可追溯': '内容是否便于引用和核对',
}

const siteTypes = {
  enterprise: '企业网站',
  blog: '博客',
  personal: '个人网站',
  portfolio: '作品集',
}

function hostFor(result) {
  try {
    return new URL(result.inputUrl).host
  } catch {
    return result.inputUrl
  }
}

export function reportTitle(result) {
  const name = result.pages[0]?.parsed?.title?.trim() || hostFor(result)
  return `${name.slice(0, 120)} · 网站体检报告`
}

function noScoreReason(result, analysis) {
  const page = result.pages[0]
  if (!page || page.error || !(page.status >= 200 && page.status < 300)) return '网站未能正常访问，本次未生成评分。'
  if (!analysis) return '采集已完成，等待分析后生成评分。'
  if (analysis.readiness?.access === 'limited') return '页面访问受限，本次未生成评分。'
  if (!page.parsed?.text?.trim() || analysis.readiness?.access === 'unknown') return '本次获取的页面内容不足，未生成评分。'
  return '部分评分维度依据不足，本次未生成评分。'
}

function tasksFor(analysis, checks) {
  if (!analysis) return []
  if (analysis.tasks) return analysis.tasks

  const byId = new Map(checks.map(check => [check.id, check]))
  const ids = analysis.priorityIds ?? checks.filter(check => ['issue', 'advice'].includes(check.status)).map(check => check.id)
  return ids.slice(0, 5).map(id => byId.get(id)).filter(Boolean).map(check => ({
    priority: check.status === 'issue' ? 'fix' : 'improve',
    checkIds: [check.id],
    title: check.modelAnalysis.title,
    finding: check.modelAnalysis.finding,
    action: check.modelAnalysis.recommendation,
  }))
}

function draftsFor(check, esc) {
  const item = check.modelAnalysis
  const drafts = [
    item?.draft && { title: '查看结构化信息草稿', body: JSON.stringify(item.draft.data, null, 2), missing: item.draft.missingFacts },
    item?.textDraft && { title: '查看 llms.txt 草稿', body: item.textDraft.content, missing: item.textDraft.missingFacts },
  ].filter(Boolean)
  return drafts.map(draft => `<details><summary>${draft.title}</summary><div class="codebox">
    <div class="codehead"><b>待确认、未部署</b><button type="button" class="copy">复制草稿</button></div>
    <pre>${esc(draft.body)}</pre>
    ${draft.missing.length ? `<div class="missing"><b>需要补充的信息</b><ul>${draft.missing.map(value => `<li>${esc(value)}</li>`).join('')}</ul></div>` : ''}
  </div></details>`).join('')
}

export function renderWebsiteReport(result, checks, scoring, { esc, link, explain }) {
  const analysis = result.analysis
  const ai = scorePresentation(scoring, 'ai')
  const date = new Date(result.finishedAt ?? result.startedAt)
  const dateText = Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date)
  const sections = [['overview', '先看结论']]
  const byId = new Map(checks.map(check => [check.id, check]))
  const tasks = tasksFor(analysis, checks)
  const passed = checks.filter(check => check.status === 'pass')
  if (tasks.length) sections.push(['tasks', '具体怎么改'])
  if (passed.length) sections.push(['foundation', '检查通过'])
  sections.push(['evidence', '查看检查明细'])

  const score = ai.ready
    ? `<div class="verdict-score" aria-label="得分 ${ai.value} 分，${esc(ai.grade)} 级"><b>${ai.value}</b><span class="vs-den">/ 100</span><span class="vs-grade">${esc(ai.grade)} · ${esc(ai.label)}</span></div>`
    : `<span>${noScoreReason(result, analysis)}</span>`
  const priority = tasks.filter(task => task.priority !== 'optional').slice(0, 3)
  const next = priority.map((task, index) => `<a class="action-link" href="#task-${tasks.indexOf(task) + 1}">
    <span class="number">${String(index + 1).padStart(2, '0')}</span><div><strong>${esc(task.title)}</strong>
    ${task.owner ? `<p>建议交给${esc(task.owner)}</p>` : ''}</div><span class="arrow" aria-hidden="true">↗</span></a>`).join('')
  const cards = Object.entries(overviewLabels).flatMap(([key, label]) => {
    const item = analysis?.overview?.[key]
    return item ? [`<div><h3>${label}</h3><strong>${esc(item.title)}</strong><p>${esc(item.finding)}</p></div>`] : []
  }).join('')
  const counts = Object.entries(statuses).map(([key, status]) => {
    const count = checks.filter(check => check.status === key).length
    return count ? `${count} 项${status.label}` : ''
  }).filter(Boolean).join(' · ')
  const ownerSummary = Object.entries(levels).map(([key, level]) => {
    const count = tasks.filter(task => task.priority === key).length
    return count ? `<span>${level.label} ${count} 项</span>` : ''
  }).join('')

  return `<a class="skip" href="#overview">跳到报告内容</a>
  <header><div class="top"><div class="brand"><span class="brand-mark" aria-hidden="true"></span>乘风AI</div><div class="top-title">网站体检报告</div>
  <div class="top-meta"><time>${esc(dateText)}</time></div></div></header>
  <div class="layout"><nav class="side" aria-label="报告目录"><p class="side-title">本次网站体检</p>
  ${sections.map(([id, title], index) => `<a href="#${id}"${index === 0 ? ' class="current"' : ''}><small>${String(index + 1).padStart(2, '0')}</small>${title}</a>`).join('')}
  </nav><main>
  <section id="overview">
    <div class="heading"><div><h1>${esc(reportTitle(result))}</h1>
    <p class="site-url">${link(result.inputUrl, hostFor(result))}${siteTypes[analysis?.readiness?.siteType] ? `　网站用途：${siteTypes[analysis.readiness.siteType]}` : ''}</p></div>
    <button class="print" id="print" type="button">打印</button></div>
    <div class="summary-card"><div class="verdict"><div class="verdict-head"><div class="verdict-label"><span class="dot"></span>${analysis ? '本次结论' : '基础采集结果'}</div>${score}</div>
    <h2>${esc(analysis?.headline ?? (analysis ? '本次网站检查结论' : '已记录本次网站检查结果。'))}</h2>
    ${analysis?.summary.split(/\r?\n/u).map(line => line.trim()).filter(Boolean).map(line => `<p>${esc(line)}</p>`).join('') ?? ''}
    </div>
    ${ownerSummary ? `<div class="owner-summary">${ownerSummary}</div>` : ''}
    ${next ? `<div class="next"><h3>建议优先安排</h3>${next}</div>` : ''}
    <div class="scope"><b>检测范围</b><span>本报告基于网站首页及相关公开配置文件生成。</span></div>
    </div>
    ${cards ? `<div class="health" aria-label="网站检查概览">${cards}</div>` : ''}
    ${ai.ready ? `<details class="score-strip score-explanation"><summary>查看评分依据</summary><dl>${ai.dimensions.map(dimension => `<div><dt>${esc(dimensionLabels[dimension.name] ?? dimension.name)}</dt><dd>${Math.round(dimension.score * 10) / 10} 分</dd></div>`).join('')}</dl><p class="ss-note">分数来自本次首页检查。AI 实际有没有收录或引用这个网站，需要另外核实。</p></details>` : ''}
  </section>
  ${tasks.length ? `<section class="section" id="tasks"><div class="section-head"><h2>具体问题与修改建议</h2><p>根据 ${checks.length} 项检查整理出 ${tasks.length} 项行动建议</p></div>
  ${tasks.map((task, index) => {
    const level = levels[task.priority]
    const related = task.checkIds.map(id => byId.get(id)).filter(Boolean)
    return `<article class="task" id="task-${index + 1}" data-level="${level.label}">
    <div class="task-top"><span class="badge ${level.color}">${level.label}</span><span class="task-no">${String(index + 1).padStart(2, '0')}</span></div>
    <h3>${esc(task.title)}</h3><p class="task-desc">${esc(task.finding)}</p>
    ${task.impact ? `<div class="impact"><b>可能影响</b><p>${esc(task.impact)}</p></div>` : ''}
    <div class="plain-action"><b>建议怎么做</b><p>${esc(task.action)}</p>${task.owner ? `<p class="owner">建议交给${esc(task.owner)}</p>` : ''}</div>
    <details class="tech"${index === 0 ? ' open' : ''}><summary>查看检测依据与完成标准 <span aria-hidden="true">＋</span></summary><div class="task-detail">
    <div><h4>逐项说明</h4><ol class="check-steps">${related.map(check => {
      const item = explain(check)
      const action = ['issue', 'advice'].includes(check.status) && item.action
      return `<li class="check-step"><h5><a href="#check-${checks.indexOf(check) + 1}">${esc(item.title)}</a></h5>
      <dl><dt>检查发现</dt><dd>${esc(item.finding)}</dd>
      ${action ? `<dt>怎么改</dt><dd>${esc(action)}</dd>` : ''}</dl></li>`
    }).join('')}</ol></div>
    ${task.acceptance ? `<div class="accept"><h4>完成标准</h4><p>${esc(task.acceptance)}</p></div>` : ''}
    ${related.map(check => draftsFor(check, esc)).join('')}
    </div></details></article>`
  }).join('')}</section>` : ''}
  ${passed.length ? `<section class="section" id="foundation"><div class="section-head"><h2>检查通过</h2></div>
  <div class="base-grid">${passed.slice(0, 4).map(check => {
    const item = explain(check)
    return `<div class="base-card"><h3><span>✓</span>${esc(item.title)}</h3><p>${esc(item.finding)}</p></div>`
  }).join('')}</div></section>` : ''}
  <section class="section" id="evidence"><div class="section-head"><h2>检查明细</h2></div>
  <p class="source-intro">共 ${checks.length} 项检查${counts ? `：<b>${counts}</b>` : ''}。</p>
  ${checks.length ? `<div class="check-panel">
<details class="appendix" id="check-list"><summary>查看全部 ${checks.length} 项检查结果 <span class="check-list-open">展开</span><span class="check-list-close">收起</span></summary>
  ${checks.map((check, index) => {
    const item = explain(check)
    const status = statuses[check.status]
    return `<details class="record ${status.css}" id="check-${index + 1}"><summary><code>${esc(check.id)}</code><span>${esc(item.title)}</span><span class="record-status">${status.label}</span></summary>
      <p>${esc(item.finding)}</p>${item.action && ['issue', 'advice'].includes(check.status) ? `<p>${esc(item.action)}</p>` : ''}
      ${check.pageUrl ? `<p>相关页面：${link(check.pageUrl)}</p>` : ''}${draftsFor(check, esc)}</details>`
  }).join('')}</details>
  <button class="check-toggle" id="check-toggle" type="button" aria-controls="check-list">全部展开</button></div>` : ''}
  </section>
  <footer class="footer"><span>网站体检报告</span><span>${esc(hostFor(result))} · ${esc(dateText)}</span></footer></main></div>
  <div class="toast" role="status" hidden></div>`
}

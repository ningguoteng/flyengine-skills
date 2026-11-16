import { scorePresentation } from './scoring-display.mjs'

export function renderBento(r, checks, scoring, helpers) {
  const { esc, link, explain } = helpers
  const a = {
    summary: r.analysis?.summary ?? '基础采集结果 · 待 AI 分析。以下记录本次取得的配置与检查范围，内容判断尚待完成。',
    priorityIds: r.analysis?.priorityIds ?? checks.filter(item => ['issue', 'advice'].includes(item.status)).slice(0, 3).map(item => item.id),
    items: checks.map(check => {
      const view = explain(check)
      return {
        checkId: check.id,
        status: check.status,
        title: view.title,
        finding: view.finding,
        recommendation: view.action,
        pageUrl: check.pageUrl,
        evidence: check.modelAnalysis?.evidence ?? [],
        draft: check.modelAnalysis?.draft,
        textDraft: check.modelAnalysis?.textDraft,
      }
    }),
  }
  const ST = { pass: '通过', advice: '建议改善', issue: '待处理', unverified: '暂未验证' }

  const GROUPS = [
    { key: 'access', label: '访问与基础安全', desc: '连接、证书、响应头、Cookie 与表单' },
    { key: 'content', label: '页面表达', desc: '标题、描述、关键词与标题结构' },
    { key: 'crawl', label: '抓取与索引', desc: 'robots、Sitemap、llms.txt 与规范地址' },
    { key: 'schema', label: '结构化数据', desc: 'JSON-LD 声明与实体关系' },
    { key: 'static', label: '静态声明', desc: '视口、语言、分享、图片与控件' },
    { key: 'geo', label: '内容与 AI 准备度', desc: '决策信息、行动路径与可引用性' },
  ]
  GROUPS.push({ key: 'other', label: '其他检查', desc: '本次新增或其他范围的检查' })
  const GROUP_OF = {}
  for (const id of ['A02','A05','A06','A07','A09','A10','A11','A12','A13','A14-MIME','A14-REF','A11-DETAIL','A12-DETAIL','A14-DETAIL','A15']) {
    GROUP_OF[id] = 'access'
  }
  for (const id of ['E10','E11','E21','E22','E13','E08','E04','E04-DETAIL']) {
    GROUP_OF[id] = 'content'
  }
  for (const id of ['E01','E02','E03','E05','E05-ENTRIES','E07','E08-HEADER','E09','T01-T03']) {
    GROUP_OF[id] = 'crawl'
  }
  for (const id of ['D01-D02','D03','D04','D05','D06','D07','D08','D09','D10','D11','D14','D15']) {
    GROUP_OF[id] = 'schema'
  }
  for (const id of ['U01','E17-LANG','E18','U11','P13-DECLARED','P11-DECLARED','U10']) {
    GROUP_OF[id] = 'static'
  }
  for (const id of ['C-DECISION','B-ACTION','G-READINESS','T-CONTENT']) {
    GROUP_OF[id] = 'geo'
  }

  const ai = scorePresentation(scoring, 'ai')
  const total = ai.ready ? ai.value : '—'
  const grade = ai.ready ? ai.grade : '—'
  const gradeLabel = ai.ready ? ai.label : '待完整检测'
  const counts = { pass: 0, issue: 0, advice: 0, unverified: 0 }
  for (const it of a.items) {
    counts[it.status] += 1
  }
  const N = a.items.length

  const host = (() => {
    try {
      return new URL(r.inputUrl).host
    } catch {
      return r.inputUrl
    }
  })()
  const siteName = r.pages[0]?.parsed?.title || host
  const fmt = iso => {
    const date = new Date(iso)
    return Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat('zh-CN', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date) : '—'
  }

  for (const id of ['D-STRUCTURE', 'D-SYNTAX', 'D-TYPE', 'D-CONSISTENCY']) {
    GROUP_OF[id] = 'schema'
  }
  for (const id of ['P-IMAGES', 'P-PERFORMANCE']) {
    GROUP_OF[id] = 'static'
  }
  GROUP_OF['E08'] = 'crawl'
  GROUP_OF['E04'] = 'crawl'

  // 分组统计
  const byGroup = GROUPS.map(g => {
    const items = a.items.filter(i => (GROUP_OF[i.checkId] ?? 'other') === g.key)
    const c = { pass: 0, advice: 0, issue: 0, unverified: 0 }
    items.forEach(i => c[i.status]++)
    return { ...g, items, c, n: items.length }
  }).filter(group => group.n > 0)

  // 维度简称
  const SHORT = ['可访问', '可发现', '内容可回答', '主体证据', '可引用']
  const DIMCOL = ['#00a65a', '#3c7f76', '#d9822b', '#5b62c9', '#8a6a4f']

  /* ---------- 图表 ---------- */
  // 1. 雷达图
  function radar(size = 400) {
    if (!ai.ready) return '<div class="pending-chart">待完整检测<br>证据不足，暂不绘制完整评分雷达</div>'
    const cx = size / 2
    const cy = size / 2 + 4
    const R = size / 2 - 80
    const n = 5
    const pt = (i, v) => {
      const ang = -Math.PI / 2 + i * 2 * Math.PI / n
      return [cx + Math.cos(ang) * R * v / 100, cy + Math.sin(ang) * R * v / 100]
    }
    const grid = [25, 50, 75, 100].map(p =>
      `<polygon points="${[...Array(n)].map((_, i) => pt(i, p).join(',')).join(' ')}" fill="${p === 100 ? '#fbfdfb' : 'none'}" stroke="#dfe7e2" stroke-width="1"/>`).join('')
    const axes = [...Array(n)].map((_, i) => {
      const [x, y] = pt(i, 100)
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#e6ece8"/>`
    }).join('')
    const data = ai.dimensions.map((d, i) => pt(i, d.score).join(',')).join(' ')
    const dots = ai.dimensions.map((d, i) => {
      const [x, y] = pt(i, d.score)
      return `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="${DIMCOL[i]}" stroke-width="2.5"/>`
    }).join('')
    const labels = ai.dimensions.map((d, i) => {
      const [x, y] = pt(i, 116)
      const anchor = Math.abs(x - cx) < 8 ? 'middle' : (x > cx ? 'start' : 'end')
      return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="11.5" fill="#59665f">${SHORT[i]}</text>
        <text x="${x}" y="${y + 15}" text-anchor="${anchor}" font-size="14" font-weight="600" fill="${DIMCOL[i]}">${d.score}</text>`
    }).join('')
    return `<svg role="img" aria-label="AI 首页准备度五维评分雷达" viewBox="0 0 ${size} ${size + 10}" width="100%" style="max-width:${size}px;display:block;margin:0 auto">
      ${grid}${axes}
      <polygon points="${data}" fill="rgba(0,166,90,.16)" stroke="#00a65a" stroke-width="2.5" stroke-linejoin="round"/>
      ${dots}${labels}</svg>`
  }

  // 2. 状态环
  function statusRing(size = 172, sw = 22) {
    const R = (size - sw) / 2
    const C = 2 * Math.PI * R
    const segs = [[counts.pass, '#00a65a'], [counts.issue, '#cf5646'], [counts.advice, '#e3963a'], [counts.unverified, '#c9d2cd']]
    let off = 0
    const arcs = segs.filter(([v]) => v > 0).map(([v, c]) => {
      const len = C * v / Math.max(1, N)
      const s = `<circle cx="${size/2}" cy="${size/2}" r="${R}" fill="none" stroke="${c}" stroke-width="${sw}"
        stroke-dasharray="${Math.max(0, len - Math.min(2.5, len / 3))} ${C - Math.max(0, len - Math.min(2.5, len / 3))}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size/2} ${size/2})"/>`
      off += len
      return s
    }).join('')
    return `<svg role="img" aria-label="检测结果分布：通过 ${counts.pass}，待处理 ${counts.issue}，建议 ${counts.advice}，暂未验证 ${counts.unverified}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${R}" fill="none" stroke="#edf1ee" stroke-width="${sw}"/>
      ${arcs}
      <text x="50%" y="46%" text-anchor="middle" font-size="38" font-weight="300" fill="#0f231a" font-family="PingFang SC,sans-serif">${N}</text>
      <text x="50%" y="62%" text-anchor="middle" font-size="10" letter-spacing="2" fill="#93a09a" font-family="PingFang SC,sans-serif">检测项</text>
    </svg>`
  }

  // 3. 域堆叠条
  function stackRows() {
    return byGroup.map(g => {
      const t = g.n
      const p = v => (v / t * 100).toFixed(2)
      return `<div class="srow">
        <span class="snm">${g.label}</span>
        <div class="sbar">
          <i style="width:${p(g.c.pass)}%;background:#00a65a"></i>
          <i style="width:${p(g.c.advice)}%;background:#e3963a"></i>
          ${g.c.issue ? `<i style="width:${p(g.c.issue)}%;background:#cf5646"></i>` : ''}
          <i style="width:${p(g.c.unverified)}%;background:#ccd5d0"></i>
        </div>
        <span class="sval"><b>${g.c.pass}</b> / ${g.c.issue} / ${g.c.advice} / ${g.c.unverified}</span>
      </div>`
    }).join('')
  }

  function miniBars(w = 150, h = 46) {
    if (!ai.ready) return ''
    const bw = (w - 4 * 4) / 5
    return `<svg width="${w}" height="${h}">
      ${ai.dimensions.map((d, i) => {
        const bh = Math.max(4, d.score / 100 * h)
        return `<rect x="${i * (bw + 4)}" y="${h - bh}" width="${bw}" height="${bh}" rx="2" fill="${d.score >= 85 ? 'rgba(255,255,255,.92)' : d.score >= 65 ? 'rgba(255,255,255,.62)' : 'rgba(255,255,255,.34)'}"/>`
      }).join('')}</svg>`
  }

  /* ---------- 条目 ---------- */
  function itemRow(it, open) {
    const rec = it.recommendation ? `<div class="rec"><b>建议</b><p>${esc(it.recommendation)}</p></div>` : ''
    let draft = ''
    if (it.draft) draft += `<div class="draft"><div class="dh"><b>查看 JSON-LD 草稿</b><em>待确认、未部署</em></div><pre>${esc(JSON.stringify(it.draft.data, null, 2))}</pre>${it.draft.missingFacts?.length ? `<div class="miss"><b>待补资料</b>${it.draft.missingFacts.map(m => `<span>${esc(m)}</span>`).join('')}</div>` : ''}</div>`
    if (it.textDraft) draft += `<div class="draft"><div class="dh"><b>查看 llms.txt 草稿</b><em>待确认、未部署</em></div><pre>${esc(it.textDraft.content)}</pre>${it.textDraft.missingFacts?.length ? `<div class="miss"><b>待补资料</b>${it.textDraft.missingFacts.map(m => `<span>${esc(m)}</span>`).join('')}</div>` : ''}</div>`
    return `<details class="item s-${it.status}"${open ? ' open' : ''}>
      <summary><span class="dot"></span><code>${esc(it.checkId)}</code><h4>${esc(it.title)}</h4><span class="badge">${ST[it.status]}</span></summary>
      <div class="body"><p class="finding">${esc(it.finding)}</p>${rec}${draft}<div class="ev">${it.pageUrl ? `相关页面 ${link(it.pageUrl)}` : ''}</div></div>
    </details>`
  }

  /* ---------- 结论分段 ---------- */
  const summaryParas = (() => {
    const s = String(a.summary || '')
    const arr = s.split(/(?<=。)/).filter(x => x.trim())
    const out = []
    for (let i = 0; i < arr.length; i += 3) {
      out.push(arr.slice(i, i + 3).join(''))
    }
    return out
  })()

  /* ---------- 优先项 ---------- */
  const prio = a.priorityIds.filter(id => a.items.some(item => item.checkId === id && ['issue', 'advice'].includes(item.status))).slice(0, 5).map((id, i) => {
    const it = a.items.find(x => x.checkId === id)
    if (!it) return ''
    return `<div class="pc">
      <div class="pn"><span>P${i + 1}</span><code>${esc(it.checkId)}</code></div>
      <h4>${esc(it.title)}</h4>
      <p>${esc(it.recommendation || it.finding)}</p></div>`
  }).join('') || '<div class="pc">当前没有可确认的优先改善项，可查看下方检测明细。</div>'

  const groupSections = byGroup.map((g, gi) => {
    const tone = [['#eaf6ef', '#0a3f28'], ['#e9f1f0', '#20403c'], ['#fff2e0', '#6b3d05'], ['#eef1ff', '#2a3070'], ['#f7f2ee', '#4a3a2c'], ['#eef6f8', '#1c4048']][gi % 6]
    return `<section class="gsec">
      <header class="gh" style="background:${tone[0]};color:${tone[1]}">
        <span class="gno">${String(gi + 1).padStart(2, '0')}</span>
        <div><h3>${g.label}</h3><p>${g.desc}</p></div>
        <div class="gcnt"><b>${g.c.pass}</b> 通过<i></i><b>${g.c.issue}</b> 待处理<i></i><b>${g.c.advice}</b> 建议<i></i><b>${g.c.unverified}</b> 未验证</div>
      </header>
      <div class="gbody">${g.items.map(it => itemRow(it, it.status === 'advice' || it.status === 'issue')).join('')}</div>
    </section>`
  }).join('')


  return `<div class="page">

    <div class="topbar">
      <b>${esc(siteName)}</b><span>网站首页测评报告</span>
      <span class="sp"></span>
      <span class="pill">${esc(host)}</span>
      <span>${fmt(r.finishedAt ?? r.startedAt)}</span>
      <span>${r.analysis ? 'AI 分析报告' : '基础采集结果 · 待 AI 分析'}</span><span class="ver">v${esc(r.toolVersion)} · ${esc(ai.ruleVersion ?? scoring?.ai?.ruleVersion ?? '待完整检测')}</span>
    </div>

    <!-- 便当首屏 -->
    <div class="bento">
      <div class="t t1">
        <h3>AI 首页准备度</h3>
        <div class="num">${total}</div>
        <div class="meta">
          <div class="lg">${grade} · ${gradeLabel}<br><em>${ai.ready ? '五维加权 / 100' : '证据不足，暂不评分'}</em></div>
          ${miniBars(150, 46)}
        </div>
      </div>
      <div class="t t2">
        <h3 style="align-self:flex-start">检测结果分布</h3>
        ${statusRing(150, 20)}
        <div class="legend"><span><i style="background:#00a65a"></i>通过</span><span><i style="background:#cf5646"></i>待处理</span><span><i style="background:#e3963a"></i>建议</span><span><i style="background:#ccd5d0"></i>未验证</span></div>
      </div>
      <div class="t t3"><h3>通过</h3><b>${counts.pass}</b><p>本次记录为正常</p></div>
      <div class="t t4"><h3>建议改善</h3><b>${counts.advice}</b><p>结合实际用途分析</p></div>
      <div class="t t5"><h3>未验证</h3><b>${counts.unverified}</b><p>证据或检测范围受限</p></div>
      <div class="t t6"><h3>待处理</h3><b>${counts.issue}</b><p>查看具体依据与建议</p></div>
      <div class="t t7"><div><div class="gl">GRADE</div><div class="gs">${grade}</div><div class="gt">${gradeLabel}</div></div>
        <div style="text-align:right;font-size:10.5px;color:rgba(255,255,255,.4);line-height:2">${N} 项检测<br>${byGroup.length} 个域<br>${fmt(r.finishedAt ?? r.startedAt)}</div></div>
    </div>

    <!-- 图表 -->
    <div class="charts">
      <div class="panel">
        <div class="ph"><h3>五维能力雷达</h3><span>DIMENSION SCORE</span></div>
        ${radar(400)}
        <div class="pnote">${ai.ready ? `五个维度按固定权重计算，共 ${total} 分。` : '当前缺少足够的已评维度，不生成完整分数或等级。'}首页准备度不是实际 AI 收录率或引用概率。网站综合分：待完整检测。</div>
      </div>
      <div class="panel">
        <div class="ph"><h3>各域状态分布</h3><span>STATUS BY DOMAIN</span></div>
        ${stackRows()}
        <div class="sleg"><span><i style="background:#00a65a"></i>通过</span><span><i style="background:#cf5646"></i>待处理</span><span><i style="background:#e3963a"></i>建议改善</span><span><i style="background:#ccd5d0"></i>未验证</span><span style="margin-left:auto">通过 / 待处理 / 建议 / 未验证</span></div>
        <div class="pnote">按本次实际检查分组统计，未验证项不视为通过或失败。</div>
      </div>
    </div>

    <!-- 优先项 --><h2 style="font-size:17px;margin-top:24px">网站改善建议</h2>
    <div class="prio">
      ${prio}
    </div>

    <!-- 结论 -->
    <div class="concl">
      <div class="lb">总评</div>
      ${summaryParas.map(p => `<p>${esc(p)}</p>`).join('')}
    </div>

    <!-- 分组明细 -->
    ${groupSections}

    <div class="foot">${esc(siteName)} · ${esc(host)} · 首页测评 · ${esc(r.id)}</div>
  </div>`
}

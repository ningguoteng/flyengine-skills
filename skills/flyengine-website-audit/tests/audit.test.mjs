import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'node:http'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createRequire } from 'node:module'
import { gzipSync } from 'node:zlib'
import { fetchDocument, isPublicAddress, normalizeUrl } from '../src/http.mjs'
import { gradeForScore, scorePresentation, SCORE_DIMENSIONS } from '../src/scoring-display.mjs'
import { evidenceAt, validateAnalysis, reportChecks } from '../src/analysis.mjs'
import { inspectJsonLd, jsonLdChecks } from '../src/jsonld.mjs'
import { parseRobots, evaluateRobots, robotsChecks } from '../src/robots.mjs'
import { indexDirectives, canonicalDeclarations, sitemapEntries } from '../src/search-checks.mjs'
import { cookieMetadata, headerSecurity, securityChecks, upgradeCheck } from '../src/security.mjs'
import { staticPageFacts, staticChecks } from '../src/static-page.mjs'
import { contentEvidence, llmsEvidence } from '../src/content.mjs'
import { computeReadiness, READINESS_RULES } from '../src/readiness.mjs'
import { consolidateChecks } from '../src/consolidate.mjs'
import { experienceFacts, experienceChecks } from '../src/experience.mjs'
import { buildAnalysisBrief } from '../src/brief.mjs'
import { renderReport } from '../src/report.mjs'

test('Website report preserves all statuses, handles missing scores and empty reports', async () => {
  const template = fileURLToPath(new URL('../assets/report.html', import.meta.url))
  const result = {
    schemaVersion: 1,
    id: 'template-test',
    inputUrl: 'https://example.com/',
    startedAt: '2026-11-11T00:00:00Z',
    toolVersion: 'test',
    pages: [],
    checks: [
      { id: 'D-STRUCTURE', status: 'issue', title: '结构化数据', evidence: {}, pageUrl: 'https://example.com/' },
      { id: 'P-IMAGES', status: 'advice', title: '图片使用', evidence: {} },
      { id: 'E08', status: 'unverified', title: '规范地址', evidence: {} },
      { id: 'FUTURE', status: 'pass', title: '未知编号仍保留', evidence: {} },
    ],
    coverage: { unavailable: ['浏览器未实测'] },
  }
  const html = await renderReport(result, template)
  assert.equal((html.match(/<details class="record /gu) ?? []).length, 4)
  assert.ok(html.includes('1 项通过 · 1 项需处理 · 1 项建议改善 · 1 项未验证'))
  assert.ok(html.includes('结构化数据</span>'))
  assert.ok(html.includes('未知编号仍保留'))
  assert.ok(html.includes('网站未能正常访问，本次未生成评分'))
  assert.ok(!html.includes('待完整检测'))
  assert.ok(!html.includes('网站综合分'))
  assert.ok(!html.includes('AI 首页准备度五维评分雷达'))
  assert.ok(!html.includes('无致命问题'))
  assert.ok(!html.includes('NaN'))
  const empty = await renderReport({ ...result, checks: [] }, template)
  assert.ok(!/NaN|Infinity|undefined/u.test(empty))
  assert.ok(empty.includes('共 0 项检查'))
  const page = { status: 200, parsed: { text: '首页正文' } }
  const collected = await renderReport({ ...result, pages: [page] }, template)
  assert.ok(collected.includes('采集已完成，等待分析后生成评分'))
  const analysis = { schemaVersion: 1, resultId: result.id, summary: '用于验证无法评分的原因说明。', items: [] }
  const readiness = { siteType: 'unknown', access: 'limited', finding: '页面访问受限。', evidence: [{ path: '/pages/0/status' }], criteria: [] }
  const limited = await renderReport({ ...result, checks: [], pages: [page], analysis: { ...analysis, readiness } }, template)
  assert.ok(limited.includes('页面访问受限，本次未生成评分'))
  const insufficient = await renderReport({ ...result, checks: [], pages: [{ status: 200, parsed: { text: '' } }], analysis }, template)
  assert.ok(insufficient.includes('本次获取的页面内容不足，未生成评分'))
  const incomplete = await renderReport({ ...result, checks: [], pages: [page], analysis }, template)
  assert.ok(incomplete.includes('部分评分维度依据不足，本次未生成评分'))
})

test('experience facts distinguish declared script behavior, UTF-8 document size and inline style sources', () => {
  const node = (tagName, attributes = {}, value = '') => ({ tagName, attrs: Object.entries(attributes).map(([name, value]) => ({ name, value })), childNodes: value ? [{ nodeName: '#text', value }] : [] })
  const head = node('head')
  const scripts = [node('script', { src: '/sync.js' }), node('script', { src: '/defer.js', defer: '' }), node('script', { src: '/module.js', type: 'module' }), node('script', { type: 'application/ld+json' }, '{"@type":"WebSite"}'), node('script', {}, 'run()')]
  for (const script of scripts) {
    script.parentNode = head
  }
  const facts = experienceFacts([head, ...scripts, node('style', {}, '@media (max-width:600px){body{color:red}}'), node('div', { style: 'font-size:12px;width:300px' }), node('link', { rel: 'stylesheet', href: '/main.css', media: 'print' })], '<html>中文</html>', 'https://example.com/')
  assert.equal(facts.documentUtf8Bytes, Buffer.byteLength('<html>中文</html>', 'utf8'))
  assert.deepEqual(facts.scripts.map(script => script.parserBlockingCandidate), [true, false, false, false, true])
  assert.ok(facts.inlineStyleElementUtf8Bytes > 0 && facts.inlineStyleAttributeUtf8Bytes > 0)
  assert.equal(facts.mediaQueryHint, true)
  assert.equal(facts.stylesheets[0].url, 'https://example.com/main.css')
  assert.equal(experienceChecks({ finalUrl: 'https://example.com/' })[1].status, 'unverified')
})

test('image use consolidates alt evidence without restoring attribute-only defects or mutating observations', () => {
  const source = [
    { id: 'U01', title: '适配声明', status: 'advice', evidence: { viewport: [] } },
    { id: 'U11', title: '图片 alt', status: 'advice', evidence: {} },
    { id: 'P-IMAGES', title: '图片使用', status: 'advice', evidence: { images: [{ altPresent: true, alt: '', width: null, loading: '' }] } },
    { id: 'P-PERFORMANCE', title: '基础观察', status: 'unverified', evidence: { declarations: { documentUtf8Bytes: 1024 } } },
  ]
  const original = structuredClone(source)
  const checks = consolidateChecks(source)
  assert.equal(checks.filter(check => check.id === 'P-IMAGES').length, 1)
  assert.ok(!checks.some(check => ['U11', 'P13-DECLARED', 'P11-DECLARED'].includes(check.id)))
  assert.equal(checks.find(check => check.id === 'U01').evidence.layout.documentUtf8Bytes, 1024)
  const merged = checks.find(check => check.id === 'P-IMAGES')
  assert.equal(merged.evidence.components.length, 2)
  assert.ok(merged.evidence.components.every(component => !('evidence' in component)))
  assert.ok(merged.evidence.components.some(component => component.id === 'U11' && component.evidencePath === '/observations/1/evidence'))
  assert.deepEqual(source, original)
})

test('consolidation suppresses absent-parent filler and retired checks while preserving independent security meanings', () => {
  const row = (id, status = 'unverified', evidence = {}) => ({ id, title: id, status, evidence, pageUrl: 'https://example.com/' })
  const source = [
    row('D01-D02', 'advice'), row('D03', 'unverified', { nodes: [] }), row('D04'), row('D06'), row('D07'), row('D14', 'advice'), row('D15', 'advice'),
    row('E05', 'advice'), row('E05-ENTRIES'), row('E07'), row('E08', 'advice'), row('E08-HEADER', 'advice'), row('E09'),
    row('A11', 'advice'), row('A11-DETAIL', 'pass'), row('A14-MIME', 'advice'), row('A14-REF', 'advice'), row('A14-DETAIL', 'advice', { mime: { recognized: false }, referrer: { tokens: [] } }),
    row('E18', 'advice'), row('P13-DECLARED', 'advice'), row('P11-DECLARED', 'advice'),
  ]
  const original = structuredClone(source)
  const checks = consolidateChecks(source)
  assert.equal(checks.filter(check => check.id.startsWith('D')).length, 1)
  assert.equal(checks.find(check => check.id === 'D-STRUCTURE').sourceIds.length, 7)
  assert.equal(checks.filter(check => check.id.startsWith('E05') || check.id === 'E07').length, 1)
  assert.equal(checks.filter(check => ['E08', 'E08-HEADER', 'E09'].includes(check.id)).length, 1)
  assert.equal(checks.find(check => check.id === 'A11').status, 'pass')
  assert.ok(checks.some(check => check.id === 'A14-MIME') && checks.some(check => check.id === 'A14-REF'))
  assert.ok(!checks.some(check => ['E18', 'P13-DECLARED', 'P11-DECLARED'].includes(check.id)))
  assert.deepEqual(source, original)
})

test('existing structured nodes keep syntax, applicability and factual consistency distinct', () => {
  const ids = ['D01-D02', 'D03', 'D04', 'D05', 'D06', 'D07', 'D08', 'D09', 'D10', 'D11', 'D14', 'D15']
  const checks = consolidateChecks(ids.map(id => ({ id, title: id, status: id === 'D04' ? 'issue' : 'advice', evidence: id === 'D03' ? { nodes: [{ types: 'Organization' }] } : {} })))
  assert.deepEqual(checks.map(check => check.id), ['D-SYNTAX', 'D-TYPE', 'D-CONSISTENCY'])
  assert.equal(checks[0].status, 'issue')
  assert.ok(!checks.some(check => check.id === 'D15'))
})

test('content evidence preserves footer contact links and bounds records without reading control values', () => {
  const footer = { tagName: 'footer', attrs: [], childNodes: [{ nodeName: '#text', value: '售后联系' }, { tagName: 'input', attrs: [{ name: 'value', value: 'PRIVATE_VALUE' }], childNodes: [] }] }
  const phone = { tagName: 'a', attrs: [{ name: 'href', value: 'tel:01012345678' }], childNodes: [{ nodeName: '#text', value: '电话' }] }
  const email = { tagName: 'a', attrs: [{ name: 'href', value: 'mailto:help@example.com' }], childNodes: [] }
  const facts = contentEvidence([footer, phone, email], 'https://example.com/', 'https://example.com/')
  assert.equal(facts.regions[0].text, '售后联系')
  assert.deepEqual(facts.links.map(link => link.kind), ['phone', 'email'])
  assert.ok(!JSON.stringify(facts).includes('PRIVATE_VALUE'))
  const llms = llmsEvidence({ status: 200, headers: {}, text: '# 网站\n\n## 产品\n[介绍](/product): 了解产品', finalUrl: 'https://example.com/llms.txt' })
  assert.equal(llms.links[0].url, 'https://example.com/product')
  assert.equal(llms.headings[1].line, 3)
  assert.equal(llmsEvidence({ status: 404, headers: {}, text: '' }).readable, false)
})

test('AI preparation scores use fixed criteria, ignore model numbers and require evidence coverage', () => {
  const result = { id: 'readiness-test', pages: [{ status: 200, finalUrl: 'https://example.com/', parsed: { text: '服务与企业说明', contentEvidence: { regions: [{ text: '服务与企业说明' }] } } }], checks: [{ id: 'E04-DETAIL', evidence: { googlebot: { noindex: false } } }, { id: 'E03', status: 'unverified', evidence: { status: 404 } }] }
  const readiness = { access: 'content', criteria: READINESS_RULES.filter(rule => rule.source === 'model').map(rule => ({ id: rule.id, status: 'met', finding: '测试判断', evidence: [{ path: '/pages/0/parsed/text' }] })) }
  const score = computeReadiness(result, { readiness })
  assert.equal(score.status, 'ready')
  assert.equal(scorePresentation({ ai: score }, 'ai').value, 100)
  const blocked = structuredClone(result)
  blocked.checks[1] = { id: 'E03', status: 'advice', evidence: { decisions: [{ agent: 'googlebot', allowed: false }] } }
  assert.equal(computeReadiness(blocked, { readiness }).criteria.find(criterion => criterion.id === 'indexDeclaration').value, 0)
  readiness.criteria.find(criterion => criterion.id === 'support').status = 'partial'
  assert.equal(scorePresentation({ ai: computeReadiness(result, { readiness }) }, 'ai').value, 97)
  readiness.criteria.find(criterion => criterion.id === 'traceability').status = 'unknown'
  assert.equal(computeReadiness(result, { readiness }).status, 'pending')
  assert.equal(computeReadiness(result, { readiness: { ...readiness, access: 'limited' } }).status, 'pending')
  assert.equal(computeReadiness({ ...result, pages: [{ ...result.pages[0], status: 403 }] }, { readiness }).status, 'pending')
  assert.equal(computeReadiness(result, {}).status, 'pending')
})

test('analysis rejects invented draft links, false evidence, invalid priorities and model-supplied program criteria', () => {
  const result = { schemaVersion: 1, id: 'contract-test', inputUrl: 'https://example.com/', pages: [{ finalUrl: 'https://example.com/', parsed: { title: '本站' } }], checks: [{ id: 'T-CONTENT', evidence: { llms: { links: [] } } }] }
  const input = { schemaVersion: 1, resultId: result.id, summary: '待补充资料。', items: [{ checkId: 'T-CONTENT', title: '导航建议', status: 'advice', needsChange: true, finding: '文件可补充介绍。', recommendation: '先确认资料。', evidence: [{ path: '/pages/0/parsed/title' }], textDraft: { content: '# 本站\n[首页](https://example.com/)', missingFacts: [] } }] }
  const valid = validateAnalysis(result, input)
  assert.equal(valid.items[0].textDraft.status, 'pending-confirmation')
  assert.deepEqual(validateAnalysis(result, valid), valid)
  input.items[0].textDraft.content = '# 本站\n[虚构产品](https://example.com/not-collected)'
  assert.throws(() => validateAnalysis(result, input), /未取得声明依据/)
  delete input.items[0].textDraft
  input.priorityIds = ['not-a-check']
  assert.throws(() => validateAnalysis(result, input), /优先建议/)
  delete input.priorityIds
  input.readiness = { siteType: 'enterprise', access: 'content', finding: '网站介绍', evidence: [{ path: '/pages/0/parsed/title' }], criteria: [{ id: 'accessible', status: 'met' }] }
  assert.throws(() => validateAnalysis(result, input), /程序事实准则/)
  input.readiness.criteria = [{ id: 'topic', status: 'met', finding: '主题一致', evidence: [{ path: '/pages/0/parsed/title', quote: '不存在的文字' }] }]
  assert.throws(() => validateAnalysis(result, input), /摘录/)
})

test('static facts preserve alt distinctions, image declarations and do not read control values', () => {
  const node = (tagName, attrs = {}, childNodes = []) => ({ tagName, attrs: Object.entries(attrs).map(([name, value]) => ({ name, value })), childNodes })
  const images = [node('img', { src: '/decor.svg', alt: '', width: '40', height: '40', loading: 'lazy' }), node('img', { src: '/product.jpg', srcset: '/small.jpg 400w, /large.jpg 1200w' })]
  const input = node('input', { id: 'email', value: 'SECRET_STATIC_VALUE', placeholder: '电子邮件', 'aria-labelledby': 'help missing' })
  const label = node('label', { for: 'email' }, [{ nodeName: '#text', value: '工作邮箱' }])
  const help = node('span', { id: 'help' }, [{ nodeName: '#text', value: '便于回复' }])
  const facts = staticPageFacts([node('html', { lang: 'zh-CN' }), ...images, input, label, help, node('meta', { name: 'viewport', content: 'width=device-width, user-scalable=no' }), node('meta', { property: 'og:image', content: '/share.png' })], 'https://example.com/', 'https://example.com/')
  assert.equal(facts.images[0].altPresent, true)
  assert.equal(facts.images[0].alt, '')
  assert.equal(facts.images[1].altPresent, false)
  assert.equal(facts.images[0].loading, 'lazy')
  assert.equal(facts.sharing[0].url, 'https://example.com/share.png')
  assert.deepEqual(facts.controls[0].labels, ['工作邮箱'])
  assert.equal(facts.controls[0].labelledBy[1].found, false)
  assert.ok(!JSON.stringify(facts).includes('SECRET_STATIC_VALUE'))
  assert.equal(facts.viewport[0].parts[1].value, 'no')
})

test('static label association respects explicit for and reports inventory limits and unavailable pages', () => {
  const input = { tagName: 'input', attrs: [{ name: 'id', value: 'child' }], childNodes: [] }
  const label = { tagName: 'label', attrs: [{ name: 'for', value: 'absent' }], childNodes: [input] }
  input.parentNode = label
  const images = Array.from({ length: 401 }, () => ({ tagName: 'img', attrs: [], childNodes: [] }))
  const facts = staticPageFacts([label, input, ...images], 'https://example.com/', 'https://example.com/')
  assert.deepEqual(facts.controls[0].labels, [])
  assert.equal(facts.images.length, 400)
  assert.equal(facts.counts.images, 401)
  assert.equal(facts.imagesTruncated, true)
  assert.ok(staticChecks({ finalUrl: 'https://example.com/', error: 'timeout' }).every(check => check.status === 'unverified'))
})

test('static checks keep only their own evidence slice and preserve full facts at the parsed path', () => {
  const facts = {
    ruleVersion: 'static-homepage-1',
    homepage: 'https://example.com/',
    scope: '仅原始 HTML 静态声明',
    viewport: [{ raw: 'width=device-width', parts: [{ name: 'width', value: 'device-width' }] }],
    language: { lang: 'zh-CN', declared: true, dir: '', alternates: [], alternatesTruncated: false },
    sharing: [{ key: 'og:title', content: '示例企业' }],
    counts: { images: 2, controls: 1 },
    images: [{ index: 0, altPresent: true, alt: '产品图' }, { index: 1, altPresent: false, alt: '' }],
    imagesTruncated: false,
    controls: [{ index: 0, tag: 'input', labels: ['邮箱'] }],
    controlsTruncated: false,
  }
  const checks = staticChecks({ finalUrl: 'https://example.com/', parsed: { staticFacts: facts } })
  assert.deepEqual(checks.map(check => check.id), ['U01', 'E17-LANG', 'U11', 'U10'])
  const byId = new Map(checks.map(check => [check.id, check]))
  assert.deepEqual(byId.get('U01').evidence.viewport, facts.viewport)
  assert.equal(byId.get('U01').evidence.images, undefined)
  assert.equal(byId.get('U01').evidence.controls, undefined)
  assert.deepEqual(byId.get('E17-LANG').evidence.language, facts.language)
  assert.equal(byId.get('U11').evidence.imagesPath, '/pages/0/parsed/staticFacts/images')
  assert.equal(byId.get('U11').evidence.images, undefined)
  assert.equal(byId.get('U11').evidence.total, 2)
  assert.deepEqual(byId.get('U10').evidence.controls, facts.controls)
  assert.equal(byId.get('U10').evidence.images, undefined)
  assert.ok(checks.every(check => check.evidence.scope === facts.scope && check.evidence.homepage === facts.homepage))
})

test('analysis brief covers every check, points to source evidence and bounds large inventories', () => {
  const images = Array.from({ length: 400 }, (_, index) => ({
    index, src: `/image-${index}.jpg`, url: `https://example.com/image-${index}.jpg`,
    altPresent: index % 2 === 0, alt: index % 2 === 0 ? '' : `图片 ${index}`, role: '', ariaHidden: '', ariaLabel: '',
    title: '', width: '100', height: '100', style: '', loading: 'lazy', decoding: '', fetchPriority: '',
    pictureSources: [], container: null,
  }))
  const controls = Array.from({ length: 3 }, (_, index) => ({ index, tag: 'input', type: 'text', labels: [], ariaLabel: '', labelledBy: [], text: '', placeholder: '', required: false, disabled: false }))
  const result = {
    schemaVersion: 1,
    id: 'brief-test',
    toolVersion: '0.14.0',
    presentationVersion: 'consolidated-v1',
    inputUrl: 'https://example.com/',
    startedAt: '2026-12-23T00:00:00.000Z',
    finishedAt: '2026-12-23T00:00:01.000Z',
    counts: { pass: 1, issue: 0, advice: 1, unverified: 0 },
    coverage: { mode: '原始 HTML 基础检测', unavailable: [] },
    pages: [{
      requestedUrl: 'https://example.com/', finalUrl: 'https://example.com/', status: 200, headers: { 'content-security-policy': "default-src 'self'" },
      tls: { validTo: '2027-01-01' }, cookies: [], redirects: [], parsed: {
        title: '示例企业', descriptions: ['示例简介'], keywords: ['示例'], robots: [], crawlerRobots: [],
        headings: Array.from({ length: 100 }, (_, index) => ({ level: index === 0 ? 1 : 2, text: `标题 ${index}` })),
        canonicals: [], links: Array.from({ length: 300 }, (_, index) => ({ url: `https://example.com/p/${index}`, text: `链接 ${index}` })), linksTruncated: true,
        jsonLd: [{ index: 0, validJson: true, types: ['Organization'], data: { '@type': 'Organization' } }],
        insecureResources: [], forms: [], securityForms: [], securityFormsTruncated: false,
        staticFacts: { ruleVersion: 'static-homepage-1', homepage: 'https://example.com/', viewport: [], language: { lang: 'zh-CN' }, sharing: [], counts: { images: 400, controls: 3 }, images, imagesTruncated: false, controls, controlsTruncated: false, scope: '静态声明' },
        contentEvidence: {
          ruleVersion: 'homepage-content-1', regions: [{ tag: 'main', text: '正文摘要' }], paragraphs: Array.from({ length: 160 }, (_, index) => ({ tag: 'p', text: `段落 ${index}` })),
          links: [{ tag: 'a', kind: 'email', target: 'mailto:help@example.com', label: '邮箱' }], buttons: [{ tag: 'button', label: '咨询' }], limits: {}, scope: '静态内容',
        },
        experienceFacts: { ruleVersion: 'experience-static-1', documentUtf8Bytes: 1000, counts: { scriptDeclarations: 1, stylesheetDeclarations: 1 }, scripts: [{ index: 0, src: '/app.js', parserBlockingCandidate: true }], stylesheets: [{ index: 0, href: '/app.css' }], inlineLayout: [], truncated: {}, scope: '静态资源' },
        text: '示例企业首页正文', textTruncated: false,
      },
    }],
    files: { robots: { status: 200, text: 'User-agent: *\nAllow: /', textTruncated: false }, sitemap: { status: 404, text: '', error: null } },
    checks: [
      { id: 'A02', title: '页面响应状态', status: 'pass', pageUrl: 'https://example.com/', evidence: { status: 200 } },
      { id: 'P-IMAGES', title: '图片使用与优化建议', status: 'advice', pageUrl: 'https://example.com/', sourceIds: ['P-IMAGES', 'U11'], evidence: { images, components: [{ id: 'P-IMAGES', status: 'advice', evidence: { images } }, { id: 'U11', status: 'advice', evidence: { images } }] } },
    ],
    observations: [
      { id: 'A02', title: '页面响应状态', status: 'pass', pageUrl: 'https://example.com/' },
      { id: 'P-IMAGES', title: '图片使用与优化建议', status: 'advice', pageUrl: 'https://example.com/' },
      { id: 'U11', title: '图片替代文本', status: 'advice', pageUrl: 'https://example.com/' },
    ],
  }
  const brief = buildAnalysisBrief(result)
  assert.deepEqual(brief.checkIds, ['A02', 'P-IMAGES'])
  assert.equal(brief.checks[1].evidencePath, '/checks/1/evidence')
  assert.ok(brief.checks[1].sourceEvidencePaths.includes('/observations/2/evidence'))
  for (const check of brief.checks) assert.ok(evidenceAt(result, check.evidencePath))
  assert.ok(brief.checks[1].evidence.components.every(component => !('evidence' in component)))
  assert.equal(brief.page.parsed.staticFacts.images.total, 400)
  assert.equal(brief.page.parsed.staticFacts.images.sample.length, 3)
  assert.equal(brief.page.parsed.staticFacts.images.altMissingInSampled, 200)
  assert.equal(brief.page.parsed.staticFacts.images.altEmptyInSampled, 200)
  assert.equal(brief.page.parsed.contentEvidence.paragraphs.length, 24)
  assert.equal(brief.page.parsed.contentEvidence.links.length, 1)
  assert.equal(brief.page.parsed.headings.length, 35)
  assert.equal(brief.page.parsed.links.sample.length, 10)
  assert.ok(brief.files.robots.text.length <= 2001)
  assert.deepEqual(brief.optionalContentChecks, ['C01', 'C02', 'B01', 'G05'])
  assert.ok(JSON.stringify(brief).length < 200000)
})

test('security headers distinguish HSTS disablement, malformed values, CSP report-only and referrer fallback', () => {
  const page = { finalUrl: 'https://example.com/', status: 200, headers: {
    'strict-transport-security': 'max-age="31536000"; includeSubDomains; preload',
    'content-security-policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; script-src *",
    'content-security-policy-report-only': "frame-ancestors 'none'",
    'x-frame-options': 'ALLOW-FROM https://example.com',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'unknown, no-referrer, strict-origin',
  } }
  const result = headerSecurity(page)
  assert.equal(result.hsts.maxAge, 31536000)
  assert.equal(result.hsts.preloadDeclared, true)
  assert.equal(result.frame.frameAncestors.length, 0)
  assert.equal(result.frame.reportOnlyAncestors.length, 1)
  assert.equal(result.frame.xFrameValid, false)
  assert.deepEqual(result.csp.enforced[0].duplicates, ['script-src'])
  assert.equal(result.referrer.effectiveRecognized, 'strict-origin')
  assert.equal(result.mime.recognized, true)
  for (const value of ['max-age="123', 'max-age=123; max-age=456', 'max-age=-1']) {
    assert.equal(headerSecurity({ ...page, headers: { 'strict-transport-security': value } }).hsts.maxAge, null)
  }
  const disabled = securityChecks({ ...page, headers: { 'strict-transport-security': 'max-age=0' } })
  assert.equal(disabled.find(check => check.id === 'A11-DETAIL').status, 'advice')
})

test('cookies redact values and record conditional attribute problems without assuming purpose', () => {
  const cookies = cookieMetadata(['__Host-session=SUPER_SECRET; Secure; Path=/; SameSite=None', 'stats=ANOTHER_SECRET; SameSite=None; Partitioned', 'client=value; HttpOnly; SameSite=unexpected'])
  assert.ok(!JSON.stringify(cookies).includes('SUPER_SECRET'))
  assert.ok(!JSON.stringify(cookies).includes('ANOTHER_SECRET'))
  assert.equal(cookies[0].secure, true)
  const check = securityChecks({ finalUrl: 'https://example.com/', status: 200, headers: {}, cookies }).find(item => item.id === 'A15')
  assert.equal(check.evidence.cookieIssues.length, 3)
  assert.ok(!check.evidence.cookieIssues.some(issue => issue.name === '__Host-session'))
  assert.equal(securityChecks({ finalUrl: 'https://example.com/', status: 200, headers: {} }).find(item => item.id === 'A15').status, 'unverified')
})

test('HTTP upgrade results require a completed chain and preserve insecure intermediate hops', () => {
  const primary = { finalUrl: 'https://example.com/' }
  const probe = { requestedUrl: 'http://example.com/', finalUrl: primary.finalUrl, status: 200, redirects: [{ url: 'http://example.com/', status: 301 }, { url: primary.finalUrl, status: 200 }] }
  assert.equal(upgradeCheck(primary, probe).status, 'pass')
  assert.equal(upgradeCheck(primary, { ...probe, status: null, error: 'TLS error' }).status, 'unverified')
  const downgrade = { ...probe, redirects: [...probe.redirects, { url: 'http://example.com/again', status: 301 }, { url: primary.finalUrl, status: 200 }] }
  assert.equal(upgradeCheck(primary, downgrade).evidence.downgrade, true)
  assert.equal(upgradeCheck(primary, downgrade).status, 'advice')
})

let xml
try {
  xml = createRequire(import.meta.url)('fast-xml-parser')
} catch {
  const dependencyRoot = process.env.FLYENGINE_SKILL_DEPENDENCY_ROOT
  if (!dependencyRoot) throw new Error('请安装技能开发依赖，或设置 FLYENGINE_SKILL_DEPENDENCY_ROOT 指向已有依赖目录')
  xml = createRequire(join(dependencyRoot, 'package.json'))('fast-xml-parser')
}

test('robots selects specific groups, merges matching groups and resolves longest rule with Allow ties', () => {
  const parsed = parseRobots('User-agent: *\nDisallow: /\nUser-agent: Googlebot\nDisallow: /private\nAllow: /private/open\nUser-agent: googlebot\nAllow: /private/same\nDisallow: /private/same\n')
  assert.equal(evaluateRobots(parsed, 'https://example.com/', '*').allowed, false)
  assert.equal(evaluateRobots(parsed, 'https://example.com/', 'googlebot').allowed, true)
  assert.equal(evaluateRobots(parsed, 'https://example.com/private/a').allowed, false)
  assert.equal(evaluateRobots(parsed, 'https://example.com/private/open/a').allowed, true)
  assert.equal(evaluateRobots(parsed, 'https://example.com/private/same').allowed, true)
  assert.equal(evaluateRobots(parsed, 'https://example.com/private/open/a').decisiveRule.kind, 'allow')
})

test('robots handles wildcard, anchors, query, case and percent-encoded UTF-8 without broadening scope', () => {
  const parsed = parseRobots('User-agent: *\nDisallow: /*.pdf$\nDisallow: /中文\nDisallow: /a%2Fb\nDisallow: /~home\nDisallow: /?secret=*\n')
  assert.equal(evaluateRobots(parsed, 'https://example.com/test.pdf').allowed, false)
  assert.equal(evaluateRobots(parsed, 'https://example.com/test.pdf?download=1').allowed, true)
  assert.equal(evaluateRobots(parsed, 'https://example.com/中文').allowed, false)
  assert.equal(evaluateRobots(parsed, 'https://example.com/a%2fb').allowed, false)
  assert.equal(evaluateRobots(parsed, 'https://example.com/a/b').allowed, true)
  assert.equal(evaluateRobots(parsed, 'https://example.com/%7Ehome').allowed, false)
  assert.equal(evaluateRobots(parsed, 'https://example.com/?secret=yes').allowed, false)
  assert.equal(evaluateRobots(parsed, 'https://example.com/TEST.PDF').allowed, true)
  const bad = robotsChecks({ finalUrl: 'https://example.com/' }, { status: 200, headers: {}, text: 'User-agent: *\nDisallow: relative' })
  assert.ok(bad.every(check => check.status === 'unverified'))
  const missing = robotsChecks({ finalUrl: 'https://example.com/' }, { status: 404, headers: {}, text: '' })
  assert.ok(missing.every(check => check.status === 'unverified'))
})

test('index directives preserve header boundaries, crawler scope and stricter explicit settings', () => {
  const result = indexDirectives({
    parsed: { robots: ['index, follow, max-snippet: -1'], crawlerRobots: [{ name: 'googlebot', content: 'max-snippet: 0' }] },
    headers: {}, xRobotsTags: ['otherbot: noindex', 'googlebot: nofollow', 'noindex'],
  })
  assert.equal(result.googlebot.noindex, true)
  assert.equal(result.googlebot.nofollow, true)
  assert.equal(result.googlebot.nosnippet, true)
  assert.equal(result.googlebot.maxSnippet, 0)
  assert.ok(result.records.some(record => record.name === 'noindex' && record.agent === '*'))
  const scoped = indexDirectives({ parsed: { robots: [] }, headers: { 'x-robots-tag': 'otherbot: noindex' } })
  assert.equal(scoped.googlebot.noindex, false)
})

test('canonical and Sitemap observations compare actual declarations without fetching targets', () => {
  const page = { finalUrl: 'https://example.com/', headers: { link: '<https://example.com/a,b>; rel="canonical alternate", </other>; rel="preload"' }, parsed: { canonicals: [{ raw: '/', url: 'https://example.com/' }] } }
  const canonical = canonicalDeclarations(page)
  assert.equal(canonical.declarations.length, 2)
  assert.equal(canonical.conflict, true)
  const response = { status: 200, headers: {}, text: '<urlset><url><loc>https://example.com/?a=1&amp;b=2</loc><lastmod>2026-02-30</lastmod></url><url><loc>/relative</loc></url></urlset>' }
  const sitemap = sitemapEntries(response, xml)
  assert.equal(sitemap.rows[0].url, 'https://example.com/?a=1&b=2')
  assert.equal(sitemap.issues.length, 2)
  assert.equal(sitemap.available, true)
  assert.equal(sitemapEntries({ ...response, text: '<!DOCTYPE foo><urlset/>' }, xml).available, false)
})

test('JSON-LD inventories graphs and contexts without treating definitions or JSON literals as entities', () => {
  const data = {
    '@context': ['https://schema.org', { custom: { '@id': 'https://example.com/type', '@type': '@id' } }],
    '@graph': [
      { '@id': '#org', '@type': ['Organization', 'https://example.com/Custom'], name: '真实企业', 'a/b~c': { '@id': '#contact' } },
      { '@type': 'WebSite', publisher: { '@id': '#org' }, payload: { '@type': '@json', '@value': { '@type': 123 } } },
    ],
  }
  const result = inspectJsonLd([{ validJson: true, data }])
  assert.deepEqual(result.issues, [])
  assert.equal(result.contexts.length, 1)
  assert.ok(result.nodes.some(node => node.types?.includes('https://example.com/Custom')))
  assert.ok(result.nodes.some(node => node.path.endsWith('/a~1b~0c')))
  assert.ok(!result.nodes.some(node => node.path.includes('/@context/')))
  assert.ok(!result.nodes.some(node => node.path.includes('/@value')))
  assert.equal(result.truncated, false)
})

test('JSON-LD reports exact structural faults and keeps missing, invalid or bounded input unverified', () => {
  const scripts = [{ validJson: true, data: { '@graph': [{ '@type': 42, '@id': {} }, 5] } }]
  const result = inspectJsonLd(scripts)
  assert.deepEqual(result.issues.map(issue => issue.code), ['id-shape', 'type-shape', 'node-shape'])
  assert.ok(result.issues[0].path.endsWith('/@graph/0/@id'))
  const checks = jsonLdChecks({ finalUrl: 'https://example.com/', parsed: { jsonLd: scripts } })
  assert.equal(checks.find(check => check.id === 'D04').status, 'issue')
  for (const jsonLd of [[], [{ validJson: false }]]) {
    assert.ok(jsonLdChecks({ parsed: { jsonLd } }).slice(0, 2).every(check => check.status === 'unverified'))
  }
  const large = Array.from({ length: 2100 }, () => ({ '@type': 'Thing' }))
  const limited = jsonLdChecks({ parsed: { jsonLd: [{ validJson: true, data: large }] } })
  assert.equal(limited[1].evidence.truncated, true)
  assert.equal(limited[1].status, 'unverified')
})

test('Schema profiles distinguish conditional required fields, actual format faults and identity clues', () => {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@id': '#company', '@type': 'Organization', name: '企业甲', url: 'javascript:alert(1)', foundingDate: '2026-02-30' },
      { '@id': '#company', '@type': 'Organization', name: '企业乙' },
      { '@type': 'Product', name: '产品', manufacturer: { '@id': '#missing' } },
      { '@type': 'BlogPosting', datePublished: '2026-11-11', image: { '@type': 'ImageObject', url: '/logo.png' } },
    ],
  }
  const checks = jsonLdChecks({ finalUrl: 'https://example.com/', parsed: { jsonLd: [{ validJson: true, data }] } })
  const evidence = checks.find(check => check.id === 'D06').evidence
  assert.deepEqual(evidence.profiles.find(profile => profile.type === 'Organization').missingRequired, [])
  assert.equal(evidence.profiles.find(profile => profile.type === 'Product').missingRequired.length, 1)
  assert.ok(evidence.profiles.some(profile => profile.type === 'BlogPosting'))
  assert.equal(evidence.issues.length, 2)
  assert.equal(evidence.candidates.length, 1)
  assert.equal(evidence.unresolved.length, 1)
  assert.ok(evidence.fields.some(field => field.value === '/logo.png' && field.error === null))
  assert.ok(!JSON.stringify(evidence).includes('name-shape'))
})

test('Schema rules preserve unknown contexts and empty data as limited observations', () => {
  const checks = jsonLdChecks({ finalUrl: 'https://example.com/', parsed: { jsonLd: [{ validJson: true, data: { '@context': { url: 'https://custom.test/value' }, '@type': 'Organization', url: 42 } }] } })
  const evidence = checks.find(check => check.id === 'D06').evidence
  assert.equal(evidence.profiles.length, 0)
  assert.equal(evidence.issues.length, 0)
  assert.ok(evidence.skipped.length)
  assert.equal(checks.find(check => check.id === 'D06').status, 'unverified')
  const absent = jsonLdChecks({ finalUrl: 'https://example.com/', parsed: { jsonLd: [] } })
  assert.equal(absent.find(check => check.id === 'D14').status, 'advice')
  assert.equal(absent.find(check => check.id === 'D09').status, 'unverified')
})

test('Structured drafts are optional, bounded and do not certify deployment or factual correctness', () => {
  const result = { id: 'draft-run', pages: [{ parsed: { title: '企业甲' } }], checks: [{ id: 'D15' }] }
  const input = { schemaVersion: 1, resultId: result.id, summary: '草稿待确认。', items: [{ checkId: 'D15', title: '草稿', status: 'advice', needsChange: true, finding: '根据首页名称整理草稿。', recommendation: '确认资料后部署。', evidence: [{ path: '/pages/0/parsed/title' }], draft: { data: { '@context': 'https://schema.org', '@type': 'Organization', name: '企业甲' }, missingFacts: ['企业官网标志地址'] } }] }
  const validated = validateAnalysis(result, input)
  assert.equal(validated.items[0].draft.status, 'pending-confirmation')
  assert.deepEqual(validateAnalysis(result, validated), validated)
  input.items[0].draft.data['@type'] = 99
  assert.throws(() => validateAnalysis(result, input), /基础结构/)
})

test('analysis binds the run, evidence and complete item set without changing raw facts', () => {
  const result = {
    id: 'analysis-test',
    checks: [{ id: 'E10', evidence: '真实标题', status: 'advice' }],
    pages: [{ parsed: { title: '真实标题' } }],
  }
  const input = {
    schemaVersion: 1,
    resultId: result.id,
    summary: '标题与当前资料一致。',
    items: [{ checkId: 'E10', title: '标题', status: 'pass', needsChange: false, finding: '标题表达清楚。', recommendation: '', evidence: [{ path: '/pages/0/parsed/title', quote: '真实标题' }] }],
  }
  const original = structuredClone(result)
  const analysis = validateAnalysis(result, input)
  assert.equal(reportChecks({ ...result, analysis })[0].status, 'pass')
  assert.deepEqual(result, original)
  assert.throws(() => validateAnalysis(result, { ...input, resultId: 'other-run' }), /检测编号/)
  assert.throws(() => validateAnalysis(result, { ...input, items: [] }), /遗漏/)
  assert.throws(() => validateAnalysis(result, { ...input, items: [input.items[0], input.items[0]] }), /重复/)
  const bad = structuredClone(input)
  bad.items[0].evidence[0].quote = '编造内容'
  assert.throws(() => validateAnalysis(result, bad), /摘录/)
  bad.items[0].evidence = [{ path: '/analysis/summary' }]
  assert.throws(() => validateAnalysis(result, bad), /原始/)
  bad.items[0].evidence = [{ path: '/pages/0/missing' }]
  assert.throws(() => validateAnalysis(result, bad), /不存在/)
  bad.items[0].evidence = input.items[0].evidence
  bad.items[0].needsChange = true
  assert.throws(() => validateAnalysis(result, bad), /不一致/)
})

test('score display handles old reports, grade boundaries and incomplete evidence', () => {
  assert.equal(scorePresentation(undefined, 'website').ready, false)
  for (const [value, grade] of [[100, 'SSR'], [95, 'SSR'], [94.8, 'SS'], [90, 'SS'], [89, 'S'], [80, 'S'], [79, 'A'], [70, 'A'], [69, 'B'], [60, 'B'], [59, 'C'], [0, 'C']]) {
    assert.equal(gradeForScore(value).grade, grade)
  }
  assert.throws(() => gradeForScore(NaN))
  assert.throws(() => gradeForScore(101))
  const scoring = { website: { status: 'ready', ruleVersion: 'test', dimensions: SCORE_DIMENSIONS.website.map(([name]) => ({ name, score: 92, coverage: 0.9 })) } }
  assert.equal(scorePresentation(scoring, 'website').value, 92)
  assert.equal(scorePresentation(scoring, 'website').grade, 'SS')
  scoring.website.dimensions[0].coverage = 0.79
  assert.equal(scorePresentation(scoring, 'website').ready, false)
})

const execute = promisify(execFile)
const cli = fileURLToPath(new URL('../scripts/audit.mjs', import.meta.url))

test('complete candidate workflow saves content analysis, llms draft, ordered suggestions and program AI grades', async context => {
  const directory = await mkdtemp(join(tmpdir(), 'website-complete-candidate-'))
  context.after(() => rm(directory, { recursive: true, force: true }))
  const visited = []
  const url = await fixture(context, (request, response) => {
    visited.push(request.url)
    if (request.url === '/robots.txt') {
      response.end('User-agent: *\nAllow: /')
      return
    }
    if (request.url === '/llms.txt') {
      response.end('# 样例企业\n\n## 服务\n[首页](/): 服务与联系方式')
      return
    }
    if (request.url === '/sitemap.xml') {
      response.writeHead(404)
      response.end('missing')
      return
    }
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    response.end('<html><head><title>样例企业</title></head><body><header>样例企业</header><main><h1>机械咨询服务</h1><p>为工厂提供机械咨询，确认需求后提供方案，适用条件由企业说明。</p><a href="/service">服务详情</a></main><footer>售后联系 <a href="mailto:help@example.com">联系邮箱</a></footer></body></html>')
  })
  const collection = await execute(process.execPath, [cli, 'audit', url, '--output', directory, '--allow-local'])
  const rawReceipt = JSON.parse(collection.stdout)
  const rawText = await readFile(rawReceipt.jsonPath, 'utf8')
  const result = JSON.parse(rawText)
  assert.ok(!result.pages[0].parsed.text.includes('售后联系'))
  assert.ok(result.pages[0].parsed.contentEvidence.regions.some(region => region.tag === 'footer' && region.text.includes('售后联系')))
  const analysis = {
    schemaVersion: 1, resultId: result.id, summary: '本次是程序链路测试，内容已提取，建议确认企业资料后完善导航。',
    items: result.checks.map((check, index) => ({ checkId: check.id, title: check.title, status: 'unverified', needsChange: null, finding: '本机样例用于验证保存链路，不代表真实模型评价。', recommendation: '', evidence: [{ path: `/checks/${index}/evidence` }] })),
    readiness: { siteType: 'enterprise', access: 'content', finding: '样例含服务说明，非验证码页。', evidence: [{ path: '/pages/0/parsed/text' }], criteria: READINESS_RULES.filter(rule => rule.source === 'model').map(rule => ({ id: rule.id, status: 'met', finding: '仅用于检验固定评分计算的受控输入。', evidence: [{ path: '/pages/0/parsed/text' }] })) },
    headline: '首页能读到服务信息，建议补充导航说明。',
    overview: { content: { title: '服务方向明确', finding: '首页已介绍机械咨询服务。', checkIds: ['C-DECISION'] } },
    tasks: [{
      priority: 'improve',
      checkIds: ['T-CONTENT', 'C-DECISION'],
      title: '统一首页与公开导航的服务介绍',
      finding: '两处说明可以一起更新。',
      impact: '访客更容易了解适用范围。',
      action: '核对资料后同步补充服务说明。',
      owner: '网站维护人员',
      acceptance: '首页和导航使用一致的服务说明。',
    }],
    priorityIds: ['T-CONTENT', 'C-DECISION'],
  }
  for (const id of analysis.priorityIds) {
    Object.assign(analysis.items.find(item => item.checkId === id), { status: 'advice', needsChange: true, recommendation: '确认实际资料后完善对应说明。' })
  }
  Object.assign(analysis.items.find(item => item.checkId === 'D-STRUCTURE'), {
    status: 'advice', needsChange: true, finding: '本次原始 HTML 未发现 JSON-LD，可按用途评估。', recommendation: '需要时确认网站名称和类型后再部署。',
    draft: { data: { '@context': 'https://schema.org', '@type': 'WebSite', name: '样例企业' }, missingFacts: [] },
  })
  analysis.items.find(item => item.checkId === 'T-CONTENT').textDraft = { content: `# 样例企业\n\n## 服务\n[首页](${url}/): 机械咨询\n[详情](${url}/service): 待确认资料`, missingFacts: ['服务详情的实际内容'] }
  const path = join(directory, 'analysis.json')
  await writeFile(path, JSON.stringify(analysis))
  const execution = await execute(process.execPath, [cli, 'analyze', rawReceipt.jsonPath, path])
  const receipt = JSON.parse(execution.stdout)
  const saved = JSON.parse(await readFile(receipt.jsonPath, 'utf8'))
  assert.equal(saved.scoring.ai.status, 'ready')
  assert.ok(saved.scoring.ai.criteria.find(criterion => criterion.id === 'indexDeclaration').evidence.some(reference => reference.path.startsWith('/observations/')))
  assert.equal(saved.checks.filter(check => check.id.startsWith('D')).length, 1)
  assert.ok(!saved.checks.some(check => ['D15', 'E05-ENTRIES', 'E07', 'E09', 'E18', 'P13-DECLARED', 'P11-DECLARED'].includes(check.id)))
  assert.equal(scorePresentation(saved.scoring, 'ai').grade, 'SSR')
  assert.equal(scorePresentation(saved.scoring, 'website').ready, false)
  assert.equal(await readFile(rawReceipt.jsonPath, 'utf8'), rawText)
  const html = await readFile(receipt.htmlPath, 'utf8')
  assert.ok(html.includes('查看评分依据'))
  assert.ok(html.includes('id="check-toggle"'))
  assert.ok(!html.includes('AI 首页准备度分项'))
  assert.ok(html.includes('查看 llms.txt 草稿'))
  assert.ok(html.includes(analysis.headline))
  assert.ok(html.includes(analysis.summary))
  const revised = structuredClone(saved)
  revised.analysis.summary = '第一段说明。\n\n第二段说明。'
  revised.analysis.tasks[0].checkIds = ['T-CONTENT']
  revised.analysis.tasks.push({ ...revised.analysis.tasks[0], checkIds: ['C-DECISION'] })
  const revisedHtml = await renderReport(revised, fileURLToPath(new URL('../assets/report.html', import.meta.url)))
  assert.ok(revisedHtml.includes('<p>第一段说明。</p><p>第二段说明。</p>'))
  assert.deepEqual([...revisedHtml.matchAll(/<details class="tech"( open)?>/gu)].map(match => Boolean(match[1])), [true, false])
  assert.ok(html.includes('统一首页与公开导航的服务介绍'))
  assert.ok(html.includes('首页和导航使用一致的服务说明'))
  assert.ok(html.includes('服务方向明确'))
  assert.ok(!html.includes('/pages/0/parsed/text'))
  assert.deepEqual(saved.analysis.tasks[0].checkIds, ['T-CONTENT', 'C-DECISION'])
  assert.throws(() => validateAnalysis(result, {
    ...analysis,
    tasks: [{ ...analysis.tasks[0], checkIds: ['unknown-check'] }],
  }), /引用本次/)
  assert.throws(() => validateAnalysis(result, {
    ...analysis,
    tasks: [analysis.tasks[0], analysis.tasks[0]],
  }), /重复交办/)
  const taskCard = html.match(/<article class="task" id="task-1".*?<\/article>/su)?.[0]
  assert.ok(taskCard?.includes('AI 内容导航与采用建议'))
  assert.ok(taskCard?.includes('客户决策信息与信任表达'))
  assert.equal((html.match(/<article class="task"/gu) ?? []).length, 1)
  assert.ok((await readFile(join(dirname(receipt.jsonPath), 'llms-suggested.txt'), 'utf8')).includes('# 样例企业'))
  await execute(process.execPath, [cli, 'render', receipt.jsonPath])
  assert.equal(await readFile(receipt.htmlPath, 'utf8'), html)
  assert.deepEqual([...new Set(visited)].sort(), ['/', '/llms-full.txt', '/llms.txt', '/robots.txt', '/sitemap.xml'])
})

test('CLI saves model analysis as a new version and renders model text using existing template', async context => {
  const directory = await mkdtemp(join(tmpdir(), 'website-model-analysis-'))
  context.after(() => rm(directory, { recursive: true, force: true }))
  const result = {
    schemaVersion: 1,
    toolVersion: '0.2.0',
    id: 'model-run',
    inputUrl: 'https://example.com/',
    startedAt: '2026-11-10T08:00:00Z',
    finishedAt: '2026-11-10T08:00:01Z',
    pages: [{ finalUrl: 'https://example.com/', parsed: { title: '真实产品介绍', text: '提供机械产品及咨询服务' } }],
    files: {},
    coverage: { unavailable: ['浏览器未接入'] },
    checks: [
      { id: 'E10', pageUrl: 'https://example.com/', status: 'advice', title: '标题检查', evidence: '真实产品介绍' },
      { id: 'D15', pageUrl: 'https://example.com/', status: 'advice', title: '结构化草稿', evidence: {} },
    ],
    counts: { pass: 0, issue: 0, advice: 1, unverified: 0 },
  }
  const analysis = {
    schemaVersion: 1,
    resultId: result.id,
    summary: '本次首页已经清楚说明产品方向。',
    items: [
      { checkId: 'E10', title: '标题表达', status: 'pass', needsChange: false, finding: '标题已说明产品内容，无需为修改而修改。', recommendation: '', evidence: [{ path: '/pages/0/parsed/title', quote: '真实产品介绍' }] },
      { checkId: 'C01', title: '业务表达', status: 'advice', needsChange: true, finding: '首页介绍了机械产品和咨询服务，可以补充选型条件。', recommendation: '在首页补充主要适用场景，参数由企业确认。', evidence: [{ path: '/pages/0/parsed/text', quote: '机械产品' }] },
      { checkId: 'D15', title: '结构化草稿', status: 'advice', needsChange: true, finding: '仅示范草稿保存，不代表网站已部署。', recommendation: '确认资料后再使用。', evidence: [{ path: '/pages/0/parsed/title' }], draft: { data: { '@context': 'https://schema.org', '@type': 'WebPage', name: '</code><script>alert(1)</script>' }, missingFacts: ['真实企业名称'] } },
    ],
  }
  const rawPath = join(directory, 'raw.json')
  const analysisPath = join(directory, 'analysis.json')
  const rawText = JSON.stringify(result)
  await writeFile(rawPath, rawText)
  await writeFile(analysisPath, JSON.stringify(analysis))
  const execution = await execute(process.execPath, [cli, 'analyze', rawPath, analysisPath])
  const receipt = JSON.parse(execution.stdout)
  assert.equal(receipt.analysisApplied, true)
  assert.equal(receipt.counts.pass, 1)
  assert.equal(receipt.counts.advice, 2)
  assert.equal(await readFile(rawPath, 'utf8'), rawText)
  const saved = JSON.parse(await readFile(receipt.jsonPath, 'utf8'))
  assert.deepEqual(saved.checks, result.checks)
  assert.deepEqual(saved.analysis, validateAnalysis(result, analysis))
  const html = await readFile(receipt.htmlPath, 'utf8')
  assert.ok(html.includes('本次结论'))
  assert.ok(html.includes(analysis.summary))
  assert.ok(html.includes(analysis.items[0].finding))
  assert.ok(html.includes(analysis.items[1].recommendation))
  assert.ok(!html.includes('请维护人员检查'))
  assert.ok(!html.includes('其中有重复条目'))
  assert.ok(!html.includes('&quot;schemaVersion&quot;'))
  assert.ok(html.includes('待确认、未部署'))
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'))
  assert.ok(!html.includes('<script>alert(1)</script>'))
  await execute(process.execPath, [cli, 'render', receipt.jsonPath])
  assert.equal(await readFile(receipt.htmlPath, 'utf8'), html)
})

async function fixture(context, handler) {
  const server = createServer(handler)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  context.after(() => new Promise(resolve => {
    server.closeAllConnections()
    server.close(resolve)
  }))
  return `http://127.0.0.1:${server.address().port}`
}

test('CLI writes a bounded brief, creates a complete analysis skeleton and validates it separately', async context => {
  const directory = await mkdtemp(join(tmpdir(), 'website-brief-cli-'))
  context.after(() => rm(directory, { recursive: true, force: true }))
  const result = {
    schemaVersion: 1,
    id: 'cli-brief-test',
    toolVersion: 'test',
    presentationVersion: 'consolidated-v1',
    inputUrl: 'https://example.com/',
    startedAt: '2026-12-23T00:00:00.000Z',
    finishedAt: '2026-12-23T00:00:01.000Z',
    counts: { pass: 1, issue: 0, advice: 0, unverified: 0 },
    coverage: { mode: '原始 HTML 基础检测' },
    pages: [{
      requestedUrl: 'https://example.com/', finalUrl: 'https://example.com/', status: 200, headers: {}, cookies: [], redirects: [],
      parsed: { title: '示例企业', descriptions: [], keywords: [], robots: [], crawlerRobots: [], headings: [], canonicals: [], links: [], jsonLd: [], insecureResources: [], forms: [], securityForms: [], text: '示例正文' },
    }],
    files: { robots: { status: 200, text: 'User-agent: *\nAllow: /' } },
    checks: [{ id: 'A02', title: '页面响应状态', status: 'pass', pageUrl: 'https://example.com/', evidence: { status: 200 } }],
    observations: [{ id: 'A02', title: '页面响应状态', status: 'pass', pageUrl: 'https://example.com/', evidence: { status: 200 } }],
  }
  const resultPath = join(directory, 'result.json')
  await writeFile(resultPath, JSON.stringify(result))
  const briefReceipt = JSON.parse((await execute(process.execPath, [cli, 'brief', resultPath])).stdout)
  assert.equal(briefReceipt.briefPath, join(directory, 'analysis-brief.json'))
  const brief = JSON.parse(await readFile(briefReceipt.briefPath, 'utf8'))
  assert.deepEqual(brief.checkIds, ['A02'])
  assert.equal(brief.checks[0].evidencePath, '/checks/0/evidence')
  assert.ok(brief.notes.some(note => note.includes('不要通读完整 result.json')))

  const evidencePath = join(directory, 'evidence-check.json')
  const evidenceReceipt = JSON.parse((await execute(process.execPath, [cli, 'evidence', resultPath, '/checks/0/evidence', '--output', evidencePath])).stdout)
  assert.equal(evidenceReceipt.pointer, '/checks/0/evidence')
  assert.equal(evidenceReceipt.evidencePath, evidencePath)
  assert.deepEqual(JSON.parse(await readFile(evidencePath, 'utf8')), { status: 200 })
  let invalidEvidence
  try {
    await execute(process.execPath, [cli, 'evidence', resultPath, '/pages/0/missing'])
  } catch (error) {
    invalidEvidence = error.stderr
  }
  assert.ok(invalidEvidence.includes('证据路径不存在'))

  const analysisPath = join(directory, 'analysis.json')
  const initReceipt = JSON.parse((await execute(process.execPath, [cli, 'init-analysis', resultPath, analysisPath])).stdout)
  assert.deepEqual(initReceipt.checkIds, ['A02'])
  const skeleton = JSON.parse(await readFile(analysisPath, 'utf8'))
  assert.equal(skeleton.resultId, result.id)
  assert.equal(skeleton.summary, '')
  assert.deepEqual(skeleton.items.map(item => item.checkId), ['A02'])
  assert.deepEqual(skeleton.items[0].evidence, [{ path: '/checks/0/evidence' }])

  let invalid
  try {
    await execute(process.execPath, [cli, 'validate', resultPath, analysisPath])
  } catch (error) {
    invalid = JSON.parse(error.stdout)
  }
  assert.equal(invalid.valid, false)
  assert.ok(invalid.error.includes('summary'))

  skeleton.summary = '本次为程序链路测试。'
  skeleton.items[0].finding = '页面返回正常响应。'
  await writeFile(analysisPath, JSON.stringify(skeleton))
  const validReceipt = JSON.parse((await execute(process.execPath, [cli, 'validate', resultPath, analysisPath])).stdout)
  assert.equal(validReceipt.valid, true)
  assert.equal(validReceipt.items, 1)
  assert.equal(validReceipt.aiScoreStatus, 'pending')
})

test('rejects private and reserved targets, including IPv4-mapped IPv6', async () => {
  for (const address of ['127.0.0.1', '10.0.0.1', '169.254.169.254', '::1', '::ffff:8.8.8.8', '2001:db8::1', 'fc00::1']) {
    assert.equal(isPublicAddress(address), false, address)
  }
  assert.equal(isPublicAddress('8.8.8.8'), true)
  assert.equal(isPublicAddress('2606:4700:4700::1111'), true)
  assert.equal(normalizeUrl('example.com'), 'https://example.com/')
  assert.throws(() => normalizeUrl('file:///tmp/test'))
  assert.throws(() => normalizeUrl('https://user:secret@example.com'))
  const result = await fetchDocument('http://127.0.0.1:1')
  assert.match(result.error, /公开网络地址/)
})

test('detects loops and bounds the full response wait', async context => {
  const url = await fixture(context, (request, response) => {
    if (request.url === '/slow') return
    response.writeHead(302, { location: '/' })
    response.end()
  })
  const loop = await fetchDocument(url, { allowLocal: true })
  assert.match(loop.error, /循环/)
  const slow = await fetchDocument(`${url}/slow`, { allowLocal: true, timeoutMs: 80 })
  assert.ok(slow.error)
  assert.ok(slow.elapsedMs < 2000)
})

test('bounds compressed bodies after decompression', async context => {
  const payload = gzipSync('a'.repeat(3 * 1024 * 1024))
  const url = await fixture(context, (_request, response) => {
    response.writeHead(200, { 'content-type': 'text/plain', 'content-encoding': 'gzip' })
    response.end(payload)
  })
  const result = await fetchDocument(url, { allowLocal: true })
  assert.ok(result.error)
})

test('CLI produces portable HTML and evidence JSON, and safely renders hostile page text', async context => {
  const output = await mkdtemp(join(tmpdir(), 'website-audit-'))
  context.after(() => rm(output, { recursive: true, force: true }))
  const visited = []
  const url = await fixture(context, (request, response) => {
    visited.push(request.url)
    if (request.url === '/robots.txt') {
      response.writeHead(200, { 'content-type': 'text/plain' })
      response.end('User-agent: *\nDisallow: /private\nSitemap: /sitemap.xml')
      return
    }
    if (request.url === '/sitemap.xml') {
      response.writeHead(200, { 'content-type': 'application/xml' })
      response.end('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://example.com/</loc></url></urlset>')
      return
    }
    if (request.url === '/llms.txt') {
      response.writeHead(404, { 'content-type': 'text/plain' })
      response.end('missing')
      return
    }
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': ['googlebot: max-snippet: 0', 'nofollow'], link: '</>; rel="canonical"', 'set-cookie': ['session=SECRET_COOKIE_VALUE; HttpOnly; SameSite=Lax'] })
    const json = request.url === '/about' ? '{ invalid json' : '{"@context":"https://schema.org","@type":"Organization","name":"测试企业"}'
    response.end(`<html lang="zh-CN"><head><title>企业 &amp; 产品</title><meta name="description" content="真实企业介绍"><meta name="keywords" content="企业，产品,产品;未展示词"><link rel="canonical" href="/"><meta name="viewport" content="width=device-width, initial-scale=1"><meta property="og:image" content="/share.png"></head>
      <body><main><h1>企业产品</h1><p>可回看的事实与证据。</p><a href="/about">关于我们</a>
      <a href="/about#team">团队</a><a href="https://outside.example/product">外站</a>
      <form id="contact" method="post"><input type="password" name="secret" value="SECRET_FIELD_VALUE"><button type="button" formaction="/never">普通按钮</button><button formaction="http://example.com/submit">提交</button></form>
      <label>邮箱<input form="contact" type="email" name="email"></label><input form="" type="password" name="unowned">
      <picture><source type="image/webp" srcset="/product.webp"><img src="/product.png" alt="企业产品" width="400" height="300"></picture><img src="/decoration.svg" alt=""></main>
      <script type="application/ld+json">${json}</script><script type="application/ld+json">{ invalid json</script></body></html>`)
  })
  const execution = await execute(process.execPath, [cli, 'audit', url, '--output', output, '--pages', '1', '--allow-local'])
  const receipt = JSON.parse(execution.stdout)
  const result = JSON.parse(await readFile(receipt.jsonPath, 'utf8'))
  assert.equal(result.pages.length, 1)
  assert.ok(!JSON.stringify(result).includes('SECRET_COOKIE_VALUE'))
  assert.ok(!JSON.stringify(result).includes('SECRET_FIELD_VALUE'))
  assert.equal(result.pages[0].headers['set-cookie'], undefined)
  assert.equal(result.pages[0].cookies[0].httpOnly, true)
  const formEvidence = result.checks.find(check => check.id === 'A10').evidence.forms[0]
  assert.equal(formEvidence.fields.length, 4)
  assert.equal(formEvidence.passwordDeclared, true)
  assert.equal(formEvidence.target.url, `${url}/`)
  assert.equal(formEvidence.submitOverrides.length, 1)
  assert.equal(formEvidence.submitOverrides[0].target.protocol, 'http:')
  assert.ok(!visited.includes('/submit'))
  assert.equal(result.observations.find(check => check.id === 'A07').status, 'advice')
  const staticFacts = result.pages[0].parsed.staticFacts
  assert.equal(staticFacts.language.lang, 'zh-CN')
  assert.equal(staticFacts.images[0].pictureSources[0].type, 'image/webp')
  assert.deepEqual(staticFacts.controls.find(control => control.name === 'email').labels, ['邮箱'])
  assert.equal(result.checks.find(check => check.id === 'U01').evidence.viewport.length, 1)
  assert.equal(result.checks.find(check => check.id === 'P-PERFORMANCE').status, 'unverified')
  assert.equal(result.pages[0].parsed.experienceFacts.scripts.filter(script => script.parserBlockingCandidate).length, 0)
  assert.ok(result.checks.some(check => check.id === 'P-IMAGES') && !result.checks.some(check => check.id === 'U11'))
  assert.ok(!visited.includes('/share.png'))
  assert.ok(!visited.includes('/product.png'))
  assert.ok(!visited.includes('/about'))
  assert.equal(result.pages[0].parsed.title, '企业 & 产品')
  assert.ok(result.pages[0].parsed.text.includes('事实与证据'))
  const keywordCheck = result.observations.find(item => item.id === 'E21')
  assert.equal(keywordCheck.status, 'advice')
  assert.equal(keywordCheck.evidence.totalCount, 4)
  assert.deepEqual(keywordCheck.evidence.duplicates, [{ keyword: '产品', count: 2 }])
  const usage = result.observations.find(item => item.id === 'E22').evidence.usage
  assert.ok(usage.find(item => item.keyword === '企业').foundIn.includes('title'))
  assert.deepEqual(usage.find(item => item.keyword === '未展示词').foundIn, [])
  assert.equal(result.checks.find(item => item.id === 'E05').status, 'pass')
  assert.equal(result.observations.find(item => item.id === 'E03').evidence.decisions.find(decision => decision.agent === 'googlebot').allowed, true)
  const index = result.observations.find(item => item.id === 'E04-DETAIL').evidence
  assert.equal(index.googlebot.nosnippet, true)
  assert.equal(index.googlebot.nofollow, true)
  assert.deepEqual(result.pages[0].xRobotsTags, ['googlebot: max-snippet: 0', 'nofollow'])
  assert.equal(result.observations.find(item => item.id === 'E08-HEADER').evidence.conflict, false)
  assert.equal(result.observations.find(item => item.id === 'T01-T03').status, 'advice')
  assert.equal(result.observations.filter(item => item.id === 'D01-D02' && item.status === 'issue').length, 1)
  assert.equal(result.observations.find(item => item.id === 'D04').status, 'unverified')
  const typeCheck = result.observations.find(item => item.id === 'D03')
  assert.equal(typeCheck.evidence.nodes[0].types, 'Organization')
  const modelDraft = {
    schemaVersion: 1,
    resultId: result.id,
    summary: '本机样例用于验证采集、结构证据与分析导入链路。',
    items: result.checks.map((check, index) => ({
      checkId: check.id,
      title: check.title,
      status: 'unverified',
      needsChange: null,
      finding: '本测试仅验证证据保存与引用，不进行业务评价。',
      recommendation: '',
      evidence: [{ path: `/checks/${index}/evidence` }],
    })),
  }
  modelDraft.items.find(item => item.checkId === 'D-SYNTAX').evidence = [{ path: typeCheck.evidence.nodes[0].path }]
  assert.equal(validateAnalysis(result, modelDraft).items.length, result.checks.length)
  assert.equal(result.counts.pass + result.counts.issue + result.counts.advice + result.counts.unverified, result.checks.length)
  assert.ok(result.coverage.unavailable.some(item => item.includes('截图')))
  const originalHtml = await readFile(receipt.htmlPath, 'utf8')
  await execute(process.execPath, [cli, 'render', receipt.jsonPath])
  assert.equal(await readFile(receipt.htmlPath, 'utf8'), originalHtml)
  assert.ok(originalHtml.includes('检查明细'))
  assert.ok(originalHtml.includes('prefers-reduced-motion'))
  assert.ok(originalHtml.includes('查看全部'))
  assert.ok(!originalHtml.includes('网站综合分'))
  assert.ok(!originalHtml.includes('待完整检测'))
  assert.ok(originalHtml.includes('采集已完成，等待分析后生成评分'))
  assert.ok(originalHtml.includes('本报告基于网站首页及相关公开配置文件生成'))
  assert.ok(originalHtml.includes('关键词与首页主题表达'))
  assert.ok(!originalHtml.includes('其中有重复条目'))
  assert.ok(!originalHtml.includes('&quot;elapsedMs&quot;'))
  assert.ok(!originalHtml.includes('<pre>'))
  assert.ok(!/<link\b|<script[^>]+src=/i.test(originalHtml))
  const attack = '<img src=x onerror=alert(1)> $& <script>alert(1)</script>'
  result.checks[0].id = 'TEST'
  result.checks[0].title = attack
  result.checks[0].pageUrl = 'javascript:alert(1)'
  result.checks[0].evidence = attack
  await writeFile(receipt.jsonPath, JSON.stringify(result))
  await execute(process.execPath, [cli, 'render', receipt.jsonPath])
  const html = await readFile(receipt.htmlPath, 'utf8')
  assert.ok(html.includes('&lt;script&gt;'))
  assert.ok(!html.includes('<script>'))
  assert.ok(!html.includes('href="javascript:'))
  assert.ok(!html.includes('{{CONTENT}}'))
  assert.ok(html.includes('Content-Security-Policy'))
  const script = /<script id="report-controls">([\s\S]*?)<\/script>/u.exec(html)?.[1]
  assert.ok(script)
  const { createHash } = await import('node:crypto')
  assert.ok(html.includes(`sha256-${createHash('sha256').update(script).digest('base64')}`))
  assert.ok(html.includes('$&amp;'))
})

test('a rejected target still produces a report with unverified dependent checks', async context => {
  const output = await mkdtemp(join(tmpdir(), 'website-audit-blocked-'))
  context.after(() => rm(output, { recursive: true, force: true }))
  const execution = await execute(process.execPath, [cli, 'audit', 'http://127.0.0.1:1', '--output', output])
  const receipt = JSON.parse(execution.stdout)
  const result = JSON.parse(await readFile(receipt.jsonPath, 'utf8'))
  assert.equal(result.coverage.parsedPages, 0)
  assert.equal(result.counts.pass, 0)
  assert.ok(result.counts.unverified >= 4)
  assert.ok((await readFile(receipt.htmlPath, 'utf8')).includes('未验证'))
})

test('validates page limits and missing output before any requests', async () => {
  await assert.rejects(execute(process.execPath, [cli, 'audit', 'https://example.com', '--pages', '2', '--output', '.']), /仅检测首页/)
  await assert.rejects(execute(process.execPath, [cli, 'audit', 'https://example.com', '--page', 'https://example.com/about', '--output', '.']), /仅检测首页/)
  await assert.rejects(execute(process.execPath, [cli, 'audit', 'https://example.com']), /--output/)
})

test('missing and excessive keywords remain shallow advice without inventing rankings', async context => {
  const output = await mkdtemp(join(tmpdir(), 'website-keywords-'))
  context.after(() => rm(output, { recursive: true, force: true }))
  let keywordMeta = ''
  const url = await fixture(context, (_request, response) => {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    response.end(`<html><head><title>测试企业</title>${keywordMeta}</head><body><h1>企业服务</h1></body></html>`)
  })
  for (const value of ['', 'SEO,seo,ＳＥＯ']) {
    keywordMeta = value ? `<meta name="keywords" content="${value}">` : ''
    const execution = await execute(process.execPath, [cli, 'audit', url, '--output', output, '--allow-local'])
    const receipt = JSON.parse(execution.stdout)
    const result = JSON.parse(await readFile(receipt.jsonPath, 'utf8'))
    const check = result.observations.find(item => item.id === 'E21')
    assert.equal(check.status, 'advice')
    assert.equal(check.evidence.excessive, Boolean(value))
    assert.equal(check.evidence.totalCount, value ? 3 : 0)
    assert.equal(result.observations.find(item => item.id === 'E22').status, 'advice')
    assert.ok(!Object.hasOwn(check.evidence, 'searchVolume'))
  }
})



test('llms full evidence accepts plain text, rejects empty or HTML responses and records bounded sampling', () => {
  const response = { status: 200, headers: {}, finalUrl: 'https://example.com/llms-full.txt', text: 'Product details without a heading.\n[Guide](/guide)' }
  const full = llmsEvidence(response, 'full')
  assert.equal(full.kind, 'full')
  assert.equal(full.readable, true)
  assert.equal(full.headings.length, 0)
  assert.equal(full.links[0].url, 'https://example.com/guide')
  assert.equal(llmsEvidence({ ...response, text: '  ' }, 'full').readable, false)
  assert.equal(llmsEvidence({ ...response, text: '<html>Error</html>' }, 'full').readable, false)
  assert.equal(llmsEvidence({ ...response, status: 404 }, 'full').readable, false)
  assert.equal(llmsEvidence({ ...response, error: 'timeout' }, 'full').error, 'timeout')
  const large = llmsEvidence({ ...response, text: 'x'.repeat(31000) }, 'full')
  assert.equal(large.textLength, 31000)
  assert.equal(large.inspectedLength, 30000)
  assert.equal(large.textTruncated, true)
  assert.equal(large.truncated, true)
  assert.equal(large.excerpt.length, 6000)
})

test('CLI collects optional llms-full into one navigation check without following links, and bounds invalid or oversized files', async context => {
  const directory = await mkdtemp(join(tmpdir(), 'website-llms-full-'))
  context.after(() => rm(directory, { recursive: true, force: true }))
  let scenario = 'valid'
  const visited = []
  const url = await fixture(context, (request, response) => {
    visited.push(request.url)
    if (request.url === '/') {
      response.writeHead(200, { 'content-type': 'text/html' })
      response.end('<html><head><title>Company</title></head><body><main>Product services and contact information.</main></body></html>')
      return
    }
    if (request.url === '/llms-full.txt') {
      if (scenario === 'missing') {
        response.writeHead(404)
        response.end('missing')
      } else if (scenario === 'html') {
        response.writeHead(200, { 'content-type': 'text/html' })
        response.end('<html>Not a text file</html>')
      } else if (scenario === 'empty') {
        response.end('  ')
      } else if (scenario === 'large') {
        response.end('Content. '.repeat(4000))
      } else if (scenario === 'oversized') {
        response.end('x'.repeat(2 * 1024 * 1024 + 1))
      } else {
        response.end('Company services, terms and explanations.\n[Details](/unvisited)')
      }
      return
    }
    response.writeHead(404)
    response.end('missing')
  })
  for (const value of ['valid', 'missing', 'html', 'empty', 'large', 'oversized']) {
    scenario = value
    visited.length = 0
    const execution = await execute(process.execPath, [cli, 'audit', url, '--output', directory, '--allow-local'])
    const receipt = JSON.parse(execution.stdout)
    const result = JSON.parse(await readFile(receipt.jsonPath, 'utf8'))
    const navigation = result.checks.filter(check => check.id === 'T-CONTENT')
    assert.equal(navigation.length, 1)
    const full = navigation[0].evidence.llmsFull
    assert.equal(full.kind, 'full')
    assert.equal(full.readable, ['valid', 'large'].includes(value), value)
    assert.ok(visited.includes('/llms-full.txt'))
    assert.ok(!visited.includes('/unvisited'))
    assert.ok(!result.checks.some(check => check.id.includes('FULL')))
    if (value === 'valid') {
      assert.ok(result.files.llmsFull.text.includes('Company services'))
      const analysis = {
        schemaVersion: 1,
        resultId: result.id,
        summary: 'Test optional full text evidence and draft links.',
        items: result.checks.map((check, index) => ({ checkId: check.id, title: check.title, status: 'unverified', needsChange: null, finding: 'Test evidence only.', recommendation: '', evidence: [{ path: `/checks/${index}/evidence` }] })),
      }
      const item = analysis.items.find(item => item.checkId === 'T-CONTENT')
      item.evidence = [{ path: '/files/llmsFull/text', quote: 'Company services' }]
      item.textDraft = { content: `# Company\n[Details](${url}/unvisited)`, missingFacts: [] }
      assert.equal(validateAnalysis(result, analysis).items.find(item => item.checkId === 'T-CONTENT').textDraft.status, 'pending-confirmation')
      const html = await renderReport({ ...result, analysis }, fileURLToPath(new URL('../assets/report.html', import.meta.url)))
      assert.ok(html.includes('Test evidence only.'))
      assert.ok(!html.includes('待完整检测'))
      assert.ok(!html.includes('网站综合分'))
    }
    if (value === 'large') {
      assert.equal(result.files.llmsFull.text.length, 30000)
      assert.equal(result.files.llmsFull.textTruncated, true)
      assert.equal(full.textTruncated, true)
    }
    if (!full.readable) {
      assert.equal(result.files.llmsFull.text, '')
      assert.equal(result.files.llmsFull.textOmitted, true)
    }
    if (value === 'oversized') assert.ok(result.files.llmsFull.error)
  }
})

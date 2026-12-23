import { join } from 'node:path'
import { writeAtomic } from './report.mjs'

const BRIEF_VERSION = 1
const OPTIONAL_CONTENT_CHECKS = ['C01', 'C02', 'B01', 'G05']

function clip(value, limit = 300) {
  if (typeof value !== 'string') return value
  return value.length > limit ? `${value.slice(0, limit)}…` : value
}

function compact(value, depth = 0, options = {}) {
  const {
    arrayLimit = 6,
    keyLimit = 20,
    stringLimit = 400,
    maxDepth = 4,
  } = options
  if (value === null || value === undefined) return value
  const type = typeof value
  if (type === 'string') return clip(value, stringLimit)
  if (type !== 'object') return value
  if (depth >= maxDepth) {
    return Array.isArray(value) ? `[数组，共 ${value.length} 项]` : '[对象]'
  }
  if (Array.isArray(value)) {
    const limit = depth === 0 ? arrayLimit + 2 : arrayLimit
    const items = value.slice(0, limit).map(item => compact(item, depth + 1, options))
    if (value.length > limit) items.push({ truncated: true, total: value.length })
    return items
  }
  const entries = Object.entries(value)
  const result = {}
  for (const [key, item] of entries.slice(0, keyLimit)) {
    if (key === 'components' && Array.isArray(item)) {
      result.components = item.map(part => ({
        id: part?.id ?? null,
        title: part?.title ?? null,
        status: part?.status ?? null,
      }))
      continue
    }
    result[key] = compact(item, depth + 1, options)
  }
  if (entries.length > keyLimit) result.truncatedKeys = entries.length - keyLimit
  return result
}

function projectImage(image) {
  return {
    index: image?.index,
    src: clip(image?.src, 300),
    url: clip(image?.url, 300),
    altPresent: image?.altPresent,
    alt: clip(image?.alt, 200),
    role: image?.role,
    ariaHidden: image?.ariaHidden,
    ariaLabel: clip(image?.ariaLabel, 200),
    title: clip(image?.title, 200),
    width: image?.width,
    height: image?.height,
    style: clip(image?.style, 300),
    loading: image?.loading,
    decoding: image?.decoding,
    fetchPriority: image?.fetchPriority,
    pictureSources: image?.pictureSources?.length ?? 0,
    container: image?.container ? {
      tag: image.container.tag,
      text: clip(image.container.text, 200),
      ariaLabel: clip(image.container.ariaLabel, 200),
    } : null,
  }
}

function projectControl(control) {
  return {
    index: control?.index,
    tag: control?.tag,
    type: control?.type,
    id: control?.id,
    name: control?.name,
    labels: (control?.labels ?? []).slice(0, 5).map(label => clip(label, 200)),
    ariaLabel: clip(control?.ariaLabel, 200),
    labelledBy: (control?.labelledBy ?? []).slice(0, 5).map(item => ({
      id: item.id,
      found: item.found,
      text: clip(item.text, 200),
    })),
    text: clip(control?.text, 200),
    alt: clip(control?.alt, 200),
    title: clip(control?.title, 200),
    placeholder: clip(control?.placeholder, 200),
    required: control?.required,
    disabled: control?.disabled,
    nativeValueNameUninspected: control?.nativeValueNameUninspected,
  }
}

function staticSummary(facts) {
  if (!facts || typeof facts !== 'object') return null
  const images = Array.isArray(facts.images) ? facts.images : []
  const controls = Array.isArray(facts.controls) ? facts.controls : []
  return {
    sourcePath: '/pages/0/parsed/staticFacts',
    imagesPath: '/pages/0/parsed/staticFacts/images',
    controlsPath: '/pages/0/parsed/staticFacts/controls',
    ruleVersion: facts.ruleVersion,
    viewport: compact(facts.viewport, 0, { arrayLimit: 6, keyLimit: 20, stringLimit: 300 }),
    language: compact(facts.language, 0, { arrayLimit: 6, keyLimit: 20, stringLimit: 300 }),
    sharing: (facts.sharing ?? []).slice(0, 10).map(item => ({
      key: item.key,
      content: clip(item.content, 300),
      url: clip(item.url, 300),
    })),
    counts: facts.counts,
    images: {
      total: facts.counts?.images ?? images.length,
      sampled: images.length,
      truncated: facts.imagesTruncated === true,
      altMissingInSampled: images.filter(image => !image.altPresent).length,
      altEmptyInSampled: images.filter(image => image.altPresent && !String(image.alt ?? '').trim()).length,
      sample: images.slice(0, 3).map(projectImage),
    },
    controls: {
      total: facts.counts?.controls ?? controls.length,
      sampled: controls.length,
      truncated: facts.controlsTruncated === true,
      sample: controls.slice(0, 3).map(projectControl),
    },
    scope: facts.scope,
  }
}

function contentSummary(evidence) {
  if (!evidence || typeof evidence !== 'object') return null
  const links = Array.isArray(evidence.links) ? evidence.links : []
  const contacts = links.filter(link => ['phone', 'email'].includes(link.kind)).slice(0, 20)
  const web = links.filter(link => link.kind === 'web').slice(0, 30)
  const other = links.filter(link => !['phone', 'email', 'web'].includes(link.kind)).slice(0, 20)
  return {
    sourcePath: '/pages/0/parsed/contentEvidence',
    paragraphsPath: '/pages/0/parsed/contentEvidence/paragraphs',
    linksPath: '/pages/0/parsed/contentEvidence/links',
    ruleVersion: evidence.ruleVersion,
    regions: (evidence.regions ?? []).slice(0, 3).map(region => ({
      tag: region.tag,
      id: region.id,
      role: region.role,
      text: clip(region.text, 600),
      truncated: region.truncated,
    })),
    paragraphs: (evidence.paragraphs ?? []).slice(0, 24).map(paragraph => ({
      tag: paragraph.tag,
      id: paragraph.id,
      text: clip(paragraph.text, 200),
      truncated: paragraph.truncated,
    })),
    paragraphCount: (evidence.paragraphs ?? []).length,
    linkSummary: {
      total: links.length,
      web: links.filter(link => link.kind === 'web').length,
      phone: links.filter(link => link.kind === 'phone').length,
      email: links.filter(link => link.kind === 'email').length,
      unsupported: links.filter(link => !['phone', 'email', 'web'].includes(link.kind)).length,
    },
    links: [...contacts, ...web, ...other].slice(0, 30).map(link => ({
      tag: link.tag,
      id: link.id,
      kind: link.kind,
      target: clip(link.target, 300),
      label: clip(link.label, 160),
      ariaLabel: clip(link.ariaLabel, 200),
    })),
    buttons: (evidence.buttons ?? []).slice(0, 16).map(button => ({
      tag: button.tag,
      id: button.id,
      type: button.type,
      label: clip(button.label, 160),
      ariaLabel: clip(button.ariaLabel, 200),
    })),
    accessClues: evidence.accessClues,
    limits: evidence.limits,
    scope: evidence.scope,
  }
}

function experienceSummary(facts) {
  if (!facts || typeof facts !== 'object') return null
  const scripts = Array.isArray(facts.scripts) ? facts.scripts : []
  const stylesheets = Array.isArray(facts.stylesheets) ? facts.stylesheets : []
  return {
    sourcePath: '/pages/0/parsed/experienceFacts',
    ruleVersion: facts.ruleVersion,
    documentUtf8Bytes: facts.documentUtf8Bytes,
    counts: facts.counts,
    scripts: {
      total: scripts.length,
      parserBlocking: scripts.filter(script => script.parserBlockingCandidate).length,
      external: scripts.filter(script => Boolean(script.src)).length,
      inline: scripts.filter(script => !script.src).length,
      inHead: scripts.filter(script => script.inHead).length,
      sample: scripts.slice(0, 10).map(script => ({
        index: script.index,
        src: clip(script.src, 300),
        type: script.type,
        async: script.async,
        defer: script.defer,
        noModule: script.noModule,
        inHead: script.inHead,
        parserBlockingCandidate: script.parserBlockingCandidate,
        inlineUtf8Bytes: script.inlineUtf8Bytes,
      })),
    },
    stylesheets: {
      total: stylesheets.length,
      sample: stylesheets.slice(0, 5).map(sheet => ({
        index: sheet.index,
        href: clip(sheet.href, 300),
        url: clip(sheet.url, 300),
        media: sheet.media,
      })),
    },
    inlineLayout: (facts.inlineLayout ?? []).slice(0, 10).map(item => ({
      tag: item.tag,
      id: item.id,
      style: clip(item.style, 300),
    })),
    inlineStyleElementUtf8Bytes: facts.inlineStyleElementUtf8Bytes,
    inlineStyleAttributeUtf8Bytes: facts.inlineStyleAttributeUtf8Bytes,
    mediaQueryHint: facts.mediaQueryHint,
    truncated: facts.truncated,
    scope: facts.scope,
  }
}

function jsonLdSummary(scripts) {
  const list = Array.isArray(scripts) ? scripts : []
  const types = new Set()
  for (const script of list) {
    for (const type of script?.types ?? []) types.add(type)
  }
  return {
    total: list.length,
    validJson: list.filter(script => script.validJson).length,
    invalid: list.filter(script => !script.validJson).map(script => ({
      index: script.index,
      error: clip(script.error, 300),
    })),
    types: [...types].slice(0, 30),
    sample: list.slice(0, 3).map(script => ({
      index: script.index,
      validJson: script.validJson,
      types: script.types,
    })),
  }
}

function pageSummary(page) {
  if (!page || typeof page !== 'object') return null
  const parsed = page.parsed ?? null
  return {
    requestedUrl: page.requestedUrl,
    finalUrl: page.finalUrl,
    status: page.status,
    error: page.error ?? null,
    headerMs: page.headerMs,
    elapsedMs: page.elapsedMs,
    bytes: page.bytes,
    headers: compact(page.headers, 0, { arrayLimit: 6, keyLimit: 60, stringLimit: 1000 }),
    tls: compact(page.tls, 0, { arrayLimit: 6, keyLimit: 20, stringLimit: 300 }),
    cookies: (page.cookies ?? []).slice(0, 20).map(cookie => compact(cookie, 0, { arrayLimit: 4, keyLimit: 20, stringLimit: 200 })),
    redirects: (page.redirects ?? []).slice(0, 20),
    parsed: parsed ? {
      title: parsed.title,
      descriptions: (parsed.descriptions ?? []).slice(0, 5).map(value => clip(value, 500)),
      keywords: (parsed.keywords ?? []).slice(0, 5).map(value => clip(value, 500)),
      robots: parsed.robots,
      crawlerRobots: parsed.crawlerRobots,
      headingsPath: '/pages/0/parsed/headings',
      headings: (parsed.headings ?? []).slice(0, 35).map(heading => ({
        level: heading.level,
        text: clip(heading.text, 200),
      })),
      headingCount: (parsed.headings ?? []).length,
      canonicals: parsed.canonicals,
      linksPath: '/pages/0/parsed/links',
      links: {
        total: (parsed.links ?? []).length,
        truncated: parsed.linksTruncated,
        sample: (parsed.links ?? []).slice(0, 10).map(link => ({
          url: clip(link.url, 300),
          text: clip(link.text, 200),
        })),
      },
      jsonLd: jsonLdSummary(parsed.jsonLd),
      jsonLdSourcePath: '/pages/0/parsed/jsonLd',
      insecureResources: (parsed.insecureResources ?? []).slice(0, 5),
      forms: (parsed.forms ?? []).slice(0, 10),
      securityForms: {
        total: (parsed.securityForms ?? []).length,
        truncated: parsed.securityFormsTruncated,
        sample: (parsed.securityForms ?? []).slice(0, 2).map(form => ({
          index: form.index,
          id: form.id,
          method: form.method,
          rawMethod: form.rawMethod,
          target: form.target,
          passwordDeclared: form.passwordDeclared,
          fields: (form.fields ?? []).slice(0, 6),
          fieldsTruncated: form.fieldsTruncated,
          submitOverrides: (form.submitOverrides ?? []).slice(0, 5),
        })),
      },
      staticFacts: staticSummary(parsed.staticFacts),
      contentEvidence: contentSummary(parsed.contentEvidence),
      experienceFacts: experienceSummary(parsed.experienceFacts),
      textPath: '/pages/0/parsed/text',
      text: clip(parsed.text, 4000),
      textLength: typeof parsed.text === 'string' ? parsed.text.length : 0,
      textTruncated: parsed.textTruncated,
    } : null,
  }
}

function filesSummary(files) {
  if (!files || typeof files !== 'object') return null
  return Object.fromEntries(Object.entries(files).map(([key, file]) => {
    const text = typeof file?.text === 'string' ? file.text : ''
    return [key, {
      status: file?.status,
      requestedUrl: file?.requestedUrl,
      finalUrl: file?.finalUrl,
      error: file?.error ?? null,
      bytes: file?.bytes,
      elapsedMs: file?.elapsedMs,
      headers: compact(file?.headers, 0, { arrayLimit: 6, keyLimit: 20, stringLimit: 500 }),
      textPath: `/files/${key}/text`,
      textLength: text.length,
      text: clip(text, 700),
      textTruncated: file?.textTruncated,
      textOmitted: file?.textOmitted,
    }]
  }))
}

export function buildAnalysisBrief(result) {
  const observationIndex = new Map((result.observations ?? []).map((check, index) => [check.id, index]))
  const checks = (result.checks ?? []).map((check, index) => {
    const sourcePaths = (check.sourceIds ?? [])
      .map(id => observationIndex.has(id) ? `/observations/${observationIndex.get(id)}/evidence` : null)
      .filter(Boolean)
    return {
      id: check.id,
      title: check.title,
      status: check.status,
      pageUrl: check.pageUrl,
      sourceIds: check.sourceIds ?? [],
      sourceEvidencePaths: sourcePaths,
      evidencePath: `/checks/${index}/evidence`,
      evidence: compact(check.evidence, 0, { arrayLimit: 1, keyLimit: 6, stringLimit: 140, maxDepth: 2 }),
      recommendation: clip(check.recommendation, 200),
    }
  })
  return {
    briefVersion: BRIEF_VERSION,
    generatedAt: new Date().toISOString(),
    resultId: result.id,
    toolVersion: result.toolVersion,
    presentationVersion: result.presentationVersion,
    inputUrl: result.inputUrl,
    startedAt: result.startedAt,
    finishedAt: result.finishedAt,
    counts: result.counts,
    coverage: result.coverage,
    page: pageSummary(result.pages?.[0]),
    files: filesSummary(result.files),
    checks,
    checkIds: checks.map(check => check.id),
    optionalContentChecks: OPTIONAL_CONTENT_CHECKS,
    optionalEvidencePaths: {
      C01: '/pages/0/parsed/title',
      C02: '/pages/0/parsed/text',
      B01: '/pages/0/parsed/contentEvidence/links',
      G05: '/pages/0/parsed/text',
    },
    observationCount: (result.observations ?? []).length,
    scoring: result.scoring ? compact(result.scoring, 0, { arrayLimit: 4, keyLimit: 20, stringLimit: 300, maxDepth: 4 }) : undefined,
    analysis: result.analysis ? {
      summary: clip(result.analysis.summary, 1500),
      itemCount: result.analysis.items?.length ?? 0,
      taskCount: result.analysis.tasks?.length ?? 0,
      headline: clip(result.analysis.headline, 160),
    } : undefined,
    notes: [
      'brief 是本次证据的导航与摘要；完整证据仍在 result.json 的 evidencePath 指向处。',
      'checks.status 是采集阶段的初步状态，最终评价仍由模型按本次规则和证据形成，不能直接照抄。',
      '判断依据不足时按 evidencePath 或 brief 中的 *Path 回读原始证据，每项最多一次；不要通读完整 result.json。',
      '不要据此推断未采集的内页、浏览器渲染、实际性能或 AI 收录。',
    ],
  }
}

export async function writeAnalysisBrief(result, directory) {
  const briefPath = join(directory, 'analysis-brief.json')
  await writeAtomic(briefPath, `${JSON.stringify(buildAnalysisBrief(result), null, 2)}\n`)
  return briefPath
}

import { mkdir, readFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { auditWebsite } from './audit.mjs'
import { renderReport, writeAtomic } from './report.mjs'
import { evidenceAt, validateAnalysis, reportChecks } from './analysis.mjs'
import { randomUUID } from 'node:crypto'
import { computeReadiness } from './readiness.mjs'
import { writeAnalysisBrief } from './brief.mjs'

const HELP = `网站基础测评（Node.js 22+）
  node scripts/audit.mjs audit <网址> --output <目录> [--pages 1]
  node scripts/audit.mjs brief <result.json>
  node scripts/audit.mjs evidence <result.json> <JSON Pointer> [--output <文件>]
  node scripts/audit.mjs init-analysis <result.json> <analysis.json>
  node scripts/audit.mjs validate <result.json> <analysis.json>
  node scripts/audit.mjs analyze <result.json> <analysis.json>
  node scripts/audit.mjs render <result.json>
  --allow-local  仅用于明确要求检测本地网站的情况
输出独立目录中的 report.html、result.json 与 analysis-brief.json。仅检测首页及站点文件，任务最多 90 秒。`

async function readResult(path) {
  const result = JSON.parse(await readFile(path, 'utf8'))
  if (result.schemaVersion !== 1 || !Array.isArray(result.checks) || !Array.isArray(result.pages)) {
    throw new Error('不支持的检测结果格式')
  }
  return result
}

function analysisSkeleton(result) {
  return {
    schemaVersion: 1,
    resultId: result.id,
    summary: '',
    items: result.checks.map((check, index) => ({
      checkId: check.id,
      status: check.status,
      needsChange: check.status === 'unverified' ? null : check.status !== 'pass',
      title: check.title,
      finding: '',
      recommendation: '',
      evidence: [{ path: `/checks/${index}/evidence` }],
    })),
    tasks: [],
  }
}

async function saveReport(result, directory, templatePath) {
  const html = await renderReport(result, templatePath)
  await mkdir(directory, { recursive: true })
  const jsonPath = join(directory, 'result.json')
  const htmlPath = join(directory, 'report.html')
  const counts = { pass: 0, issue: 0, advice: 0, unverified: 0 }
  for (const check of reportChecks(result)) counts[check.status] += 1
  await writeAtomic(jsonPath, `${JSON.stringify(result, null, 2)}\n`)
  await writeAtomic(htmlPath, html)
  const navigationDraft = result.analysis?.items.find(item => item.checkId === 'T-CONTENT')?.textDraft
  if (navigationDraft) {
    await writeAtomic(join(directory, 'llms-suggested.txt'), `${navigationDraft.content}\n`)
  }
  let briefPath
  let briefError
  try {
    briefPath = await writeAnalysisBrief(result, directory)
  } catch (error) {
    briefError = error.message
  }
  console.log(JSON.stringify({
    id: result.id,
    htmlPath,
    jsonPath,
    briefPath,
    counts,
    analysisApplied: Boolean(result.analysis),
    aiScoreStatus: result.scoring?.ai?.status ?? 'pending',
    ...(navigationDraft ? { llmsDraftPath: join(directory, 'llms-suggested.txt') } : {}),
    ...(briefError ? { briefError } : {}),
  }))
}

async function main() {
  const [command, input, ...args] = process.argv.slice(2)
  if (!command || ['--help', '-h'].includes(command)) {
    console.log(HELP)
    return
  }
  if (!input) throw new Error('需要提供网址或结果文件路径')
  const templatePath = fileURLToPath(new URL('../assets/report.html', import.meta.url))
  if (command === 'analyze') {
    if (args.length !== 1) throw new Error('analyze 需要检测结果和模型分析两个 JSON 文件')
    const sourcePath = resolve(input)
    const result = await readResult(sourcePath)
    const draft = JSON.parse(await readFile(resolve(args[0]), 'utf8'))
    const analysis = validateAnalysis(result, draft)
    const analyzed = { ...result, analysis, analysisAppliedAt: new Date().toISOString() }
    if (result.pages[0]?.parsed?.contentEvidence) {
      analyzed.scoring = { ...result.scoring, ai: computeReadiness(result, analysis) }
    }
    await saveReport(analyzed, join(dirname(sourcePath), `analysis-${randomUUID()}`), templatePath)
    return
  }
  if (command === 'brief') {
    if (args.length) throw new Error('brief 不接受额外参数')
    const jsonPath = resolve(input)
    const result = await readResult(jsonPath)
    const briefPath = await writeAnalysisBrief(result, dirname(jsonPath))
    console.log(JSON.stringify({ id: result.id, briefPath, jsonPath }))
    return
  }
  if (command === 'evidence') {
    if (args.length !== 1 && args.length !== 3) {
      throw new Error('evidence 需要结果文件、JSON Pointer，可选 --output 文件路径')
    }
    const result = await readResult(resolve(input))
    const pointer = args[0]
    let outputPath
    if (args.length === 3) {
      if (args[1] !== '--output') throw new Error('evidence 只接受 --output 参数')
      outputPath = resolve(args[2])
    }
    const value = evidenceAt(result, pointer)
    const text = `${JSON.stringify(value, null, 2)}\n`
    if (outputPath) {
      await mkdir(dirname(outputPath), { recursive: true })
      await writeAtomic(outputPath, text)
      console.log(JSON.stringify({ id: result.id, pointer, evidencePath: outputPath, bytes: Buffer.byteLength(text) }))
    } else {
      console.log(text.trimEnd())
    }
    return
  }
  if (command === 'init-analysis') {
    if (args.length !== 1) throw new Error('init-analysis 需要检测结果和分析文件两个 JSON 路径')
    const sourcePath = resolve(input)
    const result = await readResult(sourcePath)
    const analysisPath = resolve(args[0])
    await mkdir(dirname(analysisPath), { recursive: true })
    await writeAtomic(analysisPath, `${JSON.stringify(analysisSkeleton(result), null, 2)}\n`)
    console.log(JSON.stringify({ id: result.id, analysisPath, checkIds: result.checks.map(check => check.id) }))
    return
  }
  if (command === 'validate') {
    if (args.length !== 1) throw new Error('validate 需要检测结果和分析文件两个 JSON 路径')
    const result = await readResult(resolve(input))
    const draft = JSON.parse(await readFile(resolve(args[0]), 'utf8'))
    try {
      const analysis = validateAnalysis(result, draft)
      const score = result.pages[0]?.parsed?.contentEvidence ? computeReadiness(result, analysis) : null
      console.log(JSON.stringify({
        valid: true,
        id: result.id,
        items: analysis.items.length,
        tasks: analysis.tasks?.length ?? 0,
        aiScoreStatus: score?.status ?? 'pending',
      }))
    } catch (error) {
      console.log(JSON.stringify({ valid: false, id: result.id, error: error.message }))
      process.exitCode = 1
    }
    return
  }
  if (command === 'render') {
    if (args.length) throw new Error('render 不接受额外参数')
    const jsonPath = resolve(input)
    const result = JSON.parse(await readFile(jsonPath, 'utf8'))
    const htmlPath = join(dirname(jsonPath), 'report.html')
    await writeAtomic(htmlPath, await renderReport(result, templatePath))
    console.log(JSON.stringify({ id: result.id, htmlPath, jsonPath }))
    return
  }
  if (command !== 'audit') throw new Error('未知命令，请使用 --help 查看用法')
  let output
  let maxPages = 1
  let allowLocal = false
  const extraPages = []
  for (let index = 0; index < args.length; index += 1) {
    const flag = args[index]
    if (flag === '--allow-local') {
      allowLocal = true
      continue
    }
    if (!['--output', '--pages', '--page'].includes(flag)) throw new Error(`未知参数 ${flag}`)
    const value = args[index + 1]
    if (!value || value.startsWith('--')) throw new Error(`${flag} 缺少参数值`)
    index += 1
    if (flag === '--output') output = resolve(value)
    if (flag === '--pages') maxPages = Number(value)
    if (flag === '--page') extraPages.push(value)
  }
  if (!output) throw new Error('必须用 --output 指定报告保存目录')
  if (maxPages !== 1 || extraPages.length) throw new Error('第一版仅检测首页，不支持内页检测')
  const result = await auditWebsite(input, {
    maxPages,
    allowLocal,
    extraPages,
    progress: message => console.error(message),
  })
  const directory = join(output, `${result.startedAt.replace(/[:.]/g, '-')}-${result.id}`)
  await saveReport(result, directory, templatePath)
}

main().catch(error => {
  console.error(`测评失败：${error.message}`)
  process.exitCode = 1
})

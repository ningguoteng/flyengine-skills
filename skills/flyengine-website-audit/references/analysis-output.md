# 模型分析输出契约

版本为 1。文件采用 UTF-8 JSON，由当前宿主模型根据本次结果填写，再交给随包 analyze 命令校验和保存。不会重新调用其他模型服务。

0.9.0 起的 consolidated-v1 结果只分析 checks 中的合并编号，不逐项分析 observations。结构化草稿也可附在 D-STRUCTURE/D-TYPE；不存在独立 D15 线上通过项。旧结果的 D15 与旧可选评价仍兼容。具体新编号和父项跳过逻辑见 [合并规则](report-groups.md)。

## 顶层字段

| 字段 | 要求 |
|---|---|
| schemaVersion | 固定为数字 1 |
| resultId | 必须等于本次 result.json 的 id |
| headline | 一句话结论，单行最多 160 字符。用通俗语言写本次最重要的发现或优先事项 |
| summary | 总体判断，最多 1500 字符，用面向负责人的短段落说明关键事实及其意义，话题转换用换行分段 |
| items | 本次 checks 中每个编号恰好出现一次，可追加 C01、C02、B01、G05。重要改善事项优先排列，最多一百项 |
| overview | 四格简报，可提供 access、content、identity、action；每格为 {title, finding, checkIds}。每格引用一至八条本次检查，缺乏依据的格子可省略 |
| tasks | 按业务价值与执行顺序排列，最多十二条，可为空。任务字段见下 |
| priorityIds | 可选，最多五个不同的本次 issue/advice 编号，按价值排序；供旧分析兼容使用，提供 tasks 时优先使用任务清单 |
| readiness | 新版 AI 首页准备度上下文和分项判断，格式如下；旧版分析不提供时仍可保存，但不会自动得到有效分数 |

## 每项字段

| 字段 | 要求 |
|---|---|
| checkId | 原采集检查编号，或逐项维度中已支持的补充编号 |
| title | 用户可理解的标题，最多 120 字符 |
| status | pass、issue、advice、unverified 四选一 |
| needsChange | pass 为 false，issue/advice 为 true，unverified 为 null |
| finding | 具体评价，区分事实与推断，最多 3000 字符 |
| recommendation | 最多 3000 字符。改善项需有具体建议，正常或未知项允许空字符串 |
| evidence | 一至八条资料引用，每条包含 path，可附 quote |
| draft | 仅 D15 可选：data 为 JSON 对象或对象数组，最多 16000 字符；missingFacts 为最多 20 条待补充资料。程序追加待确认状态与验证范围，原有项目无需此字段 |
| textDraft | 仅 T-CONTENT 可选：content 为最多 20000 字符的 llms.txt 建议，missingFacts 最多 20 条；需标题，Markdown 链接须来自已取证声明，程序添加待确认状态并写出 llms-suggested.txt |

readiness 的字段为 siteType（enterprise/personal/blog/portfolio/unknown）、access（content/limited/unknown）、finding（最多 2000 字符）、evidence（一至八条本次引用）、criteria（最多八项）。criteria 每项含 id、status（met/partial/notMet/unknown）、finding、evidence。id 使用 topic、audience、offer、questions、identity、support、specificFacts、traceability，具体含义和固定规则见 [评分规则](readiness-rules.md)。缺少的准则视为未知，不能提交程序负责的 accessible/extractable/indexDeclaration 或直接填写成绩。

readiness.finding 同时简述当前页面用途及识别依据，例如“博客首页，以栏目、文章摘要和入口导航为主”；用途不明时说明限制。复用此字段保存判断上下文，不新增必填字段，不要求在每个检查项重复。

headline、overview、tasks、readiness、priorityIds、textDraft 为兼容性扩展，schemaVersion 继续为 1。输入中多余的模型数字不会用于计分。规范化后的分析可以再次导入，字段与同次证据保留；程序校验格式、引用和有限结构，不能认证语义判断绝对正确。

状态 pass 表示当前依据支持该项合理或无需调整，issue 表示已确认需处理的问题，advice 表示结合用途值得完善，unverified 表示证据不足。状态只代表项目评价，不表示已经完成尚未实现的验证。

证据 path 使用 JSON Pointer，必须指向原始 pages、files、checks 或新版 observations 中的实际字段。路径下可以是原始值、配置对象、文本、数组或采集错误。quote 是可选原文摘录，程序会核对其确实出现在所指字段中。未提供 quote 时，仍须读取引用值并说明判断依据。引用空数组可以证明本次未发现声明，不能证明所有渲染内容均不存在该信息。

## 整改任务

每项包括 priority、checkIds、title、finding、impact、action、owner、acceptance。priority 取 fix（优先处理）、verify（核查后处理）、improve（建议改善）、optional（按需完善）。checkIds 引用一至十二条本次 items 中的检查；至少关联一条需处理或建议改善的检查，verify 也可以只关联未验证检查。同一需行动检查只安排一次。

title 写可交办的事，最多 120 字符；finding 写本次观察，impact 写有依据的影响，各最多 600 字符；action 写改法，acceptance 写可复核的完成标准，各最多 800 字符；owner 指出适合执行的角色，最多 80 字符。数组按实际执行顺序填写，首屏取前三项非按需任务。完整逐项检查继续提交，新字段缺失的旧结果可继续打开。

## 示例

下列为单项结构示例。实际 items 需覆盖全部采集项，不要复制示例结论代替判断。

```json
{
  "schemaVersion": 1,
  "resultId": "本次真实检测编号",
  "summary": "根据已取得资料填写总体判断。",
  "items": [
    {
      "checkId": "E10",
      "title": "首页标题表达",
      "status": "pass",
      "needsChange": false,
      "finding": "根据当前标题与正文填写具体评价。",
      "recommendation": "",
      "evidence": [
        { "path": "/pages/0/parsed/title" },
        { "path": "/pages/0/parsed/text" }
      ]
    }
  ]
}
```

## 保存与一致性

analyze 会校验检测编号、覆盖、重复编号、状态、证据路径及摘录，并创建独立分析版本。分析结果存入最终 result.json 的 analysis，原始 pages、files、checks、counts 保留。原始 counts 是采集阶段统计，HTML 和命令回执的统计由 analysis.items 计算。

模型分析只覆盖报告中的评价与建议，不改写原始证据，也不导入模型自报分数。报告样式继续使用固定模板。程序校验不能证明语义判断正确，模型交付前需回看重要评价及证据。

修改分析时保留 resultId，重新使用原始采集 JSON 和新的分析文件执行 analyze，创建另一个结果版本。重新生成同一版本报告用 render，不需要再次分析网站。

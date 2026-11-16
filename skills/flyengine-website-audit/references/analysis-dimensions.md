# 逐项判断维度

0.10.0 内容核对调整：C-DECISION 合并考虑主题覆盖、内容完善和可信表达，先按 [首页内容分析规则](content-rules.md) 识别页面用途；G-READINESS 与评分同样遵循该用途。不得将列表缺少文章全文、缺少多媒体或未展示证明材料直接判为内容差、事实错误或专业度为零。

0.10.0 页面体验调整：U01 按移动端适配声明与有限样式线索评价；P-IMAGES 综合原 U11 与图片使用建议；P-PERFORMANCE 仅解释文档及直接资源线索。先读 [页面体验规则](experience-rules.md)，不恢复宽高/加载属性缺失的独立缺陷，不把声明当布局或加载实测。

0.9.0 起的新结果以 checks 的合并编号为准，先读 [检测合并规则](report-groups.md)。下方旧编号作为 observations 来源维度保留，不是要求逐条输出；新版不再追加旧可选评价。已移除 E18、P13-DECLARED、P11-DECLARED 的独立检测，不依据原始分享和图片属性继续生成这些优化项。

版本为 1。先读分析总则，然后依据本次取得的项目编号选择相应行。每行规定判断重点，事实和适用条件决定结论。无需在每项重复总则。

## 已有采集项目

| 编号 | 数据位置 | 判断重点 |
|---|---|---|
| A02 | checks 对应项、pages[0].status/error/redirects | 首页是否实际可访问，异常来自网站响应还是采集失败，当前结果能支持多大范围的可用性判断 |
| A05 | pages[0].finalUrl/tls | 最终页面是否使用可信的加密连接，未加密时是否影响该站访问和信息传输，结论限定于本次连接 |
| A06 | pages[0].tls、checks 对应证书证据 | 证书有效期及临近到期是否需要处理，按检测当时的日期和已记录剩余时间评价 |
| A11 | pages[0].headers.strict-transport-security | 是否声明持续加密访问策略，已有值与适用域名范围是什么，未知的子域与部署情况保留待确认 |
| A12 | pages[0].headers.content-security-policy | 是否声明内容加载策略，当前值能看出哪些限制或明显问题；缺少策略不直接证明漏洞，未执行的策略有效性不推断 |
| A14-MIME | pages[0].headers.x-content-type-options | 是否声明防止浏览器误认资源类型的保护，结合实际值给出配置观察和必要建议 |
| A14-REF | pages[0].headers.referrer-policy | 来源信息策略是否有明确配置，结合站点对隐私、跳转和统计的用途评价，未知用途时说明条件 |
| A09 | pages[0].parsed.insecureResources | 原始 HTML 是否声明非加密资源，解释实际资源类型和可见影响；浏览器升级或拦截情况尚未验证 |
| A07 | 对应 evidence.redirects/upgraded/downgrade/error | 说明 HTTP 首页是否实际完成升级、有无明文回退；非默认端口及失败保留未验证，不外推所有路径和缓存行为 |
| A10 | 对应 evidence.forms/truncated、首页 CSP | 结合表单与提交按钮目标、方法、密码字段分析静态风险，不提交，不把 JS 或策略可能改变的声明当成已发生泄露 |
| A11-DETAIL | 对应 evidence.hsts | 按 max-age 原值、协议和子域用途判断，0 为停用，preload 声明不等于已入列表，缺少不直接判漏洞 |
| A12-DETAIL | 对应 evidence.csp | 区分强制与报告模式，重复指令和宽泛令牌结合完整策略分析，不单凭 unsafe-inline 判定可利用漏洞 |
| A13 | 对应 evidence.frame | 结合强制 frame-ancestors、XFO 和实际嵌入需求分析；报告策略不算防护，未验证来源语法和浏览器执行 |
| A14-DETAIL | 对应 evidence.mime/referrer | 按配置值和用途解释防嗅探与来源策略，记录未知值及回退，不把缺少声明等同浏览器没有默认保护 |
| A15 | 对应 evidence.cookies/cookieIssues | 按名称与属性分析，名称不能证明用途；缺少 HttpOnly 等按用途判断，无 Cookie 或未观察到不作全站结论 |
| E10 | pages[0].parsed.title/headings/text | 标题能否准确表达主题、与首页一致、品牌及主营业务清楚，是否存在重复、堆砌或夸大；只评价当前页，不宣称全站唯一；字符数不是实际显示宽度 |
| E11 | pages[0].parsed.descriptions/title/text | 简介是否准确、清楚、有辨识度，是否空泛或堆砌，是否值得按目标读者改写；长度仅作参考，不强制行动引导词 |
| E21 | pages[0].parsed.keywords、checks 对应关键词证据 | 关键词是否表达实际主营主题、有无重复或明显堆砌；程序提示阈值仅作线索，缺少标签本身不扣分 |
| E22 | checks 对应 usage、pages[0].parsed | 关键词与标题、主要标题、简介和正文的表达是否自然一致；原词未出现可能采用同义表达，不用固定密度阈值判优劣 |
| E13 | pages[0].parsed.headings/text | 主标题和层级是否帮助读者理解主题，标签数量与顺序只是线索，不机械要求唯一 H1 或绝不跳级；未计算布局时不推断视觉层级 |
| E08 | pages[0].parsed.canonicals/finalUrl | 规范地址有无明显格式冲突，结合是否存在重复地址的证据判断影响；单纯缺失保留条件建议 |
| E04 | pages[0].parsed.robots、pages[0].headers.x-robots-tag | 是否存在可见索引限制，公开展示意图与限制是否一致；特定爬虫权限及实际索引状态未验证 |
| D01-D02 | pages[0].parsed.jsonLd、checks 对应证据 | 区分标记缺失、JSON 语法错误、有效语法，按页面用途给基础建议，完整 Schema 属性验证留待后续 |
| D03 | checks 对应 evidence.nodes/contexts、pages[0].parsed.jsonLd | 根据实际 @type 和上下文说明声明了什么；不把成功提取当作词汇或类型有效性认证，不依据本地类型白名单判未知类型错误 |
| D04 | checks 对应 evidence.issues/nodes/skippedScripts/truncated | 解释字面 @type、@id、@graph 的具体形状异常及路径；未发现这些异常只代表有限检查通过，语法失败、截断或未展开上下文的限制须保留 |
| D05 | 原始 jsonLd、首页 title/text/headings | 类型与首页实际用途是否相符，企业首页与产品详情、博客列表与文章页分别判断 |
| D06 | 对应 evidence.profiles | 说明规则来源、版本及适用条件，区分商品摘要条件必填与 Schema 通用要求，字段存在不代表值已合格 |
| D07 | 对应 evidence.profiles、原始字段 | 推荐属性是否对该站有用，不因所有推荐字段未填就判错，未知企业事实不能编造 |
| D08 | 对应 evidence.fields/issues | 按具体字段与原值分析地址和日期线索；对象形式、未知格式和未执行验证不能冒充格式错误 |
| D09 | 原始 jsonLd、首页 text/title | 对照双方原文说明一致或冲突；品牌、全称和语言差异可合理并存，事实真实性不足保留待确认 |
| D10 | 对应 evidence.ids/references/unresolved | 本页标识和引用如何关联，缺少本地定义是否实际影响理解；外部标识不能仅凭本页未定义判失效 |
| D11 | 对应 evidence.candidates、原始节点 | 同标识不同值是否真有矛盾，区分别名、重复声明和实质冲突，不推测未取证插件来源 |
| D14 | 首页资料、原始 jsonLd | 按首页用途推荐适用类型并解释理由，已有合理配置无需强行改动 |
| D15 | 首页资料、原始 jsonLd、可选 draft | 有必要时给出基于真实事实的草稿，未知字段省略并列待补充资料；生成后仍是待确认未部署 |
| E01 | files.robots | 是否成功取得真实规则文本，声明内容有什么意义；当前尚未运行完整爬虫规则求值，不外推为允许或禁止所有 AI |
| E02 | 对应 evidence.parsed/warnings/decisions | 解释分组和命中规则，存在警告或截断时保留限制，不将可读取等同完整规则有效 |
| E03 | 对应 evidence.decisions、首页用途 | 说明通用及 Googlebot 下首页的配置许可，限制是否符合展示意图；不外推其他爬虫或实际收录 |
| E04-DETAIL | 对应 evidence.records/googlebot | 区分指令来源、爬虫对象、索引、跟随与摘要；未知参数及组合明确限制，不将允许声明当成已收录 |
| E05-ENTRIES | 对应 evidence.rows/issues/truncated | 根据实际 loc 字段及样本范围解释地址格式，不验证目标可达性，不把有限样本结论外推全图 |
| E07 | 对应 evidence.rows/issues | lastmod 的格式和日历值是否合理，缺少不强行判错；实际更新时间未对照，其他日期表示保留条件判断 |
| E08-HEADER | 对应 evidence.declarations/targets | HTML 与 HTTP Link 有无明确冲突或无效声明，按证据解释来源，完整目标有效性尚未验证 |
| E09 | 对应 evidence.homepage/differsFromHomepage/sitemapHomepageMatches | 首页与规范地址及样本地图之间是否有值得确认的关系，跨域或不同地址不自动判错，地图样本未出现不等于缺失 |
| E05 | files.sitemap、checks 对应 Sitemap 证据 | 地图是否可读及根结构有效，结合网站规模评价缺失价值；不根据 XML 能解析就确认条目有效或已收录 |
| T01-T03 | files.llms、checks 对应证据 | 文件是否真实存在并介绍本站，是否值得补充内容导航，采用情况与 AI 引用效果分别说明 |

## 首页静态声明

| 编号 | 数据位置 | 判断重点 |
|---|---|---|
| U01 | staticFacts.viewport | 按实际宽度、缩放及重复声明评价配置，不能证明手机布局和用户缩放实际效果 |
| E17-LANG | staticFacts.language | lang 与首页内容语言是否一致，空值及替代版本声明按用途判断；不冒充完整语言注册表和跨页校验 |
| E18 | staticFacts.sharing | 分享元信息是否清晰一致、声明地址有无明显异常；缺失按分享需求建议，不验证平台显示或图片可达 |
| U11 | staticFacts.images | 区分缺少 alt、合理空 alt、内容与操作图片，结合可见上下文判断，不猜图像内容 |
| P13-DECLARED | staticFacts.images | 尺寸与 inline style 是否有合理占位线索；CSS 未计算，缺少属性不等于实际布局位移 |
| P11-DECLARED | staticFacts.images | 加载、响应式及格式声明是否值得改善；不知道首屏和 LCP 位置时不一刀切要求懒加载 |
| U10 | staticFacts.controls | label、ARIA、按钮文本是否提供可理解名称线索；placeholder/name 不等于名称，原生 value 名称未检查时保留限制 |

上述路径是字段导航，提交证据时使用输出契约中的 JSON Pointer，例如 `/pages/0/parsed/title`。实际属性可能缺失，读取当前结果确认路径。

## 首页内容补充评价

有足够正文时可追加下面的项目。内容不足时可跳过或使用未验证状态，引用实际已有的正文长度、错误或截断记录。

| 编号 | 数据位置 | 判断重点 |
|---|---|---|
| C01 | pages[0].parsed.title/descriptions/headings/text | 读者能否理解网站主体、主营内容、服务对象，结合企业站或个人站的不同目标评价 |
| C02 | pages[0].parsed.text/headings | 首页的产品、服务或内容介绍是否足以支持初步判断，有哪些对该站真实目标有用的信息缺口 |
| B01 | pages[0].parsed.text/links/forms | 首页能否找到符合业务目的的联系或下一步入口，只评价展示与声明，未点击、拨号和提交的结果保留未验证 |
| G05 | pages[0].parsed.text/headings/descriptions | 首页是否直接回答目标读者的关键问题、是否提供明确事实和可引用信息，建议按实际业务补足必要内容 |

## 扩展方式

新增项目先补采集数据及来源，再在此表加入数据位置和一两句维度，最后更新程序支持的编号与回归验证。总则和输出契约沿用当前版本。证据能力提升时更新采集范围，格式变化时再升级契约版本。

## 首版组合评价（0.8.0）

处理下列项目先读 content-rules.md；评分另读 readiness-rules.md。已有可选 C01/C02/B01/G05 指引保持，优先复用它们的结果，不换编号重复扣分。

| 编号 | 数据位置 | 判断重点 |
|---|---|---|
| C-DECISION | pages[0].parsed.contentEvidence、原首页与结构化信息 | 主体、服务条件及可信主张是否足以帮助客户决策，引用实际片段，不核验资质真假或编造经营事实 |
| B-ACTION | contentEvidence.links/buttons/regions、原表单声明 | 栏目、按钮与电话邮箱入口是否符合网站目的，只评价静态声明，不声称实际点击、拨通或送达 |
| G-READINESS | contentEvidence、已有 G05/C01/C02/D09 | 主体业务关系、客户问题、具体且可定位的事实是否清楚；按网站类型评价，不等同实际 AI 引用 |
| T-CONTENT | 对应 evidence.llms、files.llms.text、首页资料 | 文件简介、章节和链接说明是否合理、与首页是否一致；复杂 Markdown 结合原文，必要时给待确认草稿 |

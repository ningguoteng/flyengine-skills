# 首页抓取与索引分析规则

版本：2026-11-11。适用新增 E02、E03、E04-DETAIL、E05-ENTRIES、E07、E08-HEADER、E09。只检查本次首页和已取得文件，不新增内页或规范目标请求。

## robots.txt

依据 [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309.html) 及 [Google robots 解释](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)，提供通用 `*` 组及 `googlebot` 产品令牌下首页最终地址的声明求值。

程序保留 User-agent 分组、Allow/Disallow、Sitemap、行号和异常格式。匹配最具体产品令牌分组，合并同等分组；无专用组时使用通用组。路径区分大小写，支持通配符、结尾锚点、查询串及编码归一化；选择最长匹配，同长 Allow 优先。

路径或产品令牌超出支持格式时保留警告，不将相关结果判为已确认。文件未取得、返回错误页、文本超过保存上限 30000 字符时保留未验证。不模拟浏览器或爬虫的缓存、错误恢复和网络访问，不依据 404 或 5xx 推断爬虫实际行为。未覆盖所有搜索及 AI 爬虫。

模型解释“某条声明允许/禁止该首页”，同时说明是否符合公开展示意图。robots 禁止抓取与 noindex 禁止索引不是同一机制；允许也不能证明已被搜索或 AI 收录。

## 页面索引与摘要指令

依据 [Google 指令说明](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)，保存通用 meta、googlebot/googlebot-news meta 和每条原始 X-Robots-Tag 响应头，避免合并响应头后误串爬虫作用范围。

记录识别到的指令、参数、来源与作用对象。对 Googlebot 的通用和专用指令合并 noindex、nofollow、none、nosnippet、max-snippet、indexifembedded 等线索，限制冲突时保留最严格的明确值。没有实现所有参数和组合语义；unavailable_after、其他爬虫、段落 data-nosnippet 和实际索引仍待验证。googlebot-news 指令仅保留记录，不冒充独立引擎行为实测。

模型应区分抓取、索引、链接跟随和摘要展示。未知指令或无效参数据原文说明限制；不要从不存在 noindex 推断已收录，indexifembedded 也不是独立允许整页索引。

## Canonical

解析首页 HTML 声明和 HTTP Link 中 rel=canonical，保存原文、来源、解析地址及冲突。相对地址按各自来源解析。对比首页最终地址，不把跨域规范地址或不同地址本身直接判为错误；目标可达性、页面等价性及引擎最终选择尚未验证。

Sitemap 样本中出现首页可以作为交叉证据，样本未出现不能证明整份地图或整站缺少首页。

## Sitemap 条目

依据 [Sitemap 协议](https://www.sitemaps.org/protocol.html)，在已有 XML 和根结构检查之外，检查前 300 个条目的 loc 与 lastmod。支持 urlset 和 sitemapindex，保存总数、样本、索引、异常字段及截断信息。不会递归请求子地图。

loc 观察单一 HTTP/HTTPS 绝对地址、片段、凭据和长度；XML 内建实体按解析库处理。lastmod 观察完整年月日和日期时间的格式及实际日历日期。未提供 lastmod 不自动判错，未覆盖的日期表达保留条件判断。格式正确不代表更新时间真实；没有对比内页内容，也没有证明目标可访问或已收录。

当前没有验证完整 XSD、所有命名空间、站点授权、全量条目、跨主机提交资格或 sitemapindex 对应文件。评价中应明确当前样本范围，不将基础字段检查描述为完整协议认证。

## 首页范围内的结论边界

- 缺少 canonical 可以结合重复地址线索提出条件建议；没有可对照声明时不把“一致性”判为通过，也不重复制造关联缺失问题。
- 未发现 noindex 只能说明已检查的声明中没有该限制，不能写“可正常被搜索引擎索引”；nofollow 单独说明链接跟随含义，不混同禁止索引。
- 不按正文固定字符门槛评价可索引性；短正文须结合页面用途、原始 HTML 完整性与截断情况分析，内容判断归入 C-DECISION。
- 原始 HTML 没有 h1、canonical 或 JSON-LD 不证明 SSR 不足；框架名称不证明内容依赖 JavaScript。不计算未经浏览器对照的正文覆盖率、渲染前后一致性，不直接建议改造 SSR。
- 首版不添加分页 rel=prev/next 缺失或索引膨胀的独立问题。首页 URL 简洁不能支持整站没有索引膨胀的结论。

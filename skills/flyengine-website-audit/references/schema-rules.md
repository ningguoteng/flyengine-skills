# 首页结构化信息分析与字段规则

规则版本：`schema-homepage-1`；Google 字段规则快照：`google-schema-basic-2026-11-11`。仅分析首页原始 JSON-LD，不加载远程上下文、不访问引用资源。

## 字段规则的适用范围

程序只对明确采用普通 schema.org 字符串上下文、没有内联自定义定义的脚本运行字段规则。自定义词汇、关键词别名、上下文缺失等场景保留原始数据，标记未执行对应规则，不把未知类型判为错误。该保守范围可能跳过部分合法标记，应在评价中说明。

| 类型 | 当前规则 | 来源 |
|---|---|---|
| Organization | 没有通用必填字段；观察 name、url、logo、address、telephone、sameAs 的存在性，按实际业务建议 | [Google Organization](https://developers.google.com/search/docs/appearance/structured-data/organization) |
| Article、BlogPosting、NewsArticle | 没有通用必填字段；观察 headline、author、datePublished、dateModified、image 的存在性 | [Google Article](https://developers.google.com/search/docs/appearance/structured-data/article) |
| Product | 如果页面适用且希望取得 Google 商品摘要，观察 name，以及 offers、review、aggregateRating 至少一项；另将 image、description、brand 作为本产品的补充业务观察，不宣称是 Google 必填或推荐字段清单 | [Google Product snippet](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) |

这些规则只检查字段存在性，不代表嵌套属性、值或展示资格已通过验证。推荐字段不是强制要求；缺少不自动判错，不能为满足要求编造价格、评价、资质或联系方式。未覆盖的类型由模型基于证据分析，不能伪称已运行对应完整字段规则。

## 程序提供的线索

- 保存 url、sameAs、image、logo 的字符串值及相对首页的地址解析结果，不发请求验证可达性。ImageObject 等对象交给已保存的子节点分析。
- 对 datePublished、dateModified、foundingDate 中完整年月日及日期时间检查日历与可解析性；其他表示保留待确认，不武断判错。
- 保存同页实体 @id、仅引用对象、本页片段引用未找到定义的线索。外部实体未在本页定义不直接判为断链。
- 同一 @id 的不同名称是冲突候选，也可能是别名、语言差异；交给模型结合上下文判定。
- 遍历、属性清单被截断或存在解析失败脚本时，保留覆盖限制，不推断完整缺失。

## 模型分析

D05 将声明类型与网站用途联系起来；D09 对照原文和结构化值，给出一致或冲突的双方证据。品牌名、企业全称、作者名可以合理不同，不按字符串不相等直接判错。

D06/D07 解释实际采用的规则、条件和业务价值。D08 解释具体字段格式线索。D10/D11 判断实体关联及重复是否真有问题，不把所有重名对象强行合并。

D14 根据首页实际用途建议适合的类型，没有必要就维持现状。不要给所有企业首页都推荐 Product、给所有博客首页都推荐 BlogPosting。

## D15 可选草稿

只有有用且事实充足时生成草稿，正常配置不必重写。输出契约允许 D15 项附加 `draft`，包含 `data`（JSON 对象或对象数组）和 `missingFacts`（待企业补充资料的字符串数组）。data 只填已取证事实，未知字段省略并列入 missingFacts，不填假值或待替换占位符。

程序只核对草稿大小、JSON 和基础节点形状，不认证完整语义或事实。草稿保存到分析 JSON，并在报告 D15 展开区展示，明确标注待确认、未部署。生成草稿不改变当前线上检查结果，也不修改网站。

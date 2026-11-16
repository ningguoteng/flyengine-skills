# 首页静态声明分析规则

版本：`static-homepage-1`，2026-11-11。适用 U01、E17-LANG、E18、U11、P13-DECLARED、P11-DECLARED、U10。静态数据位于 `pages[0].parsed.staticFacts`，新增结果项引用同一份事实。

## 分工与范围

程序提取真实 HTML 声明与关联线索；模型根据首页用途、实际内容及本文件的维度评价。未运行浏览器，不把配置存在当成实际效果，不以固定字数、标签数量或问题数量判优劣。没有对应图片、表单或分享需求时，允许无需调整。

| 项目 | 程序提供 | 模型判断重点 |
|---|---|---|
| U01 viewport | 所有 viewport 的原文和键值，包括宽度、缩放等未知键 | 多份或冲突声明、固定宽度、限制缩放是否值得调整；存在 device-width 不证明手机布局正常 |
| E17-LANG 语言 | html lang 的存在性、原值、dir，以及 hreflang 链接声明 | 与首页实际语言是否合理，空值或冲突是否影响理解；未做完整 BCP47 注册表、跨页互链或语言版本校验 |
| E18 分享信息 | OG/Twitter 元信息原文、顺序、已识别图片与 URL 的解析结果 | 已采用时是否表达清楚、与首页一致、地址是否可解析；未采用按分享需求建议，不强制所有网站增加，不证明分享平台展示或图片可达 |
| U11 图片替代文本 | alt 是否存在、是否为空、原文、role、aria-hidden、aria-label、title 和祖先链接/按钮线索 | 区分装饰、内容、链接与按钮图片，空 alt 可合理，不根据文件名推测图像内容；未看到图片时不声称视觉内容与文字不符 |
| P13-DECLARED 尺寸占位 | HTML width/height、有限 inline style | 值是否明显无效、是否有占位线索；缺少 HTML 尺寸不代表 CSS 没有等效占位，也不证明发生 CLS |
| P11-DECLARED 加载策略 | loading、decoding、fetchpriority、srcset/sizes 和 picture/source | 未知或冲突值、响应式声明有无改进空间；未确定首屏/LCP 元素，不一律要求所有图片懒加载或改格式，不证明图片体积或实际请求优化 |
| U10 控件标签 | 显式 label for、隐式 label、aria-label、aria-labelledby 的存在与文本、按钮文本/部分图片 alt、title、placeholder、required、disabled | 名称是否帮助用户理解用途；placeholder 不等同持久标签，name 属性不等于可访问名称；ARIA 是候选线索，不冒充完整名称算法或屏幕阅读器结果 |

## 标签关联细节

显式 label for 按文档第一个对应 ID 元素判断，不能因 for 无效就退回包裹控件。没有 for 时取第一个可标记后代控件；hidden input 不作为标签目标。对 aria-labelledby 分别记录引用是否找到及有限文本，不运行完整可访问名称递归、可见性或角色算法。

不读取控件 value 属性，因此 input button/submit/reset 的 value 来源名称未检查，记录为 nativeValueNameUninspected，不能直接判为没有名称。按钮内深层 SVG、复杂嵌套图片名称、disabled fieldset、CSS 隐藏、Shadow DOM 和 JS 新增控件未完整处理。

## 限额和未验证部分

- 图片及控件各保存前 400 个，并记录真实数量和截断。
- 分享元信息及语言替代链接各保存前 100 条，并记录截断。
- 每控件 aria-labelledby 最多保存 50 个引用并标记截断；部分说明文本最多 500 字符，图片 inline style 最多 1000 字符，picture/source 最多 20 条。
- 页面中的资源地址只解析，不访问。data/blob 等声明保留原值，不能因为 HTTP 解析结果为空就断言图片损坏。
- 没有样式计算、真实图像、截图、加载时序和点击测试，不提供手机溢出、字号、对比度、遮挡、图片压缩收益或实际交互结论。
- 采集失败时新增项目为未验证；部分数据被截断时不能声称已覆盖全部对象。

## 依据

- [WHATWG 图片与替代文本](https://html.spec.whatwg.org/multipage/images.html)
- [WHATWG label](https://html.spec.whatwg.org/multipage/forms.html#the-label-element)
- [WHATWG lang](https://html.spec.whatwg.org/multipage/dom.html#the-lang-and-xml:lang-attributes)
- [MDN viewport](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport)
- [Open Graph 协议](https://ogp.me/)

这些资料说明标准语义；本程序只整理上述有限静态证据，不宣称完成标准合规或无障碍认证。

# 首页安全配置分析规则

规则版本：`security-headers-1`、`http-upgrade-1`、`cookie-attributes-1`、`form-transport-1`。本批是公开响应与静态声明检查，不是漏洞扫描，也不认证整站安全。

## HTTP 入口与 HTTPS

A07 对用户输入来源的 HTTP 根地址进行一次公开请求并保留正常跳转链。输入本身是 HTTP 时复用首页请求；标准端口 HTTPS 来源增加 HTTP 首页入口探测。非默认 HTTPS 端口无法可靠推定对应 HTTP 端口，保留未验证。沿用公开地址限制、每次跳转校验、超时、响应大小和任务总预算，不携带身份凭据。

只有请求成功完成、从 HTTP 经跳转到 HTTPS 且未出现 HTTPS 到 HTTP 的明文回退时，程序初步标为通过。超时、证书失败或响应异常不推断成功。本项不验证任意路径和查询参数保留，也不模拟缓存 HSTS。普通 HTTP 200 不证明 HTTPS 不存在，只能说明本次入口未观察到升级。

## 响应头与嵌入防护

| 项目 | 程序观察 | 模型判断边界 |
|---|---|---|
| A11-DETAIL HSTS | max-age 是否为单一可解析非负整数、0 停用、includeSubDomains、preload 声明、当前协议 | HTTP 上的声明不生效；preload 声明不等于已入浏览器列表；子域覆盖及期限适用性按部署判断 |
| A12-DETAIL CSP | 强制策略与 report-only 分开；指令、重复项、部分宽泛来源及脚本令牌 | 重复指令、nonce/hash、strict-dynamic 等会影响实际结果；不凭 unsafe-inline 单独断言漏洞，不验证实际资源拦截 |
| A13 嵌入防护 | 强制与报告策略的 frame-ancestors、X-Frame-Options 原值及 DENY/SAMEORIGIN 识别 | 有效且受浏览器支持的强制 frame-ancestors 可优先；report-only 不构成强制防护，default-src 不是 frame-ancestors 的替代；合法嵌入需求不应被误禁 |
| A14-DETAIL MIME/来源策略 | nosniff 值、来源策略列表、最后一个已识别值及未知令牌 | 缺少显式策略不代表没有浏览器默认保护；不认证资源 MIME、隐私需求或统计是否正常 |

程序是有限值观察，不完整模拟 CSP、HSTS、Referrer-Policy 和浏览器版本行为。出现原值异常时引用具体配置和影响条件；合理现状可以直接肯定，避免一律要求补全所有安全头。

0.9.0 起的合并输出中，HSTS 与其值检查同项，CSP 与其策略细分同项，MIME/来源策略只保留各自不同用途的两项。includeSubDomains 和 preload 都不是每个网站的必须项，不能因为二者缺失就自动要求升级；需要考虑子域实际部署及采用意愿。

HTTPS、证书或重定向检查通过仅说明本次连接与入口观察，不认证整个网站安全。原始 HTML 未发现 HTTP 资源仅表示已检查的静态声明中未发现，不覆盖 JavaScript 动态请求或所有资源类型，不能写“页面安全性良好”。不同安全头保留各自用途和具体值分析，不统一照单要求添加；嵌入限制结合嵌入需求，CSP 结合资源来源，不从缺失声明直接推断可利用漏洞。

## Cookie

A15 只记录本次最终响应的 Cookie 名称、Secure、HttpOnly、SameSite、Domain、Path、Partitioned、重复属性。HTTP 采集层在保存元数据前移除 Set-Cookie 原始值，Cookie 值不进入新生成的 JSON 或 HTML。没有 Cookie 不等于没有会话。

程序记录 SameSite=None 或 Partitioned 缺少 Secure、未知 SameSite、__Secure-/__Host- 前缀声明条件等线索。模型结合 HTTPS 和用途分析：登录会话、统计和需要脚本读取的 Cookie 不适合套同一规则；Cookie 名称只能提示可能用途，不能证明用途。缺少 HttpOnly 不自动等于会话漏洞。

未验证浏览器是否接受、是否发送、Cookie jar、JS 创建的 Cookie、重定向中间响应的 Cookie、Domain/Path 完整匹配或有效期。新版本不会清理旧结果文件中已经存在的数据。

## 表单传输

A10 新增 securityForms，原有 forms 数据保留。最多保存 100 个表单，每表单最多列出 200 个关联控件及 200 个提交覆盖声明。显式 form 关联优先于祖先归属；空 action 按当前文档，非空 action 按文档 base 解析；记录 GET/POST/dialog 和提交按钮 formaction/formmethod。

只保存控件名称、类型和显式 disabled 标记，不采集控件 value 属性，不执行脚本、不提交或拨号。公开页面正文继续按原采集规则提取。HTTP 目标、GET 密码字段、跨域地址及异常协议可作为具体风险线索，但 CSP 升级、JS 拦截、控件有效性、fieldset 禁用等没有完整模拟；不声称实际发送了敏感信息。没有静态表单不证明没有动态表单。

## 依据

- [HSTS RFC 6797](https://www.rfc-editor.org/rfc/rfc6797.html)
- [CSP Level 3（草案）](https://www.w3.org/TR/CSP3/)、[MDN frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)
- [Cookie RFC 6265](https://www.rfc-editor.org/rfc/rfc6265.html)、[MDN Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
- [MDN Referrer-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy)

上述资料解释协议和浏览器行为，本产品只实现表内的有限静态观察，并非完整标准合规验证器。

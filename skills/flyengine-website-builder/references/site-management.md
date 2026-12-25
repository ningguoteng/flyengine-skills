# 站点维护

先 `get_site_info`（必要时 `list_nav`）确认当前站点，再改。下表「优先短名」均指 `manage_website` 的 `operation`。

| 需求 | 优先短名／流程 |
|------|----------------|
| 企业资料 | `get_company_info` → `update_company_info(patch)` |
| SEO | `get_seo` → `update_seo` |
| 友链／Banner／图片 | `list_friendly_links` / `list_banners` / `list_pictures`；增删若无短名再 shop API |
| 栏目 | `list_nav`／`get_nav`／`add_nav`／`edit_nav`／`delete_nav`／`sort_nav`／`set_nav_style` |
| 内容 | `list_nav`／`list_content` → **先 listfield 认字段** → `add_content`／`edit_content`／`delete_content`；图集再 `set_content_images` |
| 模板 | `recommend_templates`／`list_templates`／`apply_template`／`get_job` |
| 配色 | `list_colors` → 展示返回的 `html` → `select_color(color_id)`（不换模板） |
| Sitemap／llms | `get_sitemap_*`／`create_sitemap`／`get_llms_file`／`put_llms_file` |
| 表单 | `list_forms`／`get_form` |
| 语言／模型／SKU | `list_languages`／`list_models`／`list_skus` |
| 域名与站点设置 | `get_site_info`／`update_site_settings`／`bind_domain`／`unbind_domain` |

## 换配色

用户说「换个颜色」「改成金色」「有哪些配色」等——是**换配色方案**，不是换模板：

1. `manage_website` → `operation=list_colors`（`input` 可空）。  
2. 将返回 JSON 里的 **`html` 字段原样作为 HTML 发给用户**（色卡网格）；不要只念方案名而不出色块。也可对照 [color-swatch-template.html](color-swatch-template.html) 自行按 `items[]` 拼同一结构，但优先直接用 `html`。  
3. 用户点选或回复方案编号后：`operation=select_color`，`input: { "color_id": "<编号>" }`。  
4. 成功后简短告知已更换配色；禁止用 `apply_template` 代替换色。

`list_colors` 还会带 `current_color_id`、`items`（含 `color_id`／`name`／`color`／`swatches`）；禁止臆造色值。

## 域名与 DNS

两类地址不要混：

| 类型 | 来源 | 对用户怎么说 |
|------|------|----------------|
| 控制／预览域名 | `get_site_info` 的 `ctrl_domain`（及同类字段） | 按工具返回告知，用于平台侧预览；不是客户 DNS 解析目标。只给主机名时写成 `http://` 加原主机名，**禁止补 `https://`** |
| 正式自定义域名 | 用户提供 → `bind_domain`（只传 `domain`） | 绑定前后都要说清 DNS |

**客户域名解析（固定）：**

- 记录类型：**CNAME**（不要说成 A 记录，除非用户问的是 IP——本平台接入不是指 IP）
- 记录值：`lan.dns.saas.ctrl.net.cn`
- 主机记录：按用户要绑的主机名（如 `www` 或 `@`／根域，以域名商面板为准）

话术示例：「请把要绑定的域名做 CNAME，指向 `lan.dns.saas.ctrl.net.cn`；解析生效后告诉我域名，我再帮你执行绑定。」  
禁止：把 `ctrl_domain` 说成「请解析到这里」；禁止声称 MCP 会返回另一套未知解析目标却又编造地址。

## 写入原则

- 只提交用户明确要求改的字段。  
- 删栏目、解绑域名、覆盖模板等：先说清对象与影响，再调需确认的接口。  
- 成功后根据返回说明结果；关键变更可再读一次核对。  
- 一轮「做官网／大改内容」收尾时：再 `get_site_info`，把预览地址（`ctrl_domain` 等）单独告诉用户，勿只汇报改了什么。只给主机名时用 `http://`，禁止补 `https://`。  
- 宿主未提供的能力：整理文案／结构给用户，并说明当前会话做不了该项。

## 新建／改产品（及任意内容）字段怎么认

`add_content` **不是**固定「产品 API」。参数只有：

- `model_id`、`nav_id`（来自 `list_nav`）
- `fields`：动态键值；**至少** `title`
- 可选 `link_id`／`style_id`／`language`

**强制流程：**

1. `list_nav` 找到产品中心（或目标栏目）的 `nav_id`／`model_id`。  
2. `call_shop_api`：`pmd.shop.content.listfield`，`params: { model_id }` —— 以返回的 `title_en`／`type` 为准（常见有 `title`、`content`、`img_urls`、`thumb` 等，**以实查为准**）。  
3. 也可 `list_content` 后看一条已有 detail，照抄已有键，不要发明新键。  
4. `add_content` 先写文案类字段（至少 `title`）；拿到返回的 `table_id`。  
5. 图集／配图：`set_content_images`（`field_key` 用 listfield 里的图集键，如 `img_urls` 或 `thumb`），`images` 传外链或站点 path。  
6. 禁止：臆造 `product_name`／`cover` 等未出现在 listfield 的键；禁止在 `fields` 里直接塞一整段 CDN 图集数组当「产品图」。

## 图片字段怎么写

| 类型 | 正确写法 | 错误写法 |
|------|----------|----------|
| 单图（logo、栏目标图、关于我们大图等） | 字符串 URL，或 `upload_site_image` 后的 path／thumb；对话附图可把 `sha256:` 传给 `upload_site_image` 的 `image_url` | — |
| 图集／多图／配图位（产品图、案例图、`thumb`、核心优势格图等） | **优先** `set_content_images`：`field_key` 用 listfield 的 `title_en` + `images[]`（外链／对话 `sha256:` 均可，宿主会上传到站点 `/Uploads`） | `edit_content`／`add_content` 直接塞 CDN URL；嵌套键 `img_urls[0]…`；把外链当普通字符串写 `thumb` |
| 需要拆步时 | `upload_site_image` → `add_content_desc` → `edit_content` 写 desc id 逗号串 | 跳过 adddesc |
| 用户刚在对话里上传的图 | `image_url`／`images[]` 填模型看到的 `sha256:…`；**禁止**把整图 base64 写入工具参数 | 把 `sha256:` 误当成公网 URL，或要求用户再贴外链 |

推荐（产品／案例图集）：

```json
{
  "operation": "set_content_images",
  "input": {
    "model_id": "3",
    "table_id": "88",
    "field_key": "img_urls",
    "images": [
      "https://cdn.example/a.jpg",
      "https://cdn.example/b.jpg"
    ]
  }
}
```

底层契约：CMS type 4／5 主表存的是 **desc id**，不是外链；`set_content_images` 会自动上传并 `adddesc`。写完后 `list_content`／前台刷新核对。

## 禁止

- 把上游 MCP 方法名当成已挂载的独立工具直接「调用」。  
- 无明确目标时反复 `list_shop_apis`。  
- 要求用户提供 `account_key`、平台 token、http_id 等应由平台注入的字段。  
- 因图集写失败就断言「平台写不进、只能后台手传」——先按上表改传参；仍失败再如实报错。

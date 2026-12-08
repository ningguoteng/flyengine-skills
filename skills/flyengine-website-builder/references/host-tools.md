# 宿主工具说明

模型侧建站能力**不是**上百个独立工具，而是：

1. `select_website_industry`
2. `manage_website`（一个工具 + 多个 `operation`）

AI建站 MCP 上游还有更多 method；宿主未做成短名的，才用元工具去调。

## `select_website_industry`

- 用途：选行业，返回可用的二级 `industry_id`（数字字符串）。
- 开站前**必须**先拿到 `industry_id`。
- 不要向用户要域名、密钥、手机号。

## `manage_website`

参数：

```json
{
  "operation": "<短名>",
  "input": { }
}
```

### 已开放的短名 operation

只读／查询：

- `get_site_info` — 当前站点概况  
- `list_nav` / `get_nav` — 栏目  
- `list_content` — 内容列表  
- `get_company_info` — 企业资料  
- `get_seo` — SEO  
- `recommend_templates` — 开站后**首选**：按一级行业（二级升一级）推 **≥6** 套；颜色仅用户已提偏好时再传。推完弱提示可按色重推，**不要**先问颜色  
- `list_templates` — 推荐一批都不满意时：省略行业看全池；也可带 `industry_id` 看本一级  
- `list_colors` — 当前站点可用配色；返回含 `html` 色卡，须原样展示；选定后用 `select_color`  
- `list_friendly_links` / `list_banners` / `list_pictures`  
- `get_sitemap_status` / `get_sitemap_file` / `get_llms_file`  
- `list_forms` / `get_form`  
- `list_languages` / `list_models` / `list_skus`  
- `get_job` — 轮询异步任务（套模板等）

写入（优先用短名，勿先扫 shop API）：

- `update_company_info` — `patch`（单图如 `logo` 传 URL 字符串）  
- `update_seo` — `seo_title`／`seo_key_word`／`seo_content`  
- `resolve_write_target` → `edit_content`／`add_content`／`delete_content`  
  - `add_content`：`model_id`＋`nav_id`＋`fields`（至少 `title`）。**字段名以 listfield／已有 detail 为准，禁止臆造。**  
  - 新建含图：先 `add_content` 拿 `table_id`，再 `set_content_images`。  
- `set_content_images` — 写产品／案例／`thumb`／核心优势等图集（`field_key` + `images[]`）；外链或对话 `sha256:` 均可，宿主会上传到站点  
- `upload_site_image` — 上传到站点素材库；`image_url` 可为公网 URL 或对话 `sha256:`  
- `add_content_desc` — 仅建 desc（`url` 必须是站点 path）  
  - 细则见 [站点维护 · 图片字段](site-management.md#图片字段怎么写)。  
- `add_nav`／`edit_nav`／`delete_nav`／`sort_nav`／`set_nav_style`  
- `apply_template` — `template_id`；确认后异步，用 `get_job` 跟踪  
- `select_color` — `color_id`（来自 `list_colors`）；只换配色不换模板  
- `update_site_settings`／`bind_domain`（只传 `domain`）／`unbind_domain`  
- `create_sitemap`／`put_llms_file`  

开站、套模板、删除栏目／内容、改栏目样式、解绑域名会由工具弹确认。

元工具：

- `list_shop_apis` — `input`: `{ "keyword"?: string, "limit"?: number }`，按关键字搜店铺接口名  
- `call_shop_api` — `input`: `{ "method": string, "params"?: object, "confirm"?: true }`；危险操作必须用户确认后 `confirm=true`  

开站：

- `create_site` — `input` **只传** `{ "industry_id": "<数字>" }`；工具会弹「确认开站」。禁止传入 `http_id`、`token`、`mobile`、`account_key`、`ctrl_domain`、`expire_time`、`source`。

### 调用示例

查站点：

```json
{ "operation": "get_site_info", "input": {} }
```

开站（已有 industry_id）：

```json
{ "operation": "create_site", "input": { "industry_id": "268" } }
```

推荐模板：

```json
{ "operation": "recommend_templates", "input": {} }
```

### 与上游名字的关系

技能旧文或外部文档里可能出现 `apply_template`、`get_job`、`edit_content` 等**上游 MCP 名**。  
当前宿主若**没有**同名短名，应：

1. 先看上表是否已有等价短名；  
2. 没有则 `list_shop_apis` 用中文／英文关键词确认 method；  
3. 再 `call_shop_api`；需要确认的写操作带上用户确认后的 `confirm=true`。

不要把上游名字当成已注册的独立工具去「直接调用」。

## 何时禁止乱调 `list_shop_apis`

- 用户只是问「能不能建站／怎么开站」——走选型与 `create_site` 剧本即可  
- 短名已能完成的查询／开站——不要探接口  
- 连续空搜、换关键词扫目录——停下来向用户说明缺能力或缺权限  

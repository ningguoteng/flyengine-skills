# Flyengine Skills

乘风跨客户端技能的唯一源码仓库。技能在本仓库开发、测试和发布，不在 NewAi 中维护另一份源码。平台授权、业务接口、权益与计费仍由 NewAi 的 server 提供。

## 当前技能

- [AI建站](skills/flyengine-website-builder/SKILL.md)：版本 0.3.3。指导开站、模板、换配色与站点维护；收工须告知预览地址；预览域名缺协议时只补 `http://`，禁止自行补 `https://`；对话附图可用 `sha256:` 上传到站点；对齐宿主 `select_website_industry`／`manage_website`；禁止用生图冒充模板预览。发布 ZIP 后需在运营后台更新技能包，用户端更新／重装后生效。
- [AI 网站测评](skills/flyengine-website-audit/SKILL.md)：第一版首页测评，版本 0.14.0。采集真实数据，由宿主模型分析后生成固定 HTML 报告；新增 analysis-brief、init-analysis 和 validate，减少大结果重复读取与校验返工。当前版本为本地执行版，浏览器授权和服务端受保护测评入口尚未接入。

## 目录和发布

`skills/<技能名>/` 包含技能说明、源码、测试、随包脚本及资源。发布给用户需保留 `SKILL.md`、`scripts/`（含第三方许可证）、`references/`、`assets/`；不必分发源码、测试和开发依赖。

技能由用户主动安装，不随客户端默认预装。安装目录以目标客户端约定为准；乘风用户级目录可使用 `~/.flyengine-ai/skills/<技能名>/`。这里是源码仓库，克隆仓库本身不代表客户端已安装技能。

## 开发验证

需要 Node.js 22+。下面的 npm 安装仅针对技能开发依赖，用户运行随包脚本无需 npm install。

```powershell
cd skills/flyengine-website-audit
npm install
npm run build
npm run check
npm test
```

已有开发依赖时可避免重复安装。在仓库根目录执行：

```powershell
$env:FLYENGINE_SKILL_DEPENDENCY_ROOT = '已有 node_modules 目录的绝对路径'
node skills/flyengine-website-audit/build.mjs $env:FLYENGINE_SKILL_DEPENDENCY_ROOT
node --check skills/flyengine-website-audit/scripts/audit.mjs
node --test skills/flyengine-website-audit/tests/audit.test.mjs
```

发布前重新构建、运行测试、核对技能版本与许可证，再提交。仓库不得包含凭证、业务密钥或真实用户测评结果。

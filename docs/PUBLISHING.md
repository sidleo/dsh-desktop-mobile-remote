# 发布与插件源收录指南

本文档是维护者清单，记录截至 **2026-12-30** 已核实的发布步骤和第三方插件源。第三方源的规则和规模会变化，投递前请重新查看对应仓库的 README / CONTRIBUTING / 模板；本文件不随 npm 包发布。

- npm 包名：`dsh-desktop-mobile-remote`
- GitHub 仓库：`sidleo/dsh-desktop-mobile-remote`
- 当前版本：`0.2.2`
- 许可证：MIT

## 0. 发布前检查

```sh
node scripts/build-client.mjs
node scripts/check-package.mjs
node --test --test-timeout=15000 test/*.test.mjs
npm pack --dry-run
git status --ignored
```

确认 npm 文件清单只包含运行代码、词条、许可与用户文档，不包含 `.llm-wiki/`、测试、开发脚本、部署记录、证书、内部审核截图或任何真实域名/路径/token。本地私有部署记录不要放进仓库。

## 1. 创建公开 GitHub 仓库

建议只为本仓库设置 GitHub noreply 邮箱，避免把私人邮箱写进公开历史：

```sh
git init -b main
git config user.name "sidleo"
git config user.email "sidleo@users.noreply.github.com"
git add .
git commit -m "feat: initial public release v0.1.4"
gh repo create sidleo/dsh-desktop-mobile-remote --public --source=. --remote=origin --push \
  --description "DeepSeek Harness Desktop plugin: official remote-connection panel in the desktop window plus a fixed HTTPS mobile entry with QR/pairing login. Requires your own TLS certificate and raw-TCP tunnel."
```

设置仓库描述和 topics（`dsh-plugin` 是多个插件源与自动抓取流程的硬条件；不要漏）：

```sh
gh repo edit \
  --add-topic dsh-plugin \
  --add-topic deepseek-harness \
  --add-topic deepseek-harness-plugin \
  --add-topic dsh \
  --add-topic remote-access \
  --add-topic mobile \
  --add-topic https \
  --add-topic pairing \
  --add-topic desktop
```

检查清单：

- [ ] 仓库公开，README 含安装命令、前提条件、截图和 DSH Plugin 收录授权声明。
- [ ] GitHub 描述包含 `DeepSeek Harness`、`DSH Desktop`、`official remote-connection`、`HTTPS`、`QR / pairing` 等真实搜索词。
- [ ] 仓库满 1 天后再向 Awesome DSH Plugin 提 PR（这是其贡献规则要求）。
- [ ] CI 能跑通：`.github/workflows/ci.yml`。

> DSH 官方没有官方插件目录或“上架官方市场”的入口。官方文档明确说明 DSH 不自带索引源，用户自行添加第三方 format-1 索引 URL；官方对作者唯一定位建议是给仓库加 `dsh-plugin` topic。因此不要对外声明“已上架官方市场”。

## 2. 发布 npm

发布前确认 npm CLI 已登录（`npm whoami`）；不要在仓库或命令历史中保存凭据。

```sh
npm pack --dry-run
npm publish --access public
```

- 首次发布前在 npm 确认包名未被占用；npm 的 404 只表示未注册，不构成预留。
- 新包名首次发布后 registry 可能需要 1–3 分钟才可见，可能先看到 `0.0.0-stage` 占位。
- 复核：

```sh
npm view dsh-desktop-mobile-remote version dist-tags.latest time --prefer-online
```

- npm 包名、`cordis.patch.yml` 的 `name`、`client.js` 内模块 id 必须一致（已由 `scripts/check-package.mjs` 校验）。

## 3. GitHub tag 与 Release

标签必须与 `package.json` 的版本严格一致，使用 annotated tag：

```sh
git tag -a v0.2.2 -m "v0.2.2 · official remote connection on DSH Desktop"
git push origin v0.2.2
gh release create v0.2.2 --title "v0.2.2 · Official remote connection on DSH Desktop" --notes-file /tmp/dmr-release-notes.md
```

Release notes 建议包含：一句话功能、安装命令、必须自备 TLS 与原始 TCP 隧道、已验证的 DSH 版本、未验证平台、MIT 许可、非 DeepSeek 官方声明。不要写真实域名、证书路径或 token。

发布后前 24 小时，pnpm 的 `minimumReleaseAge` 可能跳过刚发布的版本；早期用户如安装不到，请带版本安装：

```sh
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" \
  plugin --profile desktop add dsh-desktop-mobile-remote@0.2.2
```

## 4. 第三方插件源与收录方式

| 渠道 | 入口 | 方式 | 投递时机 |
|---|---|---|---|
| **Awesome DSH Plugin**（最高价值） | https://github.com/awesome-dsh-plugin/awesome-dsh-plugin · 规则见 `contributing.md` | 向 `data/plugins/` 提 PR，新增 `sidleo__dsh-desktop-mobile-remote.yml`；合入后 dshmarket 与 realguan 会自动跟随 | npm 发布 + 仓库满 1 天（T+24h） |
| **DSH Plugin Hub** | https://dsh-plugin.org/zh/submit · 仓库 https://github.com/dshplugin/dsh-plugin-hub | 自动扫描 + 表单/issue 审核；README 必须含授权声明与安装命令；DSH 内插件中心只展示已发 npm 的插件 | 仓库与 npm 公开后（T0） |
| **Open Plugin Market** | https://github.com/polang233/dsh-plugin-index/issues/new?template=plugin-add.yml | 开 issue 表单；必填插件地址（npm 名或仓库 URL）与简短说明；建议附截图、Logo、已验证版本 | npm 公开后（T0） |
| **dsh-community-plugins** | https://github.com/zhu1090093659/dsh-community-plugins | 向 `community.json` 按 `id` 升序插入对象并提 PR；需跑 `pnpm community:check` 与 `node --test scripts/community-index.test.mjs`；同步进入 Workshop 商店与 dsh-market.com | npm 公开后（T0） |
| **DSH Go 插件市场**（次要受众） | https://github.com/ccch1mneyyy/dsh-go-market | npm 发布后向 `plugins/` 提一个 JSON（`plugins/dsh-desktop-mobile-remote.json`）；CI 校验 npm tarball 与许可后自动合并 | npm 公开后（T0） |
| **dshmarket / DSH 插件市场（realguan）** | https://github.com/dsh-market/dsh-market · https://github.com/realguan/dsh-plugin-market | **不要单独提**：dshmarket 的目录来自 Awesome，realguan 每日从 Awesome 转换 | Awesome 合并后自动 |
| **DSH Market Pro** | https://github.com/bruc3van/awesome-dsh-plugin-pro | 自动抓取带 `dsh-plugin` topic 的公开仓库并人工审核；作者自荐位需仓库 >10★ | 先加 topic；>10★ 后自荐 |
| **LivXue 插件商店** | https://github.com/LivXue/dsh-plugin-shop | 自动抓取 npm keyword `dsh-plugin` / `deepseek-harness` 与 GitHub topic | 无需申请；保持 keywords/topic |
| **bradeGithub Marketplace** | https://github.com/bradeGithub/DSH-Plugins-Marketplace | 每 2 小时扫描 GitHub topic `dsh-plugin` | 无需申请 |
| **2BingLing / dsh.market** | https://github.com/2BingLing/dsh-market | 每日扫描 topic 与 Awesome；也可开 `[提交插件]` issue | 无需申请 |
| **1024 Store / imsai-sh** | https://github.com/imsai-sh/awesome-deepseek-harness-plugins | GitHub topic 自动收集；可提 PR 增加 `catalog/plugins/sidleo--dsh-desktop-mobile-remote.json` | 可选，T0 |

再次提醒：

- Awesome DSH Plugin 的 PR 只新增一个 YAML，不要改 README；不要向 dshmarket 提交条目。
- DSH Plugin Hub 要求 README 包含：`本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。`（README 已加入），并且仓库公开、有 `dsh-plugin` topic、根 `package.json`、导出 `apply(ctx)`。
- 第三方市场里的“官方”若指某个第三方项目自身（例如 DSH Go），不是 DeepSeek 官方；文案里要区分。

## 5. 推荐投递顺序

- **T0（npm 可见、GitHub Release 已创建）**：DSH Plugin Hub → Open Plugin Market → dsh-community-plugins → DSH Go 插件市场 →（可选）1024 Store。同时被动等待 LivXue、bradeGithub、2BingLing、DSH Market Pro 自动抓取。
- **T+24h（GitHub 仓库创建满 1 天）**：Awesome DSH Plugin PR。
- **>10★ 后**：DSH Market Pro 的 `SHOWCASE.md` 作者自荐（规则以该仓库 CONTRIBUTING 为准）。
- **2 个月且 ≥10 个版本后**：才考虑 DSH Market Pro 首页精选；初期不要依赖。

## 6. 可复制文案

### Awesome DSH Plugin PR

新增文件：`data/plugins/sidleo__dsh-desktop-mobile-remote.yml`

```yaml
url: https://github.com/sidleo/dsh-desktop-mobile-remote
name: sidleo/dsh-desktop-mobile-remote
category: remote
description:
  en: 'Brings DSH''s official remote-connection panel to the DSH Desktop window with QR and pairing login, device management, a fixed loopback HTTPS entry for mobile access (bring your own domain, TLS certificate, and raw-TCP tunnel), and an optional LAN HTTP entry or certificate-free LAN-only mode.'
  zh: '把 DSH 官方远程连接面板带到 DSH Desktop 窗口，提供扫码与配对登录、设备管理、固定回环 HTTPS 手机入口（需自备域名、TLS 证书和原始 TCP 隧道），以及可选的局域网 HTTP 入口或无需证书的仅局域网模式。'
```

### DSH Go 插件市场 PR

新增文件：`plugins/dsh-desktop-mobile-remote.json`

```json
{
  "name": "dsh-desktop-mobile-remote",
  "version": "0.2.2",
  "title": { "zh": "桌面手机连接", "en": "DSH Desktop Mobile Remote" },
  "summary": {
    "zh": "为 DSH Desktop 补齐官方远程连接设置页（扫码登录、配对审批、设备管理）和固定 HTTPS 手机入口，并提供远程连接与部署参数的校验表单；复用官方鉴权，不另起 dsh web。公网固定入口需自备 TLS 证书和原始 TCP 隧道，另可选明文局域网 HTTP 入口或仅局域网模式（无需证书）。",
    "en": "Brings DSH's official remote-connection panel to DSH Desktop (QR login, pairing approval, device management), a fixed HTTPS mobile entry, and validated forms for remote-connection and deployment settings. Reuses official auth and starts no second dsh web; the fixed public entry requires your own TLS certificate and raw-TCP tunnel, with an optional plaintext LAN HTTP entry or certificate-free LAN-only mode."
  },
  "category": "communication",
  "tags": ["remote", "desktop"],
  "keywords": ["remote access", "mobile", "https", "pairing", "手机远程", "固定地址"],
  "homepage": "https://github.com/sidleo/dsh-desktop-mobile-remote"
}
```

### dsh-community-plugins PR

按 `id` 升序插入 `community.json`（无需把对象放末尾）：

```json
{
  "id": "dsh-desktop-mobile-remote",
  "name": "桌面手机连接",
  "nameEn": "DSH Desktop Mobile Remote",
  "author": "sidleo",
  "description": "为 DSH Desktop 补齐官方远程连接设置页（扫码登录、配对审批、设备管理）和固定 HTTPS 手机入口，并提供远程连接与部署参数的可视化表单；复用官方鉴权，公网固定入口需自备 TLS 证书与原始 TCP 隧道，另可选明文局域网 HTTP 入口或仅局域网模式（无需证书，仅适合可信局域网）。",
  "descriptionEn": "Brings DSH's official remote-connection panel to DSH Desktop (QR login, pairing approval, device management), a fixed HTTPS mobile entry, and validated forms for remote-connection and deployment settings. Reuses official auth; the fixed public entry requires your own TLS certificate and raw-TCP tunnel, with an optional plaintext LAN HTTP entry or certificate-free LAN-only mode for trusted networks.",
  "repo": "https://github.com/sidleo/dsh-desktop-mobile-remote",
  "npm": "dsh-desktop-mobile-remote",
  "version": "0.2.2",
  "category": "integration",
  "subcategory": "remote"
}
```

### Open Plugin Market issue 表单

- 插件地址：`dsh-desktop-mobile-remote` 或 `https://github.com/sidleo/dsh-desktop-mobile-remote`
- 简短说明：

```text
为 DSH Desktop 补齐官方远程连接设置页（二维码登录、一次性登录链接、配对审批、设备管理）和固定 HTTPS 手机入口，并提供官方远程连接与部署参数的校验表单；复用官方 remoteConnection/deviceHub，不新增独立密码，也不另起 dsh web。公网固定入口需自备覆盖域名的 TLS 证书和透传 TLS 的原始 TCP 隧道；另可选明文局域网 HTTP 入口或仅局域网模式（无需证书，仅适合可信局域网）。DSH Desktop >=0.4.0-alpha.1，当前在 0.4.0-rc.1 验证，MIT 许可。截图与使用前提见 README。
```

### DSH Plugin Hub 提交说明

```text
[插件提交] sidleo/dsh-desktop-mobile-remote — 在 DSH Desktop 内使用官方远程连接，并提供固定 HTTPS 手机入口

仓库：https://github.com/sidleo/dsh-desktop-mobile-remote
安装命令：dsh plugin --profile desktop add dsh-desktop-mobile-remote
分类：工具与能力 / 网络与 API
许可证：MIT
兼容：DSH Desktop >=0.4.0-alpha.1（当前验证 0.4.0-rc.1，macOS 与 Windows）；Linux 与真实手机登录未验证
前提：自备 TLS 证书与原始 TCP 隧道；不支持路径前缀和通配主机；可选局域网 HTTP 入口或仅局域网模式（无需证书）

它解决什么：DSH Desktop 窗口默认不显示官方远程连接面板，官方 dsh web 又是另一个 Host。本插件把官方登录、二维码、配对、设备管理带回桌面窗口，并用固定 HTTPS 入口访问正在运行的桌面宿主，也可选局域网 HTTP 入口或仅局域网模式。固定入口默认只监听 127.0.0.1，登录与鉴权仍由官方远程连接完成；手机登录后拥有桌面完整权限。
```

## 7. 发布后验证与维护

- `npm view` 确认版本和 `latest` tag，等待 registry 传播后再提交表单。
- 在一个临时 `DSH_HOME` 中验证从 registry 按包名安装、启动、打开设置页并保存部署参数；不要把真实 profile 当测试环境。
- 打 release tag 后再次确认 README 中截图、`LICENSE`、`docs/PUBLISHING.md` 链接可访问。
- 每次发布 patch 后：更新 DSH Go 插件市场与 dsh-community-plugins 的版本字段；其余跟随 npm 或自动索引更新。不要靠刷版本号冲曝光。
- 不使用付费推广、刷星或无关仓库推广。无预算曝光的关键是：仓库可被 `dsh-plugin` topic 搜到、npm keywords 覆盖真实搜索词、README 双语可读、安装步骤可照做、来源与限制说明诚实。

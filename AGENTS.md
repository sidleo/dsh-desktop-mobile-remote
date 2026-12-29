# 项目协作规范

本文件适用于仓库根目录及全部子目录。项目介绍、安装和使用见 [README.zh-CN.md](README.zh-CN.md) 与 [README.md](README.md)；插件详情页见 [docs/DETAIL.zh.md](docs/DETAIL.zh.md) 和 [docs/DETAIL.md](docs/DETAIL.md)；部署步骤见 [deploy/README.zh-CN.md](deploy/README.zh-CN.md)。

## 修改边界

- Host 入口 [`index.js`](index.js) 与 [`lib/`](lib) 负责固定 HTTPS 入口、可选的局域网 HTTP 入口、状态 RPC，以及通过官方 `configEditor` 读写配置。登录、Token、二维码、配对、设备管理与会话必须复用 DSH 官方 `remoteConnection` / `deviceHub`，不要新增独立密码、会话 cookie 或第二个 `dsh web`。
- 固定入口与局域网 HTTP 入口必须归插件的 `apply` 生命周期管理，不能挂进 `remoteConnection` 的注入作用域，否则保存远程连接配置会断开入口。
- 局域网 HTTP 入口不需要证书，只绑定探测到的具体私有 IPv4 地址（不监听通配地址）；它复用官方鉴权，手机端通过配对申请登录，HTTP 边缘移除 `Secure` 属性。开启 `lanAccess` 且 `publicUrl`、`certFile`、`keyFile` 均为空时是仅局域网模式：不启动 HTTPS 入口，`listenPort` 缺省为 `3091`，保存时移除 `web-runtime.publicUrl` 覆盖。
- 客户端源码是 [`client/app.js`](client/app.js)；[`client.js`](client.js) 是生成文件，修改客户端或词条后运行 `node scripts/build-client.mjs`，不要手改生成产物。
- 八种语言的 [`client/config-locales.json`](client/config-locales.json)、[`client/extra-locales.json`](client/extra-locales.json) 与官方词条必须保持键和占位符一致；新增 Host issue code 时补齐全部八种语言。
- `package.json` 的 `name`、[`cordis.patch.yml`](cordis.patch.yml) 的 `name`、`client.js` 内的模块 id 必须一致。`engines.dsh` 保持开放下界，不要加人为版本上限。
- 英文与中文文档需同步更新：[`README.md`](README.md) / [`README.zh-CN.md`](README.zh-CN.md)、[`docs/DETAIL.md`](docs/DETAIL.md) / [`docs/DETAIL.zh.md`](docs/DETAIL.zh.md)、[`deploy/README.md`](deploy/README.md) / [`deploy/README.zh-CN.md`](deploy/README.zh-CN.md)。只写已验证的事实；这是社区插件，不要暗示 DeepSeek 官方背书。

## 不可公开的内容

- 禁止提交 `deploy/current.md`、`deploy/phone-trust/`、`docs/ui-review-*/`、`.llm-wiki/`、个人域名或主机名、真实证书与私钥、带登录 token 的截图或日志。公开示例只使用 `phone.example.com`、`/etc/dsh/...` 等占位值。
- 修改发布内容前检查 `package.json` 的 `files` 白名单与 `npm pack --dry-run`。测试、开发脚本、本地部署记录、证书和内部截图不得进入 npm 包。

## 开发与验证

在仓库根目录执行（需要 Node.js >= 24.22.3）：

```sh
node scripts/build-client.mjs                 # 修改客户端或词条后重建
node scripts/check-package.mjs                # 包结构、命名与发布边界检查
node --test --test-timeout=15000 test/*.test.mjs
node scripts/verify-official.mjs              # 可选；需已安装 DSH Desktop
```

- `verify-official.mjs` 默认使用 macOS 应用内 CLI，其他环境通过 `DSH_DESKTOP_CLI` 指定 DSH Desktop CLI。它只创建临时 `DSH_HOME`，不得改为读写真实 profile。
- 新增行为应在 `test/` 补充测试（Node 内置 test runner，无覆盖率门槛）。仅当同步 DSH 官方词条时才修改 `client/official-locales.json`，并保留 MIT 许可文件。

## 风格与测试

沿用现有代码风格：ESM、2 空格缩进、单引号、无分号，样式类使用 `dmr-*` 前缀。用户可见文案进入词条表；错误信息遵循现有 issue code 与本地化结构。测试不得依赖真实设备、真实域名或真实凭据，TLS 夹具在临时目录生成并在结束时清理。

## 提交与发布

仓库尚无既定的提交前缀规范；提交信息应说明行为变化，PR 描述写清改动目的与验证结果，界面截图必须来自隔离环境并使用合成数据。

发布前依次执行：更新版本号 → 重建并运行测试/包检查 → 用 `npm pack --dry-run` 核对文件清单和敏感信息 → 创建与 `package.json` 一致的 annotated tag `v<version>` → 发布 npm 与 GitHub Release。未经维护者确认，不要 push、publish 或向插件源提交收录申请。

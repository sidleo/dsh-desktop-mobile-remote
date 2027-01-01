# DSH Desktop Mobile Remote

**把 DSH 官方远程连接带回正在运行的 DeepSeek Harness Desktop 宿主：手机扫码或批准配对，通过一个固定的 HTTPS 地址访问桌面。**

[English](README.md) | 简体中文 · [快速开始](#快速开始) · [工作原理](#工作原理) · [故障排查](#故障排查) · [安全与隐私](#安全与隐私)

[![npm version](https://img.shields.io/npm/v/dsh-desktop-mobile-remote)](https://www.npmjs.com/package/dsh-desktop-mobile-remote)
[![CI](https://github.com/sidleo/dsh-desktop-mobile-remote/actions/workflows/ci.yml/badge.svg)](https://github.com/sidleo/dsh-desktop-mobile-remote/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![DSH 桌面端的远程连接面板：固定 HTTPS 入口五项检查全部就绪](https://raw.githubusercontent.com/sidleo/dsh-desktop-mobile-remote/main/docs/assets/remote-connection-settings.zh-CN.png)

> **社区插件。** 与 DeepSeek 无隶属关系，也不代表 DeepSeek 官方或获得其背书。登录、权限、设备管理与会话仍由 DSH 官方远程连接和你正在运行的桌面宿主负责。

## 为什么需要这个插件

DeepSeek Harness Desktop 已经挂载了 DSH 官方的远程连接后端，但官方「设置 → 远程连接」面板只提供给 Web 客户端，桌面窗口里看不到；同时桌面宿主的内部 Web 端口每次启动都会变化。本插件把这两块补齐，但不替换官方鉴权：

- **桌面端使用官方登录** — 在 **设置 → 远程连接** 中完成二维码登录、一次性登录链接、配对审批和设备管理。
- **固定地址不随端口变化** — 固定的本机回环 HTTPS 入口跟随官方 Web 服务当前的内部端口，并给浏览器 cookie 补上 `Secure`。
- **只走官方鉴权** — 没有插件密码，不另起第二个 `dsh web`，不签发自定义会话 cookie。手机访问的是同一个正在运行的桌面宿主，会话、工作区和权限完全一致。
- **可选局域网 HTTP 入口** — 在「部署与固定入口」勾选「允许局域网 HTTP 访问」后，插件自动在本机的私有局域网 IPv4 地址上监听明文 HTTP，无需证书、无需手机安装 CA；同一局域网内的手机打开显示的地址，用「配对申请 → 桌面批准」登录。可以同时保留公网 HTTPS，也可以清空公网地址、受信任的 Host 与证书/私钥后只启用局域网。
- **可视化配置** — 在桌面窗口编辑官方远程连接的 13 个字段，以及公开地址、受信任 Host、端口和证书路径等部署参数；客户端和 Host 都会校验。

插件不创建隧道，也不申请证书。局域网 HTTP 只适合可信网络：配对码和登录会话会在局域网内明文传输。手机一旦完成登录，就拥有桌面宿主的完整权限。

## 工作原理

```text
手机浏览器
   │ HTTPS
   ▼
DNS + 原始 TCP 隧道 / 端口转发      ← 由你提供，TLS 原样透传
   │ TCP
   ▼
dsh-desktop-mobile-remote
   127.0.0.1:<port> 上的固定 HTTPS 入口 ← 在此终止 TLS，并给 cookie 补 Secure
   │ HTTP + WebSocket（保留 Host 与 Origin）
   ▼
官方 DSH Desktop Web 服务          ← 每次启动变化的内部端口
   └─ 官方 Token / 二维码 / 配对 / 设备管理
```

固定入口跟随插件整个生命周期，因此保存远程连接参数、重载官方插件时，手机入口不会在保存过程中被关闭。

## 和其他方案的区别

| | **本插件** | 官方 `dsh web` | [dsh-pocket](https://github.com/shaobeichen/dsh-pocket)（第三方） |
|---|---|---|---|
| 访问的宿主 | 正在运行的 Desktop 宿主 | 另起的 Web 宿主 | Desktop 宿主 |
| 登录方式 | 官方远程连接（Token、二维码、配对） | 官方远程连接 | 自己的访问流程 |
| 桌面窗口中的远程连接面板 | 有 | 没有，需要打开 Web 界面 | 自己的手机界面 |
| 固定 HTTPS 入口 | 固定的本机 HTTPS 入口；自备域名、TLS 证书和原始 TCP 隧道 | 自行配置并暴露 `dsh web` | 内置局域网/公网隧道方案 |
| 长期固定访问 | 已有或愿意维护固定域名、TLS 证书和稳定原始 TCP 隧道时，很适合长期访问同一台运行中的 Desktop 宿主 | 需要自行维护另起 Web 宿主的稳定暴露方式 | 以便捷为先；长期表现请结合其文档和部署环境确认 |
| 适合 | 长期固定访问同一个运行中的 Desktop 宿主，并使用官方登录与设备管理 | 以浏览器为主的官方远程流程 | 想少配置、使用内置隧道 |

如果你要**长期、固定地址访问**某一台正在运行的 Desktop 宿主，并且已有或愿意维护固定域名、TLS 证书和稳定的原始 TCP 隧道，本插件更合适。这些条件满足时，Desktop 重启和内部端口变化不会改变固定地址；在已有验证（DSH `0.4.0-rc.1`）中，已保存的浏览器会话在宿主重启并换内部端口后仍有效。登录、设备管理和撤销都留在 DSH 官方远程连接体系内。

但这不等于装完不用管：长期可用性取决于 DNS、证书续期、隧道可用性以及 Desktop 宿主持续运行。续期 TLS 后需要重启 DSH Desktop 或重载入口；DSH 升级若不兼容，可能需要更新插件。插件不提供高可用或自动故障切换。

如果你希望一个包自带隧道方案、配置尽量少，[dsh-pocket](https://github.com/shaobeichen/dsh-pocket) 可能更省事——它当前的能力和长期表现请以其文档为准。如果你想要以浏览器为主、连接另起的 Web 宿主，官方 `dsh web` 更合适。`dsh-pocket` 是独立的第三方项目；本插件不共享它的端口、密码或登录态。

## 安装前准备

- **DSH Desktop** `>=0.4.0-alpha.1`。当前验证在 `0.4.0-rc.1` 上完成（macOS，以及 Windows 上使用已安装 Desktop CLI/运行时的隔离 profile）；早期开发验证覆盖过 `0.4.0-alpha.1` 和 `0.4.0-alpha.2`。Linux 以及真实手机登录尚未验证。
- **一个固定的 HTTPS 根地址**，如 `https://phone.example.com/` 或 `https://phone.example.com:8443/`。不支持路径前缀、查询参数和通配主机。
- **覆盖该域名的 TLS 证书链和私钥**。推荐使用公共 CA 签发的证书；如果使用私有/自签 CA，需要你自己让每部手机信任它，本插件不提供也不安装证书。
- **一条原始 TCP 隧道或端口转发**，把公网请求转发到运行 DSH Desktop 机器的 `127.0.0.1:<listenPort>`。TLS 必须原样透传：不要在 HTTP 反向代理处终止 TLS，也不要改写 `Host` / `Origin`。
- 从源码运行或开发时需要 **Node.js >= 24.22.3**；日常使用依赖 DSH Desktop 自带的运行时。

固定入口默认只监听 `127.0.0.1`（`listenHost` 只能在 profile 中修改）。代码拒绝通配地址；改成其他具体 IP 虽然可行，但不推荐。

局域网 HTTP 是可选项，默认关闭：开启后只绑定本机探测到的私有 IPv4 地址（不会监听 `0.0.0.0`），不需要 TLS 证书，端口默认与固定入口相同（未配置端口时默认 `3091`；可在 profile 中用 `lanPort` 改为其他端口）。首次开启时表单会把当前局域网地址自动加入 `connection.trustedHosts`。只使用局域网时，将对外访问地址、受信任的 Host 以及 TLS 证书/私钥留空后保存即可，此时只启动局域网 HTTP 入口，不监听 HTTPS。

## 快速开始

1. **先备份桌面 profile。** 复制 `~/.dsh/profiles/desktop/package.json` 和 `~/.dsh/profiles/desktop/cordis.patch.yml`（Windows 为 `%USERPROFILE%\.dsh\profiles\desktop\...`）。

2. **安装插件并重新加载 DSH Desktop。** 打开 **插件 → 添加插件**，安装 `dsh-desktop-mobile-remote`。macOS 上也可以使用应用自带的 CLI（全局 `dsh` 可能会拒绝操作 desktop profile）：

   ```sh
   "/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add dsh-desktop-mobile-remote
   ```

   其他平台请用应用内插件管理器，或对应安装包里的 DSH Desktop CLI。按提示重启 DSH Desktop，让 Host 半加载。

3. **准备 TLS 和隧道。** 把证书链和私钥放到磁盘（仅当前用户可读），再把原始 TCP 转发或隧道指向你准备使用的本机端口，例如 `127.0.0.1:3091`。

4. **填写部署参数。** 在 DSH Desktop 打开 **设置 → 远程连接 → 部署与固定入口 → 编辑部署参数**，填写：

   - **对外访问地址** — `https://phone.example.com/`（换成你实际的 HTTPS 根地址）。
   - **受信任的 Host** — `phone.example.com`；非默认端口写 `host:8443`。HTTPS 使用 443 端口时不要写 `:443`。
   - **固定入口端口** — `3091`（必须与 TCP 隧道的本机目标一致）。
   - **TLS 证书文件** / **TLS 私钥文件** — 第 3 步文件的绝对路径。

   保存表单。它会在写入前校验地址、受信任 Host、端口占用、证书与私钥。保存会重载 DSH 服务，手机入口可能短暂中断。表单按依赖顺序修改 `connection`、`web-runtime` 和插件行，并保留未展示的字段。

   如果更愿意改文件，请把 [deploy/cordis.example.yml](deploy/cordis.example.yml) 中的对应值合并进 profile 的 `cordis.patch.yml`。同名行的 `config` 是整块替换，必须保留你原有的其它字段——详见[部署说明](deploy/README.zh-CN.md)。

5. **看五项状态。** 「本机固定入口」下五项都显示「就绪」：固定入口监听、官方公布地址一致、官方连接信任该地址、官方远程连接已加载、TLS 证书。这里的「就绪」只代表入口校验了启动时加载的证书，不代表手机一定信任私有 CA。

6. **在手机上登录。** 点「生成二维码」扫码，或让手机打开 `https://phone.example.com/` 提交配对申请。在桌面核对配对码后批准，设备会出现在「设备管理」中。把不带凭据的干净地址加入书签；一次性登录链接会在桌面宿主重启后失效。

7. **（可选）局域网直连。** 打开 **设置 → 远程连接 → 部署与固定入口 → 编辑部署参数**，勾选 **允许局域网 HTTP 访问** 并保存。表单会显示本机的局域网地址，例如 `http://192.168.1.50:3091/`。同一局域网内的手机打开该地址，通过「配对申请 → 桌面批准」登录即可；二维码和一次性登录链接仍只指向公网地址。如果只需要局域网，把对外访问地址、受信任的 Host、TLS 证书和私钥清空后保存即可，无需证书或公网隧道。

## 使用说明

桌面窗口里的「远程连接」页沿用官方设置页的布局和八种语言（English、简体中文、日本語、Español、Français、Deutsch、Русский、Português）：

- **访问地址** — 官方远程连接提供一次性登录链接时显示该链接，否则显示干净的对外地址。链接可能包含本次宿主启动的 Token，只发到自己的设备，不要存成书签。
- **二维码登录** — 官方远程连接就绪时出现，支持生成、取消、重新生成，并显示倒计时与过期/已用/失败提示。
- **配对申请** — 核对配对码与来源信息后批准或拒绝。
- **设备管理** — 列出已登录设备、标记当前设备，并在二次确认后退出其他设备。
- **高级设置 → 编辑远程连接参数** — 编辑官方 `remote-connection` 的全部 13 个字段：登录有效期、允许远程退出其他设备、二维码有效期与轮询、配对申请限制与重试、`logoutRealm`、退出等待关闭时间。时间按天或秒填写，保存时换算为毫秒；前端和 Host 都做跨字段校验。
- **部署与固定入口 → 编辑部署参数** — 编辑 `publicUrl`、`trustedHosts`、`listenPort`、`certFile`、`keyFile` 和「允许局域网 HTTP 访问」开关（`lanAccess`），并写入 `web-runtime.publicUrl`、`connection.trustedHosts` 和插件行；开启局域网访问时表单会自动把当前局域网地址加入 `trustedHosts`。只配置局域网时可清空公网地址与证书字段，保存会移除 `web-runtime.publicUrl` 覆盖并只启动局域网入口。`listenHost`、可选的 `lanHosts`（指定具体内网 IP）和 `lanPort` 只在 profile 里维护。

保存远程连接参数会重载官方插件，等待中的二维码和待审批配对申请会失效。已有浏览器会话可能继续有效，但修改或清空 `logoutRealm` 会切换凭据/撤销记录的命名空间，可能导致已登录手机失效，因此保存前会二次确认。部署设置按 `connection` → `web-runtime` → 插件行 的顺序逐行写入；后续行失败时之前成功的行不会自动回滚，界面会提示你重新打开核对。

![DSH 桌面端的远程连接参数表单](https://raw.githubusercontent.com/sidleo/dsh-desktop-mobile-remote/main/docs/assets/remote-connection-parameters.zh-CN.png)

## 故障排查

| 现象 | 检查什么 |
|---|---|
| 设置里没有「远程连接」 | 确认插件已安装并启用、DSH Desktop 版本满足要求，并重新加载或重启窗口。该设置节只会在桌面窗口中注册。 |
| 固定入口提示缺少配置 / 未就绪 | 在部署表单或 profile 中补齐参数，再重新检查五项状态。 |
| 提示官方公布地址不一致 | `web-runtime.publicUrl` 必须和插件的 `publicUrl` 完全一致；用部署表单同时更新。 |
| 提示官方连接未信任该地址 | 把公开主机加入 `connection.trustedHosts`；HTTPS 使用 443 时不要写 `:443`，非默认端口写 `host:port`。 |
| 固定端口被占用 | 换一个空闲的本机端口，同步修改隧道目标，再保存部署表单。 |
| TLS 无效、过期或不覆盖域名 | 证书链必须覆盖公开主机名、与私钥匹配且未过期。续期替换文件后需要重启 DSH Desktop 或触发配置重载。 |
| 手机打开显示 502、白屏或连接重置 | 确认隧道是原始 TCP、没有终止 TLS，也没有改写 `Host` / `Origin`；检查 DNS 是否指向隧道，以及手机是否信任该证书。 |
| 不显示二维码 | 二维码登录需要官方远程连接服务可用且公布地址有效。检查五项状态；官方服务未加载时重启桌面。 |
| 配对来源 IP 总是 `127.0.0.1` | 经由本机代理时属正常现象：官方监听端看到的对端是代理。请改用配对码和申请时间核对。 |
| 手机登录失效 | 登录默认 30 天后失效；可在「设备管理」中退出设备。修改 `logoutRealm` 也可能让已有登录失效；一次性登录链接在宿主重启后失效。 |
| 续期或升级 DSH 后入口不正常 | TLS 只在启动时读取，续期后重启桌面或重新保存部署配置。升级 DSH 后运行下面的验证命令；如果上游接口变化，需要更新插件。 |
| 局域网地址打不开 | 确认已勾选「允许局域网 HTTP 访问」并保存；手机与电脑在同一局域网；使用状态区显示的地址；系统防火墙放行该端口；网络变化后重新打开并保存部署参数。 |
| 提示官方连接未信任局域网地址 | 重新打开并保存部署参数，让表单把当前局域网地址加入 `trustedHosts`。 |
| 提示未检测到局域网 IPv4 地址 | 确认电脑已连接 Wi-Fi 或有线局域网；也可在 profile 中用 `lanHosts` 指定具体内网 IPv4 地址。 |
| 需要回滚 | 恢复备份的 profile 文件，停用或卸载插件，重启 DSH Desktop。仅停用插件不会撤销已经写入 profile 的配置。 |

## 安全与隐私

- **完整桌面权限。** 已批准的手机是桌面宿主的 owner，可以读取文件、执行命令、批准其他设备。二维码、一次性登录链接和配对批准都不要交给别人。
- **不另建密码或会话层。** 插件不签发自己的 cookie、不保存凭据、不复制启动 Token；一次性登录链接通过官方 API 获取后仅用于展示和复制。链接可能带有凭据，并在宿主重启后失效。
- **局域网 HTTP 明文。** 局域网 HTTP 入口不加密，配对码和会话 cookie 会在局域网内明文传输；只在可信局域网开启，不要把它暴露到公网。公网入口继续保持 HTTPS。
- **网络边界。** 固定入口监听回环地址并自行终止 TLS；对外暴露依赖你配置的原始 TCP 隧道。插件不创建 DNS、证书、隧道或防火墙规则。
- **保留 Host / Origin。** 转发到官方 Web 服务时保留 `Host` 和 `Origin`，官方连接的主机与来源校验继续生效；TLS 边缘只在缺失时给 `Set-Cookie` 补 `Secure`。
- **无遥测。** 插件没有分析或外部上报代码；网络代码只有本机固定入口到本机官方宿主的转发。会话、设备记录与凭据仍由 DSH 官方管理。
- **UI 边界不是权限边界。** 高级设置和部署表单只在桌面窗口显示，但任何已配对手机本身已经是完整 owner；Host 接口依赖官方已认证的 owner 会话。
- **私有 CA。** 本项目不分发任何 CA，也不会要求你安装某个固定 CA。不要安装来源不明的 CA 证书；自己的域名优先使用公共 CA 证书。
- **诊断信息。** 错误详情可能包含本机文件路径，只对已认证的 owner 可见。不要把带一次性链接、Token 或私有路径的截图贴到公开 issue。

漏洞请按 [SECURITY.md](SECURITY.md) 私下报告。

## 兼容性、验证与限制

- 声明支持 DSH `>=0.4.0-alpha.1`、Node `>=24.22.3`。`engines.dsh` 故意不设上限，避免仅因版本号变化被跳过；如果上游 API 真正变化，仍需更新插件。
- 已在 DSH `0.4.0-rc.1` 的临时 `DSH_HOME` 中验证（macOS 与 Windows）：通过固定 HTTPS 入口完成官方 Token 登录、`Secure` cookie、认证后的状态 RPC、固定入口就绪，以及宿主重启并换内部端口后会话仍有效。
- Windows 还验证了：在隔离 `web` profile 中 npm 安装与 `--dump-config` bundle 解析、`C:\...` 证书/私钥路径、部署与配置读写 RPC 及经官方 configEditor 写回（包括真实改端口并重载），以及注入桌面壳标记后在 Chromium 中的中英文设置页与部署表单。Windows 备用机上还用打包后的本地 tarball 安装到真实 desktop profile，在已安装的 DSH Desktop 窗口通过可视化部署表单验证了仅局域网保存与重启后监听；macOS 本机用 Chromium 打开局域网 HTTP 地址、发起配对并在 Windows 桌面批准后登录成功。未测试公网隧道或真实手机登录。
- 自动化测试覆盖 URL / 受信任 Host / TLS 校验、局域网 IPv4 探测、局域网 HTTP 入口与移除 `Secure`、仅局域网配置校验与部署行清理、`Set-Cookie` 处理、流式响应和 WebSocket 代理、内部端口切换、官方配置读取/修改/合并/校验、生命周期门控、八种语言词条和打包边界。
- 在 Git 仓库检出中可复现的检查（npm 包中不含开发脚本）：

  ```sh
  node scripts/build-client.mjs
  node scripts/check-package.mjs
  node --test --test-timeout=15000 test/*.test.mjs
  node scripts/verify-official.mjs
  ```

  `verify-official.mjs` 需要已安装的 DSH Desktop CLI、`PATH` 中的 `openssl` 以及目录软链接支持（macOS/Linux/WSL）；自定义安装路径请设置 `DSH_DESKTOP_CLI`。它使用临时 `DSH_HOME`，不会读取或修改真实 profile。
- 插件不负责：带路径前缀的 URL、查询参数、通配主机、证书申请/续期、DNS、隧道、端口转发、路由器规则和高可用。也不会复用 `dsh-pocket` 的端口、密码或登录态。
- 固定入口只在启动时读取 TLS 文件，不会监视文件变化；续期后请按上文重启或重载。状态检查不会持续重新检查证书过期、手机端是否信任证书链，也无法预知未来所有 DSH API 变化。

## 参与贡献

修改 Host、客户端、词条或打包配置前请阅读 [AGENTS.md](https://github.com/sidleo/dsh-desktop-mobile-remote/blob/main/AGENTS.md)；维护者的发布与插件源收录步骤见 [docs/PUBLISHING.md](https://github.com/sidleo/dsh-desktop-mobile-remote/blob/main/docs/PUBLISHING.md)。不要把真实域名、profile、证书、Token 或个人截图提交到仓库；示例统一使用 `phone.example.com` 和临时测试证书。提交时请补充测试并写清验证时使用的 DSH 版本。

### 收录声明

本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

## 许可证

[MIT](LICENSE)。拷贝自官方 `dsh-client-remote-connection` 的语言词条为 MIT 许可，归属见 [vendor/dsh-client-remote-connection-LICENSE.txt](vendor/dsh-client-remote-connection-LICENSE.txt)；二维码生成器为 MIT 许可，归属见 [vendor/qrcode-LICENSE.txt](vendor/qrcode-LICENSE.txt)。DeepSeek Harness、DeepSeek 等名称与素材归其各自权利人所有；本项目为社区项目，不声称获得官方认可或隶属关系。

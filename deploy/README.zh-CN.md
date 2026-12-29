# 部署说明

[English](README.md)

插件为 DSH Desktop 增加「远程连接」面板，并提供一个固定的本机回环 HTTPS 入口，转发到官方 Desktop Web 服务。它不创建隧道、不申请证书，也不修改 DNS 或防火墙规则。

## 需要准备

- 已安装本插件的 DSH Desktop `>=0.4.0-alpha.1`。
- 一个固定的 HTTPS 站点根地址，例如 `https://phone.example.com/` 或 `https://phone.example.com:8443/`。不支持路径前缀、查询参数和通配主机。
- 覆盖该主机名的 TLS 证书链和匹配私钥。推荐使用公共 CA 签发的证书；如果使用私有/自签 CA，需要你自己让每部手机信任它，插件不附带 CA，也不安装证书。
- 一条原始 TCP 隧道或端口转发，从公网指向运行 DSH Desktop 机器的 `127.0.0.1:<listenPort>`，其中 `<listenPort>` 是一个未占用的本机端口，例如 `3091`。TLS 必须原样透传：不要在 HTTP 反向代理处终止 TLS，也不要改写 `Host` / `Origin`。

修改前先备份：

- `~/.dsh/profiles/desktop/package.json`
- `~/.dsh/profiles/desktop/cordis.patch.yml`

Windows 的 profile 目录为 `%USERPROFILE%\.dsh\profiles\desktop\`。

## 1. 安装插件

在 DSH Desktop 打开 **插件 → 添加插件**，安装 `dsh-desktop-mobile-remote`。macOS 上可以使用应用自带的 CLI（全局 `dsh` 可能会拒绝操作 desktop profile）：

```sh
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add dsh-desktop-mobile-remote
```

其他平台请用应用内插件管理器，或对应安装包里的 DSH Desktop CLI。按提示重启 DSH Desktop。

安装只会加入设置页和 Host 插件。部署参数补齐前，固定本机端口不会监听，面板会提示入口尚未就绪。

## 2. 配置入口

### 推荐：使用部署表单

在 DSH Desktop 打开 **设置 → 远程连接 → 部署与固定入口 → 编辑部署参数**，填写：

| 字段 | 值 |
|---|---|
| 对外访问地址 | 你的 HTTPS 根地址，例如 `https://phone.example.com/` |
| 受信任的 Host | 例如 `phone.example.com`；非默认端口写 `host:8443`。HTTPS 使用 443 时不要写 `:443`。 |
| 固定入口端口 | 本机固定端口，例如 `3091`（必须与隧道目标一致） |
| TLS 证书文件 | 完整证书链的绝对路径 |
| TLS 私钥文件 | 匹配私钥的绝对路径 |
| 允许局域网 HTTP 访问 | 可选勾选；开启后默认在探测到的私有 IPv4 地址上用同一端口提供明文 HTTP |

保存前会校验地址、受信任 Host、端口占用和证书。写入顺序为 `connection`（`trustedHosts`）→ `web-runtime`（`publicUrl`）→ `desktop-mobile-remote`（公开地址、端口、证书、私钥）。每行由官方配置编辑器原子写入；客户端等待重连并确认写入值后再继续。同名配置覆盖会保留表单未展示的字段。后续行失败时，之前成功的行不会自动回滚；如果保存被中断，请重新打开表单核对。

`listenHost` 不能在表单中编辑。它默认为 `127.0.0.1`，拒绝通配地址。除非有特殊网络需求，不建议在 profile 中改成其他具体 IP。

### 局域网 HTTP（可选）

在部署表单勾选「允许局域网 HTTP 访问」（`lanAccess`）并保存即可：

- 插件自动探测本机的私有 IPv4 地址（`10.0.0.0/8`、`172.16.0.0/12`、`192.168.0.0/16`），在每个地址上用 `listenPort` 监听明文 HTTP；不监听 `0.0.0.0`，不需要 TLS 证书，也不需要手机安装 CA。
- 表单会把当前每个局域网地址的 `IP:listenPort` 自动加入「受信任的 Host」，保存后显示局域网地址（例如 `http://192.168.1.50:3091/`）。同一局域网内的手机打开该地址，用「配对申请 → 桌面批准」登录；二维码和一次性登录链接仍只指向公网地址。
- 可选 profile 字段：`lanPort`（局域网 HTTP 端口，默认等于 `listenPort`）、`lanHosts`（指定具体内网 IPv4 地址列表，默认自动探测）。二者不能在表单中编辑。
- 关闭开关会停止局域网监听，但不会自动删除已经写入 `trustedHosts` 的条目。网络变化、休眠唤醒或 IP 改变后，重新打开并保存部署参数以同步新的局域网地址。
- 局域网 HTTP 是明文传输，配对码和会话 cookie 会在局域网内明文发送；只在可信局域网开启，不要把它暴露到公网。
- 只使用局域网时，把「对外访问地址」「受信任的 Host」「TLS 证书文件」「TLS 私钥文件」留空并保持勾选「允许局域网 HTTP 访问」即可保存；`listenPort` 留空时默认 `3091`。保存会移除 `web-runtime.publicUrl` 覆盖，不再启动 HTTPS 入口。

### 备选：直接编辑 profile

如果更愿意直接维护 profile，可以把 [cordis.example.yml](cordis.example.yml) 当作参考，只把相关键合并进 `cordis.patch.yml`，并替换所有示例值。

同名行会替换**整个** `config` 对象。如果 profile 已经自定义过 `web-runtime` 或 `connection`，必须保留原有键，不要直接照抄示例。示例里的 `web-runtime` 字段对应默认值（`surfaceContext`、`openBrowser`、`printUrl`）加 `publicUrl`；请保留你 profile 中的其他自定义字段。

必填要求：

- `web-runtime.publicUrl` 与插件的 `publicUrl` 必须完全一致。
- `connection.trustedHosts` 必须包含公开地址的 authority。HTTPS 使用 443 端口时写裸主机名；非默认端口写 `host:port`。不要带协议、路径、账号信息或通配符。
- 保持 `remote-connection.logoutRealm` 稳定（示例为 `dsh-desktop-mobile`），除非你确实想切换凭据/撤销记录的命名空间；修改后手机可能需要重新登录。
- 示例中的 `/etc/dsh/phone.example.com/fullchain.pem` 和 `/etc/dsh/phone.example.com/privkey.pem` 只是占位。请改成机器上实际存在的绝对路径，并确保私钥只对当前用户可读。

修改 profile 后重启 DSH Desktop。

## 3. 外部转发

把公网入口的原始 TCP 转发到本机固定端口。例如，SSH 远程转发可以把远端端口映射到 `127.0.0.1:3091`；负载均衡、防火墙或路由器必须透传 TCP，不终止 TLS，也不改写 `Host` / `Origin`。TLS 由插件在固定本机入口上终止。

修改公开地址、本机端口、证书或外部转发时，只要有一层不一致，手机入口就可能短暂或持续不可用。插件不管理 DNS、证书、隧道、端口转发或路由器规则。

## 4. 验收

1. 按需重启 DSH Desktop，打开 **设置 → 远程连接**。「本机固定入口」的五项检查都应显示「就绪」：入口监听、官方公布地址一致、官方连接信任该地址、官方远程连接已加载、TLS 证书。
2. 确认本机监听在预期地址和端口（默认 `127.0.0.1:3091`）。
3. 在手机打开公开 HTTPS 地址，在桌面点「生成二维码」或在手机提交配对申请，核对配对码后在桌面批准。
4. 确认手机打开的是同一个正在运行的桌面宿主，设备出现在「设备管理」中。把不带凭据的干净地址加入书签；一次性登录链接会在桌面宿主重启后失效。
5. 「就绪」只表示入口加载的证书通过检查。如果使用私有 CA，还需要确认手机信任证书链。

## 证书续期

固定入口只在启动时读取 TLS 文件，不会监视文件变化。替换或续期证书链、私钥后，请重启 DSH Desktop 或触发配置重载（例如重新保存一次部署表单）。检查证书的失效日期，并确认完整证书链覆盖公开主机名。

## 回滚

设置表单会写入 profile 配置，因此仅停用插件不会恢复旧值。

1. 在 DSH Desktop 中停用或卸载插件。
2. 恢复备份的 `cordis.patch.yml` 和 `package.json` 并重启 DSH Desktop，或在 profile 中手动改回原值。
3. 如果之前为了避免重复入口停用了其他远程访问插件，请自行决定是否重新启用。
4. 不再需要时删除外部转发或路由器规则。

## 已知限制

- 经本机代理到达官方监听端时，配对申请显示的来源 IP 是回环地址（HTTPS 与局域网 HTTP 入口均如此）。请用配对码和申请时间核对，而不是依赖 IP。
- 局域网 HTTP 入口不加密，只适合可信局域网；电脑网络切换或 IP 变化后需要重新保存部署参数。
- 高级设置和部署表单只在桌面窗口显示，但已配对手机本身已经是完整 owner。
- 返回给已认证 owner 的错误详情可能包含本机路径或底层异常文本。
- 一次性链接可能带有凭据，并在宿主重启后失效，不要保存或分享。

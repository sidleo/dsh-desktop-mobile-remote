window.__ModuleLoader__.load({
  id: "dsh-desktop-mobile-remote",
  factory(require) {
    var React = require("react");
    var module = { exports: {} };
    var exports = module.exports;
    var LOCALES = {"en":{"pairing.title":"Pairing requests","pairing.description":"Open this app on the other device and request pairing. Compare the codes before approving.","pairing.permission":"Approval gives that browser full access to this app, including approving other devices.","pairing.code":"Pairing code","pairing.sourceIp":"Source IP","pairing.sourceIpUnknown":"Unknown","pairing.approve":"Approve","pairing.deny":"Deny","pairing.retry":"Retry","pairing.loading":"Loading pairing requests","pairing.readFailed":"Could not load requests. Retry to refresh the list.","pairing.approved":"Request approved","pairing.denied":"Request denied","pairing.unavailable":"This request is no longer awaiting approval","pairing.failed":"Could not confirm your decision. Refresh the list before trying again.","title":"Remote connection","qrTitle":"QR code login","addressTitle":"Access address","addressDescription":"Use the methods below to sign in to DeepSeek Harness on another device.","copyLink":"Copy link","linkWarningTitle":"Keep this login link private","linkWarning":"This link contains sign-in credentials; anyone who can reach this address can use it to sign in. Send it only to your own devices; do not share it publicly. Restarting the server invalidates the link.","linkCopied":"Link copied","copyFailed":"Could not copy the login link. Check clipboard permissions and try again.","generate":"Create QR code","regenerate":"Regenerate","cancel":"Cancel","retry":"Try again","qr":"One-time login QR code","warningTitle":"Keep this code private","warning":"Anyone with this code can sign in until it is used or expires. Keep it private.","httpWarning":"HTTP sends login credentials without encryption. Use only on a trusted network.","expires":"Expires in {seconds}s","used":"Code used. Check your phone to confirm sign-in.","expired":"This code has expired. Create a new one to sign in.","replaced":"Another code replaced this one. Create a new code to continue.","loading":"Loading remote connection","creating":"Creating login code","cancelling":"Cancelling login code","unreachable-host":"This address cannot be used to sign in from another device; configure a reachable address, such as a LAN address or an already configured public or VPN address.","untrusted-host":"Allow this address in the Host’s trusted hosts before using either login method.","loadFailed":"Could not load remote connection settings. Try again.","createFailed":"Could not confirm code creation. A code may still be valid; creating a new one replaces it.","cancelFailed":"Could not confirm cancellation. This code may still work; try cancelling again.","statusFailed":"Could not confirm this code’s status. It may still work; retry or cancel it.","extra.title":"Fixed entry","extra.description":"This entry keeps the same address across restarts. QR login, pairing, and device management above use the official remote connection.","extra.status.ready":"The fixed HTTPS entry is listening. QR login, pairing, and device management are available.","extra.status.notReady":"The fixed entry is not ready yet. Check the items below; the desktop app keeps working.","extra.status.checking":"Checking the fixed entry…","extra.recheck":"Check again","extra.checksLabel":"Entry checks","extra.checks.listening":"Fixed entry listening","extra.checks.advertisedUrl":"Official address matches","extra.checks.trusted":"Trusted by official connection","extra.checks.remoteConnection":"Official remote connection loaded","extra.checks.tls":"TLS certificate","extra.check.ready":"Ready","extra.check.pending":"Checking","extra.check.attention":"Needs attention","extra.address":"Long-term address","extra.copyAddress":"Copy address","extra.addressCopied":"Address copied","extra.copyAddressFailed":"Could not copy the address. Check clipboard permissions and try again.","extra.copyAddressHint":"Save this address for future visits. Unlike the one-time login link above, it contains no sign-in credentials and stays the same when the desktop restarts.","extra.notConfigured":"Not configured","extra.issuesTitle":"Why the fixed entry is not ready","extra.issue.config-missing":"Fixed entry settings are missing.","extra.issue.listen-host-invalid":"The listening address must be a single IP literal, such as 127.0.0.1.","extra.issue.listen-host-wildcard":"The listening address cannot be a wildcard address.","extra.issue.listen-port-invalid":"The fixed entry port is missing or invalid (it must be between 1 and 65535).","extra.issue.public-url-missing":"The public HTTPS address is not configured.","extra.issue.public-url-invalid":"The public address is not a valid URL.","extra.issue.public-url-not-https":"The public address must start with https://.","extra.issue.public-url-credentials":"The public address cannot contain a username or password.","extra.issue.public-url-not-root":"The public address must be a site root; paths, query parameters, and fragments are not supported.","extra.issue.public-url-host-invalid":"The public address cannot use a wildcard host, a loopback address, or an unspecified address.","extra.issue.cert-path-required":"The certificate file must be configured as an absolute path.","extra.issue.key-path-required":"The private key file must be configured as an absolute path.","extra.issue.advertised-read-failed":"Could not read the official advertised address: {detail}","extra.issue.advertised-mismatch":"The official advertised address {advertisedUrl} does not match the fixed entry {publicUrl}; set web-runtime.publicUrl in the deployment configuration.","extra.issue.trust-check-failed":"Could not verify whether the official connection trusts this address: {detail}","extra.issue.authority-untrusted":"The official connection does not trust {authority}; add this address to connection.trustedHosts.","extra.issue.remote-service-missing":"The official remote connection service has not loaded.","extra.issue.host-starting":"The fixed HTTPS entry is starting.","extra.issue.host-stopped":"The fixed HTTPS entry has stopped.","extra.issue.host-not-listening":"The fixed HTTPS entry is not listening.","extra.issue.rpc-missing":"This DSH version lacks the plugin status RPC interface; the fixed entry status may be unavailable.","extra.issue.rpc-register-failed":"Could not register the fixed entry status interface: {detail}","extra.issue.host-runtime-error":"Fixed entry runtime error: {detail}","extra.issue.tls-read-failed":"Could not read the TLS certificate or private key: {detail}","extra.issue.tls-empty":"The TLS certificate or private key is empty.","extra.issue.tls-invalid":"The TLS certificate and private key are invalid or do not match: {detail}","extra.issue.tls-parse-failed":"Could not parse the TLS certificate: {detail}","extra.issue.tls-not-yet-valid":"The TLS certificate is not valid yet.","extra.issue.tls-expired":"The TLS certificate has expired; renew or replace it first.","extra.issue.tls-host-mismatch":"The TLS certificate does not cover the public domain {host}.","extra.issue.port-in-use":"The fixed port {host}:{port} is already in use.","extra.issue.listen-failed":"Could not start the fixed HTTPS entry: {detail}","extra.issue.host-status-failed":"Could not read the plugin status.","close":"Close","extra.checks.lan":"LAN HTTP entry listening","extra.lanAddress":"LAN HTTP addresses","extra.lanHint":"On the same LAN, open this address and sign in with a pairing request. QR codes and one-time links still point to the public address.","extra.issue.lan-host-invalid":"LAN listen addresses must be a list of specific IPv4 literals.","extra.issue.lan-port-invalid":"The LAN HTTP port is missing or invalid (1–65535).","extra.issue.lan-no-address":"No private IPv4 LAN address was detected.","extra.issue.lan-host-conflict":"LAN address {host} conflicts with the fixed entry listen address.","extra.issue.lan-port-in-use":"The LAN port {host}:{port} is already in use.","extra.issue.lan-listen-failed":"The LAN HTTP entry on {host} could not start: {detail}","extra.issue.lan-authority-untrusted":"The official connection does not trust the LAN address {authority}; reopen and save deployment settings to sync trusted hosts.","extra.issue.lan-starting":"The LAN HTTP entry is starting.","extra.issue.lan-runtime-error":"The LAN HTTP entry on {host} failed: {detail}","extra.descriptionLanOnly":"Only the LAN HTTP entry is enabled; the public HTTPS entry is not configured.","extra.status.readyLan":"The LAN HTTP entry is listening. You can sign in from the same LAN with a pairing request.","config.sectionTitle":"Advanced settings","config.sectionDescription":"Configure login expiry, QR code lifetime, polling, pairing limits, and credential binding for the official remote connection plugin.","config.open":"Edit remote connection parameters","config.title":"Remote connection parameters","config.subtitle":"Saving writes the configuration file and reloads the remote connection plugin; pending QR codes and pairing requests will be discarded.","config.loading":"Loading remote connection parameters…","config.retry":"Retry","config.save":"Save","config.saving":"Saving…","config.saved":"Remote connection parameters saved","config.unset":"Not set","config.defaultHint":"Default: {value}","config.group.login":"Sign-in and devices","config.group.qr":"QR code and polling","config.group.pairing":"Pairing request limits","config.group.advanced":"Advanced","config.field.cookieMaxAgeDays.label":"Sign-in validity (days)","config.field.cookieMaxAgeDays.help":"How many days a remote sign-in credential stays valid after it is issued.","config.field.browserLogout.label":"Remote sign-out of other devices","config.field.browserLogout.help":"Whether a signed-in device can revoke QR-code and pairing sign-ins on other devices.","config.option.revoke":"Allow","config.option.none":"Block","config.field.ticketLifetimeMs.label":"QR code lifetime (seconds)","config.field.ticketLifetimeMs.help":"How long a newly created login QR code stays valid.","config.field.pollIntervalMs.label":"QR status polling interval (seconds)","config.field.pollIntervalMs.help":"How often the settings panel checks the QR code status. Minimum 0.1 seconds.","config.field.logoutRealm.label":"Credential binding name (logoutRealm)","config.field.logoutRealm.help":"Stable name used to keep the credential binding when the host's internal port changes. Leave empty to not set it.","config.field.logoutRealm.warning":"Changing or clearing it may invalidate current phone sign-ins; you may need to scan or pair again.","config.field.logoutCloseTimeoutMs.label":"Sign-out connection close timeout (seconds)","config.field.logoutCloseTimeoutMs.help":"Maximum time to wait for the device's connections to close when revoking its sign-in.","config.field.pairing.requestTtlMs.label":"Pairing request lifetime (seconds)","config.field.pairing.requestTtlMs.help":"How long a pairing request stays valid, including delivery retries after approval. Must be greater than the pairing polling interval.","config.field.pairing.maxRequests.label":"Retained requests limit","config.field.pairing.maxRequests.help":"Maximum retained pairing requests, including finished requests until they expire.","config.field.pairing.requestIntervalMs.label":"Minimum creation interval (seconds)","config.field.pairing.requestIntervalMs.help":"Minimum interval between new pairing requests across all applicants.","config.field.pairing.pollIntervalMs.label":"Pairing polling interval (seconds)","config.field.pairing.pollIntervalMs.help":"How often applicants check status and the settings panel refreshes the list.","config.field.pairing.requestTimeoutMs.label":"Request timeout (seconds)","config.field.pairing.requestTimeoutMs.help":"Timeout for one pairing HTTP request, including reading the response.","config.field.pairing.maxRetries.label":"Retry attempts","config.field.pairing.maxRetries.help":"Extra attempts after temporary network, timeout, rate-limit, or server failures.","config.field.pairing.retryMaxDelayMs.label":"Maximum backoff delay (seconds)","config.field.pairing.retryMaxDelayMs.help":"Maximum exponential backoff delay. Must not be less than the pairing polling interval.","config.error.empty":"Enter a value.","config.error.number":"Enter a valid number.","config.error.integer":"Enter a whole number.","config.error.range":"Enter a value between {min} and {max}.","config.error.integerMin":"Enter a whole number of at least {min}.","config.error.option":"Choose a valid option.","config.error.requestTtl":"Pairing request lifetime must be greater than the pairing polling interval.","config.error.retryDelay":"Maximum backoff delay must not be less than the pairing polling interval.","config.error.unavailable":"This DSH environment does not expose the configuration editor, so remote connection parameters cannot be edited here.","config.error.rowMissing":"The remote connection configuration is missing.","config.error.readFailed":"Could not read the remote connection configuration: {detail}","config.error.invalid":"Some fields are invalid. Check them and try again.","config.error.saveFailed":"Could not save the remote connection configuration: {detail}","config.error.unknown":"Configuration request failed: {detail}","config.confirm.title":"Change the credential binding name?","config.confirm.body":"Changing or clearing the credential binding name changes how remote credentials are bound. Current phone sign-ins may stop working and require a new scan or pairing. Save anyway?","config.confirm.confirm":"Save anyway","deploy.sectionTitle":"Deployment and fixed entry","deploy.sectionDescription":"Configure the public address, trusted hosts, and the port and TLS certificates of the local fixed ingress.","deploy.open":"Edit deployment parameters","deploy.title":"Deployment and fixed entry","deploy.subtitle":"Manage the official public address, trusted hosts, and the local fixed HTTPS ingress port and certificates.","deploy.warning.sequence":"Saving reloads the related services in sequence; the mobile entry may be briefly unavailable and the page will reconnect automatically.","deploy.warning.access":"Incorrect addresses, trusted hosts, ports, or certificates can make the mobile entry unreachable. After changing the port or address, update the external tunnel or port forwarding too. Confirm the new values work first.","deploy.warning.mismatch":"The official advertised address and the address stored by this plugin differ. Saving will unify both with the address in the form.","deploy.warning.trusted":"The trusted hosts list does not currently include the public address {authority}.","deploy.group.address":"Public address and trust","deploy.group.entry":"Local fixed ingress","deploy.field.publicUrl.label":"Public address (publicUrl)","deploy.field.publicUrl.help":"HTTPS site root used by phones, for example https://phone.example.com/. Saving updates both the advertised address and this plugin’s address.","deploy.field.trustedHosts.label":"Trusted hosts (trustedHosts)","deploy.field.trustedHosts.help":"One host or host:port per line; it must include the public address above. A bare hostname trusts that host on any port; non-default ports use host:port. No schemes, paths, credentials, or wildcards.","deploy.field.listenPort.label":"Fixed ingress port (listenPort)","deploy.field.listenPort.help":"Port for the local fixed HTTPS ingress, from 1 to 65535. Only the port changes; the listen address stays the same.","deploy.field.certFile.label":"TLS certificate file (certFile)","deploy.field.certFile.help":"Absolute path to the certificate chain. It must cover the public hostname and include intermediate certificates.","deploy.field.keyFile.label":"TLS private key file (keyFile)","deploy.field.keyFile.help":"Absolute path to the private key matching the certificate. The file is only read locally; its contents are never displayed here.","deploy.saved":"Deployment and fixed entry saved","deploy.error.required":"This field is required.","deploy.error.publicUrl":"Enter an HTTPS site root without paths, query parameters, credentials, wildcards, or loopback hosts.","deploy.error.trustedHost":"Enter one host or host:port per line without schemes, paths, credentials, or wildcards.","deploy.error.trustedMissing":"The trusted hosts list must include {authority} for the public address.","deploy.error.port":"The port must be an integer from 1 to 65535.","deploy.error.unavailable":"This DSH runtime does not provide a configuration editor, so deployment parameters cannot be changed here.","deploy.error.readFailed":"Could not read deployment configuration: {detail}","deploy.error.saveFailed":"Could not save deployment configuration: {detail}","deploy.error.invalid":"The deployment configuration is invalid: {detail}","deploy.error.unknown":"Deployment configuration request failed: {detail}","deploy.error.rowMissing":"The configuration entry for {row} is missing.","deploy.error.applyFailed":"Could not update {row}: {detail}","deploy.error.verifyFailed":"Could not confirm that {row} took effect. Reopen the configuration to check.","deploy.error.partial":"Some settings may already be active, but a later step failed: {detail}. Reopen the configuration to review the current values.","deploy.row.connection":"trusted hosts","deploy.row.webRuntime":"public address","deploy.row.plugin":"local fixed ingress","deploy.group.lan":"LAN access","deploy.field.lanAccess.label":"Allow LAN HTTP access","deploy.field.lanAccess.help":"Starts a plain HTTP entry on this computer's private LAN IPv4 addresses (default port 3091, or the same as the fixed entry). No certificate is needed. To use LAN only, clear the public URL, trusted hosts, and certificate/key fields and save. Use only on a trusted LAN; the phone signs in with a pairing request.","deploy.warning.lan":"LAN HTTP is unencrypted: pairing codes and the session cookie travel in plaintext on the local network. Enable it only on networks you trust.","deploy.lan.addresses":"LAN addresses: {urls}","deploy.error.lanNoAddress":"No private IPv4 LAN address was detected on this computer; LAN HTTP cannot be enabled.","device.title":"Device management","device.list":"Devices","device.order":"Known current device first, then by most recent sign-in. Devices with no recorded sign-in appear last.","device.loading":"Loading devices","device.loadFailed":"Could not load devices","device.reload":"Reload","device.current":"This device","device.phone":"Mobile device","device.desktop":"Desktop client","device.browser":"Browser","device.unknownDevice":"Unknown device","device.browserOnPlatform":"{browser} on {platform}","device.kindOnPlatform":"{kind} on {platform}","device.recent":"Last sign-in","device.live":"Online","device.pairing":"Pairing","device.waitingForConnection":"Waiting for connection","device.disconnected":"Offline","device.unknownPresence":"Connection unknown","device.logout":"Sign out","device.confirm.logout":"Sign out on {name}?","device.impact.logout":"This device will need to sign in again to connect.","device.actionFor":"{action} on {name}","device.logout.completed":"Signed out associated sessions on {name}","device.logout.partial":"Only some sessions on {name} were signed out","device.logout.failed":"Could not sign out all sessions on {name}","device.logout.unknown":"Could not confirm sign-out on {name}","device.logout.not-found":"{name} is no longer in the device list","device.logout.in-progress":"Sign-out is already in progress on {name}","device.logout.no-known-issuer":"No associated sign-ins were found for {name}","device.logout.unsupported":"{name} does not support remote sign-out","device.logout.current-device":"Use another device to sign out {name}","device.logout.device-required":"This browser must be recognized before it can sign out {name}"},"zh":{"pairing.sourceIp":"来源 IP","pairing.sourceIpUnknown":"未知","pairing.title":"配对申请","pairing.description":"在另一台设备上打开此应用并申请配对，核对两端配对码后再批准","pairing.permission":"批准后，该浏览器将获得此应用的完整访问权限，也可以批准其他设备","pairing.code":"配对码","pairing.approve":"批准","pairing.deny":"拒绝","pairing.retry":"重试","pairing.loading":"正在加载配对申请","pairing.readFailed":"无法加载申请，请重试以刷新列表","pairing.approved":"已批准申请","pairing.denied":"已拒绝申请","pairing.unavailable":"此申请已不在待审批状态","pairing.failed":"无法确认审批结果，请刷新列表后再试","title":"远程连接","qrTitle":"二维码登录","addressTitle":"访问地址","addressDescription":"通过以下方式，在其他设备上登录并使用 DeepSeek Harness。","copyLink":"复制链接","linkWarningTitle":"请勿公开分享登录链接","linkWarning":"此链接包含登录凭据，能访问此地址的人可凭链接登录，请仅发送给自己的设备，勿公开分享；重启服务后链接失效","linkCopied":"链接已复制","copyFailed":"无法复制登录链接，请检查剪贴板权限后重试","generate":"生成二维码","regenerate":"重新生成","cancel":"取消","retry":"重试","qr":"一次性登录二维码","warningTitle":"请勿分享登录二维码","warning":"二维码使用或过期前，持有它的人都可以登录，请勿传播","httpWarning":"HTTP 会明文传输登录凭据，请仅在可信网络中使用","expires":"{seconds} 秒后过期","used":"二维码已使用，请在手机上确认是否已登录","expired":"二维码已过期，请生成新二维码登录","replaced":"此二维码已被替换，请生成新二维码继续","loading":"正在加载远程连接","creating":"正在生成登录二维码","cancelling":"正在取消登录二维码","unreachable-host":"当前地址无法用于跨设备登录。请用另一台设备能访问的地址重新启动服务。\n两台设备在同一局域网时，可用局域网 IP。\n通过 VPN 或公网访问时，可用已开通访问的 VPN 地址或公网 IP。","untrusted-host":"请先将此访问地址加入 Host 的可信主机配置，才能使用下方的登录方式","loadFailed":"无法加载远程连接设置，请重试","createFailed":"无法确认二维码是否生成，可能仍有有效二维码；生成新二维码会将其替换","cancelFailed":"无法确认是否已取消，此二维码可能仍然有效，请重试取消","statusFailed":"无法确认二维码状态，它可能仍然有效，请重试或取消","extra.title":"本机固定入口","extra.description":"这个入口在桌面重启后仍保持同一地址；上方的二维码登录、配对申请和设备管理使用官方远程连接。","extra.status.ready":"固定 HTTPS 入口正在监听，二维码登录、配对和设备管理可以使用。","extra.status.notReady":"固定入口尚未就绪，请检查下面各项；桌面端仍可正常使用。","extra.status.checking":"正在检查固定入口…","extra.recheck":"重新检查","extra.checksLabel":"入口检查项","extra.checks.listening":"固定入口监听","extra.checks.advertisedUrl":"官方公布地址一致","extra.checks.trusted":"官方连接信任该地址","extra.checks.remoteConnection":"官方远程连接已加载","extra.checks.tls":"TLS 证书","extra.check.ready":"就绪","extra.check.pending":"检查中","extra.check.attention":"需处理","extra.address":"长期访问地址","extra.copyAddress":"复制地址","extra.addressCopied":"地址已复制","extra.copyAddressFailed":"复制地址失败，请检查剪贴板权限后重试。","extra.copyAddressHint":"保存这个地址用于以后访问。它与上方的一次性登录链接不同，不包含登录凭据，桌面重启后地址不变。","extra.notConfigured":"尚未配置","extra.issuesTitle":"固定入口未就绪的原因","extra.issue.config-missing":"缺少固定入口配置。","extra.issue.listen-host-invalid":"监听地址必须是单个具体 IP 字面量，例如 127.0.0.1。","extra.issue.listen-host-wildcard":"监听地址不能是通配地址。","extra.issue.listen-port-invalid":"固定入口端口未配置或无效（需要 1–65535）。","extra.issue.public-url-missing":"对外 HTTPS 地址未配置。","extra.issue.public-url-invalid":"对外地址不是有效的 URL。","extra.issue.public-url-not-https":"对外地址必须以 https:// 开头。","extra.issue.public-url-credentials":"对外地址不能包含用户名或密码。","extra.issue.public-url-not-root":"对外地址只支持站点根地址，不支持路径、查询参数或片段。","extra.issue.public-url-host-invalid":"对外地址不能使用通配主机、本机地址或未指定地址。","extra.issue.cert-path-required":"证书文件必须配置为绝对路径。","extra.issue.key-path-required":"私钥文件必须配置为绝对路径。","extra.issue.advertised-read-failed":"无法读取官方公布地址：{detail}","extra.issue.advertised-mismatch":"官方公布地址 {advertisedUrl} 与固定入口 {publicUrl} 不一致；请在部署配置中设置 web-runtime.publicUrl。","extra.issue.trust-check-failed":"无法核对官方地址信任状态：{detail}","extra.issue.authority-untrusted":"官方连接未信任 {authority}；请把该地址加入 connection.trustedHosts。","extra.issue.remote-service-missing":"官方远程连接服务尚未加载。","extra.issue.host-starting":"固定 HTTPS 入口正在启动。","extra.issue.host-stopped":"固定 HTTPS 入口已停止。","extra.issue.host-not-listening":"固定 HTTPS 入口未在监听。","extra.issue.rpc-missing":"当前 DSH 版本缺少插件状态 RPC 接口，固定入口状态可能不可用。","extra.issue.rpc-register-failed":"无法注册固定入口状态接口：{detail}","extra.issue.host-runtime-error":"固定入口运行错误：{detail}","extra.issue.tls-read-failed":"无法读取 TLS 证书或私钥：{detail}","extra.issue.tls-empty":"TLS 证书或私钥为空。","extra.issue.tls-invalid":"TLS 证书与私钥无效或不匹配：{detail}","extra.issue.tls-parse-failed":"无法解析 TLS 证书：{detail}","extra.issue.tls-not-yet-valid":"TLS 证书尚未生效。","extra.issue.tls-expired":"TLS 证书已过期，请先续期或更换证书。","extra.issue.tls-host-mismatch":"TLS 证书不覆盖对外域名 {host}。","extra.issue.port-in-use":"固定端口 {host}:{port} 已被占用。","extra.issue.listen-failed":"固定 HTTPS 入口启动失败：{detail}","extra.issue.host-status-failed":"无法读取插件状态。","close":"关闭","extra.checks.lan":"局域网 HTTP 入口正在监听","extra.lanAddress":"局域网 HTTP 地址","extra.lanHint":"同一局域网内的手机打开此地址后，用配对申请登录。二维码和一次性链接仍指向公网地址。","extra.issue.lan-host-invalid":"局域网监听地址必须是具体 IPv4 字面量列表。","extra.issue.lan-port-invalid":"局域网 HTTP 端口未配置或无效（需要 1–65535）。","extra.issue.lan-no-address":"未检测到可用的私有 IPv4 局域网地址。","extra.issue.lan-host-conflict":"局域网地址 {host} 与固定入口监听地址冲突。","extra.issue.lan-port-in-use":"局域网端口 {host}:{port} 已被占用。","extra.issue.lan-listen-failed":"局域网 HTTP 入口 {host} 启动失败：{detail}","extra.issue.lan-authority-untrusted":"官方连接未信任局域网地址 {authority}；请重新保存部署配置以同步受信任的 Host。","extra.issue.lan-starting":"局域网 HTTP 入口正在启动。","extra.issue.lan-runtime-error":"局域网 HTTP 入口 {host} 运行错误：{detail}","extra.descriptionLanOnly":"仅启用局域网 HTTP 入口，未配置公网 HTTPS 入口。","extra.status.readyLan":"局域网 HTTP 入口正在监听，同一局域网内可用配对申请登录。","config.sectionTitle":"高级设置","config.sectionDescription":"调整远程连接的登录有效期、二维码、轮询、配对限制与凭据绑定。","config.open":"编辑远程连接参数","config.title":"远程连接参数","config.subtitle":"保存会写入配置文件并重新加载远程连接插件；正在等待的二维码和配对申请会失效。","config.loading":"正在读取远程连接参数…","config.retry":"重试","config.save":"保存","config.saving":"正在保存…","config.saved":"远程连接参数已保存","config.unset":"未设置","config.defaultHint":"默认：{value}","config.group.login":"登录与设备","config.group.qr":"二维码与刷新","config.group.pairing":"配对申请限制","config.group.advanced":"高级","config.field.cookieMaxAgeDays.label":"登录有效期（天）","config.field.cookieMaxAgeDays.help":"远程登录凭据签发后保持有效的天数。","config.field.browserLogout.label":"允许远程退出其他设备","config.field.browserLogout.help":"已登录设备是否可以撤销其他设备的二维码和配对登录。","config.option.revoke":"允许","config.option.none":"禁止","config.field.ticketLifetimeMs.label":"二维码有效期（秒）","config.field.ticketLifetimeMs.help":"新生成的登录二维码保持有效的时长。","config.field.pollIntervalMs.label":"二维码状态刷新间隔（秒）","config.field.pollIntervalMs.help":"设置页查询二维码状态的间隔，最小 0.1 秒。","config.field.logoutRealm.label":"凭据绑定名称（logoutRealm）","config.field.logoutRealm.help":"宿主内部端口变化时用于保持凭据绑定的稳定名称。留空表示不设置。","config.field.logoutRealm.warning":"修改或清空它可能让现有手机登录失效，需要重新扫码或配对。","config.field.logoutCloseTimeoutMs.label":"退出等待连接关闭（秒）","config.field.logoutCloseTimeoutMs.help":"撤销设备登录时等待该设备连接关闭的最长时间。","config.field.pairing.requestTtlMs.label":"配对申请有效期（秒）","config.field.pairing.requestTtlMs.help":"配对申请保持有效的时长，包含批准后的领取重试；必须大于配对轮询间隔。","config.field.pairing.maxRequests.label":"保留的申请总数上限","config.field.pairing.maxRequests.help":"待处理和已结束但尚未过期的申请总数上限。","config.field.pairing.requestIntervalMs.label":"申请创建最短间隔（秒）","config.field.pairing.requestIntervalMs.help":"所有申请者共用的最短创建间隔。","config.field.pairing.pollIntervalMs.label":"配对状态轮询间隔（秒）","config.field.pairing.pollIntervalMs.help":"申请端查询状态和设置页刷新列表的间隔。","config.field.pairing.requestTimeoutMs.label":"单次请求超时（秒）","config.field.pairing.requestTimeoutMs.help":"单次配对 HTTP 请求的超时，包含读取响应。","config.field.pairing.maxRetries.label":"失败后的追加重试次数","config.field.pairing.maxRetries.help":"网络、超时、限流或服务端暂时失败后的追加尝试次数。","config.field.pairing.retryMaxDelayMs.label":"退避等待上限（秒）","config.field.pairing.retryMaxDelayMs.help":"指数退避的最大等待时间，不得小于配对轮询间隔。","config.error.empty":"请输入数值。","config.error.number":"请输入有效的数字。","config.error.integer":"请输入整数。","config.error.range":"请输入 {min} 到 {max} 之间的值。","config.error.integerMin":"请输入不小于 {min} 的整数。","config.error.option":"请选择有效的选项。","config.error.requestTtl":"配对申请有效期必须大于配对状态轮询间隔。","config.error.retryDelay":"退避等待上限不能小于配对状态轮询间隔。","config.error.unavailable":"当前 DSH 环境未提供配置编辑接口，无法在这里修改远程连接参数。","config.error.rowMissing":"找不到远程连接的配置项。","config.error.readFailed":"无法读取远程连接配置：{detail}","config.error.invalid":"有字段不符合要求，请检查后重试。","config.error.saveFailed":"无法保存远程连接配置：{detail}","config.error.unknown":"配置请求失败：{detail}","config.confirm.title":"修改凭据绑定名称？","config.confirm.body":"修改或清空凭据绑定名称，会改变远程凭据的绑定，现有手机登录可能失效，需要重新扫码或配对。仍要保存吗？","config.confirm.confirm":"仍然保存","deploy.sectionTitle":"部署与固定入口","deploy.sectionDescription":"配置对外地址、受信任的 Host，以及固定入口的端口与 TLS 证书。","deploy.open":"编辑部署参数","deploy.title":"部署与固定入口","deploy.subtitle":"管理官方公布地址、受信任的 Host，以及本机固定 HTTPS 入口的端口和证书。","deploy.warning.sequence":"保存会依次重载相关服务，手机入口可能短暂中断，页面会自动重连。","deploy.warning.access":"地址、信任列表、端口或证书填错可能让手机入口无法访问；更改端口或地址后，外部隧道/端口转发也要同步更新。请先确认新值可用。","deploy.warning.mismatch":"官方公布地址与本插件保存的地址不一致。保存会将两处统一为表单中的地址。","deploy.warning.trusted":"当前受信任的 Host 列表没有包含对外地址 {authority}。","deploy.group.address":"对外地址与信任","deploy.group.entry":"本机固定入口","deploy.field.publicUrl.label":"对外访问地址（publicUrl）","deploy.field.publicUrl.help":"手机使用的 HTTPS 站点根地址，例如 https://phone.example.com/。保存时会同时更新对外公布地址和本插件的地址。","deploy.field.trustedHosts.label":"受信任的 Host（trustedHosts）","deploy.field.trustedHosts.help":"每行一个 host 或 host:port，必须包含上面的对外地址。只写主机名表示信任该主机的任意端口；非默认端口写 host:port。不要包含协议、路径、账号或通配符。","deploy.field.listenPort.label":"固定入口端口（listenPort）","deploy.field.listenPort.help":"本机固定 HTTPS 入口监听的端口，范围 1–65535；只修改端口，监听地址保持不变。","deploy.field.certFile.label":"TLS 证书文件（certFile）","deploy.field.certFile.help":"证书链文件的绝对路径；证书必须覆盖对外地址的主机名，并包含中间证书。","deploy.field.keyFile.label":"TLS 私钥文件（keyFile）","deploy.field.keyFile.help":"与证书匹配的私钥文件的绝对路径；只在本机读取，不会在界面显示文件内容。","deploy.saved":"部署与固定入口已保存","deploy.error.required":"请填写此项。","deploy.error.publicUrl":"请输入 HTTPS 站点根地址，不能包含路径、查询参数、账号信息、通配符或本机回环地址。","deploy.error.trustedHost":"每行填写一个 host 或 host:port，不能包含协议、路径、账号或通配符。","deploy.error.trustedMissing":"受信任的 Host 列表必须包含对外地址的 {authority}。","deploy.error.port":"端口必须是 1 到 65535 之间的整数。","deploy.error.unavailable":"当前 DSH 环境未提供配置编辑接口，无法在这里修改部署参数。","deploy.error.readFailed":"无法读取部署配置：{detail}","deploy.error.saveFailed":"无法保存部署配置：{detail}","deploy.error.invalid":"部署配置不符合要求：{detail}","deploy.error.unknown":"部署配置请求失败：{detail}","deploy.error.rowMissing":"找不到 {row} 对应的配置项。","deploy.error.applyFailed":"无法更新 {row}：{detail}","deploy.error.verifyFailed":"保存后无法确认 {row} 已生效，请重新打开配置核对。","deploy.error.partial":"部分设置可能已经生效，但后续步骤失败：{detail}。请重新打开配置核对当前值。","deploy.row.connection":"受信任的 Host","deploy.row.webRuntime":"对外访问地址","deploy.row.plugin":"本机固定入口","deploy.group.lan":"局域网访问","deploy.field.lanAccess.label":"允许局域网 HTTP 访问","deploy.field.lanAccess.help":"在本机的私有局域网 IPv4 地址上启动 HTTP 入口（默认端口 3091，或与固定入口相同），无需证书。只使用局域网时，可清空对外访问地址、受信任的 Host 和 TLS 证书/私钥后再保存。只适合可信局域网；手机打开后用配对申请登录。","deploy.warning.lan":"局域网 HTTP 不加密：配对码和登录会话会在局域网内明文传输，请只在可信网络中开启。","deploy.lan.addresses":"局域网地址：{urls}","deploy.error.lanNoAddress":"未检测到本机的私有 IPv4 局域网地址，无法开启局域网 HTTP。","device.title":"设备管理","device.list":"设备列表","device.order":"已确认的当前设备排在首位，其余按最近登录时间排列，无记录的设备排在最后","device.loading":"正在加载设备列表","device.loadFailed":"无法加载设备列表","device.reload":"重新加载","device.current":"当前设备","device.phone":"移动设备","device.desktop":"桌面客户端","device.browser":"浏览器","device.unknownDevice":"未知设备","device.browserOnPlatform":"{platform} 上的 {browser}","device.kindOnPlatform":"{platform} {kind}","device.recent":"最近登录","device.live":"在线","device.pairing":"配对中","device.waitingForConnection":"等待连接","device.disconnected":"离线","device.unknownPresence":"连接状态未知","device.logout":"退出登录","device.confirm.logout":"退出 {name} 的登录？","device.impact.logout":"退出成功后，需要重新登录才能在该设备上访问","device.actionFor":"{action}：{name}","device.logout.completed":"已退出 {name} 的相关登录","device.logout.partial":"{name} 的部分登录已退出，其他登录未能确认","device.logout.failed":"未能完成 {name} 的退出登录","device.logout.unknown":"无法确认 {name} 的退出结果","device.logout.not-found":"{name} 已不在设备列表中","device.logout.in-progress":"{name} 正在退出登录","device.logout.no-known-issuer":"未找到 {name} 的相关登录","device.logout.unsupported":"{name} 不支持远程退出登录","device.logout.current-device":"请在另一台设备上退出 {name} 的登录","device.logout.device-required":"识别出当前浏览器后才能退出 {name} 的登录"},"ja":{"pairing.sourceIp":"接続元 IP","pairing.sourceIpUnknown":"不明","pairing.title":"ペアリング申請","pairing.description":"別のデバイスでこのアプリを開き、ペアリングを申請してください。承認する前に両方のコードを照合してください。","pairing.permission":"承認すると、そのブラウザーはこのアプリへのフルアクセス権を得て、他のデバイスも承認できます。","pairing.code":"ペアリングコード","pairing.approve":"承認","pairing.deny":"拒否","pairing.retry":"再試行","pairing.loading":"ペアリング申請を読み込み中","pairing.readFailed":"申請を読み込めませんでした。再試行して一覧を更新してください。","pairing.approved":"申請を承認しました","pairing.denied":"申請を拒否しました","pairing.unavailable":"この申請は承認待ちではありません","pairing.failed":"審査結果を確認できませんでした。一覧を更新してから再試行してください。","title":"リモート接続","qrTitle":"QRコードでログイン","addressTitle":"アクセスアドレス","addressDescription":"以下の方法で別の端末から DeepSeek Harness にログインしてください。","copyLink":"リンクをコピー","linkWarningTitle":"ログインリンクを公開しないでください","linkWarning":"このリンクにはログイン認証情報が含まれており、このアドレスにアクセスできる人はリンクを使ってログインできます。自分の端末にのみ送り、公開しないでください。サーバーを再起動するとリンクは無効になります。","linkCopied":"リンクをコピーしました","copyFailed":"ログインリンクをコピーできませんでした。クリップボードの権限を確認して再試行してください。","generate":"QRコードを生成","regenerate":"再生成","cancel":"キャンセル","retry":"再試行","qr":"使い捨てログイン用QRコード","warningTitle":"このコードを共有しないでください","warning":"使用済みになるか有効期限が切れるまで、このコードを持つ人は誰でもログインできます。共有しないでください。","httpWarning":"HTTPはログイン情報を暗号化せずに送信します。信頼できるネットワークでのみ使用してください。","expires":"あと{seconds}秒で期限切れ","used":"コードは使用済みです。スマートフォンでログインを確認してください。","expired":"コードの有効期限が切れました。新しいコードを生成してください。","replaced":"別のコードに置き換えられました。新しいコードを生成してください。","loading":"リモート接続を読み込み中","creating":"ログイン用コードを生成中","cancelling":"ログイン用コードをキャンセル中","unreachable-host":"このアドレスでは別の端末からログインできないため、アクセス可能な LAN アドレスや設定済みの公開アドレスまたは VPN アドレスなど、別の端末からアクセス可能なアドレスを設定してください。","untrusted-host":"どちらのログイン方法を使う場合も、先にこのアドレスを Host の信頼するホストに追加してください。","loadFailed":"リモート接続設定を読み込めませんでした。再試行してください。","createFailed":"コードの生成を確認できませんでした。有効なコードが残っている可能性があります。新しく生成すると置き換わります。","cancelFailed":"キャンセルを確認できませんでした。このコードはまだ有効かもしれません。再度キャンセルしてください。","statusFailed":"コードの状態を確認できませんでした。まだ有効かもしれません。再試行するかキャンセルしてください。","extra.title":"固定エントリ","extra.description":"このエントリはデスクトップを再起動しても同じアドレスを使います。上の QR コードログイン、ペアリング申請、デバイス管理は公式のリモート接続を使用します。","extra.status.ready":"固定 HTTPS エントリは待ち受け中です。QR コードログイン、ペアリング、デバイス管理を利用できます。","extra.status.notReady":"固定エントリはまだ準備できていません。下の項目を確認してください。デスクトップアプリは引き続き使用できます。","extra.status.checking":"固定エントリを確認中…","extra.recheck":"再確認","extra.checksLabel":"エントリの確認項目","extra.checks.listening":"固定エントリの待ち受け","extra.checks.advertisedUrl":"公式の公開アドレスと一致","extra.checks.trusted":"公式接続がこのアドレスを信頼","extra.checks.remoteConnection":"公式リモート接続を読み込み済み","extra.checks.tls":"TLS 証明書","extra.check.ready":"準備完了","extra.check.pending":"確認中","extra.check.attention":"要対応","extra.address":"長期利用アドレス","extra.copyAddress":"アドレスをコピー","extra.addressCopied":"アドレスをコピーしました","extra.copyAddressFailed":"アドレスをコピーできませんでした。クリップボードの権限を確認して、もう一度お試しください。","extra.copyAddressHint":"今後アクセスするときのために、このアドレスを保存してください。上記のワンタイムログインリンクと違い、ログイン認証情報は含まれず、デスクトップを再起動してもアドレスは変わりません。","extra.notConfigured":"未設定","extra.issuesTitle":"固定エントリが準備できていない理由","extra.issue.config-missing":"固定エントリの設定がありません。","extra.issue.listen-host-invalid":"待ち受けアドレスは 127.0.0.1 のような単一の IP リテラルにする必要があります。","extra.issue.listen-host-wildcard":"待ち受けアドレスにワイルドカードアドレスは使用できません。","extra.issue.listen-port-invalid":"固定エントリのポートが未設定または無効です（1～65535 の範囲で指定してください）。","extra.issue.public-url-missing":"公開 HTTPS アドレスが設定されていません。","extra.issue.public-url-invalid":"公開アドレスが有効な URL ではありません。","extra.issue.public-url-not-https":"公開アドレスは https:// で始まる必要があります。","extra.issue.public-url-credentials":"公開アドレスにユーザー名やパスワードは含められません。","extra.issue.public-url-not-root":"公開アドレスはサイトのルートのみ対応しており、パス、クエリパラメーター、フラグメントは使用できません。","extra.issue.public-url-host-invalid":"公開アドレスにワイルドカードホスト、ループバックアドレス、未指定アドレスは使用できません。","extra.issue.cert-path-required":"証明書ファイルは絶対パスで設定する必要があります。","extra.issue.key-path-required":"秘密鍵ファイルは絶対パスで設定する必要があります。","extra.issue.advertised-read-failed":"公式の公開アドレスを読み取れませんでした：{detail}","extra.issue.advertised-mismatch":"公式の公開アドレス {advertisedUrl} が固定エントリ {publicUrl} と一致しません。デプロイ設定で web-runtime.publicUrl を設定してください。","extra.issue.trust-check-failed":"公式接続がこのアドレスを信頼しているか確認できませんでした：{detail}","extra.issue.authority-untrusted":"公式接続が {authority} を信頼していません。このアドレスを connection.trustedHosts に追加してください。","extra.issue.remote-service-missing":"公式リモート接続サービスがまだ読み込まれていません。","extra.issue.host-starting":"固定 HTTPS エントリを起動中です。","extra.issue.host-stopped":"固定 HTTPS エントリは停止しています。","extra.issue.host-not-listening":"固定 HTTPS エントリは待ち受けていません。","extra.issue.rpc-missing":"この DSH バージョンにはプラグイン状態の RPC インターフェースがありません。固定エントリの状態を取得できない場合があります。","extra.issue.rpc-register-failed":"固定エントリの状態インターフェースを登録できませんでした：{detail}","extra.issue.host-runtime-error":"固定エントリの実行時エラー：{detail}","extra.issue.tls-read-failed":"TLS 証明書または秘密鍵を読み取れませんでした：{detail}","extra.issue.tls-empty":"TLS 証明書または秘密鍵が空です。","extra.issue.tls-invalid":"TLS 証明書と秘密鍵が無効、または一致しません：{detail}","extra.issue.tls-parse-failed":"TLS 証明書を解析できませんでした：{detail}","extra.issue.tls-not-yet-valid":"TLS 証明書はまだ有効になっていません。","extra.issue.tls-expired":"TLS 証明書の有効期限が切れています。先に更新または交換してください。","extra.issue.tls-host-mismatch":"TLS 証明書は公開ドメイン {host} に対応していません。","extra.issue.port-in-use":"固定ポート {host}:{port} は既に使用されています。","extra.issue.listen-failed":"固定 HTTPS エントリを起動できませんでした：{detail}","extra.issue.host-status-failed":"プラグインの状態を読み取れませんでした。","close":"閉じる","extra.checks.lan":"LAN HTTP エントリが待受中","extra.lanAddress":"LAN HTTP アドレス","extra.lanHint":"同じ LAN 内のスマートフォンでこのアドレスを開き、ペアリング申請でログインします。QR コードとワンタイムリンクは公衆アドレスを指します。","extra.issue.lan-host-invalid":"LAN 待受アドレスは具体的な IPv4 リテラルのリストである必要があります。","extra.issue.lan-port-invalid":"LAN HTTP ポートが未設定または無効です（1–65535）。","extra.issue.lan-no-address":"利用可能なプライベート IPv4 LAN アドレスが見つかりません。","extra.issue.lan-host-conflict":"LAN アドレス {host} が固定エントリの待受アドレスと競合します。","extra.issue.lan-port-in-use":"LAN ポート {host}:{port} はすでに使用されています。","extra.issue.lan-listen-failed":"LAN HTTP エントリ {host} を開始できませんでした：{detail}","extra.issue.lan-authority-untrusted":"公式接続が LAN アドレス {authority} を信頼していません。展開設定を開いて保存し、信頼する Host を同期してください。","extra.issue.lan-starting":"LAN HTTP エントリを開始しています。","extra.issue.lan-runtime-error":"LAN HTTP エントリ {host} でエラーが発生しました：{detail}","extra.descriptionLanOnly":"LAN HTTP エントリのみ有効です。公開 HTTPS エントリは未設定です。","extra.status.readyLan":"LAN HTTP エントリが待受中です。同じ LAN 内からペアリング申請でログインできます。","config.sectionTitle":"詳細設定","config.sectionDescription":"公式リモート接続のログイン有効期間、QR コード、ポーリング、ペアリング制限、認証情報のバインドを調整します。","config.open":"リモート接続のパラメーターを編集","config.title":"リモート接続のパラメーター","config.subtitle":"保存すると設定ファイルに書き込み、リモート接続プラグインを再読み込みします。待機中の QR コードやペアリング申請は無効になります。","config.loading":"リモート接続のパラメーターを読み込み中…","config.retry":"再試行","config.save":"保存","config.saving":"保存中…","config.saved":"リモート接続のパラメーターを保存しました","config.unset":"未設定","config.defaultHint":"既定値：{value}","config.group.login":"ログインとデバイス","config.group.qr":"QR コードと更新","config.group.pairing":"ペアリング申請の制限","config.group.advanced":"詳細","config.field.cookieMaxAgeDays.label":"ログイン有効期間（日）","config.field.cookieMaxAgeDays.help":"リモートログインの認証情報が発行後に有効な日数。","config.field.browserLogout.label":"他のデバイスのリモートログアウトを許可","config.field.browserLogout.help":"ログイン済みのデバイスが、他のデバイスの QR コード・ペアリングログインを取り消せるかどうか。","config.option.revoke":"許可","config.option.none":"禁止","config.field.ticketLifetimeMs.label":"QR コードの有効期間（秒）","config.field.ticketLifetimeMs.help":"新しく作成したログイン用 QR コードが有効な時間。","config.field.pollIntervalMs.label":"QR コードの状態更新間隔（秒）","config.field.pollIntervalMs.help":"設定画面が QR コードの状態を確認する間隔。最小 0.1 秒。","config.field.logoutRealm.label":"認証情報バインド名（logoutRealm）","config.field.logoutRealm.help":"ホストの内部ポートが変わっても認証情報のバインドを保つための安定した名前。空欄なら設定しません。","config.field.logoutRealm.warning":"変更または空欄にすると、既存のスマートフォンのログインが無効になり、再スキャンや再ペアリングが必要になる場合があります。","config.field.logoutCloseTimeoutMs.label":"ログアウト時の接続終了待ち（秒）","config.field.logoutCloseTimeoutMs.help":"デバイスのログインを取り消す際、接続が閉じるのを待つ最大時間。","config.field.pairing.requestTtlMs.label":"ペアリング申請の有効期間（秒）","config.field.pairing.requestTtlMs.help":"承認後の受け取り再試行を含む、申請が有効な時間。ペアリングのポーリング間隔より大きくする必要があります。","config.field.pairing.maxRequests.label":"保持する申請の上限数","config.field.pairing.maxRequests.help":"処理待ちと、期限切れ前の終了済み申請を含む合計上限。","config.field.pairing.requestIntervalMs.label":"申請作成の最短間隔（秒）","config.field.pairing.requestIntervalMs.help":"すべての申請者で共有する最短の作成間隔。","config.field.pairing.pollIntervalMs.label":"ペアリング状態のポーリング間隔（秒）","config.field.pairing.pollIntervalMs.help":"申請側が状態を確認し、設定画面が一覧を更新する間隔。","config.field.pairing.requestTimeoutMs.label":"1 回のリクエストのタイムアウト（秒）","config.field.pairing.requestTimeoutMs.help":"レスポンスの読み取りを含む、ペアリング HTTP リクエスト 1 回のタイムアウト。","config.field.pairing.maxRetries.label":"失敗後の追加再試行回数","config.field.pairing.maxRetries.help":"ネットワーク、タイムアウト、レート制限、サーバーによる一時的な失敗の後の追加試行回数。","config.field.pairing.retryMaxDelayMs.label":"バックオフ待ちの上限（秒）","config.field.pairing.retryMaxDelayMs.help":"指数バックオフの最大待ち時間。ペアリングのポーリング間隔以上にする必要があります。","config.error.empty":"数値を入力してください。","config.error.number":"有効な数値を入力してください。","config.error.integer":"整数を入力してください。","config.error.range":"{min} から {max} の間の値を入力してください。","config.error.integerMin":"{min} 以上の整数を入力してください。","config.error.option":"有効なオプションを選択してください。","config.error.requestTtl":"申請の有効期間はペアリングのポーリング間隔より大きくする必要があります。","config.error.retryDelay":"バックオフ待ちの上限はペアリングのポーリング間隔以上にする必要があります。","config.error.unavailable":"この DSH 環境には設定編集インターフェースがないため、ここでリモート接続のパラメーターを変更できません。","config.error.rowMissing":"リモート接続の設定項目が見つかりません。","config.error.readFailed":"リモート接続設定を読み取れませんでした：{detail}","config.error.invalid":"要件を満たさない項目があります。確認してもう一度お試しください。","config.error.saveFailed":"リモート接続設定を保存できませんでした：{detail}","config.error.unknown":"設定リクエストに失敗しました：{detail}","config.confirm.title":"認証情報バインド名を変更しますか？","config.confirm.body":"認証情報バインド名を変更または空欄にすると、リモート認証情報のバインドが変わり、既存のスマートフォンのログインが無効になる場合があります。再スキャンまたは再ペアリングが必要になることがあります。保存しますか？","config.confirm.confirm":"保存する","deploy.sectionTitle":"デプロイと固定エントリ","deploy.sectionDescription":"公開アドレス、信頼するホスト、ローカル固定入口のポートと TLS 証明書を設定します。","deploy.open":"デプロイ設定を編集","deploy.title":"デプロイと固定エントリ","deploy.subtitle":"公式の公開アドレス、信頼するホスト、ローカル固定 HTTPS 入口のポートと証明書を管理します。","deploy.warning.sequence":"保存すると関連サービスが順に再読み込みされます。モバイル入口が一時的に利用できなくなり、ページは自動的に再接続します。","deploy.warning.access":"アドレス、信頼するホスト、ポート、証明書を誤るとモバイル入口に接続できなくなります。ポートやアドレスを変更したら、外部トンネルまたはポート転送も更新してください。新しい値が利用可能か先に確認してください。","deploy.warning.mismatch":"公式の公開アドレスとこのプラグインが保存しているアドレスが一致していません。保存すると両方をフォームのアドレスに統一します。","deploy.warning.trusted":"信頼するホストの一覧に公開アドレス {authority} が含まれていません。","deploy.group.address":"公開アドレスと信頼","deploy.group.entry":"ローカル固定入口","deploy.field.publicUrl.label":"公開アドレス（publicUrl）","deploy.field.publicUrl.help":"モバイルで使用する HTTPS サイトのルート（例 https://phone.example.com/）。保存すると公式の公開アドレスとこのプラグインのアドレスを同時に更新します。","deploy.field.trustedHosts.label":"信頼するホスト（trustedHosts）","deploy.field.trustedHosts.help":"1 行に host または host:port を 1 つ。公開アドレスのホストを含める必要があります。ポートなしのホスト名は任意のポートを信頼します。既定以外のポートは host:port と書きます。スキーム、パス、認証情報、ワイルドカードは不可です。","deploy.field.listenPort.label":"固定入口ポート（listenPort）","deploy.field.listenPort.help":"ローカル固定 HTTPS 入口のポート（1～65535）。ポートのみを変更し、リッスンアドレスは変更しません。","deploy.field.certFile.label":"TLS 証明書ファイル（certFile）","deploy.field.certFile.help":"証明書チェーンの絶対パス。公開ホスト名をカバーし、中間証明書を含める必要があります。","deploy.field.keyFile.label":"TLS 秘密鍵ファイル（keyFile）","deploy.field.keyFile.help":"証明書に対応する秘密鍵の絶対パス。ローカルでのみ読み込み、内容は表示しません。","deploy.saved":"デプロイと固定入口を保存しました","deploy.error.required":"必須項目です。","deploy.error.publicUrl":"HTTPS のサイトルートを入力してください。パス、クエリ、認証情報、ワイルドカード、ループバックホストは使用できません。","deploy.error.trustedHost":"1 行に host または host:port を入力してください。スキーム、パス、認証情報、ワイルドカードは使用できません。","deploy.error.trustedMissing":"信頼するホストの一覧に公開アドレスの {authority} を含める必要があります。","deploy.error.port":"ポートは 1 から 65535 の整数で入力してください。","deploy.error.unavailable":"この DSH ランタイムには設定エディタがないため、ここでデプロイ設定を変更できません。","deploy.error.readFailed":"デプロイ設定を読み込めません：{detail}","deploy.error.saveFailed":"デプロイ設定を保存できません：{detail}","deploy.error.invalid":"デプロイ設定が無効です：{detail}","deploy.error.unknown":"デプロイ設定のリクエストに失敗しました：{detail}","deploy.error.rowMissing":"{row} に対応する設定項目が見つかりません。","deploy.error.applyFailed":"{row} を更新できません：{detail}","deploy.error.verifyFailed":"{row} の反映を確認できませんでした。設定を開き直して確認してください。","deploy.error.partial":"一部の設定が反映済みの可能性がありますが、後続の手順が失敗しました：{detail}。設定を開き直して現在の値を確認してください。","deploy.row.connection":"信頼するホスト","deploy.row.webRuntime":"公開アドレス","deploy.row.plugin":"ローカル固定入口","deploy.group.lan":"LAN アクセス","deploy.field.lanAccess.label":"LAN HTTP アクセスを許可","deploy.field.lanAccess.help":"この PC のプライベート LAN IPv4 アドレスで平文 HTTP エントリを開始します（既定のポートは 3091、または固定エントリと同じ）。証明書は不要です。LAN のみで使用する場合は、公開 URL・信頼する Host・証明書/秘密鍵の欄を空にして保存してください。信頼できる LAN でのみ使用し、スマートフォンからはペアリング申請でログインします。","deploy.warning.lan":"LAN HTTP は暗号化されません。ペアリングコードとセッション Cookie が LAN 上を平文で流れます。信頼できるネットワークでのみ有効にしてください。","deploy.lan.addresses":"LAN アドレス：{urls}","deploy.error.lanNoAddress":"この PC のプライベート IPv4 LAN アドレスが見つからないため、LAN HTTP を有効にできません。","device.title":"デバイス管理","device.list":"デバイス一覧","device.order":"現在のデバイスを確認できた場合は最初に表示し、ほかは最終ログインの新しい順に並べます。記録のないデバイスは最後に表示します。","device.loading":"デバイス一覧を読み込み中","device.loadFailed":"デバイス一覧を読み込めませんでした","device.reload":"再読み込み","device.current":"このデバイス","device.phone":"モバイルデバイス","device.desktop":"デスクトップクライアント","device.browser":"ブラウザー","device.unknownDevice":"不明なデバイス","device.browserOnPlatform":"{platform} の {browser}","device.kindOnPlatform":"{platform} の{kind}","device.recent":"最終ログイン","device.live":"オンライン","device.pairing":"ペアリング中","device.waitingForConnection":"接続待ち","device.disconnected":"オフライン","device.unknownPresence":"接続状態不明","device.logout":"ログアウト","device.confirm.logout":"{name} でログアウトしますか？","device.impact.logout":"ログアウト後、このデバイスが接続するには再度ログインする必要があります。","device.actionFor":"{name}：{action}","device.logout.completed":"{name} に関連するログインを終了しました","device.logout.partial":"{name} の一部のログインのみ終了しました","device.logout.failed":"{name} のすべてのログインを終了できませんでした","device.logout.unknown":"{name} のログアウト結果を確認できませんでした","device.logout.not-found":"{name} はデバイス一覧にありません","device.logout.in-progress":"{name} ではログアウト処理中です","device.logout.no-known-issuer":"{name} に関連するログインが見つかりません","device.logout.unsupported":"{name} はリモートログアウトに対応していません","device.logout.current-device":"別のデバイスから {name} をログアウトしてください","device.logout.device-required":"{name} をログアウトするには現在のブラウザーの識別が必要です"},"es":{"pairing.sourceIp":"IP de origen","pairing.sourceIpUnknown":"Desconocida","pairing.title":"Solicitudes de vinculación","pairing.description":"Abra esta aplicación en el otro dispositivo y solicite la vinculación. Compare los códigos antes de aprobar.","pairing.permission":"La aprobación concede a ese navegador acceso completo a esta aplicación, incluida la capacidad de aprobar otros dispositivos.","pairing.code":"Código de vinculación","pairing.approve":"Aprobar","pairing.deny":"Rechazar","pairing.retry":"Reintentar","pairing.loading":"Cargando solicitudes de vinculación","pairing.readFailed":"No se pudieron cargar las solicitudes. Reintente para actualizar la lista.","pairing.approved":"Solicitud aprobada","pairing.denied":"Solicitud rechazada","pairing.unavailable":"Esta solicitud ya no está pendiente de aprobación","pairing.failed":"No se pudo confirmar su decisión. Actualice la lista antes de reintentar.","title":"Conexión remota","qrTitle":"Inicio de sesión con QR","addressTitle":"Dirección de acceso","addressDescription":"Usa los métodos siguientes para iniciar sesión en DeepSeek Harness desde otro dispositivo.","copyLink":"Copiar enlace","linkWarningTitle":"Mantén este enlace privado","linkWarning":"Este enlace contiene credenciales de inicio de sesión; cualquiera que pueda acceder a esta dirección puede usarlo para iniciar sesión. Envíalo solo a tus propios dispositivos y no lo publiques. Reiniciar el servidor invalida el enlace.","linkCopied":"Enlace copiado","copyFailed":"No se pudo copiar el enlace. Revisa los permisos del portapapeles y reinténtalo.","generate":"Crear código QR","regenerate":"Volver a generar","cancel":"Cancelar","retry":"Reintentar","qr":"Código QR de inicio de sesión de un solo uso","warningTitle":"No compartas este código","warning":"Cualquiera que tenga este código puede iniciar sesión hasta que se use o caduque. No lo compartas.","httpWarning":"HTTP envía las credenciales sin cifrar. Úsalo solo en una red de confianza.","expires":"Caduca en {seconds} s","used":"Código utilizado. Comprueba en tu teléfono si has iniciado sesión.","expired":"Este código ha caducado. Crea otro para iniciar sesión.","replaced":"Otro código ha sustituido a este. Crea uno nuevo para continuar.","loading":"Cargando conexión remota","creating":"Creando código de inicio de sesión","cancelling":"Cancelando código de inicio de sesión","unreachable-host":"Esta dirección no permite iniciar sesión desde otro dispositivo; configura una dirección accesible, como una dirección LAN accesible o una dirección pública o de VPN ya configurada.","untrusted-host":"Añade esta dirección a los hosts de confianza del Host antes de usar cualquiera de los dos métodos de inicio de sesión.","loadFailed":"No se pudo cargar la configuración de conexión remota. Reinténtalo.","createFailed":"No se pudo confirmar la creación. Puede que aún haya un código válido; al crear otro se sustituirá.","cancelFailed":"No se pudo confirmar la cancelación. Este código puede seguir funcionando; vuelve a cancelarlo.","statusFailed":"No se pudo confirmar el estado del código. Puede seguir funcionando; reinténtalo o cancélalo.","extra.title":"Entrada fija","extra.description":"Esta entrada conserva la misma dirección tras reiniciar. El inicio de sesión con QR, la vinculación y la gestión de dispositivos de arriba usan la conexión remota oficial.","extra.status.ready":"La entrada HTTPS fija está escuchando. El inicio de sesión con QR, la vinculación y la gestión de dispositivos están disponibles.","extra.status.notReady":"La entrada fija aún no está lista. Revisa los elementos de abajo; la aplicación de escritorio sigue funcionando.","extra.status.checking":"Comprobando la entrada fija…","extra.recheck":"Volver a comprobar","extra.checksLabel":"Comprobaciones de la entrada","extra.checks.listening":"Entrada fija escuchando","extra.checks.advertisedUrl":"La dirección oficial coincide","extra.checks.trusted":"La conexión oficial confía en la dirección","extra.checks.remoteConnection":"Conexión remota oficial cargada","extra.checks.tls":"Certificado TLS","extra.check.ready":"Listo","extra.check.pending":"Comprobando","extra.check.attention":"Requiere atención","extra.address":"Dirección permanente","extra.copyAddress":"Copiar dirección","extra.addressCopied":"Dirección copiada","extra.copyAddressFailed":"No se pudo copiar la dirección. Comprueba los permisos del portapapeles e inténtalo de nuevo.","extra.copyAddressHint":"Guarda esta dirección para futuras visitas. A diferencia del enlace de inicio de sesión de un solo uso de arriba, no contiene credenciales y no cambia al reiniciar la aplicación de escritorio.","extra.notConfigured":"Sin configurar","extra.issuesTitle":"Por qué la entrada fija no está lista","extra.issue.config-missing":"Falta la configuración de la entrada fija.","extra.issue.listen-host-invalid":"La dirección de escucha debe ser un único literal IP, como 127.0.0.1.","extra.issue.listen-host-wildcard":"La dirección de escucha no puede ser una dirección comodín.","extra.issue.listen-port-invalid":"El puerto de la entrada fija falta o no es válido (debe estar entre 1 y 65535).","extra.issue.public-url-missing":"La dirección HTTPS pública no está configurada.","extra.issue.public-url-invalid":"La dirección pública no es una URL válida.","extra.issue.public-url-not-https":"La dirección pública debe empezar por https://.","extra.issue.public-url-credentials":"La dirección pública no puede contener un nombre de usuario ni una contraseña.","extra.issue.public-url-not-root":"La dirección pública debe ser la raíz del sitio; no se admiten rutas, parámetros de consulta ni fragmentos.","extra.issue.public-url-host-invalid":"La dirección pública no puede usar un host comodín, una dirección de bucle local ni una dirección sin especificar.","extra.issue.cert-path-required":"El archivo del certificado debe configurarse con una ruta absoluta.","extra.issue.key-path-required":"El archivo de la clave privada debe configurarse con una ruta absoluta.","extra.issue.advertised-read-failed":"No se pudo leer la dirección oficial publicada: {detail}","extra.issue.advertised-mismatch":"La dirección oficial publicada {advertisedUrl} no coincide con la entrada fija {publicUrl}; configura web-runtime.publicUrl en la configuración de despliegue.","extra.issue.trust-check-failed":"No se pudo comprobar si la conexión oficial confía en esta dirección: {detail}","extra.issue.authority-untrusted":"La conexión oficial no confía en {authority}; añade esta dirección a connection.trustedHosts.","extra.issue.remote-service-missing":"El servicio oficial de conexión remota no se ha cargado.","extra.issue.host-starting":"La entrada HTTPS fija se está iniciando.","extra.issue.host-stopped":"La entrada HTTPS fija se ha detenido.","extra.issue.host-not-listening":"La entrada HTTPS fija no está escuchando.","extra.issue.rpc-missing":"Esta versión de DSH no tiene la interfaz RPC de estado del complemento; es posible que el estado de la entrada fija no esté disponible.","extra.issue.rpc-register-failed":"No se pudo registrar la interfaz de estado de la entrada fija: {detail}","extra.issue.host-runtime-error":"Error de ejecución de la entrada fija: {detail}","extra.issue.tls-read-failed":"No se pudo leer el certificado TLS o la clave privada: {detail}","extra.issue.tls-empty":"El certificado TLS o la clave privada están vacíos.","extra.issue.tls-invalid":"El certificado TLS y la clave privada no son válidos o no coinciden: {detail}","extra.issue.tls-parse-failed":"No se pudo analizar el certificado TLS: {detail}","extra.issue.tls-not-yet-valid":"El certificado TLS aún no es válido.","extra.issue.tls-expired":"El certificado TLS ha caducado; renuévalo o sustitúyelo primero.","extra.issue.tls-host-mismatch":"El certificado TLS no cubre el dominio público {host}.","extra.issue.port-in-use":"El puerto fijo {host}:{port} ya está en uso.","extra.issue.listen-failed":"No se pudo iniciar la entrada HTTPS fija: {detail}","extra.issue.host-status-failed":"No se pudo leer el estado del complemento.","close":"Cerrar","extra.checks.lan":"Entrada HTTP de LAN escuchando","extra.lanAddress":"Direcciones HTTP de LAN","extra.lanHint":"En la misma LAN, abre esta dirección e inicia sesión con una solicitud de emparejamiento. Los códigos QR y los enlaces de un solo uso siguen apuntando a la dirección pública.","extra.issue.lan-host-invalid":"Las direcciones de escucha de LAN deben ser una lista de literales IPv4 concretos.","extra.issue.lan-port-invalid":"El puerto HTTP de LAN falta o no es válido (1–65535).","extra.issue.lan-no-address":"No se detectó ninguna dirección IPv4 privada de LAN.","extra.issue.lan-host-conflict":"La dirección de LAN {host} entra en conflicto con la dirección de escucha de la entrada fija.","extra.issue.lan-port-in-use":"El puerto de LAN {host}:{port} ya está en uso.","extra.issue.lan-listen-failed":"No se pudo iniciar la entrada HTTP de LAN en {host}: {detail}","extra.issue.lan-authority-untrusted":"La conexión oficial no confía en la dirección de LAN {authority}; vuelve a abrir y guardar los ajustes de despliegue para sincronizar los hosts de confianza.","extra.issue.lan-starting":"La entrada HTTP de LAN se está iniciando.","extra.issue.lan-runtime-error":"Error en la entrada HTTP de LAN en {host}: {detail}","extra.descriptionLanOnly":"Solo está activada la entrada HTTP de LAN; la entrada HTTPS pública no está configurada.","extra.status.readyLan":"La entrada HTTP de LAN está escuchando. Puedes iniciar sesión desde la misma LAN con una solicitud de emparejamiento.","config.sectionTitle":"Configuración avanzada","config.sectionDescription":"Ajusta la vigencia del inicio de sesión, el código QR, el sondeo, los límites de vinculación y el nombre de credenciales de la conexión remota oficial.","config.open":"Editar parámetros de conexión remota","config.title":"Parámetros de conexión remota","config.subtitle":"Al guardar se escribe el archivo de configuración y se recarga el complemento de conexión remota; los códigos QR y las solicitudes de vinculación pendientes quedarán invalidados.","config.loading":"Cargando parámetros de conexión remota…","config.retry":"Reintentar","config.save":"Guardar","config.saving":"Guardando…","config.saved":"Parámetros de conexión remota guardados","config.unset":"Sin definir","config.defaultHint":"Predeterminado: {value}","config.group.login":"Inicio de sesión y dispositivos","config.group.qr":"Código QR y sondeo","config.group.pairing":"Límites de vinculación","config.group.advanced":"Avanzado","config.field.cookieMaxAgeDays.label":"Vigencia del inicio de sesión (días)","config.field.cookieMaxAgeDays.help":"Días que una credencial de inicio de sesión remoto sigue siendo válida desde su emisión.","config.field.browserLogout.label":"Permitir cierre remoto de sesión en otros dispositivos","config.field.browserLogout.help":"Indica si un dispositivo con sesión iniciada puede revocar el inicio de sesión por QR o vinculación de otros dispositivos.","config.option.revoke":"Permitir","config.option.none":"Bloquear","config.field.ticketLifetimeMs.label":"Vigencia del código QR (segundos)","config.field.ticketLifetimeMs.help":"Tiempo que un código QR de inicio de sesión recién creado permanece válido.","config.field.pollIntervalMs.label":"Intervalo de consulta del estado del QR (segundos)","config.field.pollIntervalMs.help":"Intervalo con el que el panel de ajustes consulta el estado del código QR. Mínimo 0,1 segundos.","config.field.logoutRealm.label":"Nombre de vinculación de credenciales (logoutRealm)","config.field.logoutRealm.help":"Nombre estable para conservar la vinculación de credenciales cuando cambia el puerto interno del host. Déjalo vacío para no definirlo.","config.field.logoutRealm.warning":"Cambiarlo o dejarlo vacío puede invalidar los inicios de sesión actuales del móvil y obligar a escanear o vincular de nuevo.","config.field.logoutCloseTimeoutMs.label":"Espera de cierre de conexiones al cerrar sesión (segundos)","config.field.logoutCloseTimeoutMs.help":"Tiempo máximo que se espera a que se cierren las conexiones del dispositivo al revocar su inicio de sesión.","config.field.pairing.requestTtlMs.label":"Vigencia de la solicitud de vinculación (segundos)","config.field.pairing.requestTtlMs.help":"Tiempo que una solicitud permanece válida, incluidas las reintentos de entrega tras aprobarla. Debe ser mayor que el intervalo de sondeo de vinculación.","config.field.pairing.maxRequests.label":"Límite de solicitudes conservadas","config.field.pairing.maxRequests.help":"Máximo de solicitudes de vinculación conservadas, incluidas las finalizadas hasta que caducan.","config.field.pairing.requestIntervalMs.label":"Intervalo mínimo entre solicitudes (segundos)","config.field.pairing.requestIntervalMs.help":"Intervalo mínimo entre nuevas solicitudes de vinculación para todos los solicitantes.","config.field.pairing.pollIntervalMs.label":"Intervalo de sondeo del estado de vinculación (segundos)","config.field.pairing.pollIntervalMs.help":"Intervalo con el que la app solicitante consulta el estado y el panel de ajustes actualiza la lista.","config.field.pairing.requestTimeoutMs.label":"Tiempo de espera de una solicitud (segundos)","config.field.pairing.requestTimeoutMs.help":"Tiempo de espera de una petición HTTP de vinculación, incluida la lectura de la respuesta.","config.field.pairing.maxRetries.label":"Reintentos adicionales tras un fallo","config.field.pairing.maxRetries.help":"Intentos adicionales tras fallos temporales de red, tiempo de espera, límite de peticiones o servidor.","config.field.pairing.retryMaxDelayMs.label":"Espera máxima del backoff (segundos)","config.field.pairing.retryMaxDelayMs.help":"Espera máxima del backoff exponencial. No puede ser menor que el intervalo de sondeo de vinculación.","config.error.empty":"Introduce un valor.","config.error.number":"Introduce un número válido.","config.error.integer":"Introduce un número entero.","config.error.range":"Introduce un valor entre {min} y {max}.","config.error.integerMin":"Introduce un número entero de al menos {min}.","config.error.option":"Elige una opción válida.","config.error.requestTtl":"La vigencia de la solicitud debe ser mayor que el intervalo de sondeo de vinculación.","config.error.retryDelay":"La espera máxima del backoff no puede ser menor que el intervalo de sondeo de vinculación.","config.error.unavailable":"Este entorno de DSH no ofrece el editor de configuración, por lo que no se pueden editar aquí los parámetros de conexión remota.","config.error.rowMissing":"Falta la configuración de conexión remota.","config.error.readFailed":"No se pudo leer la configuración de conexión remota: {detail}","config.error.invalid":"Hay campos no válidos. Revísalos e inténtalo de nuevo.","config.error.saveFailed":"No se pudo guardar la configuración de conexión remota: {detail}","config.error.unknown":"Falló la solicitud de configuración: {detail}","config.confirm.title":"¿Cambiar el nombre de vinculación de credenciales?","config.confirm.body":"Cambiar o vaciar el nombre de vinculación de credenciales modifica la vinculación de las credenciales remotas; es posible que los inicios de sesión actuales del móvil dejen de funcionar y haya que escanear o vincular de nuevo. ¿Guardar de todos modos?","config.confirm.confirm":"Guardar de todos modos","deploy.sectionTitle":"Despliegue y entrada fija","deploy.sectionDescription":"Configura la dirección pública, los hosts de confianza y el puerto y los certificados TLS de la entrada fija local.","deploy.open":"Editar parámetros de despliegue","deploy.title":"Despliegue y entrada fija","deploy.subtitle":"Gestiona la dirección pública oficial, los hosts de confianza y el puerto y los certificados de la entrada HTTPS fija local.","deploy.warning.sequence":"Al guardar se recargan los servicios relacionados en secuencia; la entrada móvil puede no estar disponible brevemente y la página se reconectará automáticamente.","deploy.warning.access":"Una dirección, lista de hosts, puerto o certificado incorrectos pueden dejar inaccesible la entrada móvil. Si cambias el puerto o la dirección, actualiza también el túnel o la redirección de puertos externa. Confirma primero que los nuevos valores funcionan.","deploy.warning.mismatch":"La dirección pública oficial y la dirección guardada por este complemento no coinciden. Al guardar se unificarán ambas con la dirección del formulario.","deploy.warning.trusted":"La lista de hosts de confianza no incluye actualmente la dirección pública {authority}.","deploy.group.address":"Dirección pública y confianza","deploy.group.entry":"Entrada fija local","deploy.field.publicUrl.label":"Dirección pública (publicUrl)","deploy.field.publicUrl.help":"Raíz HTTPS del sitio usada por los móviles, por ejemplo https://phone.example.com/. Al guardar se actualizan tanto la dirección pública oficial como la dirección de este complemento.","deploy.field.trustedHosts.label":"Hosts de confianza (trustedHosts)","deploy.field.trustedHosts.help":"Un host o host:port por línea; debe incluir la dirección pública anterior. Un nombre de host sin puerto confía en ese host en cualquier puerto; los puertos no predeterminados usan host:port. Sin esquemas, rutas, credenciales ni comodines.","deploy.field.listenPort.label":"Puerto de entrada fija (listenPort)","deploy.field.listenPort.help":"Puerto de la entrada HTTPS fija local, de 1 a 65535. Solo cambia el puerto; la dirección de escucha no cambia.","deploy.field.certFile.label":"Archivo de certificado TLS (certFile)","deploy.field.certFile.help":"Ruta absoluta de la cadena de certificados. Debe cubrir el hostname público e incluir los certificados intermedios.","deploy.field.keyFile.label":"Archivo de clave privada TLS (keyFile)","deploy.field.keyFile.help":"Ruta absoluta de la clave privada que coincide con el certificado. Solo se lee en local; su contenido nunca se muestra aquí.","deploy.saved":"Despliegue y entrada fija guardados","deploy.error.required":"Este campo es obligatorio.","deploy.error.publicUrl":"Introduce una raíz HTTPS sin rutas, parámetros, credenciales, comodines ni hosts de loopback.","deploy.error.trustedHost":"Introduce un host o host:port por línea sin esquemas, rutas, credenciales ni comodines.","deploy.error.trustedMissing":"La lista de hosts de confianza debe incluir {authority} para la dirección pública.","deploy.error.port":"El puerto debe ser un entero entre 1 y 65535.","deploy.error.unavailable":"Este entorno de DSH no ofrece un editor de configuración, por lo que no se pueden cambiar aquí los parámetros de despliegue.","deploy.error.readFailed":"No se pudo leer la configuración de despliegue: {detail}","deploy.error.saveFailed":"No se pudo guardar la configuración de despliegue: {detail}","deploy.error.invalid":"La configuración de despliegue no es válida: {detail}","deploy.error.unknown":"Falló la solicitud de configuración de despliegue: {detail}","deploy.error.rowMissing":"Falta la entrada de configuración para {row}.","deploy.error.applyFailed":"No se pudo actualizar {row}: {detail}","deploy.error.verifyFailed":"No se pudo confirmar que {row} se aplicara. Vuelve a abrir la configuración para comprobarlo.","deploy.error.partial":"Es posible que algunos ajustes ya estén activos, pero falló un paso posterior: {detail}. Vuelve a abrir la configuración para revisar los valores actuales.","deploy.row.connection":"hosts de confianza","deploy.row.webRuntime":"dirección pública","deploy.row.plugin":"entrada fija local","deploy.group.lan":"Acceso a la LAN","deploy.field.lanAccess.label":"Permitir acceso HTTP por LAN","deploy.field.lanAccess.help":"Inicia una entrada HTTP sin cifrar en las direcciones IPv4 privadas de la LAN de este equipo (puerto predeterminado 3091 o el mismo que la entrada fija). No requiere certificado. Para usar solo la LAN, borra la URL pública, los hosts de confianza y los campos de certificado/clave y guarda. Úsalo solo en una LAN de confianza; el teléfono inicia sesión mediante solicitud de emparejamiento.","deploy.warning.lan":"La LAN HTTP no está cifrada: los códigos de emparejamiento y la cookie de sesión viajan en claro por la red local. Actívalo solo en redes de confianza.","deploy.lan.addresses":"Direcciones de LAN: {urls}","deploy.error.lanNoAddress":"No se detectó ninguna dirección IPv4 privada de LAN en este equipo; no se puede activar el acceso HTTP por LAN.","device.title":"Gestión de dispositivos","device.list":"Dispositivos","device.order":"El dispositivo actual aparece primero si se ha identificado. Los demás se ordenan por inicio de sesión más reciente. Los que no tienen registro aparecen al final.","device.loading":"Cargando dispositivos","device.loadFailed":"No se pudieron cargar los dispositivos","device.reload":"Volver a cargar","device.current":"Este dispositivo","device.phone":"Dispositivo móvil","device.desktop":"Cliente de escritorio","device.browser":"Navegador","device.unknownDevice":"Dispositivo desconocido","device.browserOnPlatform":"{browser} en {platform}","device.kindOnPlatform":"{kind} en {platform}","device.recent":"Último inicio de sesión","device.live":"En línea","device.pairing":"Emparejando","device.waitingForConnection":"Esperando conexión","device.disconnected":"Sin conexión","device.unknownPresence":"Conexión desconocida","device.logout":"Cerrar sesión","device.confirm.logout":"¿Cerrar sesión en {name}?","device.impact.logout":"Este dispositivo tendrá que volver a iniciar sesión para conectarse.","device.actionFor":"{action} · {name}","device.logout.completed":"Se cerraron las sesiones asociadas a {name}","device.logout.partial":"Solo se cerraron algunas sesiones de {name}","device.logout.failed":"No se pudieron cerrar todas las sesiones de {name}","device.logout.unknown":"No se pudo confirmar el cierre de sesión en {name}","device.logout.not-found":"{name} ya no aparece en la lista de dispositivos","device.logout.in-progress":"Ya se está cerrando la sesión en {name}","device.logout.no-known-issuer":"No se encontraron sesiones asociadas a {name}","device.logout.unsupported":"{name} no admite el cierre de sesión remoto","device.logout.current-device":"Usa otro dispositivo para cerrar sesión en {name}","device.logout.device-required":"Para cerrar sesión en {name}, primero se debe reconocer este navegador"},"fr":{"pairing.sourceIp":"IP source","pairing.sourceIpUnknown":"Inconnue","pairing.title":"Demandes d’association","pairing.description":"Ouvrez cette application sur l’autre appareil et demandez une association. Comparez les codes avant d’approuver.","pairing.permission":"L’approbation donne à ce navigateur un accès complet à cette application, y compris la possibilité d’approuver d’autres appareils.","pairing.code":"Code d’association","pairing.approve":"Approuver","pairing.deny":"Refuser","pairing.retry":"Réessayer","pairing.loading":"Chargement des demandes d’association","pairing.readFailed":"Impossible de charger les demandes. Réessayez pour actualiser la liste.","pairing.approved":"Demande approuvée","pairing.denied":"Demande refusée","pairing.unavailable":"Cette demande n’est plus en attente d’approbation","pairing.failed":"Impossible de confirmer votre décision. Actualisez la liste avant de réessayer.","title":"Connexion à distance","qrTitle":"Connexion par code QR","addressTitle":"Adresse d’accès","addressDescription":"Utilisez les méthodes ci-dessous pour vous connecter à DeepSeek Harness depuis un autre appareil.","copyLink":"Copier le lien","linkWarningTitle":"Gardez ce lien confidentiel","linkWarning":"Ce lien contient des identifiants de connexion ; toute personne pouvant accéder à cette adresse peut l’utiliser pour se connecter. Envoyez-le uniquement à vos propres appareils et ne le publiez pas. Redémarrer le serveur invalide le lien.","linkCopied":"Lien copié","copyFailed":"Impossible de copier le lien. Vérifiez les autorisations du presse-papiers et réessayez.","generate":"Créer un code QR","regenerate":"Régénérer","cancel":"Annuler","retry":"Réessayer","qr":"Code QR de connexion à usage unique","warningTitle":"Gardez ce code confidentiel","warning":"Toute personne disposant de ce code peut se connecter tant qu’il n’a pas été utilisé ou n’a pas expiré. Ne le partagez pas.","httpWarning":"HTTP transmet les identifiants sans chiffrement. Utilisez uniquement un réseau de confiance.","expires":"Expire dans {seconds} s","used":"Code utilisé. Vérifiez la connexion sur votre téléphone.","expired":"Ce code a expiré. Créez-en un autre pour vous connecter.","replaced":"Un autre code a remplacé celui-ci. Créez un nouveau code pour continuer.","loading":"Chargement de la connexion à distance","creating":"Création du code de connexion","cancelling":"Annulation du code de connexion","unreachable-host":"Cette adresse ne permet pas de se connecter depuis un autre appareil ; configurez une adresse accessible, comme une adresse LAN accessible ou une adresse publique ou VPN déjà configurée.","untrusted-host":"Ajoutez cette adresse aux hôtes de confiance du Host avant d’utiliser l’une ou l’autre des méthodes de connexion.","loadFailed":"Impossible de charger les paramètres de connexion à distance. Réessayez.","createFailed":"La création du code n’a pas pu être confirmée. Un code peut encore être valide ; en créer un nouveau le remplacera.","cancelFailed":"L’annulation n’a pas pu être confirmée. Ce code peut encore fonctionner ; réessayez de l’annuler.","statusFailed":"L’état du code n’a pas pu être confirmé. Il peut encore fonctionner ; réessayez ou annulez-le.","extra.title":"Entrée fixe","extra.description":"Cette entrée conserve la même adresse après chaque redémarrage. La connexion par code QR, la demande d’association et la gestion des appareils ci-dessus utilisent la connexion à distance officielle.","extra.status.ready":"L’entrée HTTPS fixe est à l’écoute. La connexion par code QR, l’association et la gestion des appareils sont disponibles.","extra.status.notReady":"L’entrée fixe n’est pas encore prête. Vérifiez les éléments ci-dessous ; l’application de bureau reste utilisable.","extra.status.checking":"Vérification de l’entrée fixe…","extra.recheck":"Vérifier à nouveau","extra.checksLabel":"Contrôles de l’entrée","extra.checks.listening":"Entrée fixe en écoute","extra.checks.advertisedUrl":"L’adresse officielle correspond","extra.checks.trusted":"Adresse approuvée par la connexion officielle","extra.checks.remoteConnection":"Connexion à distance officielle chargée","extra.checks.tls":"Certificat TLS","extra.check.ready":"Prêt","extra.check.pending":"Vérification…","extra.check.attention":"Action requise","extra.address":"Adresse permanente","extra.copyAddress":"Copier l’adresse","extra.addressCopied":"Adresse copiée","extra.copyAddressFailed":"Impossible de copier l’adresse. Vérifiez les autorisations du presse-papiers et réessayez.","extra.copyAddressHint":"Enregistrez cette adresse pour vos prochaines visites. Contrairement au lien de connexion à usage unique ci-dessus, elle ne contient aucun identifiant et ne change pas au redémarrage de l’application de bureau.","extra.notConfigured":"Non configurée","extra.issuesTitle":"Pourquoi l’entrée fixe n’est pas prête","extra.issue.config-missing":"La configuration de l’entrée fixe est manquante.","extra.issue.listen-host-invalid":"L’adresse d’écoute doit être un littéral IP unique, par exemple 127.0.0.1.","extra.issue.listen-host-wildcard":"L’adresse d’écoute ne peut pas être une adresse générique.","extra.issue.listen-port-invalid":"Le port de l’entrée fixe est manquant ou non valide (il doit être compris entre 1 et 65535).","extra.issue.public-url-missing":"L’adresse HTTPS publique n’est pas configurée.","extra.issue.public-url-invalid":"L’adresse publique n’est pas une URL valide.","extra.issue.public-url-not-https":"L’adresse publique doit commencer par https://.","extra.issue.public-url-credentials":"L’adresse publique ne peut pas contenir de nom d’utilisateur ni de mot de passe.","extra.issue.public-url-not-root":"L’adresse publique doit être la racine du site ; les chemins, paramètres de requête et fragments ne sont pas pris en charge.","extra.issue.public-url-host-invalid":"L’adresse publique ne peut pas utiliser un hôte générique, une adresse de bouclage ou une adresse non spécifiée.","extra.issue.cert-path-required":"Le fichier du certificat doit être configuré avec un chemin absolu.","extra.issue.key-path-required":"Le fichier de la clé privée doit être configuré avec un chemin absolu.","extra.issue.advertised-read-failed":"Impossible de lire l’adresse officielle publiée : {detail}","extra.issue.advertised-mismatch":"L’adresse officielle publiée {advertisedUrl} ne correspond pas à l’entrée fixe {publicUrl} ; définissez web-runtime.publicUrl dans la configuration de déploiement.","extra.issue.trust-check-failed":"Impossible de vérifier si la connexion officielle approuve cette adresse : {detail}","extra.issue.authority-untrusted":"La connexion officielle n’approuve pas {authority} ; ajoutez cette adresse à connection.trustedHosts.","extra.issue.remote-service-missing":"Le service de connexion à distance officiel n’est pas chargé.","extra.issue.host-starting":"L’entrée HTTPS fixe démarre.","extra.issue.host-stopped":"L’entrée HTTPS fixe est arrêtée.","extra.issue.host-not-listening":"L’entrée HTTPS fixe n’est pas à l’écoute.","extra.issue.rpc-missing":"Cette version de DSH ne dispose pas de l’interface RPC d’état du greffon ; l’état de l’entrée fixe peut être indisponible.","extra.issue.rpc-register-failed":"Impossible d’enregistrer l’interface d’état de l’entrée fixe : {detail}","extra.issue.host-runtime-error":"Erreur d’exécution de l’entrée fixe : {detail}","extra.issue.tls-read-failed":"Impossible de lire le certificat TLS ou la clé privée : {detail}","extra.issue.tls-empty":"Le certificat TLS ou la clé privée est vide.","extra.issue.tls-invalid":"Le certificat TLS et la clé privée sont invalides ou ne correspondent pas : {detail}","extra.issue.tls-parse-failed":"Impossible d’analyser le certificat TLS : {detail}","extra.issue.tls-not-yet-valid":"Le certificat TLS n’est pas encore valide.","extra.issue.tls-expired":"Le certificat TLS a expiré ; renouvelez-le ou remplacez-le d’abord.","extra.issue.tls-host-mismatch":"Le certificat TLS ne couvre pas le domaine public {host}.","extra.issue.port-in-use":"Le port fixe {host}:{port} est déjà utilisé.","extra.issue.listen-failed":"Impossible de démarrer l’entrée HTTPS fixe : {detail}","extra.issue.host-status-failed":"Impossible de lire l’état du greffon.","close":"Fermer","extra.checks.lan":"Entrée HTTP LAN en écoute","extra.lanAddress":"Adresses HTTP LAN","extra.lanHint":"Depuis le même LAN, ouvrez cette adresse et connectez-vous avec une demande d’appairage. Les QR codes et les liens à usage unique pointent toujours vers l’adresse publique.","extra.issue.lan-host-invalid":"Les adresses d’écoute LAN doivent être une liste d’adresses IPv4 littérales concrètes.","extra.issue.lan-port-invalid":"Le port HTTP LAN est manquant ou invalide (1–65535).","extra.issue.lan-no-address":"Aucune adresse IPv4 privée du réseau local n’a été détectée.","extra.issue.lan-host-conflict":"L’adresse LAN {host} entre en conflit avec l’adresse d’écoute de l’entrée fixe.","extra.issue.lan-port-in-use":"Le port LAN {host}:{port} est déjà utilisé.","extra.issue.lan-listen-failed":"Impossible de démarrer l’entrée HTTP LAN sur {host} : {detail}","extra.issue.lan-authority-untrusted":"La connexion officielle ne fait pas confiance à l’adresse LAN {authority} ; rouvrez et enregistrez les paramètres de déploiement pour synchroniser les hôtes de confiance.","extra.issue.lan-starting":"L’entrée HTTP LAN démarre.","extra.issue.lan-runtime-error":"Erreur de l’entrée HTTP LAN sur {host} : {detail}","extra.descriptionLanOnly":"Seule l’entrée HTTP LAN est activée ; l’entrée HTTPS publique n’est pas configurée.","extra.status.readyLan":"L’entrée HTTP LAN est en écoute. Vous pouvez vous connecter depuis le même LAN avec une demande d’appairage.","config.sectionTitle":"Paramètres avancés","config.sectionDescription":"Ajustez la durée de connexion, le code QR, l’interrogation, les limites d’association et le nom de liaison des identifiants de la connexion à distance officielle.","config.open":"Modifier les paramètres de connexion à distance","config.title":"Paramètres de connexion à distance","config.subtitle":"L’enregistrement écrit le fichier de configuration et recharge le greffon de connexion à distance ; les codes QR et demandes d’association en attente seront invalidés.","config.loading":"Chargement des paramètres de connexion à distance…","config.retry":"Réessayer","config.save":"Enregistrer","config.saving":"Enregistrement…","config.saved":"Paramètres de connexion à distance enregistrés","config.unset":"Non défini","config.defaultHint":"Par défaut : {value}","config.group.login":"Connexion et appareils","config.group.qr":"Code QR et interrogation","config.group.pairing":"Limites des demandes d’association","config.group.advanced":"Avancé","config.field.cookieMaxAgeDays.label":"Durée de validité de la connexion (jours)","config.field.cookieMaxAgeDays.help":"Nombre de jours pendant lesquels un identifiant de connexion à distance reste valide après son émission.","config.field.browserLogout.label":"Autoriser la déconnexion à distance d’autres appareils","config.field.browserLogout.help":"Indique si un appareil connecté peut révoquer les connexions par QR ou association d’autres appareils.","config.option.revoke":"Autoriser","config.option.none":"Bloquer","config.field.ticketLifetimeMs.label":"Durée de vie du code QR (secondes)","config.field.ticketLifetimeMs.help":"Durée pendant laquelle un code QR de connexion nouvellement créé reste valide.","config.field.pollIntervalMs.label":"Intervalle d’actualisation du statut du QR (secondes)","config.field.pollIntervalMs.help":"Intervalle auquel le panneau des paramètres vérifie le statut du code QR. Minimum 0,1 seconde.","config.field.logoutRealm.label":"Nom de liaison des identifiants (logoutRealm)","config.field.logoutRealm.help":"Nom stable pour conserver la liaison des identifiants lorsque le port interne de l’hôte change. Laissez vide pour ne pas le définir.","config.field.logoutRealm.warning":"Le modifier ou le vider peut invalider les connexions actuelles des téléphones et imposer un nouveau scan ou une nouvelle association.","config.field.logoutCloseTimeoutMs.label":"Attente de fermeture des connexions à la déconnexion (secondes)","config.field.logoutCloseTimeoutMs.help":"Durée maximale d’attente de la fermeture des connexions de l’appareil lors de la révocation de sa connexion.","config.field.pairing.requestTtlMs.label":"Durée de validité de la demande d’association (secondes)","config.field.pairing.requestTtlMs.help":"Durée pendant laquelle une demande reste valide, y compris les nouvelles tentatives de récupération après approbation. Doit être supérieure à l’intervalle d’interrogation de l’association.","config.field.pairing.maxRequests.label":"Limite de demandes conservées","config.field.pairing.maxRequests.help":"Nombre maximal de demandes d’association conservées, y compris celles terminées jusqu’à leur expiration.","config.field.pairing.requestIntervalMs.label":"Intervalle minimal entre les demandes (secondes)","config.field.pairing.requestIntervalMs.help":"Intervalle minimal entre de nouvelles demandes d’association, partagé par tous les demandeurs.","config.field.pairing.pollIntervalMs.label":"Intervalle d’interrogation du statut d’association (secondes)","config.field.pairing.pollIntervalMs.help":"Intervalle auquel le demandeur vérifie le statut et le panneau des paramètres actualise la liste.","config.field.pairing.requestTimeoutMs.label":"Délai d’expiration d’une requête (secondes)","config.field.pairing.requestTimeoutMs.help":"Délai maximal d’une requête HTTP d’association, lecture de la réponse incluse.","config.field.pairing.maxRetries.label":"Tentatives supplémentaires après échec","config.field.pairing.maxRetries.help":"Tentatives supplémentaires après une panne temporaire du réseau, un dépassement de délai, une limitation de débit ou une erreur serveur.","config.field.pairing.retryMaxDelayMs.label":"Délai maximal du backoff (secondes)","config.field.pairing.retryMaxDelayMs.help":"Délai maximal du backoff exponentiel. Il ne doit pas être inférieur à l’intervalle d’interrogation de l’association.","config.error.empty":"Saisissez une valeur.","config.error.number":"Saisissez un nombre valide.","config.error.integer":"Saisissez un nombre entier.","config.error.range":"Saisissez une valeur entre {min} et {max}.","config.error.integerMin":"Saisissez un nombre entier supérieur ou égal à {min}.","config.error.option":"Choisissez une option valide.","config.error.requestTtl":"La durée de validité de la demande doit être supérieure à l’intervalle d’interrogation de l’association.","config.error.retryDelay":"Le délai maximal du backoff ne doit pas être inférieur à l’intervalle d’interrogation de l’association.","config.error.unavailable":"Cet environnement DSH ne fournit pas l’éditeur de configuration ; les paramètres de connexion à distance ne peuvent pas être modifiés ici.","config.error.rowMissing":"La configuration de la connexion à distance est introuvable.","config.error.readFailed":"Impossible de lire la configuration de connexion à distance : {detail}","config.error.invalid":"Certains champs ne sont pas valides. Vérifiez-les puis réessayez.","config.error.saveFailed":"Impossible d’enregistrer la configuration de connexion à distance : {detail}","config.error.unknown":"La demande de configuration a échoué : {detail}","config.confirm.title":"Modifier le nom de liaison des identifiants ?","config.confirm.body":"Modifier ou vider le nom de liaison des identifiants change la liaison des identifiants distants ; les connexions actuelles des téléphones peuvent devenir invalides et nécessiter un nouveau scan ou une nouvelle association. Enregistrer quand même ?","config.confirm.confirm":"Enregistrer quand même","deploy.sectionTitle":"Déploiement et entrée fixe","deploy.sectionDescription":"Configurez l’adresse publique, les hôtes de confiance, ainsi que le port et les certificats TLS de l’entrée fixe locale.","deploy.open":"Modifier les paramètres de déploiement","deploy.title":"Déploiement et entrée fixe","deploy.subtitle":"Gérez l’adresse publique officielle, les hôtes de confiance et le port et les certificats de l’entrée HTTPS fixe locale.","deploy.warning.sequence":"L’enregistrement recharge les services concernés l’un après l’autre ; l’entrée mobile peut être brièvement indisponible et la page se reconnectera automatiquement.","deploy.warning.access":"Une adresse, une liste d’hôtes, un port ou un certificat incorrect peut rendre l’entrée mobile inaccessible. Après avoir changé le port ou l’adresse, mettez aussi à jour le tunnel ou la redirection de ports externe. Vérifiez d’abord que les nouvelles valeurs fonctionnent.","deploy.warning.mismatch":"L’adresse publique officielle et l’adresse enregistrée par ce greffon diffèrent. L’enregistrement les unifiera avec l’adresse du formulaire.","deploy.warning.trusted":"La liste des hôtes de confiance n’inclut pas actuellement l’adresse publique {authority}.","deploy.group.address":"Adresse publique et confiance","deploy.group.entry":"Entrée fixe locale","deploy.field.publicUrl.label":"Adresse publique (publicUrl)","deploy.field.publicUrl.help":"Racine HTTPS utilisée par les mobiles, par exemple https://phone.example.com/. L’enregistrement met à jour à la fois l’adresse publique officielle et l’adresse de ce greffon.","deploy.field.trustedHosts.label":"Hôtes de confiance (trustedHosts)","deploy.field.trustedHosts.help":"Un hôte ou host:port par ligne ; la liste doit inclure l’adresse publique ci-dessus. Un nom d’hôte sans port fait confiance à cet hôte sur n’importe quel port ; les ports non standard s’écrivent host:port. Pas de schéma, de chemin, d’identifiants ni de joker.","deploy.field.listenPort.label":"Port de l’entrée fixe (listenPort)","deploy.field.listenPort.help":"Port de l’entrée HTTPS fixe locale, de 1 à 65535. Seul le port change ; l’adresse d’écoute reste identique.","deploy.field.certFile.label":"Fichier de certificat TLS (certFile)","deploy.field.certFile.help":"Chemin absolu de la chaîne de certificats. Elle doit couvrir le nom d’hôte public et inclure les certificats intermédiaires.","deploy.field.keyFile.label":"Fichier de clé privée TLS (keyFile)","deploy.field.keyFile.help":"Chemin absolu de la clé privée correspondant au certificat. Le fichier est lu uniquement en local ; son contenu n’est jamais affiché ici.","deploy.saved":"Déploiement et entrée fixe enregistrés","deploy.error.required":"Ce champ est obligatoire.","deploy.error.publicUrl":"Saisissez une racine HTTPS sans chemin, paramètres de requête, identifiants, joker ni hôte de bouclage.","deploy.error.trustedHost":"Saisissez un hôte ou host:port par ligne, sans schéma, chemin, identifiants ni joker.","deploy.error.trustedMissing":"La liste des hôtes de confiance doit inclure {authority} pour l’adresse publique.","deploy.error.port":"Le port doit être un entier compris entre 1 et 65535.","deploy.error.unavailable":"Cet environnement DSH ne fournit pas d’éditeur de configuration ; les paramètres de déploiement ne peuvent pas être modifiés ici.","deploy.error.readFailed":"Impossible de lire la configuration de déploiement : {detail}","deploy.error.saveFailed":"Impossible d’enregistrer la configuration de déploiement : {detail}","deploy.error.invalid":"La configuration de déploiement n’est pas valide : {detail}","deploy.error.unknown":"La demande de configuration de déploiement a échoué : {detail}","deploy.error.rowMissing":"L’entrée de configuration pour {row} est introuvable.","deploy.error.applyFailed":"Impossible de mettre à jour {row} : {detail}","deploy.error.verifyFailed":"Impossible de confirmer que {row} a été appliqué. Rouvrez la configuration pour vérifier.","deploy.error.partial":"Certains réglages sont peut-être déjà actifs, mais une étape ultérieure a échoué : {detail}. Rouvrez la configuration pour vérifier les valeurs actuelles.","deploy.row.connection":"hôtes de confiance","deploy.row.webRuntime":"adresse publique","deploy.row.plugin":"entrée fixe locale","deploy.group.lan":"Accès au réseau local","deploy.field.lanAccess.label":"Autoriser l’accès HTTP local (LAN)","deploy.field.lanAccess.help":"Démarre une entrée HTTP non chiffrée sur les adresses IPv4 privées du réseau local de cet ordinateur (port par défaut 3091, ou celui de l’entrée fixe). Aucun certificat n’est requis. Pour utiliser uniquement le LAN, effacez l’URL publique, les hôtes de confiance et les champs certificat/clé puis enregistrez. À utiliser uniquement sur un LAN de confiance ; le téléphone se connecte via une demande d’appairage.","deploy.warning.lan":"Le HTTP sur le LAN n’est pas chiffré : les codes d’appairage et le cookie de session circulent en clair sur le réseau local. Activez-le uniquement sur un réseau fiable.","deploy.lan.addresses":"Adresses LAN : {urls}","deploy.error.lanNoAddress":"Aucune adresse IPv4 privée du réseau local n’a été détectée sur cet ordinateur ; impossible d’activer le HTTP sur le LAN.","device.title":"Gestion des appareils","device.list":"Appareils","device.order":"Si cet appareil est identifié, il apparaît en premier. Les autres sont triés par dernière connexion, les appareils sans date figurant en dernier.","device.loading":"Chargement des appareils","device.loadFailed":"Impossible de charger les appareils","device.reload":"Recharger","device.current":"Cet appareil","device.phone":"Appareil mobile","device.desktop":"Client de bureau","device.browser":"Navigateur","device.unknownDevice":"Appareil inconnu","device.browserOnPlatform":"{browser} sur {platform}","device.kindOnPlatform":"{kind} sur {platform}","device.recent":"Dernière connexion","device.live":"En ligne","device.pairing":"Jumelage en cours","device.waitingForConnection":"En attente de connexion","device.disconnected":"Hors ligne","device.unknownPresence":"État de connexion inconnu","device.logout":"Déconnecter","device.confirm.logout":"Déconnecter {name} ?","device.impact.logout":"Cet appareil devra se reconnecter pour accéder à l’application.","device.actionFor":"{action} · {name}","device.logout.completed":"Les sessions associées à {name} ont été fermées","device.logout.partial":"Seules certaines sessions de {name} ont été fermées","device.logout.failed":"Impossible de fermer toutes les sessions de {name}","device.logout.unknown":"Impossible de confirmer la déconnexion de {name}","device.logout.not-found":"{name} ne figure plus dans la liste des appareils","device.logout.in-progress":"Déconnexion de {name} déjà en cours","device.logout.no-known-issuer":"Aucune session associée à {name}","device.logout.unsupported":"{name} ne permet pas la déconnexion à distance","device.logout.current-device":"Utilisez un autre appareil pour déconnecter {name}","device.logout.device-required":"Ce navigateur doit être reconnu pour déconnecter {name}"},"de":{"pairing.sourceIp":"Quell-IP","pairing.sourceIpUnknown":"Unbekannt","pairing.title":"Kopplungsanfragen","pairing.description":"Öffnen Sie diese App auf dem anderen Gerät und fordern Sie eine Kopplung an. Vergleichen Sie die Codes vor der Genehmigung.","pairing.permission":"Die Genehmigung gewährt diesem Browser vollständigen Zugriff auf diese App, einschließlich der Genehmigung weiterer Geräte.","pairing.code":"Kopplungscode","pairing.approve":"Genehmigen","pairing.deny":"Ablehnen","pairing.retry":"Erneut versuchen","pairing.loading":"Kopplungsanfragen werden geladen","pairing.readFailed":"Anfragen konnten nicht geladen werden. Versuchen Sie es erneut, um die Liste zu aktualisieren.","pairing.approved":"Anfrage genehmigt","pairing.denied":"Anfrage abgelehnt","pairing.unavailable":"Diese Anfrage wartet nicht mehr auf Genehmigung","pairing.failed":"Ihre Entscheidung konnte nicht bestätigt werden. Aktualisieren Sie die Liste, bevor Sie es erneut versuchen.","title":"Fernverbindung","qrTitle":"Anmeldung per QR-Code","addressTitle":"Zugriffsadresse","addressDescription":"Verwenden Sie die folgenden Methoden, um sich auf einem anderen Gerät bei DeepSeek Harness anzumelden.","copyLink":"Link kopieren","linkWarningTitle":"Halten Sie diesen Link geheim","linkWarning":"Dieser Link enthält Anmeldedaten; jeder, der diese Adresse erreichen kann, kann sich mit dem Link anmelden. Senden Sie ihn nur an Ihre eigenen Geräte und veröffentlichen Sie ihn nicht. Ein Serverneustart macht den Link ungültig.","linkCopied":"Link kopiert","copyFailed":"Der Link konnte nicht kopiert werden. Prüfen Sie die Zwischenablageberechtigungen und versuchen Sie es erneut.","generate":"QR-Code erstellen","regenerate":"Neu erstellen","cancel":"Abbrechen","retry":"Erneut versuchen","qr":"Einmaliger QR-Code zur Anmeldung","warningTitle":"Halten Sie diesen Code geheim","warning":"Jeder mit diesem Code kann sich anmelden, bis er verwendet wird oder abläuft. Geben Sie ihn nicht weiter.","httpWarning":"HTTP überträgt Anmeldedaten unverschlüsselt. Verwenden Sie es nur in einem vertrauenswürdigen Netzwerk.","expires":"Läuft in {seconds} s ab","used":"Code verwendet. Prüfen Sie die Anmeldung auf Ihrem Smartphone.","expired":"Dieser Code ist abgelaufen. Erstellen Sie einen neuen Code zur Anmeldung.","replaced":"Dieser Code wurde ersetzt. Erstellen Sie einen neuen Code, um fortzufahren.","loading":"Fernverbindung wird geladen","creating":"Anmeldecode wird erstellt","cancelling":"Anmeldecode wird widerrufen","unreachable-host":"Mit dieser Adresse ist die Anmeldung von einem anderen Gerät nicht möglich; konfigurieren Sie eine erreichbare Adresse, etwa eine erreichbare LAN-Adresse oder eine bereits konfigurierte öffentliche Adresse oder VPN-Adresse.","untrusted-host":"Fügen Sie diese Adresse den vertrauenswürdigen Hosts des Host hinzu, bevor Sie eine der beiden Anmeldemethoden verwenden.","loadFailed":"Die Einstellungen für die Fernverbindung konnten nicht geladen werden. Versuchen Sie es erneut.","createFailed":"Die Erstellung konnte nicht bestätigt werden. Ein Code könnte noch gültig sein; ein neuer Code ersetzt ihn.","cancelFailed":"Der Widerruf konnte nicht bestätigt werden. Dieser Code könnte noch funktionieren; widerrufen Sie ihn erneut.","statusFailed":"Der Status konnte nicht bestätigt werden. Der Code könnte noch funktionieren; versuchen Sie es erneut oder widerrufen Sie ihn.","extra.title":"Fester Zugang","extra.description":"Dieser Zugang behält dieselbe Adresse nach jedem Neustart. Die QR-Anmeldung, Kopplungsanfragen und Geräteverwaltung oben verwenden die offizielle Fernverbindung.","extra.status.ready":"Der feste HTTPS-Zugang lauscht. QR-Anmeldung, Kopplung und Geräteverwaltung sind verfügbar.","extra.status.notReady":"Der feste Zugang ist noch nicht bereit. Prüfen Sie die Punkte unten; die Desktop-App funktioniert weiterhin.","extra.status.checking":"Fester Zugang wird geprüft…","extra.recheck":"Erneut prüfen","extra.checksLabel":"Prüfpunkte des Zugangs","extra.checks.listening":"Fester Zugang lauscht","extra.checks.advertisedUrl":"Offizielle Adresse stimmt überein","extra.checks.trusted":"Von der offiziellen Verbindung als vertrauenswürdig eingestuft","extra.checks.remoteConnection":"Offizielle Fernverbindung geladen","extra.checks.tls":"TLS-Zertifikat","extra.check.ready":"Bereit","extra.check.pending":"Wird geprüft","extra.check.attention":"Achtung erforderlich","extra.address":"Dauerhafte Adresse","extra.copyAddress":"Adresse kopieren","extra.addressCopied":"Adresse kopiert","extra.copyAddressFailed":"Die Adresse konnte nicht kopiert werden. Prüfen Sie die Berechtigungen für die Zwischenablage und versuchen Sie es erneut.","extra.copyAddressHint":"Speichern Sie diese Adresse für künftige Zugriffe. Anders als der einmalige Anmeldelink oben enthält sie keine Anmeldedaten und bleibt bei einem Neustart der Desktop-App unverändert.","extra.notConfigured":"Nicht konfiguriert","extra.issuesTitle":"Warum der feste Zugang nicht bereit ist","extra.issue.config-missing":"Die Einstellungen für den festen Zugang fehlen.","extra.issue.listen-host-invalid":"Die Lauschadresse muss ein einzelnes IP-Literal sein, zum Beispiel 127.0.0.1.","extra.issue.listen-host-wildcard":"Die Lauschadresse darf keine Wildcard-Adresse sein.","extra.issue.listen-port-invalid":"Der Port des festen Zugangs fehlt oder ist ungültig (er muss zwischen 1 und 65535 liegen).","extra.issue.public-url-missing":"Die öffentliche HTTPS-Adresse ist nicht konfiguriert.","extra.issue.public-url-invalid":"Die öffentliche Adresse ist keine gültige URL.","extra.issue.public-url-not-https":"Die öffentliche Adresse muss mit https:// beginnen.","extra.issue.public-url-credentials":"Die öffentliche Adresse darf keinen Benutzernamen und kein Passwort enthalten.","extra.issue.public-url-not-root":"Die öffentliche Adresse muss die Stammadresse der Website sein; Pfade, Abfrageparameter und Fragmente werden nicht unterstützt.","extra.issue.public-url-host-invalid":"Die öffentliche Adresse darf keinen Wildcard-Host, keine Loopback-Adresse und keine unspezifizierte Adresse verwenden.","extra.issue.cert-path-required":"Die Zertifikatsdatei muss als absoluter Pfad konfiguriert werden.","extra.issue.key-path-required":"Die Datei mit dem privaten Schlüssel muss als absoluter Pfad konfiguriert werden.","extra.issue.advertised-read-failed":"Die offiziell bekannt gegebene Adresse konnte nicht gelesen werden: {detail}","extra.issue.advertised-mismatch":"Die offiziell bekannt gegebene Adresse {advertisedUrl} stimmt nicht mit dem festen Zugang {publicUrl} überein; setzen Sie web-runtime.publicUrl in der Bereitstellungskonfiguration.","extra.issue.trust-check-failed":"Es konnte nicht geprüft werden, ob die offizielle Verbindung dieser Adresse vertraut: {detail}","extra.issue.authority-untrusted":"Die offizielle Verbindung vertraut {authority} nicht; fügen Sie diese Adresse zu connection.trustedHosts hinzu.","extra.issue.remote-service-missing":"Der offizielle Dienst für Fernverbindungen wurde nicht geladen.","extra.issue.host-starting":"Der feste HTTPS-Zugang wird gestartet.","extra.issue.host-stopped":"Der feste HTTPS-Zugang wurde beendet.","extra.issue.host-not-listening":"Der feste HTTPS-Zugang lauscht nicht.","extra.issue.rpc-missing":"Diese DSH-Version enthält keine RPC-Schnittstelle für den Plugin-Status; der Status des festen Zugangs ist möglicherweise nicht verfügbar.","extra.issue.rpc-register-failed":"Die Statusschnittstelle des festen Zugangs konnte nicht registriert werden: {detail}","extra.issue.host-runtime-error":"Laufzeitfehler des festen Zugangs: {detail}","extra.issue.tls-read-failed":"Das TLS-Zertifikat oder der private Schlüssel konnte nicht gelesen werden: {detail}","extra.issue.tls-empty":"Das TLS-Zertifikat oder der private Schlüssel ist leer.","extra.issue.tls-invalid":"TLS-Zertifikat und privater Schlüssel sind ungültig oder passen nicht zusammen: {detail}","extra.issue.tls-parse-failed":"Das TLS-Zertifikat konnte nicht analysiert werden: {detail}","extra.issue.tls-not-yet-valid":"Das TLS-Zertifikat ist noch nicht gültig.","extra.issue.tls-expired":"Das TLS-Zertifikat ist abgelaufen; verlängern oder ersetzen Sie es zuerst.","extra.issue.tls-host-mismatch":"Das TLS-Zertifikat deckt die öffentliche Domain {host} nicht ab.","extra.issue.port-in-use":"Der feste Port {host}:{port} wird bereits verwendet.","extra.issue.listen-failed":"Der feste HTTPS-Zugang konnte nicht gestartet werden: {detail}","extra.issue.host-status-failed":"Der Plugin-Status konnte nicht gelesen werden.","close":"Schließen","extra.checks.lan":"LAN-HTTP-Einstieg lauscht","extra.lanAddress":"LAN-HTTP-Adressen","extra.lanHint":"Im selben LAN diese Adresse öffnen und per Kopplungsanfrage anmelden. QR-Codes und Einmal-Links verweisen weiterhin auf die öffentliche Adresse.","extra.issue.lan-host-invalid":"LAN-Listenadressen müssen eine Liste konkreter IPv4-Literale sein.","extra.issue.lan-port-invalid":"Der LAN-HTTP-Port fehlt oder ist ungültig (1–65535).","extra.issue.lan-no-address":"Es wurde keine private IPv4-LAN-Adresse erkannt.","extra.issue.lan-host-conflict":"Die LAN-Adresse {host} kollidiert mit der Listenadresse des festen Einstiegs.","extra.issue.lan-port-in-use":"Der LAN-Port {host}:{port} ist bereits belegt.","extra.issue.lan-listen-failed":"Der LAN-HTTP-Einstieg auf {host} konnte nicht gestartet werden: {detail}","extra.issue.lan-authority-untrusted":"Die offizielle Verbindung vertraut der LAN-Adresse {authority} nicht; Deployment-Einstellungen erneut öffnen und speichern, um vertrauenswürdige Hosts zu synchronisieren.","extra.issue.lan-starting":"Der LAN-HTTP-Einstieg wird gestartet.","extra.issue.lan-runtime-error":"Fehler des LAN-HTTP-Einstiegs auf {host}: {detail}","extra.descriptionLanOnly":"Nur der LAN-HTTP-Einstieg ist aktiviert; der öffentliche HTTPS-Einstieg ist nicht konfiguriert.","extra.status.readyLan":"Der LAN-HTTP-Einstieg lauscht. Im selben LAN können Sie sich per Kopplungsanfrage anmelden.","config.sectionTitle":"Erweiterte Einstellungen","config.sectionDescription":"Login-Gültigkeit, QR-Code, Abfrageintervall, Kopplungslimits und Bindung der Zugangsdaten der offiziellen Fernverbindung anpassen.","config.open":"Parameter der Fernverbindung bearbeiten","config.title":"Parameter der Fernverbindung","config.subtitle":"Beim Speichern wird die Konfigurationsdatei geschrieben und das Plugin für die Fernverbindung neu geladen; ausstehende QR-Codes und Kopplungsanfragen werden ungültig.","config.loading":"Parameter der Fernverbindung werden geladen…","config.retry":"Erneut versuchen","config.save":"Speichern","config.saving":"Wird gespeichert…","config.saved":"Parameter der Fernverbindung gespeichert","config.unset":"Nicht festgelegt","config.defaultHint":"Standard: {value}","config.group.login":"Anmeldung und Geräte","config.group.qr":"QR-Code und Abfrage","config.group.pairing":"Limits für Kopplungsanfragen","config.group.advanced":"Erweitert","config.field.cookieMaxAgeDays.label":"Gültigkeit der Anmeldung (Tage)","config.field.cookieMaxAgeDays.help":"Anzahl der Tage, die eine Remote-Anmeldeinformation nach Ausstellung gültig bleibt.","config.field.browserLogout.label":"Abmelden anderer Geräte aus der Ferne erlauben","config.field.browserLogout.help":"Legt fest, ob ein angemeldetes Gerät die QR- oder Kopplungsanmeldungen anderer Geräte widerrufen darf.","config.option.revoke":"Erlauben","config.option.none":"Verbieten","config.field.ticketLifetimeMs.label":"Gültigkeit des QR-Codes (Sekunden)","config.field.ticketLifetimeMs.help":"Wie lange ein neu erstellter Anmelde-QR-Code gültig bleibt.","config.field.pollIntervalMs.label":"Abfrageintervall für den QR-Status (Sekunden)","config.field.pollIntervalMs.help":"Intervall, in dem die Einstellungen den Status des QR-Codes abfragen. Mindestens 0,1 Sekunden.","config.field.logoutRealm.label":"Name der Zugangsdatenbindung (logoutRealm)","config.field.logoutRealm.help":"Stabiler Name, der die Bindung der Zugangsdaten übernimmt, wenn sich der interne Port des Hosts ändert. Leer lassen, um ihn nicht festzulegen.","config.field.logoutRealm.warning":"Eine Änderung oder Leerung kann bestehende Anmeldungen von Smartphones ungültig machen; erneutes Scannen oder Koppeln ist eventuell nötig.","config.field.logoutCloseTimeoutMs.label":"Wartezeit auf Verbindungsschluss beim Abmelden (Sekunden)","config.field.logoutCloseTimeoutMs.help":"Maximale Wartezeit, bis die Verbindungen eines Geräts beim Widerruf seiner Anmeldung geschlossen sind.","config.field.pairing.requestTtlMs.label":"Gültigkeit einer Kopplungsanfrage (Sekunden)","config.field.pairing.requestTtlMs.help":"Wie lange eine Anfrage gültig bleibt, einschließlich erneuter Zustellversuche nach der Genehmigung. Muss größer als das Kopplungs-Abfrageintervall sein.","config.field.pairing.maxRequests.label":"Limit gespeicherter Anfragen","config.field.pairing.maxRequests.help":"Maximale Anzahl gespeicherter Kopplungsanfragen, einschließlich beendeter Anfragen bis zum Ablauf.","config.field.pairing.requestIntervalMs.label":"Mindestabstand zwischen Anfragen (Sekunden)","config.field.pairing.requestIntervalMs.help":"Minimaler Abstand zwischen neuen Kopplungsanfragen, gemeinsam für alle Antragsteller.","config.field.pairing.pollIntervalMs.label":"Abfrageintervall des Kopplungsstatus (Sekunden)","config.field.pairing.pollIntervalMs.help":"Intervall, in dem der Antragsteller den Status prüft und die Einstellungen die Liste aktualisieren.","config.field.pairing.requestTimeoutMs.label":"Zeitlimit einer Anfrage (Sekunden)","config.field.pairing.requestTimeoutMs.help":"Zeitlimit einer Kopplungs-HTTP-Anfrage einschließlich des Lesens der Antwort.","config.field.pairing.maxRetries.label":"Zusätzliche Wiederholungen nach Fehlern","config.field.pairing.maxRetries.help":"Zusätzliche Versuche nach vorübergehenden Netzwerk-, Timeout-, Ratenbegrenzungs- oder Serverfehlern.","config.field.pairing.retryMaxDelayMs.label":"Maximale Backoff-Wartezeit (Sekunden)","config.field.pairing.retryMaxDelayMs.help":"Maximale Wartezeit beim exponentiellen Backoff. Sie darf nicht unter dem Kopplungs-Abfrageintervall liegen.","config.error.empty":"Geben Sie einen Wert ein.","config.error.number":"Geben Sie eine gültige Zahl ein.","config.error.integer":"Geben Sie eine ganze Zahl ein.","config.error.range":"Geben Sie einen Wert zwischen {min} und {max} ein.","config.error.integerMin":"Geben Sie eine ganze Zahl von mindestens {min} ein.","config.error.option":"Wählen Sie eine gültige Option.","config.error.requestTtl":"Die Gültigkeit der Anfrage muss größer als das Kopplungs-Abfrageintervall sein.","config.error.retryDelay":"Die maximale Backoff-Wartezeit darf nicht unter dem Kopplungs-Abfrageintervall liegen.","config.error.unavailable":"Diese DSH-Umgebung stellt keinen Konfigurationseditor bereit; die Parameter der Fernverbindung können hier nicht bearbeitet werden.","config.error.rowMissing":"Die Konfiguration der Fernverbindung fehlt.","config.error.readFailed":"Die Konfiguration der Fernverbindung konnte nicht gelesen werden: {detail}","config.error.invalid":"Einige Felder sind ungültig. Prüfen Sie sie und versuchen Sie es erneut.","config.error.saveFailed":"Die Konfiguration der Fernverbindung konnte nicht gespeichert werden: {detail}","config.error.unknown":"Die Konfigurationsanfrage ist fehlgeschlagen: {detail}","config.confirm.title":"Namen der Zugangsdatenbindung ändern?","config.confirm.body":"Eine Änderung oder Leerung des Namens der Zugangsdatenbindung ändert die Bindung der Remote-Zugangsdaten; bestehende Anmeldungen von Smartphones können ungültig werden und ein erneutes Scannen oder Koppeln erfordern. Trotzdem speichern?","config.confirm.confirm":"Trotzdem speichern","deploy.sectionTitle":"Bereitstellung und fester Eingang","deploy.sectionDescription":"Konfigurieren Sie die öffentliche Adresse, vertrauenswürdige Hosts sowie Port und TLS-Zertifikate des lokalen festen Eingangs.","deploy.open":"Bereitstellungsparameter bearbeiten","deploy.title":"Bereitstellung und fester Eingang","deploy.subtitle":"Verwalten Sie die offizielle öffentliche Adresse, vertrauenswürdige Hosts sowie Port und Zertifikate des lokalen festen HTTPS-Eingangs.","deploy.warning.sequence":"Beim Speichern werden die zugehörigen Dienste nacheinander neu geladen; der mobile Eingang kann kurz nicht verfügbar sein und die Seite verbindet sich automatisch neu.","deploy.warning.access":"Falsche Adressen, Hostlisten, Ports oder Zertifikate können den mobilen Eingang unerreichbar machen. Wenn Sie Port oder Adresse ändern, aktualisieren Sie auch den externen Tunnel bzw. die Portweiterleitung. Prüfen Sie zuerst, ob die neuen Werte funktionieren.","deploy.warning.mismatch":"Die offizielle öffentliche Adresse und die von diesem Plugin gespeicherte Adresse unterscheiden sich. Beim Speichern werden beide auf die Adresse im Formular vereinheitlicht.","deploy.warning.trusted":"Die Liste der vertrauenswürdigen Hosts enthält derzeit nicht die öffentliche Adresse {authority}.","deploy.group.address":"Öffentliche Adresse und Vertrauen","deploy.group.entry":"Lokaler fester Eingang","deploy.field.publicUrl.label":"Öffentliche Adresse (publicUrl)","deploy.field.publicUrl.help":"HTTPS-Site-Root für Mobilgeräte, z. B. https://phone.example.com/. Beim Speichern werden sowohl die offizielle öffentliche Adresse als auch die Adresse dieses Plugins aktualisiert.","deploy.field.trustedHosts.label":"Vertrauenswürdige Hosts (trustedHosts)","deploy.field.trustedHosts.help":"Eine Zeile pro Host oder host:port; die öffentliche Adresse oben muss enthalten sein. Ein Hostname ohne Port vertraut diesem Host auf jedem Port; andere Ports werden als host:port angegeben. Keine Schemata, Pfade, Zugangsdaten oder Platzhalter.","deploy.field.listenPort.label":"Port des festen Eingangs (listenPort)","deploy.field.listenPort.help":"Port des lokalen festen HTTPS-Eingangs von 1 bis 65535. Nur der Port ändert sich; die Listen-Adresse bleibt gleich.","deploy.field.certFile.label":"TLS-Zertifikatsdatei (certFile)","deploy.field.certFile.help":"Absoluter Pfad zur Zertifikatskette. Sie muss den öffentlichen Hostnamen abdecken und Zwischenzertifikate enthalten.","deploy.field.keyFile.label":"TLS-Privatschlüsseldatei (keyFile)","deploy.field.keyFile.help":"Absoluter Pfad zum passenden privaten Schlüssel. Die Datei wird nur lokal gelesen; ihr Inhalt wird hier nie angezeigt.","deploy.saved":"Bereitstellung und fester Eingang gespeichert","deploy.error.required":"Dieses Feld ist erforderlich.","deploy.error.publicUrl":"Geben Sie einen HTTPS-Site-Root ohne Pfade, Abfrageparameter, Zugangsdaten, Platzhalter oder Loopback-Hosts ein.","deploy.error.trustedHost":"Geben Sie pro Zeile einen Host oder host:port ohne Schema, Pfad, Zugangsdaten oder Platzhalter ein.","deploy.error.trustedMissing":"Die Liste der vertrauenswürdigen Hosts muss {authority} für die öffentliche Adresse enthalten.","deploy.error.port":"Der Port muss eine ganze Zahl von 1 bis 65535 sein.","deploy.error.unavailable":"Diese DSH-Laufzeit bietet keinen Konfigurationseditor; Bereitstellungsparameter können hier nicht geändert werden.","deploy.error.readFailed":"Bereitstellungskonfiguration konnte nicht gelesen werden: {detail}","deploy.error.saveFailed":"Bereitstellungskonfiguration konnte nicht gespeichert werden: {detail}","deploy.error.invalid":"Die Bereitstellungskonfiguration ist ungültig: {detail}","deploy.error.unknown":"Anfrage zur Bereitstellungskonfiguration fehlgeschlagen: {detail}","deploy.error.rowMissing":"Der Konfigurationseintrag für {row} fehlt.","deploy.error.applyFailed":"{row} konnte nicht aktualisiert werden: {detail}","deploy.error.verifyFailed":"Es konnte nicht bestätigt werden, dass {row} wirksam wurde. Öffnen Sie die Konfiguration erneut, um es zu prüfen.","deploy.error.partial":"Einige Einstellungen sind möglicherweise bereits aktiv, aber ein späterer Schritt ist fehlgeschlagen: {detail}. Öffnen Sie die Konfiguration erneut, um die aktuellen Werte zu prüfen.","deploy.row.connection":"vertrauenswürdige Hosts","deploy.row.webRuntime":"öffentliche Adresse","deploy.row.plugin":"lokaler fester Eingang","deploy.group.lan":"LAN-Zugriff","deploy.field.lanAccess.label":"LAN-HTTP-Zugriff erlauben","deploy.field.lanAccess.help":"Startet einen unverschlüsselten HTTP-Einstieg auf den privaten IPv4-Adressen dieses Computers (Standardport 3091 oder wie beim festen Einstieg). Kein Zertifikat erforderlich. Für reine LAN-Nutzung öffentliche URL, vertrauenswürdige Hosts sowie Zertifikat-/Schlüsselfelder leeren und speichern. Nur in einem vertrauenswürdigen LAN verwenden; das Telefon meldet sich per Kopplungsanfrage an.","deploy.warning.lan":"LAN-HTTP ist unverschlüsselt: Kopplungscodes und das Sitzungs-Cookie werden im lokalen Netz im Klartext übertragen. Nur in vertrauenswürdigen Netzen aktivieren.","deploy.lan.addresses":"LAN-Adressen: {urls}","deploy.error.lanNoAddress":"Auf diesem Computer wurde keine private IPv4-LAN-Adresse erkannt; LAN-HTTP kann nicht aktiviert werden.","device.title":"Geräteverwaltung","device.list":"Geräte","device.order":"Das aktuelle Gerät erscheint zuerst, sobald es erkannt wurde. Weitere Geräte folgen nach der letzten Anmeldung, zuletzt Geräte ohne aufgezeichnete Anmeldung.","device.loading":"Geräte werden geladen","device.loadFailed":"Geräte konnten nicht geladen werden","device.reload":"Neu laden","device.current":"Dieses Gerät","device.phone":"Mobilgerät","device.desktop":"Desktop-Client","device.browser":"Browser","device.unknownDevice":"Unbekanntes Gerät","device.browserOnPlatform":"{browser} unter {platform}","device.kindOnPlatform":"{kind} unter {platform}","device.recent":"Letzte Anmeldung","device.live":"Online","device.pairing":"Kopplung läuft","device.waitingForConnection":"Warten auf Verbindung","device.disconnected":"Offline","device.unknownPresence":"Verbindungsstatus unbekannt","device.logout":"Abmelden","device.confirm.logout":"{name} abmelden?","device.impact.logout":"Dieses Gerät muss sich erneut anmelden, um eine Verbindung herzustellen.","device.actionFor":"{action} · {name}","device.logout.completed":"Zugehörige Sitzungen auf {name} wurden abgemeldet","device.logout.partial":"Nur einige Sitzungen auf {name} wurden abgemeldet","device.logout.failed":"Einige Sitzungen auf {name} konnten nicht abgemeldet werden","device.logout.unknown":"Die Abmeldung auf {name} konnte nicht bestätigt werden","device.logout.not-found":"{name} ist nicht mehr in der Geräteliste","device.logout.in-progress":"Die Abmeldung auf {name} läuft bereits","device.logout.no-known-issuer":"Für {name} wurden keine zugehörigen Anmeldungen gefunden","device.logout.unsupported":"{name} unterstützt keine Fernabmeldung","device.logout.current-device":"Melde {name} über ein anderes Gerät ab","device.logout.device-required":"Dieser Browser muss erkannt werden, bevor du {name} abmelden kannst"},"ru":{"pairing.sourceIp":"IP-адрес источника","pairing.sourceIpUnknown":"Неизвестен","pairing.title":"Запросы на сопряжение","pairing.description":"Откройте приложение на другом устройстве и запросите сопряжение. Перед одобрением сравните коды.","pairing.permission":"Одобрение предоставляет этому браузеру полный доступ к приложению, включая возможность одобрять другие устройства.","pairing.code":"Код сопряжения","pairing.approve":"Одобрить","pairing.deny":"Отклонить","pairing.retry":"Повторить","pairing.loading":"Загрузка запросов на сопряжение","pairing.readFailed":"Не удалось загрузить запросы. Повторите попытку, чтобы обновить список.","pairing.approved":"Запрос одобрен","pairing.denied":"Запрос отклонён","pairing.unavailable":"Этот запрос больше не ожидает одобрения","pairing.failed":"Не удалось подтвердить решение. Обновите список перед повторной попыткой.","title":"Удалённое подключение","qrTitle":"Вход по QR-коду","addressTitle":"Адрес доступа","addressDescription":"Используйте указанные ниже способы для входа в DeepSeek Harness с другого устройства.","copyLink":"Копировать ссылку","linkWarningTitle":"Не публикуйте ссылку для входа","linkWarning":"Эта ссылка содержит учётные данные для входа; любой, кому доступен этот адрес, может использовать ссылку для входа. Отправляйте её только на свои устройства и не публикуйте. Перезапуск сервера делает ссылку недействительной.","linkCopied":"Ссылка скопирована","copyFailed":"Не удалось скопировать ссылку для входа. Проверьте разрешение на доступ к буферу обмена и повторите попытку.","generate":"Создать QR-код","regenerate":"Создать заново","cancel":"Отмена","retry":"Повторить","qr":"Одноразовый QR-код для входа","warningTitle":"Не делитесь этим кодом","warning":"Любой обладатель кода может войти, пока код не использован или не истёк. Не передавайте его другим.","httpWarning":"HTTP передаёт учётные данные без шифрования. Используйте только доверенную сеть.","expires":"Истекает через {seconds} с","used":"Код использован. Проверьте на телефоне, выполнен ли вход.","expired":"Срок действия кода истёк. Создайте новый код для входа.","replaced":"Этот код заменён другим. Создайте новый код, чтобы продолжить.","loading":"Загрузка удалённого подключения","creating":"Создание кода для входа","cancelling":"Отмена кода для входа","unreachable-host":"Этот адрес нельзя использовать для входа с другого устройства; настройте доступный адрес, например адрес LAN или уже настроенный публичный адрес либо адрес VPN.","untrusted-host":"Добавьте этот адрес в список доверенных хостов в конфигурации хоста, прежде чем использовать любой из двух способов входа.","loadFailed":"Не удалось загрузить настройки удалённого подключения. Повторите попытку.","createFailed":"Не удалось подтвердить создание кода. Код может оставаться действительным; создание нового заменит его.","cancelFailed":"Не удалось подтвердить отмену. Код может ещё работать; повторите отмену.","statusFailed":"Не удалось подтвердить состояние кода. Он может ещё работать; повторите попытку или отмените его.","extra.title":"Фиксированный вход","extra.description":"Этот вход сохраняет один и тот же адрес после перезапуска. Вход по QR-коду, запросы на сопряжение и управление устройствами выше используют официальное удалённое подключение.","extra.status.ready":"Фиксированный HTTPS-вход прослушивает порт. Доступны вход по QR-коду, сопряжение и управление устройствами.","extra.status.notReady":"Фиксированный вход ещё не готов. Проверьте пункты ниже; настольное приложение продолжает работать.","extra.status.checking":"Проверка фиксированного входа…","extra.recheck":"Проверить снова","extra.checksLabel":"Проверки входа","extra.checks.listening":"Фиксированный вход прослушивает порт","extra.checks.advertisedUrl":"Официальный адрес совпадает","extra.checks.trusted":"Официальное подключение доверяет адресу","extra.checks.remoteConnection":"Официальное удалённое подключение загружено","extra.checks.tls":"Сертификат TLS","extra.check.ready":"Готово","extra.check.pending":"Проверка","extra.check.attention":"Требует внимания","extra.address":"Постоянный адрес","extra.copyAddress":"Копировать адрес","extra.addressCopied":"Адрес скопирован","extra.copyAddressFailed":"Не удалось скопировать адрес. Проверьте разрешения на доступ к буферу обмена и повторите попытку.","extra.copyAddressHint":"Сохраните этот адрес для будущих посещений. В отличие от одноразовой ссылки для входа выше, он не содержит учётных данных и не меняется после перезапуска настольного приложения.","extra.notConfigured":"Не настроено","extra.issuesTitle":"Почему фиксированный вход не готов","extra.issue.config-missing":"Отсутствуют настройки фиксированного входа.","extra.issue.listen-host-invalid":"Адрес прослушивания должен быть одним IP-литералом, например 127.0.0.1.","extra.issue.listen-host-wildcard":"Адрес прослушивания не может быть широковещательным адресом (wildcard).","extra.issue.listen-port-invalid":"Порт фиксированного входа не указан или недопустим (он должен быть от 1 до 65535).","extra.issue.public-url-missing":"Публичный HTTPS-адрес не настроен.","extra.issue.public-url-invalid":"Публичный адрес не является корректным URL.","extra.issue.public-url-not-https":"Публичный адрес должен начинаться с https://.","extra.issue.public-url-credentials":"Публичный адрес не может содержать имя пользователя или пароль.","extra.issue.public-url-not-root":"Публичный адрес должен быть корнем сайта; пути, параметры запроса и фрагменты не поддерживаются.","extra.issue.public-url-host-invalid":"Публичный адрес не может использовать подстановочный хост, локальный адрес или неопределённый адрес.","extra.issue.cert-path-required":"Путь к файлу сертификата должен быть абсолютным.","extra.issue.key-path-required":"Путь к файлу закрытого ключа должен быть абсолютным.","extra.issue.advertised-read-failed":"Не удалось прочитать официальный опубликованный адрес: {detail}","extra.issue.advertised-mismatch":"Официальный опубликованный адрес {advertisedUrl} не совпадает с фиксированным входом {publicUrl}; задайте web-runtime.publicUrl в конфигурации развёртывания.","extra.issue.trust-check-failed":"Не удалось проверить, доверяет ли официальное подключение этому адресу: {detail}","extra.issue.authority-untrusted":"Официальное подключение не доверяет {authority}; добавьте этот адрес в connection.trustedHosts.","extra.issue.remote-service-missing":"Официальная служба удалённого подключения не загружена.","extra.issue.host-starting":"Фиксированный HTTPS-вход запускается.","extra.issue.host-stopped":"Фиксированный HTTPS-вход остановлен.","extra.issue.host-not-listening":"Фиксированный HTTPS-вход не прослушивает порт.","extra.issue.rpc-missing":"В этой версии DSH нет RPC-интерфейса состояния плагина; состояние фиксированного входа может быть недоступно.","extra.issue.rpc-register-failed":"Не удалось зарегистрировать интерфейс состояния фиксированного входа: {detail}","extra.issue.host-runtime-error":"Ошибка работы фиксированного входа: {detail}","extra.issue.tls-read-failed":"Не удалось прочитать сертификат TLS или закрытый ключ: {detail}","extra.issue.tls-empty":"Сертификат TLS или закрытый ключ пуст.","extra.issue.tls-invalid":"Сертификат TLS и закрытый ключ недействительны или не соответствуют друг другу: {detail}","extra.issue.tls-parse-failed":"Не удалось разобрать сертификат TLS: {detail}","extra.issue.tls-not-yet-valid":"Сертификат TLS ещё не действует.","extra.issue.tls-expired":"Срок действия сертификата TLS истёк; сначала продлите или замените его.","extra.issue.tls-host-mismatch":"Сертификат TLS не покрывает публичный домен {host}.","extra.issue.port-in-use":"Фиксированный порт {host}:{port} уже используется.","extra.issue.listen-failed":"Не удалось запустить фиксированный HTTPS-вход: {detail}","extra.issue.host-status-failed":"Не удалось прочитать состояние плагина.","close":"Закрыть","extra.checks.lan":"HTTP-вход локальной сети прослушивает","extra.lanAddress":"HTTP-адреса локальной сети","extra.lanHint":"В той же локальной сети откройте этот адрес и войдите через заявку на сопряжение. QR-коды и одноразовые ссылки по-прежнему указывают на публичный адрес.","extra.issue.lan-host-invalid":"Адреса прослушивания локальной сети должны быть списком конкретных IPv4-литералов.","extra.issue.lan-port-invalid":"Порт HTTP локальной сети не указан или недействителен (1–65535).","extra.issue.lan-no-address":"Частный IPv4-адрес локальной сети не обнаружен.","extra.issue.lan-host-conflict":"Адрес локальной сети {host} конфликтует с адресом прослушивания фиксированного входа.","extra.issue.lan-port-in-use":"Порт локальной сети {host}:{port} уже занят.","extra.issue.lan-listen-failed":"Не удалось запустить HTTP-вход локальной сети на {host}: {detail}","extra.issue.lan-authority-untrusted":"Официальное подключение не доверяет адресу локальной сети {authority}; повторно откройте и сохраните параметры развёртывания, чтобы синхронизировать доверенные хосты.","extra.issue.lan-starting":"HTTP-вход локальной сети запускается.","extra.issue.lan-runtime-error":"Ошибка HTTP-входа локальной сети на {host}: {detail}","extra.descriptionLanOnly":"Включён только HTTP-вход локальной сети; публичный HTTPS-вход не настроен.","extra.status.readyLan":"HTTP-вход локальной сети прослушивает. Войти можно из той же локальной сети через заявку на сопряжение.","config.sectionTitle":"Расширенные настройки","config.sectionDescription":"Настройте срок действия входа, QR-код, опрос, лимиты сопряжения и привязку учётных данных официального удалённого подключения.","config.open":"Изменить параметры удалённого подключения","config.title":"Параметры удалённого подключения","config.subtitle":"При сохранении записывается файл конфигурации и перезагружается плагин удалённого подключения; ожидающие QR-коды и запросы на сопряжение станут недействительными.","config.loading":"Загрузка параметров удалённого подключения…","config.retry":"Повторить","config.save":"Сохранить","config.saving":"Сохранение…","config.saved":"Параметры удалённого подключения сохранены","config.unset":"Не задано","config.defaultHint":"По умолчанию: {value}","config.group.login":"Вход и устройства","config.group.qr":"QR-код и опрос","config.group.pairing":"Лимиты запросов на сопряжение","config.group.advanced":"Дополнительно","config.field.cookieMaxAgeDays.label":"Срок действия входа (дни)","config.field.cookieMaxAgeDays.help":"Сколько дней учётные данные удалённого входа остаются действительными после выдачи.","config.field.browserLogout.label":"Разрешить удалённый выход на других устройствах","config.field.browserLogout.help":"Может ли устройство с выполненным входом отзывать входы по QR-коду и сопряжению на других устройствах.","config.option.revoke":"Разрешить","config.option.none":"Запретить","config.field.ticketLifetimeMs.label":"Срок действия QR-кода (секунды)","config.field.ticketLifetimeMs.help":"Сколько времени новый QR-код для входа остаётся действительным.","config.field.pollIntervalMs.label":"Интервал проверки состояния QR-кода (секунды)","config.field.pollIntervalMs.help":"Интервал, с которым панель настроек проверяет состояние QR-кода. Минимум 0,1 секунды.","config.field.logoutRealm.label":"Имя привязки учётных данных (logoutRealm)","config.field.logoutRealm.help":"Стабильное имя для сохранения привязки учётных данных при смене внутреннего порта хоста. Оставьте пустым, чтобы не задавать.","config.field.logoutRealm.warning":"Изменение или очистка может сделать текущий вход на телефонах недействительным; потребуется заново отсканировать код или выполнить сопряжение.","config.field.logoutCloseTimeoutMs.label":"Ожидание закрытия соединений при выходе (секунды)","config.field.logoutCloseTimeoutMs.help":"Максимальное время ожидания закрытия соединений устройства при отзыве его входа.","config.field.pairing.requestTtlMs.label":"Срок действия запроса на сопряжение (секунды)","config.field.pairing.requestTtlMs.help":"Сколько времени запрос остаётся действительным, включая повторные попытки получения после одобрения. Должен быть больше интервала опроса сопряжения.","config.field.pairing.maxRequests.label":"Лимит хранимых запросов","config.field.pairing.maxRequests.help":"Максимальное число хранимых запросов на сопряжение, включая завершённые до истечения срока.","config.field.pairing.requestIntervalMs.label":"Минимальный интервал между запросами (секунды)","config.field.pairing.requestIntervalMs.help":"Минимальный интервал между новыми запросами на сопряжение для всех заявителей.","config.field.pairing.pollIntervalMs.label":"Интервал опроса состояния сопряжения (секунды)","config.field.pairing.pollIntervalMs.help":"Интервал, с которым заявитель проверяет состояние, а панель настроек обновляет список.","config.field.pairing.requestTimeoutMs.label":"Тайм-аут одного запроса (секунды)","config.field.pairing.requestTimeoutMs.help":"Тайм-аут одного HTTP-запроса сопряжения, включая чтение ответа.","config.field.pairing.maxRetries.label":"Дополнительные повторы после сбоя","config.field.pairing.maxRetries.help":"Дополнительные попытки после временных сбоев сети, тайм-аута, ограничения частоты или сервера.","config.field.pairing.retryMaxDelayMs.label":"Максимальная задержка повтора (секунды)","config.field.pairing.retryMaxDelayMs.help":"Максимальная задержка экспоненциального повтора. Не может быть меньше интервала опроса сопряжения.","config.error.empty":"Введите значение.","config.error.number":"Введите корректное число.","config.error.integer":"Введите целое число.","config.error.range":"Введите значение от {min} до {max}.","config.error.integerMin":"Введите целое число не меньше {min}.","config.error.option":"Выберите допустимый вариант.","config.error.requestTtl":"Срок действия запроса должен быть больше интервала опроса сопряжения.","config.error.retryDelay":"Максимальная задержка повтора не может быть меньше интервала опроса сопряжения.","config.error.unavailable":"В этой среде DSH нет редактора конфигурации, поэтому параметры удалённого подключения здесь изменить нельзя.","config.error.rowMissing":"Конфигурация удалённого подключения не найдена.","config.error.readFailed":"Не удалось прочитать конфигурацию удалённого подключения: {detail}","config.error.invalid":"Некоторые поля заполнены неверно. Проверьте их и повторите попытку.","config.error.saveFailed":"Не удалось сохранить конфигурацию удалённого подключения: {detail}","config.error.unknown":"Ошибка запроса конфигурации: {detail}","config.confirm.title":"Изменить имя привязки учётных данных?","config.confirm.body":"Изменение или очистка имени привязки учётных данных меняет привязку удалённых учётных данных; текущий вход на телефонах может перестать работать, и потребуется новое сканирование или сопряжение. Всё равно сохранить?","config.confirm.confirm":"Всё равно сохранить","deploy.sectionTitle":"Развёртывание и фиксированный вход","deploy.sectionDescription":"Настройте публичный адрес, доверенные хосты, а также порт и TLS-сертификаты локального фиксированного входа.","deploy.open":"Изменить параметры развёртывания","deploy.title":"Развёртывание и фиксированный вход","deploy.subtitle":"Управляйте официальным публичным адресом, доверенными хостами, портом и сертификатами локального фиксированного HTTPS-входа.","deploy.warning.sequence":"При сохранении связанные службы перезагружаются по очереди; мобильный вход может быть ненадолго недоступен, а страница автоматически переподключится.","deploy.warning.access":"Неверные адрес, список хостов, порт или сертификат могут сделать мобильный вход недоступным. После изменения порта или адреса обновите также внешний туннель или проброс портов. Сначала убедитесь, что новые значения работают.","deploy.warning.mismatch":"Официальный публичный адрес и адрес, сохранённый этим плагином, различаются. При сохранении оба будут приведены к адресу из формы.","deploy.warning.trusted":"Список доверенных хостов сейчас не содержит публичный адрес {authority}.","deploy.group.address":"Публичный адрес и доверие","deploy.group.entry":"Локальный фиксированный вход","deploy.field.publicUrl.label":"Публичный адрес (publicUrl)","deploy.field.publicUrl.help":"Корень HTTPS-сайта для мобильных устройств, например https://phone.example.com/. При сохранении обновляются и официальный публичный адрес, и адрес этого плагина.","deploy.field.trustedHosts.label":"Доверенные хосты (trustedHosts)","deploy.field.trustedHosts.help":"По одному host или host:port в строке; список должен включать публичный адрес выше. Имя хоста без порта доверяет этому хосту на любом порту; нестандартный порт указывается как host:port. Без схем, путей, учётных данных и подстановочных знаков.","deploy.field.listenPort.label":"Порт фиксированного входа (listenPort)","deploy.field.listenPort.help":"Порт локального фиксированного HTTPS-входа от 1 до 65535. Меняется только порт; адрес прослушивания остаётся прежним.","deploy.field.certFile.label":"Файл TLS-сертификата (certFile)","deploy.field.certFile.help":"Абсолютный путь к цепочке сертификатов. Она должна покрывать публичное имя хоста и включать промежуточные сертификаты.","deploy.field.keyFile.label":"Файл приватного ключа TLS (keyFile)","deploy.field.keyFile.help":"Абсолютный путь к приватному ключу, соответствующему сертификату. Файл читается только локально; его содержимое здесь не отображается.","deploy.saved":"Параметры развёртывания и фиксированного входа сохранены","deploy.error.required":"Это поле обязательно.","deploy.error.publicUrl":"Укажите корень HTTPS-сайта без пути, параметров запроса, учётных данных, подстановочных знаков и loopback-хостов.","deploy.error.trustedHost":"Укажите по одному host или host:port в строке, без схемы, пути, учётных данных и подстановочных знаков.","deploy.error.trustedMissing":"Список доверенных хостов должен включать {authority} для публичного адреса.","deploy.error.port":"Порт должен быть целым числом от 1 до 65535.","deploy.error.unavailable":"В этой среде DSH нет редактора конфигурации, поэтому параметры развёртывания нельзя изменить здесь.","deploy.error.readFailed":"Не удалось прочитать конфигурацию развёртывания: {detail}","deploy.error.saveFailed":"Не удалось сохранить конфигурацию развёртывания: {detail}","deploy.error.invalid":"Недопустимая конфигурация развёртывания: {detail}","deploy.error.unknown":"Ошибка запроса конфигурации развёртывания: {detail}","deploy.error.rowMissing":"Не найдена запись конфигурации для {row}.","deploy.error.applyFailed":"Не удалось обновить {row}: {detail}","deploy.error.verifyFailed":"Не удалось подтвердить, что {row} применён. Откройте конфигурацию снова для проверки.","deploy.error.partial":"Некоторые настройки могли уже примениться, но следующий шаг завершился ошибкой: {detail}. Откройте конфигурацию снова и проверьте текущие значения.","deploy.row.connection":"доверенные хосты","deploy.row.webRuntime":"публичный адрес","deploy.row.plugin":"локальный фиксированный вход","deploy.group.lan":"Доступ из локальной сети","deploy.field.lanAccess.label":"Разрешить HTTP-доступ по локальной сети","deploy.field.lanAccess.help":"Запускает незашифрованный HTTP-вход на частных IPv4-адресах этого компьютера (порт по умолчанию 3091 или как у фиксированного входа). Сертификат не нужен. Для режима только по локальной сети очистите публичный URL, доверенные хосты и поля сертификата/ключа и сохраните. Используйте только в доверенной локальной сети; телефон входит через заявку на сопряжение.","deploy.warning.lan":"HTTP в локальной сети не шифруется: коды сопряжения и сессионная cookie передаются по сети открытым текстом. Включайте только в доверенной сети.","deploy.lan.addresses":"Адреса в локальной сети: {urls}","deploy.error.lanNoAddress":"На этом компьютере не обнаружен частный IPv4-адрес локальной сети; HTTP по локальной сети включить нельзя.","device.title":"Управление устройствами","device.list":"Устройства","device.order":"Текущее устройство показано первым, если оно распознано. Остальные упорядочены по времени последнего входа. Устройства без сведений о входе указаны в конце.","device.loading":"Загрузка устройств","device.loadFailed":"Не удалось загрузить устройства","device.reload":"Обновить","device.current":"Это устройство","device.phone":"Мобильное устройство","device.desktop":"Настольный клиент","device.browser":"Браузер","device.unknownDevice":"Неизвестное устройство","device.browserOnPlatform":"{browser} на {platform}","device.kindOnPlatform":"{kind} на {platform}","device.recent":"Последний вход","device.live":"В сети","device.pairing":"Сопряжение","device.waitingForConnection":"Ожидание подключения","device.disconnected":"Не в сети","device.unknownPresence":"Состояние подключения неизвестно","device.logout":"Выйти","device.confirm.logout":"Выйти на устройстве {name}?","device.impact.logout":"Для подключения на этом устройстве потребуется снова войти.","device.actionFor":"{action} · {name}","device.logout.completed":"Связанные сеансы на устройстве {name} завершены","device.logout.partial":"На устройстве {name} завершена только часть сеансов","device.logout.failed":"Не удалось завершить все сеансы на устройстве {name}","device.logout.unknown":"Не удалось подтвердить выход на устройстве {name}","device.logout.not-found":"Устройства {name} больше нет в списке","device.logout.in-progress":"На устройстве {name} уже выполняется выход","device.logout.no-known-issuer":"Связанных сеансов на устройстве {name} не найдено","device.logout.unsupported":"Устройство {name} не поддерживает удалённый выход","device.logout.current-device":"Выполните выход на устройстве {name} с другого устройства","device.logout.device-required":"Для выхода на устройстве {name} сначала нужно распознать текущий браузер"},"pt":{"pairing.sourceIp":"IP de origem","pairing.sourceIpUnknown":"Desconhecido","pairing.title":"Pedidos de emparelhamento","pairing.description":"Abra esta aplicação no outro dispositivo e solicite o emparelhamento. Compare os códigos antes de aprovar.","pairing.permission":"A aprovação dá a esse navegador acesso completo a esta aplicação, incluindo a possibilidade de aprovar outros dispositivos.","pairing.code":"Código de emparelhamento","pairing.approve":"Aprovar","pairing.deny":"Recusar","pairing.retry":"Tentar novamente","pairing.loading":"A carregar pedidos de emparelhamento","pairing.readFailed":"Não foi possível carregar os pedidos. Tente novamente para atualizar a lista.","pairing.approved":"Pedido aprovado","pairing.denied":"Pedido recusado","pairing.unavailable":"Este pedido já não aguarda aprovação","pairing.failed":"Não foi possível confirmar a decisão. Atualize a lista antes de tentar novamente.","title":"Conexão remota","qrTitle":"Login por código QR","addressTitle":"Endereço de acesso","addressDescription":"Use os métodos abaixo para entrar no DeepSeek Harness em outro dispositivo.","copyLink":"Copiar link","linkWarningTitle":"Mantenha este link privado","linkWarning":"Este link contém credenciais de login; qualquer pessoa que consiga acessar este endereço pode usá-lo para entrar. Envie-o apenas aos seus próprios dispositivos e não o publique. Reiniciar o servidor invalida o link.","linkCopied":"Link copiado","copyFailed":"Não foi possível copiar o link. Verifique as permissões da área de transferência e tente novamente.","generate":"Criar código QR","regenerate":"Gerar novamente","cancel":"Cancelar","retry":"Tentar novamente","qr":"Código QR de login de uso único","warningTitle":"Mantenha este código privado","warning":"Qualquer pessoa com este código pode entrar até que ele seja usado ou expire. Não o compartilhe.","httpWarning":"HTTP envia credenciais sem criptografia. Use apenas em uma rede confiável.","expires":"Expira em {seconds} s","used":"Código utilizado. Confira no celular se o login foi concluído.","expired":"Este código expirou. Crie outro para entrar.","replaced":"Outro código substituiu este. Crie um novo código para continuar.","loading":"Carregando conexão remota","creating":"Criando código de login","cancelling":"Cancelando código de login","unreachable-host":"Este endereço não permite entrar de outro dispositivo; configure um endereço acessível, como um endereço LAN acessível ou um endereço público ou de VPN já configurado.","untrusted-host":"Adicione este endereço aos hosts confiáveis do Host antes de usar qualquer um dos dois métodos de login.","loadFailed":"Não foi possível carregar as configurações de conexão remota. Tente novamente.","createFailed":"Não foi possível confirmar a criação. Um código ainda pode ser válido; criar outro o substitui.","cancelFailed":"Não foi possível confirmar o cancelamento. Este código ainda pode funcionar; tente cancelar novamente.","statusFailed":"Não foi possível confirmar o estado do código. Ele ainda pode funcionar; tente novamente ou cancele.","extra.title":"Entrada fixa","extra.description":"Esta entrada mantém o mesmo endereço após reiniciar. O login por código QR, os pedidos de emparelhamento e o gerenciamento de dispositivos acima usam a conexão remota oficial.","extra.status.ready":"A entrada HTTPS fixa está escutando. O login por código QR, o emparelhamento e o gerenciamento de dispositivos estão disponíveis.","extra.status.notReady":"A entrada fixa ainda não está pronta. Verifique os itens abaixo; o aplicativo para computador continua funcionando.","extra.status.checking":"Verificando a entrada fixa…","extra.recheck":"Verificar novamente","extra.checksLabel":"Verificações da entrada","extra.checks.listening":"Entrada fixa escutando","extra.checks.advertisedUrl":"O endereço oficial corresponde","extra.checks.trusted":"A conexão oficial confia neste endereço","extra.checks.remoteConnection":"Conexão remota oficial carregada","extra.checks.tls":"Certificado TLS","extra.check.ready":"Pronto","extra.check.pending":"Verificando","extra.check.attention":"Requer atenção","extra.address":"Endereço permanente","extra.copyAddress":"Copiar endereço","extra.addressCopied":"Endereço copiado","extra.copyAddressFailed":"Não foi possível copiar o endereço. Verifique as permissões da área de transferência e tente novamente.","extra.copyAddressHint":"Guarde este endereço para acessos futuros. Diferente do link de login de uso único acima, ele não contém credenciais e permanece o mesmo quando o aplicativo para computador é reiniciado.","extra.notConfigured":"Não configurado","extra.issuesTitle":"Por que a entrada fixa não está pronta","extra.issue.config-missing":"Faltam as definições da entrada fixa.","extra.issue.listen-host-invalid":"O endereço de escuta deve ser um único literal de IP, como 127.0.0.1.","extra.issue.listen-host-wildcard":"O endereço de escuta não pode ser um endereço curinga.","extra.issue.listen-port-invalid":"A porta da entrada fixa está ausente ou é inválida (deve estar entre 1 e 65535).","extra.issue.public-url-missing":"O endereço HTTPS público não está configurado.","extra.issue.public-url-invalid":"O endereço público não é um URL válido.","extra.issue.public-url-not-https":"O endereço público deve começar com https://.","extra.issue.public-url-credentials":"O endereço público não pode conter nome de usuário ou senha.","extra.issue.public-url-not-root":"O endereço público deve ser a raiz do site; caminhos, parâmetros de consulta e fragmentos não são compatíveis.","extra.issue.public-url-host-invalid":"O endereço público não pode usar um host curinga, um endereço de loopback nem um endereço não especificado.","extra.issue.cert-path-required":"O arquivo do certificado deve ser configurado com um caminho absoluto.","extra.issue.key-path-required":"O arquivo da chave privada deve ser configurado com um caminho absoluto.","extra.issue.advertised-read-failed":"Não foi possível ler o endereço oficial publicado: {detail}","extra.issue.advertised-mismatch":"O endereço oficial publicado {advertisedUrl} não corresponde à entrada fixa {publicUrl}; defina web-runtime.publicUrl na configuração de implantação.","extra.issue.trust-check-failed":"Não foi possível verificar se a conexão oficial confia neste endereço: {detail}","extra.issue.authority-untrusted":"A conexão oficial não confia em {authority}; adicione este endereço a connection.trustedHosts.","extra.issue.remote-service-missing":"O serviço oficial de conexão remota ainda não foi carregado.","extra.issue.host-starting":"A entrada HTTPS fixa está iniciando.","extra.issue.host-stopped":"A entrada HTTPS fixa foi interrompida.","extra.issue.host-not-listening":"A entrada HTTPS fixa não está escutando.","extra.issue.rpc-missing":"Esta versão do DSH não tem a interface RPC de status do plugin; o status da entrada fixa pode ficar indisponível.","extra.issue.rpc-register-failed":"Não foi possível registrar a interface de status da entrada fixa: {detail}","extra.issue.host-runtime-error":"Erro de execução da entrada fixa: {detail}","extra.issue.tls-read-failed":"Não foi possível ler o certificado TLS ou a chave privada: {detail}","extra.issue.tls-empty":"O certificado TLS ou a chave privada está vazio.","extra.issue.tls-invalid":"O certificado TLS e a chave privada são inválidos ou não correspondem: {detail}","extra.issue.tls-parse-failed":"Não foi possível analisar o certificado TLS: {detail}","extra.issue.tls-not-yet-valid":"O certificado TLS ainda não é válido.","extra.issue.tls-expired":"O certificado TLS expirou; renove-o ou substitua-o primeiro.","extra.issue.tls-host-mismatch":"O certificado TLS não cobre o domínio público {host}.","extra.issue.port-in-use":"A porta fixa {host}:{port} já está em uso.","extra.issue.listen-failed":"Não foi possível iniciar a entrada HTTPS fixa: {detail}","extra.issue.host-status-failed":"Não foi possível ler o status do plugin.","close":"Fechar","extra.checks.lan":"Entrada HTTP da LAN em escuta","extra.lanAddress":"Endereços HTTP da LAN","extra.lanHint":"Na mesma LAN, abra este endereço e entre com uma solicitação de pareamento. QR codes e links únicos continuam apontando para o endereço público.","extra.issue.lan-host-invalid":"Os endereços de escuta da LAN devem ser uma lista de literais IPv4 concretos.","extra.issue.lan-port-invalid":"A porta HTTP da LAN está ausente ou é inválida (1–65535).","extra.issue.lan-no-address":"Nenhum endereço IPv4 privado da LAN foi detectado.","extra.issue.lan-host-conflict":"O endereço da LAN {host} está em conflito com o endereço de escuta da entrada fixa.","extra.issue.lan-port-in-use":"A porta da LAN {host}:{port} já está em uso.","extra.issue.lan-listen-failed":"Não foi possível iniciar a entrada HTTP da LAN em {host}: {detail}","extra.issue.lan-authority-untrusted":"A conexão oficial não confia no endereço da LAN {authority}; reabra e salve as configurações de implantação para sincronizar os hosts confiáveis.","extra.issue.lan-starting":"A entrada HTTP da LAN está iniciando.","extra.issue.lan-runtime-error":"Erro na entrada HTTP da LAN em {host}: {detail}","extra.descriptionLanOnly":"Apenas a entrada HTTP da LAN está ativada; a entrada HTTPS pública não está configurada.","extra.status.readyLan":"A entrada HTTP da LAN está em escuta. Você pode entrar da mesma LAN com uma solicitação de pareamento.","config.sectionTitle":"Configurações avançadas","config.sectionDescription":"Ajuste a validade do login, o código QR, a consulta, os limites de emparelhamento e a vinculação de credenciais da conexão remota oficial.","config.open":"Editar parâmetros da conexão remota","config.title":"Parâmetros da conexão remota","config.subtitle":"Ao salvar, o arquivo de configuração é gravado e o plugin de conexão remota é recarregado; códigos QR e pedidos de emparelhamento pendentes serão invalidados.","config.loading":"Carregando parâmetros da conexão remota…","config.retry":"Tentar novamente","config.save":"Salvar","config.saving":"Salvando…","config.saved":"Parâmetros da conexão remota salvos","config.unset":"Não definido","config.defaultHint":"Padrão: {value}","config.group.login":"Login e dispositivos","config.group.qr":"Código QR e consulta","config.group.pairing":"Limites de pedidos de emparelhamento","config.group.advanced":"Avançado","config.field.cookieMaxAgeDays.label":"Validade do login (dias)","config.field.cookieMaxAgeDays.help":"Por quantos dias uma credencial de login remoto permanece válida após ser emitida.","config.field.browserLogout.label":"Permitir logout remoto de outros dispositivos","config.field.browserLogout.help":"Define se um dispositivo conectado pode revogar os logins por QR ou emparelhamento de outros dispositivos.","config.option.revoke":"Permitir","config.option.none":"Bloquear","config.field.ticketLifetimeMs.label":"Validade do código QR (segundos)","config.field.ticketLifetimeMs.help":"Por quanto tempo um código QR de login recém-criado permanece válido.","config.field.pollIntervalMs.label":"Intervalo de consulta do status do QR (segundos)","config.field.pollIntervalMs.help":"Intervalo com que o painel de configurações consulta o status do código QR. Mínimo de 0,1 segundo.","config.field.logoutRealm.label":"Nome de vinculação de credenciais (logoutRealm)","config.field.logoutRealm.help":"Nome estável para manter a vinculação das credenciais quando a porta interna do host mudar. Deixe vazio para não definir.","config.field.logoutRealm.warning":"Alterar ou limpar pode invalidar os logins atuais nos celulares; será necessário escanear ou emparelhar novamente.","config.field.logoutCloseTimeoutMs.label":"Espera de fechamento das conexões ao sair (segundos)","config.field.logoutCloseTimeoutMs.help":"Tempo máximo de espera pelo fechamento das conexões do dispositivo ao revogar o login.","config.field.pairing.requestTtlMs.label":"Validade do pedido de emparelhamento (segundos)","config.field.pairing.requestTtlMs.help":"Por quanto tempo o pedido permanece válido, incluindo novas tentativas de entrega após a aprovação. Deve ser maior que o intervalo de consulta do emparelhamento.","config.field.pairing.maxRequests.label":"Limite de pedidos mantidos","config.field.pairing.maxRequests.help":"Número máximo de pedidos de emparelhamento mantidos, incluindo os finalizados até expirarem.","config.field.pairing.requestIntervalMs.label":"Intervalo mínimo entre pedidos (segundos)","config.field.pairing.requestIntervalMs.help":"Intervalo mínimo entre novos pedidos de emparelhamento, compartilhado por todos os solicitantes.","config.field.pairing.pollIntervalMs.label":"Intervalo de consulta do status do emparelhamento (segundos)","config.field.pairing.pollIntervalMs.help":"Intervalo com que o solicitante consulta o status e o painel de configurações atualiza a lista.","config.field.pairing.requestTimeoutMs.label":"Tempo limite de uma solicitação (segundos)","config.field.pairing.requestTimeoutMs.help":"Tempo limite de uma solicitação HTTP de emparelhamento, incluindo a leitura da resposta.","config.field.pairing.maxRetries.label":"Tentativas extras após falha","config.field.pairing.maxRetries.help":"Tentativas extras após falhas temporárias de rede, tempo limite, limite de requisições ou servidor.","config.field.pairing.retryMaxDelayMs.label":"Espera máxima do backoff (segundos)","config.field.pairing.retryMaxDelayMs.help":"Espera máxima do backoff exponencial. Não pode ser menor que o intervalo de consulta do emparelhamento.","config.error.empty":"Informe um valor.","config.error.number":"Informe um número válido.","config.error.integer":"Informe um número inteiro.","config.error.range":"Informe um valor entre {min} e {max}.","config.error.integerMin":"Insira um número inteiro de pelo menos {min}.","config.error.option":"Escolha uma opção válida.","config.error.requestTtl":"A validade do pedido deve ser maior que o intervalo de consulta do emparelhamento.","config.error.retryDelay":"A espera máxima do backoff não pode ser menor que o intervalo de consulta do emparelhamento.","config.error.unavailable":"Este ambiente do DSH não oferece o editor de configuração; não é possível editar aqui os parâmetros da conexão remota.","config.error.rowMissing":"A configuração de conexão remota não foi encontrada.","config.error.readFailed":"Não foi possível ler a configuração da conexão remota: {detail}","config.error.invalid":"Há campos inválidos. Verifique e tente novamente.","config.error.saveFailed":"Não foi possível salvar a configuração da conexão remota: {detail}","config.error.unknown":"A solicitação de configuração falhou: {detail}","config.confirm.title":"Alterar o nome de vinculação de credenciais?","config.confirm.body":"Alterar ou limpar o nome de vinculação de credenciais muda a vinculação das credenciais remotas; os logins atuais nos celulares podem deixar de funcionar e exigir novo escaneamento ou emparelhamento. Salvar mesmo assim?","config.confirm.confirm":"Salvar mesmo assim","deploy.sectionTitle":"Implantação e entrada fixa","deploy.sectionDescription":"Configure o endereço público, os hosts confiáveis e a porta e os certificados TLS da entrada fixa local.","deploy.open":"Editar parâmetros de implantação","deploy.title":"Implantação e entrada fixa","deploy.subtitle":"Gerencie o endereço público oficial, os hosts confiáveis e a porta e os certificados da entrada HTTPS fixa local.","deploy.warning.sequence":"Ao salvar, os serviços relacionados são recarregados em sequência; a entrada móvel pode ficar indisponível brevemente e a página se reconectará automaticamente.","deploy.warning.access":"Endereço, lista de hosts, porta ou certificado incorretos podem deixar a entrada móvel inacessível. Depois de alterar a porta ou o endereço, atualize também o túnel ou o encaminhamento de portas externo. Confirme primeiro que os novos valores funcionam.","deploy.warning.mismatch":"O endereço público oficial e o endereço salvo por este plugin são diferentes. Ao salvar, ambos serão unificados com o endereço do formulário.","deploy.warning.trusted":"A lista de hosts confiáveis não inclui atualmente o endereço público {authority}.","deploy.group.address":"Endereço público e confiança","deploy.group.entry":"Entrada fixa local","deploy.field.publicUrl.label":"Endereço público (publicUrl)","deploy.field.publicUrl.help":"Raiz HTTPS do site usada pelos celulares, por exemplo https://phone.example.com/. Ao salvar, atualiza tanto o endereço público oficial quanto o endereço deste plugin.","deploy.field.trustedHosts.label":"Hosts confiáveis (trustedHosts)","deploy.field.trustedHosts.help":"Um host ou host:port por linha; deve incluir o endereço público acima. Um nome de host sem porta confia nesse host em qualquer porta; portas não padrão usam host:port. Sem esquemas, caminhos, credenciais ou curingas.","deploy.field.listenPort.label":"Porta da entrada fixa (listenPort)","deploy.field.listenPort.help":"Porta da entrada HTTPS fixa local, de 1 a 65535. Apenas a porta muda; o endereço de escuta permanece igual.","deploy.field.certFile.label":"Arquivo de certificado TLS (certFile)","deploy.field.certFile.help":"Caminho absoluto da cadeia de certificados. Ela deve cobrir o hostname público e incluir certificados intermediários.","deploy.field.keyFile.label":"Arquivo de chave privada TLS (keyFile)","deploy.field.keyFile.help":"Caminho absoluto da chave privada correspondente ao certificado. O arquivo é lido apenas localmente; seu conteúdo nunca é exibido aqui.","deploy.saved":"Implantação e entrada fixa salvas","deploy.error.required":"Este campo é obrigatório.","deploy.error.publicUrl":"Informe uma raiz HTTPS sem caminhos, parâmetros de consulta, credenciais, curingas ou hosts de loopback.","deploy.error.trustedHost":"Informe um host ou host:port por linha, sem esquemas, caminhos, credenciais ou curingas.","deploy.error.trustedMissing":"A lista de hosts confiáveis deve incluir {authority} para o endereço público.","deploy.error.port":"A porta deve ser um número inteiro entre 1 e 65535.","deploy.error.unavailable":"Este ambiente DSH não oferece um editor de configuração, portanto os parâmetros de implantação não podem ser alterados aqui.","deploy.error.readFailed":"Não foi possível ler a configuração de implantação: {detail}","deploy.error.saveFailed":"Não foi possível salvar a configuração de implantação: {detail}","deploy.error.invalid":"A configuração de implantação é inválida: {detail}","deploy.error.unknown":"Falha na solicitação de configuração de implantação: {detail}","deploy.error.rowMissing":"A entrada de configuração para {row} não foi encontrada.","deploy.error.applyFailed":"Não foi possível atualizar {row}: {detail}","deploy.error.verifyFailed":"Não foi possível confirmar que {row} entrou em vigor. Reabra a configuração para verificar.","deploy.error.partial":"Algumas configurações podem já estar ativas, mas uma etapa posterior falhou: {detail}. Reabra a configuração para revisar os valores atuais.","deploy.row.connection":"hosts confiáveis","deploy.row.webRuntime":"endereço público","deploy.row.plugin":"entrada fixa local","deploy.group.lan":"Acesso à LAN","deploy.field.lanAccess.label":"Permitir acesso HTTP pela LAN","deploy.field.lanAccess.help":"Inicia uma entrada HTTP sem criptografia nos endereços IPv4 privados deste computador (porta padrão 3091 ou a mesma da entrada fixa). Não exige certificado. Para usar apenas a LAN, limpe a URL pública, os hosts confiáveis e os campos de certificado/chave e salve. Use apenas numa LAN confiável; o celular entra com solicitação de pareamento.","deploy.warning.lan":"O HTTP na LAN não é criptografado: códigos de pareamento e o cookie de sessão trafegam em texto puro na rede local. Ative apenas em redes confiáveis.","deploy.lan.addresses":"Endereços na LAN: {urls}","deploy.error.lanNoAddress":"Nenhum endereço IPv4 privado da LAN foi detectado neste computador; não é possível ativar o HTTP na LAN.","device.title":"Gerenciamento de dispositivos","device.list":"Dispositivos","device.order":"Se identificado, este dispositivo aparece primeiro. Os demais são ordenados pelo último login, com dispositivos sem registro no fim.","device.loading":"Carregando dispositivos","device.loadFailed":"Não foi possível carregar os dispositivos","device.reload":"Recarregar","device.current":"Este dispositivo","device.phone":"Dispositivo móvel","device.desktop":"Cliente de desktop","device.browser":"Navegador","device.unknownDevice":"Dispositivo desconhecido","device.browserOnPlatform":"{browser} no {platform}","device.kindOnPlatform":"{kind} no {platform}","device.recent":"Último login","device.live":"Online","device.pairing":"Emparelhando","device.waitingForConnection":"Aguardando conexão","device.disconnected":"Offline","device.unknownPresence":"Conexão desconhecida","device.logout":"Sair","device.confirm.logout":"Sair de {name}?","device.impact.logout":"Este dispositivo precisará fazer login novamente para se conectar.","device.actionFor":"{action} · {name}","device.logout.completed":"As sessões associadas a {name} foram encerradas","device.logout.partial":"Apenas algumas sessões de {name} foram encerradas","device.logout.failed":"Não foi possível encerrar todas as sessões de {name}","device.logout.unknown":"Não foi possível confirmar a saída de {name}","device.logout.not-found":"{name} não está mais na lista de dispositivos","device.logout.in-progress":"A saída de {name} já está em andamento","device.logout.no-known-issuer":"Nenhuma sessão associada a {name} foi encontrada","device.logout.unsupported":"{name} não permite encerrar a sessão remotamente","device.logout.current-device":"Use outro dispositivo para sair de {name}","device.logout.device-required":"Este navegador precisa ser reconhecido para encerrar a sessão de {name}"}};
//---------------------------------------------------------------------
//
// QR Code Generator for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//  http://www.opensource.org/licenses/mit-license.php
//
// The word 'QR Code' is registered trademark of
// DENSO WAVE INCORPORATED
//  http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------

var qrcode = function() {

  //---------------------------------------------------------------------
  // qrcode
  //---------------------------------------------------------------------

  /**
   * qrcode
   * @param typeNumber 1 to 40
   * @param errorCorrectionLevel 'L','M','Q','H'
   */
  var qrcode = function(typeNumber, errorCorrectionLevel) {

    var PAD0 = 0xEC;
    var PAD1 = 0x11;

    var _typeNumber = typeNumber;
    var _errorCorrectionLevel = QRErrorCorrectionLevel[errorCorrectionLevel];
    var _modules = null;
    var _moduleCount = 0;
    var _dataCache = null;
    var _dataList = [];

    var _this = {};

    var makeImpl = function(test, maskPattern) {

      _moduleCount = _typeNumber * 4 + 17;
      _modules = function(moduleCount) {
        var modules = new Array(moduleCount);
        for (var row = 0; row < moduleCount; row += 1) {
          modules[row] = new Array(moduleCount);
          for (var col = 0; col < moduleCount; col += 1) {
            modules[row][col] = null;
          }
        }
        return modules;
      }(_moduleCount);

      setupPositionProbePattern(0, 0);
      setupPositionProbePattern(_moduleCount - 7, 0);
      setupPositionProbePattern(0, _moduleCount - 7);
      setupPositionAdjustPattern();
      setupTimingPattern();
      setupTypeInfo(test, maskPattern);

      if (_typeNumber >= 7) {
        setupTypeNumber(test);
      }

      if (_dataCache == null) {
        _dataCache = createData(_typeNumber, _errorCorrectionLevel, _dataList);
      }

      mapData(_dataCache, maskPattern);
    };

    var setupPositionProbePattern = function(row, col) {

      for (var r = -1; r <= 7; r += 1) {

        if (row + r <= -1 || _moduleCount <= row + r) continue;

        for (var c = -1; c <= 7; c += 1) {

          if (col + c <= -1 || _moduleCount <= col + c) continue;

          if ( (0 <= r && r <= 6 && (c == 0 || c == 6) )
              || (0 <= c && c <= 6 && (r == 0 || r == 6) )
              || (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
            _modules[row + r][col + c] = true;
          } else {
            _modules[row + r][col + c] = false;
          }
        }
      }
    };

    var getBestMaskPattern = function() {

      var minLostPoint = 0;
      var pattern = 0;

      for (var i = 0; i < 8; i += 1) {

        makeImpl(true, i);

        var lostPoint = QRUtil.getLostPoint(_this);

        if (i == 0 || minLostPoint > lostPoint) {
          minLostPoint = lostPoint;
          pattern = i;
        }
      }

      return pattern;
    };

    var setupTimingPattern = function() {

      for (var r = 8; r < _moduleCount - 8; r += 1) {
        if (_modules[r][6] != null) {
          continue;
        }
        _modules[r][6] = (r % 2 == 0);
      }

      for (var c = 8; c < _moduleCount - 8; c += 1) {
        if (_modules[6][c] != null) {
          continue;
        }
        _modules[6][c] = (c % 2 == 0);
      }
    };

    var setupPositionAdjustPattern = function() {

      var pos = QRUtil.getPatternPosition(_typeNumber);

      for (var i = 0; i < pos.length; i += 1) {

        for (var j = 0; j < pos.length; j += 1) {

          var row = pos[i];
          var col = pos[j];

          if (_modules[row][col] != null) {
            continue;
          }

          for (var r = -2; r <= 2; r += 1) {

            for (var c = -2; c <= 2; c += 1) {

              if (r == -2 || r == 2 || c == -2 || c == 2
                  || (r == 0 && c == 0) ) {
                _modules[row + r][col + c] = true;
              } else {
                _modules[row + r][col + c] = false;
              }
            }
          }
        }
      }
    };

    var setupTypeNumber = function(test) {

      var bits = QRUtil.getBCHTypeNumber(_typeNumber);

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[Math.floor(i / 3)][i % 3 + _moduleCount - 8 - 3] = mod;
      }

      for (var i = 0; i < 18; i += 1) {
        var mod = (!test && ( (bits >> i) & 1) == 1);
        _modules[i % 3 + _moduleCount - 8 - 3][Math.floor(i / 3)] = mod;
      }
    };

    var setupTypeInfo = function(test, maskPattern) {

      var data = (_errorCorrectionLevel << 3) | maskPattern;
      var bits = QRUtil.getBCHTypeInfo(data);

      // vertical
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 6) {
          _modules[i][8] = mod;
        } else if (i < 8) {
          _modules[i + 1][8] = mod;
        } else {
          _modules[_moduleCount - 15 + i][8] = mod;
        }
      }

      // horizontal
      for (var i = 0; i < 15; i += 1) {

        var mod = (!test && ( (bits >> i) & 1) == 1);

        if (i < 8) {
          _modules[8][_moduleCount - i - 1] = mod;
        } else if (i < 9) {
          _modules[8][15 - i - 1 + 1] = mod;
        } else {
          _modules[8][15 - i - 1] = mod;
        }
      }

      // fixed module
      _modules[_moduleCount - 8][8] = (!test);
    };

    var mapData = function(data, maskPattern) {

      var inc = -1;
      var row = _moduleCount - 1;
      var bitIndex = 7;
      var byteIndex = 0;
      var maskFunc = QRUtil.getMaskFunction(maskPattern);

      for (var col = _moduleCount - 1; col > 0; col -= 2) {

        if (col == 6) col -= 1;

        while (true) {

          for (var c = 0; c < 2; c += 1) {

            if (_modules[row][col - c] == null) {

              var dark = false;

              if (byteIndex < data.length) {
                dark = ( ( (data[byteIndex] >>> bitIndex) & 1) == 1);
              }

              var mask = maskFunc(row, col - c);

              if (mask) {
                dark = !dark;
              }

              _modules[row][col - c] = dark;
              bitIndex -= 1;

              if (bitIndex == -1) {
                byteIndex += 1;
                bitIndex = 7;
              }
            }
          }

          row += inc;

          if (row < 0 || _moduleCount <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    };

    var createBytes = function(buffer, rsBlocks) {

      var offset = 0;

      var maxDcCount = 0;
      var maxEcCount = 0;

      var dcdata = new Array(rsBlocks.length);
      var ecdata = new Array(rsBlocks.length);

      for (var r = 0; r < rsBlocks.length; r += 1) {

        var dcCount = rsBlocks[r].dataCount;
        var ecCount = rsBlocks[r].totalCount - dcCount;

        maxDcCount = Math.max(maxDcCount, dcCount);
        maxEcCount = Math.max(maxEcCount, ecCount);

        dcdata[r] = new Array(dcCount);

        for (var i = 0; i < dcdata[r].length; i += 1) {
          dcdata[r][i] = 0xff & buffer.getBuffer()[i + offset];
        }
        offset += dcCount;

        var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
        var rawPoly = qrPolynomial(dcdata[r], rsPoly.getLength() - 1);

        var modPoly = rawPoly.mod(rsPoly);
        ecdata[r] = new Array(rsPoly.getLength() - 1);
        for (var i = 0; i < ecdata[r].length; i += 1) {
          var modIndex = i + modPoly.getLength() - ecdata[r].length;
          ecdata[r][i] = (modIndex >= 0)? modPoly.getAt(modIndex) : 0;
        }
      }

      var totalCodeCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalCodeCount += rsBlocks[i].totalCount;
      }

      var data = new Array(totalCodeCount);
      var index = 0;

      for (var i = 0; i < maxDcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < dcdata[r].length) {
            data[index] = dcdata[r][i];
            index += 1;
          }
        }
      }

      for (var i = 0; i < maxEcCount; i += 1) {
        for (var r = 0; r < rsBlocks.length; r += 1) {
          if (i < ecdata[r].length) {
            data[index] = ecdata[r][i];
            index += 1;
          }
        }
      }

      return data;
    };

    var createData = function(typeNumber, errorCorrectionLevel, dataList) {

      var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectionLevel);

      var buffer = qrBitBuffer();

      for (var i = 0; i < dataList.length; i += 1) {
        var data = dataList[i];
        buffer.put(data.getMode(), 4);
        buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
        data.write(buffer);
      }

      // calc num max data.
      var totalDataCount = 0;
      for (var i = 0; i < rsBlocks.length; i += 1) {
        totalDataCount += rsBlocks[i].dataCount;
      }

      if (buffer.getLengthInBits() > totalDataCount * 8) {
        throw 'code length overflow. ('
          + buffer.getLengthInBits()
          + '>'
          + totalDataCount * 8
          + ')';
      }

      // end code
      if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
        buffer.put(0, 4);
      }

      // padding
      while (buffer.getLengthInBits() % 8 != 0) {
        buffer.putBit(false);
      }

      // padding
      while (true) {

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD0, 8);

        if (buffer.getLengthInBits() >= totalDataCount * 8) {
          break;
        }
        buffer.put(PAD1, 8);
      }

      return createBytes(buffer, rsBlocks);
    };

    _this.addData = function(data, mode) {

      mode = mode || 'Byte';

      var newData = null;

      switch(mode) {
      case 'Numeric' :
        newData = qrNumber(data);
        break;
      case 'Alphanumeric' :
        newData = qrAlphaNum(data);
        break;
      case 'Byte' :
        newData = qr8BitByte(data);
        break;
      case 'Kanji' :
        newData = qrKanji(data);
        break;
      default :
        throw 'mode:' + mode;
      }

      _dataList.push(newData);
      _dataCache = null;
    };

    _this.isDark = function(row, col) {
      if (row < 0 || _moduleCount <= row || col < 0 || _moduleCount <= col) {
        throw row + ',' + col;
      }
      return _modules[row][col];
    };

    _this.getModuleCount = function() {
      return _moduleCount;
    };

    _this.make = function() {
      if (_typeNumber < 1) {
        var typeNumber = 1;

        for (; typeNumber < 40; typeNumber++) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, _errorCorrectionLevel);
          var buffer = qrBitBuffer();

          for (var i = 0; i < _dataList.length; i++) {
            var data = _dataList[i];
            buffer.put(data.getMode(), 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.getMode(), typeNumber) );
            data.write(buffer);
          }

          var totalDataCount = 0;
          for (var i = 0; i < rsBlocks.length; i++) {
            totalDataCount += rsBlocks[i].dataCount;
          }

          if (buffer.getLengthInBits() <= totalDataCount * 8) {
            break;
          }
        }

        _typeNumber = typeNumber;
      }

      makeImpl(false, getBestMaskPattern() );
    };

    _this.createTableTag = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var qrHtml = '';

      qrHtml += '<table style="';
      qrHtml += ' border-width: 0px; border-style: none;';
      qrHtml += ' border-collapse: collapse;';
      qrHtml += ' padding: 0px; margin: ' + margin + 'px;';
      qrHtml += '">';
      qrHtml += '<tbody>';

      for (var r = 0; r < _this.getModuleCount(); r += 1) {

        qrHtml += '<tr>';

        for (var c = 0; c < _this.getModuleCount(); c += 1) {
          qrHtml += '<td style="';
          qrHtml += ' border-width: 0px; border-style: none;';
          qrHtml += ' border-collapse: collapse;';
          qrHtml += ' padding: 0px; margin: 0px;';
          qrHtml += ' width: ' + cellSize + 'px;';
          qrHtml += ' height: ' + cellSize + 'px;';
          qrHtml += ' background-color: ';
          qrHtml += _this.isDark(r, c)? '#000000' : '#ffffff';
          qrHtml += ';';
          qrHtml += '"/>';
        }

        qrHtml += '</tr>';
      }

      qrHtml += '</tbody>';
      qrHtml += '</table>';

      return qrHtml;
    };

    _this.createSvgTag = function(cellSize, margin, alt, title) {

      var opts = {};
      if (typeof arguments[0] == 'object') {
        // Called by options.
        opts = arguments[0];
        // overwrite cellSize and margin.
        cellSize = opts.cellSize;
        margin = opts.margin;
        alt = opts.alt;
        title = opts.title;
      }

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      // Compose alt property surrogate
      alt = (typeof alt === 'string') ? {text: alt} : alt || {};
      alt.text = alt.text || null;
      alt.id = (alt.text) ? alt.id || 'qrcode-description' : null;

      // Compose title property surrogate
      title = (typeof title === 'string') ? {text: title} : title || {};
      title.text = title.text || null;
      title.id = (title.text) ? title.id || 'qrcode-title' : null;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var c, mc, r, mr, qrSvg='', rect;

      rect = 'l' + cellSize + ',0 0,' + cellSize +
        ' -' + cellSize + ',0 0,-' + cellSize + 'z ';

      qrSvg += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"';
      qrSvg += !opts.scalable ? ' width="' + size + 'px" height="' + size + 'px"' : '';
      qrSvg += ' viewBox="0 0 ' + size + ' ' + size + '" ';
      qrSvg += ' preserveAspectRatio="xMinYMin meet"';
      qrSvg += (title.text || alt.text) ? ' role="img" aria-labelledby="' +
          escapeXml([title.id, alt.id].join(' ').trim() ) + '"' : '';
      qrSvg += '>';
      qrSvg += (title.text) ? '<title id="' + escapeXml(title.id) + '">' +
          escapeXml(title.text) + '</title>' : '';
      qrSvg += (alt.text) ? '<description id="' + escapeXml(alt.id) + '">' +
          escapeXml(alt.text) + '</description>' : '';
      qrSvg += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>';
      qrSvg += '<path d="';

      for (r = 0; r < _this.getModuleCount(); r += 1) {
        mr = r * cellSize + margin;
        for (c = 0; c < _this.getModuleCount(); c += 1) {
          if (_this.isDark(r, c) ) {
            mc = c*cellSize+margin;
            qrSvg += 'M' + mc + ',' + mr + rect;
          }
        }
      }

      qrSvg += '" stroke="transparent" fill="black"/>';
      qrSvg += '</svg>';

      return qrSvg;
    };

    _this.createDataURL = function(cellSize, margin) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      return createDataURL(size, size, function(x, y) {
        if (min <= x && x < max && min <= y && y < max) {
          var c = Math.floor( (x - min) / cellSize);
          var r = Math.floor( (y - min) / cellSize);
          return _this.isDark(r, c)? 0 : 1;
        } else {
          return 1;
        }
      } );
    };

    _this.createImgTag = function(cellSize, margin, alt) {

      cellSize = cellSize || 2;
      margin = (typeof margin == 'undefined')? cellSize * 4 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;

      var img = '';
      img += '<img';
      img += '\u0020src="';
      img += _this.createDataURL(cellSize, margin);
      img += '"';
      img += '\u0020width="';
      img += size;
      img += '"';
      img += '\u0020height="';
      img += size;
      img += '"';
      if (alt) {
        img += '\u0020alt="';
        img += escapeXml(alt);
        img += '"';
      }
      img += '/>';

      return img;
    };

    var escapeXml = function(s) {
      var escaped = '';
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charAt(i);
        switch(c) {
        case '<': escaped += '&lt;'; break;
        case '>': escaped += '&gt;'; break;
        case '&': escaped += '&amp;'; break;
        case '"': escaped += '&quot;'; break;
        default : escaped += c; break;
        }
      }
      return escaped;
    };

    var _createHalfASCII = function(margin) {
      var cellSize = 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r1, r2, p;

      var blocks = {
        '██': '█',
        '█ ': '▀',
        ' █': '▄',
        '  ': ' '
      };

      var blocksLastLineNoMargin = {
        '██': '▀',
        '█ ': '▀',
        ' █': ' ',
        '  ': ' '
      };

      var ascii = '';
      for (y = 0; y < size; y += 2) {
        r1 = Math.floor((y - min) / cellSize);
        r2 = Math.floor((y + 1 - min) / cellSize);
        for (x = 0; x < size; x += 1) {
          p = '█';

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r1, Math.floor((x - min) / cellSize))) {
            p = ' ';
          }

          if (min <= x && x < max && min <= y+1 && y+1 < max && _this.isDark(r2, Math.floor((x - min) / cellSize))) {
            p += ' ';
          }
          else {
            p += '█';
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          ascii += (margin < 1 && y+1 >= max) ? blocksLastLineNoMargin[p] : blocks[p];
        }

        ascii += '\n';
      }

      if (size % 2 && margin > 0) {
        return ascii.substring(0, ascii.length - size - 1) + Array(size+1).join('▀');
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.createASCII = function(cellSize, margin) {
      cellSize = cellSize || 1;

      if (cellSize < 2) {
        return _createHalfASCII(margin);
      }

      cellSize -= 1;
      margin = (typeof margin == 'undefined')? cellSize * 2 : margin;

      var size = _this.getModuleCount() * cellSize + margin * 2;
      var min = margin;
      var max = size - margin;

      var y, x, r, p;

      var white = Array(cellSize+1).join('██');
      var black = Array(cellSize+1).join('  ');

      var ascii = '';
      var line = '';
      for (y = 0; y < size; y += 1) {
        r = Math.floor( (y - min) / cellSize);
        line = '';
        for (x = 0; x < size; x += 1) {
          p = 1;

          if (min <= x && x < max && min <= y && y < max && _this.isDark(r, Math.floor((x - min) / cellSize))) {
            p = 0;
          }

          // Output 2 characters per pixel, to create full square. 1 character per pixels gives only half width of square.
          line += p ? white : black;
        }

        for (r = 0; r < cellSize; r += 1) {
          ascii += line + '\n';
        }
      }

      return ascii.substring(0, ascii.length-1);
    };

    _this.renderTo2dContext = function(context, cellSize) {
      cellSize = cellSize || 2;
      var length = _this.getModuleCount();
      for (var row = 0; row < length; row++) {
        for (var col = 0; col < length; col++) {
          context.fillStyle = _this.isDark(row, col) ? 'black' : 'white';
          context.fillRect(row * cellSize, col * cellSize, cellSize, cellSize);
        }
      }
    }

    return _this;
  };

  //---------------------------------------------------------------------
  // qrcode.stringToBytes
  //---------------------------------------------------------------------

  qrcode.stringToBytesFuncs = {
    'default' : function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        bytes.push(c & 0xff);
      }
      return bytes;
    }
  };

  qrcode.stringToBytes = qrcode.stringToBytesFuncs['default'];

  //---------------------------------------------------------------------
  // qrcode.createStringToBytes
  //---------------------------------------------------------------------

  /**
   * @param unicodeData base64 string of byte array.
   * [16bit Unicode],[16bit Bytes], ...
   * @param numChars
   */
  qrcode.createStringToBytes = function(unicodeData, numChars) {

    // create conversion map.

    var unicodeMap = function() {

      var bin = base64DecodeInputStream(unicodeData);
      var read = function() {
        var b = bin.read();
        if (b == -1) throw 'eof';
        return b;
      };

      var count = 0;
      var unicodeMap = {};
      while (true) {
        var b0 = bin.read();
        if (b0 == -1) break;
        var b1 = read();
        var b2 = read();
        var b3 = read();
        var k = String.fromCharCode( (b0 << 8) | b1);
        var v = (b2 << 8) | b3;
        unicodeMap[k] = v;
        count += 1;
      }
      if (count != numChars) {
        throw count + ' != ' + numChars;
      }

      return unicodeMap;
    }();

    var unknownChar = '?'.charCodeAt(0);

    return function(s) {
      var bytes = [];
      for (var i = 0; i < s.length; i += 1) {
        var c = s.charCodeAt(i);
        if (c < 128) {
          bytes.push(c);
        } else {
          var b = unicodeMap[s.charAt(i)];
          if (typeof b == 'number') {
            if ( (b & 0xff) == b) {
              // 1byte
              bytes.push(b);
            } else {
              // 2bytes
              bytes.push(b >>> 8);
              bytes.push(b & 0xff);
            }
          } else {
            bytes.push(unknownChar);
          }
        }
      }
      return bytes;
    };
  };

  //---------------------------------------------------------------------
  // QRMode
  //---------------------------------------------------------------------

  var QRMode = {
    MODE_NUMBER :    1 << 0,
    MODE_ALPHA_NUM : 1 << 1,
    MODE_8BIT_BYTE : 1 << 2,
    MODE_KANJI :     1 << 3
  };

  //---------------------------------------------------------------------
  // QRErrorCorrectionLevel
  //---------------------------------------------------------------------

  var QRErrorCorrectionLevel = {
    L : 1,
    M : 0,
    Q : 3,
    H : 2
  };

  //---------------------------------------------------------------------
  // QRMaskPattern
  //---------------------------------------------------------------------

  var QRMaskPattern = {
    PATTERN000 : 0,
    PATTERN001 : 1,
    PATTERN010 : 2,
    PATTERN011 : 3,
    PATTERN100 : 4,
    PATTERN101 : 5,
    PATTERN110 : 6,
    PATTERN111 : 7
  };

  //---------------------------------------------------------------------
  // QRUtil
  //---------------------------------------------------------------------

  var QRUtil = function() {

    var PATTERN_POSITION_TABLE = [
      [],
      [6, 18],
      [6, 22],
      [6, 26],
      [6, 30],
      [6, 34],
      [6, 22, 38],
      [6, 24, 42],
      [6, 26, 46],
      [6, 28, 50],
      [6, 30, 54],
      [6, 32, 58],
      [6, 34, 62],
      [6, 26, 46, 66],
      [6, 26, 48, 70],
      [6, 26, 50, 74],
      [6, 30, 54, 78],
      [6, 30, 56, 82],
      [6, 30, 58, 86],
      [6, 34, 62, 90],
      [6, 28, 50, 72, 94],
      [6, 26, 50, 74, 98],
      [6, 30, 54, 78, 102],
      [6, 28, 54, 80, 106],
      [6, 32, 58, 84, 110],
      [6, 30, 58, 86, 114],
      [6, 34, 62, 90, 118],
      [6, 26, 50, 74, 98, 122],
      [6, 30, 54, 78, 102, 126],
      [6, 26, 52, 78, 104, 130],
      [6, 30, 56, 82, 108, 134],
      [6, 34, 60, 86, 112, 138],
      [6, 30, 58, 86, 114, 142],
      [6, 34, 62, 90, 118, 146],
      [6, 30, 54, 78, 102, 126, 150],
      [6, 24, 50, 76, 102, 128, 154],
      [6, 28, 54, 80, 106, 132, 158],
      [6, 32, 58, 84, 110, 136, 162],
      [6, 26, 54, 82, 110, 138, 166],
      [6, 30, 58, 86, 114, 142, 170]
    ];
    var G15 = (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0);
    var G18 = (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0);
    var G15_MASK = (1 << 14) | (1 << 12) | (1 << 10) | (1 << 4) | (1 << 1);

    var _this = {};

    var getBCHDigit = function(data) {
      var digit = 0;
      while (data != 0) {
        digit += 1;
        data >>>= 1;
      }
      return digit;
    };

    _this.getBCHTypeInfo = function(data) {
      var d = data << 10;
      while (getBCHDigit(d) - getBCHDigit(G15) >= 0) {
        d ^= (G15 << (getBCHDigit(d) - getBCHDigit(G15) ) );
      }
      return ( (data << 10) | d) ^ G15_MASK;
    };

    _this.getBCHTypeNumber = function(data) {
      var d = data << 12;
      while (getBCHDigit(d) - getBCHDigit(G18) >= 0) {
        d ^= (G18 << (getBCHDigit(d) - getBCHDigit(G18) ) );
      }
      return (data << 12) | d;
    };

    _this.getPatternPosition = function(typeNumber) {
      return PATTERN_POSITION_TABLE[typeNumber - 1];
    };

    _this.getMaskFunction = function(maskPattern) {

      switch (maskPattern) {

      case QRMaskPattern.PATTERN000 :
        return function(i, j) { return (i + j) % 2 == 0; };
      case QRMaskPattern.PATTERN001 :
        return function(i, j) { return i % 2 == 0; };
      case QRMaskPattern.PATTERN010 :
        return function(i, j) { return j % 3 == 0; };
      case QRMaskPattern.PATTERN011 :
        return function(i, j) { return (i + j) % 3 == 0; };
      case QRMaskPattern.PATTERN100 :
        return function(i, j) { return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 == 0; };
      case QRMaskPattern.PATTERN101 :
        return function(i, j) { return (i * j) % 2 + (i * j) % 3 == 0; };
      case QRMaskPattern.PATTERN110 :
        return function(i, j) { return ( (i * j) % 2 + (i * j) % 3) % 2 == 0; };
      case QRMaskPattern.PATTERN111 :
        return function(i, j) { return ( (i * j) % 3 + (i + j) % 2) % 2 == 0; };

      default :
        throw 'bad maskPattern:' + maskPattern;
      }
    };

    _this.getErrorCorrectPolynomial = function(errorCorrectLength) {
      var a = qrPolynomial([1], 0);
      for (var i = 0; i < errorCorrectLength; i += 1) {
        a = a.multiply(qrPolynomial([1, QRMath.gexp(i)], 0) );
      }
      return a;
    };

    _this.getLengthInBits = function(mode, type) {

      if (1 <= type && type < 10) {

        // 1 - 9

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 10;
        case QRMode.MODE_ALPHA_NUM : return 9;
        case QRMode.MODE_8BIT_BYTE : return 8;
        case QRMode.MODE_KANJI     : return 8;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 27) {

        // 10 - 26

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 12;
        case QRMode.MODE_ALPHA_NUM : return 11;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 10;
        default :
          throw 'mode:' + mode;
        }

      } else if (type < 41) {

        // 27 - 40

        switch(mode) {
        case QRMode.MODE_NUMBER    : return 14;
        case QRMode.MODE_ALPHA_NUM : return 13;
        case QRMode.MODE_8BIT_BYTE : return 16;
        case QRMode.MODE_KANJI     : return 12;
        default :
          throw 'mode:' + mode;
        }

      } else {
        throw 'type:' + type;
      }
    };

    _this.getLostPoint = function(qrcode) {

      var moduleCount = qrcode.getModuleCount();

      var lostPoint = 0;

      // LEVEL1

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount; col += 1) {

          var sameCount = 0;
          var dark = qrcode.isDark(row, col);

          for (var r = -1; r <= 1; r += 1) {

            if (row + r < 0 || moduleCount <= row + r) {
              continue;
            }

            for (var c = -1; c <= 1; c += 1) {

              if (col + c < 0 || moduleCount <= col + c) {
                continue;
              }

              if (r == 0 && c == 0) {
                continue;
              }

              if (dark == qrcode.isDark(row + r, col + c) ) {
                sameCount += 1;
              }
            }
          }

          if (sameCount > 5) {
            lostPoint += (3 + sameCount - 5);
          }
        }
      };

      // LEVEL2

      for (var row = 0; row < moduleCount - 1; row += 1) {
        for (var col = 0; col < moduleCount - 1; col += 1) {
          var count = 0;
          if (qrcode.isDark(row, col) ) count += 1;
          if (qrcode.isDark(row + 1, col) ) count += 1;
          if (qrcode.isDark(row, col + 1) ) count += 1;
          if (qrcode.isDark(row + 1, col + 1) ) count += 1;
          if (count == 0 || count == 4) {
            lostPoint += 3;
          }
        }
      }

      // LEVEL3

      for (var row = 0; row < moduleCount; row += 1) {
        for (var col = 0; col < moduleCount - 6; col += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row, col + 1)
              &&  qrcode.isDark(row, col + 2)
              &&  qrcode.isDark(row, col + 3)
              &&  qrcode.isDark(row, col + 4)
              && !qrcode.isDark(row, col + 5)
              &&  qrcode.isDark(row, col + 6) ) {
            lostPoint += 40;
          }
        }
      }

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount - 6; row += 1) {
          if (qrcode.isDark(row, col)
              && !qrcode.isDark(row + 1, col)
              &&  qrcode.isDark(row + 2, col)
              &&  qrcode.isDark(row + 3, col)
              &&  qrcode.isDark(row + 4, col)
              && !qrcode.isDark(row + 5, col)
              &&  qrcode.isDark(row + 6, col) ) {
            lostPoint += 40;
          }
        }
      }

      // LEVEL4

      var darkCount = 0;

      for (var col = 0; col < moduleCount; col += 1) {
        for (var row = 0; row < moduleCount; row += 1) {
          if (qrcode.isDark(row, col) ) {
            darkCount += 1;
          }
        }
      }

      var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
      lostPoint += ratio * 10;

      return lostPoint;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // QRMath
  //---------------------------------------------------------------------

  var QRMath = function() {

    var EXP_TABLE = new Array(256);
    var LOG_TABLE = new Array(256);

    // initialize tables
    for (var i = 0; i < 8; i += 1) {
      EXP_TABLE[i] = 1 << i;
    }
    for (var i = 8; i < 256; i += 1) {
      EXP_TABLE[i] = EXP_TABLE[i - 4]
        ^ EXP_TABLE[i - 5]
        ^ EXP_TABLE[i - 6]
        ^ EXP_TABLE[i - 8];
    }
    for (var i = 0; i < 255; i += 1) {
      LOG_TABLE[EXP_TABLE[i] ] = i;
    }

    var _this = {};

    _this.glog = function(n) {

      if (n < 1) {
        throw 'glog(' + n + ')';
      }

      return LOG_TABLE[n];
    };

    _this.gexp = function(n) {

      while (n < 0) {
        n += 255;
      }

      while (n >= 256) {
        n -= 255;
      }

      return EXP_TABLE[n];
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrPolynomial
  //---------------------------------------------------------------------

  function qrPolynomial(num, shift) {

    if (typeof num.length == 'undefined') {
      throw num.length + '/' + shift;
    }

    var _num = function() {
      var offset = 0;
      while (offset < num.length && num[offset] == 0) {
        offset += 1;
      }
      var _num = new Array(num.length - offset + shift);
      for (var i = 0; i < num.length - offset; i += 1) {
        _num[i] = num[i + offset];
      }
      return _num;
    }();

    var _this = {};

    _this.getAt = function(index) {
      return _num[index];
    };

    _this.getLength = function() {
      return _num.length;
    };

    _this.multiply = function(e) {

      var num = new Array(_this.getLength() + e.getLength() - 1);

      for (var i = 0; i < _this.getLength(); i += 1) {
        for (var j = 0; j < e.getLength(); j += 1) {
          num[i + j] ^= QRMath.gexp(QRMath.glog(_this.getAt(i) ) + QRMath.glog(e.getAt(j) ) );
        }
      }

      return qrPolynomial(num, 0);
    };

    _this.mod = function(e) {

      if (_this.getLength() - e.getLength() < 0) {
        return _this;
      }

      var ratio = QRMath.glog(_this.getAt(0) ) - QRMath.glog(e.getAt(0) );

      var num = new Array(_this.getLength() );
      for (var i = 0; i < _this.getLength(); i += 1) {
        num[i] = _this.getAt(i);
      }

      for (var i = 0; i < e.getLength(); i += 1) {
        num[i] ^= QRMath.gexp(QRMath.glog(e.getAt(i) ) + ratio);
      }

      // recursive call
      return qrPolynomial(num, 0).mod(e);
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // QRRSBlock
  //---------------------------------------------------------------------

  var QRRSBlock = function() {

    var RS_BLOCK_TABLE = [

      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19],
      [1, 26, 16],
      [1, 26, 13],
      [1, 26, 9],

      // 2
      [1, 44, 34],
      [1, 44, 28],
      [1, 44, 22],
      [1, 44, 16],

      // 3
      [1, 70, 55],
      [1, 70, 44],
      [2, 35, 17],
      [2, 35, 13],

      // 4
      [1, 100, 80],
      [2, 50, 32],
      [2, 50, 24],
      [4, 25, 9],

      // 5
      [1, 134, 108],
      [2, 67, 43],
      [2, 33, 15, 2, 34, 16],
      [2, 33, 11, 2, 34, 12],

      // 6
      [2, 86, 68],
      [4, 43, 27],
      [4, 43, 19],
      [4, 43, 15],

      // 7
      [2, 98, 78],
      [4, 49, 31],
      [2, 32, 14, 4, 33, 15],
      [4, 39, 13, 1, 40, 14],

      // 8
      [2, 121, 97],
      [2, 60, 38, 2, 61, 39],
      [4, 40, 18, 2, 41, 19],
      [4, 40, 14, 2, 41, 15],

      // 9
      [2, 146, 116],
      [3, 58, 36, 2, 59, 37],
      [4, 36, 16, 4, 37, 17],
      [4, 36, 12, 4, 37, 13],

      // 10
      [2, 86, 68, 2, 87, 69],
      [4, 69, 43, 1, 70, 44],
      [6, 43, 19, 2, 44, 20],
      [6, 43, 15, 2, 44, 16],

      // 11
      [4, 101, 81],
      [1, 80, 50, 4, 81, 51],
      [4, 50, 22, 4, 51, 23],
      [3, 36, 12, 8, 37, 13],

      // 12
      [2, 116, 92, 2, 117, 93],
      [6, 58, 36, 2, 59, 37],
      [4, 46, 20, 6, 47, 21],
      [7, 42, 14, 4, 43, 15],

      // 13
      [4, 133, 107],
      [8, 59, 37, 1, 60, 38],
      [8, 44, 20, 4, 45, 21],
      [12, 33, 11, 4, 34, 12],

      // 14
      [3, 145, 115, 1, 146, 116],
      [4, 64, 40, 5, 65, 41],
      [11, 36, 16, 5, 37, 17],
      [11, 36, 12, 5, 37, 13],

      // 15
      [5, 109, 87, 1, 110, 88],
      [5, 65, 41, 5, 66, 42],
      [5, 54, 24, 7, 55, 25],
      [11, 36, 12, 7, 37, 13],

      // 16
      [5, 122, 98, 1, 123, 99],
      [7, 73, 45, 3, 74, 46],
      [15, 43, 19, 2, 44, 20],
      [3, 45, 15, 13, 46, 16],

      // 17
      [1, 135, 107, 5, 136, 108],
      [10, 74, 46, 1, 75, 47],
      [1, 50, 22, 15, 51, 23],
      [2, 42, 14, 17, 43, 15],

      // 18
      [5, 150, 120, 1, 151, 121],
      [9, 69, 43, 4, 70, 44],
      [17, 50, 22, 1, 51, 23],
      [2, 42, 14, 19, 43, 15],

      // 19
      [3, 141, 113, 4, 142, 114],
      [3, 70, 44, 11, 71, 45],
      [17, 47, 21, 4, 48, 22],
      [9, 39, 13, 16, 40, 14],

      // 20
      [3, 135, 107, 5, 136, 108],
      [3, 67, 41, 13, 68, 42],
      [15, 54, 24, 5, 55, 25],
      [15, 43, 15, 10, 44, 16],

      // 21
      [4, 144, 116, 4, 145, 117],
      [17, 68, 42],
      [17, 50, 22, 6, 51, 23],
      [19, 46, 16, 6, 47, 17],

      // 22
      [2, 139, 111, 7, 140, 112],
      [17, 74, 46],
      [7, 54, 24, 16, 55, 25],
      [34, 37, 13],

      // 23
      [4, 151, 121, 5, 152, 122],
      [4, 75, 47, 14, 76, 48],
      [11, 54, 24, 14, 55, 25],
      [16, 45, 15, 14, 46, 16],

      // 24
      [6, 147, 117, 4, 148, 118],
      [6, 73, 45, 14, 74, 46],
      [11, 54, 24, 16, 55, 25],
      [30, 46, 16, 2, 47, 17],

      // 25
      [8, 132, 106, 4, 133, 107],
      [8, 75, 47, 13, 76, 48],
      [7, 54, 24, 22, 55, 25],
      [22, 45, 15, 13, 46, 16],

      // 26
      [10, 142, 114, 2, 143, 115],
      [19, 74, 46, 4, 75, 47],
      [28, 50, 22, 6, 51, 23],
      [33, 46, 16, 4, 47, 17],

      // 27
      [8, 152, 122, 4, 153, 123],
      [22, 73, 45, 3, 74, 46],
      [8, 53, 23, 26, 54, 24],
      [12, 45, 15, 28, 46, 16],

      // 28
      [3, 147, 117, 10, 148, 118],
      [3, 73, 45, 23, 74, 46],
      [4, 54, 24, 31, 55, 25],
      [11, 45, 15, 31, 46, 16],

      // 29
      [7, 146, 116, 7, 147, 117],
      [21, 73, 45, 7, 74, 46],
      [1, 53, 23, 37, 54, 24],
      [19, 45, 15, 26, 46, 16],

      // 30
      [5, 145, 115, 10, 146, 116],
      [19, 75, 47, 10, 76, 48],
      [15, 54, 24, 25, 55, 25],
      [23, 45, 15, 25, 46, 16],

      // 31
      [13, 145, 115, 3, 146, 116],
      [2, 74, 46, 29, 75, 47],
      [42, 54, 24, 1, 55, 25],
      [23, 45, 15, 28, 46, 16],

      // 32
      [17, 145, 115],
      [10, 74, 46, 23, 75, 47],
      [10, 54, 24, 35, 55, 25],
      [19, 45, 15, 35, 46, 16],

      // 33
      [17, 145, 115, 1, 146, 116],
      [14, 74, 46, 21, 75, 47],
      [29, 54, 24, 19, 55, 25],
      [11, 45, 15, 46, 46, 16],

      // 34
      [13, 145, 115, 6, 146, 116],
      [14, 74, 46, 23, 75, 47],
      [44, 54, 24, 7, 55, 25],
      [59, 46, 16, 1, 47, 17],

      // 35
      [12, 151, 121, 7, 152, 122],
      [12, 75, 47, 26, 76, 48],
      [39, 54, 24, 14, 55, 25],
      [22, 45, 15, 41, 46, 16],

      // 36
      [6, 151, 121, 14, 152, 122],
      [6, 75, 47, 34, 76, 48],
      [46, 54, 24, 10, 55, 25],
      [2, 45, 15, 64, 46, 16],

      // 37
      [17, 152, 122, 4, 153, 123],
      [29, 74, 46, 14, 75, 47],
      [49, 54, 24, 10, 55, 25],
      [24, 45, 15, 46, 46, 16],

      // 38
      [4, 152, 122, 18, 153, 123],
      [13, 74, 46, 32, 75, 47],
      [48, 54, 24, 14, 55, 25],
      [42, 45, 15, 32, 46, 16],

      // 39
      [20, 147, 117, 4, 148, 118],
      [40, 75, 47, 7, 76, 48],
      [43, 54, 24, 22, 55, 25],
      [10, 45, 15, 67, 46, 16],

      // 40
      [19, 148, 118, 6, 149, 119],
      [18, 75, 47, 31, 76, 48],
      [34, 54, 24, 34, 55, 25],
      [20, 45, 15, 61, 46, 16]
    ];

    var qrRSBlock = function(totalCount, dataCount) {
      var _this = {};
      _this.totalCount = totalCount;
      _this.dataCount = dataCount;
      return _this;
    };

    var _this = {};

    var getRsBlockTable = function(typeNumber, errorCorrectionLevel) {

      switch(errorCorrectionLevel) {
      case QRErrorCorrectionLevel.L :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
      case QRErrorCorrectionLevel.M :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
      case QRErrorCorrectionLevel.Q :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
      case QRErrorCorrectionLevel.H :
        return RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
      default :
        return undefined;
      }
    };

    _this.getRSBlocks = function(typeNumber, errorCorrectionLevel) {

      var rsBlock = getRsBlockTable(typeNumber, errorCorrectionLevel);

      if (typeof rsBlock == 'undefined') {
        throw 'bad rs block @ typeNumber:' + typeNumber +
            '/errorCorrectionLevel:' + errorCorrectionLevel;
      }

      var length = rsBlock.length / 3;

      var list = [];

      for (var i = 0; i < length; i += 1) {

        var count = rsBlock[i * 3 + 0];
        var totalCount = rsBlock[i * 3 + 1];
        var dataCount = rsBlock[i * 3 + 2];

        for (var j = 0; j < count; j += 1) {
          list.push(qrRSBlock(totalCount, dataCount) );
        }
      }

      return list;
    };

    return _this;
  }();

  //---------------------------------------------------------------------
  // qrBitBuffer
  //---------------------------------------------------------------------

  var qrBitBuffer = function() {

    var _buffer = [];
    var _length = 0;

    var _this = {};

    _this.getBuffer = function() {
      return _buffer;
    };

    _this.getAt = function(index) {
      var bufIndex = Math.floor(index / 8);
      return ( (_buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
    };

    _this.put = function(num, length) {
      for (var i = 0; i < length; i += 1) {
        _this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
      }
    };

    _this.getLengthInBits = function() {
      return _length;
    };

    _this.putBit = function(bit) {

      var bufIndex = Math.floor(_length / 8);
      if (_buffer.length <= bufIndex) {
        _buffer.push(0);
      }

      if (bit) {
        _buffer[bufIndex] |= (0x80 >>> (_length % 8) );
      }

      _length += 1;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrNumber
  //---------------------------------------------------------------------

  var qrNumber = function(data) {

    var _mode = QRMode.MODE_NUMBER;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var data = _data;

      var i = 0;

      while (i + 2 < data.length) {
        buffer.put(strToNum(data.substring(i, i + 3) ), 10);
        i += 3;
      }

      if (i < data.length) {
        if (data.length - i == 1) {
          buffer.put(strToNum(data.substring(i, i + 1) ), 4);
        } else if (data.length - i == 2) {
          buffer.put(strToNum(data.substring(i, i + 2) ), 7);
        }
      }
    };

    var strToNum = function(s) {
      var num = 0;
      for (var i = 0; i < s.length; i += 1) {
        num = num * 10 + chatToNum(s.charAt(i) );
      }
      return num;
    };

    var chatToNum = function(c) {
      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      }
      throw 'illegal char :' + c;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrAlphaNum
  //---------------------------------------------------------------------

  var qrAlphaNum = function(data) {

    var _mode = QRMode.MODE_ALPHA_NUM;
    var _data = data;

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _data.length;
    };

    _this.write = function(buffer) {

      var s = _data;

      var i = 0;

      while (i + 1 < s.length) {
        buffer.put(
          getCode(s.charAt(i) ) * 45 +
          getCode(s.charAt(i + 1) ), 11);
        i += 2;
      }

      if (i < s.length) {
        buffer.put(getCode(s.charAt(i) ), 6);
      }
    };

    var getCode = function(c) {

      if ('0' <= c && c <= '9') {
        return c.charCodeAt(0) - '0'.charCodeAt(0);
      } else if ('A' <= c && c <= 'Z') {
        return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
      } else {
        switch (c) {
        case ' ' : return 36;
        case '$' : return 37;
        case '%' : return 38;
        case '*' : return 39;
        case '+' : return 40;
        case '-' : return 41;
        case '.' : return 42;
        case '/' : return 43;
        case ':' : return 44;
        default :
          throw 'illegal char :' + c;
        }
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qr8BitByte
  //---------------------------------------------------------------------

  var qr8BitByte = function(data) {

    var _mode = QRMode.MODE_8BIT_BYTE;
    var _data = data;
    var _bytes = qrcode.stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return _bytes.length;
    };

    _this.write = function(buffer) {
      for (var i = 0; i < _bytes.length; i += 1) {
        buffer.put(_bytes[i], 8);
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // qrKanji
  //---------------------------------------------------------------------

  var qrKanji = function(data) {

    var _mode = QRMode.MODE_KANJI;
    var _data = data;

    var stringToBytes = qrcode.stringToBytesFuncs['SJIS'];
    if (!stringToBytes) {
      throw 'sjis not supported.';
    }
    !function(c, code) {
      // self test for sjis support.
      var test = stringToBytes(c);
      if (test.length != 2 || ( (test[0] << 8) | test[1]) != code) {
        throw 'sjis not supported.';
      }
    }('\u53cb', 0x9746);

    var _bytes = stringToBytes(data);

    var _this = {};

    _this.getMode = function() {
      return _mode;
    };

    _this.getLength = function(buffer) {
      return ~~(_bytes.length / 2);
    };

    _this.write = function(buffer) {

      var data = _bytes;

      var i = 0;

      while (i + 1 < data.length) {

        var c = ( (0xff & data[i]) << 8) | (0xff & data[i + 1]);

        if (0x8140 <= c && c <= 0x9FFC) {
          c -= 0x8140;
        } else if (0xE040 <= c && c <= 0xEBBF) {
          c -= 0xC140;
        } else {
          throw 'illegal char at ' + (i + 1) + '/' + c;
        }

        c = ( (c >>> 8) & 0xff) * 0xC0 + (c & 0xff);

        buffer.put(c, 13);

        i += 2;
      }

      if (i < data.length) {
        throw 'illegal char at ' + (i + 1);
      }
    };

    return _this;
  };

  //=====================================================================
  // GIF Support etc.
  //

  //---------------------------------------------------------------------
  // byteArrayOutputStream
  //---------------------------------------------------------------------

  var byteArrayOutputStream = function() {

    var _bytes = [];

    var _this = {};

    _this.writeByte = function(b) {
      _bytes.push(b & 0xff);
    };

    _this.writeShort = function(i) {
      _this.writeByte(i);
      _this.writeByte(i >>> 8);
    };

    _this.writeBytes = function(b, off, len) {
      off = off || 0;
      len = len || b.length;
      for (var i = 0; i < len; i += 1) {
        _this.writeByte(b[i + off]);
      }
    };

    _this.writeString = function(s) {
      for (var i = 0; i < s.length; i += 1) {
        _this.writeByte(s.charCodeAt(i) );
      }
    };

    _this.toByteArray = function() {
      return _bytes;
    };

    _this.toString = function() {
      var s = '';
      s += '[';
      for (var i = 0; i < _bytes.length; i += 1) {
        if (i > 0) {
          s += ',';
        }
        s += _bytes[i];
      }
      s += ']';
      return s;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64EncodeOutputStream
  //---------------------------------------------------------------------

  var base64EncodeOutputStream = function() {

    var _buffer = 0;
    var _buflen = 0;
    var _length = 0;
    var _base64 = '';

    var _this = {};

    var writeEncoded = function(b) {
      _base64 += String.fromCharCode(encode(b & 0x3f) );
    };

    var encode = function(n) {
      if (n < 0) {
        // error.
      } else if (n < 26) {
        return 0x41 + n;
      } else if (n < 52) {
        return 0x61 + (n - 26);
      } else if (n < 62) {
        return 0x30 + (n - 52);
      } else if (n == 62) {
        return 0x2b;
      } else if (n == 63) {
        return 0x2f;
      }
      throw 'n:' + n;
    };

    _this.writeByte = function(n) {

      _buffer = (_buffer << 8) | (n & 0xff);
      _buflen += 8;
      _length += 1;

      while (_buflen >= 6) {
        writeEncoded(_buffer >>> (_buflen - 6) );
        _buflen -= 6;
      }
    };

    _this.flush = function() {

      if (_buflen > 0) {
        writeEncoded(_buffer << (6 - _buflen) );
        _buffer = 0;
        _buflen = 0;
      }

      if (_length % 3 != 0) {
        // padding
        var padlen = 3 - _length % 3;
        for (var i = 0; i < padlen; i += 1) {
          _base64 += '=';
        }
      }
    };

    _this.toString = function() {
      return _base64;
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // base64DecodeInputStream
  //---------------------------------------------------------------------

  var base64DecodeInputStream = function(str) {

    var _str = str;
    var _pos = 0;
    var _buffer = 0;
    var _buflen = 0;

    var _this = {};

    _this.read = function() {

      while (_buflen < 8) {

        if (_pos >= _str.length) {
          if (_buflen == 0) {
            return -1;
          }
          throw 'unexpected end of file./' + _buflen;
        }

        var c = _str.charAt(_pos);
        _pos += 1;

        if (c == '=') {
          _buflen = 0;
          return -1;
        } else if (c.match(/^\s$/) ) {
          // ignore if whitespace.
          continue;
        }

        _buffer = (_buffer << 6) | decode(c.charCodeAt(0) );
        _buflen += 6;
      }

      var n = (_buffer >>> (_buflen - 8) ) & 0xff;
      _buflen -= 8;
      return n;
    };

    var decode = function(c) {
      if (0x41 <= c && c <= 0x5a) {
        return c - 0x41;
      } else if (0x61 <= c && c <= 0x7a) {
        return c - 0x61 + 26;
      } else if (0x30 <= c && c <= 0x39) {
        return c - 0x30 + 52;
      } else if (c == 0x2b) {
        return 62;
      } else if (c == 0x2f) {
        return 63;
      } else {
        throw 'c:' + c;
      }
    };

    return _this;
  };

  //---------------------------------------------------------------------
  // gifImage (B/W)
  //---------------------------------------------------------------------

  var gifImage = function(width, height) {

    var _width = width;
    var _height = height;
    var _data = new Array(width * height);

    var _this = {};

    _this.setPixel = function(x, y, pixel) {
      _data[y * _width + x] = pixel;
    };

    _this.write = function(out) {

      //---------------------------------
      // GIF Signature

      out.writeString('GIF87a');

      //---------------------------------
      // Screen Descriptor

      out.writeShort(_width);
      out.writeShort(_height);

      out.writeByte(0x80); // 2bit
      out.writeByte(0);
      out.writeByte(0);

      //---------------------------------
      // Global Color Map

      // black
      out.writeByte(0x00);
      out.writeByte(0x00);
      out.writeByte(0x00);

      // white
      out.writeByte(0xff);
      out.writeByte(0xff);
      out.writeByte(0xff);

      //---------------------------------
      // Image Descriptor

      out.writeString(',');
      out.writeShort(0);
      out.writeShort(0);
      out.writeShort(_width);
      out.writeShort(_height);
      out.writeByte(0);

      //---------------------------------
      // Local Color Map

      //---------------------------------
      // Raster Data

      var lzwMinCodeSize = 2;
      var raster = getLZWRaster(lzwMinCodeSize);

      out.writeByte(lzwMinCodeSize);

      var offset = 0;

      while (raster.length - offset > 255) {
        out.writeByte(255);
        out.writeBytes(raster, offset, 255);
        offset += 255;
      }

      out.writeByte(raster.length - offset);
      out.writeBytes(raster, offset, raster.length - offset);
      out.writeByte(0x00);

      //---------------------------------
      // GIF Terminator
      out.writeString(';');
    };

    var bitOutputStream = function(out) {

      var _out = out;
      var _bitLength = 0;
      var _bitBuffer = 0;

      var _this = {};

      _this.write = function(data, length) {

        if ( (data >>> length) != 0) {
          throw 'length over';
        }

        while (_bitLength + length >= 8) {
          _out.writeByte(0xff & ( (data << _bitLength) | _bitBuffer) );
          length -= (8 - _bitLength);
          data >>>= (8 - _bitLength);
          _bitBuffer = 0;
          _bitLength = 0;
        }

        _bitBuffer = (data << _bitLength) | _bitBuffer;
        _bitLength = _bitLength + length;
      };

      _this.flush = function() {
        if (_bitLength > 0) {
          _out.writeByte(_bitBuffer);
        }
      };

      return _this;
    };

    var getLZWRaster = function(lzwMinCodeSize) {

      var clearCode = 1 << lzwMinCodeSize;
      var endCode = (1 << lzwMinCodeSize) + 1;
      var bitLength = lzwMinCodeSize + 1;

      // Setup LZWTable
      var table = lzwTable();

      for (var i = 0; i < clearCode; i += 1) {
        table.add(String.fromCharCode(i) );
      }
      table.add(String.fromCharCode(clearCode) );
      table.add(String.fromCharCode(endCode) );

      var byteOut = byteArrayOutputStream();
      var bitOut = bitOutputStream(byteOut);

      // clear code
      bitOut.write(clearCode, bitLength);

      var dataIndex = 0;

      var s = String.fromCharCode(_data[dataIndex]);
      dataIndex += 1;

      while (dataIndex < _data.length) {

        var c = String.fromCharCode(_data[dataIndex]);
        dataIndex += 1;

        if (table.contains(s + c) ) {

          s = s + c;

        } else {

          bitOut.write(table.indexOf(s), bitLength);

          if (table.size() < 0xfff) {

            if (table.size() == (1 << bitLength) ) {
              bitLength += 1;
            }

            table.add(s + c);
          }

          s = c;
        }
      }

      bitOut.write(table.indexOf(s), bitLength);

      // end code
      bitOut.write(endCode, bitLength);

      bitOut.flush();

      return byteOut.toByteArray();
    };

    var lzwTable = function() {

      var _map = {};
      var _size = 0;

      var _this = {};

      _this.add = function(key) {
        if (_this.contains(key) ) {
          throw 'dup key:' + key;
        }
        _map[key] = _size;
        _size += 1;
      };

      _this.size = function() {
        return _size;
      };

      _this.indexOf = function(key) {
        return _map[key];
      };

      _this.contains = function(key) {
        return typeof _map[key] != 'undefined';
      };

      return _this;
    };

    return _this;
  };

  var createDataURL = function(width, height, getPixel) {
    var gif = gifImage(width, height);
    for (var y = 0; y < height; y += 1) {
      for (var x = 0; x < width; x += 1) {
        gif.setPixel(x, y, getPixel(x, y) );
      }
    }

    var b = byteArrayOutputStream();
    gif.write(b);

    var base64 = base64EncodeOutputStream();
    var bytes = b.toByteArray();
    for (var i = 0; i < bytes.length; i += 1) {
      base64.writeByte(bytes[i]);
    }
    base64.flush();

    return 'data:image/gif;base64,' + base64;
  };

  //---------------------------------------------------------------------
  // returns qrcode function.

  return qrcode;
}();

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));

    // The vendored generator is now available as `qrcode` in this factory scope.
const { useEffect, useMemo, useRef, useState, useCallback, useId } = React
const h = React.createElement
const Fragment = React.Fragment

const NAMESPACE = 'desktopMobileRemote'
const CHANNEL = '/desktop-mobile-remote'

const {
  Button,
  StateDot,
  Toast,
  Modal,
  IconWarningOutlineMedium,
  IconRemoteConnectionOutlineRegular,
  IconGlobeOutlineRegular,
  writeClipboard,
  isBehindModal,
  focusWithoutRing,
} = require('@deepseek-ai/dsh-client-ui-primitives/client')

const behindModal = typeof isBehindModal === 'function' ? isBehindModal : () => false
const focusField = typeof focusWithoutRing === 'function'
  ? focusWithoutRing
  : (element, options) => element?.focus?.(options)

async function copyText(text) {
  if (typeof writeClipboard === 'function') {
    try {
      const written = await writeClipboard(text)
      if (written === true) return true
    } catch {
      // Fall through to browser clipboard APIs.
    }
  }
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to the legacy command.
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const copied = document.execCommand('copy')
    area.remove()
    return copied
  } catch {
    return false
  }
}

function qrSvg(value, label) {
  const qr = qrcode(0, 'M')
  qr.addData(value)
  qr.make()
  const count = qr.getModuleCount()
  const margin = 4
  const size = count + margin * 2
  let path = ''
  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      if (qr.isDark(row, col)) path += `M${col + margin},${row + margin}h1v1h-1z`
    }
  }
  return h('svg', {
    viewBox: `0 0 ${size} ${size}`,
    className: 'dmr-qr',
    role: 'img',
    'aria-label': label,
    shapeRendering: 'crispEdges',
  },
  h('title', null, label),
  h('rect', { width: size, height: size, fill: '#fff' }),
  h('path', { d: path, fill: '#000' }))
}

const PLATFORMS = new Map([
  ['macos', 'macOS'], ['ios', 'iOS'], ['android', 'Android'], ['windows', 'Windows'],
  ['linux', 'Linux'], ['chromeos', 'Chrome OS'],
])

function deviceIdentity(device, t) {
  const { model, browser } = device
  const platform = device.platform && (PLATFORMS.get(device.platform) ?? device.platform)
  const kindKey = device.kind === 'phone' || device.kind === 'browser' || device.kind === 'desktop'
    ? device.kind
    : 'unknownDevice'
  const kind = t(`device.${kindKey}`)
  if (model !== undefined) return model
  if (browser && platform) return t('device.browserOnPlatform', { browser: browser.name, platform })
  if (browser) return browser.name
  if (platform) return t('device.kindOnPlatform', { kind, platform })
  return kind
}

function devicePresence(device) {
  const states = Array.isArray(device.states) ? device.states : []
  const [admission] = states
  if (states.length === 1 && admission?.source === 'dsh/admission') {
    if (admission.status === 'pending') return 'pairing'
    if (admission.status === 'preparing') return 'waitingForConnection'
  }
  if (states.some(state => state.source === 'dsh/gateway' && state.status === 'live')) return 'live'
  if (states.length > 0 && states.every(state => state.source === 'dsh/gateway' && state.status === 'disconnected')) return 'disconnected'
  return 'unknownPresence'
}

function logoutOutcome(result) {
  if (!result?.ok) {
    const code = result?.error?.code
    if (code === 'device-hub/current-device') return 'current-device'
    if (code === 'device-hub/device-required') return 'device-required'
    return 'unknown'
  }
  const value = result.value
  if (value?.status === 'rejected') return typeof value.reason === 'string' ? value.reason : 'failed'
  if (value?.status === 'completed') return 'completed'
  if (value?.status === 'failed') {
    return Array.isArray(value.issuers)
      && value.issuers.some(issuer => issuer?.state === 'partial' || issuer?.state === 'revoked')
      ? 'partial'
      : 'failed'
  }
  return 'unknown'
}

function preventRepeat(event) {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault()
}

function CredentialWarning({ t, http, method }) {
  return h('div', { className: 'dmr-caution' },
    h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
    h('div', { className: 'dmr-caution-body' },
      h('p', { className: 'dmr-caution-title' }, t(method === 'qr' ? 'warningTitle' : 'linkWarningTitle')),
      h('p', { className: 'dmr-warning' }, t(method === 'qr' ? 'warning' : 'linkWarning')),
      http ? h('p', { className: 'dmr-warning' }, t('httpWarning')) : null))
}

function ConnectionNotice({ t, deployment }) {
  if (deployment === null) return null
  if (deployment.availability === 'available') {
    return h('p', { className: 'dmr-intro' }, t('addressDescription'))
  }
  const [message, ...steps] = t(deployment.availability).split('\n')
  return h('div', { className: 'dmr-caution', role: 'status' },
    h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
    h('div', { className: 'dmr-caution-body' },
      h('p', { className: 'dmr-warning' }, message),
      steps.length > 0
        ? h('ol', { className: 'dmr-warning dmr-warning-list' }, steps.map(step => h('li', { key: step }, step)))
        : null))
}

function AccessAddressCard({ t, deployment, error, link, pageOrigin, onCopy, onReload }) {
  const confirmed = deployment !== null && link.phase !== 'unverified' && link.phase !== 'loading'
  const credentialUrl = confirmed && deployment.loginUrlAllowed ? link.url : null
  const http = deployment?.url?.startsWith('http:') === true
  const shown = confirmed ? (credentialUrl ?? deployment.url) : pageOrigin
  return h('section', { className: 'dmr-card', 'aria-label': t('addressTitle') },
    h('header', { className: 'dmr-header' },
      h('h3', { className: 'dmr-method-title' }, t('addressTitle'))),
    deployment?.availability !== 'available' && error !== null
      ? h(Fragment, null,
        h('p', { className: 'dmr-error', role: 'alert' }, t(error)),
        h('div', { className: 'dmr-actions' },
          h(Button, { variant: 'outline', size: 'sm', onClick: onReload }, t('retry'))))
      : null,
    h('div', { className: 'dmr-link-row' },
      h('div', { className: 'dmr-link-preview' }, h('code', { className: 'dmr-link-url' }, shown)),
      h(Button, {
        variant: 'outline',
        size: 'sm',
        disabled: !confirmed || link.phase === 'copying',
        onClick: onCopy,
      }, t('copyLink'))),
    credentialUrl !== null && link.copied
      ? h(CredentialWarning, { t, http, method: 'link' })
      : null)
}

function QrLoginCard({ t, qr, onCreate, onCancel, onReload }) {
  const { deployment, phase, ticket, error, remainingSeconds, retainDetails } = qr
  const busy = phase === 'loading' || phase === 'creating' || phase === 'cancelling'
  const http = deployment?.url?.startsWith('http:') === true
  const visibleTicket = phase === 'pending' && ticket !== null ? ticket : null
  const showQrPreview = visibleTicket !== null || busy
  const showDetails = visibleTicket !== null || retainDetails
  const regenerate = ticket !== null || retainDetails || phase === 'used' || phase === 'expired' || phase === 'replaced'
  const showQrBody = phase !== 'ready' && phase !== 'cancelled'
  return h('section', { className: 'dmr-card', 'aria-label': t('qrTitle'), 'aria-busy': busy || undefined },
    h('header', { className: 'dmr-card-header' },
      h('h3', { className: 'dmr-method-title' }, t('qrTitle')),
      h('div', { className: 'dmr-card-actions' },
        h(Button, {
          variant: 'primary',
          size: 'sm',
          disabled: busy,
          onClick: onCreate,
        }, t(regenerate ? 'regenerate' : 'generate')),
        ticket !== null || phase === 'creating'
          ? h(Button, { variant: 'outline', size: 'sm', disabled: busy, onClick: onCancel }, t('cancel'))
          : null)),
    showQrBody
      ? h('div', { className: 'dmr-card-body' },
        showQrPreview
          ? h('div', { className: 'dmr-symbol' },
            visibleTicket !== null
              ? qrSvg(visibleTicket.url, t('qr'))
              : busy
                ? h('div', { className: 'dmr-progress', role: 'status', 'aria-label': t(phase) }, h(StateDot, { state: 'ongoing', size: 20 }))
                : null)
          : null,
        h('div', { className: 'dmr-field' },
          showQrPreview
            ? h('div', {
              className: showDetails ? 'dmr-field' : 'dmr-field dmr-placeholder',
              'aria-hidden': !showDetails || undefined,
            },
            h('p', { className: 'dmr-qr-details' },
              h('span', { className: 'dmr-countdown', role: 'timer', 'aria-live': 'off' },
                t('expires', { seconds: String(remainingSeconds) }))),
            h(CredentialWarning, { t, http, method: 'qr' }))
            : null,
          phase === 'expired'
            ? h('div', { className: 'dmr-caution', role: 'status' },
              h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
              h('div', { className: 'dmr-caution-body' },
                h('p', { className: 'dmr-warning' }, t('expired'))))
            : null,
          phase === 'used' || phase === 'replaced'
            ? h('p', { className: 'dmr-notice', role: 'status' }, t(phase))
            : null,
          error !== null
            ? h('p', { className: 'dmr-error', role: 'alert' }, t(error))
            : null,
          error === 'loadFailed' || error === 'statusFailed'
            ? h('div', { className: 'dmr-actions' },
              h(Button, { variant: 'outline', size: 'sm', onClick: onReload }, t('retry')))
            : null))
      : null)
}

function PairingRequestRow({ t, request, busy, onDecide }) {
  return h('div', { className: 'dmr-request' },
    h('div', { className: 'dmr-request-details' },
      h('div', { className: 'dmr-identity' },
        h('span', { className: 'dmr-label' }, t('pairing.code')),
        h('code', { className: 'dmr-code' }, `${request.code.slice(0, 4)} ${request.code.slice(4)}`)),
      h('p', { className: 'dmr-source-ip' },
        h('span', null, t('pairing.sourceIp')),
        h('span', null, request.sourceIp ?? t('pairing.sourceIpUnknown')))),
    h('div', { className: 'dmr-card-actions dmr-pairing-actions' },
      h(Button, {
        variant: 'primary', size: 'sm', disabled: busy,
        onClick: () => onDecide(request.id, 'allow'),
      }, t('pairing.approve')),
      h(Button, {
        variant: 'outline', size: 'sm', disabled: busy,
        onClick: () => onDecide(request.id, 'deny'),
      }, t('pairing.deny'))))
}

function PairingRequestsCard({ t, status, requests, busy, onRetry, onDecide }) {
  const titleId = useId()
  const hasRequests = status === 'live' && requests.length > 0
  return h('section', { className: 'dmr-card dmr-pairing-section', 'aria-labelledby': titleId },
    h('header', { className: 'dmr-card-header' },
      h('h3', { className: 'dmr-method-title', id: titleId }, t('pairing.title'))),
    h('p', { className: 'dmr-description' }, t('pairing.description')),
    hasRequests
      ? h('div', { className: 'dmr-caution', role: 'note' },
        h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
        h('p', { className: 'dmr-warning' }, t('pairing.permission')))
      : null,
    status === 'loading'
      ? h('div', { className: 'dmr-pairing-empty', role: 'status', 'aria-label': t('pairing.loading') },
        h(StateDot, { state: 'ongoing' }))
      : null,
    status === 'failed'
      ? h('div', { className: 'dmr-pairing-notice' },
        h('p', { className: 'dmr-pairing-error', role: 'alert' }, t('pairing.readFailed')),
        h(Button, { variant: 'outline', size: 'sm', onClick: onRetry }, t('pairing.retry')))
      : null,
    status === 'live'
      ? requests.map(request => h(PairingRequestRow, {
        key: request.id, t, request, busy, onDecide,
      }))
      : null)
}

function DeviceRow({
  device, current, canLogout: hasLogoutAccess, pending, headingRef, t, date, logoutDevice,
}) {
  const titleId = useId()
  const impactId = useId()
  const rowRef = useRef(null)
  const buttonRef = useRef(null)
  const [confirming, setConfirming] = useState(false)
  const name = deviceIdentity(device, t)
  const presence = devicePresence(device)
  const canLogout = hasLogoutAccess && presence !== 'pairing'
  const login = device.lastLoginAt === undefined ? null : new Date(device.lastLoginAt)
  if (confirming && !canLogout) setConfirming(false)
  const Icon = device.kind === 'phone' ? IconRemoteConnectionOutlineRegular : IconGlobeOutlineRegular

  const bindRow = useCallback((item) => {
    const previous = rowRef.current
    rowRef.current = item
    if (item !== null || !previous?.contains(previous.ownerDocument.activeElement)) return
    const fallback = headingRef.current
    if (fallback?.isConnected && !behindModal(fallback)) fallback.focus()
  }, [headingRef])

  useEffect(() => {
    if (!confirming) return undefined
    const trigger = buttonRef.current
    const item = rowRef.current
    return () => {
      if (trigger?.isConnected && !trigger.disabled) return
      const fallback = item?.isConnected ? item : headingRef.current
      if (fallback && !behindModal(fallback)) fallback.focus()
    }
  }, [confirming, headingRef])

  useEffect(() => {
    if (!pending && rowRef.current === document.activeElement) buttonRef.current?.focus({ preventScroll: true })
  }, [pending])

  const showConfirmation = useCallback(() => setConfirming(true), [])
  const closeConfirmation = useCallback(() => setConfirming(false), [])
  const confirmLogout = useCallback(() => {
    setConfirming(false)
    void logoutDevice(device.id, name)
  }, [logoutDevice, device.id, name])

  return h('li', {
    className: 'dmr-device-row',
    tabIndex: -1,
    ref: bindRow,
    'aria-labelledby': titleId,
    'aria-describedby': `${titleId}-presence`,
  },
  h('div', { className: 'dmr-device-details' },
    h(Icon, { size: 16, 'aria-hidden': 'true', className: 'dmr-device-icon' }),
    h('div', { className: 'dmr-device-text' },
      h('div', { className: 'dmr-device-title-line' },
        h('span', { className: 'dmr-device-name', id: titleId }, name),
        h('span', {
          id: `${titleId}-presence`,
          className: 'dmr-device-presence',
          'data-live': presence === 'live' || undefined,
        }, t(`device.${presence}`)),
        current ? h('span', { className: 'dmr-device-current' }, t('device.current')) : null))),
  canLogout
    ? h(Button, {
      size: 'sm',
      variant: 'outline',
      ref: buttonRef,
      className: 'dmr-device-action',
      'aria-label': t('device.actionFor', { action: t('device.logout'), name }),
      'aria-describedby': `${titleId}-presence`,
      disabled: pending,
      'aria-busy': pending || undefined,
      onKeyDown: preventRepeat,
      onClick: showConfirmation,
    }, t('device.logout'))
    : null,
  login && Number.isFinite(login.getTime())
    ? h('dl', { className: 'dmr-device-record' },
      h('dt', null, t('device.recent')),
      h('dd', null, h('time', { dateTime: login.toISOString() }, date.format(login))))
    : null,
  confirming
    ? h(Modal, {
      open: true,
      title: t('device.confirm.logout', { name }),
      closeLabel: t('close'),
      backdropBlur: false,
      className: 'dmr-dialog',
      onKeyDownCapture: preventRepeat,
      onClose: closeConfirmation,
      footer: h(Fragment, null,
        h(Button, {
          variant: 'outline',
          'data-modal-autofocus': '',
          'aria-describedby': impactId,
          onClick: closeConfirmation,
        }, t('cancel')),
        h(Button, {
          variant: 'primary',
          className: 'dmr-danger',
          disabled: pending,
          onClick: confirmLogout,
        }, t('device.logout'))),
    }, h('p', { id: impactId, className: 'dmr-description' }, t('device.impact.logout')))
    : null)
}

function ConnectionSection({ t, getRemoteConnection }) {
  const remote = getRemoteConnection()
  const [qr, setQr] = useState({
    deployment: null, phase: 'loading', ticket: null, error: null, remainingSeconds: 0, retainDetails: false,
  })
  const qrRef = useRef(qr)
  const updateQr = useCallback((patch) => {
    const next = { ...qrRef.current, ...patch }
    qrRef.current = next
    setQr(next)
  }, [])
  const generationRef = useRef(0)
  const deadlineRef = useRef(0)
  const pollTimerRef = useRef(undefined)
  const expiryTimerRef = useRef(undefined)
  const mountedRef = useRef(true)

  function remainingSeconds() {
    return Math.max(0, Math.ceil((deadlineRef.current - performance.now()) / 1000))
  }
  function clearTimers() {
    clearTimeout(pollTimerRef.current)
    clearTimeout(expiryTimerRef.current)
    pollTimerRef.current = undefined
    expiryTimerRef.current = undefined
  }
  function begin() {
    clearTimers()
    generationRef.current += 1
    return generationRef.current
  }
  function current(generation) {
    return mountedRef.current && generation === generationRef.current
  }
  function busy() {
    return qrRef.current.phase === 'creating' || qrRef.current.phase === 'cancelling'
  }
  function fail(generation, error) {
    if (!current(generation)) return
    updateQr({ phase: 'error', error, retainDetails: false })
  }
  function schedule(generation, pollIntervalMs) {
    const remaining = deadlineRef.current - performance.now()
    if (remaining <= 0) {
      updateQr({ ticket: null, phase: 'expired', remainingSeconds: 0, retainDetails: false })
      return
    }
    if (expiryTimerRef.current === undefined) {
      // The expiry deadline still hides the credential when a status request stalls.
      expiryTimerRef.current = setTimeout(() => {
        begin()
        updateQr({ ticket: null, phase: 'expired', remainingSeconds: 0, retainDetails: false })
      }, remaining)
    }
    pollTimerRef.current = setTimeout(() => {
      pollTimerRef.current = undefined
      void read(generation)
    }, Math.min(pollIntervalMs, remaining))
  }
  async function read(generation) {
    const currentTicket = qrRef.current.ticket
    let result
    try {
      result = await remote.status(currentTicket?.id ?? null)
    } catch {
      result = null
    }
    if (!current(generation)) return
    if (!result?.ok) {
      fail(generation, currentTicket === null ? 'loadFailed' : 'statusFailed')
      return
    }
    const value = result.value
    const ticketState = value?.ticket ?? 'none'
    const nextPhase = currentTicket === null ? 'ready' : ticketState === 'none' ? 'replaced' : ticketState
    const keepTicket = nextPhase === 'pending' && value?.availability === 'available' ? currentTicket : null
    updateQr({
      deployment: value,
      remainingSeconds: remainingSeconds(),
      error: null,
      retainDetails: false,
      phase: nextPhase,
      ticket: keepTicket,
    })
    if (keepTicket === null) {
      begin()
      return
    }
    schedule(generation, value?.pollIntervalMs ?? 1000)
  }
  async function load() {
    if (!mountedRef.current || busy()) return
    const generation = begin()
    updateQr({
      retainDetails: qrRef.current.phase === 'pending',
      phase: 'loading',
      error: null,
    })
    await read(generation)
  }
  async function createQr() {
    const snapshot = qrRef.current
    if (!mountedRef.current || busy() || snapshot.deployment?.availability !== 'available') return
    const generation = begin()
    updateQr({
      retainDetails: snapshot.phase === 'pending',
      phase: 'creating',
      ticket: null,
      error: null,
    })
    let result
    try {
      result = await remote.create()
    } catch {
      result = null
    }
    if (!current(generation)) return
    if (!result?.ok) {
      fail(generation, 'createFailed')
      return
    }
    deadlineRef.current = performance.now() + result.value.lifetimeMs
    updateQr({
      ticket: result.value,
      phase: 'pending',
      remainingSeconds: remainingSeconds(),
      retainDetails: false,
    })
    schedule(generation, snapshot.deployment?.pollIntervalMs ?? 1000)
  }
  async function cancelQr() {
    const snapshot = qrRef.current
    const ticket = snapshot.ticket
    if (!mountedRef.current || busy() || ticket === null) return
    const generation = begin()
    updateQr({
      retainDetails: snapshot.phase === 'pending',
      phase: 'cancelling',
      error: null,
    })
    let result
    try {
      result = await remote.cancel(ticket.id)
    } catch {
      result = null
    }
    if (!current(generation)) return
    if (!result?.ok) {
      fail(generation, 'cancelFailed')
      return
    }
    updateQr({
      ticket: null,
      phase: result.value === 'none' ? 'replaced' : result.value,
      retainDetails: false,
    })
  }

  useEffect(() => {
    mountedRef.current = true
    void load()
    return () => {
      mountedRef.current = false
      begin()
      qrRef.current = { ...qrRef.current, ticket: null, retainDetails: false }
    }
  }, [remote])

  useEffect(() => {
    if (qr.phase !== 'pending' || qr.ticket === null) return undefined
    const timer = setInterval(() => {
      const next = remainingSeconds()
      if (next !== qrRef.current.remainingSeconds) updateQr({ remainingSeconds: next })
    }, 250)
    return () => clearInterval(timer)
  }, [qr.phase, qr.ticket?.id, updateQr])

  useEffect(() => {
    const timer = setInterval(() => {
      if (!mountedRef.current || qrRef.current.phase !== 'ready') return
      const generation = generationRef.current
      void (async () => {
        let result
        try {
          result = await remote.status(null)
        } catch {
          result = null
        }
        if (!current(generation) || qrRef.current.phase !== 'ready') return
        if (result?.ok) updateQr({ deployment: result.value })
      })()
    }, 10000)
    return () => clearInterval(timer)
  }, [remote, updateQr])

  const [link, setLink] = useState({ phase: 'unverified', url: null, copied: false, copying: false })
  const [linkToast, setLinkToast] = useState(null)
  const toastSeqRef = useRef(0)
  const deploymentUrl = qr.deployment?.url
  const loginUrlAllowed = qr.deployment?.loginUrlAllowed === true

  useEffect(() => {
    if (!deploymentUrl) {
      setLink({ phase: 'unverified', url: null, copied: false, copying: false })
      return undefined
    }
    if (!loginUrlAllowed) {
      setLink({ phase: 'ready', url: null, copied: false, copying: false })
      return undefined
    }
    let alive = true
    setLink(prev => ({ ...prev, phase: 'loading', url: null }))
    void (async () => {
      let result
      try {
        result = await remote.loginUrl()
      } catch {
        result = null
      }
      if (!alive) return
      if (result?.ok) {
        setLink(prev => ({
          phase: 'ready',
          url: result.value,
          copied: prev.url === result.value ? prev.copied : false,
          copying: false,
        }))
      } else {
        setLink(prev => ({ phase: 'error', url: null, copied: false, copying: prev.copying }))
      }
    })()
    return () => { alive = false }
  }, [deploymentUrl, loginUrlAllowed, remote])

  const confirmed = qr.deployment !== null && link.phase !== 'unverified' && link.phase !== 'loading'
  const credentialUrl = confirmed && loginUrlAllowed ? link.url : null

  const copyLoginLink = async () => {
    if (!confirmed || link.copying || !qr.deployment?.url) return
    const target = credentialUrl ?? qr.deployment.url
    setLink(prev => ({ ...prev, copying: true }))
    const copied = await copyText(target)
    const isCredential = credentialUrl !== null && target === credentialUrl
    setLink(prev => ({
      ...prev,
      phase: 'ready',
      copying: false,
      copied: prev.copied || (copied && isCredential),
    }))
    toastSeqRef.current += 1
    setLinkToast({ text: copied ? 'linkCopied' : 'copyFailed', seq: toastSeqRef.current })
  }

  const [pairingRequests, setPairingRequests] = useState([])
  const [pairingStatus, setPairingStatus] = useState('loading')
  const [pairingRetry, setPairingRetry] = useState(0)
  const [pairingBusy, setPairingBusy] = useState(false)
  const pairingBusyRef = useRef(false)
  const [pairingNotice, setPairingNotice] = useState(null)
  const noticeSeqRef = useRef(0)

  useEffect(() => {
    const controller = new AbortController()
    let timer
    async function poll() {
      let result
      try {
        result = await remote.pairingRequests(controller.signal)
      } catch {
        result = null
      }
      if (controller.signal.aborted) return
      if (result?.ok) {
        setPairingRequests(Array.isArray(result.value?.requests) ? result.value.requests : [])
        setPairingStatus('live')
        timer = setTimeout(() => { void poll() }, Math.max(1000, result.value?.pollIntervalMs || 2000))
      } else {
        setPairingStatus('failed')
      }
    }
    void poll()
    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [remote, pairingRetry])

  const retryPairing = () => {
    setPairingStatus('loading')
    setPairingRetry(value => value + 1)
  }

  const decidePairing = async (id, decision) => {
    if (pairingBusyRef.current) return
    pairingBusyRef.current = true
    setPairingBusy(true)
    setPairingNotice(null)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    let result
    try {
      result = await remote.decidePairing(id, decision, controller.signal)
    } catch {
      result = null
    } finally {
      clearTimeout(timeout)
    }
    const outcome = result?.ok ? result.value : 'failed'
    if (result?.ok && (outcome === 'approved' || outcome === 'denied' || outcome === 'unavailable')) {
      setPairingRequests(prev => prev.filter(row => row.id !== id))
    }
    pairingBusyRef.current = false
    setPairingBusy(false)
    noticeSeqRef.current += 1
    setPairingNotice({ key: outcome, seq: noticeSeqRef.current })
    setPairingRetry(value => value + 1)
  }

  const linkToastNode = linkToast
    ? h(Toast, {
      key: `link-${linkToast.seq}`,
      text: t(linkToast.text),
      onDone: () => setLinkToast(value => value && value.seq === linkToast.seq ? null : value),
      ...(linkToast.text === 'linkCopied' ? { tone: 'success' } : { icon: h(IconWarningOutlineMedium) }),
    })
    : null
  const pairingToastNode = pairingNotice
    ? h(Toast, {
      key: `pairing-${pairingNotice.seq}`,
      text: t(`pairing.${pairingNotice.key}`),
      onDone: () => setPairingNotice(value => value && value.seq === pairingNotice.seq ? null : value),
      ...(pairingNotice.key === 'approved' || pairingNotice.key === 'denied' ? { tone: 'success' } : {}),
    })
    : null

  const loading = qr.phase === 'loading' && qr.deployment === null
  const accessCard = h(AccessAddressCard, {
    t,
    deployment: qr.deployment,
    error: qr.error,
    link,
    pageOrigin: globalThis.location?.origin ?? '',
    onCopy: () => { void copyLoginLink() },
    onReload: () => { void load() },
  })
  const pairingCard = h(PairingRequestsCard, {
    t,
    status: pairingStatus,
    requests: pairingRequests,
    busy: pairingBusy,
    onRetry: retryPairing,
    onDecide: (id, decision) => { void decidePairing(id, decision) },
  })

  return h(Fragment, null,
    loading
      ? h('section', { className: 'dmr-section', 'aria-label': t('title') },
        accessCard,
        pairingCard,
        h('div', { className: 'dmr-loading', role: 'status', 'aria-label': t('loading') },
          h(StateDot, { state: 'ongoing', size: 20 })))
      : h('section', { className: 'dmr-section', 'aria-label': t('title') },
        h('h2', { className: 'dmr-title' }, t('title')),
        h(ConnectionNotice, { t, deployment: qr.deployment }),
        accessCard,
        qr.deployment?.availability === 'available'
          ? h(QrLoginCard, {
            t,
            qr,
            onCreate: () => { void createQr() },
            onCancel: () => { void cancelQr() },
            onReload: () => { void load() },
          })
          : null,
        pairingCard),
    linkToastNode,
    pairingToastNode)
}

function FixedEntrySection({ t, rpcStatus }) {
  const [hostStatus, setHostStatus] = useState(null)
  const [hostFailed, setHostFailed] = useState(false)
  const [revision, setRevision] = useState(0)
  const [copyToast, setCopyToast] = useState(null)
  const [copying, setCopying] = useState(false)
  const toastSeqRef = useRef(0)

  useEffect(() => {
    let alive = true
    let timer
    async function poll() {
      let result
      try {
        result = await rpcStatus()
      } catch {
        result = null
      }
      if (!alive) return
      if (result?.ok) {
        setHostStatus(result.value)
        setHostFailed(false)
      } else {
        setHostStatus(null)
        setHostFailed(true)
      }
      timer = setTimeout(() => { void poll() }, 5000)
    }
    void poll()
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [rpcStatus, revision])

  const uniqueIssues = []
  const seen = new Set()
  for (const issue of Array.isArray(hostStatus?.issues) ? hostStatus.issues : []) {
    const key = `${issue?.code}:${JSON.stringify(issue?.params ?? {})}`
    if (seen.has(key)) continue
    seen.add(key)
    uniqueIssues.push(issue)
  }
  if (hostFailed) uniqueIssues.push({ code: 'host-status-failed' })

  const checking = hostStatus === null && !hostFailed
  const ready = Boolean(hostStatus?.ready)
  const httpsEnabled = hostStatus?.httpsEnabled !== false
  const url = hostStatus?.publicUrl ?? null
  const lan = hostStatus?.lan ?? null
  const lanEnabled = Boolean(lan?.enabled)
  const lanAddresses = Array.isArray(lan?.addresses) ? lan.addresses : []
  const checkDefs = [
    ...(httpsEnabled ? [
      ['listening', Boolean(hostStatus?.relay?.listening)],
      ['advertisedUrl', Boolean(hostStatus?.checks?.advertisedUrl)],
      ['trusted', Boolean(hostStatus?.checks?.trusted)],
    ] : []),
    ['remoteConnection', Boolean(hostStatus?.checks?.remoteConnection)],
    ...(httpsEnabled ? [['tls', Boolean(hostStatus?.tls)]] : []),
    ...(lanEnabled ? [['lan', Boolean(lan?.ready)]] : []),
  ]

  const copyAddress = async target => {
    if (!target || copying) return
    setCopying(true)
    const copied = await copyText(target)
    setCopying(false)
    toastSeqRef.current += 1
    setCopyToast({
      text: copied ? 'extra.addressCopied' : 'extra.copyAddressFailed',
      seq: toastSeqRef.current,
    })
  }

  return h(Fragment, null,
    h('section', { className: 'dmr-section dmr-extra', 'aria-label': t('extra.title') },
      h('h3', { className: 'dmr-method-title' }, t('extra.title')),
      h('div', { className: 'dmr-card' },
        h('div', { className: 'dmr-extra-top' },
          h('div', { className: 'dmr-extra-status' },
            h(StateDot, { state: checking ? 'ongoing' : ready ? 'done' : 'warning' }),
            h('p', { className: 'dmr-description' },
              t(checking
                ? 'extra.status.checking'
                : ready ? (httpsEnabled ? 'extra.status.ready' : 'extra.status.readyLan') : 'extra.status.notReady'))),
          h(Button, {
            variant: 'outline', size: 'sm',
            onClick: () => setRevision(value => value + 1),
          }, t('extra.recheck'))),
        h('p', { className: 'dmr-description' }, t(httpsEnabled ? 'extra.description' : 'extra.descriptionLanOnly')),
        httpsEnabled
          ? h('div', { className: 'dmr-field' },
            h('p', { className: 'dmr-extra-label' }, t('extra.address')),
            h('div', { className: 'dmr-link-row' },
              h('div', { className: 'dmr-link-preview' },
                h('code', { className: 'dmr-link-url' }, url ?? t('extra.notConfigured'))),
              h(Button, {
                variant: 'outline', size: 'sm', disabled: !url || copying,
                onClick: () => { void copyAddress(url) },
              }, t('extra.copyAddress'))),
            h('p', { className: 'dmr-description' }, t('extra.copyAddressHint')))
          : null,
        lanEnabled
          ? h('div', { className: 'dmr-field' },
            h('p', { className: 'dmr-extra-label' }, t('extra.lanAddress')),
            lanAddresses.length === 0
              ? h('div', { className: 'dmr-link-preview' },
                h('code', { className: 'dmr-link-url' }, t('extra.notConfigured')))
              : lanAddresses.map(entry => h('div', { key: entry.url, className: 'dmr-link-row' },
                h('div', { className: 'dmr-link-preview' },
                  h('code', { className: 'dmr-link-url' }, entry.url)),
                h(Button, {
                  variant: 'outline', size: 'sm', disabled: copying,
                  onClick: () => { void copyAddress(entry.url) },
                }, t('extra.copyAddress')))),
            h('p', { className: 'dmr-description' }, t('extra.lanHint')))
          : null,
        h('ul', { className: 'dmr-checks', 'aria-label': t('extra.checksLabel') },
          checkDefs.map(([key, ok]) => {
            const state = checking ? 'ongoing' : ok ? 'done' : 'warning'
            return h('li', { key, className: 'dmr-check' },
              h(StateDot, { state }),
              h('span', { className: 'dmr-check-label' }, t(`extra.checks.${key}`)),
              h('span', { className: 'dmr-check-state' },
                t(state === 'done'
                  ? 'extra.check.ready'
                  : state === 'warning' ? 'extra.check.attention' : 'extra.check.pending')))
          })),
        uniqueIssues.length > 0
          ? h('div', { className: 'dmr-caution', role: 'status' },
            h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
            h('div', { className: 'dmr-caution-body' },
              h('p', { className: 'dmr-caution-title' }, t('extra.issuesTitle')),
              h('ul', { className: 'dmr-issue-list' },
                uniqueIssues.map((issue, index) => h('li', { key: `${issue.code}-${index}`, className: 'dmr-warning' },
                  t(`extra.issue.${issue.code}`, issue.params ?? {}))))))
          : null)),
    copyToast
      ? h(Toast, {
        key: `extra-${copyToast.seq}`,
        text: t(copyToast.text),
        onDone: () => setCopyToast(value => value && value.seq === copyToast.seq ? null : value),
        ...(copyToast.text === 'extra.addressCopied' ? { tone: 'success' } : { icon: h(IconWarningOutlineMedium) }),
      })
      : null)
}

function DeviceSection({ t, activeLocale, getDeviceHub }) {
  const titleId = useId()
  const orderId = useId()
  const headingRef = useRef(null)
  const sectionRef = useRef(null)
  const retryFocusRef = useRef(false)
  const [status, setStatus] = useState('loading')
  const [list, setList] = useState(null)
  const [retry, setRetry] = useState(0)
  const [pending, setPending] = useState(() => new Set())
  const pendingRef = useRef(new Set())
  const [notices, setNotices] = useState([])
  const seqRef = useRef(0)

  const date = useMemo(() => new Intl.DateTimeFormat(activeLocale, {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  }), [activeLocale])

  useEffect(() => {
    const controller = new AbortController()
    let timer
    async function poll() {
      const hub = getDeviceHub()
      if (!hub || typeof hub.list !== 'function') {
        if (controller.signal.aborted) return
        setStatus('failed')
        timer = setTimeout(() => { void poll() }, 2000)
        return
      }
      let result
      try {
        result = await hub.list(controller.signal)
      } catch {
        result = null
      }
      if (controller.signal.aborted) return
      if (result?.ok) {
        setList(result.value)
        setStatus('live')
        timer = setTimeout(() => { void poll() }, 5000)
      } else {
        setStatus('failed')
      }
    }
    void poll()
    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [getDeviceHub, retry])

  useEffect(() => {
    if (!retryFocusRef.current || status === 'loading') return
    if (headingRef.current === document.activeElement) {
      const target = sectionRef.current?.querySelector('button:enabled')
        ?? sectionRef.current?.querySelector('li[tabindex]')
      target?.focus()
    }
    retryFocusRef.current = false
  }, [status])

  const currentId = list?.currentDeviceId
  const devices = useMemo(() => {
    const raw = Array.isArray(list?.devices) ? list.devices : null
    if (!raw) return undefined
    return [...raw].sort((a, b) =>
      Number(b.id === currentId) - Number(a.id === currentId)
      || (b.lastLoginAt ?? -Infinity) - (a.lastLoginAt ?? -Infinity))
  }, [list, currentId])

  const reloadDevices = () => {
    retryFocusRef.current = true
    headingRef.current?.focus()
    setStatus('loading')
    setRetry(value => value + 1)
  }

  const logoutDevice = async (id, name) => {
    const hub = getDeviceHub()
    if (!hub || pendingRef.current.has(id)) return
    pendingRef.current.add(id)
    setPending(prev => new Set(prev).add(id))
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    let result
    try {
      result = await hub.requestLogout(id, controller.signal)
    } catch {
      result = null
    } finally {
      clearTimeout(timeout)
    }
    const outcome = logoutOutcome(result)
    pendingRef.current.delete(id)
    setPending(prev => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
    seqRef.current += 1
    setNotices(prev => [...prev, { seq: seqRef.current, name, outcome }])
    setRetry(value => value + 1)
  }

  const toast = notices[0]

  if (status === 'live' && devices !== undefined && devices.length === 0) return null

  return h(Fragment, null,
    h('section', {
      ref: sectionRef,
      className: 'dmr-section dmr-device-section',
      'aria-labelledby': titleId,
    },
    h('h3', {
      ref: headingRef,
      id: titleId,
      className: 'dmr-method-title',
      tabIndex: -1,
    }, t('device.title')),
    status === 'loading'
      ? h('div', {
        role: 'status',
        'aria-label': t('device.loading'),
        'aria-busy': true,
        className: 'dmr-card-surface dmr-collection',
      }, h('div', { className: 'dmr-skeleton', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')))
      : null,
    status === 'failed'
      ? h('div', { className: 'dmr-card-surface dmr-device-state' },
        h('p', { className: 'dmr-description', role: 'alert' }, t('device.loadFailed')),
        h(Button, {
          size: 'sm', variant: 'outline', className: 'dmr-device-reload', onClick: reloadDevices,
        }, t('device.reload')))
      : null,
    devices
      ? h('div', { className: 'dmr-card-surface dmr-collection' },
        h('p', { className: 'dmr-visually-hidden', id: orderId }, t('device.order')),
        h('ul', {
          key: list?.hostId ?? 'devices',
          className: 'dmr-device-list',
          role: 'list',
          'aria-label': t('device.list'),
          'aria-describedby': orderId,
        }, devices.map(device => h(DeviceRow, {
          key: device.id,
          device,
          current: device.id === currentId,
          canLogout: currentId != null && currentId !== device.id,
          pending: pending.has(device.id),
          headingRef,
          t,
          date,
          logoutDevice,
        }))))
      : null),
    toast
      ? h(Toast, {
        key: `device-${toast.seq}`,
        text: t(`device.logout.${toast.outcome}`, { name: toast.name }),
        onDone: () => setNotices(prev => prev.slice(1)),
        ...(toast.outcome === 'completed' ? { tone: 'success' } : { icon: h(IconWarningOutlineMedium) }),
      })
      : null)
}

const CONFIG_GROUPS = [
  ['login', 'config.group.login'],
  ['qr', 'config.group.qr'],
  ['pairing', 'config.group.pairing'],
  ['advanced', 'config.group.advanced'],
]

const CONFIG_FIELDS = [
  { path: 'cookieMaxAgeDays', group: 'login', input: 'integer', min: 1, max: Number.MAX_SAFE_INTEGER },
  { path: 'browserLogout', group: 'login', input: 'select', options: ['revoke', 'none'] },
  { path: 'ticketLifetimeMs', group: 'qr', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pollIntervalMs', group: 'qr', input: 'seconds', minMs: 100, maxMs: 2147483647 },
  { path: 'pairing.requestTtlMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pairing.maxRequests', group: 'pairing', input: 'integer', min: 1, max: Number.MAX_SAFE_INTEGER },
  { path: 'pairing.requestIntervalMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pairing.pollIntervalMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pairing.requestTimeoutMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pairing.maxRetries', group: 'pairing', input: 'integer', min: 0, max: Number.MAX_SAFE_INTEGER },
  { path: 'pairing.retryMaxDelayMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'logoutRealm', group: 'advanced', input: 'text', fullRow: true },
  { path: 'logoutCloseTimeoutMs', group: 'advanced', input: 'seconds', minMs: 1, maxMs: 2147483647 },
]

const CONFIG_ERROR_KEYS = {
  'config-unavailable': 'config.error.unavailable',
  'config-row-missing': 'config.error.rowMissing',
  'config-read-failed': 'config.error.readFailed',
  'config-invalid': 'config.error.invalid',
  'config-save-failed': 'config.error.saveFailed',
}

function configGet(target, path) {
  let value = target
  for (const part of path.split('.')) {
    if (value === null || value === undefined) return undefined
    value = value[part]
  }
  return value
}

function configSet(target, path, value) {
  const parts = path.split('.')
  let current = target
  for (let index = 0; index < parts.length - 1; index += 1) {
    const part = parts[index]
    if (current[part] === null || typeof current[part] !== 'object') current[part] = {}
    current = current[part]
  }
  current[parts[parts.length - 1]] = value
}

function formatSeconds(ms) {
  return String(Math.round(Number(ms)) / 1000)
}

function formatConfigValue(spec, value, t) {
  if (spec.input === 'select') {
    return value === null || value === undefined ? t('config.unset') : t(`config.option.${value}`)
  }
  if (spec.input === 'text') {
    return value === null || value === undefined || value === '' ? t('config.unset') : String(value)
  }
  if (value === null || value === undefined) return t('config.unset')
  if (spec.input === 'seconds') return formatSeconds(value)
  return String(value)
}

function draftFromConfig(values) {
  const draft = {}
  for (const spec of CONFIG_FIELDS) {
    const value = configGet(values, spec.path)
    draft[spec.path] = spec.input === 'seconds'
      ? (value === null || value === undefined ? '' : formatSeconds(value))
      : (value === null || value === undefined ? '' : String(value))
  }
  return draft
}

function validateConfigDraft(draft, values, t) {
  const errors = {}
  const parsed = {}
  for (const spec of CONFIG_FIELDS) {
    const raw = String(draft[spec.path] ?? '')
    if (spec.input === 'text') {
      const trimmed = raw.trim()
      parsed[spec.path] = trimmed === '' ? null : trimmed
      continue
    }
    if (spec.input === 'select') {
      if (spec.options.includes(raw)) parsed[spec.path] = raw
      else errors[spec.path] = t('config.error.option')
      continue
    }
    const text = raw.trim()
    if (text === '') {
      errors[spec.path] = t('config.error.empty')
      continue
    }
    const number = Number(text)
    if (!Number.isFinite(number)) {
      errors[spec.path] = t('config.error.number')
      continue
    }
    if (spec.input === 'integer') {
      if (!Number.isInteger(number) || Math.abs(number) > Number.MAX_SAFE_INTEGER) {
        errors[spec.path] = t('config.error.integer')
      } else if (spec.max === Number.MAX_SAFE_INTEGER && number < spec.min) {
        errors[spec.path] = t('config.error.integerMin', { min: String(spec.min) })
      } else if (number < spec.min || number > spec.max) {
        errors[spec.path] = t('config.error.range', { min: String(spec.min), max: String(spec.max) })
      } else {
        parsed[spec.path] = number
      }
      continue
    }
    const ms = Math.round(number * 1000)
    if (!Number.isFinite(ms) || ms < spec.minMs || ms > spec.maxMs) {
      errors[spec.path] = t('config.error.range', {
        min: formatSeconds(spec.minMs),
        max: formatSeconds(spec.maxMs),
      })
    } else {
      parsed[spec.path] = ms
    }
  }
  const next = {
    ...values,
    pairing: values.pairing !== null && typeof values.pairing === 'object' ? { ...values.pairing } : {},
  }
  for (const spec of CONFIG_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(parsed, spec.path)) configSet(next, spec.path, parsed[spec.path])
  }
  if (!errors['pairing.requestTtlMs'] && next.pairing.requestTtlMs <= next.pairing.pollIntervalMs) {
    errors['pairing.requestTtlMs'] = t('config.error.requestTtl')
  }
  if (!errors['pairing.retryMaxDelayMs'] && next.pairing.retryMaxDelayMs < next.pairing.pollIntervalMs) {
    errors['pairing.retryMaxDelayMs'] = t('config.error.retryDelay')
  }
  const patch = {}
  for (const spec of CONFIG_FIELDS) {
    if (!Object.prototype.hasOwnProperty.call(parsed, spec.path)) continue
    const value = parsed[spec.path]
    if (value === configGet(values, spec.path)) continue
    if (spec.path.startsWith('pairing.')) {
      if (patch.pairing === undefined) patch.pairing = {}
      patch.pairing[spec.path.slice('pairing.'.length)] = value
    } else {
      patch[spec.path] = value
    }
  }
  return {
    errors,
    patch,
    hasChanges: Object.keys(patch).length > 0,
    valid: Object.keys(errors).length === 0 && Object.keys(patch).length > 0,
  }
}

function remoteConfigError(error, t, fallbackKey) {
  const key = error !== null && typeof error === 'object' ? CONFIG_ERROR_KEYS[error.code] : undefined
  return t(key ?? fallbackKey, {
    detail: error?.details?.detail ?? error?.message ?? '',
  })
}

const DEPLOYMENT_GROUPS = [
  ['address', 'deploy.group.address'],
  ['entry', 'deploy.group.entry'],
  ['lan', 'deploy.group.lan'],
]

const DEPLOYMENT_FIELDS = [
  { path: 'publicUrl', group: 'address', input: 'text', fullRow: true, labelKey: 'deploy.field.publicUrl.label', helpKey: 'deploy.field.publicUrl.help' },
  { path: 'trustedHosts', group: 'address', input: 'textarea', rows: 3, fullRow: true, labelKey: 'deploy.field.trustedHosts.label', helpKey: 'deploy.field.trustedHosts.help' },
  { path: 'listenPort', group: 'entry', input: 'integer', min: 1, max: 65535, labelKey: 'deploy.field.listenPort.label', helpKey: 'deploy.field.listenPort.help' },
  { path: 'certFile', group: 'entry', input: 'text', fullRow: true, labelKey: 'deploy.field.certFile.label', helpKey: 'deploy.field.certFile.help' },
  { path: 'keyFile', group: 'entry', input: 'text', fullRow: true, labelKey: 'deploy.field.keyFile.label', helpKey: 'deploy.field.keyFile.help' },
  { path: 'lanAccess', group: 'lan', input: 'checkbox', fullRow: true, labelKey: 'deploy.field.lanAccess.label', helpKey: 'deploy.field.lanAccess.help' },
]

function draftFromDeployment(values) {
  return {
    publicUrl: values.publicUrl ?? '',
    trustedHosts: Array.isArray(values.trustedHosts) ? values.trustedHosts.join('\n') : '',
    listenPort: values.listenPort === null || values.listenPort === undefined ? '' : String(values.listenPort),
    certFile: values.certFile ?? '',
    keyFile: values.keyFile ?? '',
    lanAccess: values.lanAccess === true,
  }
}

function deploymentLanPort(snapshot, listenPort) {
  return snapshot?.meta?.lanPortExplicit === true ? Number(snapshot.values?.lanPort) : listenPort
}

function lanAuthoritiesOf(snapshot, listenPort) {
  const addresses = Array.isArray(snapshot?.meta?.lanAddresses) ? snapshot.meta.lanAddresses : []
  const port = deploymentLanPort(snapshot, listenPort)
  if (!Number.isInteger(port) || port < 1 || port > 65535) return []
  return addresses.map(host => `${host}:${port}`)
}

function lanUrlsOf(snapshot, listenPort) {
  return lanAuthoritiesOf(snapshot, listenPort).map(authority => `http://${authority}/`)
}

function addLanAuthorities(trustedHostsText, snapshot, listenPort) {
  const entries = String(trustedHostsText ?? '').split(/[\n,]+/).map(entry => entry.trim()).filter(entry => entry !== '')
  for (const authority of lanAuthoritiesOf(snapshot, listenPort)) {
    if (!entries.includes(authority)) entries.push(authority)
  }
  return entries.join('\n')
}

function draftFromSnapshot(snapshot) {
  const draft = draftFromDeployment(snapshot.values)
  if (draft.lanAccess === true) {
    if (String(draft.listenPort ?? '').trim() === '') draft.listenPort = '3091'
    draft.trustedHosts = addLanAuthorities(draft.trustedHosts, snapshot, Number(draft.listenPort))
  }
  return draft
}

function trustedAuthorityOf(entry, scheme) {
  const url = new URL(`${scheme}//${entry}`)
  const other = new URL(`${scheme === 'http:' ? 'https:' : 'http:'}//${entry}`)
  const port = url.port !== '' ? url.port : other.port
  return port === '' ? url.hostname : `${url.hostname}:${port}`
}

function deploymentTrustsPublicUrl(publicUrl, trustedHosts) {
  let hostUrl
  try {
    hostUrl = new URL(publicUrl)
  } catch {
    return false
  }
  // Match the official server's Host check through the plain-HTTP proxy.
  const requestUrl = new URL(`http://${hostUrl.host}`)
  return trustedHosts.some(entry => {
    try {
      const entryUrl = new URL(`http://${entry}`)
      if (entryUrl.username !== '' || entryUrl.password !== '' || entryUrl.pathname !== '/' || entryUrl.search !== '' || entryUrl.hash !== '') return false
      const authority = trustedAuthorityOf(entry, 'http:')
      return authority === entryUrl.hostname
        ? entryUrl.hostname === hostUrl.hostname
        : entryUrl.host === requestUrl.host
    } catch {
      return false
    }
  })
}

function validateDeploymentDraft(draft, snapshot, t) {
  const errors = {}
  const lanAccess = draft.lanAccess === true
  const publicText = String(draft.publicUrl ?? '').trim()
  const certFile = String(draft.certFile ?? '').trim()
  const keyFile = String(draft.keyFile ?? '').trim()
  const publicEnabled = !lanAccess || publicText !== ''
  let url = null
  if (publicEnabled) {
    if (publicText === '') {
      errors.publicUrl = t('deploy.error.required')
    } else {
      try {
        url = new URL(publicText)
      } catch {
        errors.publicUrl = t('deploy.error.publicUrl')
      }
      if (url !== null) {
        const hostname = url.hostname.replace(/^\[|\]$/g, '').toLowerCase()
        const loopback = hostname === 'localhost' || hostname.endsWith('.localhost') || hostname === '0.0.0.0'
          || hostname === '::' || hostname === '::1' || hostname.startsWith('127.')
        if (url.protocol !== 'https:' || url.username !== '' || url.password !== ''
          || url.search !== '' || url.hash !== '' || url.pathname !== '/'
          || hostname.includes('*') || loopback) {
          errors.publicUrl = t('deploy.error.publicUrl')
        }
      }
    }
  }

  const trustedHosts = []
  let invalidHost = false
  for (const raw of String(draft.trustedHosts ?? '').split(/[\n,]+/)) {
    const entry = raw.trim()
    if (entry === '') continue
    if (/[\s/?#@*]/.test(entry)) {
      invalidHost = true
      break
    }
    try {
      const parsed = new URL(`http://${entry}`)
      if (parsed.username !== '' || parsed.password !== '' || parsed.pathname !== '/' || parsed.search !== '' || parsed.hash !== '') {
        invalidHost = true
        break
      }
      if (!trustedHosts.includes(entry)) trustedHosts.push(entry)
    } catch {
      invalidHost = true
      break
    }
  }
  if (invalidHost) {
    errors.trustedHosts = t('deploy.error.trustedHost')
  } else if (publicEnabled && url !== null && errors.publicUrl === undefined && !deploymentTrustsPublicUrl(publicText, trustedHosts)) {
    errors.trustedHosts = t('deploy.error.trustedMissing', { authority: url.host })
  }

  const portText = String(draft.listenPort ?? '').trim()
  let listenPort = null
  if (portText === '') {
    if (lanAccess) listenPort = 3091
    else errors.listenPort = t('deploy.error.required')
  } else {
    const parsed = Number(portText)
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) errors.listenPort = t('deploy.error.port')
    else listenPort = parsed
  }

  if (publicEnabled) {
    if (certFile === '') errors.certFile = t('deploy.error.required')
    if (keyFile === '') errors.keyFile = t('deploy.error.required')
  }

  const lanAddresses = Array.isArray(snapshot.meta?.lanAddresses) ? snapshot.meta.lanAddresses : []
  if (lanAccess && lanAddresses.length === 0) {
    errors.lanAccess = t('deploy.error.lanNoAddress')
  }
  if (lanAccess && errors.lanAccess === undefined && listenPort !== null) {
    for (const authority of lanAuthoritiesOf(snapshot, listenPort)) {
      if (!trustedHosts.includes(authority)) trustedHosts.push(authority)
    }
  }

  const initial = draftFromDeployment(snapshot.values)
  const hasChanges = DEPLOYMENT_FIELDS.some(spec => String(initial[spec.path] ?? '') !== String(draft[spec.path] ?? ''))
  const needsSync = snapshot.meta !== undefined
    && (!snapshot.meta.publicUrlMatches || !snapshot.meta.trusted)
  return {
    errors,
    values: {
      publicUrl: publicEnabled ? publicText : '',
      trustedHosts,
      listenPort,
      certFile: publicEnabled ? certFile : '',
      keyFile: publicEnabled ? keyFile : '',
      lanAccess,
      publicEnabled,
    },
    hasChanges,
    valid: Object.keys(errors).length === 0 && (hasChanges || needsSync),
  }
}

function hostIssueText(issue, t) {
  if (issue?.code === 'trusted-host-invalid') return t('deploy.error.trustedHost')
  if (issue?.code === 'trusted-host-missing') return t('deploy.error.trustedMissing', { authority: issue?.params?.authority ?? '' })
  const key = `extra.issue.${issue?.code}`
  const text = t(key, issue?.params ?? {})
  return text === key ? null : text
}

function deploymentErrorText(error, t) {
  if (error?.code === 'config-invalid') {
    const messages = (Array.isArray(error?.details?.errors) ? error.details.errors : [])
      .map(issue => hostIssueText(issue, t))
      .filter(Boolean)
    if (messages.length > 0) return messages.join('；')
    return t('deploy.error.invalid', { detail: error?.message ?? '' })
  }
  if (error?.code === 'config-unavailable') return t('deploy.error.unavailable')
  if (error?.code === 'config-row-missing') {
    return t('deploy.error.rowMissing', { row: error?.details?.row ?? '' })
  }
  if (error?.code === 'config-read-failed') {
    return t('deploy.error.readFailed', { detail: error?.details?.detail ?? error?.message ?? '' })
  }
  if (error?.code === 'config-save-failed') {
    return t('deploy.error.saveFailed', { detail: error?.details?.detail ?? error?.message ?? '' })
  }
  if (error?.code === 'deploy-recovery-timeout' || error?.code === 'deploy-final-verify-failed') {
    return t('deploy.error.verifyFailed', { row: error?.details?.rowLabel ?? '' })
  }
  if (error?.code === 'deploy-apply-failed') {
    return t('deploy.error.applyFailed', { row: error?.details?.rowLabel ?? '', detail: error?.details?.detail ?? '' })
  }
  return t('deploy.error.unknown', { detail: error?.details?.detail ?? error?.message ?? String(error?.code ?? '') })
}

function withTimeout(promise, milliseconds) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('RPC timeout')), milliseconds)
    Promise.resolve(promise).then(
      value => { clearTimeout(timer); resolve(value) },
      error => { clearTimeout(timer); reject(error) },
    )
  })
}

function wait(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds))
}

function deploymentRowMatches(row, current, desired) {
  if (row === 'connection') return JSON.stringify(current.trustedHosts) === JSON.stringify(desired.trustedHosts)
  if (row === 'webRuntime') {
    if (desired.publicUrl === '') return current.webRuntimePublicUrl === null || current.webRuntimePublicUrl === ''
    return current.webRuntimePublicUrl === desired.publicUrl
  }
  return (current.pluginPublicUrl ?? '') === desired.publicUrl
    && Number(current.listenPort) === Number(desired.listenPort)
    && current.certFile === desired.certFile
    && current.keyFile === desired.keyFile
    && (current.lanAccess === true) === (desired.lanAccess === true)
}

function deploymentMatchesAll(current, desired) {
  const publicMatches = desired.publicUrl === ''
    ? (current.pluginPublicUrl ?? '') === ''
      && (current.webRuntimePublicUrl === null || current.webRuntimePublicUrl === '')
      && (current.publicUrl ?? '') === ''
    : current.publicUrl === desired.publicUrl
      && current.webRuntimePublicUrl === desired.publicUrl
      && current.pluginPublicUrl === desired.publicUrl
  return publicMatches
    && JSON.stringify(current.trustedHosts) === JSON.stringify(desired.trustedHosts)
    && Number(current.listenPort) === Number(desired.listenPort)
    && current.certFile === desired.certFile
    && current.keyFile === desired.keyFile
    && (current.lanAccess === true) === (desired.lanAccess === true)
}

function ConfigField({ t, spec, formId, value, onChange, error, defaultValue, disabled }) {
  const id = `${formId}-${spec.path.replaceAll('.', '-')}`
  const helpId = `${id}-help`
  const errorId = `${id}-error`
  const labelKey = spec.labelKey ?? `config.field.${spec.path}.label`
  const helpKey = spec.helpKey ?? `config.field.${spec.path}.help`
  const describedBy = error ? `${helpId} ${errorId}` : helpId
  const common = {
    id,
    value,
    disabled,
    className: `dmr-config-input${error ? ' dmr-config-invalid' : ''}`,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    ...((spec.input === 'text' || spec.input === 'textarea') && value ? { title: value } : {}),
  }
  let control
  if (spec.input === 'checkbox') {
    control = h('input', {
      id,
      type: 'checkbox',
      checked: value === true,
      disabled,
      className: 'dmr-config-checkbox',
      'aria-describedby': describedBy,
      ...(error ? { 'aria-invalid': true } : {}),
      onChange: event => onChange(event.target.checked),
    })
  } else if (spec.input === 'select') {
    control = h('select', { ...common, onChange: event => onChange(event.target.value) },
      spec.options.map(option => h('option', { key: option, value: option }, t(`config.option.${option}`))))
  } else if (spec.input === 'textarea') {
    control = h('textarea', {
      ...common,
      rows: spec.rows ?? 3,
      onChange: event => onChange(event.target.value),
    })
  } else {
    control = h('input', {
      ...common,
      type: spec.input === 'text' ? 'text' : 'number',
      ...(spec.input === 'integer' ? { min: spec.min, step: 1 } : {}),
      ...(spec.input === 'seconds' ? { step: '0.001' } : {}),
      ...(spec.input === 'text' ? { autoComplete: 'off', spellCheck: false } : {}),
      onChange: event => onChange(event.target.value),
    })
  }
  return h('div', { className: `dmr-config-field${spec.fullRow ? ' dmr-config-field--full' : ''}` },
    h('label', { className: 'dmr-config-label', htmlFor: id }, t(labelKey)),
    control,
    h('p', { id: helpId, className: 'dmr-config-help' }, t(helpKey)),
    spec.path === 'logoutRealm'
      ? h('p', { className: 'dmr-config-warning' }, t('config.field.logoutRealm.warning'))
      : null,
    defaultValue !== undefined
      ? h('p', { className: 'dmr-config-default' }, t('config.defaultHint', { value: defaultValue }))
      : null,
    error
      ? h('p', { id: errorId, className: 'dmr-config-field-error', role: 'alert' }, error)
      : null)
}

function useInitialFieldFocus(open, ready, formId, path) {
  const focused = useRef(false)
  useEffect(() => {
    if (!open) {
      focused.current = false
      return
    }
    if (!ready || focused.current) return
    const field = document.getElementById(`${formId}-${path.replaceAll('.', '-')}`)
    if (field === null) return
    focused.current = true
    focusField(field, { preventScroll: true })
  }, [open, ready, formId, path])
}

function RemoteConfigSection({ t, readRemoteConnectionConfig, saveRemoteConnectionConfig }) {
  const formId = useId()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [snapshot, setSnapshot] = useState(null)
  const [draft, setDraft] = useState({})
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [confirmLogoutRealm, setConfirmLogoutRealm] = useState(false)
  const [pendingPatch, setPendingPatch] = useState(null)
  const [toast, setToast] = useState(null)
  const toastSeq = useRef(0)
  useInitialFieldFocus(open, !loading && loadError === null && snapshot !== null, formId, 'cookieMaxAgeDays')

  async function loadConfig() {
    setLoading(true)
    setLoadError(null)
    setSaveError(null)
    let result
    try {
      result = typeof readRemoteConnectionConfig === 'function'
        ? await readRemoteConnectionConfig()
        : { ok: false, error: { code: 'config-unavailable' } }
    } catch (error) {
      result = {
        ok: false,
        error: { code: 'config-read-failed', details: { detail: error instanceof Error ? error.message : String(error) } },
      }
    }
    if (result?.ok && result.value && result.value.values && result.value.defaults) {
      setSnapshot(result.value)
      setDraft(draftFromConfig(result.value.values))
    } else {
      setSnapshot(null)
      setLoadError(result?.error ?? { code: 'config-read-failed' })
    }
    setLoading(false)
  }

  const openConfig = () => {
    setOpen(true)
    setSnapshot(null)
    setDraft({})
    setLoadError(null)
    setSaveError(null)
    setConfirmLogoutRealm(false)
    setPendingPatch(null)
    void loadConfig()
  }

  const closeConfig = () => {
    if (saving || confirmLogoutRealm) return
    setOpen(false)
    setLoadError(null)
    setSaveError(null)
    setSnapshot(null)
    setDraft({})
  }

  const validation = snapshot ? validateConfigDraft(draft, snapshot.values, t) : null

  const changeField = (path, value) => {
    if (saveError !== null) setSaveError(null)
    setDraft(prev => ({ ...prev, [path]: value }))
  }

  async function performSave(patch) {
    setSaving(true)
    setSaveError(null)
    setConfirmLogoutRealm(false)
    let result
    try {
      result = typeof saveRemoteConnectionConfig === 'function'
        ? await saveRemoteConnectionConfig(patch)
        : { ok: false, error: { code: 'config-unavailable' } }
    } catch (error) {
      result = {
        ok: false,
        error: { code: 'config-save-failed', details: { detail: error instanceof Error ? error.message : String(error) } },
      }
    }
    if (result?.ok && result.value && result.value.values && result.value.defaults) {
      setSnapshot(result.value)
      setDraft(draftFromConfig(result.value.values))
      setSaving(false)
      setPendingPatch(null)
      setOpen(false)
      toastSeq.current += 1
      setToast({ seq: toastSeq.current })
    } else {
      setSaving(false)
      setPendingPatch(null)
      setSaveError(result?.error ?? { code: 'config-save-failed' })
    }
  }

  const requestSave = () => {
    if (!validation?.valid || saving) return
    if (Object.prototype.hasOwnProperty.call(validation.patch, 'logoutRealm')) {
      setPendingPatch(validation.patch)
      setConfirmLogoutRealm(true)
      return
    }
    void performSave(validation.patch)
  }

  const cancelConfirm = () => {
    if (saving) return
    setConfirmLogoutRealm(false)
    setPendingPatch(null)
  }

  let content = null
  if (loading) {
    content = h('div', { className: 'dmr-config-state', role: 'status', 'aria-label': t('config.loading') },
      h(StateDot, { state: 'ongoing' }),
      h('p', { className: 'dmr-description' }, t('config.loading')))
  } else if (loadError !== null) {
    content = h('div', { className: 'dmr-config-body' },
      h('p', { className: 'dmr-error', role: 'alert' }, remoteConfigError(loadError, t, 'config.error.readFailed')),
      h('div', { className: 'dmr-config-retry' },
        h(Button, {
          variant: 'outline', size: 'sm',
          onClick: () => { void loadConfig() },
        }, t('config.retry'))))
  } else if (snapshot !== null) {
    content = h('div', { className: 'dmr-config-body' },
      h('p', { className: 'dmr-description' }, t('config.subtitle')),
      saveError !== null
        ? h('p', { className: 'dmr-error', role: 'alert' }, remoteConfigError(saveError, t, 'config.error.saveFailed'))
        : null,
      CONFIG_GROUPS.map(([group, labelKey]) => {
        const legendId = `${formId}-group-${group}`
        return h('div', {
          key: group,
          className: 'dmr-config-group',
          role: 'group',
          'aria-labelledby': legendId,
        },
        h('h4', { id: legendId, className: 'dmr-config-legend' }, t(labelKey)),
        h('div', { className: 'dmr-config-fields' },
          CONFIG_FIELDS.filter(spec => spec.group === group).map(spec => h(ConfigField, {
            key: spec.path,
            t,
            spec,
            formId,
            value: draft[spec.path] ?? '',
            error: validation?.errors[spec.path],
            defaultValue: formatConfigValue(spec, configGet(snapshot.defaults ?? {}, spec.path), t),
            disabled: saving,
            onChange: value => changeField(spec.path, value),
          }))))
      }))
  }

  let footer = h(Button, {
    variant: 'outline',
    disabled: saving,
    onClick: closeConfig,
  }, t('cancel'))
  if (!loading && loadError === null && snapshot !== null) {
    footer = h(Fragment, null,
      h(Button, {
        variant: 'outline',
        disabled: saving,
        onClick: closeConfig,
      }, t('cancel')),
      h(Button, {
        variant: 'primary',
        disabled: saving || !validation?.valid,
        onClick: requestSave,
      }, saving ? t('config.saving') : t('config.save')))
  }

  return h(Fragment, null,
    h('section', { className: 'dmr-section dmr-advanced-section', 'aria-label': t('config.sectionTitle') },
      h('h3', { className: 'dmr-method-title' }, t('config.sectionTitle')),
      h('div', { className: 'dmr-card' },
        h('div', { className: 'dmr-extra-top' },
          h('div', { className: 'dmr-extra-status' },
            h('p', { className: 'dmr-description' }, t('config.sectionDescription'))),
          h(Button, { variant: 'outline', size: 'sm', onClick: openConfig }, t('config.open'))))),
    open
      ? h(Modal, {
        open: true,
        title: t('config.title'),
        closeLabel: t('close'),
        backdropBlur: false,
        contentClassName: 'dmr-config-content',
        className: 'dmr-dialog dmr-config-dialog',
        onClose: closeConfig,
        footer,
      }, content)
      : null,
    confirmLogoutRealm && pendingPatch !== null
      ? h(Modal, {
        open: true,
        title: t('config.confirm.title'),
        closeLabel: t('close'),
        backdropBlur: false,
        className: 'dmr-dialog dmr-config-confirm',
        onClose: cancelConfirm,
        footer: h(Fragment, null,
          h(Button, {
            variant: 'outline',
            'data-modal-autofocus': '',
            disabled: saving,
            onClick: cancelConfirm,
          }, t('cancel')),
          h(Button, {
            variant: 'primary',
            className: 'dmr-danger',
            disabled: saving,
            onClick: () => { void performSave(pendingPatch) },
          }, t('config.confirm.confirm'))),
      }, h('p', { className: 'dmr-description' }, t('config.confirm.body')))
      : null,
    toast !== null
      ? h(Toast, {
        key: `config-${toast.seq}`,
        text: t('config.saved'),
        tone: 'success',
        onDone: () => setToast(current => current && current.seq === toast.seq ? null : current),
      })
      : null)
}

function DeploymentConfigSection({ t, readDeploymentConfig, validateDeploymentConfig, applyDeploymentRow }) {
  const formId = useId()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [snapshot, setSnapshot] = useState(null)
  const [draft, setDraft] = useState({})
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [toast, setToast] = useState(null)
  const toastSeq = useRef(0)
  useInitialFieldFocus(open, !loading && loadError === null && snapshot !== null, formId, 'publicUrl')

  async function loadConfig() {
    setLoading(true)
    setLoadError(null)
    setSaveError(null)
    let result
    try {
      result = typeof readDeploymentConfig === 'function'
        ? await withTimeout(readDeploymentConfig(), 12000)
        : { ok: false, error: { code: 'config-unavailable' } }
    } catch (error) {
      result = {
        ok: false,
        error: { code: 'config-read-failed', details: { detail: error instanceof Error ? error.message : String(error) } },
      }
    }
    if (result?.ok && result.value && result.value.values && result.value.meta) {
      setSnapshot(result.value)
      setDraft(draftFromSnapshot(result.value))
    } else {
      setSnapshot(null)
      setLoadError(result?.error ?? { code: 'config-read-failed' })
    }
    setLoading(false)
  }

  const openConfig = () => {
    setOpen(true)
    setSnapshot(null)
    setDraft({})
    setLoadError(null)
    setSaveError(null)
    void loadConfig()
  }

  const closeConfig = () => {
    if (saving) return
    setOpen(false)
    setLoadError(null)
    setSaveError(null)
    setSnapshot(null)
    setDraft({})
  }

  const validation = snapshot ? validateDeploymentDraft(draft, snapshot, t) : null
  const lanPreviewUrls = snapshot !== null && draft.lanAccess === true
    ? lanUrlsOf(snapshot, Number(draft.listenPort))
    : []

  const changeField = (path, value) => {
    if (saveError !== null) setSaveError(null)
    setDraft(previous => {
      const next = { ...previous, [path]: value }
      if (snapshot !== null && next.lanAccess === true && (path === 'lanAccess' || path === 'listenPort')) {
        if (path === 'lanAccess' && String(next.listenPort ?? '').trim() === '') next.listenPort = '3091'
        const port = path === 'listenPort' ? Number(value) : Number(next.listenPort)
        next.trustedHosts = addLanAuthorities(next.trustedHosts, snapshot, port)
      }
      return next
    })
  }

  async function waitForRow(row, desired, timeoutMs) {
    const deadline = Date.now() + timeoutMs
    while (Date.now() < deadline) {
      await wait(450)
      let result
      try {
        result = await withTimeout(readDeploymentConfig(), 5000)
      } catch {
        continue
      }
      if (result?.ok && result.value) {
        const applied = deploymentRowMatches(row, result.value.values, desired)
        if (applied) return { applied: true, timedOut: false, snapshot: result.value }
        await wait(600)
        try {
          const again = await withTimeout(readDeploymentConfig(), 5000)
          if (again?.ok && again.value) {
            return {
              applied: deploymentRowMatches(row, again.value.values, desired),
              timedOut: false,
              snapshot: again.value,
            }
          }
        } catch {}
      }
    }
    return { applied: false, timedOut: true }
  }

  async function waitForFinal(desired, timeoutMs) {
    const deadline = Date.now() + timeoutMs
    while (Date.now() < deadline) {
      await wait(350)
      let result
      try {
        result = await withTimeout(readDeploymentConfig(), 5000)
      } catch {
        continue
      }
      if (result?.ok && result.value
        && deploymentMatchesAll(result.value.values, desired)
        && result.value.meta?.publicUrlMatches
        && result.value.meta?.trusted) {
        return { ok: true, snapshot: result.value }
      }
    }
    return { ok: false }
  }

  async function performSave() {
    if (!validation?.valid || saving) return
    setSaving(true)
    setSaveError(null)
    let appliedCount = 0
    try {
      let planResult
      try {
        planResult = await withTimeout(validateDeploymentConfig(validation.values), 15000)
      } catch (error) {
        throw {
          code: 'deploy-request-failed',
          details: { detail: error instanceof Error ? error.message : String(error) },
        }
      }
      if (!planResult?.ok) throw planResult?.error ?? { code: 'config-invalid' }
      const plan = planResult.value
      const desired = plan.values
      const order = ['connection', 'webRuntime', 'plugin']
      const changed = order.filter(row => Array.isArray(plan.changedRows) && plan.changedRows.includes(row))

      for (const row of changed) {
        const rowLabel = t(`deploy.row.${row}`)
        const values = row === 'connection'
          ? { trustedHosts: desired.trustedHosts }
          : row === 'webRuntime'
            ? { publicUrl: desired.publicUrl }
            : {
              publicUrl: desired.publicUrl,
              listenPort: desired.listenPort,
              certFile: desired.certFile,
              keyFile: desired.keyFile,
              lanAccess: desired.lanAccess === true,
            }
        let applied = false
        let lastError = null
        for (let attempt = 0; attempt < 3 && !applied; attempt += 1) {
          let result = null
          let lost = false
          try {
            result = await withTimeout(applyDeploymentRow(row, values), 15000)
          } catch (error) {
            lost = true
            lastError = error
          }
          if (!lost) {
            if (result?.ok) {
              applied = true
              break
            }
            throw result?.error ?? { code: 'config-save-failed' }
          }
          const recovered = await waitForRow(row, desired, 25000)
          if (recovered.applied) {
            applied = true
            break
          }
          if (recovered.timedOut) {
            throw { code: 'deploy-recovery-timeout', details: { rowLabel } }
          }
          lastError = null
        }
        if (!applied) {
          throw {
            code: 'deploy-apply-failed',
            details: { rowLabel, detail: lastError instanceof Error ? lastError.message : String(lastError ?? '') },
          }
        }
        appliedCount += 1
      }

      let final = { ok: false }
      if (changed.length > 0) {
        final = await waitForFinal(desired, 15000)
        if (!final.ok) throw { code: 'deploy-final-verify-failed', details: { rowLabel: t('deploy.row.plugin') } }
        setSnapshot(final.snapshot)
        setDraft(draftFromSnapshot(final.snapshot))
      }
      setSaving(false)
      setOpen(false)
      toastSeq.current += 1
      setToast({ seq: toastSeq.current })
    } catch (error) {
      setSaving(false)
      const detail = deploymentErrorText(error, t)
      setSaveError(appliedCount > 0 ? t('deploy.error.partial', { detail }) : detail)
      try {
        const refreshed = await withTimeout(readDeploymentConfig(), 6000)
        if (refreshed?.ok && refreshed.value) {
          setSnapshot(refreshed.value)
          setDraft(draftFromSnapshot(refreshed.value))
        }
      } catch {}
    }
  }

  let content = null
  if (loading) {
    content = h('div', { className: 'dmr-config-state', role: 'status', 'aria-label': t('config.loading') },
      h(StateDot, { state: 'ongoing' }),
      h('p', { className: 'dmr-description' }, t('config.loading')))
  } else if (loadError !== null) {
    content = h('div', { className: 'dmr-config-body' },
      h('p', { className: 'dmr-error', role: 'alert' }, deploymentErrorText(loadError, t)),
      h('div', { className: 'dmr-config-retry' },
        h(Button, {
          variant: 'outline', size: 'sm',
          onClick: () => { void loadConfig() },
        }, t('config.retry'))))
  } else if (snapshot !== null) {
    content = h('div', { className: 'dmr-config-body' },
      h('p', { className: 'dmr-description' }, t('deploy.subtitle')),
      h('p', { className: 'dmr-config-warning' }, t('deploy.warning.sequence')),
      h('p', { className: 'dmr-config-warning' }, t('deploy.warning.access')),
      snapshot.meta.publicUrlMatches === false
        ? h('p', { className: 'dmr-config-warning' }, t('deploy.warning.mismatch'))
        : null,
      snapshot.meta.trusted === false && snapshot.meta.publicAuthority
        ? h('p', { className: 'dmr-config-warning' },
          t('deploy.warning.trusted', { authority: snapshot.meta.publicAuthority }))
        : null,
      draft.lanAccess === true
        ? h('p', { className: 'dmr-config-warning' }, t('deploy.warning.lan'))
        : null,
      saveError !== null
        ? h('p', { className: 'dmr-error', role: 'alert' }, saveError)
        : null,
      DEPLOYMENT_GROUPS.map(([group, labelKey]) => {
        const legendId = `${formId}-group-${group}`
        return h('div', {
          key: group,
          className: 'dmr-config-group',
          role: 'group',
          'aria-labelledby': legendId,
        },
        h('h4', { id: legendId, className: 'dmr-config-legend' }, t(labelKey)),
        h('div', { className: 'dmr-config-fields' },
          DEPLOYMENT_FIELDS.filter(spec => spec.group === group).map(spec => h(ConfigField, {
            key: spec.path,
            t,
            spec,
            formId,
            value: draft[spec.path] ?? '',
            error: validation?.errors[spec.path],
            disabled: saving,
            onChange: value => changeField(spec.path, value),
          }))))
      }),
      lanPreviewUrls.length > 0
        ? h('p', { className: 'dmr-description' },
          t('deploy.lan.addresses', { urls: lanPreviewUrls.join('  ') }))
        : null)
  }

  let footer = h(Button, {
    variant: 'outline',
    disabled: saving,
    onClick: closeConfig,
  }, t('cancel'))
  if (!loading && loadError === null && snapshot !== null) {
    footer = h(Fragment, null,
      h(Button, {
        variant: 'outline',
        disabled: saving,
        onClick: closeConfig,
      }, t('cancel')),
      h(Button, {
        variant: 'primary',
        disabled: saving || !validation?.valid,
        onClick: () => { void performSave() },
      }, saving ? t('config.saving') : t('config.save')))
  }

  return h(Fragment, null,
    h('section', { className: 'dmr-section dmr-advanced-section', 'aria-label': t('deploy.sectionTitle') },
      h('h3', { className: 'dmr-method-title' }, t('deploy.sectionTitle')),
      h('div', { className: 'dmr-card' },
        h('div', { className: 'dmr-extra-top' },
          h('div', { className: 'dmr-extra-status' },
            h('p', { className: 'dmr-description' }, t('deploy.sectionDescription'))),
          h(Button, { variant: 'outline', size: 'sm', onClick: openConfig }, t('deploy.open'))))),
    open
      ? h(Modal, {
        open: true,
        title: t('deploy.title'),
        closeLabel: t('close'),
        backdropBlur: false,
        contentClassName: 'dmr-config-content',
        className: 'dmr-dialog dmr-config-dialog',
        onClose: closeConfig,
        footer,
      }, content)
      : null,
    toast !== null
      ? h(Toast, {
        key: `deploy-${toast.seq}`,
        text: t('deploy.saved'),
        tone: 'success',
        onDone: () => setToast(current => current && current.seq === toast.seq ? null : current),
      })
      : null)
}

function MobileConnectionSettings(props) {
  const {
    t, useLocale, rpcStatus, getRemoteConnection, getDeviceHub,
    readRemoteConnectionConfig, saveRemoteConnectionConfig,
    readDeploymentConfig, validateDeploymentConfig, applyDeploymentRow,
  } = props
  const activeLocale = useLocale(state => state.active)
  return h(Fragment, null,
    h('style', null, STYLE),
    h('div', { className: 'dmr-settings' },
      h(ConnectionSection, { t, getRemoteConnection }),
      h(FixedEntrySection, { t, rpcStatus }),
      h(DeviceSection, { t, activeLocale, getDeviceHub }),
      h(RemoteConfigSection, { t, readRemoteConnectionConfig, saveRemoteConnectionConfig }),
      h(DeploymentConfigSection, { t, readDeploymentConfig, validateDeploymentConfig, applyDeploymentRow })))
}

const STYLE = `
.dmr-settings,
.dmr-section {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
}
.dmr-settings,
.dmr-dialog { --dmr-ink-tertiary: color-mix(in srgb, var(--dsw-alias-label-tertiary) 72%, var(--dsw-alias-label-primary)); }
.dmr-settings { gap: 28px; }
.dmr-section { container-type: inline-size; gap: 12px; }
.dmr-settings * { box-sizing: border-box; }
.dmr-header { display: flex; flex-direction: column; gap: 6px; }
.dmr-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  min-width: 0;
}
.dmr-method-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 500; }
.dmr-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dmr-intro { margin: 0; font-size: 14px; line-height: 22px; color: var(--dmr-ink-tertiary); }
.dmr-section > .dmr-intro + .dmr-card { margin-block-start: 12px; }
.dmr-description,
.dmr-qr-details,
.dmr-notice,
.dmr-warning,
.dmr-error {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.dmr-description,
.dmr-qr-details { color: var(--dsw-alias-label-secondary); }
.dmr-card,
.dmr-card-surface {
  min-width: 0;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.dmr-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-sizing: border-box;
  padding: 16px;
}
.dmr-card-body { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.dmr-symbol {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 240px;
  max-width: 100%;
  aspect-ratio: 1 / 1;
  margin-inline: auto;
}
.dmr-qr {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  border-radius: var(--dsw-radius-md);
}
.dmr-field { display: flex; flex-direction: column; min-width: 0; gap: 12px; }
.dmr-placeholder { visibility: hidden; }
.dmr-card-actions {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  max-width: 100%;
  margin-inline-start: auto;
}
.dmr-card-actions > button,
.dmr-link-row > button,
.dmr-actions > button { flex: none; white-space: nowrap; }
.dmr-link-row { display: flex; align-items: center; gap: 12px; min-width: 0; }
.dmr-link-preview {
  display: flex;
  align-items: center;
  flex: 1;
  box-sizing: border-box;
  height: 28px;
  min-width: 0;
  overflow: hidden;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
}
.dmr-link-url {
  display: block;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  font-size: 13px;
  line-height: 20px;
  mask-image: linear-gradient(to right, var(--dsw-alias-label-primary) 55%, transparent 98%);
}
.dmr-qr-details {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-block-end: 16px;
}
.dmr-countdown { flex: none; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dmr-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.dmr-caution {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 40%, transparent);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-state-warn-tertiary);
}
.dmr-caution-icon {
  display: inline-flex;
  flex: none;
  margin-top: 2px;
  color: var(--dsw-alias-state-warn-primary);
}
.dmr-caution-body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dmr-warning-list { padding-inline-start: 1.5em; list-style-type: decimal; }
.dmr-caution-title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; }
.dmr-error {
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
}
.dmr-loading,
.dmr-progress { display: flex; align-items: center; justify-content: center; }
.dmr-loading { min-height: 160px; }
.dmr-progress { min-height: 32px; }
.dmr-pairing-section { font-size: 13px; line-height: 20px; }
.dmr-source-ip,
.dmr-pairing-error { margin: 0; }
.dmr-label,
.dmr-source-ip { color: var(--dsw-alias-label-secondary); }
.dmr-pairing-error { color: var(--dsw-alias-state-error-primary); }
.dmr-request {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 12px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
}
.dmr-request-details { display: flex; flex: 1; flex-direction: column; gap: 8px; min-width: 0; }
.dmr-identity { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-width: 0; }
.dmr-code {
  font-family: var(--ds-font-family-code);
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 2px;
  font-variant-numeric: tabular-nums;
}
.dmr-source-ip { display: flex; flex-wrap: wrap; gap: 4px 8px; overflow-wrap: anywhere; }
.dmr-pairing-notice { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.dmr-pairing-actions { flex: none; }
.dmr-pairing-empty { display: flex; justify-content: center; padding: 16px; }
.dmr-device-section { container-name: devices; --identity-indent: 26px; }
.dmr-collection { padding-inline: 16px; }
.dmr-device-list { margin: 0; padding: 0; list-style: none; }
.dmr-device-row,
.dmr-skeleton {
  display: grid;
  grid-template: 'details action' auto 'record action' auto / minmax(0, 1fr) auto;
  column-gap: 16px;
  padding-block: 12px 14px;
}
.dmr-device-row + .dmr-device-row { position: relative; }
.dmr-device-row + .dmr-device-row::before {
  content: '';
  position: absolute;
  inset-block-start: 0;
  inset-inline: var(--identity-indent) 0;
  border-block-start: 0.5px solid var(--dsw-alias-border-l2);
}
.dmr-device-row:focus-visible { border-radius: var(--dsw-radius-xs); outline-offset: 4px; }
.dmr-device-details {
  grid-area: details;
  display: grid;
  grid-template-columns: var(--identity-indent) minmax(0, 1fr);
}
.dmr-device-icon { margin-block-start: 3px; }
.dmr-device-text { min-width: 0; }
.dmr-device-title-line,
.dmr-device-record { display: flex; flex-wrap: wrap; align-items: baseline; }
.dmr-device-title-line { align-items: center; gap: 2px 8px; }
.dmr-device-name {
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.dmr-device-record,
.dmr-device-presence { color: var(--dsw-alias-label-secondary); }
.dmr-device-record,
.dmr-device-presence,
.dmr-device-current { font-size: 12px; line-height: 18px; }
.dmr-device-record {
  grid-area: record;
  min-width: 0;
  gap: 0 6px;
  margin: 4px 0 0;
  padding-inline-start: var(--identity-indent);
}
.dmr-device-record dt,
.dmr-device-record time { white-space: nowrap; }
.dmr-device-record dd { margin: 0; font-variant-numeric: tabular-nums; }
.dmr-device-presence,
.dmr-device-current {
  border-radius: var(--dsw-radius-xs);
  padding-inline: 6px;
  white-space: nowrap;
}
.dmr-device-presence {
  display: inline-flex;
  align-items: center;
  background: var(--dsw-alias-interactive-bg-active);
}
.dmr-device-current {
  color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 70%, var(--dsw-alias-label-primary));
  background: var(--dsw-alias-state-business-tertiary);
}
.dmr-device-presence::before {
  content: '';
  flex: none;
  width: 4px;
  height: 4px;
  margin-inline-end: 6px;
  border-radius: 50%;
  background: currentColor;
}
.dmr-device-presence[data-live] {
  color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 48%, var(--dsw-alias-label-primary));
  background: var(--dsw-alias-state-success-tertiary);
}
button.dmr-device-action,
button.dmr-device-reload { background-clip: padding-box; }
button.dmr-device-action {
  grid-area: action;
  place-self: center end;
  min-inline-size: 64px;
  padding-inline: 8px;
  white-space: nowrap;
}
.dmr-device-state {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px;
}
.dmr-skeleton {
  grid-template: 'icon name' 22px '. record' 18px / var(--identity-indent) minmax(0, 1fr);
  gap: 4px 0;
}
.dmr-skeleton i {
  align-self: center;
  height: 10px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-skeleton);
}
.dmr-skeleton i:nth-child(1) { grid-area: icon; width: 16px; height: 16px; }
.dmr-skeleton i:nth-child(2) { grid-area: name; width: min(220px, 100%); }
.dmr-skeleton i:nth-child(3) { grid-area: record; width: min(160px, 100%); }
.dmr-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.dmr-dialog { max-height: 100%; overflow: auto; }
.dmr-dialog h2 { overflow-wrap: anywhere; text-wrap: balance; }
.dmr-dialog .dmr-danger {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 74%, var(--dsw-alias-label-primary));
  color: var(--dsw-alias-label-primary-foreground);
}
.dmr-extra-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  min-width: 0;
}
.dmr-extra-status { display: flex; align-items: center; gap: 8px; flex: 1 1 240px; min-width: 0; }
.dmr-extra-status .dmr-description { flex: 1; min-width: 0; }
.dmr-advanced-section .dmr-card .dmr-description { text-wrap: balance; }
.dmr-extra-label { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dmr-checks { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; }
.dmr-check { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 13px; line-height: 20px; }
.dmr-check-label { color: var(--dsw-alias-label-secondary); }
.dmr-check-state {
  margin-inline-start: auto;
  color: var(--dmr-ink-tertiary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
}
.dmr-issue-list { margin: 0; padding-inline-start: 1.25em; display: flex; flex-direction: column; gap: 2px; }
.dmr-issue-list > li { margin: 0; }
.dmr-config-dialog {
  width: min(720px, calc(100vw - 48px));
  max-width: 100%;
  gap: 0;
  overflow: hidden;
}
.dmr-config-content { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; }
.dmr-config-content > div:first-child { flex: none; }
.dmr-config-content > div:last-child {
  flex: 1 1 auto;
  min-height: 0;
  padding-bottom: 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.dmr-config-dialog > div:last-child {
  flex: none;
  padding-top: 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}
body:has(.dmr-config-dialog) [role="dialog"][aria-modal="true"]:not(.dmr-config-dialog):not(.dmr-config-confirm) { visibility: hidden; }
.dmr-config-body { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.dmr-config-state { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 24px 0; }
.dmr-config-retry { display: flex; justify-content: flex-start; }
.dmr-config-group { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.dmr-config-group + .dmr-config-group {
  padding-block-start: 18px;
  border-top: 1px solid var(--dsw-alias-border-l2);
}
.dmr-config-legend { margin: 0; padding: 0; font-size: 14px; line-height: 22px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dmr-config-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 18px; }
.dmr-config-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.dmr-config-field--full { grid-column: 1 / -1; }
.dmr-config-label { font-size: 13px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dmr-config-input {
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  min-width: 0;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dmr-config-input:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dmr-config-input:disabled { opacity: .55; cursor: default; }
.dmr-config-checkbox { width: 18px; height: 18px; margin: 0; accent-color: var(--dsw-alias-state-business-primary); }
.dmr-config-checkbox:disabled { opacity: .55; cursor: default; }
textarea.dmr-config-input {
  height: auto;
  min-height: 76px;
  padding-block: 6px;
  resize: vertical;
}
.dmr-config-invalid { border-color: var(--dsw-alias-state-error-primary); }
.dmr-config-help,
.dmr-config-default,
.dmr-config-warning,
.dmr-config-field-error { margin: 0; font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dmr-config-help { color: var(--dmr-ink-tertiary); }
.dmr-config-default { color: var(--dsw-alias-label-secondary); }
.dmr-config-warning { color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 55%, var(--dsw-alias-label-primary)); text-wrap: pretty; }
body[data-ds-dark-theme] .dmr-config-warning { color: var(--dsw-alias-state-warn-primary); }
.dmr-config-field-error { color: var(--dsw-alias-state-error-primary); }
@media (max-width: 620px) {
  .dmr-config-fields { grid-template-columns: minmax(0, 1fr); }
}
@media (hover: hover) {
  button.dmr-device-action:hover:not(:disabled),
  button.dmr-device-reload:hover:not(:disabled) { background-clip: padding-box; }
  .dmr-dialog .dmr-danger:hover {
    background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 86%, var(--dsw-alias-label-primary));
  }
}
@container (max-width: 480px) {
  .dmr-card-header { flex-direction: column; align-items: stretch; gap: 8px; }
  .dmr-card-actions { flex-direction: column; align-items: stretch; width: 100%; margin-inline-start: 0; }
  .dmr-card-actions > button { width: 100%; }
  .dmr-actions { flex-direction: column; align-items: stretch; }
  .dmr-actions > button { width: 100%; }
  .dmr-link-row { align-items: stretch; flex-direction: column; gap: 8px; }
  .dmr-link-preview { flex: auto; }
  .dmr-request { flex-direction: column; align-items: stretch; }
}
@container devices (width < 552px) {
  .dmr-collection { --identity-indent: 23px; padding-inline: 12px; }
  .dmr-device-row { column-gap: 12px; }
}
@media (pointer: coarse) {
  button.dmr-device-action,
  button.dmr-device-reload { position: relative; }
  button.dmr-device-action::after,
  button.dmr-device-reload::after {
    content: '';
    position: absolute;
    inset: -8px 0;
  }
  .dmr-dialog button:not([aria-label]) { min-height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .dmr-settings * { scroll-behavior: auto; }
}
`

const inject = ['slots', 'locale', 'remote', 'connection']

function apply(ctx) {
  if (!('dshDesktop' in globalThis)) return
  ctx.effect(() => ctx.locale.register(NAMESPACE, LOCALES), 'desktop-mobile-remote: dictionaries')
  const t = ctx.locale.bind(NAMESPACE)
  let deviceHub = null
  const rpcStatus = () => ctx.connection.rpc.call(CHANNEL, 'status', {})
  const readRemoteConnectionConfig = () => ctx.connection.rpc.call(CHANNEL, 'config.read', {})
  const saveRemoteConnectionConfig = values => ctx.connection.rpc.call(CHANNEL, 'config.update', { values })
  const readDeploymentConfig = () => ctx.connection.rpc.call(CHANNEL, 'deployment.read', {})
  const validateDeploymentConfig = values => ctx.connection.rpc.call(CHANNEL, 'deployment.validate', { values })
  const applyDeploymentRow = (row, values) => ctx.connection.rpc.call(CHANNEL, 'deployment.applyRow', { row, values })
  ctx.inject(['remote:deviceHub'], scope => {
    deviceHub = scope.remote.deviceHub
    scope.effect(() => () => {
      if (deviceHub === scope.remote.deviceHub) deviceHub = null
    }, 'desktop-mobile-remote: device hub')
  })
  ctx.inject(['remote:remoteConnection'], scope => {
    // The generated Remote facade must be captured once. Reading it again on each
    // React render can produce a new proxy, which would retrigger every effect and
    // invalidate an in-flight QR invitation.
    const remoteConnection = scope.remote.remoteConnection
    const face = {
      rpcStatus,
      readRemoteConnectionConfig,
      saveRemoteConnectionConfig,
      readDeploymentConfig,
      validateDeploymentConfig,
      applyDeploymentRow,
      getRemoteConnection: () => remoteConnection,
      getDeviceHub: () => deviceHub,
    }
    scope.slots.inject('settings.section', () => scope.slots.register({
      name: 'settings.section',
      id: 'desktop-mobile-remote',
      order: 25,
      label: () => t('title'),
      locale: NAMESPACE,
      inject: () => ({ ...face, hooks: { locale: scope.locale } }),
    }, MobileConnectionSettings))
  })
}

return { inject, apply }

  },
});

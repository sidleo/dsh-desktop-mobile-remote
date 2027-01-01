# DSH Desktop Mobile Remote

**Bring DSH's official remote connection to your running DeepSeek Harness Desktop host — scan a QR code or approve a pairing request from your phone over a stable HTTPS address.**

English | [简体中文](README.zh-CN.md) · [Quick start](#quick-start) · [How it works](#how-it-works) · [Troubleshooting](#troubleshooting) · [Security](#security--privacy)

[![npm version](https://img.shields.io/npm/v/dsh-desktop-mobile-remote)](https://www.npmjs.com/package/dsh-desktop-mobile-remote)
[![CI](https://github.com/sidleo/dsh-desktop-mobile-remote/actions/workflows/ci.yml/badge.svg)](https://github.com/sidleo/dsh-desktop-mobile-remote/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![DSH Desktop Remote connection panel showing a fixed HTTPS entry with all five checks ready](https://raw.githubusercontent.com/sidleo/dsh-desktop-mobile-remote/main/docs/assets/remote-connection-settings.png)

> **Community plugin.** Not affiliated with, sponsored by, or endorsed by DeepSeek. Login, permissions, device management, and sessions remain with DSH's official remote connection and your running Desktop host.

## Why this plugin

DeepSeek Harness Desktop already hosts DSH's official remote-connection backend, but the official **Remote connection** settings panel is shown in the web client rather than the desktop window, and the desktop host's internal Web port changes on each launch. This plugin fills both gaps without replacing the auth stack:

- **Official login on Desktop** — QR code login, one-time login links, pairing approval, and device management inside **Settings → Remote connection**.
- **One address that lasts** — a fixed loopback HTTPS entry forwards to the official Web service's current internal port and marks browser cookies `Secure`.
- **Official auth only** — no plugin password, no second `dsh web`, and no custom session cookies. Your phone reaches the same running desktop host with the same sessions, workspace, and permissions.
- **Optional LAN HTTP entry** — turn on **Allow LAN HTTP access** under **Deployment and fixed entry** and the plugin listens with plain HTTP on this computer's private LAN IPv4 addresses. No certificate or CA install is needed; a phone on the same LAN opens the shown address and signs in with a pairing request. Keep the public HTTPS setup alongside it, or clear the public URL, trusted hosts, and certificate/key fields to run LAN only.
- **Visual configuration** — edit the 13 official remote-connection fields and the deployment settings (public URL, trusted hosts, port, certificate paths) in the desktop window, with client and Host validation.

The plugin does not create tunnels or issue certificates. LAN HTTP is for trusted networks only: pairing codes and session cookies travel in plaintext on the LAN. Once a phone completes login, it has full access to the desktop host.

## How it works

```text
Phone browser
   │ HTTPS
   ▼
DNS + raw TCP tunnel / port forward     ← you provide; TLS passes through untouched
   │ TCP
   ▼
dsh-desktop-mobile-remote
   fixed HTTPS entry on 127.0.0.1:<port> ← terminates TLS, adds Secure to cookies
   │ HTTP + WebSocket (Host and Origin preserved)
   ▼
Official DSH Desktop Web service        ← dynamic internal port
   └─ official token / QR / pairing / device management
```

The fixed entry lives for the plugin's whole lifetime, so saving remote-connection settings and reloading the official plugin does not close your mobile entry mid-save.

## How it compares

| | **This plugin** | Official `dsh web` | [dsh-pocket](https://github.com/shaobeichen/dsh-pocket) (third party) |
|---|---|---|---|
| Host you reach | The running Desktop host | A separate Web host | The Desktop host |
| Sign-in | Official remote connection (token, QR, pairing) | Official remote connection | Its own access flow |
| Remote connection panel in Desktop | Yes | No — open the web UI | Own mobile UI |
| Stable HTTPS entry | Fixed local HTTPS entry; bring domain, TLS certificate, and raw TCP tunnel | You configure and expose `dsh web` yourself | Built-in LAN/public tunnel options |
| Long-term fixed access | Strong fit when you have, or will maintain, a domain, TLS certificate, and reliable raw-TCP tunnel for one running Desktop host | Works when you maintain a stable exposure for a separate Web host | Convenience-first; check its docs and your hosting environment for long-term behavior |
| Best for | Long-term fixed access to the same running Desktop host with official login and device management | Browser-first official remote workflow | Minimal setup with built-in tunnel options |

Choose this plugin for **long-term, fixed-address access** to a specific running Desktop host when you already have, or are willing to maintain, a stable domain, TLS certificate, and raw-TCP tunnel. With those pieces in place, Desktop restarts and internal-port changes do not change the address, and a saved browser session survived a host restart and internal-port change in the included verification (DSH `0.4.0-rc.1`). Login, device management, and revocation stay on DSH's official stack.

That is not “set and forget”: long-term availability depends on your DNS, certificate renewal, tunnel health, and keeping the Desktop host running. After renewing TLS, restart DSH Desktop or reload the entry; incompatible DSH upgrades may require a plugin update. There is no high availability or failover.

If you want one package with built-in tunnel options and minimal setup, [dsh-pocket](https://github.com/shaobeichen/dsh-pocket) may fit better — check its documentation for current capabilities and long-term behavior. Official `dsh web` is the better match if you want browser-first official access to a separate Web host rather than the running Desktop host. `dsh-pocket` is an independent third-party project; this plugin does not share its port, password, or sessions.

## Requirements

- **DSH Desktop** `>=0.4.0-alpha.1`. Current checks were run on `0.4.0-rc.1` (macOS, and Windows with an isolated profile using the installed Desktop CLI/runtime); earlier development checks ran on `0.4.0-alpha.1` and `0.4.0-alpha.2`. Linux and physical-phone login have not been verified.
- **A fixed HTTPS root URL** such as `https://phone.example.com/` or `https://phone.example.com:8443/`. Path prefixes, query strings, and wildcard hosts are not supported.
- **A TLS certificate chain and matching private key** covering that hostname. A certificate from a public CA is recommended. With a private/self-signed CA, every phone must trust it yourself; this plugin provides and installs no certificates.
- **A raw-TCP tunnel or port forward** from the internet to `127.0.0.1:<listenPort>` on the machine running DSH Desktop. TLS must pass through untouched: do not terminate TLS at an HTTP reverse proxy or rewrite `Host` / `Origin`.
- **Node.js >= 24.22.3** when building from source. Normal use relies on DSH Desktop's bundled runtime.

The fixed entry binds `127.0.0.1` by default (`listenHost` is only editable in the profile). `listenHost` rejects wildcard addresses; changing it to another concrete IP is possible in the profile but not recommended.

LAN HTTP is optional and off by default. When enabled, it binds only the private IPv4 addresses detected on this computer (never `0.0.0.0`), needs no TLS certificate, and defaults to the same port as the fixed entry (or `3091` when no port is set; set `lanPort` in the profile to use another port). Enabling it in the form automatically adds the current LAN addresses to `connection.trustedHosts`. For LAN-only use, leave the public URL, trusted hosts, and TLS certificate/key fields empty and save; only the LAN HTTP entry starts, with no HTTPS listener.

## Quick start

1. **Back up your desktop profile.** Copy `~/.dsh/profiles/desktop/package.json` and `~/.dsh/profiles/desktop/cordis.patch.yml` (`%USERPROFILE%\.dsh\profiles\desktop\...` on Windows).

2. **Install the plugin and reload DSH Desktop.** Open **Plugins → Add plugin** and install `dsh-desktop-mobile-remote`. On macOS, the app-bundled CLI is the reliable alternative because the global `dsh` may refuse the desktop profile:

   ```sh
   "/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add dsh-desktop-mobile-remote
   ```

   On other platforms use the plugin manager in the app, or the equivalent bundled CLI from your DSH Desktop installation. Restart DSH Desktop when prompted so the Host half loads.

3. **Prepare TLS and the tunnel.** Save the certificate chain and private key on disk (readable only by your user), then point a raw-TCP forward or tunnel at the local port you plan to use — for example `127.0.0.1:3091`.

4. **Configure deployment values.** In DSH Desktop open **Settings → Remote connection → Deployment and fixed entry → Edit deployment parameters** and enter:

   - **Public URL** — `https://phone.example.com/` (your actual HTTPS root URL).
   - **Trusted hosts** — `phone.example.com`; for a non-default port write `host:8443`. For HTTPS on port 443, write the host without `:443`.
   - **Listen port** — `3091` (must match the local target of your TCP tunnel).
   - **TLS certificate file** / **TLS private key file** — absolute paths to the files from step 3.

   Save the form. It validates the URL, trusted host, port availability, and certificate before writing. Saving reloads DSH services and may briefly interrupt the mobile entry. The form edits `connection`, `web-runtime`, and the plugin row in dependency order while preserving unshown fields.

   If you prefer file-based setup, merge the relevant values from [deploy/cordis.example.yml](deploy/cordis.example.yml) into your profile (`cordis.patch.yml`). A matching row replaces its whole `config`, so keep existing keys — see the [deployment guide](deploy/README.md).

5. **Check the five statuses.** Under **Fixed entry**, all five checks should read **Ready**: fixed entry listening, official address matches, trusted by official connection, official remote connection loaded, and TLS certificate. “Ready” means the entry validated the certificate it loaded; it does not mean your phone trusts a private CA.

6. **Sign in from your phone.** Click **Create QR code** and scan it, or open `https://phone.example.com/` on the phone and submit a pairing request. Compare the code on both screens and approve it on the desktop. The device then appears under **Device management**. Bookmark the clean URL without credentials; one-time login links stop working when the desktop host restarts.

7. **(Optional) Connect over the LAN.** Open **Settings → Remote connection → Deployment and fixed entry → Edit deployment parameters**, turn on **Allow LAN HTTP access**, and save. The form shows the LAN address, for example `http://192.168.1.50:3091/`. A phone on the same LAN opens that address and signs in with **pairing request → desktop approval**. QR codes and one-time login links still point to the public address. If you only need the LAN, clear the public URL, trusted hosts, TLS certificate, and private key fields before saving; no certificate or public tunnel is needed.

## Using it

The **Remote connection** page in DSH Desktop follows the official settings layout and language set (English, 简体中文, 日本語, Español, Français, Deutsch, Русский, Português):

- **Access address** — shows a one-time login link when the official remote connection makes one available, otherwise the clean advertised address. A link may contain a startup token: copy it only to your own device and do not save it in bookmarks.
- **QR code login** — appears when the official remote connection is ready; create, cancel, and regenerate codes with countdown and expiry feedback.
- **Pairing requests** — approve or reject requests after comparing the code and source information.
- **Device management** — lists signed-in devices, marks the current device, and signs out other devices after confirmation.
- **Advanced settings → Edit remote connection parameters** — edits the 13 official `remote-connection` fields: cookie lifetime, remote sign-out, QR lifetime and polling, pairing limits and retries, `logoutRealm`, and logout close timeout. Time values are shown in days or seconds and converted to milliseconds. Cross-field validation runs on both client and Host.
- **Deployment and fixed entry → Edit deployment parameters** — edits `publicUrl`, `trustedHosts`, `listenPort`, `certFile`, `keyFile`, and the **Allow LAN HTTP access** switch (`lanAccess`), and writes `web-runtime.publicUrl`, `connection.trustedHosts`, and the plugin row; enabling LAN access adds the current LAN addresses to `trustedHosts` automatically. For LAN-only use, clearing the public URL and certificate fields removes the `web-runtime.publicUrl` override and starts only the LAN entry. `listenHost`, optional `lanHosts` (pin specific LAN IPs), and `lanPort` stay in the profile.

Saving remote-connection settings reloads the official plugin: pending QR codes and pairing requests are discarded. Existing browser sessions may remain valid, but changing or clearing `logoutRealm` switches the credential/revocation namespace and can invalidate existing phone sign-ins, so it requires confirmation. Saving deployment settings applies rows in order (`connection` → `web-runtime` → plugin); if a later row fails, earlier rows are not automatically rolled back, and the dialog asks you to reopen and verify.

![Remote connection parameters form in DSH Desktop](https://raw.githubusercontent.com/sidleo/dsh-desktop-mobile-remote/main/docs/assets/remote-connection-parameters.png)

## Troubleshooting

| Symptom | What to check |
|---|---|
| **Remote connection** is missing from Settings | Confirm the plugin is installed and enabled, DSH Desktop meets the minimum version, and the window was reloaded/restarted. The section is only registered in the Desktop window. |
| Fixed entry says config missing / not ready | Fill in the deployment form or profile values, then recheck the five statuses. |
| Official address mismatch | `web-runtime.publicUrl` and the plugin's `publicUrl` must be identical. Use the deployment form to update both. |
| Official connection does not trust the address | Add the public host to `connection.trustedHosts`; for HTTPS on port 443 omit `:443`, for a non-default port write `host:port`. |
| Fixed port is already in use | Pick another free local port, update the tunnel target, and save the deployment form. |
| TLS invalid, expired, or hostname mismatch | Use a certificate chain covering the public hostname, matching the private key and not expired. Renewing files requires restarting DSH Desktop or triggering a configuration reload. |
| Phone shows 502, blank page, or connection reset | Ensure the tunnel forwards raw TCP and does not terminate TLS or rewrite `Host`/`Origin`; verify DNS points to the tunnel and the phone trusts the certificate. |
| No QR code is shown | QR login requires the official remote connection service and a usable advertised address. Check the five statuses; restart Desktop if the official service failed to load. |
| Pairing source IP is always `127.0.0.1` | Expected when requests arrive through the local proxy: the official listener sees the proxy as its peer. Verify the pairing code and request timing instead. |
| Phone was signed out | Sign-ins expire after 30 days by default; use **Device management** to sign out a device. Changing `logoutRealm` may also invalidate existing sign-ins. One-time login links expire on host restart. |
| Entry worked before a renewal or DSH upgrade | TLS is read at startup; restart Desktop or re-save deployment settings after renewing. After a DSH upgrade, run the verification command below and update the plugin if upstream APIs changed. |
| LAN address does not open | Confirm **Allow LAN HTTP access** is saved, the phone and computer are on the same LAN, you used the address shown in the status area, and the host firewall allows the port. Reopen and save deployment settings after a network change. |
| Official connection does not trust the LAN address | Reopen and save deployment settings so the form adds the current LAN addresses to `trustedHosts`. |
| No LAN IPv4 address detected | Connect this computer to Wi-Fi or wired LAN; you can also pin a concrete private IPv4 address with `lanHosts` in the profile. |
| Need to roll back | Restore your backed-up profile files, disable or uninstall the plugin, and restart DSH Desktop. Disabling the plugin does not undo settings saved into the profile. |

## Security & privacy

- **Full desktop access.** An approved phone is an owner of the desktop host: it can read files, run commands, and approve other devices. Keep QR codes, one-time login links, and pairing approvals private.
- **No separate password or session layer.** The plugin does not issue its own cookies, store credentials, or copy your startup token; it obtains the one-time link through the official API for display and copying. The link can contain a credential and expires when the host restarts.
- **Plaintext LAN HTTP.** The LAN HTTP entry is unencrypted; pairing codes and session cookies travel in plaintext on the LAN. Enable it only on a trusted LAN and never expose it to the public internet. The public entry stays HTTPS.
- **Network boundary.** The fixed entry listens on loopback and terminates TLS itself; external exposure requires the raw-TCP tunnel you configure. The plugin does not create DNS records, certificates, tunnels, or firewall rules.
- **Host and origin stay intact.** Requests are forwarded to the official Web service without rewriting `Host` or `Origin`, and the official connection's host/origin checks still apply. The TLS edge only adds `Secure` to `Set-Cookie` when missing.
- **No telemetry.** The plugin has no analytics or external reporting; its network code is the local HTTPS ingress to the local official host. Sessions, device records, and credentials remain under DSH's official handling.
- **UI boundary, not privilege separation.** The advanced and deployment forms are only shown in the Desktop window, but any already-paired phone is a full owner. The Host endpoints rely on the official authenticated owner session.
- **Private CAs.** The project does not distribute any CA or ask you to install one. Do not install a CA certificate from someone else; prefer a publicly trusted certificate for your own domain.
- **Diagnostics.** Error details can include local file paths and appear only to authenticated owners. Do not paste screenshots containing one-time links, tokens, or private paths into public issues.

Report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).

## Compatibility, verification, and limits

- Declared support: DSH `>=0.4.0-alpha.1`, Node `>=24.22.3`. The `engines.dsh` range intentionally has no upper bound so a version-number change alone does not disable the plugin; upstream API changes may still require a plugin update.
- Verified on macOS and Windows with DSH `0.4.0-rc.1` and a temporary `DSH_HOME`: official token login through the fixed HTTPS ingress, `Secure` cookies, authenticated status RPC, fixed entry ready, and session survival across a host restart and internal port change.
- Windows also verified: npm install into an isolated `web` profile, `--dump-config` bundle resolution, `C:\...` certificate/key paths, deployment/config RPCs and config-editor writes (including a real port change and reload), and the Chinese/English settings and deployment UI in Chromium with the desktop-shell marker injected. On a Windows spare machine, a packed local tarball was installed into the real desktop profile; the installed DSH Desktop window saved a LAN-only configuration through the visual deployment form and kept the LAN entry listening after restart; Chromium on macOS opened the LAN HTTP address, requested pairing, and signed in after approval on Windows. No public tunnel or physical-phone login was tested.
- The automated suite covers URL/trusted-host/TLS validation, LAN IPv4 detection, the LAN HTTP entry with `Secure` removed, LAN-only config validation and deployment-row cleanup, `Set-Cookie` handling, streaming and WebSocket proxying, internal-port changes, config read/update/merge/validation, deployment rows, lifecycle gating, eight-language dictionaries, and packaging boundaries.
- Reproducible checks from a repository checkout (not from the npm package):

  ```sh
  node scripts/build-client.mjs
  node scripts/check-package.mjs
  node --test --test-timeout=15000 test/*.test.mjs
  node scripts/verify-official.mjs
  ```

  `verify-official.mjs` needs an installed DSH Desktop CLI, `openssl` on `PATH`, and directory symlink support (macOS/Linux/WSL). On custom installs set `DSH_DESKTOP_CLI` to the CLI path. It creates a temporary `DSH_HOME` and does not read or change your real profile.
- Not supported or not managed by this plugin: path-prefixed URLs, query strings, wildcard hosts, certificate issuance or renewal, DNS, tunnels, port forwarding, router rules, and high-availability. It does not reuse `dsh-pocket`'s port, password, or sessions.
- The fixed entry reads TLS files at startup and does not watch them; renew and reload as described above. Its status checks do not independently re-check certificate expiry over time, chain trust on the phone, or every future DSH API change.

## Contributing

Read [AGENTS.md](https://github.com/sidleo/dsh-desktop-mobile-remote/blob/main/AGENTS.md) before changing the Host, client, locales, or packaging. Maintainer release and directory-listing steps are in [docs/PUBLISHING.md](https://github.com/sidleo/dsh-desktop-mobile-remote/blob/main/docs/PUBLISHING.md). Never commit real domains, profiles, certificates, tokens, or personal screenshots; use the synthetic `phone.example.com` examples and temporary test fixtures. Please include tests and describe the DSH version you verified.

Listing authorization:

本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information.

## License

[MIT](LICENSE). The vendored official `dsh-client-remote-connection` locale strings are MIT-licensed and attributed in [vendor/dsh-client-remote-connection-LICENSE.txt](vendor/dsh-client-remote-connection-LICENSE.txt). The bundled QR generator is MIT-licensed and attributed in [vendor/qrcode-LICENSE.txt](vendor/qrcode-LICENSE.txt). DeepSeek Harness and DeepSeek are names/assets of their respective owners; this community project claims no endorsement or affiliation.

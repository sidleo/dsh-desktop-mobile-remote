# Desktop Mobile Remote

This plugin brings DSH's official remote connection into the DeepSeek Harness Desktop window and adds a stable HTTPS entry for phones. It is a community plugin, not an official DeepSeek product.

## What it does

- Exposes **Settings → Remote connection** in the Desktop window with the official layout and eight interface languages: access address, QR code login, pairing requests, and device management.
- Runs a fixed loopback HTTPS entry that forwards to the official Desktop Web service's current internal port, including streaming responses and WebSocket upgrades. The TLS edge adds `Secure` to cookies when missing and preserves `Host` and `Origin`.
- Optional LAN HTTP entry: when `lanAccess` is enabled, it listens with plain HTTP on the private IPv4 addresses detected on this computer (never wildcard addresses, no certificate), and forwards to the same official Web service. The HTTP edge removes `Secure` from cookies and preserves `Host` and `Origin`.
- Reuses the official `remoteConnection` / `deviceHub` APIs for login, QR codes, pairing, and devices. It adds no separate password, session cookie, or second `dsh web`.
- Provides validated forms for the 13 official `remote-connection` fields and for deployment settings (public URL, trusted hosts, local port, certificate chain, private key). Saves go through the official `configEditor`.

## Before you use it

1. A fixed HTTPS site root, for example `https://phone.example.com/`, with DNS pointing to a tunnel or port forward. Path prefixes, query parameters, and wildcard hosts are not supported.
2. A TLS certificate chain and matching private key covering that hostname. A public CA is recommended. For a private/self-signed CA, you must make each phone trust it yourself; this plugin supplies no CA and does not install certificates.
3. A raw-TCP tunnel or port forward to the configured local entry, which listens on `127.0.0.1` by default. TLS must pass through untouched: do not terminate TLS at an HTTP reverse proxy and do not rewrite `Host` or `Origin`.
4. DSH Desktop `>=0.4.0-alpha.1`. Current checks target `0.4.0-rc.1` on macOS and on Windows (isolated Web profile using the installed Desktop CLI/runtime); earlier checks also ran on `0.4.0-alpha.1` and `0.4.0-alpha.2`. Linux, physical-phone login, and the installed Windows Desktop window with the plugin have not been verified.

The plugin does not create tunnels, request or renew certificates, change DNS, or open firewall ports. The fixed entry is validated when it starts; after installing or configuring it, all five **Fixed entry** checks should read **Ready**.

LAN HTTP is off by default and needs no TLS certificate or CA install. It binds only detected private IPv4 addresses (`lanHosts` can pin concrete LAN IPs and `lanPort` can set the port in the profile; the default port matches the fixed entry, or `3091` when no port is set). A phone on the same LAN opens `http://<LAN IP>:<port>/` and signs in with an official pairing request; QR codes and one-time links still point only to the public address. Enable it only on trusted LANs because traffic is plaintext. You can also clear the public URL, TLS certificate/key, and trusted hosts to run LAN only: no HTTPS entry starts and the status area shows only the LAN check.

## Using the Remote connection panel

- **Access address**: shows a one-time login link when the official remote connection makes one available; otherwise it shows the clean advertised address. A login link may carry a startup credential and expires when the Desktop host restarts. Never save it as a bookmark or share it.
- **QR code login**: create, cancel, or regenerate a login QR code. Pending QR codes and pairing requests are discarded when the official remote-connection plugin reloads.
- **Pairing requests**: approve or reject requests after comparing the code and timing. Because requests reach the official listener through the local proxy, the displayed source IP is a loopback address; use the pairing code, not the IP, to verify a request.
- **Device management**: lists signed-in devices, marks the current device, and signs out other devices after confirmation. Sign-ins expire after 30 days by default.
- **Fixed entry**: shows the long-term clean address and five checks — entry listening, official address match, trust by the official connection, official remote connection loaded, and TLS certificate. “Ready” confirms the entry loaded a valid certificate for the hostname; it does not prove the phone trusts that certificate.
- **LAN HTTP addresses**: when LAN access is enabled, the status area lists each LAN address with a copy button and adds a **LAN HTTP entry listening** check. These are not the advertised address: QR codes and one-time links do not apply; sign in from the LAN address with a pairing request.

## Advanced settings: remote connection parameters

**Edit remote connection parameters** edits only the official `remote-connection` row and covers all 13 fields: cookie lifetime in days, remote sign-out permission, QR lifetime and polling interval, pairing request lifetime, retained request limit, minimum creation interval, pairing polling interval, request timeout, retry count, retry delay ceiling, `logoutRealm`, and logout close timeout.

Time fields are entered in days or seconds and converted to milliseconds. Client and Host validate bounds, integers, enums, and cross-field constraints. Only changed fields are submitted. The official editor preserves other rows, comments, and unshown fields and rolls back on failure. Saving reloads the official remote-connection plugin; existing browser sessions may remain valid, but changing or clearing `logoutRealm` switches the credential/revocation namespace and can invalidate existing phone sign-ins, so the form asks for confirmation first.

This form does not change the public URL, trusted hosts, port, or certificates.

## Deployment and fixed entry

**Edit deployment parameters** edits:

- **Public URL** — canonical HTTPS root URL, written to both `web-runtime.publicUrl` and the plugin's `publicUrl`.
- **Trusted hosts** — one bare authority per line (`host` or `host:port`), which must include the public address. For HTTPS on port 443 write the host without `:443`; for a non-default port write `host:port`. Schemes, paths, credentials, and wildcards are rejected.
- **Listen port** — 1–65535. Changing it checks whether the port is free; update the external tunnel target before relying on it.
- **Certificate file** and **private key file** — absolute paths. The certificate must be readable, cover the public hostname, match the key, and be unexpired before saving.
- **Allow LAN HTTP access (`lanAccess`)** — when checked, the form adds the detected LAN authorities (`IP:port`) to trusted hosts automatically and the plugin binds those private IPv4 addresses with plain HTTP. `lanHosts` and `lanPort` are optional profile-only fields. Turning the switch off stops the LAN listeners but does not automatically remove entries already written to `trustedHosts`.
- **LAN-only mode** — with `lanAccess` checked, leave the public URL, trusted hosts, TLS certificate file, and private key file empty and save. The form writes `connection` and the plugin row only, removes the `web-runtime.publicUrl` override, and defaults an empty `listenPort` to `3091`; only the LAN HTTP entry starts.

Complete pre-save validation includes URL syntax, host normalization, trust coverage, LAN address trust, port availability, and certificate checks. Rows are applied in order: `connection` → `web-runtime` → plugin row. Each row is written atomically by the official editor, and the client waits for reconnection and verifies the row before continuing. If a later row fails, earlier successful rows are not rolled back automatically; reopen the form to inspect the current values. Saving may briefly interrupt the mobile entry. `listenHost` is not editable in the form; it defaults to `127.0.0.1` and only changes in the profile. After a network change, reopen and save the deployment form to sync the new LAN addresses into `trustedHosts`.

Files are loaded at startup and are not watched. After renewing or replacing TLS files, restart DSH Desktop or trigger a configuration reload. Existing profile fields and comments are preserved when saving through the forms; if you edit `cordis.patch.yml` directly, a matching row's `config` replaces that whole object, so keep existing keys.

## Known limitations

- The fixed entry uses the official Desktop Web listener over plain HTTP on loopback. It preserves `Host`/`Origin` and validates the configured public host; it does not provide IP rate limiting or additional authentication of its own.
- The LAN HTTP entry is plaintext and only for trusted networks; its pairing source IP is also shown as loopback. After sleep, Wi-Fi switching, or an IP change, re-save deployment settings to sync the LAN address.
- The status checks do not continuously re-validate certificate expiry, phone-side trust, or future DSH API changes. Upstream API changes may require a plugin update.
- The device list and pairing requests are refreshed by polling rather than official realtime resource subscriptions. Toast messages appear inside the settings panel.
- Advanced and deployment forms are registered only in the Desktop window. Already-paired phones are full owners and can still call authenticated Host APIs; hiding forms in the browser UI is not a privilege boundary.
- Error details returned to authenticated owners can include local file paths and underlying exception text.
- The plugin has no telemetry and makes no external requests; it only proxies to the local official DSH Web service and uses the official config editor.

## Security

A phone that completes QR or pairing login has full access to the Desktop host: it can read files, run commands, and approve other devices. Keep QR codes, one-time login links, and pairing approvals private. Do not install CA certificates from untrusted sources. LAN HTTP is unencrypted: pairing codes and session cookies travel in plaintext on the LAN, so never expose the LAN HTTP entry to the public internet. If you no longer want the entry, disable the plugin and restore your backed-up profile configuration.

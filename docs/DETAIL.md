# Desktop Mobile Remote

This plugin brings DSH's official remote connection into the DeepSeek Harness Desktop window and adds a stable HTTPS entry for phones. It is a community plugin, not an official DeepSeek product.

## What it does

- Exposes **Settings → Remote connection** in the Desktop window with the official layout and eight interface languages: access address, QR code login, pairing requests, and device management.
- Runs a fixed loopback HTTPS entry that forwards to the official Desktop Web service's current internal port, including streaming responses and WebSocket upgrades. The TLS edge adds `Secure` to cookies when missing and preserves `Host` and `Origin`.
- Reuses the official `remoteConnection` / `deviceHub` APIs for login, QR codes, pairing, and devices. It adds no separate password, session cookie, or second `dsh web`.
- Provides validated forms for the 13 official `remote-connection` fields and for deployment settings (public URL, trusted hosts, local port, certificate chain, private key). Saves go through the official `configEditor`.

## Before you use it

1. A fixed HTTPS site root, for example `https://phone.example.com/`, with DNS pointing to a tunnel or port forward. Path prefixes, query parameters, and wildcard hosts are not supported.
2. A TLS certificate chain and matching private key covering that hostname. A public CA is recommended. For a private/self-signed CA, you must make each phone trust it yourself; this plugin supplies no CA and does not install certificates.
3. A raw-TCP tunnel or port forward to the configured local entry, which listens on `127.0.0.1` by default. TLS must pass through untouched: do not terminate TLS at an HTTP reverse proxy and do not rewrite `Host` or `Origin`.
4. DSH Desktop `>=0.4.0-alpha.1`. Current checks target `0.4.0-rc.1` on macOS and on Windows (isolated Web profile using the installed Desktop CLI/runtime); earlier checks also ran on `0.4.0-alpha.1` and `0.4.0-alpha.2`. Linux, physical-phone login, and the installed Windows Desktop window with the plugin have not been verified.

The plugin does not create tunnels, request or renew certificates, change DNS, or open firewall ports. The fixed entry is validated when it starts; after installing or configuring it, all five **Fixed entry** checks should read **Ready**.

## Using the Remote connection panel

- **Access address**: shows a one-time login link when the official remote connection makes one available; otherwise it shows the clean advertised address. A login link may carry a startup credential and expires when the Desktop host restarts. Never save it as a bookmark or share it.
- **QR code login**: create, cancel, or regenerate a login QR code. Pending QR codes and pairing requests are discarded when the official remote-connection plugin reloads.
- **Pairing requests**: approve or reject requests after comparing the code and timing. Because requests reach the official listener through the local proxy, the displayed source IP is a loopback address; use the pairing code, not the IP, to verify a request.
- **Device management**: lists signed-in devices, marks the current device, and signs out other devices after confirmation. Sign-ins expire after 30 days by default.
- **Fixed entry**: shows the long-term clean address and five checks — entry listening, official address match, trust by the official connection, official remote connection loaded, and TLS certificate. “Ready” confirms the entry loaded a valid certificate for the hostname; it does not prove the phone trusts that certificate.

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

Complete pre-save validation includes URL syntax, host normalization, trust coverage, port availability, and certificate checks. Rows are applied in order: `connection` → `web-runtime` → plugin row. Each row is written atomically by the official editor, and the client waits for reconnection and verifies the row before continuing. If a later row fails, earlier successful rows are not rolled back automatically; reopen the form to inspect the current values. Saving may briefly interrupt the mobile entry. `listenHost` is not editable in the form; it defaults to `127.0.0.1` and only changes in the profile.

Files are loaded at startup and are not watched. After renewing or replacing TLS files, restart DSH Desktop or trigger a configuration reload. Existing profile fields and comments are preserved when saving through the forms; if you edit `cordis.patch.yml` directly, a matching row's `config` replaces that whole object, so keep existing keys.

## Known limitations

- The fixed entry uses the official Desktop Web listener over plain HTTP on loopback. It preserves `Host`/`Origin` and validates the configured public host; it does not provide IP rate limiting or additional authentication of its own.
- The status checks do not continuously re-validate certificate expiry, phone-side trust, or future DSH API changes. Upstream API changes may require a plugin update.
- The device list and pairing requests are refreshed by polling rather than official realtime resource subscriptions. Toast messages appear inside the settings panel.
- Advanced and deployment forms are registered only in the Desktop window. Already-paired phones are full owners and can still call authenticated Host APIs; hiding forms in the browser UI is not a privilege boundary.
- Error details returned to authenticated owners can include local file paths and underlying exception text.
- The plugin has no telemetry and makes no external requests; it only proxies to the local official DSH Web service and uses the official config editor.

## Security

A phone that completes QR or pairing login has full access to the Desktop host: it can read files, run commands, and approve other devices. Keep QR codes, one-time login links, and pairing approvals private. Do not install CA certificates from untrusted sources. If you no longer want the entry, disable the plugin and restore your backed-up profile configuration.

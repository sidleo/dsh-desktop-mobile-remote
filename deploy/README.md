# Deployment guide

[简体中文](README.zh-CN.md)

The plugin adds the Remote connection panel to DSH Desktop and serves a fixed loopback HTTPS entry that forwards to the official Desktop Web service. It does not create tunnels, issue certificates, or change DNS or firewall rules.

## What you need

- DSH Desktop `>=0.4.0-alpha.1` with the plugin installed.
- A fixed HTTPS site root, for example `https://phone.example.com/` or `https://phone.example.com:8443/`. Path prefixes, query parameters, and wildcard hosts are not supported.
- A TLS certificate chain and matching private key covering that hostname. A publicly trusted certificate is recommended. For a private/self-signed CA, you must make every phone trust it yourself; the plugin ships no CA and installs no certificates.
- A raw-TCP tunnel or port forward from the internet to `127.0.0.1:<listenPort>` on the machine running DSH Desktop, where `<listenPort>` is an unused local port such as `3091`. TLS must pass through untouched: do not terminate TLS at an HTTP reverse proxy and do not rewrite `Host` / `Origin`.

Back up these files before changing anything:

- `~/.dsh/profiles/desktop/package.json`
- `~/.dsh/profiles/desktop/cordis.patch.yml`

On Windows the profile directory is `%USERPROFILE%\.dsh\profiles\desktop\`.

## 1. Install the plugin

In DSH Desktop open **Plugins → Add plugin** and install `dsh-desktop-mobile-remote`. On macOS you can use the application-bundled CLI instead of the global `dsh` (which may refuse the desktop profile):

```sh
"/Applications/DeepSeek Harness.app/Contents/Resources/runtime/cli/bin/dsh" plugin --profile desktop add dsh-desktop-mobile-remote
```

On other platforms use the in-app plugin manager or the equivalent bundled CLI from your DSH Desktop installation. Restart DSH Desktop when prompted.

Installing only adds the settings section and Host plugin. Until the deployment values are complete, the fixed local port is not opened and the panel reports that the entry is not ready.

## 2. Configure the entry

### Recommended: use the deployment form

In DSH Desktop open **Settings → Remote connection → Deployment and fixed entry → Edit deployment parameters**. Enter:

| Field | Value |
|---|---|
| Public URL | Your HTTPS root URL, e.g. `https://phone.example.com/` |
| Trusted hosts | e.g. `phone.example.com`; use `host:8443` for a non-default port. For HTTPS on 443, omit `:443`. |
| Listen port | The local fixed port, e.g. `3091` (must match your tunnel target) |
| TLS certificate file | Absolute path to the full certificate chain |
| TLS private key file | Absolute path to the matching private key |
| Allow LAN HTTP access | Optional; when enabled, serves plain HTTP on detected private IPv4 addresses using the same port |

Saving validates the URL, trusted hosts, port availability, and certificate before writing. It updates rows in this order: `connection` (`trustedHosts`) → `web-runtime` (`publicUrl`) → `desktop-mobile-remote` (public URL, port, certificate, key). Each row is written atomically by the official config editor; the client waits for reconnection and verifies the saved value before continuing. `config` overrides preserve fields the form does not show. A failed later row does not automatically roll back earlier successful rows, so reopen the form to verify values if a save is interrupted.

`listenHost` is not editable in the form. It defaults to `127.0.0.1` and rejects wildcard addresses. Changing it to another concrete IP is only possible in the profile and is not recommended unless you have a specific network setup.

### LAN HTTP (optional)

Turn on **Allow LAN HTTP access** (`lanAccess`) in the deployment form and save:

- The plugin detects this computer's private IPv4 addresses (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) and listens with plain HTTP on each address using `listenPort`. It never binds `0.0.0.0` and needs no TLS certificate or CA install on the phone.
- The form adds each current LAN authority (`IP:listenPort`) to **Trusted hosts** automatically and shows the LAN addresses, for example `http://192.168.1.50:3091/`. A phone on the same LAN opens that address and signs in with **pairing request → desktop approval**; QR codes and one-time login links still point only to the public address.
- Optional profile-only fields: `lanPort` (LAN HTTP port, defaults to `listenPort`) and `lanHosts` (a list of concrete private IPv4 addresses; auto-detected when omitted). Neither is editable in the form.
- Turning the switch off stops the LAN listeners but does not remove entries already written to `trustedHosts`. After a network change, sleep/wake, or IP change, reopen and save the deployment form to sync the new LAN addresses.
- LAN HTTP is plaintext: pairing codes and session cookies travel unencrypted on the local network. Enable it only on a trusted LAN and never expose it to the public internet.
- For LAN-only use, leave **Public URL**, **Trusted hosts**, **TLS certificate file**, and **TLS private key file** empty while **Allow LAN HTTP access** is checked; an empty **Listen port** defaults to `3091`. Saving removes the `web-runtime.publicUrl` override and starts no HTTPS entry.

### Alternative: edit the profile

If you prefer managing the profile directly, use [cordis.example.yml](cordis.example.yml) as a reference and merge the relevant keys into `cordis.patch.yml`. Replace every example value.

A matching row replaces its **entire** `config` object. If your profile already customizes `web-runtime` or `connection`, keep those existing keys instead of blindly copying the example. The `web-runtime` values shown in the example mirror the stock defaults (`surfaceContext`, `openBrowser`, `printUrl`) plus `publicUrl`; preserve anything custom in your own profile.

Required values:

- `web-runtime.publicUrl` and the plugin's `publicUrl` must match exactly.
- `connection.trustedHosts` must include the public authority. For HTTPS on port 443 write the bare hostname; for a non-default port write `host:port`. Do not include a scheme, path, credentials, or wildcard.
- Keep `remote-connection.logoutRealm` stable (the example uses `dsh-desktop-mobile`) unless you intend to switch the credential/revocation namespace; changing it may require phones to sign in again.
- `/etc/dsh/phone.example.com/fullchain.pem` and `/etc/dsh/phone.example.com/privkey.pem` in the example are placeholders. Use absolute paths that exist on the machine, and make the private key readable only by the current user.

Restart DSH Desktop after editing the profile.

## 3. External forwarding

Forward raw TCP from your public endpoint to the local fixed port. For example, an SSH remote forward can map a remote port to `127.0.0.1:3091`; a load balancer, firewall, or router must pass TCP through without terminating TLS or rewriting `Host` / `Origin`. The plugin terminates TLS itself on the fixed local entry.

Changing the public address, local port, certificate, or external forwarding can briefly or permanently make the phone entry unreachable until every layer matches. The plugin does not manage DNS, certificates, tunnels, port forwards, or router rules.

## 4. Verify

1. Restart DSH Desktop if needed and open **Settings → Remote connection**. Under **Fixed entry**, all five checks should read **Ready**: entry listening, official address matches, trusted by official connection, official remote connection loaded, and TLS certificate.
2. Check that the local listener is on the intended address and port (default `127.0.0.1:3091`).
3. Open the public HTTPS URL on your phone. Use **Create QR code** on the desktop or submit a pairing request from the phone, then compare the code and approve it on the desktop.
4. Confirm the phone reaches the same running desktop host. The device should appear under **Device management**. Bookmark the clean URL without credentials; a one-time login link expires when the desktop host restarts.
5. “Ready” only covers the certificate loaded by the endpoint. Confirm the phone trusts the certificate chain if you use a private CA.

## Certificate renewal

The fixed entry reads TLS files at startup and does not watch them. After replacing or renewing the certificate chain or private key, restart DSH Desktop or trigger a configuration reload (for example by re-saving the deployment form). Check the certificate's `Not After` date and make sure the full chain covers the public hostname.

## Rollback

The plugin's settings forms write profile configuration, so simply disabling the plugin does not restore old values.

1. Disable or uninstall the plugin in DSH Desktop.
2. Restore the backed-up `cordis.patch.yml` and `package.json` (and restart DSH Desktop), or edit the values back in the profile.
3. If you previously disabled another remote-access plugin to avoid duplicate entries, re-enable it deliberately.
4. Remove the external forwarding or router rule if it is no longer needed.

## Known limitations

- The source IP shown for a pairing request is a loopback address because the request reaches the official listener through the local proxy (for both the HTTPS and LAN HTTP entries). Verify the pairing code and request timing instead.
- The LAN HTTP entry is unencrypted and only for trusted LANs; re-save deployment settings after a network switch or IP change.
- The advanced and deployment forms are shown only in the Desktop window, but a paired phone is already a full owner of the host.
- Error details shown to authenticated owners can include local paths or underlying exception messages.
- The link may contain a one-time credential and expires when the host restarts. Do not save or share it.

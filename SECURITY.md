# Security Policy

This is a community plugin for DeepSeek Harness (DSH) Desktop. It is not
affiliated with or endorsed by DeepSeek.

## Supported versions

Security fixes are provided for the latest published version. The plugin
declares DSH `>=0.4.0-alpha.1`; current checks target DSH `0.4.0-rc.1`.

## Reporting a vulnerability

Please report security issues privately through
[GitHub Security Advisories](https://github.com/sidleo/dsh-desktop-mobile-remote/security/advisories/new)
instead of opening a public issue.

Include:

- the plugin version and DSH Desktop version;
- the affected component (fixed HTTPS ingress, optional LAN HTTP ingress, settings RPC, client panel);
- reproduction steps and expected impact;
- any suggested fix, if you have one.

Do not include real one-time login links, QR codes, session cookies, private
keys, or private domains. Use synthetic or redacted values.

Vulnerabilities in DSH itself belong with the upstream DeepSeek Harness
project. This policy covers the code in this repository.

## Scope reminders

- Anyone who completes QR or pairing login becomes an owner of the desktop
  host and can read files, execute commands, and approve other devices.
- The plugin does not issue certificates or create tunnels. TLS, DNS, firewalls,
  and external exposure are the operator's responsibility.
- The optional LAN HTTP entry is unencrypted. Pairing codes and session cookies
  travel in plaintext on the local network; enable it only on trusted LANs and
  never expose it to the public internet.
- Paired devices are full owners. Hiding the advanced forms in the desktop UI
  is a convenience, not an additional privilege boundary.

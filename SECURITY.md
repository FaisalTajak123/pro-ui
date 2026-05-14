# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 0.x.x   | ✅        |

## Reporting a Vulnerability

If you discover a security vulnerability in this repository or the published `@vpop/ui` package, please report it responsibly.

### Contact

Email: **security@vpop-pro.com**

Please include:

- A description of the vulnerability
- Steps to reproduce or a proof of concept
- The potential impact
- Any suggested remediation

### Response Timeline

- **Acknowledgement**: within 2 business days
- **Initial assessment**: within 5 business days
- **Resolution target**: within 30 days for critical issues

### Scope

This repository contains a UI component library. Security concerns may include:

- **Supply chain**: compromised dependencies affecting the published package
- **Secrets**: accidental exposure of credentials or tokens
- **XSS**: script injection through component props or unsafe HTML rendering
- **CSS injection**: malicious class names or style values
- **Prototype pollution**: via deep object merging in theme configuration

### Out of Scope

- Vulnerabilities in host applications that consume `@vpop/ui`
- DaisyUI or Tailwind CSS core vulnerabilities (report upstream)
- Visual styling bugs (not a security concern)

## Security Practices

This repository follows the security standards defined in `vpop-project/standards/security.md`:

- **No secrets in code** — enforced via TruffleHog scanning in CI
- **Dependency scanning** — Dependabot monitors for known vulnerabilities weekly
- **SAST** — Semgrep runs on every PR and weekly
- **SBOM** — Software Bill of Materials generated on every release
- **Strict TypeScript** — `strict: true` catches type-confusion bugs at compile time
- **CODEOWNERS** — all changes require review by the designated maintainer

## Compliance

This repository supports the following compliance frameworks:

- **ISO 27001** — information security management

# A11yForge Open Agentic Compliance Desk

Browser-native **WCAG 2.2 AA**, **European Accessibility Act (EN 301 549 v3.2.1)**, **Ontario AODA**, and **VPAT 2.5** auditing workbench & multi-agent Open Agentic Web site conforming to the **Worldwide Agentic Web MVP Specification**.

- **Live Hosted App:** [https://jhon-anti.github.io/a11yforge-agentic/](https://jhon-anti.github.io/a11yforge-agentic/)
- **Published Network URL:** `https://jhon-anti.github.io/a11yforge-agentic/a11yforge_desk`
- **Network Definition JSON:** `https://jhon-anti.github.io/a11yforge-agentic/a11yforge_desk.network.json`
- **Related Community Open-Source Suite:** [Jhon-anti/a11yforge](https://github.com/Jhon-anti/a11yforge) (`v1.1.0`, MIT CLI + Official MCP Registry `io.github.Jhon-anti/a11yforge` + [103-Site 2026 Empirical Benchmark](https://jhon-anti.github.io/a11yforge/benchmark-2026.html))

---

## Capabilities (Zero-Key Workbench + Browser-Native Agent Network)

1. **Deterministic HTML & CSS Compliance Auditor (`js/compliance-core.js`, `app.js`)** — Inspects markup directly in the browser for missing `alt` text, unlabeled form controls, viewport pinch-zoom locks, skipped headings, `<24x24px` interactive targets (WCAG 2.2 SC 2.5.8), label-in-name mismatches (SC 2.5.3), missing `<html lang>` / `<main>`, and low inline contrast pairs with deterministic EN 301 549 remediation patches.
2. **Hue-Preserving AA/AAA Contrast Solver** — Mathematically solves nearest WCAG AA (`4.5:1`) or AAA (`7.0:1`) foreground colors while preserving brand hue.
3. **103-Site 2026 Empirical Benchmark Explorer** — Filter anonymized failure rates across Production All (`103`), Web Agencies (`66`), D2C E-Commerce (`23`), B2B SaaS (`14`), and JS Accessibility Overlays (`14`, `100%` failing mechanical checks).
4. **Tamper-Evident SHA-256 Compliance Dossier Sealer** — Guarded by optimistic `expectedVersion` locking, synchronous preflight validation (`checkSealDossier`), an accessible human confirmation modal (`site.js`), and browser-local `sly_data` isolation for private reviewer notes.

---

## Network Architecture & Cross-Origin Action Bridge

- **`compliance_concierge`** (Front Agent): Holds CRUSE presentation rules, local read/write tools (`website_get_desk_state`, `website_inspect_html_snippet`, `website_solve_color_contrast`, `website_query_benchmark_2026`, `website_load_workbench_preset`), delegates irreversible receipt sealing to `dossier_sealer`, and calls **Deadline Desk** (`https://deadline-desk-agent.pages.dev/deadline_desk`) after explicit visitor consent cards (`<140` chars, zero PII/sly_data).
- **`dossier_sealer`** (Specialist Agent): Reads current `expectedVersion` via `website_get_desk_state` and executes `website_seal_compliance_dossier` (`irreversible`, returning `sealedReceiptToken` strictly `to_upstream` via `sly_data`).
- **Shared Public Read Bridge (`bridge/bridge-actions.js`)**: Peer websites receive **no local page write/sealing tools** and cannot touch local state; they get only public read-only tools (`get_desk_state`, `inspect_html_snippet`, `solve_color_contrast`, `query_benchmark_2026`, `callerOrigins: ["*"]`). Calling sites' visitors see A11yForge's own consent card (and if our concierge contacts Deadline Desk, a consent card for Deadline Desk).

### Linked Peer Site

- **Deadline Desk** (`https://deadline-desk-agent.pages.dev/` · network `https://deadline-desk-agent.pages.dev/deadline_desk`) — Closed peer policy; contacted strictly after visitor approval on the consent card. Note: `board_lookup` on Deadline Desk may query its own `/api/mcp` origin without an extra card.

---

## Bundle File Layout

- `index.html`, `styles.css`, `app.js`, `js/compliance-core.js` — WCAG 2.2 AA `100/100` workbench UI & deterministic logic
- `site-actions.js`, `site.js` — Local action registry and accessible review dialog mount
- `a11yforge_desk.hocon`, `a11yforge_desk.network.json` — Neuro SAN source network and compiled JSON
- `agent-manifest.json`, `links.json`, `agent-mcp.json`, `.well-known/*` — Manifest & discovery files
- `bridge/action-bridge.html`, `bridge/agent-manifest.json`, `bridge/bridge-actions.js` — Cross-origin bridge
- `runtime/` — Unmodified browser runtime (`Apache-2.0`, see `runtime/LICENSE.txt`)
- `tests/site.test.mjs` — Offline automated integration suite with `ScriptedModel` and `StubDocument`

---

## Local Run & Testing

```bash
# Validate generated network against manifest
node /path/to/agentic-web/skills/agentify-website/scripts/build_network.mjs a11yforge_desk.hocon --manifest agent-manifest.json --check

# Run full offline runtime + UI + dialog integration suite
node --test "tests/*.test.mjs"

# Serve locally with CORS headers (required for browser modules & cross-origin bridges)
node /path/to/agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8080
```

## Privacy & Visitor Keys (BYOK)

- All deterministic auditing, contrast math, benchmark filtering, and SHA-256 receipt sealing run offline in your browser with zero LLM calls.
- If you enable optional AI chat (`⚙ AI model settings`), your messages and the page's non-private workbench state are sent only to the LLM provider and API key you configure (visitor-supplied BYOK).
- If you test with your own key in the browser, use a key with a low spending limit, then click **Delete setup** under **Advanced settings (optional)** and close the tab when finished.

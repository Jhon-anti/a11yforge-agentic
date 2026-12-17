import {
  auditHtmlSnippet,
  BENCHMARK_COHORTS,
  computeSha256Hex,
  filterBenchmark2026,
  PRESET_DEFINITIONS,
  solveContrastPair,
  SUPPORTED_STANDARDS
} from './js/compliance-core.js';

export class ComplianceDeskPage {
  static fixedNow = null;

  constructor() {
    this.stateVersion = 0;
    this.activePresetId = 'ecommerce_cookie';
    this.activeCohort = 'all';
    this.latestAudit = auditHtmlSnippet(PRESET_DEFINITIONS.ecommerce_cookie.html);
    this.latestContrast = solveContrastPair('#8a94a6', '#ffffff', 4.5);
    this.benchmarkView = filterBenchmark2026('all');
    this.sealedDossiers = [];
    this.privateNotesByReceipt = new Map();
    this.initHandlers();
    this.renderAudit();
    this.renderContrast();
    this.renderBenchmark();
    this.renderSealedSummary();
  }

  nowDate() {
    return ComplianceDeskPage.fixedNow ? new Date(ComplianceDeskPage.fixedNow) : new Date();
  }

  presetIds() {
    return Object.keys(PRESET_DEFINITIONS);
  }

  cohortIds() {
    return Object.keys(BENCHMARK_COHORTS);
  }

  standardIds() {
    return [...SUPPORTED_STANDARDS];
  }

  el(id) {
    return document.getElementById(id);
  }

  readHref(id, fallback) {
    const node = this.el(id);
    if (!node) return fallback;
    const raw = node.href || (typeof node.getAttribute === 'function' ? node.getAttribute('href') : '') || '';
    return raw || fallback;
  }

  readText(id, fallback) {
    const node = this.el(id);
    const t = node ? String(node.textContent || '').trim() : '';
    return t || fallback;
  }

  currentHtmlText() {
    const area = this.el('markup-input');
    const val = area && typeof area.value === 'string' && area.value.trim()
      ? area.value
      : PRESET_DEFINITIONS[this.activePresetId]?.html || '';
    return val;
  }

  initHandlers() {
    const loadBtn = this.el('load-preset-btn');
    if (loadBtn) {
      loadBtn.addEventListener('click', () => {
        const sel = this.el('preset-select');
        const id = (sel && sel.value) || 'ecommerce_cookie';
        this.loadPreset(id);
      });
    }

    const auditBtn = this.el('run-audit-btn');
    if (auditBtn) {
      auditBtn.addEventListener('click', () => {
        const res = this.runMarkupAudit(this.currentHtmlText(), 'custom');
        if (!res.ok) {
          this.showError('audit-error', res.reason);
        }
      });
    }

    const contrastBtn = this.el('solve-contrast-btn');
    if (contrastBtn) {
      contrastBtn.addEventListener('click', () => {
        const fg = (this.el('fg-hex-input')?.value || '').trim();
        const bg = (this.el('bg-hex-input')?.value || '').trim();
        const ratio = Number(this.el('target-ratio-select')?.value || 4.5);
        const res = this.applyContrastCheck(fg, bg, ratio);
        if (!res.ok) {
          this.showError('contrast-error', res.reason);
        }
      });
    }

    const benchBtn = this.el('filter-benchmark-btn');
    if (benchBtn) {
      benchBtn.addEventListener('click', () => {
        const cohort = (this.el('cohort-select')?.value || 'all').trim();
        const res = this.applyBenchmarkCohort(cohort);
        if (!res.ok) {
          this.showError('cohort-error', res.reason);
        }
      });
    }

    const sealForm = this.el('seal-dossier-form');
    if (sealForm) {
      sealForm.addEventListener('submit', async (evt) => {
        if (evt && typeof evt.preventDefault === 'function') evt.preventDefault();
        const org = this.el('org-name-input')?.value ?? '';
        const std = (this.el('standard-select')?.value || 'EN_301_549_EAA').trim();
        const privateNote = this.el('internal-note-input')?.value ?? '';
        const res = await this.sealComplianceDossier(
          {
            organizationName: org,
            targetStandard: std,
            expectedVersion: this.stateVersion
          },
          privateNote
        );
        if (!res.ok) {
          this.showError('seal-error', res.reason);
        } else {
          if (this.el('org-name-input')) this.el('org-name-input').value = '';
          if (this.el('internal-note-input')) this.el('internal-note-input').value = '';
        }
      });
    }
  }

  showError(id, msg) {
    const box = this.el(id);
    if (!box) return;
    box.textContent = msg;
    box.hidden = false;
  }

  clearError(id) {
    const box = this.el(id);
    if (!box) return;
    box.textContent = '';
    box.hidden = true;
  }

  getState() {
    const now = this.nowDate();
    const todayIso = now.toISOString().slice(0, 10);
    const todayLabel = now.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC'
    });
    return {
      todayIso,
      todayLabel,
      stateVersion: this.stateVersion,
      activePresetId: this.activePresetId,
      presets: Object.values(PRESET_DEFINITIONS).map((p) => ({
        id: p.id,
        label: p.label,
        domainContext: p.domainContext
      })),
      currentMarkupLength: this.currentHtmlText().length,
      latestAudit: structuredClone(this.latestAudit),
      latestContrast: structuredClone(this.latestContrast),
      activeCohort: this.activeCohort,
      benchmarkView: structuredClone(this.benchmarkView),
      sealedDossiersCount: this.sealedDossiers.length,
      latestSealedReceipt: this.sealedDossiers.length > 0 ? structuredClone(this.sealedDossiers[this.sealedDossiers.length - 1]) : null,
      pageFacts: {
        partnerDeadlineDeskUrl: this.readHref('partner-deadline-link', 'https://deadline-desk-agent.pages.dev/'),
        cliRepoUrl: this.readHref('cli-repo-link', 'https://github.com/Jhon-anti/a11yforge'),
        commercialPacksUrl: this.readHref('commercial-packs-link', 'https://jhon-anti.github.io/a11yforge/#order-builder'),
        mcpRegistryRef: this.readText('mcp-registry-ref', 'Official MCP: io.github.Jhon-anti/a11yforge (v1.1.0)'),
        unsupportedCapabilities: [
          'Cannot run live headless Chromium scans on external URLs inside a static browser page (direct visitors to the MIT CLI or A11yForge Web Studio URL).',
          'Cannot process card/crypto payments or issue commercial license keys inside chat (direct visitors to Commercial Audit & Fix Packs URL).',
          'Cannot modify third-party GitHub repositories or email external teams.'
        ]
      }
    };
  }

  inspectMarkup(html) {
    return auditHtmlSnippet(html);
  }

  checkContrast(foregroundHex, backgroundHex, targetRatio = 4.5) {
    return solveContrastPair(foregroundHex, backgroundHex, targetRatio);
  }

  queryBenchmark(cohort = 'all') {
    return filterBenchmark2026(cohort);
  }

  loadPreset(presetId) {
    const key = String(presetId || '').trim();
    const preset = PRESET_DEFINITIONS[key];
    if (!preset) {
      return {
        ok: false,
        reason: `Unknown preset "${presetId}". Available presets: ${this.presetIds().join(', ')}.`,
        field: 'presetId'
      };
    }
    this.clearError('audit-error');
    this.activePresetId = key;
    if (this.el('preset-select')) this.el('preset-select').value = key;
    if (this.el('markup-input')) this.el('markup-input').value = preset.html;
    this.latestAudit = auditHtmlSnippet(preset.html);
    this.stateVersion += 1;
    this.renderAudit();
    return {
      ok: true,
      presetId: key,
      label: preset.label,
      stateVersion: this.stateVersion,
      audit: structuredClone(this.latestAudit)
    };
  }

  runMarkupAudit(html, label = 'custom') {
    const res = auditHtmlSnippet(html);
    if (!res.ok) return res;
    this.clearError('audit-error');
    if (this.el('markup-input')) this.el('markup-input').value = String(html).trim();
    this.latestAudit = res;
    this.stateVersion += 1;
    this.renderAudit();
    return {
      ok: true,
      label,
      stateVersion: this.stateVersion,
      audit: structuredClone(res)
    };
  }

  applyContrastCheck(foregroundHex, backgroundHex, targetRatio = 4.5) {
    const res = solveContrastPair(foregroundHex, backgroundHex, targetRatio);
    if (!res.ok) return res;
    this.clearError('contrast-error');
    if (this.el('fg-hex-input')) this.el('fg-hex-input').value = res.fgHex;
    if (this.el('bg-hex-input')) this.el('bg-hex-input').value = res.bgHex;
    if (this.el('target-ratio-select')) this.el('target-ratio-select').value = String(res.targetRatio);
    this.latestContrast = res;
    this.stateVersion += 1;
    this.renderContrast();
    return {
      ok: true,
      stateVersion: this.stateVersion,
      contrast: structuredClone(res)
    };
  }

  applyBenchmarkCohort(cohort = 'all') {
    const res = filterBenchmark2026(cohort);
    if (!res.ok) return res;
    this.clearError('cohort-error');
    this.activeCohort = res.cohort;
    if (this.el('cohort-select')) this.el('cohort-select').value = res.cohort;
    this.benchmarkView = res;
    this.stateVersion += 1;
    this.renderBenchmark();
    return {
      ok: true,
      stateVersion: this.stateVersion,
      benchmark: structuredClone(res)
    };
  }

  // Synchronous read-only preflight called both by AssistantMount.reviewDetails and sealComplianceDossier.
  checkSealDossier(args) {
    const rawOrg = args && typeof args.organizationName === 'string' ? args.organizationName.trim() : '';
    if (!rawOrg) {
      return {
        ok: false,
        reason: 'Organization or website name is required before sealing a compliance dossier.',
        field: 'organizationName'
      };
    }
    if (rawOrg.length > 80) {
      return {
        ok: false,
        reason: 'Organization name must be 80 characters or fewer.',
        field: 'organizationName'
      };
    }

    const std = args && typeof args.targetStandard === 'string' ? args.targetStandard.trim() : '';
    if (!SUPPORTED_STANDARDS.includes(std)) {
      return {
        ok: false,
        reason: `Unsupported compliance standard "${std}". Choose one of: ${SUPPORTED_STANDARDS.join(', ')}.`,
        field: 'targetStandard'
      };
    }

    const expectedVersion = args ? Number(args.expectedVersion) : NaN;
    if (!Number.isInteger(expectedVersion) || expectedVersion !== this.stateVersion) {
      return {
        ok: false,
        reason: `Workbench state changed since last read (expected version ${this.stateVersion}, got ${args?.expectedVersion}). Re-read state and retry.`,
        field: 'expectedVersion'
      };
    }

    if (!this.latestAudit || !this.latestAudit.ok) {
      return {
        ok: false,
        reason: 'Run a valid HTML audit first before sealing a compliance dossier.',
        field: 'html'
      };
    }

    return {
      ok: true,
      organizationName: rawOrg,
      targetStandard: std,
      expectedVersion,
      presetId: this.activePresetId,
      score: this.latestAudit.score,
      eaaRisk: this.latestAudit.eaaRisk,
      violationsCount: this.latestAudit.violationsCount
    };
  }

  async sealComplianceDossier(args, privateNote = '') {
    const check = this.checkSealDossier(args);
    if (!check.ok) {
      return check;
    }
    this.clearError('seal-error');

    const sealedAt = this.nowDate().toISOString();
    const canonicalPayload = JSON.stringify({
      organizationName: check.organizationName,
      targetStandard: check.targetStandard,
      presetId: check.presetId,
      score: check.score,
      eaaRisk: check.eaaRisk,
      violationsCount: check.violationsCount,
      version: check.expectedVersion,
      sealedAt
    });
    const sha256 = await computeSha256Hex(canonicalPayload);
    const receiptId = `A11Y-${sha256.slice(0, 12).toUpperCase()}`;

    const receipt = {
      ok: true,
      receiptId,
      organizationName: check.organizationName,
      targetStandard: check.targetStandard,
      score: check.score,
      eaaRisk: check.eaaRisk,
      violationsCount: check.violationsCount,
      sealedAt,
      sha256,
      sly_data: {
        sealedReceiptToken: `sha256:${sha256}`
      }
    };

    const publicRecord = {
      receiptId,
      organizationName: check.organizationName,
      targetStandard: check.targetStandard,
      score: check.score,
      eaaRisk: check.eaaRisk,
      violationsCount: check.violationsCount,
      sealedAt,
      sha256
    };
    this.sealedDossiers.push(publicRecord);
    if (privateNote && String(privateNote).trim()) {
      this.privateNotesByReceipt.set(receiptId, String(privateNote).trim());
    }
    this.stateVersion += 1;
    this.renderAudit();
    this.renderSealedSummary();

    return receipt;
  }

  getSealedReceiptById(receiptId) {
    return this.sealedDossiers.find((r) => r.receiptId === receiptId) || null;
  }

  renderAudit() {
    if (this.el('workbench-version')) this.el('workbench-version').textContent = String(this.stateVersion);
    const a = this.latestAudit;
    if (!a || !a.ok) return;
    if (this.el('audit-score')) this.el('audit-score').textContent = `${a.score} / 100`;
    if (this.el('audit-risk')) this.el('audit-risk').textContent = a.eaaRisk;
    if (this.el('audit-violations-count')) this.el('audit-violations-count').textContent = String(a.violationsCount);
    const pre = this.el('audit-findings-pre');
    if (pre) {
      if (a.findings.length === 0) {
        pre.textContent = '0 defects found across checked mechanical rules (WCAG 2.2 AA / EN 301 549).';
      } else {
        pre.textContent = a.findings
          .map((f, idx) => `${idx + 1}. [${f.severity.toUpperCase()}] ${f.ruleId} (WCAG ${f.wcag} | EN 301 549 ${f.en301549})\n   Issue: ${f.summary}\n   Patch: ${f.patch}`)
          .join('\n\n');
      }
    }
  }

  renderContrast() {
    const c = this.latestContrast;
    if (!c || !c.ok) return;
    const sum = this.el('contrast-summary');
    if (sum) {
      sum.textContent = `${c.fgHex} on ${c.bgHex} measures ${c.originalRatio}:1. Accessible target (${c.targetRatio}:1) suggestion: ${c.suggestedHex} (${c.achievedRatio}:1).`;
    }
    const sw = this.el('contrast-swatch');
    if (sw) {
      sw.textContent = `${c.suggestedHex} on ${c.bgHex} (${c.achievedRatio}:1)`;
      sw.style.color = c.suggestedHex;
      sw.style.backgroundColor = c.bgHex;
    }
    const pre = this.el('contrast-css-pre');
    if (pre) pre.textContent = c.cssPatch;
  }

  renderBenchmark() {
    if (this.el('workbench-version')) this.el('workbench-version').textContent = String(this.stateVersion);
    const b = this.benchmarkView;
    if (!b || !b.ok) return;
    if (this.el('benchmark-sites')) this.el('benchmark-sites').textContent = String(b.sitesCount);
    if (this.el('benchmark-median')) this.el('benchmark-median').textContent = `${b.medianScore} / 100`;
    if (this.el('benchmark-target-fail')) this.el('benchmark-target-fail').textContent = `${b.targetSize24FailPct}%`;
    if (this.el('benchmark-summary')) this.el('benchmark-summary').textContent = b.summaryNote;
  }

  renderSealedSummary() {
    if (this.el('sealed-count')) this.el('sealed-count').textContent = String(this.sealedDossiers.length);
    const box = this.el('sealed-receipt-box');
    if (!box) return;
    const latest = this.sealedDossiers[this.sealedDossiers.length - 1];
    if (!latest) {
      box.hidden = true;
      box.textContent = '';
      return;
    }
    box.hidden = false;
    box.textContent = `Sealed ${latest.receiptId} for ${latest.organizationName} (${latest.targetStandard}) — Score ${latest.score}/100 (${latest.violationsCount} defects) · SHA-256 ${latest.sha256}`;
  }
}

export class App {
  static page = new ComplianceDeskPage();
}

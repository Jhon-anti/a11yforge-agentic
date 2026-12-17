// Pure zero-DOM compliance engine shared across the page, action bridge, and Node tests.

export const PRESET_DEFINITIONS = Object.freeze({
  ecommerce_cookie: {
    id: 'ecommerce_cookie',
    label: 'E-Commerce Cookie Banner & Hero',
    domainContext: 'Retail Storefront (WCAG 2.2 AA & EAA)',
    html: [
      '<!doctype html>',
      '<html>',
      '<head><meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0"></head>',
      '<body>',
      '  <div class="hero-banner">',
      '    <img src="/hero-autumn.jpg">',
      '    <h3>Autumn Collection</h3>',
      '    <a href="/sale" style="color:#8a94a6;background:#ffffff;height:18px;display:inline-block" aria-label="Discover deals">Shop Now</a>',
      '  </div>',
      '  <form action="/newsletter"><input type="email" placeholder="Email"><button style="height:20px;width:44px">OK</button></form>',
      '</body>',
      '</html>'
    ].join('\n')
  },
  student_lms: {
    id: 'student_lms',
    label: 'Student LMS Course Portal',
    domainContext: 'Higher Education LMS (ADA Title II / WCAG 2.2 AA)',
    html: [
      '<!doctype html>',
      '<html lang="en">',
      '<body>',
      '  <nav><a href="/courses" aria-label="Course catalog">All Courses</a></nav>',
      '  <div class="lesson-header">',
      '    <h1>Module 4: Linear Algebra</h1>',
      '    <h4>Quiz Submission</h4>',
      '    <input type="text" id="student-code" placeholder="Student ID">',
      '    <button type="button" style="color:#6c8ef5;background:#ffffff;height:22px">Submit Quiz</button>',
      '  </div>',
      '</body>',
      '</html>'
    ].join('\n')
  },
  saas_checkout: {
    id: 'saas_checkout',
    label: 'SaaS Subscription Checkout Form',
    domainContext: 'B2B SaaS Billing (EN 301 549 v3.2.1 & VPAT 2.5)',
    html: [
      '<!doctype html>',
      '<html lang="en">',
      '<body>',
      '  <main>',
      '    <h1>Upgrade Plan</h1>',
      '    <form>',
      '      <label for="billing-email">Work Email</label>',
      '      <input id="billing-email" type="email">',
      '      <select name="currency"><option value="USD">USD</option></select>',
      '      <span style="color:#777777;background:#f8fafc">Renews annually</span>',
      '      <button type="submit" style="height:20px;color:#ffffff;background:#1d4ed8">Pay Now</button>',
      '    </form>',
      '  </main>',
      '</body>',
      '</html>'
    ].join('\n')
  },
  overlay_trap: {
    id: 'overlay_trap',
    label: 'Widget Overlay Storefront DOM',
    domainContext: 'Third-Party JS Overlay Remediation (AODA / EAA)',
    html: [
      '<!doctype html>',
      '<html lang="en">',
      '<body>',
      '  <div id="accessibe-widget"></div>',
      '  <img src="/brand-mark.svg">',
      '  <a href="/cart" style="height:19px;width:19px;display:inline-flex" aria-label="Bag">Cart</a>',
      '  <p style="color:#9ca3af;background:#ffffff">Accessibility Statement</p>',
      '</body>',
      '</html>'
    ].join('\n')
  }
});

export const SUPPORTED_STANDARDS = Object.freeze([
  'EN_301_549_EAA',
  'WCAG_22_AA',
  'ONTARIO_AODA',
  'SECTION_508_VPAT25'
]);

export const BENCHMARK_COHORTS = Object.freeze({
  all: {
    cohort: 'all',
    label: 'All Production Sites (2026 Dataset)',
    sitesCount: 103,
    medianScore: 54,
    averageScore: 53.11,
    criticalOrHighEaaPct: 81.6,
    targetSize24FailPct: 90.3,
    contrastFailPct: 57.3,
    unlabeledLinksFailPct: 48.5,
    focusObscuredPct: 39.8,
    summaryNote: '103/103 unique sites failed at least one mechanical check (0 scored 90+); 1,117 undersized <24px interactive targets measured uncapped.'
  },
  agencies: {
    cohort: 'agencies',
    label: 'Web & Digital Agencies (US / UK / EU)',
    sitesCount: 66,
    medianScore: 56,
    averageScore: 56.09,
    criticalOrHighEaaPct: 77.3,
    targetSize24FailPct: 89.4,
    contrastFailPct: 53.0,
    unlabeledLinksFailPct: 45.5,
    focusObscuredPct: 37.9,
    summaryNote: '66 agency portfolios averaged 56.09/100; sticky headers obscuring Tab focus and icon links without aria-labels drove repeat defects.'
  },
  ecommerce: {
    cohort: 'ecommerce',
    label: 'Direct-to-Consumer E-Commerce Storefronts',
    sitesCount: 23,
    medianScore: 48,
    averageScore: 47.7,
    criticalOrHighEaaPct: 91.3,
    targetSize24FailPct: 95.7,
    contrastFailPct: 65.2,
    unlabeledLinksFailPct: 60.9,
    focusObscuredPct: 47.8,
    summaryNote: '23 storefronts averaged 47.70/100; sub-24px slider dots, unlabeled product cards, and cookie banner focus traps dominated failures.'
  },
  saas: {
    cohort: 'saas',
    label: 'B2B SaaS & Enterprise Regulated Web Apps',
    sitesCount: 14,
    medianScore: 49,
    averageScore: 47.93,
    criticalOrHighEaaPct: 85.7,
    targetSize24FailPct: 85.7,
    contrastFailPct: 64.3,
    unlabeledLinksFailPct: 42.9,
    focusObscuredPct: 35.7,
    summaryNote: '14 B2B SaaS sites audited ahead of European Accessibility Act and Ontario Dec 31 AODA filings averaged 47.93/100.'
  },
  overlays: {
    cohort: 'overlays',
    label: 'Sites Running JS Accessibility Overlays (accessiBe / UserWay / AudioEye)',
    sitesCount: 14,
    medianScore: 52,
    averageScore: 47.14,
    criticalOrHighEaaPct: 100.0,
    targetSize24FailPct: 92.9,
    contrastFailPct: 57.1,
    unlabeledLinksFailPct: 57.1,
    focusObscuredPct: 50.0,
    summaryNote: '100% of 14 overlay sites still failed mechanical WCAG 2.2 / EN 301 549 checks (-6.9 points lower mean than non-overlay peers at 54.04).'
  }
});

export function normalizeHex(raw) {
  if (typeof raw !== 'string') return null;
  let hex = raw.trim().toLowerCase();
  if (!hex.startsWith('#')) return null;
  hex = hex.slice(1);
  if (/^[0-9a-f]{3}$/.test(hex)) {
    hex = hex.split('').map((c) => c + c).join('');
  }
  if (!/^[0-9a-f]{6}$/.test(hex)) return null;
  return '#' + hex;
}

function hexToRgb(hex) {
  const n = normalizeHex(hex);
  if (!n) return null;
  return {
    r: parseInt(n.slice(1, 3), 16),
    g: parseInt(n.slice(3, 5), 16),
    b: parseInt(n.slice(5, 7), 16)
  };
}

function rgbToHex({ r, g, b }) {
  const toHex = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return '#' + toHex(r) + toHex(g) + toHex(b);
}

function srgbToLinear(c) {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function relativeLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  return 0.2126 * srgbToLinear(rgb.r) + 0.7152 * srgbToLinear(rgb.g) + 0.0722 * srgbToLinear(rgb.b);
}

export function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  if (l1 === null || l2 === null) return null;
  const hi = Math.max(l1, l2);
  const lo = Math.min(l1, l2);
  return Number(((hi + 0.05) / (lo + 0.05)).toFixed(2));
}

function rgbToHsl({ r, g, b }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s, l };
}

function hslToRgb({ h, s, l }) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let rn = 0, gn = 0, bn = 0;
  if (h < 60) [rn, gn, bn] = [c, x, 0];
  else if (h < 120) [rn, gn, bn] = [x, c, 0];
  else if (h < 180) [rn, gn, bn] = [0, c, x];
  else if (h < 240) [rn, gn, bn] = [0, x, c];
  else if (h < 300) [rn, gn, bn] = [x, 0, c];
  else [rn, gn, bn] = [c, 0, x];
  return {
    r: (rn + m) * 255,
    g: (gn + m) * 255,
    b: (bn + m) * 255
  };
}

export function solveContrastPair(foregroundHex, backgroundHex, targetRatio = 4.5) {
  const fg = normalizeHex(foregroundHex);
  const bg = normalizeHex(backgroundHex);
  if (!fg) {
    return { ok: false, reason: 'Foreground color must be a valid 3- or 6-digit hex color like #777777.', field: 'foregroundHex' };
  }
  if (!bg) {
    return { ok: false, reason: 'Background color must be a valid 3- or 6-digit hex color like #ffffff.', field: 'backgroundHex' };
  }
  const target = Number(targetRatio);
  if (!Number.isFinite(target) || target < 3.0 || target > 21.0) {
    return { ok: false, reason: 'Target contrast ratio must be between 3.0 and 21.0 (4.5 for WCAG AA normal text, 7.0 for AAA).', field: 'targetRatio' };
  }

  const originalRatio = contrastRatio(fg, bg);
  const passesTarget = originalRatio >= target;
  if (passesTarget) {
    return {
      ok: true,
      fgHex: fg,
      bgHex: bg,
      originalRatio,
      targetRatio: target,
      passesAA: originalRatio >= 4.5,
      passesAAA: originalRatio >= 7.0,
      suggestedHex: fg,
      achievedRatio: originalRatio,
      cssPatch: `/* Already compliant (${originalRatio}:1 >= ${target}:1) */\ncolor: ${fg}; background-color: ${bg};`
    };
  }

  const hsl = rgbToHsl(hexToRgb(fg));
  const bgLum = relativeLuminance(bg);
  const tryDirection = (darker) => {
    let best = null;
    for (let step = 0; step <= 200; step++) {
      const candidateL = darker
        ? Math.max(0, hsl.l * (1 - step / 200))
        : Math.min(1, hsl.l + (1 - hsl.l) * (step / 200));
      const candidateHex = rgbToHex(hslToRgb({ h: hsl.h, s: hsl.s, l: candidateL }));
      const ratio = contrastRatio(candidateHex, bg);
      if (ratio >= target) {
        best = { suggestedHex: candidateHex, achievedRatio: ratio, steps: step };
        break;
      }
    }
    return best;
  };

  const darkFirst = bgLum > 0.18;
  const primaryCandidate = tryDirection(darkFirst) || tryDirection(!darkFirst);
  const fallbackHex = darkFirst ? '#000000' : '#ffffff';
  const chosen = primaryCandidate || { suggestedHex: fallbackHex, achievedRatio: contrastRatio(fallbackHex, bg) };

  return {
    ok: true,
    fgHex: fg,
    bgHex: bg,
    originalRatio,
    targetRatio: target,
    passesAA: originalRatio >= 4.5,
    passesAAA: originalRatio >= 7.0,
    suggestedHex: chosen.suggestedHex,
    achievedRatio: chosen.achievedRatio,
    cssPatch: `/* Before: ${fg} (${originalRatio}:1 FAIL) */\ncolor: ${chosen.suggestedHex}; /* ${chosen.achievedRatio}:1 on ${bg} */`
  };
}

function extractAttr(attrs, name) {
  const re = new RegExp(`(?:^|\\s)${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = re.exec(attrs);
  if (!m) return null;
  return (m[1] ?? m[2] ?? m[3] ?? '').trim();
}

function stripTags(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function auditHtmlSnippet(rawHtml) {
  if (typeof rawHtml !== 'string' || !rawHtml.trim()) {
    return { ok: false, reason: 'Please provide non-empty HTML markup to audit.', field: 'html' };
  }
  const html = rawHtml.trim();
  if (html.length > 25000) {
    return { ok: false, reason: 'HTML snippet exceeds the 25,000-character browser workbench limit.', field: 'html' };
  }

  const findings = [];

  // 1. <html lang="..."> & <main> when full document structure is supplied
  if (/<html\b/i.test(html)) {
    const htmlMatch = /<html([^>]*)>/i.exec(html);
    if (!htmlMatch || !extractAttr(htmlMatch[1], 'lang')) {
      findings.push({
        ruleId: 'html-has-lang',
        severity: 'serious',
        wcag: '3.1.1 Language of Page',
        en301549: '9.3.1.1',
        summary: 'Root <html> element is missing a valid lang attribute.',
        patch: 'Replace <html> with <html lang="en">.'
      });
    }
    if (!/<main\b|role\s*=\s*["']main["']/i.test(html)) {
      findings.push({
        ruleId: 'landmark-main-missing',
        severity: 'moderate',
        wcag: '1.3.1 Info and Relationships',
        en301549: '9.1.3.1',
        summary: 'Page lacks a <main> landmark region for keyboard and screen-reader skip navigation.',
        patch: 'Wrap primary content inside <main id="main-content">...</main>.'
      });
    }
  }

  // 2. Viewport zoom lock
  for (const m of html.matchAll(/<meta\b([^>]*)>/gi)) {
    const attrs = m[1];
    const name = extractAttr(attrs, 'name');
    const content = extractAttr(attrs, 'content') || '';
    if (name && name.toLowerCase() === 'viewport' && /(maximum-scale\s*=\s*1(\.0+)?|user-scalable\s*=\s*(no|0))/i.test(content)) {
      findings.push({
        ruleId: 'meta-viewport-zoom',
        severity: 'critical',
        wcag: '1.4.4 Resize Text',
        en301549: '9.1.4.4',
        summary: `Viewport restricts pinch-zoom ("${content}").`,
        patch: '<meta name="viewport" content="width=device-width, initial-scale=1.0">'
      });
    }
  }

  // 3. Images missing alt
  let missingAltCount = 0;
  for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (extractAttr(m[1], 'alt') === null && extractAttr(m[1], 'aria-hidden') !== 'true') {
      missingAltCount += 1;
    }
  }
  if (missingAltCount > 0) {
    findings.push({
      ruleId: 'image-alt',
      severity: 'critical',
      wcag: '1.1.1 Non-text Content',
      en301549: '9.1.1.1',
      summary: `${missingAltCount} <img> element(s) lack an alt attribute.`,
      patch: 'Add descriptive alt="Product showcase photo" or alt="" for purely decorative images.'
    });
  }

  // 4. Unlabeled form controls
  const labelForIds = new Set();
  for (const m of html.matchAll(/<label\b([^>]*)>/gi)) {
    const f = extractAttr(m[1], 'for');
    if (f) labelForIds.add(f);
  }
  let unlabeledControls = 0;
  for (const m of html.matchAll(/<(input|select|textarea)\b([^>]*)>/gi)) {
    const tag = m[1].toLowerCase();
    const attrs = m[2];
    const type = (extractAttr(attrs, 'type') || 'text').toLowerCase();
    if (tag === 'input' && ['hidden', 'submit', 'button', 'reset'].includes(type)) continue;
    const id = extractAttr(attrs, 'id');
    const hasAria = extractAttr(attrs, 'aria-label') || extractAttr(attrs, 'aria-labelledby');
    if (!hasAria && !(id && labelForIds.has(id))) {
      unlabeledControls += 1;
    }
  }
  if (unlabeledControls > 0) {
    findings.push({
      ruleId: 'form-label',
      severity: 'critical',
      wcag: '1.3.1 & 3.3.2 Labels or Instructions',
      en301549: '9.1.3.1 / 9.3.3.2',
      summary: `${unlabeledControls} form control(s) lack an associated <label for="..."> or aria-label.`,
      patch: '<label for="field-id">Email address</label><input id="field-id" type="email">'
    });
  }

  // 5. Skipped heading levels
  const levels = [];
  for (const m of html.matchAll(/<h([1-6])\b[^>]*>/gi)) {
    levels.push(Number(m[1]));
  }
  if (levels.length > 0 && levels[0] > 2) {
    findings.push({
      ruleId: 'heading-order-start',
      severity: 'moderate',
      wcag: '1.3.1 Info and Relationships',
      en301549: '9.1.3.1',
      summary: `First heading starts at <h${levels[0]}> instead of <h1>.`,
      patch: `Change leading <h${levels[0]}> to <h1> and nest subheadings sequentially.`
    });
  } else {
    for (let i = 1; i < levels.length; i++) {
      if (levels[i] - levels[i - 1] > 1) {
        findings.push({
          ruleId: 'heading-order-skip',
          severity: 'moderate',
          wcag: '1.3.1 Info and Relationships',
          en301549: '9.1.3.1',
          summary: `Heading hierarchy jumps from <h${levels[i - 1]}> to <h${levels[i]}>.`,
          patch: `Change <h${levels[i]}> to <h${levels[i - 1] + 1}> to avoid skipped heading levels.`
        });
        break;
      }
    }
  }

  // 6. Inline color contrast, sub-24px targets, and label-content-name-mismatch
  let contrastFailures = 0;
  let smallTargets = 0;
  let labelMismatch = 0;
  let firstContrastPatch = '';

  for (const m of html.matchAll(/<(a|button|p|span|div|h[1-6])\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    const tag = m[1].toLowerCase();
    const attrs = m[2];
    const inner = stripTags(m[3]);
    const style = extractAttr(attrs, 'style') || '';

    const fgMatch = /(?:^|;)\s*color\s*:\s*(#[0-9a-f]{3,6})\b/i.exec(style);
    const bgMatch = /(?:^|;)\s*background(?:-color)?\s*:\s*(#[0-9a-f]{3,6})\b/i.exec(style);
    if (fgMatch && bgMatch) {
      const solved = solveContrastPair(fgMatch[1], bgMatch[1], 4.5);
      if (solved.ok && !solved.passesAA) {
        contrastFailures += 1;
        if (!firstContrastPatch) {
          firstContrastPatch = `${solved.cssPatch} (replaces ${solved.fgHex} at ${solved.originalRatio}:1 on <${tag}>)`;
        }
      }
    }

    if (tag === 'a' || tag === 'button') {
      const hMatch = /(?:^|;)\s*(?:min-)?height\s*:\s*(\d+(?:\.\d+)?)px/i.exec(style);
      const wMatch = /(?:^|;)\s*(?:min-)?width\s*:\s*(\d+(?:\.\d+)?)px/i.exec(style);
      if ((hMatch && Number(hMatch[1]) < 24) || (wMatch && Number(wMatch[1]) < 24)) {
        smallTargets += 1;
      }
      const aria = extractAttr(attrs, 'aria-label');
      if (aria && inner && !aria.toLowerCase().includes(inner.toLowerCase())) {
        labelMismatch += 1;
      }
    }
  }

  if (contrastFailures > 0) {
    findings.push({
      ruleId: 'color-contrast',
      severity: 'serious',
      wcag: '1.4.3 Contrast (Minimum)',
      en301549: '9.1.4.3',
      summary: `${contrastFailures} inline color/background pair(s) fall below WCAG 4.5:1 AA contrast.`,
      patch: firstContrastPatch
    });
  }
  if (smallTargets > 0) {
    findings.push({
      ruleId: 'target-size-minimum',
      severity: 'serious',
      wcag: '2.5.8 Target Size (Minimum)',
      en301549: '9.2.5.8',
      summary: `${smallTargets} interactive target(s) measure under 24x24 CSS px.`,
      patch: 'a, button { min-width: 24px; min-height: 24px; padding: 6px 10px; }'
    });
  }
  if (labelMismatch > 0) {
    findings.push({
      ruleId: 'label-content-name-mismatch',
      severity: 'serious',
      wcag: '2.5.3 Label in Name',
      en301549: '9.2.5.3',
      summary: `${labelMismatch} control(s) have an aria-label that omits the visible label text (breaks voice control).`,
      patch: 'Ensure aria-label starts with the exact visible button/link text, e.g. aria-label="Shop Now — Autumn Collection".'
    });
  }

  const penaltyBySeverity = { critical: 16, serious: 12, moderate: 8, minor: 4 };
  const totalPenalty = findings.reduce((acc, f) => acc + (penaltyBySeverity[f.severity] || 8), 0);
  const score = Math.max(0, 100 - totalPenalty);
  const eaaRisk = findings.length === 0 ? 'LOW' : score < 60 ? 'CRITICAL' : score < 80 ? 'HIGH' : 'MODERATE';

  return {
    ok: true,
    score,
    eaaRisk,
    violationsCount: findings.length,
    markupLength: html.length,
    findings
  };
}

export function filterBenchmark2026(cohort = 'all') {
  const key = String(cohort || 'all').trim().toLowerCase();
  const data = BENCHMARK_COHORTS[key];
  if (!data) {
    return {
      ok: false,
      reason: `Unknown benchmark cohort "${cohort}". Choose one of: ${Object.keys(BENCHMARK_COHORTS).join(', ')}.`,
      field: 'cohort'
    };
  }
  return { ok: true, ...data };
}

export async function computeSha256Hex(payloadStr) {
  const bytes = new TextEncoder().encode(String(payloadStr));
  const subtle = globalThis.crypto && globalThis.crypto.subtle;
  if (subtle) {
    const digest = await subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  throw new Error('Web Crypto subtle SHA-256 is unavailable in this environment.');
}

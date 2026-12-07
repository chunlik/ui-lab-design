'use strict';
// Proactive target-site UI probe: non-destructive DOM/CSS heuristics over
// one static viewport snapshot, mapped to UI-Lab candidate patterns.
// Pure Node.js CommonJS, zero dependencies. Browser work reuses
// launchBrowser/evaluateTextClips from ./browser-probe.cjs; the page-side
// collector (collectPageMetrics) is self-contained so Playwright can
// serialize it, and analyzeMetrics is a pure analyzer for offline tests.
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');
const { launchBrowser, evaluateTextClips } = require('./browser-probe.cjs');
const { loadKnowledge } = require('./knowledge.cjs');

const DEFAULT_VIEWPORT = { width: 1280, height: 800 };
const DEFAULT_LIMIT = 10;
const DEFAULT_TIMEOUT_MS = 15000;
const LIMITATIONS = [
  'Automated probe checks observable DOM/CSS heuristics in one static viewport snapshot; it does not replace visual screenshot review, manual interaction testing, or native platform verification.',
];

/* ---------- CLI args ---------- */

function parseViewport(raw) {
  const m = /^(\d{1,5})x(\d{1,5})$/.exec(String(raw == null ? '' : raw));
  if (!m) throw new Error('Invalid viewport: ' + raw + ' (expected WxH)');
  const width = Number(m[1]);
  const height = Number(m[2]);
  if (!(width >= 100 && 10000 >= width && height >= 100 && 10000 >= height)) {
    throw new Error('Invalid viewport: ' + raw + ' (each side must be 100..10000)');
  }
  return { width, height };
}

function normalizeViewport(value) {
  if (value === undefined || value === null) return { ...DEFAULT_VIEWPORT };
  if (typeof value === 'string') return parseViewport(value);
  const { width, height } = value;
  if (!Number.isInteger(width) || !Number.isInteger(height)
    || !(width >= 100 && 10000 >= width && height >= 100 && 10000 >= height)) {
    throw new Error('Invalid viewport: ' + JSON.stringify(value));
  }
  return { width, height };
}

function parsePositiveInt(raw, flag) {
  if (!/^\d+$/.test(String(raw == null ? '' : raw))) {
    throw new Error('Invalid value for ' + flag + ': ' + raw);
  }
  return Number(raw);
}

function parseArgs(args) {
  if (!Array.isArray(args)) throw new Error('parseArgs expects an array of CLI arguments');
  const usage = 'Usage: node tools/site-probe.cjs TARGET [--viewport WxH] [--limit 1..25] [--timeout-ms MS] [--no-checklist]';
  let target = null;
  let viewport = { ...DEFAULT_VIEWPORT };
  let limit = DEFAULT_LIMIT;
  let timeoutMs = DEFAULT_TIMEOUT_MS;
  let includeChecklist = true;
  const seen = new Set();
  const takeValue = (flag, i) => {
    const v = args[i + 1];
    if (typeof v !== 'string' || !v.trim() || v.startsWith('--')) throw new Error('Missing value for ' + flag);
    return v;
  };
  for (let i = 0; args.length > i; i++) {
    const arg = args[i];
    if (typeof arg !== 'string') throw new Error('CLI arguments must be strings');
    if (arg.startsWith('--')) {
      if (seen.has(arg)) throw new Error('Duplicate option: ' + arg);
      seen.add(arg);
      if (arg === '--viewport') { viewport = parseViewport(takeValue(arg, i)); i++; }
      else if (arg === '--limit') {
        const v = parsePositiveInt(takeValue(arg, i), arg);
        if (!(v >= 1 && 25 >= v)) throw new Error('Limit must be 1..25');
        limit = v; i++;
      } else if (arg === '--timeout-ms') {
        const v = parsePositiveInt(takeValue(arg, i), arg);
        if (!(v >= 1 && 600000 >= v)) throw new Error('Timeout must be 1..600000 ms');
        timeoutMs = v; i++;
      } else if (arg === '--no-checklist') { includeChecklist = false; }
      else throw new Error('Unknown option: ' + arg);
    } else if (target === null) {
      if (!arg.trim()) throw new Error(usage);
      target = arg;
    } else {
      throw new Error('Unexpected extra argument: ' + arg);
    }
  }
  if (target === null) throw new Error('Missing target. ' + usage);
  return { target, viewport, limit, timeoutMs, includeChecklist };
}
/* ---------- target resolution ---------- */

function assertLocalHtmlFile(p, label) {
  let stat;
  try { stat = fs.statSync(p); } catch { throw new Error('Local HTML file not found: ' + label); }
  if (!stat.isFile()) throw new Error('Local target is not a file: ' + label);
  if (!/\.html?$/i.test(p)) throw new Error('Local target must be an .html file: ' + label);
}

function resolveTargetUrl(target) {
  if (typeof target !== 'string' || !target.trim()) throw new Error('Target must be a non-empty string');
  const t = target.trim();
  if (/^(https?|file):\/\//i.test(t)) {
    let u;
    try { u = new URL(t); } catch { throw new Error('Invalid target URL: ' + t); }
    if (u.protocol === 'file:') {
      let p;
      // On Windows fileURLToPath throws for drive-less paths (e.g. file:///etc/passwd)
      // before any .html check; map that case to the .html error so all platforms agree.
      // (A plain pre-check would break directories, which must report 'not a file'.)
      try { p = fileURLToPath(u); } catch {
        if (!/\.html?$/i.test(u.pathname)) throw new Error('Local target must be an .html file: ' + t);
        throw new Error('Invalid file URL: ' + t);
      }
      assertLocalHtmlFile(p, t);
      return u.href;
    }
    if ((u.protocol === 'http:' || u.protocol === 'https:') && (u.username || u.password)) {
      throw new Error('Target URL must not contain embedded credentials');
    }
    return u.href;
  }
  if (!/^[a-zA-Z]:[\\/]/.test(t) && /^[a-z][a-z0-9+.-]*:/i.test(t)) throw new Error('Unsupported target scheme: ' + t);
  const p = path.resolve(t);
  assertLocalHtmlFile(p, t);
  return pathToFileURL(p).href;
}

/* ---------- page-side collector (self-contained for Playwright) ---------- */

function collectPageMetrics() {
  const vw = innerWidth;
  const vh = innerHeight;
  const CAP = 50;
  const classText = (e) => (typeof e.className === 'string' ? e.className : (e.className && typeof e.className.baseVal === 'string' ? e.className.baseVal : ''));
  const name = (e) => e.tagName.toLowerCase()
    + (e.id ? '#' + e.id : '')
    + (classText(e) ? '.' + classText(e).trim().replace(/\s+/g, '.') : '');
  const txt = (e) => (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);
  const inView = (r) => r.width > 0 && r.height > 0 && r.right > 0 && r.bottom > 0 && vw > r.left && vh > r.top;
  const visible = (e) => {
    const r = e.getBoundingClientRect();
    if (!inView(r)) return false;
    const s = getComputedStyle(e);
    return s.display !== 'none' && s.visibility !== 'hidden';
  };
  const hasClass = (re) => [...document.querySelectorAll('[class]')]
    .some((e) => re.test(classText(e)) && visible(e));
  const has = (sel) => [...document.querySelectorAll(sel)].some((e) => visible(e));
  const all = [...document.querySelectorAll('*')];

  const observedComponents = [];
  const push = (id, ok) => { if (ok) observedComponents.push(id); };
  push('button', has('button,[role="button"],input[type="button"],input[type="submit"],input[type="reset"]'));
  push('form', has('form'));
  push('input', has('input:not([type="hidden"]):not([type="button"]):not([type="submit"]):not([type="reset"]),textarea,select'));
  push('modal', has('[role="dialog"],[aria-modal="true"]') || hasClass(/(^|[-_\s])(modal|dialog)([-_\s]|$)/i));
  push('navigation', has('nav,[role="navigation"]'));
  push('tabs', has('[role="tablist"],[role="tab"]'));
  push('menu', has('[role="menu"],[role="menubar"],menu') || hasClass(/(^|[-_\s])menu([-_\s]|$)/i));
  push('search', has('input[type="search"],[role="search"]') || hasClass(/(^|[-_\s])search([-_\s]|$)/i));
  push('list', [...document.querySelectorAll('ul,ol,[role="list"]')]
    .some((e) => visible(e) && e.querySelectorAll('li,[role="listitem"]').length > 0));
  push('tooltip', has('[data-tooltip],[data-tip]') || hasClass(/(^|[-_\s])tooltip([-_\s]|$)/i));
  push('accordion', has('details') || hasClass(/(^|[-_\s])accordion([-_\s]|$)/i));
  push('progress-indicator', has('progress,[role="progressbar"]'));
  push('table', has('table'));
  push('chart', has('canvas') || hasClass(/(^|[-_\s])(chart|graph)([-_\s]|$)/i));
  push('icon', has('svg'));
  push('card', hasClass(/(^|[-_\s])cards?([-_\s]|$)/i));
  // Probe 1: small interactive hit targets (either side under 44px).
  const smallHitTargets = [];
  for (const e of document.querySelectorAll('button,a[href],input,select,textarea,[role="button"],[role="tab"],[role="menuitem"]')) {
    if (smallHitTargets.length >= CAP) break;
    const r = e.getBoundingClientRect();
    if (!inView(r)) continue;
    if (r.width >= 44 && r.height >= 44) continue;
    const s = getComputedStyle(e);
    if (s.display === 'none' || s.visibility === 'hidden' || !(Number(s.opacity) > 0)) continue;
    smallHitTargets.push({
      element: name(e),
      text: txt(e) || String(e.value || '').slice(0, 60) || String(e.getAttribute('aria-label') || '').slice(0, 60),
      width: Math.round(r.width),
      height: Math.round(r.height),
    });
  }

  // Probe 3: placeholder-only inputs without a visible persistent label.
  const LABEL_TYPES = new Set(['', 'text', 'search', 'email', 'password', 'tel', 'url', 'number']);
  const hasVisibleLabelText = (e) => {
    const textVisible = (el) => !!el && !!txt(el)
      && el.getBoundingClientRect().width > 0 && el.getBoundingClientRect().height > 0
      && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden';
    if (e.labels && [...e.labels].some(textVisible)) return true;
    if (e.closest && e.closest('label') && textVisible(e.closest('label'))) return true;
    const ids = e.getAttribute('aria-labelledby');
    if (ids) {
      for (const id of ids.split(/\s+/).filter(Boolean)) {
        if (textVisible(document.getElementById(id))) return true;
      }
    }
    return false;
  };
  const missingLabels = [];
  for (const e of document.querySelectorAll('input,textarea')) {
    if (missingLabels.length >= CAP) break;
    const type = e.tagName === 'TEXTAREA' ? 'textarea' : (e.getAttribute('type') || 'text').toLowerCase();
    if (e.tagName === 'INPUT' && !LABEL_TYPES.has(type)) continue;
    const placeholder = (e.getAttribute('placeholder') || '').trim();
    if (!placeholder) continue;
    if (!visible(e)) continue;
    if (hasVisibleLabelText(e)) continue;
    missingLabels.push({ element: name(e), placeholder, text: txt(e), type });
  }
  // Probe 4: content hidden at opacity 0 on initial paint.
  const hiddenContent = [];
  for (const e of all) {
    if (hiddenContent.length >= CAP) break;
    if (!/^(H[1-6]|P|SECTION|ARTICLE)$/.test(e.tagName)) continue;
    if (!txt(e)) continue;
    const r = e.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0)) continue;
    if (Number(getComputedStyle(e).opacity) > 0.01) continue;
    let ancestorHidden = false;
    for (let p = e.parentElement; p; p = p.parentElement) {
      if (Number(getComputedStyle(p).opacity) <= 0.01) { ancestorHidden = true; break; }
    }
    if (ancestorHidden) continue;
    hiddenContent.push({ element: name(e), text: txt(e) });
  }

  // Probe 5: transitions/animations slower than 400ms, or long infinite loops.
  const parseDurations = (value) => String(value || '').split(',').map((part) => {
    const p = part.trim();
    const n = parseFloat(p);
    if (!(n > 0)) return 0;
    return p.endsWith('ms') ? n : n * 1000;
  });
  const sluggishMotion = [];
  let scanned = 0;
  for (const e of all) {
    if (sluggishMotion.length >= CAP || scanned >= 3000) break;
    if (!visible(e)) continue;
    scanned++;
    const s = getComputedStyle(e);
    const tMax = Math.max(0, ...parseDurations(s.transitionDuration));
    const aMax = Math.max(0, ...parseDurations(s.animationDuration));
    const infinite = String(s.animationIterationCount || '').split(',').map((x) => x.trim()).includes('infinite');
    if (tMax > 400 || aMax > 400 || (infinite && aMax >= 1000)) {
      const rec = { element: name(e), text: txt(e) };
      if (tMax > 400) rec.transitionMs = Math.round(tMax);
      if (aMax > 0 || infinite) rec.animationMs = Math.round(aMax);
      if (infinite) rec.infinite = true;
      sluggishMotion.push(rec);
    }
  }

  // Probe 6: dense repetition of similar card-like siblings in one container.
  const cardLike = (e) => {
    const s = getComputedStyle(e);
    const sides = ['Top', 'Right', 'Bottom', 'Left'];
    const bordered = sides.some((side) => parseFloat(s['border' + side + 'Width']) > 0 && s['border' + side + 'Style'] !== 'none');
    return bordered || s.boxShadow !== 'none' || /(^|[-_\s])cards?([\s_-]|$)/i.test(classText(e));
  };
  const excessiveCards = [];
  for (const parent of all) {
    if (excessiveCards.length >= CAP) break;
    const groups = new Map();
    for (const child of parent.children) {
      if (!visible(child) || !cardLike(child)) continue;
      const sig = child.tagName.toLowerCase() + '.' + classText(child).trim().replace(/\s+/g, '.');
      groups.set(sig, (groups.get(sig) || 0) + 1);
    }
    for (const [signature, count] of groups) {
      if (count >= 6) excessiveCards.push({ container: name(parent), count, signature });
    }
  }
  if (excessiveCards.length > 0 && !observedComponents.includes('card')) observedComponents.push('card');

  return {
    viewport: { width: vw, height: vh },
    observedComponents,
    smallHitTargets,
    missingLabels,
    hiddenContent,
    sluggishMotion,
    excessiveCards,
  };
}
/* ---------- pure analyzer (offline-testable, no browser) ---------- */

const asArray = (v) => (Array.isArray(v) ? v : []);
const asObjectArray = (v) => asArray(v).filter((x) => x !== null && typeof x === 'object');
const clipText = (v) => String(v == null ? '' : v).trim().replace(/\s+/g, ' ').slice(0, 60);

const FINDING_DEFS = [
  {
    id: 'small-hit-targets', key: 'smallHitTargets', severity: 'medium',
    patterns: ['bigger-hit-areas', 'fitts-law'],
    summary: (n) => n + ' visible interactive element(s) with a side under 44px',
    sample: (it) => ({ element: it.element, text: clipText(it.text), width: it.width, height: it.height }),
  },
  {
    id: 'text-clipping', key: 'textClips', severity: 'medium',
    patterns: ['headline-line-height', 'horizontal-padding'],
    summary: (n) => n + ' visible text run(s) clipped by an overflow container',
    sample: (it) => ({ element: it.element, ancestor: it.ancestor, text: clipText(it.text) }),
  },
  {
    id: 'missing-persistent-labels', key: 'missingLabels', severity: 'medium',
    patterns: ['persistent-field-labels'],
    summary: (n) => n + ' placeholder-only field(s) without a visible persistent label',
    sample: (it) => ({ element: it.element, placeholder: it.placeholder, type: it.type }),
  },
  {
    id: 'scroll-hidden-content', key: 'hiddenContent', severity: 'medium',
    patterns: ['immediate-scroll-content'],
    summary: (n) => n + ' content element(s) painted at opacity 0 on first load',
    sample: (it) => ({ element: it.element, text: clipText(it.text) }),
  },
  {
    id: 'sluggish-motion', key: 'sluggishMotion', severity: 'low',
    patterns: ['snappy-timing', 'stable-status-indicators', 'interruptible-motion'],
    summary: (n) => n + ' element(s) with transition/animation over 400ms or a long infinite loop',
    sample: (it) => {
      const s = { element: it.element, text: clipText(it.text) };
      if (it.transitionMs != null) s.transitionMs = it.transitionMs;
      if (it.animationMs != null) s.animationMs = it.animationMs;
      if (it.infinite) s.infinite = true;
      return s;
    },
  },
  {
    id: 'excessive-cards', key: 'excessiveCards', severity: 'low',
    patterns: ['purposeful-containers', 'law-of-proximity'],
    summary: (n) => n + ' container(s) repeating 6 or more similar card-like items',
    sample: (it) => ({ container: it.container, count: it.count, signature: it.signature }),
  },
];

function analyzeMetrics(metrics, knowledge, opts) {
  const { limit = 10, includeChecklist = true } = opts || {};
  if (!metrics || typeof metrics !== 'object' || Array.isArray(metrics)) throw new Error('metrics must be an object');
  if (!knowledge || typeof knowledge.listDimensions !== 'function' || typeof knowledge.checklist !== 'function') {
    throw new Error('knowledge must provide listDimensions() and checklist()');
  }
  if (!Number.isInteger(limit) || !(limit >= 1 && 25 >= limit)) throw new Error('Limit must be an integer 1..25');
  const validComponents = new Set((knowledge.listDimensions().components || []).map((c) => c.id));
  const observedComponents = [...new Set(asArray(metrics.observedComponents)
    .filter((id) => typeof id === 'string' && validComponents.has(id)))].sort();
  const verifiedCache = new Map();
  const verified = (id) => {
    if (verifiedCache.has(id)) return verifiedCache.get(id);
    let ok = false;
    if (typeof knowledge.search === 'function') {
      try { ok = knowledge.search(id).candidates.some((c) => c.id === id); } catch { ok = false; }
    }
    verifiedCache.set(id, ok);
    return ok;
  };
  const findings = [];
  for (const def of FINDING_DEFS) {
    const items = asObjectArray(metrics[def.key]);
    if (items.length === 0) continue;
    findings.push({
      id: def.id,
      severity: def.severity,
      summary: def.summary(items.length),
      observedCount: items.length,
      samples: items.slice(0, 5).map(def.sample),
      candidatePatternIds: def.patterns.filter(verified),
    });
  }
  const recommendedChecklist = (includeChecklist && observedComponents.length > 0)
    ? knowledge.checklist({ component: observedComponents, limit })
    : null;
  const vp = (metrics.viewport && Number.isInteger(metrics.viewport.width) && Number.isInteger(metrics.viewport.height))
    ? { width: metrics.viewport.width, height: metrics.viewport.height }
    : { ...DEFAULT_VIEWPORT };
  return {
    schema: 'ui-lab-site-probe-v1',
    scope: 'proactive_probe_only',
    applicability: 'NOT_ASSESSED',
    target: metrics.target != null ? String(metrics.target) : null,
    viewport: vp,
    observedComponents,
    findings,
    recommendedChecklist,
    limitations: [...LIMITATIONS],
  };
}
/* ---------- live browser probe ---------- */

async function probeSite(target, opts = {}) {
  const url = resolveTargetUrl(target);
  const viewport = normalizeViewport(opts.viewport);
  const limit = opts.limit === undefined ? DEFAULT_LIMIT : opts.limit;
  if (!Number.isInteger(limit) || !(limit >= 1 && 25 >= limit)) throw new Error('Limit must be an integer 1..25');
  const timeoutMs = opts.timeoutMs === undefined ? DEFAULT_TIMEOUT_MS : opts.timeoutMs;
  if (!Number.isInteger(timeoutMs) || !(timeoutMs >= 1 && 600000 >= timeoutMs)) throw new Error('Timeout must be an integer 1..600000 ms');
  const includeChecklist = opts.includeChecklist !== false;
  const knowledge = opts.knowledge || loadKnowledge(opts.root ? { root: opts.root } : undefined);
  const browser = opts.root ? await launchBrowser({ root: opts.root }) : await launchBrowser();
  try {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'load', timeout: timeoutMs });
    const metrics = await page.evaluate(collectPageMetrics);
    let clips = [];
    try { clips = await page.evaluate(evaluateTextClips, {}); } catch { clips = []; }
    metrics.textClips = Array.isArray(clips) ? clips : [];
    metrics.target = url;
    return analyzeMetrics(metrics, knowledge, { limit, includeChecklist });
  } finally {
    await browser.close().catch(() => {});
  }
}

if (require.main === module) {
  (async () => {
    const args = parseArgs(process.argv.slice(2));
    const result = await probeSite(args.target, {
      viewport: args.viewport,
      limit: args.limit,
      timeoutMs: args.timeoutMs,
      includeChecklist: args.includeChecklist,
    });
    console.log(JSON.stringify(result, null, 2));
  })().catch((e) => {
    console.error('SITE_PROBE_BLOCKED: ' + e.message);
    process.exitCode = 1;
  });
}

module.exports = { parseArgs, resolveTargetUrl, analyzeMetrics, collectPageMetrics, probeSite };

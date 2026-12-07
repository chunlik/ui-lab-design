'use strict';
// Shared browser probe for the dev-only Playwright runners: Chromium
// resolution/launch, timeline seeking (?t=&pause=1), live phase settling,
// panel geometry, and the single canonical Range-based text-clipping probe.
// Page-side helpers (evaluateGeometry/evaluateTextClips/livePhaseInWindow)
// are self-contained so Playwright can serialize them into the page.
const path = require('node:path');

const DEFAULT_ROOT = path.resolve(__dirname, '..');

/* ---------- Playwright / Chromium resolution ---------- */

function resolvePlaywright(root) {
  const r = root ? path.resolve(String(root)) : DEFAULT_ROOT;
  const candidates = [
    process.env.PW_MODULE,
    'playwright-core',
    'playwright',
    path.join(r, 'node_modules', 'playwright-core'),
    path.join(r, 'node_modules', 'playwright'),
    path.join(r, '.tmp', 'pw', 'node_modules', 'playwright-core'),
    path.join(r, '.tmp', 'pw', 'node_modules', 'playwright'),
  ].filter(Boolean);
  for (const candidate of candidates) {
    try {
      const mod = require(candidate);
      if (mod && mod.chromium) return mod;
    } catch { /* try next candidate */ }
  }
  throw new Error('Set PW_MODULE/NODE_PATH or install playwright-core (dev only), or place it under .tmp/pw/node_modules.');
}

function resolveChromium(root) {
  return resolvePlaywright(root).chromium;
}

function launchOptions(opts = {}) {
  const options = { headless: opts.headless !== undefined ? opts.headless : process.env.HEADLESS !== '0' };
  const executablePath = opts.executablePath || process.env.CHROME_PATH;
  if (executablePath) options.executablePath = executablePath;
  return { ...options, ...(opts.launchOptions || {}) };
}

async function launchBrowser(rootOrOpts, maybeOpts) {
  let root, opts;
  if (typeof rootOrOpts === 'string') { root = rootOrOpts; opts = maybeOpts || {}; }
  else if (rootOrOpts && typeof rootOrOpts === 'object') { opts = rootOrOpts; root = opts.root; }
  else { opts = maybeOpts || {}; }
  const chromium = resolveChromium(root);
  return chromium.launch(launchOptions(opts));
}

/* ---------- timeline seeking ---------- */

// seekAt(page, ms, pause?) seeks the page's current URL.
// seekAt(page, baseUrl, ms, pause?) seeks baseUrl (embed param preserved).
// seekAt(page, { base|url, t|ms, embed, pause }) with ms == null goes live.
async function seekAt(target, baseOrMs, msOrPause, pauseMaybe) {
  let base, ms, pause = true;
  if (baseOrMs && typeof baseOrMs === 'object') {
    base = baseOrMs.base || baseOrMs.url || target.url();
    ms = baseOrMs.ms !== undefined ? baseOrMs.ms : baseOrMs.t;
    pause = baseOrMs.pause !== undefined ? baseOrMs.pause : true;
    if (baseOrMs.embed !== undefined) {
      const u = new URL(base);
      if (baseOrMs.embed) u.searchParams.set('embed', '1'); else u.searchParams.delete('embed');
      base = u.href;
    }
  } else if (typeof baseOrMs === 'string') {
    base = baseOrMs;
    ms = msOrPause;
    pause = pauseMaybe === undefined ? true : pauseMaybe;
  } else {
    base = target.url();
    ms = baseOrMs;
    pause = msOrPause === undefined ? true : msOrPause;
  }
  const url = new URL(base);
  if (ms === null || ms === undefined) {
    url.searchParams.delete('t');
    url.searchParams.delete('pause');
  } else {
    url.searchParams.set('t', String(ms));
    if (pause) url.searchParams.set('pause', '1'); else url.searchParams.delete('pause');
  }
  await target.goto(url.href, { waitUntil: 'load' });
  try { await target.evaluate(() => document.fonts.ready); } catch { /* fonts settle is best-effort */ }
  return target;
}

/* ---------- live animation settling ---------- */

function livePhaseInWindow(arg) {
  const a = document.getAnimations().find((x) => x.playState === 'running');
  if (!a) return false;
  const t = Number(a.currentTime);
  return Number.isFinite(t) && t >= arg.T + arg.lo && t <= arg.T + arg.hi;
}

async function waitForLivePhase(page, phase, timeoutMs = 8000, opts = {}) {
  try {
    await page.waitForFunction(livePhaseInWindow, { T: phase.T, lo: phase.lo, hi: phase.hi }, { timeout: timeoutMs });
    return true;
  } catch (e) {
    if (opts.throwOnTimeout) throw e;
    return false;
  }
}

// settleLive(page, phase, timeoutMs?) waits for a live phase window;
// settleLive(page, { waitMs }) / settleLive(page, ms) waits a fixed time.
async function settleLive(page, phaseOrOpts, timeoutMs) {
  if (typeof phaseOrOpts === 'number') { await page.waitForTimeout(phaseOrOpts); return true; }
  if (phaseOrOpts && typeof phaseOrOpts === 'object' && (phaseOrOpts.T !== undefined)) {
    return waitForLivePhase(page, phaseOrOpts, timeoutMs || 8000);
  }
  const waitMs = (phaseOrOpts && phaseOrOpts.waitMs) || 0;
  if (waitMs) await page.waitForTimeout(waitMs);
  return true;
}

async function maxAnimationTime(page) {
  return page.evaluate(() => Math.max(0, ...document.getAnimations().map((a) => Number(a.currentTime) || 0)));
}

/* ---------- panel geometry (page-side probe) ---------- */

function evaluateGeometry() {
  const box = (e) => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, r: r.right, b: r.bottom }; };
  const name = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().replace(/\s+/g, '.') : '');
  const flags = [];
  const panels = [...document.querySelectorAll('.panel')];
  const stages = [];
  for (const panel of panels) {
    const pr = box(panel);
    const stage = panel.querySelector(':scope > .stage');
    const content = stage && stage.firstElementChild;
    if (stage && content) {
      const sr = box(stage), cr = box(content);
      const dx = cr.x + cr.w / 2 - (sr.x + sr.w / 2), dy = cr.y + cr.h / 2 - (sr.y + sr.h / 2);
      stages.push({ panel: name(panel), stage: sr, content: cr, dx, dy, panelCenterOffsetY: cr.y + cr.h / 2 - (pr.y + pr.h / 2) });
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) flags.push({ type: 'content-center', element: name(content), dx, dy });
      if (cr.x < sr.x - 1 || cr.r > sr.r + 1 || cr.y < sr.y - 1 || cr.b > sr.b + 1) flags.push({ type: 'stage-overflow', element: name(content), stage: sr, content: cr });
    }
    if (content) {
      for (const h of panel.querySelectorAll(':scope > h2,:scope > p')) {
        const a = box(h), b = box(content);
        if (Math.min(a.r, b.r) - Math.max(a.x, b.x) > 1 && Math.min(a.b, b.b) - Math.max(a.y, b.y) > 1) flags.push({ type: 'heading-overlap', element: name(h), content: name(content) });
      }
    }
  }
  return {
    viewport: [innerWidth, innerHeight],
    panels: panels.map(box),
    stages,
    flags,
    scrollW: document.documentElement.scrollWidth,
    innerW: innerWidth,
    animations: document.getAnimations().map((a) => ({ state: a.playState, time: Number(a.currentTime) })),
  };
}

async function measureGeometry(page) {
  return page.evaluate(evaluateGeometry);
}

/* ---------- canonical Range-based text-clipping probe (page-side) ---------- */

// The one text-clipping probe for every runner. Returns one record per
// clipped Range rect (and/or gallery-crop hit): full trimmed text in `text`
// (adapters slice to 100 chars where their historic shape did), `element` /
// `ancestor` as tag#id.class names plus `elementClass` / `ancestorClass`,
// textRect, and the clipping ancestor's client box in `clip`.
function evaluateTextClips(opts = {}) {
  const crop = opts.crop || null;
  const minOpacity = typeof opts.opacityThreshold === 'number' ? opts.opacityThreshold : 0.9;
  const scopeSet = opts.scopeSelector ? new Set(document.querySelectorAll(opts.scopeSelector)) : null;
  const name = (e) => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().replace(/\s+/g, '.') : '');
  const classOf = (e) => (typeof e.className === 'string' ? e.className : (e.className && typeof e.className.baseVal === 'string' ? e.className.baseVal : ''));
  const visible = (e) => {
    for (let p = e; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < minOpacity) return false;
    }
    return true;
  };
  const records = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const value = node.textContent.trim();
    const e = node.parentElement;
    if (!value || !e) continue;
    if (e.closest('script,style,svg,template')) continue;
    if (opts.panelOnly && !e.closest('.panel')) continue;
    if (scopeSet && !scopeSet.has(e)) continue;
    if (!visible(e)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((r) => r.width > 0 && r.height > 0);
    for (const r of rects) {
      let clipped = null;
      for (let a = e; a; a = a.parentElement) {
        const s = getComputedStyle(a);
        const clipX = /hidden|clip|scroll|auto/.test(s.overflowX);
        const clipY = /hidden|clip|scroll|auto/.test(s.overflowY);
        if (!clipX && !clipY) continue;
        const ar = a.getBoundingClientRect();
        const c = { left: ar.left + a.clientLeft, right: ar.left + a.clientLeft + a.clientWidth, top: ar.top + a.clientTop, bottom: ar.top + a.clientTop + a.clientHeight };
        if ((clipX && (r.left < c.left - 1.5 || r.right > c.right + 1.5)) || (clipY && (r.top < c.top - 1.5 || r.bottom > c.bottom + 1.5))) {
          clipped = { ancestor: name(a), ancestorClass: classOf(a), clip: c };
          break;
        }
      }
      const galleryCrop = !!crop && (r.left < crop.left - 1.5 || r.right > crop.right + 1.5 || r.top < crop.top - 1.5 || r.bottom > crop.bottom + 1.5);
      if (!clipped && !galleryCrop) continue;
      records.push({
        type: 'text-clip-candidate',
        text: value,
        element: name(e),
        elementClass: classOf(e),
        ancestor: clipped ? clipped.ancestor : null,
        ancestorClass: clipped ? clipped.ancestorClass : '',
        textRect: { x: r.x, y: r.y, w: r.width, h: r.height },
        clip: clipped ? clipped.clip : null,
        clipped: !!clipped,
        galleryCrop,
      });
    }
  }
  return records;
}

// scanTextClips(pageOrFrame, opts?) or scanTextClips(pageOrFrame, cropRect).
async function scanTextClips(page, opts = {}) {
  const normalized = (opts && (opts.left !== undefined || opts.right !== undefined)) ? { crop: opts } : (opts || {});
  return page.evaluate(evaluateTextClips, normalized);
}

/* ---------- misc shared URL helper ---------- */

function sampleUrl(root, id) {
  const { pathToFileURL } = require('node:url');
  return pathToFileURL(path.join(root, 'samples', id, 'index.html')).href;
}

module.exports = {
  DEFAULT_ROOT,
  resolvePlaywright,
  resolveChromium,
  launchOptions,
  launchBrowser,
  seekAt,
  waitForLivePhase,
  settleLive,
  maxAnimationTime,
  evaluateGeometry,
  measureGeometry,
  evaluateTextClips,
  scanTextClips,
  sampleUrl,
};

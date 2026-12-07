'use strict';
// Offline unit tests for tools/site-probe.cjs. Zero network; the only
// browser-dependent part is the optional live probe at the end, which
// prints LIVE_BROWSER_PROBE=SKIPPED (reason) instead of failing when
// Playwright/Chromium is unavailable in this environment.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { parseArgs, resolveTargetUrl, analyzeMetrics, collectPageMetrics, probeSite } = require('./site-probe.cjs');
const { loadKnowledge } = require('./knowledge.cjs');
const registry = require('../samples/registry.js');

const knowledge = loadKnowledge();
const registryIds = new Set(registry.map((r) => r.id));
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-probe-test-'));
const fixturePath = path.join(tmpDir, 'fixture.html');
fs.writeFileSync(fixturePath, 'fixture placeholder\n');
const notesPath = path.join(tmpDir, 'notes.txt');
fs.writeFileSync(notesPath, 'not html\n');

const checks = [];
function test(name, fn) { fn(); checks.push(name); }

test('exports the documented surface', () => {
  for (const fn of [parseArgs, resolveTargetUrl, analyzeMetrics, collectPageMetrics, probeSite]) {
    assert.equal(typeof fn, 'function');
  }
});

test('parseArgs defaults', () => {
  assert.deepEqual(parseArgs(['https://example.com/page']), {
    target: 'https://example.com/page',
    viewport: { width: 1280, height: 800 },
    limit: 10,
    timeoutMs: 15000,
    includeChecklist: true,
  });
});

test('parseArgs full flags and flags before target', () => {
  assert.deepEqual(
    parseArgs(['--limit', '3', 'https://example.com', '--viewport', '800x600', '--timeout-ms', '5000', '--no-checklist']),
    { target: 'https://example.com', viewport: { width: 800, height: 600 }, limit: 3, timeoutMs: 5000, includeChecklist: false },
  );
  assert.equal(parseArgs(['https://example.com', '--limit', '25']).limit, 25);
  assert.equal(parseArgs(['https://example.com', '--limit', '1']).limit, 1);
});

test('parseArgs rejects invalid combinations', () => {
  const bad = [
    [],
    ['https://example.com', 'extra'],
    ['https://example.com', '--bogus'],
    ['https://example.com', '--unknown=1'],
    ['https://example.com', '--limit'],
    ['https://example.com', '--limit', '0'],
    ['https://example.com', '--limit', '26'],
    ['https://example.com', '--limit', '1.5'],
    ['https://example.com', '--limit', '3', '--limit', '4'],
    ['https://example.com', '--no-checklist', '--no-checklist'],
    ['https://example.com', '--viewport'],
    ['https://example.com', '--viewport', '800'],
    ['https://example.com', '--viewport', '1280x'],
    ['https://example.com', '--viewport', '1280X800'],
    ['https://example.com', '--viewport', '80x600'],
    ['https://example.com', '--viewport', '1280x600', '--viewport', '800x600'],
    ['https://example.com', '--timeout-ms', '0'],
    ['https://example.com', '--timeout-ms', '-1'],
    ['https://example.com', '--timeout-ms', '1.5'],
    ['https://example.com', '--timeout-ms', 'soon'],
    ['--limit', '5'],
    ['https://example.com', '--limit', '--viewport', '800x600'],
  ];
  for (const args of bad) assert.throws(() => parseArgs(args), undefined, JSON.stringify(args));
});

test('resolveTargetUrl accepts http, https, file and local html', () => {
  assert.equal(resolveTargetUrl('https://example.com/a/b?x=1'), new URL('https://example.com/a/b?x=1').href);
  assert.equal(resolveTargetUrl('http://example.com/a'), new URL('http://example.com/a').href);
  const fileUrl = pathToFileURL(fixturePath).href;
  assert.equal(resolveTargetUrl(fileUrl), fileUrl);
  assert.equal(resolveTargetUrl(fixturePath), fileUrl);
  assert.equal(resolveTargetUrl(path.relative(process.cwd(), fixturePath)), fileUrl);
});

test('resolveTargetUrl rejects missing, non-html and foreign schemes', () => {
  const bad = [
    '',
    '   ',
    path.join(tmpDir, 'missing.html'),
    notesPath,
    tmpDir,
    'ftp://example.com/page.html',
    'javascript:alert(1)',
    'data:text/html,hi',
  ];
  for (const target of bad) assert.throws(() => resolveTargetUrl(target), undefined, String(target));
  assert.throws(() => resolveTargetUrl(42));
  assert.throws(() => resolveTargetUrl(null));
});

test('resolveTargetUrl guards file URLs, credentials and Windows drive paths', () => {
  assert.throws(() => resolveTargetUrl('file:///etc/passwd'), /\.html/);
  assert.throws(() => resolveTargetUrl(pathToFileURL(notesPath).href), /\.html/);
  assert.throws(() => resolveTargetUrl(pathToFileURL(path.join(tmpDir, 'missing.html')).href), /Local HTML file not found/);
  assert.throws(() => resolveTargetUrl(pathToFileURL(tmpDir).href), /not a file/);
  assert.equal(resolveTargetUrl(pathToFileURL(fixturePath).href), pathToFileURL(fixturePath).href);
  assert.throws(() => resolveTargetUrl('https://user:pass@example.com/'), /embedded credentials/);
  assert.throws(() => resolveTargetUrl('http://user@example.com/'), /embedded credentials/);
  assert.throws(
    () => resolveTargetUrl('C:\\nonexistent\\index.html'),
    (e) => e instanceof Error && /Local HTML file not found/.test(e.message) && !/Unsupported target scheme/.test(e.message),
  );
});
const EXPECTED_PATTERNS = {
  'small-hit-targets': ['bigger-hit-areas', 'fitts-law'],
  'text-clipping': ['headline-line-height', 'horizontal-padding'],
  'missing-persistent-labels': ['persistent-field-labels'],
  'scroll-hidden-content': ['immediate-scroll-content'],
  'sluggish-motion': ['snappy-timing', 'stable-status-indicators', 'interruptible-motion'],
  'excessive-cards': ['purposeful-containers', 'law-of-proximity'],
};

const syntheticMetrics = {
  target: 'https://example.test/page',
  viewport: { width: 1280, height: 800 },
  observedComponents: ['button', 'form', 'bogus-component', 'duration', 'button', 'card', 'input'],
  smallHitTargets: Array.from({ length: 7 }, (_, i) => ({
    element: 'button.mini-' + i, text: 'B' + i, width: 24, height: 24,
  })),
  textClips: [{ element: 'h1.title', ancestor: 'div.clip', text: 'A fairly long headline that is clipped' }],
  missingLabels: [{ element: 'input#email', placeholder: 'Email address', type: 'email' }],
  hiddenContent: [{ element: 'h1.ghost', text: 'Hidden heading' }],
  sluggishMotion: [
    { element: 'div.slow', text: 'Slow', transitionMs: 600 },
    { element: 'span.dot', text: '', animationMs: 2000, infinite: true },
  ],
  excessiveCards: [{ container: 'div.cards', count: 8, signature: 'div.card' }],
};

test('analyzeMetrics covers all six heuristics with verified patterns', () => {
  const result = analyzeMetrics(syntheticMetrics, knowledge, { limit: 2 });
  assert.equal(result.schema, 'ui-lab-site-probe-v1');
  assert.equal(result.scope, 'proactive_probe_only');
  assert.equal(result.applicability, 'NOT_ASSESSED');
  assert.equal(result.target, 'https://example.test/page');
  assert.deepEqual(result.viewport, { width: 1280, height: 800 });
  assert.deepEqual(result.limitations, [
    'Automated probe checks observable DOM/CSS heuristics in one static viewport snapshot; it does not replace visual screenshot review, manual interaction testing, or native platform verification.',
  ]);
  assert.deepEqual(result.findings.map((f) => f.id), Object.keys(EXPECTED_PATTERNS));
  for (const finding of result.findings) {
    assert.ok(finding.severity === 'medium' || finding.severity === 'low', finding.id);
    assert.ok(finding.summary && finding.summary.length > 0, finding.id);
    assert.ok(finding.observedCount >= 1, finding.id);
    assert.ok(5 >= finding.samples.length, finding.id + ' samples capped at 5');
    assert.deepEqual(finding.candidatePatternIds, EXPECTED_PATTERNS[finding.id], finding.id);
    for (const patternId of finding.candidatePatternIds) {
      assert.ok(registryIds.has(patternId), 'pattern exists in registry: ' + patternId);
    }
  }
  const small = result.findings.find((f) => f.id === 'small-hit-targets');
  assert.equal(small.observedCount, 7);
  assert.equal(small.samples.length, 5);
  assert.equal(result.findings.find((f) => f.id === 'sluggish-motion').observedCount, 2);
});

test('analyzeMetrics filters observedComponents to valid taxonomy ids', () => {
  const result = analyzeMetrics(syntheticMetrics, knowledge);
  assert.deepEqual(result.observedComponents, ['button', 'card', 'form', 'input']);
});

test('analyzeMetrics is deterministic', () => {
  const a = analyzeMetrics(syntheticMetrics, knowledge, { limit: 3 });
  const b = analyzeMetrics(syntheticMetrics, knowledge, { limit: 3 });
  assert.deepEqual(a, b);
});

test('analyzeMetrics recommendedChecklist matches knowledge and respects limit', () => {
  const result = analyzeMetrics(syntheticMetrics, knowledge, { limit: 2 });
  assert.deepEqual(
    result.recommendedChecklist,
    knowledge.checklist({ component: result.observedComponents, limit: 2 }),
  );
  assert.ok(2 >= result.recommendedChecklist.items.length);
  const one = analyzeMetrics(syntheticMetrics, knowledge, { limit: 1 });
  assert.equal(one.recommendedChecklist.items.length, 1);
});

test('analyzeMetrics includeChecklist false yields null checklist', () => {
  const result = analyzeMetrics(syntheticMetrics, knowledge, { includeChecklist: false });
  assert.equal(result.recommendedChecklist, null);
  assert.equal(result.findings.length, 6);
});

test('analyzeMetrics clean empty metrics produce no findings', () => {
  const empty = analyzeMetrics({ target: 'https://example.test/empty', viewport: { width: 800, height: 600 }, observedComponents: [] }, knowledge);
  assert.deepEqual(empty.findings, []);
  assert.deepEqual(empty.observedComponents, []);
  assert.equal(empty.recommendedChecklist, null);
  const bare = analyzeMetrics({}, knowledge);
  assert.deepEqual(bare.findings, []);
  assert.deepEqual(bare.viewport, { width: 1280, height: 800 });
  assert.equal(bare.target, null);
});

test('analyzeMetrics rejects invalid arguments', () => {
  assert.throws(() => analyzeMetrics(null, knowledge));
  assert.throws(() => analyzeMetrics([], knowledge));
  assert.throws(() => analyzeMetrics(syntheticMetrics, null));
  assert.throws(() => analyzeMetrics(syntheticMetrics, {}));
  assert.throws(() => analyzeMetrics(syntheticMetrics, knowledge, { limit: 0 }));
  assert.throws(() => analyzeMetrics(syntheticMetrics, knowledge, { limit: 26 }));
  assert.throws(() => analyzeMetrics(syntheticMetrics, knowledge, { limit: 1.5 }));
});

test('parseArgs and analyzeMetrics tolerate malformed inputs with clean Errors', () => {
  const cleanError = (e) => e instanceof Error && e.name === 'Error';
  assert.throws(() => parseArgs([123]), cleanError);
  assert.throws(() => parseArgs(null), cleanError);
  assert.throws(() => parseArgs([null]), cleanError);
  assert.throws(() => parseArgs(['https://example.com', 42]), cleanError);
  const result = analyzeMetrics({
    target: 'https://example.test/malformed',
    observedComponents: [null, 'button', 42, {}],
    smallHitTargets: [null, 42, 'x', { element: 'button.mini', text: 'B', width: 24, height: 24 }],
    textClips: [null],
    missingLabels: [undefined, { element: 'input#email', placeholder: 'Email', type: 'email' }],
  }, knowledge);
  assert.deepEqual(result.observedComponents, ['button']);
  assert.deepEqual(result.findings.map((f) => f.id), ['small-hit-targets', 'missing-persistent-labels']);
  assert.equal(result.findings[0].observedCount, 1);
  assert.equal(result.findings[1].observedCount, 1);
});
const LT = String.fromCharCode(60);
const fixtureHtml = [
  LT + '!doctype html>',
  LT + 'html>' + LT + 'head>' + LT + 'meta charset="utf-8">' + LT + 'title>Fixture' + LT + '/title>',
  LT + 'style>',
  '.small{width:24px;height:24px}',
  '.clip{width:90px;height:18px;overflow:hidden;white-space:nowrap}',
  '.slow{transition-duration:0.6s}',
  '.ghost{opacity:0}',
  '.cards{display:flex;gap:8px}',
  '.card{border:1px solid #999;padding:8px;width:80px;height:60px}',
  LT + '/style>' + LT + '/head>',
  LT + 'body>',
  LT + 'nav>' + LT + 'a href="#x">Home' + LT + '/a>' + LT + '/nav>',
  LT + 'button class="small" type="button">OK' + LT + '/button>',
  LT + 'form>' + LT + 'input type="email" placeholder="Email">' + LT + '/form>',
  LT + 'h1 class="ghost">Hidden heading' + LT + '/h1>',
  LT + 'p class="slow">Slow fade text' + LT + '/p>',
  LT + 'div class="clip">This long headline text gets clipped by the small box' + LT + '/div>',
  LT + 'div class="cards">',
  ...Array.from({ length: 7 }, (_, i) => LT + 'div class="card">C' + (i + 1) + LT + '/div>'),
  LT + '/div>',
  LT + 'button type="button" style="width:120px;height:44px">Big' + LT + '/button>',
  LT + '/body>' + LT + '/html>',
].join('\n');

async function liveBrowserProbe() {
  const file = path.join(tmpDir, 'live-fixture.html');
  fs.writeFileSync(file, fixtureHtml);
  let result;
  try {
    result = await probeSite(file, { viewport: { width: 1280, height: 800 }, timeoutMs: 15000 });
  } catch (e) {
    const firstLine = String((e && e.message) || e).split('\n')[0];
    if (/PW_MODULE|playwright|chromium|Failed to launch/i.test(firstLine)) {
      console.log('LIVE_BROWSER_PROBE=SKIPPED (' + firstLine + ')');
      return;
    }
    throw e;
  }
  const findingIds = result.findings.map((f) => f.id);
  for (const expected of Object.keys(EXPECTED_PATTERNS)) {
    assert.ok(findingIds.includes(expected), 'live probe missing finding ' + expected + ' (got ' + findingIds.join(',') + ')');
  }
  for (const component of ['button', 'form', 'input', 'card', 'navigation']) {
    assert.ok(result.observedComponents.includes(component), 'live probe missing component ' + component);
  }
  console.log('LIVE_BROWSER_PROBE=OK findings=' + findingIds.join(','));
  checks.push('live browser probe against local fixture');
}

(async () => {
  await liveBrowserProbe();
  console.log('SITE_PROBE_TEST_OK ' + checks.length + ' groups');
})().catch((e) => {
  console.error('SITE_PROBE_TEST_FAIL: ' + ((e && e.stack) || String(e)));
  process.exitCode = 1;
});

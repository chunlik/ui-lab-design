/* UI-Lab Phase 2 starter. Classic script in browser, CommonJS in Node. */
(function(root) {
  'use strict';
  const normalize = value => String(value ?? '').normalize('NFKD')
    .replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  // topic: user-facing taxonomy id ('all' or a topic id). tag: exact curated tag id or ''.
  // topicLabel/tagLabels are display labels for search only.
  function matches(sample, query, topic, topicLabel = '', tag = '', tagLabels = {}) {
    if (topic !== 'all' && sample.topic !== topic) return false;
    if (tag && !(sample.tags || []).includes(tag)) return false;
    const q = normalize(query);
    if (!q) return true;
    if (/^\d+$/.test(q)) return Number(q) === sample.number;
    const tagText = (sample.tags || []).map(t => `${t} ${tagLabels[t] || ''}`).join(' ');
    const haystack = normalize([sample.id, sample.nm, sample.topic, topicLabel, tagText,
      ...sample.tags, ...sample.keywords, sample.ds, sample.use,
      String(sample.number), String(sample.number).padStart(2, '0')].join(' '));
    return q.split(/\s+/).every(token => haystack.includes(token));
  }
  const isStatic = s => s && s.kind === 'static';
  function hasPreview(s) {
    return !isStatic(s) && s.profile === 'standard' && Number.isSafeInteger(s.cycleMs) && s.cycleMs > 0 &&
      Number.isSafeInteger(s.previewTimeMs) && s.previewTimeMs >= 0 && s.previewTimeMs < s.cycleMs;
  }
  function previewMode(s, {visible, included, foreground, modalOpen, reduced}) {
    if (!visible || !included || !foreground || modalOpen) return 'off';
    if (isStatic(s)) return 'live';
    if (reduced) return hasPreview(s) ? 'still' : 'off';
    return 'live';
  }
  function frameURL(s, mode, sampleURL, time = s.previewTimeMs) {
    if (mode === 'off') return 'about:blank';
    if (mode === 'live') return sampleURL(s.id);
    if (mode !== 'still' || !hasPreview(s) || !Number.isSafeInteger(time) || time < 0 || time >= s.cycleMs) {
      throw new Error('Invalid still preview');
    }
    return sampleURL(s.id, `&t=${time}&pause=1`);
  }
  // Only navigate on a mode or requested time change. Do not read iframe internals.
  function setFrame(frame, s, mode, sampleURL, time) {
    const url = frameURL(s, mode, sampleURL, time);
    if (frame.getAttribute('src') !== url) frame.setAttribute('src', url);
    frame.dataset.previewMode = mode;
  }
  // A stale promise or timer cannot change a newly opened modal's feedback.
  // Updates only the label span (#d-copy-label) when present, never the whole button subtree.
  function copyFeedback(button, {schedule = setTimeout, cancel = clearTimeout} = {}) {
    let epoch = 0, timer = null;
    const label = () => (button.querySelector && button.querySelector('#d-copy-label')) || button;
    const IDLE = '複製 AI 指令', OK = '已複製', FAIL = '複製失敗，請重試';
    const reset = () => { label().textContent = IDLE; button.classList.remove('done'); };
    function invalidate() { epoch++; if (timer !== null) cancel(timer); timer = null; reset(); }
    function begin() { invalidate(); return epoch; }
    function finish(token, success) {
      if (token !== epoch) return false;
      if (timer !== null) cancel(timer);
      label().textContent = success ? OK : FAIL;
      button.classList.toggle('done', success);
      timer = schedule(() => { if (token === epoch) { reset(); timer = null; } }, 1600);
      return true;
    }
    return {invalidate, begin, finish, isCurrent: token => token === epoch};
  }
  const api = {normalize, matches, hasPreview, isStatic, previewMode, frameURL, setFrame, copyFeedback};
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.UI_LAB_GALLERY = api;
})(globalThis);

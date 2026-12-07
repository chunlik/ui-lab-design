/* UI-Lab Gallery State Module. Classic script in browser, CommonJS in Node.
   Owns Gallery state, derived view-models, playback modes and frame geometry.
   The DOM adapter in index.html only renders and forwards events. */
(function(root) {
  'use strict';
  // Single canonical normalization (NFKD diacritic stripping) for search AND tags.
  const normalize = value => String(value ?? '').normalize('NFKD')
    .replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const normalizeTag = normalize;
  // Canonical embed/modal frame geometry: one truth for CSS fallback and JS fit.
  const FRAME = Object.freeze({
    width: 678, height: 226, stageWidth: 634, stageHeight: 190, cropX: -22, cropY: -16,
  });
  const cropTransform = scale => `scale(${scale}) translate(${FRAME.cropX}px, ${FRAME.cropY}px)`;
  function fitBox(width) {
    const w = Number(width);
    const scale = Number.isFinite(w) && w > 0 ? w / FRAME.stageWidth : 0;
    return {
      scale, height: FRAME.stageHeight * scale, transform: cropTransform(scale),
      frameWidth: FRAME.width, frameHeight: FRAME.height,
      stageWidth: FRAME.stageWidth, stageHeight: FRAME.stageHeight,
      cropX: FRAME.cropX, cropY: FRAME.cropY,
    };
  }
  const scaleFor = width => fitBox(width).scale;
  // topic: user-facing taxonomy id ('all' or a topic id). tag: curated tag id or ''.
  // topicLabel/tagLabels are display labels for search only. Tag filtering compares
  // normalized forms so case/diacritics/punctuation in a tag id cannot diverge.
  function matches(sample, query, topic, topicLabel = '', tag = '', tagLabels = {}) {
    if (topic !== 'all' && sample.topic !== topic) return false;
    if (tag && !(sample.tags || []).some(t => normalize(t) === normalize(tag))) return false;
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
  // Canonical modal/card initial playback mode (single truth, no adapter copy).
  function initialMode(s, reduced = false) {
    if (isStatic(s)) return 'live';
    return reduced ? (hasPreview(s) ? 'still' : 'off') : 'live';
  }
  function toggleMode(mode, s) {
    if (isStatic(s)) return 'live';
    return mode === 'live' ? (hasPreview(s) ? 'still' : 'off') : 'live';
  }
  const stillTime = s => (hasPreview(s) ? s.previewTimeMs : null);
  function modalState(s, reduced = false) {
    return {sample: s, s, mode: initialMode(s, reduced), time: stillTime(s), reduced: !!reduced};
  }
  function toggleModal(st) {
    if (!st || !st.sample) return st;
    st.mode = toggleMode(st.mode, st.sample);
    st.time = stillTime(st.sample);
    return st;
  }
  function createPlayback(s, reduced = false) {
    const pb = {
      sample: s, s, mode: initialMode(s, reduced), time: stillTime(s), reduced: !!reduced,
      toggle() { pb.mode = toggleMode(pb.mode, s); pb.time = stillTime(s); return pb.mode; },
      setReduced(next) { pb.reduced = !!next; pb.mode = initialMode(s, pb.reduced); pb.time = stillTime(s); return pb.mode; },
      effective(hidden) { return hidden ? 'off' : pb.mode; },
      snapshot() { return {mode: pb.mode, time: pb.time, reduced: pb.reduced}; },
    };
    return pb;
  }
  // Deepened Gallery state module: topic tabs, tag selection, search query,
  // dynamic tag counts/sorting, chips/clear state and derived view-models.
  // Accepts createGallery({samples, topics, tags}) or createGallery(samples, topics, tags).
  // topics/tags may be taxonomy maps {id:{label,group,order}} or arrays of {id,label,...}.
  function createGallery(a, b, c) {
    const opts = (a && !Array.isArray(a)) ? a : {samples: a || [], topics: b, tags: c};
    const samples = opts.samples || [];
    const byIdEntry = (mapOrList, v) => {
      if (Array.isArray(mapOrList)) return mapOrList.find(x => x && x.id === v) || null;
      return (mapOrList && mapOrList[v]) || null;
    };
    const idsOf = (mapOrList, pick) => {
      if (Array.isArray(mapOrList)) return mapOrList.map(x => x && x.id).filter(Boolean).map(id => [id, mapOrList.find(x => x.id === id)]);
      return Object.entries(mapOrList || {});
    };
    const topicEntriesRaw = idsOf(opts.topics)
      .map(([id, v], i) => ({id, label: (v && v.label) || id, order: (v && v.order != null) ? v.order : i}))
      .sort((x, y) => x.order - y.order);
    const tagIds = idsOf(opts.tags).map(([id]) => id);
    const tagLabel = id => { const v = byIdEntry(opts.tags, id); return (v && v.label) || id; };
    const topicLabel = id => { const v = byIdEntry(opts.topics, id); return (v && v.label) || ''; };
    const tagGroupOf = id => { const v = byIdEntry(opts.tags, id); return (v && v.group) || ''; };
    const tagLabels = Object.fromEntries(tagIds.map(id => [id, tagLabel(id)]));
    const state = {topic: 'all', tag: '', q: '', tagQuery: '', sort: 'asc'};
    const groupsOpen = {component: true, behavior: true};
    const expanded = {component: false, behavior: false};
    const getState = () => ({...state, groupsOpen: {...groupsOpen}, expanded: {...expanded}});
    const sampleMatches = (s, topic, tag, q) => matches(s, q, topic, topicLabel(s.topic), tag, tagLabels);
    const baseSamples = () => samples.filter(s => sampleMatches(s, state.topic, '', state.q));
    const filteredSamples = () => samples.filter(s => sampleMatches(s, state.topic, state.tag, state.q));
    function sortSamples(list, mode = state.sort) {
      const arr = [...(list || samples)];
      arr.sort((x, y) => {
        if (mode === 'name') return x.nm.localeCompare(y.nm, 'en', {numeric: true, sensitivity: 'base'}) || (x.number - y.number);
        return mode === 'desc' ? y.number - x.number : x.number - y.number;
      });
      return arr;
    }
    const countForTag = (id, base) => (base || baseSamples())
      .filter(s => (s.tags || []).some(t => normalize(t) === normalize(id))).length;
    function tagCounts(base) {
      const src = base || baseSamples();
      const out = {};
      for (const id of tagIds) out[id] = countForTag(id, src);
      return out;
    }
    function topicCounts() {
      const out = {all: samples.length};
      for (const e of topicEntriesRaw) out[e.id] = samples.filter(s => s.topic === e.id).length;
      return out;
    }
    function topicEntries() {
      const counts = topicCounts();
      return [{id: 'all', label: '全部', count: counts.all},
        ...topicEntriesRaw.map(e => ({id: e.id, label: e.label, count: counts[e.id]}))];
    }
    function tagGroups() {
      const counts = tagCounts();
      const tq = normalize(state.tagQuery);
      const searching = !!tq;
      const groupIds = [];
      for (const id of tagIds) { const g = tagGroupOf(id); if (g && !groupIds.includes(g)) groupIds.push(g); }
      const ordered = ['component', 'behavior', ...groupIds.filter(g => g !== 'component' && g !== 'behavior')]
        .filter((g, i, arr) => groupIds.includes(g) && arr.indexOf(g) === i);
      return ordered.map(g => {
        const tags = tagIds.filter(id => tagGroupOf(id) === g)
          .filter(id => !searching || normalize(`${id} ${tagLabel(id)}`).includes(tq) || normalize(id) === normalize(state.tag))
          .map(id => ({id, label: tagLabel(id), n: counts[id] || 0, count: counts[id] || 0}))
          .sort((x, y) => y.n - x.n || x.label.localeCompare(y.label, 'zh-Hant'));
        let shown = (expanded[g] || searching) ? [...tags] : tags.slice(0, 5);
        const sel = tags.find(t => normalize(t.id) === normalize(state.tag) && state.tag);
        if (sel && !shown.some(t => t.id === sel.id)) shown = shown.concat([sel]);
        return {
          group: g, id: g, label: g === 'component' ? '元件' : g === 'behavior' ? '行為' : g,
          tags, shown, visible: shown, total: tags.length, extra: tags.length - shown.length,
          searching, open: !!(groupsOpen[g] || searching),
        };
      });
    }
    function chips() {
      const items = [];
      if (state.topic !== 'all') items.push({k: 'topic', key: 'topic', label: topicLabel(state.topic) || state.topic});
      if (state.tag) items.push({k: 'tag', key: 'tag', label: tagLabel(state.tag)});
      if (state.q) items.push({k: 'q', key: 'q', label: `「${state.q}」`});
      return items;
    }
    function resetAll() {
      state.topic = 'all'; state.tag = ''; state.q = '';
      return getState();
    }
    function clearOne(k) {
      if (k === 'all' || k === 'reset') return resetAll();
      if (k === 'topic') state.topic = 'all';
      else if (k === 'tag') state.tag = '';
      else if (k === 'q' || k === 'query') state.q = '';
      else if (k === 'tagQuery') state.tagQuery = '';
      return getState();
    }
    function viewTag(tag) {
      state.topic = 'all'; state.q = ''; state.tag = tag || '';
      const g = tagGroupOf(state.tag);
      if (g) groupsOpen[g] = true;
      return getState();
    }
    function toggleTag(tag) {
      state.tag = (state.tag && normalize(state.tag) === normalize(tag)) ? '' : (tag || '');
      return state.tag;
    }
    const api = {
      state, groupsOpen, expanded, samples, getState,
      setTopic: t => { state.topic = t || 'all'; return state.topic; },
      selectTopic: t => { state.topic = t || 'all'; return state.topic; },
      setTag: t => { state.tag = t || ''; return state.tag; },
      selectTag: t => { state.tag = t || ''; return state.tag; },
      toggleTag, viewTag,
      setQuery: q => { state.q = String(q ?? ''); return state.q; },
      setSearch: q => { state.q = String(q ?? ''); return state.q; },
      search: q => { state.q = String(q ?? ''); return state.q; },
      setTagQuery: q => { state.tagQuery = String(q ?? ''); return state.tagQuery; },
      searchTags: q => { state.tagQuery = String(q ?? ''); return state.tagQuery; },
      setSort: m => { state.sort = ['asc', 'desc', 'name'].includes(m) ? m : 'asc'; return state.sort; },
      setGroupOpen: (g, open) => { groupsOpen[g] = !!open; return groupsOpen[g]; },
      toggleGroup: g => { groupsOpen[g] = !groupsOpen[g]; return groupsOpen[g]; },
      toggleExpanded: g => { expanded[g] = !expanded[g]; return expanded[g]; },
      clearOne, clear: clearOne, resetAll, reset: resetAll,
      baseSamples, filteredSamples, filtered: filteredSamples, results: filteredSamples,
      sortSamples, sorted: sortSamples, sort: sortSamples,
      tagCounts, countForTag, topicCounts, topicEntries, topicsList: topicEntries,
      tagGroups, groups: tagGroups, chips, activeChips: chips,
      isFiltered: () => chips().length > 0,
      matchCount: () => filteredSamples().length,
      tagLabel, topicLabel, tagGroupOf,
    };
    return api;
  }
  const api = {
    normalize, normalizeTag, normalizeTagId: normalizeTag, matches,
    hasPreview, isStatic, previewMode, cardMode: previewMode,
    frameURL, setFrame, copyFeedback,
    FRAME, EMBED_FRAME: FRAME, MODAL_FRAME: FRAME,
    FRAME_WIDTH: FRAME.width, FRAME_HEIGHT: FRAME.height,
    STAGE_WIDTH: FRAME.stageWidth, STAGE_HEIGHT: FRAME.stageHeight,
    CROP_X: FRAME.cropX, CROP_Y: FRAME.cropY,
    fitBox, scaleFor, cropTransform,
    initialMode, modalInitialMode: initialMode, toggleMode,
    modalState, toggleModal, createPlayback, playback: createPlayback,
    createGallery, createGalleryState: createGallery, GalleryState: createGallery,
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.UI_LAB_GALLERY = api;
})(globalThis);
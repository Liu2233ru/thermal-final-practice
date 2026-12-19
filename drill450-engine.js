(function(root) {
  'use strict';
  const storageKey = 'heat-drill450-progress-v1';
  const schema = 'heat-drill450-v1';
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  function buildCatalog(bank, raw) {
    const byId = new Map((bank || []).map(q => [q.id, q]));
    const items = Array.isArray(raw) ? raw : raw?.items;
    if (!Array.isArray(items) || !items.length) throw new Error('练习题库未能加载，请刷新页面。');
    const seen = new Set();
    return items.map(item => {
      const question = byId.get(item.questionId);
      if (!Number.isInteger(item.sourceNumber) || item.sourceNumber < 1 || item.sourceNumber > 450 || seen.has(item.sourceNumber)
          || !question || !['single', 'multiple'].includes(question.type) || !Array.isArray(question.options)
          || !Array.isArray(question.answer) || !question.answer.length) throw new Error('题库目录缺失或原题号重复。');
      seen.add(item.sourceNumber);
      return { sourceNumber: item.sourceNumber, question };
    }).sort((a, b) => a.sourceNumber - b.sourceNumber);
  }
  function selection(question, value) {
    if (!Array.isArray(value) || value.length > question.options.length || new Set(value).size !== value.length
        || !value.every(n => Number.isInteger(n) && n >= 0 && n < question.options.length)
        || question.type === 'single' && value.length > 1) throw new Error('作答选项无效。');
    return value.slice().sort((a, b) => a-b);
  }
  function grade(question, selected) {
    const chosen = selection(question, selected);
    if (!chosen.length) throw new Error('请先选择答案。');
    const sets = answerSets(question);
    const correct = sets.some(answer => chosen.length === answer.length && chosen.every(n => answer.includes(n)));
    return { selected: chosen, correct, missedOnly: !correct && sets.some(answer => chosen.every(n => answer.includes(n))) };
  }
  function answerSets(question) {
    const sets = question.acceptedAnswers || [question.answer];
    if (!Array.isArray(sets) || !sets.length) throw new Error('题目参考答案无效。');
    return sets.map(answer => { const checked=selection(question,answer);if(!checked.length)throw new Error('题目参考答案为空。');return checked; });
  }
  function createState(current = 1) {
    return { schema, resetId: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2), current, entries: {} };
  }
  function normalizeState(raw, catalog) {
    if (!raw || raw.schema !== schema || typeof raw.resetId !== 'string' || !raw.resetId || raw.resetId.length > 100
        || !raw.entries || typeof raw.entries !== 'object' || Array.isArray(raw.entries)) throw new Error('不是有效的450题练习备份。');
    const byNumber = new Map(catalog.map(row => [row.sourceNumber, row.question]));
    if (!byNumber.has(raw.current)) throw new Error('备份中的当前题号无效。');
    const state = { schema, resetId: raw.resetId, current: raw.current, entries: {} };
    if (Object.keys(raw.entries).length > 450) throw new Error('备份的题目数量无效。');
    for (const [key, value] of Object.entries(raw.entries)) {
      const number = Number(key), question = byNumber.get(number);
      if (String(number) !== key || !question || !value || typeof value.checked !== 'boolean') throw new Error('备份中的作答记录无效。');
      const selected = selection(question, value.selected);
      let result = null;
      if (value.result !== null && value.result !== undefined) {
        if (!value.result || !Number.isFinite(Date.parse(value.result.answeredAt))) throw new Error('备份中的作答时间无效。');
        result = { ...grade(question, value.result.selected), answeredAt: value.result.answeredAt };
      }
      if (value.checked && (!result || selected.join(',') !== result.selected.join(','))) throw new Error('已核对的作答与记录不一致。');
      state.entries[key] = { selected, checked: value.checked, result };
    }
    return state;
  }
  function read(storage, catalog) {
    const raw = storage?.getItem(storageKey);
    return raw ? normalizeState(JSON.parse(raw), catalog) : null;
  }
  function summary(state, catalog) {
    let answered = 0, correct = 0;
    for (const row of catalog) {
      const result = state.entries[row.sourceNumber]?.result;
      if (result) { answered++; if (result.correct) correct++; }
    }
    return { total: catalog.length, answered, correct, wrong: answered-correct, unanswered: catalog.length-answered };
  }
  function filter(catalog, state, scope = 'all', topic = '', topicById = {}) {
    return catalog.filter(row => {
      if (topic && (topicById[row.question.id] || row.question.topic) !== topic) return false;
      if(scope==='verified')return !row.question.sourceImage;
      if(scope==='scans')return Boolean(row.question.sourceImage);
      const result = state.entries[row.sourceNumber]?.result;
      return scope === 'unanswered' ? !result : scope === 'wrong' ? result && !result.correct : scope === 'correct' ? result?.correct : true;
    });
  }
  function setSelection(state, row, selected) {
    const previous = state.entries[row.sourceNumber];
    if (previous?.checked) throw new Error('请先点击“重做本题”。');
    state.entries[row.sourceNumber] = { selected: selection(row.question, selected), checked: false, result: previous?.result || null };
  }
  function check(state, row, time = new Date().toISOString()) {
    const entry = state.entries[row.sourceNumber];
    if (!entry) throw new Error('请先选择答案。');
    if (entry.checked) return entry.result;
    entry.result = { ...grade(row.question, entry.selected), answeredAt: time };
    entry.checked = true;
    return entry.result;
  }
  function retry(state, row) {
    const previous = state.entries[row.sourceNumber];
    state.entries[row.sourceNumber] = { selected: [], checked: false, result: previous?.result || null };
  }
  root.HeatDrill450 = { storageKey, schema, buildCatalog, selection, answerSets, grade, createState, normalizeState, read, summary, filter, setSelection, check, retry };
})(typeof window !== 'undefined' ? window : globalThis);

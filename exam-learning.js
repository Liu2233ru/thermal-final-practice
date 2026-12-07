(function (root) {
  'use strict';

  const intervals = [1, 3, 7, 14, 30];
  const minimumSamples = 5;

  function timeOf(value) {
    if (value instanceof Date) return value.getTime();
    return typeof value === 'number' ? value : Date.parse(value);
  }

  function dayOf(time) {
    const date = new Date(time);
    const year = date.getFullYear();
    const month = date.getMonth();
    const day = date.getDate();
    return {
      start: new Date(year, month, day).getTime(),
      key: `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    };
  }

  // Calendar arithmetic is intentional: a local day can contain 23 or 25 hours.
  function addDays(time, days) {
    const date = new Date(time);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days).getTime();
  }

  function percentage(correct, answered) {
    return answered ? Math.round(100 * correct / answered) : null;
  }

  function isAnswered(item) {
    return item && Array.isArray(item.selected) && item.selected.length > 0
      && Number.isFinite(item.max) && item.max > 0
      && Number.isFinite(item.score) && item.score >= 0 && item.score <= item.max;
  }

  function compareIds(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
  }

  function dashboard(progress, bank, topicById, topics, now = Date.now()) {
    const suppliedTime = timeOf(now);
    const currentTime = Number.isFinite(suppliedTime) ? suppliedTime : Date.now();
    const today = dayOf(currentTime).start;
    const monthStart = addDays(today, -29);
    const trendStart = addDays(today, -6);
    const saved = progress || {};
    const allQuestions = new Map((Array.isArray(bank) ? bank : []).map(question => [question.id, question]));
    const activeQuestions = new Map([...allQuestions].filter(([, question]) => question.archiveOnly !== true));
    const canonicalCache = new Map();

    function canonicalId(id) {
      if (canonicalCache.has(id)) return canonicalCache.get(id);
      const visited = new Set();
      let target = id;
      while (allQuestions.has(target) && !visited.has(target)) {
        visited.add(target);
        const question = allQuestions.get(target);
        if (question.archiveOnly !== true) {
          for (const alias of visited) canonicalCache.set(alias, target);
          return target;
        }
        target = question.duplicateOf;
      }
      for (const alias of visited) canonicalCache.set(alias, null);
      return null;
    }

    function topicId(id) {
      return topicById instanceof Map ? topicById.get(id) : topicById?.[id];
    }

    // Backup merges normally deduplicate attempts already. Repeat that guarantee
    // here so duplicate imports cannot increase the metrics or review stage.
    const attemptsById = new Map();
    for (const [index, attempt] of (Array.isArray(saved.attempts) ? saved.attempts : []).entries()) {
      const time = timeOf(attempt?.date);
      if (!Number.isFinite(time) || time > currentTime) continue;
      const id = typeof attempt.id === 'string' ? attempt.id : `record-${index}`;
      const previous = attemptsById.get(id);
      if (!previous || (!Array.isArray(previous.results) && Array.isArray(attempt.results))) attemptsById.set(id, attempt);
    }
    const attempts = [...attemptsById.entries()].map(([key, attempt]) => ({ key, attempt, time: timeOf(attempt.date) }))
      .sort((left, right) => left.time - right.time || compareIds(left.key, right.key));
    const events = [];
    const seen = new Set();
    for (const id of Array.isArray(saved.answeredIds) ? saved.answeredIds : []) {
      const canonical = canonicalId(id);
      if (canonical) seen.add(canonical);
    }
    for (const { attempt, time } of attempts) {
      const ids = new Set();
      for (const item of Array.isArray(attempt.results) ? attempt.results : []) {
        const id = canonicalId(item?.id);
        if (!id || !isAnswered(item) || ids.has(id)) continue;
        ids.add(id);
        seen.add(id);
        events.push({ id, time, day: dayOf(time), correct: item.score === item.max });
      }
    }

    const membership = new Map();
    for (const [originalId, record] of Object.entries(saved.questionHistory || {})) {
      const id = canonicalId(originalId);
      if (!id || !record || typeof record !== 'object') continue;
      if (Array.isArray(record.selected) && record.selected.length) seen.add(id);
      const updateTime = timeOf(record.wrongUpdatedAt);
      const recordTime = timeOf(record.date);
      // An ordinary correct response is not a deletion. Only an explicit
      // membership timestamp may remove an older mistaken archived alias.
      if (record.hadMistake !== true && !Number.isFinite(updateTime)) continue;
      const changed = Number.isFinite(updateTime) ? updateTime : Number.isFinite(recordTime) ? recordTime : -Infinity;
      const previous = membership.get(id);
      if (!previous || changed > previous.changed
          || (changed === previous.changed && record.hadMistake === false)) {
        membership.set(id, { record, changed });
      }
    }

    const daily = new Map();
    const byQuestion = new Map();
    for (const event of events) {
      if (!byQuestion.has(event.id)) byQuestion.set(event.id, []);
      byQuestion.get(event.id).push(event);
      if (!daily.has(event.day.key)) daily.set(event.day.key, new Map());
      const firstAnswers = daily.get(event.day.key);
      if (!firstAnswers.has(event.id)) firstAnswers.set(event.id, event);
    }
    // A topic gets one recent sample per question: the first answer on its
    // most recent answered local day in the 30-day window.
    const recent = new Map();
    for (const firstAnswers of daily.values()) {
      for (const event of firstAnswers.values()) {
        if (event.day.start < monthStart) continue;
        const previous = recent.get(event.id);
        if (!previous || event.day.start > previous.day.start) recent.set(event.id, event);
      }
    }

    const topicRows = (Array.isArray(topics) ? topics : []).map(topic => {
      const questions = [...activeQuestions.keys()].filter(id => topicId(id) === topic.id);
      const samples = questions.filter(id => recent.has(id));
      const correct = samples.filter(id => recent.get(id).correct).length;
      const answered = questions.filter(id => seen.has(id)).length;
      const percent = samples.length >= minimumSamples ? percentage(correct, samples.length) : null;
      const status = !answered ? '未开始' : percent === null ? '数据不足'
        : percent < 60 ? '优先复习' : percent < 80 ? '继续巩固' : '较稳定';
      return { id: topic.id, label: topic.label, available: questions.length, seen: answered, samples: samples.length, correct, percent, status };
    });

    const due = [];
    const upcoming = [];
    for (const [id, { record }] of membership) {
      if (record.hadMistake !== true) continue;
      const history = byQuestion.get(id) || [];
      const wrongs = history.filter(event => !event.correct);
      const latestWrong = wrongs.length ? wrongs[wrongs.length - 1].time : NaN;
      const explicitReset = timeOf(record.wrongUpdatedAt);
      const latestStoredWrong = isAnswered(record) && record.score < record.max ? timeOf(record.date) : NaN;
      const anchor = Math.max(Number.isFinite(latestWrong) ? latestWrong : -Infinity,
        Number.isFinite(explicitReset) ? explicitReset : -Infinity,
        Number.isFinite(latestStoredWrong) ? latestStoredWrong : -Infinity);
      const knownHistory = history.filter(event => event.time >= anchor);
      let stage = 0;
      let lastStageDay;
      let dueTime;
      const detailedResetOnSameDay = Number.isFinite(anchor)
        && wrongs.some(event => event.day.start === dayOf(anchor).start);
      if (Number.isFinite(anchor) && (knownHistory.length || detailedResetOnSameDay)) {
        lastStageDay = dayOf(anchor).start;
        dueTime = addDays(lastStageDay, intervals[0]);
      } else {
        // No detailed mistaken response survives in a legacy backup. Make it
        // reviewable now; later recorded answers still reconstruct a stable
        // schedule without inventing an unseen historical answer.
        const firstDay = knownHistory.length ? knownHistory[0].day.start : today;
        dueTime = firstDay;
        lastStageDay = addDays(firstDay, -1);
      }
      for (const event of knownHistory) {
        if (!event.correct) {
          stage = 0;
          lastStageDay = event.day.start;
          dueTime = addDays(lastStageDay, intervals[0]);
        } else if (event.time >= dueTime && event.day.start > lastStageDay) {
          stage = Math.min(stage + 1, intervals.length - 1);
          lastStageDay = event.day.start;
          dueTime = addDays(lastStageDay, intervals[stage]);
        }
      }
      const row = { id, dueAt: new Date(dueTime).toISOString(), stage, intervalDays: intervals[stage] };
      (dueTime <= currentTime ? due : upcoming).push(row);
    }
    const chronological = (left, right) => Date.parse(left.dueAt) - Date.parse(right.dueAt) || compareIds(left.id, right.id);
    due.sort(chronological);
    upcoming.sort(chronological);

    const trend = Array.from({ length: 7 }, (_, index) => {
      const date = dayOf(addDays(trendStart, index)).key;
      const firstAnswers = [...(daily.get(date)?.values() || [])];
      const correct = firstAnswers.filter(event => event.correct).length;
      return { date, answered: firstAnswers.length, correct, percent: percentage(correct, firstAnswers.length) };
    });
    const allCorrect = [...recent.values()].filter(event => event.correct).length;
    return {
      topics: topicRows,
      due,
      upcoming,
      trend,
      totals: {
        seen: seen.size,
        wrong: due.length + upcoming.length,
        due: due.length,
        attempts: attempts.length,
        percent: recent.size >= minimumSamples ? percentage(allCorrect, recent.size) : null,
      },
    };
  }

  root.HeatLearning = { dashboard };
})(typeof window === 'undefined' ? globalThis : window);

(function (root) {
  'use strict';

  const storageKey = 'heat-exam-progress-v2';
  const legacyStorageKey = 'heat-exam-progress-v1';
  const blueprint = [
    { type: 'single', points: 1, required: 28 },
    { type: 'single', points: 2, required: 19 },
    { type: 'multiple', points: 2, required: 5 },
    { type: 'single', points: 3, required: 8 },
  ];
  const examLength = 60;
  const fullExamTopics = Object.freeze([
    { id: 'foundations', required: 9 },
    { id: 'statistics', required: 16 },
    { id: 'real-gas', required: 4 },
    { id: 'first-law', required: 11 },
    { id: 'second-law', required: 11 },
    { id: 'transport', required: 5 },
    { id: 'interfaces', required: 2 },
    { id: 'phases', required: 2 },
  ].map(Object.freeze));
  // Columns follow blueprint: single/1, single/2, multiple/2, single/3.
  const fullExamPreferences = [
    [7, 2, 0, 0], [8, 6, 1, 1], [2, 1, 0, 1], [3, 4, 1, 3],
    [4, 3, 2, 2], [2, 2, 0, 1], [1, 0, 1, 0], [1, 1, 0, 0],
  ];
  const fullExamTopicLabels = [
    '温度、平衡态与理想气体', '分子运动与统计分布', '实际气体与临界现象',
    '热力学第一定律与典型过程', '热力学第二定律、熵与热机', '扩散、黏滞与热传导',
    '表面张力与毛细现象', '相平衡与相变',
  ];

  const validHalfScore = value => Number.isFinite(value) && Number.isInteger(value * 2);
  const validSourcePoints = value => validHalfScore(value) && value >= 1 && value <= 3;
  const validSourceType = type => type === 'single' || type === 'multiple';
  const suppliedAttempt = record => record.mode === 'past' && /^supply-[1-4]$/.test(record.paperId);

  function validateBank(bank) {
    if (!Array.isArray(bank) || bank.length === 0) {
      throw new Error('未能加载题库。');
    }
    const ids = new Set();
    for (const question of bank) {
      if (!question || typeof question.id !== 'string' || !question.id || ids.has(question.id)) {
        throw new Error('题库中有重复或无效的题目编号。');
      }
      const { id, type, points, stem, options, answer, image, optionImages } = question;
      if (!blueprint.some((group) => group.type === type && group.points === points)
          && !(question.paperOnly === true && question.archiveOnly === true
            && validSourceType(type) && validSourcePoints(points))) {
        throw new Error(`题目 ${id} 的题型或分值有误。`);
      }
      if (typeof stem !== 'string' || (!stem.trim() && !image)
          || !Array.isArray(options) || options.length < 2
          || !options.every((option) => typeof option === 'string')
          || (image !== undefined && typeof image !== 'string')
          || (optionImages !== undefined && (
            !Array.isArray(optionImages) || optionImages.length !== options.length
            || !optionImages.every((optionImage) => optionImage === null || typeof optionImage === 'string')
          ))) {
        throw new Error(`题目 ${id} 的题干或选项有误。`);
      }
      if (!Array.isArray(answer)
          || !answer.every((index) => Number.isInteger(index) && index >= 0 && index < options.length)
          || new Set(answer).size !== answer.length
          || (type === 'single' ? answer.length !== 1 : answer.length < 2)) {
        throw new Error(`题目 ${id} 的答案有误。`);
      }
      ids.add(id);
    }
    return bank;
  }

  function eligibleQuestions(bank, excludedIds) {
    const excluded = new Set(excludedIds);
    for (const question of bank) {
      if (question.archiveOnly === true && question.duplicateOf && excluded.has(question.id)) {
        excluded.add(question.duplicateOf);
      }
    }
    return bank.filter((question) => question.archiveOnly !== true && !excluded.has(question.id));
  }

  function eligibleGroups(bank, excludedIds) {
    const eligible = eligibleQuestions(bank, excludedIds);
    return blueprint.map((group) => ({
      ...group,
      questions: eligible.filter((question) => question.type === group.type && question.points === group.points),
    }));
  }

  function availability(bank, excludedIds = []) {
    return eligibleGroups(bank, excludedIds).map(({ questions, ...group }) => ({
      ...group,
      available: questions.length,
    }));
  }

  function shuffle(items) {
    const shuffled = items.slice();
    for (let index = shuffled.length - 1; index > 0; index--) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  function takeQuestions(questions, required, usedFamilies) {
    const distinct = [];
    const similar = [];
    for (const question of questions) {
      if (question.family && usedFamilies.has(question.family)) {
        similar.push(question);
      } else {
        distinct.push(question);
        if (question.family) usedFamilies.add(question.family);
        if (distinct.length === required) break;
      }
    }
    return [...distinct, ...similar.slice(0, required - distinct.length)];
  }

  function makeExam(bank, excludedIds = []) {
    const groups = eligibleGroups(bank, excludedIds);
    if (groups.some(({ questions, required }) => questions.length < required)) {
      throw new Error('剩余题目不足以按指定配额生成一套完整试卷。');
    }
    const usedFamilies = new Set();
    return shuffle(groups.flatMap(({ questions, required }) => takeQuestions(shuffle(questions), required, usedFamilies)));
  }

  function validSourceNumbers(numbers, count) {
    return Array.isArray(numbers) && numbers.length === count
      && numbers.every(number => Number.isSafeInteger(number) && number > 0 && number <= 10000)
      && new Set(numbers).size === numbers.length;
  }

  function validPaperTitle(title) {
    return typeof title === 'string' && title.trim().length > 0 && title.length <= 200;
  }

  function validPastTimeLimit(seconds) {
    return seconds === null || Number.isSafeInteger(seconds) && seconds > 0 && seconds <= 86400;
  }

  function preparePastPaper(bank, paper) {
    if (!paper || !validId(paper.id) || !validPaperTitle(paper.title)
        || !['exam', 'practice', 'supply'].includes(paper.kind) || !validPastTimeLimit(paper.timeLimitSeconds)
        || !Array.isArray(paper.items) || !Number.isInteger(paper.expectedCount)
        || paper.expectedCount < 1 || paper.expectedCount > 120 || paper.items.length !== paper.expectedCount
        || !Number.isInteger(paper.expectedMaxScore) || paper.expectedMaxScore < paper.expectedCount
        || paper.expectedMaxScore > paper.expectedCount * 3) {
      throw new Error('原卷目录信息无效，无法恢复试卷。');
    }
    const numbers = paper.items.map(item => item?.sourceNumber);
    const ids = paper.items.map(item => item?.questionId);
    const excluded = paper.excludedNumbers === undefined ? [] : paper.excludedNumbers;
    if (!validSourceNumbers(numbers, paper.expectedCount) || !ids.every(validId)
        || new Set(ids).size !== ids.length || !Array.isArray(excluded)
        || !validSourceNumbers(excluded, excluded.length)
        || excluded.some(number => numbers.includes(number))) {
      throw new Error('原卷题号或题目编号重复、缺失，或与不计分题冲突。');
    }
    if (!Array.isArray(bank)) throw new Error('题库未加载，无法恢复原卷。');
    const byId = new Map();
    for (const question of bank) {
      if (!question || !validId(question.id) || byId.has(question.id)) {
        throw new Error('题库含无效或重复编号，无法恢复原卷。');
      }
      byId.set(question.id, question);
    }
    const questions = paper.items.map(item => {
      const original = byId.get(item.questionId);
      if (!original) throw new Error(`原卷第 ${item.sourceNumber} 题缺失，无法完整恢复试卷。`);
      const type = item.type === undefined ? original.type : item.type;
      const points = item.points === undefined ? original.points : item.points;
      if (!blueprint.some(group => group.type === type && group.points === points)
          && !(paper.kind === 'supply' && original.paperOnly === true && original.archiveOnly === true
            && validSourceType(type) && validSourcePoints(points))) {
        throw new Error(`原卷第 ${item.sourceNumber} 题的题型或分值无效。`);
      }
      // A paper may contain archived duplicates. That flag only excludes them
      // from random draws; it must never remove an original paper's question.
      return { ...original, type, points,
        ...(Array.isArray(original.options) ? { options: original.options.slice() } : {}),
        ...(Array.isArray(original.answer) ? { answer: original.answer.slice() } : {}),
        ...(Array.isArray(original.optionImages) ? { optionImages: original.optionImages.slice() } : {}),
      };
    });
    validateBank(questions);
    const maxScore = questions.reduce((sum, question) => sum + question.points, 0);
    if (maxScore !== paper.expectedMaxScore) {
      throw new Error(`原卷分值不一致：目录记录 ${paper.expectedMaxScore} 分，题目合计 ${maxScore} 分。`);
    }
    return { questions, maxScore };
  }

  function validatePastPaper(bank, paper) {
    preparePastPaper(bank, paper);
    return paper;
  }

  function makePastPaper(bank, paper) {
    return preparePastPaper(bank, paper).questions;
  }

  function pastPaperAvailability(bank, paper) {
    try {
      const { questions, maxScore } = preparePastPaper(bank, paper);
      return { available: questions.length, required: paper.expectedCount, maxScore, feasible: true, message: '' };
    } catch (error) {
      const ids = new Set(Array.isArray(bank) ? bank.map(question => question?.id) : []);
      const available = Array.isArray(paper?.items) ? paper.items.filter(item => ids.has(item?.questionId)).length : 0;
      return { available, required: paper?.expectedCount ?? 0, maxScore: null, feasible: false, message: error.message };
    }
  }

  function weightedPlan(bank, topicById, excludedIds, randomize = false) {
    const topicIndices = new Map(fullExamTopics.map(({ id }, index) => [id, index]));
    const pools = fullExamTopics.map(() => blueprint.map(() => []));
    for (const question of eligibleQuestions(bank, excludedIds)) {
      const topic = topicById instanceof Map ? topicById.get(question.id) : topicById?.[question.id];
      const topicIndex = topicIndices.get(topic);
      const groupIndex = blueprint.findIndex(({ type, points }) => question.type === type && question.points === points);
      if (topicIndex !== undefined && groupIndex !== -1) pools[topicIndex][groupIndex].push(question);
    }
    const topics = fullExamTopics.map((topic, index) => ({
      ...topic, available: pools[index].reduce((sum, questions) => sum + questions.length, 0),
    }));
    const groups = blueprint.map((group, index) => ({
      ...group, available: pools.reduce((sum, row) => sum + row[index].length, 0),
    }));
    const groupLabel = ({ type, points }) => `${type === 'multiple' ? '多选' : '单选'}${points}分题`;
    const shortages = [
      ...topics.flatMap((topic, index) => topic.available < topic.required
        ? [`${fullExamTopicLabels[index]}需要${topic.required}道、剩余${topic.available}道`] : []),
      ...groups.flatMap(group => group.available < group.required
        ? [`${groupLabel(group)}需要${group.required}道、剩余${group.available}道`] : []),
    ];
    if (shortages.length) {
      return { topics, groups, feasible: false, message: `剩余题目不足：${shortages.join('；')}。`, cells: [] };
    }

    // Integral min-cost flow simultaneously enforces topic and scoring quotas.
    // Preferred cells cost zero; only candidates above their target cost one.
    // Reverse edges let later paths revise earlier choices instead of getting
    // stuck at a greedy assignment or relaxing either side's quota.
    const source = 0;
    const topicStart = 1;
    const groupStart = topicStart + topics.length;
    const sink = groupStart + groups.length;
    const graph = Array.from({ length: sink + 1 }, () => []);
    function addEdge(from, to, capacity, cost) {
      const forward = { to, reverse: graph[to].length, capacity, initial: capacity, cost };
      const backward = { to: from, reverse: graph[from].length, capacity: 0, initial: 0, cost: -cost };
      graph[from].push(forward);
      graph[to].push(backward);
      return forward;
    }
    const ordered = items => randomize ? shuffle(items) : items;
    const topicEdges = [];
    const groupEdges = [];
    for (const index of ordered(topics.map((_, index) => index))) {
      topicEdges[index] = addEdge(source, topicStart + index, topics[index].required, 0);
    }
    for (const index of ordered(groups.map((_, index) => index))) {
      groupEdges[index] = addEdge(groupStart + index, sink, groups[index].required, 0);
    }
    const cells = pools.flatMap((row, topicIndex) => row.map((questions, groupIndex) => ({
      topicIndex, groupIndex, questions, edges: [],
    })));
    for (const cell of ordered(cells)) {
      const { topicIndex, groupIndex, questions } = cell;
      const preferred = Math.min(questions.length, fullExamPreferences[topicIndex][groupIndex]);
      if (preferred) cell.edges.push(addEdge(topicStart + topicIndex, groupStart + groupIndex, preferred, 0));
      if (questions.length > preferred) {
        cell.edges.push(addEdge(topicStart + topicIndex, groupStart + groupIndex, questions.length - preferred, 1));
      }
    }
    let flow = 0;
    const vertexOrder = ordered(graph.map((_, index) => index));
    while (flow < examLength) {
      const distances = Array(graph.length).fill(Infinity);
      const previous = Array(graph.length).fill(null);
      distances[source] = 0;
      // The residual graph contains negative reverse costs. Bellman-Ford is
      // small and deterministic here (14 vertices), without heuristic limits.
      for (let pass = 1; pass < graph.length; pass++) {
        let changed = false;
        for (const from of vertexOrder) {
          if (!Number.isFinite(distances[from])) continue;
          for (const [index, edge] of graph[from].entries()) {
            if (edge.capacity <= 0 || distances[from] + edge.cost >= distances[edge.to]) continue;
            distances[edge.to] = distances[from] + edge.cost;
            previous[edge.to] = { from, index };
            changed = true;
          }
        }
        if (!changed) break;
      }
      if (!Number.isFinite(distances[sink])) break;
      let amount = examLength - flow;
      for (let to = sink; to !== source; to = previous[to].from) {
        const { from, index } = previous[to];
        amount = Math.min(amount, graph[from][index].capacity);
      }
      for (let to = sink; to !== source; to = previous[to].from) {
        const { from, index } = previous[to];
        const edge = graph[from][index];
        edge.capacity -= amount;
        graph[to][edge.reverse].capacity += amount;
      }
      flow += amount;
    }
    const feasible = flow === examLength;
    let message = '';
    if (!feasible) {
      const blockedTopics = topics.flatMap((_, index) => topicEdges[index].capacity > 0 ? [fullExamTopicLabels[index]] : []);
      const blockedGroups = groups.filter((_, index) => groupEdges[index].capacity > 0).map(groupLabel);
      message = `知识点与题型的组合分布不足，仍缺${examLength - flow}道；${blockedTopics.join('、')}与${blockedGroups.join('、')}无法同时满足配额。可调整跳过已做题设置或改用按知识点练习。`;
    }
    return {
      topics, groups, feasible, message,
      cells: cells.map(cell => ({ ...cell, required: cell.edges.reduce((sum, edge) => sum + edge.initial - edge.capacity, 0) })),
    };
  }

  function weightedAvailability(bank, topicById, excludedIds = []) {
    const { topics, groups, feasible, message } = weightedPlan(bank, topicById, excludedIds);
    return { topics, groups, feasible, message };
  }

  function makeWeightedExam(bank, topicById, excludedIds = []) {
    const plan = weightedPlan(bank, topicById, excludedIds, true);
    if (!plan.feasible) throw new Error(plan.message);
    const familyCount = cell => new Set(cell.questions.map(question => question.family || question.id)).size;
    const cells = shuffle(plan.cells.filter(({ required }) => required > 0));
    // Give cells with few distinct families first choice. Within each cell,
    // the existing selector prefers unused families before taking variants.
    cells.sort((left, right) => familyCount(left) / left.required - familyCount(right) / right.required);
    const usedFamilies = new Set();
    return shuffle(cells.flatMap(({ questions, required }) => takeQuestions(shuffle(questions), required, usedFamilies)));
  }

  function chapterGroups(bank, topicById, topicIds, excludedIds) {
    const groups = new Map(topicIds.map((id) => [id, []]));
    for (const question of eligibleQuestions(bank, excludedIds)) {
      groups.get(topicById[question.id])?.push(question);
    }
    return groups;
  }

  function chapterAvailability(bank, topicById, topicIds, excludedIds = []) {
    return Array.from(chapterGroups(bank, topicById, topicIds, excludedIds), ([id, questions]) => ({
      id, available: questions.length,
    }));
  }

  function makeChapterExam(bank, topicById, topicIds, count, excludedIds = []) {
    if (!validTopicIds(topicIds) || !Number.isInteger(count) || count < topicIds.length || count > examLength) {
      throw new Error('请选择知识点，题量须至少等于所选知识点数，且最多为 60 道。');
    }
    const groups = shuffle([...chapterGroups(bank, topicById, topicIds, excludedIds).values()]).map(shuffle);
    if (groups.some((questions) => !questions.length) || groups.flat().length < count) {
      throw new Error('所选知识点剩余题目不足。');
    }
    const usedFamilies = new Set();
    const first = groups.map((questions) => {
      const index = questions.findIndex((question) => !usedFamilies.has(question.family));
      const [question] = questions.splice(Math.max(0, index), 1);
      if (question.family) usedFamilies.add(question.family);
      return question;
    });
    if (first.length === count) return shuffle(first);
    const remainder = [];
    for (let index = 0; groups.some((questions) => index < questions.length); index++) {
      for (const questions of groups) {
        if (index < questions.length) remainder.push(questions[index]);
      }
    }
    return shuffle([...first, ...takeQuestions(remainder, count - first.length, usedFamilies)]);
  }

  function grade(exam, answersById) {
    const results = exam.map((question) => {
      const raw = answersById[question.id];
      const selected = Array.isArray(raw) ? [...new Set(raw)] : [];
      const correct = question.answer.slice();
      const validChoices = selected.every((index) => correct.includes(index));
      let score = 0;
      if (selected.length && validChoices && selected.length === correct.length) {
        score = question.points;
      } else if (selected.length && validChoices && question.type === 'multiple') {
        score = question.points / 2;
      }
      return { id: question.id, type: question.type, score, max: question.points, selected, correct };
    });
    return summarizeResults(results);
  }

  function summarizeResults(results) {
    const summary = { score: 0, maxScore: 0, full: 0, partial: 0, zero: 0, unanswered: 0, results: [] };
    for (const item of results) {
      const { selected, score, max } = item;
      let status = 'incorrect';
      if (!selected.length) {
        status = 'unanswered';
        summary.unanswered++;
      } else if (score === max) {
        status = 'correct';
        summary.full++;
      } else if (score > 0) {
        status = 'partial';
        summary.partial++;
      }
      if (!score) summary.zero++;
      summary.score += score;
      summary.maxScore += max;
      summary.results.push({ ...item, status });
    }
    return summary;
  }

  function emptyProgress() {
    return { answeredIds: [], attempts: [], draft: null, questionHistory: {} };
  }

  function validId(id) {
    return typeof id === 'string' && /^[A-Za-z0-9_-]{1,100}$/.test(id);
  }

  function validDate(date) {
    return typeof date === 'string' && Number.isFinite(Date.parse(date));
  }

  function validTopicIds(ids) {
    return Array.isArray(ids) && ids.length > 0
      && ids.every(validId) && new Set(ids).size === ids.length;
  }

  function validPaper(record, count) {
    if (record.review !== undefined && (record.review !== true || record.mode !== 'chapter')) return false;
    if (record.mode === undefined) return count === examLength;
    if (record.mode === 'past') {
      return Number.isInteger(count) && count > 0 && count <= 120
        && validId(record.paperId) && validPaperTitle(record.paperTitle)
        && validSourceNumbers(record.sourceNumbers, count) && validPastTimeLimit(record.timeLimitSeconds)
        && Number.isInteger(record.maxScore) && record.maxScore >= count && record.maxScore <= 3 * count;
    }
    return record.mode === 'chapter' && validTopicIds(record.topicIds)
      && Number.isInteger(count) && count >= record.topicIds.length && count <= examLength
      && Number.isInteger(record.maxScore) && record.maxScore >= count && record.maxScore <= 3 * count;
  }

  function chapterFields(record) {
    if (record.mode === 'past') {
      return { mode: record.mode, paperId: record.paperId, paperTitle: record.paperTitle,
        sourceNumbers: record.sourceNumbers.slice(), timeLimitSeconds: record.timeLimitSeconds,
        maxScore: record.maxScore };
    }
    return record.mode === 'chapter'
      ? { mode: record.mode, topicIds: record.topicIds.slice(), maxScore: record.maxScore, ...(record.review ? { review: true } : {}) }
      : {};
  }

  function validAttempt(attempt) {
    return attempt && validId(attempt.id) && validDate(attempt.date)
      && validPaper(attempt, attempt.total)
      && (suppliedAttempt(attempt) ? validHalfScore(attempt.score) : Number.isInteger(attempt.score)) && attempt.score >= 0
      && attempt.score <= (attempt.mode === 'chapter' || attempt.mode === 'past' ? attempt.maxScore : 100)
      && Number.isInteger(attempt.answered) && attempt.answered >= 0 && attempt.answered <= attempt.total;
  }

  function validOptionIndexes(selected) {
    return Array.isArray(selected)
      && selected.every((index) => Number.isInteger(index) && index >= 0 && index < 32);
  }

  function normalizeAttempt(attempt) {
    const { id, date, score, answered, total, elapsedSeconds, results } = attempt;
    const summary = { id, date, score, answered, total, ...chapterFields(attempt) };
    if (attempt.mode === undefined && elapsedSeconds === undefined && results === undefined) return summary;
    if (!Number.isSafeInteger(elapsedSeconds) || elapsedSeconds < 0
        || !Array.isArray(results) || results.length !== total) {
      throw new Error('备份中的试卷明细无效。');
    }
    const seen = new Set();
    const items = results.map((item) => {
      if (!item || !validId(item.id) || seen.has(item.id)
          || !validOptionIndexes(item.selected) || !validOptionIndexes(item.correct)
          || !item.correct.length || !(suppliedAttempt(attempt) ? validSourcePoints(item.max) : Number.isInteger(item.max) && item.max >= 1 && item.max <= 3)
          || (item.type !== undefined && !(suppliedAttempt(attempt) ? validSourceType(item.type) : blueprint.some(({ type, points }) => type === item.type && points === item.max)))
          || !(suppliedAttempt(attempt) ? validHalfScore(item.score) : Number.isInteger(item.score)) || item.score < 0 || item.score > item.max
          || (!item.selected.length && item.score > 0)) {
        throw new Error('备份中的试卷明细无效。');
      }
      seen.add(item.id);
      return {
        id: item.id, ...(item.type ? { type: item.type } : {}), score: item.score, max: item.max,
        selected: [...new Set(item.selected)], correct: [...new Set(item.correct)],
      };
    });
    const scored = summarizeResults(items);
    if (scored.score !== score || total - scored.unanswered !== answered
        || scored.maxScore !== (summary.maxScore ?? 100)) {
      throw new Error('备份中的试卷明细与成绩不一致。');
    }
    return { ...summary, elapsedSeconds, results: items };
  }

  function normalizeQuestionHistory(history) {
    if (history === undefined) return {};
    if (!history || typeof history !== 'object' || Array.isArray(history)) {
      throw new Error('备份中的已做题记录无效。');
    }
    return Object.fromEntries(Object.entries(history).map(([id, item]) => {
      if (!validId(id) || !item || !validOptionIndexes(item.selected) || !item.selected.length
          || !validDate(item.date) || !(/^supply-[1-4]-\d+$/.test(id) ? validSourcePoints(item.max) : Number.isInteger(item.max) && item.max >= 1 && item.max <= 3)
          || !(/^supply-[1-4]-\d+$/.test(id) ? validHalfScore(item.score) : Number.isInteger(item.score)) || item.score < 0 || item.score > item.max
          || typeof item.hadMistake !== 'boolean'
          || (item.wrongUpdatedAt !== undefined && !validDate(item.wrongUpdatedAt))) {
        throw new Error('备份中的已做题记录无效。');
      }
      const { selected, score, max, date, hadMistake, wrongUpdatedAt } = item;
      const normalized = { selected: [...new Set(selected)], score, max, date, hadMistake };
      if (wrongUpdatedAt) normalized.wrongUpdatedAt = wrongUpdatedAt;
      else normalized.hadMistake = hadMistake || score < max;
      return [id, normalized];
    }));
  }

  function wrongUpdate(record) {
    if (!record) return null;
    if (record.wrongUpdatedAt) return { date: record.wrongUpdatedAt, member: record.hadMistake };
    if (record.hadMistake) return { date: record.date, member: true };
    return null;
  }

  function nextWrongUpdate(date, previous) {
    const previousDate = wrongUpdate(previous)?.date;
    const previousTime = Date.parse(previousDate);
    return previousTime >= Date.parse(date) ? new Date(previousTime + 1).toISOString() : date;
  }

  function removeWrongQuestion(progress, id, date = new Date().toISOString()) {
    const history = progress.questionHistory ?? {};
    const previous = Object.hasOwn(history, id) ? history[id] : null;
    if (!previous?.hadMistake) return progress;
    return {
      ...progress,
      questionHistory: {
        ...history,
        [id]: { ...previous, hadMistake: false, wrongUpdatedAt: nextWrongUpdate(date, previous) },
      },
    };
  }

  function addWrongQuestion(progress, id, date = new Date().toISOString()) {
    const history = progress.questionHistory ?? {};
    const previous = Object.hasOwn(history, id) ? history[id] : null;
    if (!previous || previous.hadMistake) return progress;
    return {
      ...progress,
      questionHistory: {
        ...history,
        [id]: { ...previous, hadMistake: true, wrongUpdatedAt: nextWrongUpdate(date, previous) },
      },
    };
  }

  function recordSubmission(progress, results, date) {
    const history = new Map(Object.entries(progress.questionHistory ?? {}));
    const answered = new Set(progress.answeredIds);
    for (const { id, selected, score, max } of results) {
      if (!selected.length) continue;
      const previous = history.get(id);
      const current = { selected, score, max, date, hadMistake: score < max };
      if (current.hadMistake) current.wrongUpdatedAt = nextWrongUpdate(date, previous);
      history.set(id, mergeQuestionRecord(current, previous));
      answered.add(id);
    }
    return { ...progress, answeredIds: [...answered], questionHistory: Object.fromEntries(history) };
  }

  function mergeQuestionRecord(current, imported) {
    if (!current || !imported) return current ?? imported;
    const latest = Date.parse(imported.date) > Date.parse(current.date) ? imported : current;
    const updates = [wrongUpdate(current), wrongUpdate(imported)].filter(Boolean);
    const review = updates.sort((left, right) =>
      Date.parse(right.date) - Date.parse(left.date) || Number(left.member) - Number(right.member)
    )[0];
    return review ? { ...latest, hadMistake: review.member, wrongUpdatedAt: review.date } : latest;
  }

  function normalizeDraft(draft) {
    if (draft === null || draft === undefined) return null;
    const { questionIds, answers, position, startedAt } = draft;
    if (!Array.isArray(questionIds) || !validPaper(draft, questionIds.length)
        || !questionIds.every(validId) || new Set(questionIds).size !== questionIds.length
        || !answers || typeof answers !== 'object' || Array.isArray(answers)
        || !Number.isInteger(position) || position < 0 || position >= questionIds.length
        || !validDate(startedAt)) {
      throw new Error('记录中的未交卷内容无效。');
    }
    const normalizedAnswers = Object.create(null);
    for (const [id, selected] of Object.entries(answers)) {
      if (!questionIds.includes(id) || !validOptionIndexes(selected)) {
        throw new Error('记录中的答题选项无效。');
      }
      normalizedAnswers[id] = [...new Set(selected)];
    }
    const timing = {};
    if (draft.pausedAt !== undefined) {
      if (draft.pausedAt !== null && (!validDate(draft.pausedAt)
          || Date.parse(draft.pausedAt) < Date.parse(startedAt))) {
        throw new Error('记录中的暂停计时无效。');
      }
      timing.pausedAt = draft.pausedAt;
    }
    if (draft.pausedMilliseconds !== undefined) {
      if (!Number.isSafeInteger(draft.pausedMilliseconds) || draft.pausedMilliseconds < 0) {
        throw new Error('记录中的暂停计时无效。');
      }
      timing.pausedMilliseconds = draft.pausedMilliseconds;
    }
    return { questionIds, answers: normalizedAnswers, position, startedAt, ...chapterFields(draft), ...timing };
  }

  function draftElapsedSeconds(draft, now = Date.now()) {
    if (!draft) return 0;
    const start = Date.parse(draft.startedAt);
    const end = draft.pausedAt ? Date.parse(draft.pausedAt) : now;
    const paused = draft.pausedMilliseconds ?? 0;
    return Number.isFinite(start) && Number.isFinite(end)
      ? Math.max(0, Math.floor((end - start - paused) / 1000)) : 0;
  }

  function pauseDraft(draft, now = Date.now()) {
    if (!draft || draft.pausedAt) return draft;
    return { ...draft, pausedAt: new Date(Math.max(now, Date.parse(draft.startedAt))).toISOString(),
      pausedMilliseconds: draft.pausedMilliseconds ?? 0 };
  }

  function resumeDraft(draft, now = Date.now()) {
    if (!draft?.pausedAt) return draft;
    const paused = Math.max(0, now - Date.parse(draft.pausedAt));
    return { ...draft, pausedAt: null,
      pausedMilliseconds: Math.min(Number.MAX_SAFE_INTEGER, (draft.pausedMilliseconds ?? 0) + paused) };
  }

  function parseBackup(text) {
    let record;
    try {
      record = JSON.parse(text);
    } catch {
      throw new Error('无法读取记录文件，请选择导出的 JSON 备份。');
    }
    if (!record || record.version !== 1 || !Array.isArray(record.answeredIds)
        || !record.answeredIds.every(validId) || !Array.isArray(record.attempts)
        || !record.attempts.every(validAttempt)
        || (record.resetId !== undefined && !validId(record.resetId))) {
      throw new Error('备份格式有误或版本不受支持。');
    }
    const attempts = new Map();
    for (const entry of record.attempts.map(normalizeAttempt)) {
      if (entry.results || !attempts.get(entry.id)?.results) attempts.set(entry.id, entry);
    }
    const questionHistory = normalizeQuestionHistory(record.questionHistory);
    return {
      answeredIds: [...new Set([...record.answeredIds, ...Object.keys(questionHistory)])],
      attempts: [...attempts.values()],
      draft: normalizeDraft(record.draft),
      questionHistory,
      ...(record.resetId ? { resetId: record.resetId } : {}),
    };
  }

  function loadProgress(storage) {
    const text = storage.getItem(storageKey) ?? storage.getItem(legacyStorageKey);
    return text === null ? emptyProgress() : parseBackup(text);
  }

  function saveProgress(storage, progress) {
    storage.setItem(storageKey, JSON.stringify({ version: 1, ...progress }));
  }

  function clearProgress(storage) {
    const resetId = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const progress = { ...emptyProgress(), resetId };
    if (storage) {
      saveProgress(storage, progress);
      storage.removeItem(legacyStorageKey);
    }
    return progress;
  }

  function syncProgress(current, saved) {
    if (current.resetId !== saved.resetId) return saved;
    return { ...mergeProgress(current, saved), draft: current.draft };
  }

  function mergeProgress(current, imported) {
    const byId = new Map();
    for (const attempt of [...imported.attempts, ...current.attempts]) {
      if (attempt.results || !byId.get(attempt.id)?.results) byId.set(attempt.id, attempt);
    }
    const history = new Map(Object.entries(imported.questionHistory ?? {}));
    for (const [id, entry] of Object.entries(current.questionHistory ?? {})) {
      history.set(id, mergeQuestionRecord(entry, history.get(id)));
    }
    return {
      answeredIds: [...new Set([...current.answeredIds, ...imported.answeredIds, ...history.keys()])],
      attempts: [...byId.values()].sort((left, right) => Date.parse(right.date) - Date.parse(left.date)),
      draft: current.draft ?? imported.draft,
      questionHistory: Object.fromEntries(history),
      ...(current.resetId ? { resetId: current.resetId } : {}),
    };
  }

  root.HeatExam = {
    validateBank, availability, makeExam, grade, loadProgress, saveProgress, parseBackup, mergeProgress,
    fullExamTopics, weightedAvailability, makeWeightedExam,
    makePastPaper, validatePastPaper, pastPaperAvailability,
    recordSubmission, clearProgress, syncProgress, removeWrongQuestion, addWrongQuestion, summarizeResults,
    chapterAvailability, makeChapterExam,
    draftElapsedSeconds, pauseDraft, resumeDraft,
  };
})(typeof window === 'undefined' ? globalThis : window);

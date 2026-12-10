(function (root) {
  'use strict';

  function create({ view, bank, topics, topicById, getProgress, onEnter, actions }) {
    const byId = new Map(bank.map(q => [q.id, q]));
    const labels = new Map(topics.map(t => [t.id, t.label]));
    const shortLabels = ['温度与气体状态', '分子运动与统计', '实际气体与临界', '第一定律与过程', '第二定律与熵', '输运过程', '表面张力与毛细', '相平衡与相变'];
    const date = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });
    const dueDate = new Intl.DateTimeFormat('zh-CN', { month: 'short', day: 'numeric' });
    let queueLimit = 20;
    const node = (tag, className, text) => {
      const n = document.createElement(tag);
      if (className) n.className = className;
      if (text !== undefined) n.textContent = text;
      return n;
    };
    const button = (text, style, callback) => {
      const n = node('button', 'button ' + style, text);
      n.type = 'button'; n.addEventListener('click', callback); return n;
    };
    const math = (parent, text) => root.HeatMath?.append ? root.HeatMath.append(parent, text) : parent.append(document.createTextNode(text));
    const data = () => root.HeatLearning.dashboard(getProgress(), bank, topicById, topics);
    function enter(section, label) {
      onEnter(section, label);
      view.replaceChildren();
      window.scrollTo(0, 0);
    }
    function heading(title, description) {
      const h = node('section', 'page-heading dashboard-heading');
      const copy = node('div');
      const titleNode = node('h1', '', title);
      titleNode.tabIndex = -1;
      copy.append(node('p', 'eyebrow', 'THERMAL STUDY / 热学学习台'), titleNode, node('p', 'panel-copy', description));
      h.append(copy, node('span', 'date-pill', date.format(new Date())));
      view.append(h); return titleNode;
    }
    function card(title, description) {
      const p = node('section', 'panel learning-card');
      p.append(node('h2', '', title));
      if (description) p.append(node('p', 'panel-copy', description));
      return p;
    }
    function topicGrid(stats, detailed) {
      const grid = node('div', 'mastery-grid');
      for (const [i, t] of stats.topics.entries()) {
        const control = node('button', 'topic-card');
        control.type = 'button';
        control.dataset.topic = t.id;
        control.addEventListener('click', () => actions.practiceTopics([t.id]));
        control.append(node('h3', '', shortLabels[i] || t.label));
        const state = node('div', 'topic-state');
        state.append(node('strong', t.percent === null ? 'empty-value' : '', t.percent === null ? (t.seen ? '数据不足' : '还没开始') : t.percent + '%'), node('span', 'topic-status ' + (t.percent !== null && t.percent < 60 ? 'low' : ''), t.status));
        const track = node('div', 'mastery-track');
        const fill = node('span');
        fill.style.width = (t.percent ?? 0) + '%'; track.append(fill);
        control.append(state, track, node('p', 'topic-meta', `近期 ${t.samples} 道独立题 · 已练 ${t.seen} / ${t.available} 题`));
        if (detailed) control.append(node('p', 'topic-detail', topics[i]?.description || t.label), node('span', 'practice-link', '练习这个知识点'));
        grid.append(control);
      }
      return grid;
    }
    function reviewSnippet(entry, future = false) {
      const q = byId.get(entry.id);
      const li = node('li', 'review-preview');
      li.append(node('p', 'review-category', labels.get(topicById[entry.id]) || '错题复习'));
      const title = node('div', 'review-title'); math(title, q.stem);
      li.append(title, node('p', 'topic-meta', `${future ? dueDate.format(new Date(entry.dueAt)) + ' 到期' : '已到复习时间'} · ${entry.intervalDays} 天间隔`));
      return li;
    }
    function updateBadge(stats) {
      const badge = document.getElementById('review-count');
      if (badge) { badge.textContent = stats.totals.due; badge.hidden = !stats.totals.due; }
    }
    function showOverview(focus = true) {
      enter('overview', '学习概览');
      const stats = data(); updateBadge(stats);
      const title = heading('把热学，一点点学明白。', '从一次练习、一组错题开始，找到接下来要巩固的知识点。');
      const top = node('div', 'overview-row');
      const focusCard = node('section', 'study-focus');
      focusCard.append(node('p', 'focus-label', stats.totals.due ? '今日复习' : '准备下一次进步'), node('h2', '', stats.totals.due ? '上次的错题，到回顾的时候了。' : '先练一套，找到需要巩固的知识点。'), node('p', 'focus-copy', stats.totals.due ? '先独立作答，再看解析。答稳之后，下一次复习会间隔更久。' : '完整模拟期末节奏，也可以按知识点安排一小段练习。'));
      const metrics = node('div', 'focus-metrics');
      for (const [value, label] of [[stats.totals.due, '题今日到期'], [stats.totals.seen, '道题已练习'], [bank.filter(q => !q.archiveOnly).length, '道可抽题目']]) {
        const item = node('div'); item.append(node('strong', '', value), node('span', '', label)); metrics.append(item);
      }
      const buttons = node('div', 'button-row');
      buttons.append(button(stats.totals.due ? '开始今日复习' : '开始模拟与练习', 'primary', stats.totals.due ? () => showReview() : actions.setup), button('按薄弱点练习', 'focus-secondary', () => showMastery()));
      buttons.append(button('练习往年真题', 'focus-secondary', actions.past));
      if (getProgress().draft) buttons.append(button('继续上次作答', 'focus-secondary', actions.resume));
      focusCard.append(metrics, buttons);
      const trend = card('近期学习表现', '最近 7 天，每题每天首次作答的全对率。');
      trend.classList.add('trend-card');
      const total = stats.trend.reduce((sum, d) => sum + d.answered, 0);
      const full = stats.trend.reduce((sum, d) => sum + d.correct, 0);
      trend.append(node('strong', 'trend-value', total ? Math.round(full / total * 100) + '%' : '尚无记录'));
      const bars = node('div', 'trend-bars');
      bars.setAttribute('aria-label', '最近七天全对率');
      for (const d of stats.trend) {
        const col = node('div', 'trend-column');
        const bar = node('div', 'trend-bar');
        bar.style.setProperty('--value', (d.percent ?? 0) + '%');
        bar.title = `${d.date}：${d.answered ? d.percent + '%，共 ' + d.answered + ' 题' : '未练习'}`;
        col.append(node('span', 'trend-number', d.answered ? d.percent + '%' : '—'), bar, node('span', 'trend-date', d.date.slice(5).replace('-', '/'))); bars.append(col);
      }
      trend.append(bars, node('p', 'topic-meta', total ? `七天共 ${total} 次独立首答，部分得分不计为全对。` : '交卷后会出现真实的学习趋势。'));
      top.append(focusCard, trend); view.append(top);
      const middle = node('div', 'learning-row');
      const mastery = card('知识点掌握度', '点击知识点即可组卷。少于 5 道独立题时，暂不评估。');
      mastery.append(topicGrid(stats, false), button('查看详细掌握度', 'secondary', () => showMastery()));
      const side = node('div', 'dashboard-side');
      const review = card('待复习卡片', '错题保留在本地，按到期时间安排。');
      const entries = stats.due.slice(0, 3).concat(stats.upcoming.slice(0, Math.max(0, 3 - stats.due.length)));
      if (entries.length) {
        const list = node('ul', 'review-previews');
        for (const entry of entries) list.append(reviewSnippet(entry, !stats.due.includes(entry)));
        review.append(list);
      } else review.append(node('p', 'empty-learning', '这里暂时没有待复习的题。完成练习后，答错或部分得分的题会进入复习安排。'));
      review.append(button('查看复习安排', 'secondary', () => showReview()));
      const physics = card('用物理图像串起公式', '准静态膨胀时，图线下面的面积对应气体做的体积功。');
      physics.classList.add('physics-card');
      physics.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 300 160" role="img" aria-label="压强体积图：膨胀过程下方的面积表示正功"><path d="M35 20V130H280" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M65 45Q130 48 245 105V130H65Z" fill="#dbf1ec"/><path d="M65 45Q130 48 245 105" fill="none" stroke="#168377" stroke-width="3"/><g fill="currentColor" font-size="16"><text x="16" y="24">p</text><text x="281" y="151">V</text><text x="119" y="106">W = ∫ p dV</text></g></svg>');
      side.append(review, physics); middle.append(mastery, side); view.append(middle);
      const books = card('从教材原题出发', '新增题目保留教材、原题号和页码；题干与公式重新排版。');
      const bookGrid = node('div', 'book-grid');
      for (const [id, name, initial] of [['chang', '常树人《热学》', '常'], ['song', '宋锋等《热学》', '宋']]) {
        const count = bank.filter(q => q.bookSource?.book === id).length;
        const book = node('div', 'book-card');
        const copy = node('div'); copy.append(node('h3', '', name), node('p', 'panel-copy', `${count} 道原题转化 · 来源可回查`));
        book.append(node('span', 'book-cover ' + id, initial), copy, button('查阅题目', 'secondary compact', () => actions.book(id))); bookGrid.append(book);
      }
      books.append(bookGrid); view.append(books);
      if (focus) title.focus({ preventScroll: true });
    }
    function showMastery(focus = true) {
      enter('mastery', '知识点掌握度');
      const stats = data(); updateBadge(stats);
      const title = heading('找到薄弱处，练得更有针对性。', '近期表现与练习覆盖率分开显示，避免把题量当成掌握程度。');
      const panel = card('八个知识点，一条复习主线', '评估使用近 30 天记录：每题每天首次作答，再取该题最近一天。重复刷同一题不会增加独立样本数。');
      panel.append(topicGrid(stats, true));
      panel.append(node('p', 'mastery-note', '全对率用于安排复习，不是考试分数预测。未答题不参与全对率；部分得分计为未全对。旧版仅有成绩摘要的记录不纳入评估。'));
      const weak = stats.topics.filter(t => t.percent !== null && t.percent < 75).sort((a, b) => a.percent - b.percent).slice(0, 3);
      if (weak.length) panel.append(button('练习最需要巩固的知识点', 'primary', () => actions.practiceTopics(weak.map(t => t.id))));
      else panel.append(button('选择知识点开始练习', 'primary', actions.setup));
      view.append(panel); if (focus) title.focus({ preventScroll: true });
    }
    function showReview(focus = true) {
      enter('review', '今日复习');
      const stats = data(); updateBadge(stats);
      const title = heading('隔一段时间，再独立答一次。', '到期错题优先。练习不强制限时，交卷后更新复习安排。');
      const panel = card(`今日到期 ${stats.due.length} 题`, '答错或部分得分后从 1 天开始；到期后跨日答对，依次安排 3、7、14、30 天。提前做和同日重做不会推进阶段。');
      const controls = node('div', 'review-controls');
      const label = node('label', '', '本次最多复习 ');
      const select = node('select'); select.id = 'review-limit'; select.setAttribute('aria-label', '本次最多复习题数');
      for (const count of [10, 20, 40, 60]) { const option = node('option', '', count + ' 题'); option.value = count; option.selected = count === queueLimit; select.append(option); }
      select.addEventListener('change', () => { queueLimit = Number(select.value); showReview(false); });
      label.append(select);
      const start = button('开始到期错题复习', 'primary', () => actions.startReview(data().due.slice(0, queueLimit).map(e => e.id)));
      start.disabled = !stats.due.length;
      controls.append(label, start, button('打开完整错题库', 'secondary', actions.wrong)); panel.append(controls);
      if (!stats.due.length) panel.append(node('p', 'empty-learning', stats.upcoming.length ? '今天的到期题已完成，可以按计划休息，也可以回到题库练习。' : '暂时没有到期错题。新错题通常从次日开始复习；旧版缺少过程明细的错题会先安排一次确认。'));
      if (stats.due.length) {
        const list = node('ul', 'review-previews review-queue');
        for (const entry of stats.due.slice(0, queueLimit)) list.append(reviewSnippet(entry));
        panel.append(list, node('p', 'topic-meta', `本次将抽取最早到期的 ${Math.min(queueLimit, stats.due.length)} 题。不会因为「跳过做过的题」而排除复习题。`));
      }
      view.append(panel);
      if (stats.upcoming.length) {
        const future = card(`后续安排 · ${stats.upcoming.length} 题`, '以下显示最近到期的 12 题。移出错题库会同时取消该题的复习安排。');
        const list = node('ul', 'review-previews review-queue');
        for (const entry of stats.upcoming.slice(0, 12)) list.append(reviewSnippet(entry, true));
        future.append(list); view.append(future);
      }
      if (focus) title.focus({ preventScroll: true });
    }
    return { showOverview, showMastery, showReview, updateBadge: () => updateBadge(data()) };
  }
  root.HeatDashboard = { create };
})(typeof window === 'undefined' ? globalThis : window);

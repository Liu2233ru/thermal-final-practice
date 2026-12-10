(function (root) {
  'use strict';

  const preparationLimit = 30000;
  const examLimit = 100 * 60;
  const assetBase = new URL('.', root.document.currentScript?.src || root.document.baseURI).href;
  const resultLabels = { correct: '全对', partial: '部分得分', incorrect: '答错', unanswered: '未作答' };
  const letter = (index) => String.fromCharCode(65 + index);

  function clock(value) {
    if (!Number.isSafeInteger(value) || value < 0) return '未记录';
    const parts = [Math.floor(value / 3600), Math.floor(value / 60) % 60, value % 60];
    return parts.map((part) => String(part).padStart(2, '0')).join(':');
  }

  function choices(indexes) {
    return Array.isArray(indexes) && indexes.length ? indexes.map(letter).join('、') : '未作答';
  }

  function typeName(type) {
    return type === 'multiple' ? '多选题' : type === 'single' ? '单选题' : '题型未记录';
  }

  function withTimeout(promise, message) {
    let timer;
    return Promise.race([
      promise,
      new Promise((_, reject) => { timer = root.setTimeout(() => reject(new Error(message)), preparationLimit); }),
    ]).finally(() => root.clearTimeout(timer));
  }

  function questionMap(questions) {
    return Array.isArray(questions) ? new Map(questions.map((question) => [question.id, question])) : questions;
  }

  function questionSources(question) {
    return [...new Set([question, ...(question.sourceAliases || [])]
      .filter((item) => typeof item?.source === 'string' && item.source)
      .map((item) => item.source + (Number.isInteger(item.sourceNumber) ? ` · 第 ${item.sourceNumber} 题` : '')))];
  }

  function open(attempt, settings = {}) {
    const notifyError = (message) => {
      if (typeof settings.onError === 'function') {
        try { settings.onError(message); } catch (error) { root.console?.error(error); }
      }
    };
    if (!attempt || !Number.isFinite(Date.parse(attempt.date))) {
      notifyError('这份试卷记录无效，无法导出 PDF。');
      return null;
    }

    // Keep opening in the original click handler, before any asynchronous work.
    let preview;
    try { preview = root.open('', '_blank'); } catch (error) {
      notifyError('浏览器无法打开导出预览。请允许本站弹出窗口后重试。');
      return null;
    }
    if (!preview) {
      notifyError('浏览器拦截了导出预览。请允许本站弹出窗口后，再点击“导出 PDF”。');
      return null;
    }

    try {
      preview.opener = null;
      const doc = preview.document;
      doc.open();
      // This shell is constant: all question and record data are inserted as DOM text.
      doc.write('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head><body></body></html>');
      doc.close();

      const node = (tag, className, text) => {
        const element = doc.createElement(tag);
        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;
        return element;
      };
      const data = {
        ...attempt,
        topicIds: attempt.topicIds?.slice(),
        sourceNumbers: attempt.sourceNumbers?.slice(),
        results: attempt.results?.map((item) => ({ ...item, selected: item.selected.slice(), correct: item.correct.slice() })),
      };
      const answeredCount = data.results?.filter((item) => item.selected.length > 0).length;
      const questions = questionMap(settings.questions);
      const date = new Date(data.date);
      const dateLabel = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
      const pad = (part) => String(part).padStart(2, '0');
      doc.title = `热学试卷-${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
      doc.body.dataset.ready = 'false';

      const guard = node('style');
      guard.textContent = '[hidden]{display:none!important}.pdf-print-warning{display:none}@media print{.pdf-toolbar{display:none!important}body[data-ready="false"] .pdf-paper{display:none!important}body[data-ready="false"] .pdf-print-warning{display:block!important}}';
      doc.head.append(guard);

      const toolbar = node('header', 'pdf-toolbar');
      const toolbarInner = node('div', 'pdf-toolbar-inner');
      const toolbarText = node('div', 'pdf-toolbar-copy');
      const status = node('p', 'pdf-export-status');
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      toolbarText.append(node('h1', '', '试卷导出'), node('p', 'pdf-export-help', '在打印窗口将目标设为“另存为 PDF”，即可保存本次答题记录。'), status);
      const actions = node('div', 'pdf-toolbar-actions');
      const printButton = node('button', 'pdf-button pdf-button-primary', '保存为 PDF / 打印');
      printButton.type = 'button';
      printButton.disabled = true;
      const retryButton = node('button', 'pdf-button', '重新准备');
      retryButton.type = 'button';
      retryButton.hidden = true;
      const closeButton = node('button', 'pdf-button', '关闭预览');
      closeButton.type = 'button';
      closeButton.addEventListener('click', () => preview.close());
      actions.append(printButton, retryButton, closeButton);
      toolbarInner.append(toolbarText, actions);
      toolbar.append(toolbarInner);
      const paper = node('main', 'pdf-paper');
      paper.setAttribute('aria-busy', 'true');
      const printWarning = node('p', 'pdf-print-warning', '试卷尚未准备完成。请返回预览页，等待题目、公式和图片加载成功后，再保存 PDF。');
      doc.body.append(toolbar, paper, printWarning);

      let generation = 0;
      let ready = false;
      let preparing = false;
      let styles = [];

      const appendMath = (target, text) => {
        const content = typeof text === 'string' ? text : '';
        if (/\\[([]/.test(content) && (typeof root.HeatMath?.append !== 'function' || typeof root.katex?.render !== 'function')) {
          throw new Error('公式排版组件尚未载入，请刷新原网页后重新导出。');
        }
        if (root.HeatMath?.append) root.HeatMath.append(target, content);
        else target.append(doc.createTextNode(content));
      };

      function loadStyle(path) {
        return new Promise((resolve, reject) => {
          const link = node('link');
          link.rel = 'stylesheet';
          link.href = new URL(path, assetBase).href;
          link.addEventListener('load', resolve, { once: true });
          link.addEventListener('error', () => reject(new Error('导出样式加载失败，请检查网络后点击“重新准备”。')), { once: true });
          styles.push(link);
          doc.head.append(link);
        });
      }

      function addImage(holder, source, pack, alt, imageTasks) {
        const figure = node('figure', 'pdf-image');
        const image = node('img');
        image.alt = alt;
        figure.append(image);
        holder.append(figure);
        const task = (async () => {
          if (!root.HeatAssets?.resolve) throw new Error('图片加载组件尚未就绪，请刷新原网页后重新导出。');
          const resolved = await root.HeatAssets.resolve(source, pack);
          if (typeof resolved !== 'string' || !resolved) throw new Error(`${alt}缺失，请重新准备试卷。`);
          await new Promise((resolve, reject) => {
            const cleanup = () => { image.onload = null; image.onerror = null; };
            image.onload = () => { cleanup(); resolve(); };
            image.onerror = () => { cleanup(); reject(new Error(`${alt}加载失败，请检查网络后重新准备。`)); };
            image.src = new URL(resolved, assetBase).href;
            if (image.complete && image.naturalWidth > 0) { cleanup(); resolve(); }
          });
          if (typeof image.decode === 'function') await image.decode();
          if (!image.naturalWidth) throw new Error(`${alt}未能正常显示，请重新准备试卷。`);
        })();
        // Rendering another question may fail before the aggregate await is attached.
        task.catch(() => {});
        imageTasks.push(task);
      }

      function metric(list, title, text) {
        const item = node('div', 'pdf-metric');
        item.append(node('dt', '', title), node('dd', '', text));
        list.append(item);
      }

      function buildHeader() {
        const header = node('header', 'pdf-paper-header');
        header.append(node('p', 'pdf-eyebrow', '热学期末模拟 · 作答归档'), node('h1', '', '试卷与答题记录'));
        header.append(node('p', 'pdf-paper-scope', settings.label || (data.mode === 'past' ? `原卷练习 · ${data.paperTitle}` : data.mode === 'chapter' ? '知识点练习' : '模拟考试')));
        header.append(node('p', 'pdf-date', `交卷时间：${dateLabel}`));
        const list = node('dl', 'pdf-metrics');
        metric(list, '成绩', `${data.score} / ${data.maxScore ?? 100} 分`);
        metric(list, '实际用时', clock(data.elapsedSeconds));
        metric(list, '已作答', `${data.answered} / ${data.total} 题`);
        const limit = data.mode === 'chapter' ? null : data.mode === 'past' ? data.timeLimitSeconds : examLimit;
        metric(list, '考试限时', limit === null ? '不限时' : `${Math.round(limit / 60)} 分钟`);
        header.append(list);
        if (data.results) {
          header.append(node('p', 'pdf-export-scope', `仅导出已作答 ${answeredCount} 题；题号沿用原卷，成绩、满分和用时按原卷记录保留。`));
        }
        if (limit !== null && data.elapsedSeconds > limit) {
          const overtime = data.elapsedSeconds - limit;
          header.append(node('p', 'pdf-overtime', `已超时 ${Math.floor(overtime / 60)} 分 ${String(overtime % 60).padStart(2, '0')} 秒；以上成绩按实际交卷记录保留。`));
        }
        paper.append(header);
      }

      function buildAnalysis(items) {
        const summarize = settings.summarize || root.HeatExam?.summarizeResults;
        if (typeof summarize !== 'function') throw new Error('试卷分析组件尚未就绪，请刷新原网页后重新导出。');
        const summary = summarize(items);
        const section = node('section', 'pdf-analysis');
        section.append(node('h2', '', '原卷概览'));
        const incorrect = summary.results.filter((item) => item.status === 'incorrect').length;
        section.append(node('p', 'pdf-score-counts', `全对 ${summary.full} 题 · 部分得分 ${summary.partial} 题 · 答错 ${incorrect} 题 · 未作答 ${summary.unanswered} 题`));
        const table = node('table', 'pdf-analysis-table');
        const caption = node('caption', 'pdf-visually-hidden', '按题型汇总得分');
        const head = node('thead');
        const headRow = node('tr');
        for (const label of ['题型', '题数', '得分', '满分']) {
          const cell = node('th', '', label);
          cell.scope = 'col';
          headRow.append(cell);
        }
        head.append(headRow);
        const body = node('tbody');
        const groups = new Map();
        for (const item of items) {
          const type = item.type || questions?.get(item.id)?.type;
          if (!groups.has(type)) groups.set(type, []);
          groups.get(type).push(item);
        }
        for (const [type, group] of groups) {
          const row = node('tr');
          const heading = node('th', '', typeName(type));
          heading.scope = 'row';
          row.append(heading, node('td', '', String(group.length)), node('td', '', String(group.reduce((sum, item) => sum + item.score, 0))), node('td', '', String(group.reduce((sum, item) => sum + item.max, 0))));
          body.append(row);
        }
        table.append(caption, head, body);
        section.append(table);
        for (const [label, match] of [
          ['错题及部分得分题号', (item) => item.status === 'incorrect' || item.status === 'partial'],
          ['未作答题号', (item) => item.status === 'unanswered'],
        ]) {
          const numbers = summary.results.flatMap((item, index) => match(item) ? [data.mode === 'past' ? data.sourceNumbers[index] : index + 1] : []);
          section.append(node('p', 'pdf-question-index', `${label}：${numbers.join('、') || '无'}`));
        }
        paper.append(section);
        return summary.results;
      }

      function buildQuestion(item, index, imageTasks) {
        const question = questions?.get(item.id);
        const section = node('section', 'pdf-question');
        const heading = node('div', 'pdf-question-heading');
        const number = data.mode === 'past' ? data.sourceNumbers[index] : index + 1;
        heading.append(node('h3', '', `${data.mode === 'past' ? '原卷' : ''}第 ${number} 题`), node('p', '', `${typeName(item.type || question?.type)} · ${item.max} 分 · ${resultLabels[item.status]} · 得分 ${item.score} / ${item.max}`));
        section.append(heading);
        if (!question) {
          section.append(node('p', 'pdf-missing-question', '此题题干已移出当前题库，以下保留交卷时的作答、答案与得分。'));
        } else {
          if (question.stem?.trim()) {
            const stem = node('div', 'pdf-question-stem');
            appendMath(stem, question.stem);
            section.append(stem);
          }
          if (question.image) addImage(section, question.image, question.assetPack, `第 ${number} 题示意图`, imageTasks);
          if (question.reference?.trim()) {
            const reference = node('section', 'pdf-reference');
            const content = node('div');
            appendMath(content, question.reference);
            reference.append(node('h4', '', '参考资料（不计分）'), content);
            section.append(reference);
          }
          const options = node('ol', 'pdf-options');
          options.type = 'A';
          question.options.forEach((text, optionIndex) => {
            const option = node('li', 'pdf-option');
            const content = node('div', 'pdf-option-content');
            const textNode = node('div');
            appendMath(textNode, text);
            content.append(textNode);
            if (question.optionImages?.[optionIndex]) addImage(content, question.optionImages[optionIndex], question.assetPack, `第 ${number} 题选项 ${letter(optionIndex)} 的图片`, imageTasks);
            let note = '';
            if (item.correct.includes(optionIndex)) note = item.selected.includes(optionIndex) ? '已选 · 正确' : '正确选项';
            else if (item.selected.includes(optionIndex)) note = '已选 · 错误';
            option.append(content);
            if (note) option.append(node('span', 'pdf-option-note', note));
            options.append(option);
          });
          section.append(options);
        }
        const answerLine = node('p', 'pdf-answer-line', `你的作答：${choices(item.selected)}　　正确答案：${choices(item.correct)}　　得分：${item.score} / ${item.max} 分`);
        section.append(answerLine);
        if (question) {
          const explanation = node('section', 'pdf-explanation');
          explanation.append(node('h4', '', '解析'));
          if (item.correct.length !== question.answer.length || !item.correct.every((answer) => question.answer.includes(answer))) {
            explanation.append(node('p', 'pdf-revision-note', `以上答案与得分保留交卷时的记录。当前题库答案已修订为 ${choices(question.answer)}，以下解析采用修订后的答案。`));
          }
          if (question.explanation?.trim()) {
            const content = node('div', 'pdf-explanation-content');
            appendMath(content, question.explanation);
            explanation.append(content);
          } else {
            explanation.append(node('p', '', '当前题库未提供此题的详细解析。'));
          }
          section.append(explanation);
          const sources = questionSources(question);
          if (sources.length) section.append(node('p', 'pdf-question-source', `来源：${sources.join(' / ')}`));
        }
        paper.append(section);
      }

      function showError(message, canRetry = true) {
        if (preview.closed) return;
        status.textContent = message;
        status.classList.add('is-error');
        status.setAttribute('role', 'alert');
        retryButton.hidden = !canRetry;
        notifyError(message);
      }

      function print() {
        if (!ready || preview.closed) return;
        status.classList.remove('is-error');
        status.setAttribute('role', 'status');
        status.textContent = '打印窗口已准备打开；取消后仍可点击“保存为 PDF / 打印”再次操作。';
        try {
          preview.focus();
          preview.print();
        } catch (error) {
          showError('未能自动打开打印窗口，请点击“保存为 PDF / 打印”重试。', false);
        }
      }

      async function prepare() {
        if (preparing || preview.closed) return;
        preparing = true;
        ready = false;
        const run = ++generation;
        doc.body.dataset.ready = 'false';
        paper.setAttribute('aria-busy', 'true');
        printButton.disabled = true;
        retryButton.hidden = true;
        status.classList.remove('is-error');
        status.setAttribute('role', 'status');
        status.textContent = '正在准备答题记录，等待公式、图片和字体加载。就绪后将打开打印窗口。';
        paper.replaceChildren();
        for (const style of styles) style.remove();
        styles = [];
        try {
          await withTimeout((async () => {
            const styleTasks = [loadStyle('vendor/katex/katex.min.css'), loadStyle('exam-pdf.css?v=5.1')];
            const imageTasks = [];
            // Attach rejection handlers before synchronous rendering can fail.
            const styleReady = Promise.all(styleTasks);
            styleReady.catch(() => {});
            buildHeader();
            if (!data.results) {
              const legacy = node('section', 'pdf-legacy');
              legacy.append(node('h2', '', '旧版成绩记录'), node('p', '', '此记录只保存了成绩、交卷时间和作答题数，未保存用时与逐题记录，无法恢复完整试卷。'));
              paper.append(legacy);
            } else {
              const items = buildAnalysis(data.results);
              if (answeredCount) {
                const questionTitle = node('h2', 'pdf-questions-title', '已作答题目与解析');
                paper.append(questionTitle, node('p', 'pdf-current-bank-note', '仅列出已作答题目，题号沿用原卷。作答、正确答案及得分保留交卷时的记录；题干、示意图和解析采用当前题库内容。'));
                items.forEach((item, index) => {
                  if (item.selected.length > 0) buildQuestion(item, index, imageTasks);
                });
              } else {
                paper.append(node('p', 'pdf-empty-answered', '没有已作答题。本次仅导出原卷成绩、用时和概览，不包含空白题目。'));
              }
            }
            const exportScope = data.results ? `仅导出已作答 ${answeredCount} 题` : '成绩摘要';
            const footer = node('footer', 'pdf-paper-footer', `原卷共 ${data.total} 题 · ${exportScope} · 热学期末模拟`);
            paper.append(footer);
            await Promise.all([styleReady, ...imageTasks]);
            // Trigger layout so KaTeX font requests join the child document's font set.
            paper.getBoundingClientRect();
            if (doc.fonts?.ready) await doc.fonts.ready;
            if (doc.fonts && Array.from(doc.fonts).some((font) => font.status === 'error')) {
              throw new Error('公式字体加载失败，请检查网络后点击“重新准备”。');
            }
            await new Promise((resolve) => root.setTimeout(resolve, 50));
          })(), '试卷准备超过 30 秒。请检查网络或回到原网页刷新后，再点击“重新准备”。');
          if (run !== generation || preview.closed) return;
          ready = true;
          doc.body.dataset.ready = 'true';
          paper.setAttribute('aria-busy', 'false');
          printButton.disabled = false;
          status.textContent = '答题记录已就绪。请在打印窗口选择“另存为 PDF”。';
          print();
        } catch (error) {
          if (run !== generation || preview.closed) return;
          paper.setAttribute('aria-busy', 'false');
          showError(error instanceof Error ? error.message : '试卷准备失败，请点击“重新准备”。');
        } finally {
          if (run === generation) preparing = false;
        }
      }

      printButton.addEventListener('click', print);
      retryButton.addEventListener('click', prepare);
      preview.addEventListener('afterprint', () => {
        if (ready && !preview.closed) status.textContent = '可关闭此预览页，或再次点击“保存为 PDF / 打印”。';
      });
      preview.addEventListener('pagehide', () => { generation++; });
      void prepare();
      return preview;
    } catch (error) {
      notifyError('无法创建试卷预览，请刷新网页后重新导出。');
      preview.close();
      return null;
    }
  }

  root.HeatPdf = { open };
})(window);

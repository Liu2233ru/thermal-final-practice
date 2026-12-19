(() => {
  'use strict';
  const engine = window.HeatDrill450;
  const $ = id => document.getElementById(id);
  const letters = indexes => indexes.map(n => String.fromCharCode(65+n)).join('、');
  const math = (element, text) => window.HeatMath.append(element, text || '');
  const node = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  };
  function message(text, tone = '') {
    $('drill-message').textContent = text;
    $('drill-message').className = 'notice ' + tone;
    $('drill-message').hidden = !text;
  }
  let catalog;
  try { catalog = engine.buildCatalog(window.HEAT_BANK, window.HEAT_DRILL450_CATALOG); }
  catch (error) { message(error.message, 'error'); $('exercise').hidden = true; return; }
  const byNumber = new Map(catalog.map(row => [row.sourceNumber, row]));
  const topics = new Map((window.HEAT_TOPICS || []).map(topic => [topic.id, topic.label]));
  const topicById = window.HEAT_TOPIC_BY_ID || {};
  let storage, state, current, gridPage = 0;
  try {
    storage = window.localStorage;
    state = engine.read(storage, catalog);
    if (!state) { state = engine.createState(catalog[0].sourceNumber); storage.setItem(engine.storageKey, JSON.stringify(state)); }
  } catch (error) {
    storage = null;
    state = engine.createState(catalog[0].sourceNumber);
    message('本地练习记录无法读取，本次仍可练习。离开前可导出记录备份。', 'error');
  }
  const requested = Number(new URL(window.location.href).searchParams.get('q'));
  current = byNumber.has(requested) ? requested : state.current;
  if (catalog.length !== 450) {
    const raw=window.HEAT_DRILL450_CATALOG;
    $('catalog-note').textContent = `原卷450个编号中，可练${catalog.length}道选择题；投票、主观、附录和残缺题已略去。${raw.textCount}道为文字校读版，${raw.scanCount}道保留原卷题图。题图题仅按原卷参考答案核对，尚未完成物理校订，可在练习范围中筛选。`;
    $('catalog-note').hidden = false;
    const excluded=raw.excludedItems||[];
    $('excluded-details').hidden=!excluded.length;
    $('excluded-summary').textContent=`查看略去的${excluded.length}个原题号`;
    for(const item of excluded)$('excluded-list').append(node('li',`第${item.sourceNumber}题：${item.reason}`));
  }
  for (const [id, label] of topics) {
    if (catalog.some(row => (topicById[row.question.id] || row.question.topic) === id)) {
      const option = node('option', label); option.value = id; $('topic-filter').append(option);
    }
  }
  const visible = () => engine.filter(catalog, state, $('scope-filter').value, $('topic-filter').value, topicById);
  function save() {
    if (!storage) return;
    try { storage.setItem(engine.storageKey, JSON.stringify(state)); }
    catch { message('浏览器未能保存进度。本次仍可练习，请先导出记录备份。', 'error'); }
  }
  function mutate(action) {
    try {
      if (storage) {
        const latest = engine.read(storage, catalog);
        if (!latest || latest.resetId !== state.resetId) {
          state = latest || engine.createState(catalog[0].sourceNumber);
          current = state.current;
          render(); message('练习记录已在另一个页面更新或清空，已载入最新记录。'); return false;
        }
        state = latest;
      }
      state.current = current || state.current;
      action(state);
      save(); return true;
    } catch (error) { message(error.message, 'error'); return false; }
  }
  function navigate(number, scroll = true) {
    if (!byNumber.has(number)) return;
    if (!mutate(saved => { saved.current = number; })) return;
    current = number;
    const index = visible().findIndex(row => row.sourceNumber === current);
    gridPage = Math.floor(Math.max(0,index)/60);
    render();
    if (scroll) { $('exercise').scrollIntoView({ block: 'start', behavior: 'instant' }); $('exercise').focus({ preventScroll: true }); }
  }
  function refreshFilters() {
    const rows = visible();
    if (!rows.some(row => row.sourceNumber === current)) current = rows[0]?.sourceNumber || null;
    gridPage = 0;
    if (current) mutate(saved => { saved.current = current; });
    render();
  }
  function renderStats() {
    const stats = engine.summary(state, catalog);
    $('answered-count').textContent = `${stats.answered} / ${stats.total}`;
    $('correct-count').textContent = stats.correct;
    $('wrong-count').textContent = stats.wrong;
    $('unanswered-count').textContent = stats.unanswered;
  }
  function renderGrid(rows) {
    const grid = $('drill-grid'); grid.replaceChildren();
    const pages = Math.max(1,Math.ceil(rows.length/60));
    gridPage = Math.min(gridPage,pages-1);
    $('scope-count').textContent = `${rows.length}题`;
    for (const row of rows.slice(gridPage*60,gridPage*60+60)) {
      const result = state.entries[row.sourceNumber]?.result;
      const button = node('button', String(row.sourceNumber), result ? result.correct ? 'done-correct' : 'done-wrong' : '');
      button.type = 'button'; button.dataset.number = row.sourceNumber;
      button.setAttribute('aria-label', `第${row.sourceNumber}题，${result ? result.correct ? '已答对' : '待巩固' : '未练习'}`);
      if (row.sourceNumber === current) button.setAttribute('aria-current','true');
      button.addEventListener('click', () => navigate(row.sourceNumber)); grid.append(button);
    }
    $('grid-page').textContent = `${gridPage+1} / ${pages}`;
    $('grid-previous').disabled = gridPage === 0;
    $('grid-next').disabled = gridPage >= pages-1;
  }
  function reveal(question, entry) {
    const feedback = $('drill-feedback'); feedback.replaceChildren();
    feedback.hidden = !entry?.checked;
    if (!entry?.checked) return;
    const result = entry.result;
    feedback.className = 'feedback' + (result.correct ? ' correct' : '');
    feedback.append(node('h3',question.sourceUnverified ? result.correct?'与原卷参考答案一致':result.missedOnly?'与原卷参考答案不完全一致：有漏选':'与原卷参考答案不一致' : result.correct ? '回答正确' : result.missedOnly ? '未全对：有漏选' : '回答错误'));
    feedback.append(node('p', `你的答案：${letters(result.selected)}`), node('p', `${question.sourceUnverified?'原卷参考答案':'正确答案'}：${engine.answerSets(question).map(letters).join(' 或 ')}`));
    const explanation = node('div', undefined, 'explanation');
    explanation.append(node('strong','解析'));
    const content = node('p'); math(content,question.explanation || '请结合正确选项复习本题。'); explanation.append(content);
    feedback.append(explanation);
    if (question.sourceAnswerNote) feedback.append(node('p',question.sourceAnswerNote,'source-answer-note'));
  }
  function renderQuestion(rows) {
    const row = byNumber.get(current);
    $('exercise').hidden = !row; $('empty-scope').hidden = Boolean(row);
    if (!row) return;
    const q = row.question, entry = state.entries[current];
    $('question-number').textContent = `原题库 · 第${current}题`;
    $('question-type').textContent = q.type === 'multiple' ? '多选题' : '单选题';
    $('question-topic').textContent = topics.get(topicById[q.id] || q.topic) || (q.sourceImage?'原卷题图':'热学基础');
    $('question-stem').replaceChildren(); math($('question-stem'),q.stem);
    $('question-image').replaceChildren();
    if (q.image) {
      const control = node('button', undefined, 'figure-button'+(q.sourceImage?' scan-question':'')); control.type='button';
      const image = node('img'); image.alt = `第${current}题${q.sourceImage?'原卷题图':'示意图'}`; window.HeatAssets.set(image,q.image,q.assetPack);
      control.append(image,node('span','点击查看大图'));
      control.addEventListener('click', () => { $('large-figure').src=image.src; $('figure-dialog').classList.toggle('source-scan',Boolean(q.sourceImage));$('figure-dialog').showModal(); });
      $('question-image').append(control);
    }
    $('question-reference').hidden = !q.reference;
    $('reference-content').replaceChildren(); if (q.reference) math($('reference-content'),q.reference);
    $('answer-hint').textContent = entry?.checked ? '本题已核对，可重做或继续下一题。' : q.type === 'single' ? '单选题：点击一个选项，立即核对答案。' : '多选题：选好全部答案后，点击“确认答案”。';
    const options = $('drill-options'); options.replaceChildren(node('legend','选择答案','sr-only'));
    q.options.forEach((text,index) => {
      const selected = entry?.selected.includes(index);
      const label = node('label', undefined, 'option' + (selected ? ' chosen' : '') + (entry?.checked ? ' locked' : '')
        + (entry?.checked && engine.answerSets(q).some(answer=>answer.includes(index)) ? ' right-answer' : '') + (entry?.checked && selected && !engine.answerSets(q).some(answer=>answer.includes(index)) ? ' wrong-answer' : ''));
      const input = node('input'); input.type = q.type === 'single' ? 'radio' : 'checkbox'; input.name = 'drill-answer'; input.value=String(index);
      input.checked = Boolean(selected); input.disabled = Boolean(entry?.checked);
      input.addEventListener('change', () => {
        const chosen = [...options.querySelectorAll('input:checked')].map(control => Number(control.value));
        if (!mutate(saved => { engine.setSelection(saved,row,chosen); if(q.type==='single') engine.check(saved,row); })) return;
        if (q.type==='single') {render();$('drill-feedback').focus({preventScroll:true});$('drill-feedback').scrollIntoView({block:'nearest'});}
        else {
          for(const option of options.querySelectorAll('.option')) option.classList.toggle('chosen',option.querySelector('input').checked);
          $('check-answer').disabled = !chosen.length;
        }
      });
      const optionText = node('span', undefined, 'option-text'); math(optionText,text);
      label.append(input,node('span',String.fromCharCode(65+index)+'.','option-letter'),optionText);
      if (q.optionImages?.[index]) { const image=node('img');image.alt='选项'+String.fromCharCode(65+index);window.HeatAssets.set(image,q.optionImages[index],q.assetPack);optionText.append(image); }
      options.append(label);
    });
    $('check-answer').hidden = q.type !== 'multiple' || Boolean(entry?.checked);
    $('check-answer').disabled = !entry?.selected.length;
    $('retry-question').hidden = !entry?.checked;
    reveal(q,entry);
    const previous = rows.filter(item=>item.sourceNumber<current).at(-1);
    const next = rows.find(item=>item.sourceNumber>current);
    $('previous-question').disabled = !previous; $('next-question').disabled = !next;
    $('previous-question').onclick=()=>previous&&navigate(previous.sourceNumber);
    $('next-question').onclick=()=>next&&navigate(next.sourceNumber);
  }
  function render() { const rows=visible();renderStats();renderGrid(rows);renderQuestion(rows); }
  $('scope-filter').addEventListener('change',refreshFilters);
  $('topic-filter').addEventListener('change',refreshFilters);
  $('check-answer').addEventListener('click',()=>{const row=byNumber.get(current);if(row&&mutate(saved=>engine.check(saved,row))){render();$('drill-feedback').focus({preventScroll:true});$('drill-feedback').scrollIntoView({block:'nearest'});}});
  $('retry-question').addEventListener('click',()=>{const row=byNumber.get(current);if(row&&mutate(saved=>engine.retry(saved,row)))render();});
  $('jump-form').addEventListener('submit',event=>{
    event.preventDefault(); const number=Number($('jump-number').value);
    if(!byNumber.has(number)){const excluded=(window.HEAT_DRILL450_CATALOG.excludedItems||[]).find(row=>row.sourceNumber===number);message(excluded?`第${number}题：${excluded.reason}，不列入选择题练习。`:'这个原题号暂未校读完成，请先选择题号导航中的题目。');return;}
    $('scope-filter').value='all';$('topic-filter').value='';navigate(number);message('');
  });
  $('show-all').addEventListener('click',()=>{$('scope-filter').value='all';$('topic-filter').value='';refreshFilters();});
  $('grid-previous').addEventListener('click',()=>{gridPage=Math.max(0,gridPage-1);renderGrid(visible());});
  $('grid-next').addEventListener('click',()=>{gridPage++;renderGrid(visible());});
  $('close-figure').addEventListener('click',()=>$('figure-dialog').close());
  $('export-drill').addEventListener('click',()=>{
    if(!mutate(()=>{}))return;
    const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),link=node('a');link.href=url;link.download='热学450题练习记录-'+new Date().toISOString().slice(0,10)+'.json';
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    message('已导出逐题练习记录。','success');
  });
  $('import-drill-button').addEventListener('click',()=>$('import-drill').click());
  $('import-drill').addEventListener('change',async()=>{
    const file=$('import-drill').files?.[0];if(!file)return;
    try{
      if(file.size>2*1024*1024)throw new Error('备份文件过大，请选择本页导出的记录。');
      const loaded=engine.normalizeState(JSON.parse(await file.text()),catalog);
      const stats=engine.summary(loaded,catalog);
      if(!window.confirm(`导入这份含${stats.answered}道已练题的记录，并替换当前逐题练习记录？`))return;
      loaded.resetId=engine.createState().resetId;state=loaded;current=state.current;
      $('scope-filter').value='all';$('topic-filter').value='';gridPage=0;save();render();message('已导入逐题练习记录。','success');
    }catch(error){message('导入失败：'+error.message,'error');}finally{$('import-drill').value='';}
  });
  $('reset-drill').addEventListener('click',()=>{
    if(!window.confirm('清空450题逐题练习的位置、作答和结果？模拟考试的记录不会被清空。'))return;
    state=engine.createState(catalog[0].sourceNumber);current=state.current;gridPage=0;
    $('scope-filter').value='all';$('topic-filter').value='';save();render();message('已清空逐题练习记录。','success');
  });
  window.addEventListener('storage',event=>{
    if(event.key!==engine.storageKey)return;
    try{state=engine.read(storage,catalog)||engine.createState(catalog[0].sourceNumber);if(!byNumber.has(current))current=state.current;render();message('已同步另一个页面的逐题练习记录。');}
    catch{message('另一个页面的记录无法读取，当前作答仍可导出备份。','error');}
  });
  if(current)mutate(saved=>{saved.current=current;});
  gridPage=Math.floor(Math.max(0,visible().findIndex(row=>row.sourceNumber===current))/60);
  render();
})();

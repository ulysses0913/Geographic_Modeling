(() => {
  'use strict';
  const sections = [
    { id:'concepts', no:'3.1', label:'认识地理模型', short:'模型概念', range:'41–47', example:'用伦敦降水量比较月尺度与年尺度。' },
    { id:'methods', no:'3.2', label:'走过建模流程', short:'建模步骤', range:'48–52', example:'为工厂选址，逐步纳入运费、工资和集聚效应。' },
    { id:'cases', no:'3.3', label:'选择建模方法', short:'五种方法', range:'53–69', example:'用城市位序、人口迁移和流域地貌理解五种方法。' }
  ];
  const order = ['home', ...sections.map(s => s.id)];
  const main = document.querySelector('main');
  const arrow = '<svg viewBox="0 0 22 22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h13m-6-6 6 6-6 6"/></svg>';
  const illustrations = {
    concepts:'<g fill="none" stroke="currentColor" stroke-width="1.15"><ellipse cx="30" cy="22" rx="17" ry="16.5"/><ellipse cx="30" cy="22" rx="8.5" ry="16.5"/><path d="M13 22h34M16 13.5q14 5 28 0M16 30.5q14-5 28 0M30 5.5v33"/><path stroke-dasharray="2 3" d="M6 36 52 7"/></g><circle cx="39.7" cy="15.5" r="2.3" fill="var(--accent)"/>',
    methods:'<g fill="none" stroke="currentColor" stroke-width="1.4"><path d="M14 13h15q5 0 5 6v7h10M34 25v4q0 5-5 5h-7"/><rect x="5" y="8" width="12" height="10" rx="2"/><rect x="40" y="21" width="12" height="10" rx="2"/><circle cx="18" cy="34" r="4.4"/></g><circle cx="34" cy="24" r="2.3" fill="var(--accent)"/>',
    cases:'<g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 5v31h48M10 29q12-1 21-13t21-9"/><path stroke-dasharray="2.5 2.5" d="m11 31 39-23"/></g><g fill="var(--accent)"><circle cx="13" cy="27" r="2"/><circle cx="21" cy="25" r="2"/><circle cx="31" cy="18" r="2"/><circle cx="38" cy="12" r="2"/><circle cx="47" cy="10" r="2"/></g>'
  };
  function readRoute() {
    const parts = location.hash.slice(1).split('/');
    const present = parts[0] === 'present';
    const key = parts[present ? 1 : 0];
    return { id: order.includes(key) || key === 'sources' ? key : 'home', present };
  }
  function url(id, present = false) { return '#' + (present ? 'present/' : '') + id; }
  const linkArrow = (text, href, css) => '<a class="' + css + '" href="' + href + '">' + text + arrow + '</a>';
  function sectionCards(present) {
    return sections.map(s => '<a class="chapter-card" href="' + url(s.id,present) + '"><div class="card-line"><span class="section-number">§ ' + s.no + '</span><svg class="card-illustration" viewBox="0 0 58 42" aria-hidden="true">' + illustrations[s.id] + '</svg></div><h3>' + s.label + '</h3><p>' + s.example + '</p><div class="card-tail"><span>教材 ' + s.range + ' 页</span><span class="circle-arrow">' + arrow + '</span></div></a>').join('');
  }
  function home(present) {
    main.innerHTML = '<div class="home-hero"><div class="intro"><div class="chapter-mark"><i></i><span>第三章</span><span class="marker-sep"></span><span>交互式课程汇报</span></div><h1>地理模型与<br>地理建模概述</h1><p class="hero-question">怎样把一个地理现象变成可计算、可检验的模型？</p><p class="intro-detail">从一条流域高程曲线出发，依次认识模型、理清建模步骤，再为具体问题选择方法。</p><div class="hero-actions">' +
      linkArrow('进入第一节',url('concepts',present),'primary') + '<a class="text-link" href="' + url('sources',present) + '">查看教材出处 <span aria-hidden="true">↗</span></a></div></div><div id="basin"></div></div>' +
      '<section class="path-section" aria-labelledby="path-title"><div class="section-head"><h2 id="path-title">本章汇报路线</h2><span class="book-range">第 41–69 页</span></div><div class="card-grid">' + sectionCards(present) + '</div></section>';
    window.renderBasin(main.querySelector('#basin'));
  }
  function lesson(id,present) {
    const chapter = window.GeographyChapter[id];
    const info = sections.find(s => s.id === id);
    const next = sections[sections.indexOf(info)+1];
    const prev = sections[sections.indexOf(info)-1];
    main.innerHTML = '<div class="lesson-layout"><aside class="rail"><a class="rail-home" href="' + url('home',present) + '">← 章节导览</a><div class="rail-title">第三章 · 汇报路线</div><nav aria-label="小节目录">' +
      sections.map(s => '<a ' + (id === s.id ? 'aria-current="page"' : '') + ' href="' + url(s.id,present) + '"><span>§ ' + s.no + '</span>' + s.short + '</a>').join('') + '</nav></aside>' +
      '<article class="lesson-body"><header class="lesson-head"><div class="chapter-mark"><i></i><span>第 ' + info.no + ' 节</span><span class="marker-sep"></span><span>教材 ' + info.range + ' 页</span></div><h1>' + chapter.title + '</h1><p class="lesson-question">' + chapter.question + '</p><p class="lesson-summary">' + chapter.summary + '</p></header><div id="lab"></div><div class="source-note"><strong>教材定位</strong><span>' + chapter.source + '</span></div>' +
      '<nav class="lesson-paging" aria-label="前后小节"><a href="' + url(prev?.id || 'home',present) + '">← ' + (prev?.label || '章节导览') + '</a>' + linkArrow(next ? next.label : '教材与图表出处', url(next?.id || 'sources',present),'next-link') + '</nav></article></div>';
    chapter.render(main.querySelector('#lab'));
  }
  function sources(present) {
    main.innerHTML = '<article class="source-page"><a class="rail-home" href="' + url('home',present) + '">← 章节导览</a><div class="chapter-mark"><i></i>第三章 · 教材索引</div><h1>教材与图表出处</h1><p class="source-lead">徐建华《现代地理学中的数学方法》第三版。本页页码为教材印刷页码。</p><div class="source-list">' +
      [
        ['home','首页 · 流域地貌','第 67 页图 3.3.4、第 68 页表 3.3.1','曲线按教材示意图描点重绘，分期阈值按表列出。立体图用于解释高程分布，地形形状为课堂构造。'],
        ['concepts','3.1 · 模型概念','第 41–47 页、第 74 页表 4.1.1','降水的尺度问题来自第 44 页。演示采用同书第 4 章表列的伦敦 12 个月降水量，年合计由月值相加得到。'],
        ['methods','3.2 · 建模步骤','第 48–52 页，图 3.2.1–3.2.4','思维导向、建模步骤和韦伯选址案例据教材整理。甲乙两地的运费、工资和集聚节省额均为课堂试算值。'],
        ['cases','3.3 · 五种方法','第 53–69 页，式 3.3.1、3.3.9–3.3.10、3.3.54 等','城市位序曲线按书中公式计算。人口迁移率、初始人口和二类选择比例为可调参数。各图另列具体公式、假设与页码。']
      ].map(([id,title,ref,note]) => '<section><div><h2>' + title + '</h2><p class="ref">' + ref + '</p><p>' + note + '</p></div><a aria-label="打开' + title + '" href="' + url(id,present) + '">' + arrow + '</a></section>').join('') + '</div></article>';
  }
  function controls(id) {
    const sequence = [...order,'sources'];
    const i = sequence.indexOf(id);
    return '<nav class="speaker-bar" aria-label="汇报翻页"><span class="speaker-tag"><i></i>汇报中</span><span class="counter">' + (i+1) + ' / ' + sequence.length + '</span><span class="speaker-pages">' +
      (i ? '<a href="' + url(sequence[i-1],true) + '" aria-label="上一页">←</a>' : '<span aria-disabled="true">←</span>') +
      (i < sequence.length-1 ? '<a href="' + url(sequence[i+1],true) + '" aria-label="下一页">→</a>' : '<span aria-disabled="true">→</span>') + '</span><a class="speaker-exit" href="' + url(id) + '">退出汇报 <kbd>Esc</kbd></a></nav>';
  }
  function render() {
    const {id,present} = readRoute();
    document.body.classList.toggle('present',present);
    const toggle = document.querySelector('#report-link');
    toggle.href = url(id,!present);
    toggle.querySelector('span').textContent = present ? '退出汇报' : '汇报模式';
    for (const link of document.querySelectorAll('[data-nav]')) {
      link.href = url(link.dataset.nav,present);
      if (link.dataset.nav === id) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
    }
    document.querySelector('#footer-source').href = url('sources',present);
    if(id === 'home') home(present); else if(id === 'sources') sources(present); else lesson(id,present);
    if (present) main.insertAdjacentHTML('beforeend',controls(id));
    const title = id==='home' ? '地理模型与地理建模概述' : id==='sources' ? '教材与图表出处' : window.GeographyChapter[id].title;
    document.title = '第三章 · ' + title;
    window.scrollTo(0,0);
  }
  document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); });
  window.addEventListener('hashchange',()=>{render(); main.focus({preventScroll:true});});
  document.addEventListener('keydown',e => {
    const {id,present} = readRoute();
    if(!present || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if(e.key === 'Escape') { e.preventDefault(); location.hash = url(id); return; }
    if(e.target.closest('input,select,textarea,[contenteditable=true]')) return;
    const seq = [...order,'sources'];
    const to = e.key === 'ArrowRight' ? seq.indexOf(id)+1 : e.key === 'ArrowLeft' ? seq.indexOf(id)-1 : -1;
    if(seq[to]) {e.preventDefault(); location.hash = url(seq[to],true);}
  });
  render();
})();

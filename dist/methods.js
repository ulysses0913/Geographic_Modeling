(() => {
  'use strict';

  const chapters = window.GeographyChapter ||= {};
  const orientations = [
    {
      label: '问题导向', start: '为什么厂址靠近工业园？', question: '现有方法能解释选址现象吗？',
      yes: '选用能回答问题的方法，比较候选厂址。',
      no: '回到现场识别原因。若发现企业共用设施能节省费用，就把集聚节省额引入模型。'
    },
    {
      label: '范式导向', start: '从已有的工业区位研究框架出发', question: '该框架的假设符合当地情况吗？',
      yes: '沿用框架，调查当地的运费、工资与集聚条件。',
      no: '可以调整框架以贴合当地条件，也可以收窄研究问题。收窄之后，需要重新说明结论适用的范围。'
    },
    {
      label: '方法导向', start: '从一个熟悉的费用最小化方法出发', question: '这项计算能处理研究问题吗？',
      yes: '按同一口径估算两地费用，再比较计算结果。',
      no: '可以改进方法，纳入遗漏的影响，也可简化问题，只回答现有方法能解决的部分。'
    }
  ];
  const principles = [
    ['简单明了', '在运费、工资、地形等众多因素中，第一轮应该算哪些？', '先抓住当前问题的主要因素，例如先研究运费。若结果和观察差别很大，应重新审视略去的因素。'],
    ['量纲一致性', '现场记的是公里、元／日和千元／年，能直接相加吗？', '先用运价把运输量和里程换算为运费，再把运费、工资和节省额统一为每年的同一货币单位。'],
    ['依据的充分', '凭什么给工业园扣除一笔成本？', '需要说明共用设施怎样降低费用，并用账目或调查估计节省额。只知道工厂聚在一起，还不足以确定节省额。'],
    ['形式标准', '怎样让另一座城市沿用这套模型？', '统一总费用的表达式、变量定义和计量口径。更换当地数据后，可以重复同样的计算。'],
    ['易操作性', '备选厂址都查不到的参数该如何处理？', '优先选取可以调查、可以计算且能解释的指标。缺少关键资料时，先取得估计范围，再比较厂址对参数变化的敏感程度。']
  ];
  const steps = [
    ['划定系统边界', '明确目的、研究对象与外界的联系。', '比较相同年产量下甲、乙两处的年费用。原料运入、产品运出都要计入。'],
    ['研究机理与变量', '解释哪些因素影响结果，再为它们选择可测量的变量。', '运输距离和货运量影响运费，劳动力需求与当地工资影响人工费，设施共享可能降低费用。'],
    ['建立模型', '选择模型形式，用文字、图或公式写明变量关系。', '对两个厂址分别算年费用，取费用较小者。本实验使用“运费＋工资－集聚节省额”。'],
    ['检验与修正', '先查模型的推导、单位与计算，再用实际情况检验假设和结果。', '如果算式无误，预测的低成本厂址仍与实地账目有差距，就要追查漏项，修订变量或模型后重算。'],
    ['地理解释与应用', '回到研究问题，解释结果及其适用条件。', '说明运费、工资和集聚条件中哪一项改变了排序。实际选址还需要确认候选地满足用地等约束。']
  ];

  function choices(items, attr, selected = 0) {
    return items.map((label, i) => `<button type="button" data-${attr}="${i}" aria-pressed="${selected === i}">${label}</button>`).join('');
  }

  function render(host) {
    host.innerHTML = `<style>
      .wm-section{display:grid;gap:1rem;color:#253e35}.wm-section *{box-sizing:border-box}.wm-section .wm-panel{border:1px solid #d2dacf;border-radius:10px;padding:clamp(.9rem,2vw,1.4rem);background:var(--paper,#fcfcf7)}
      .wm-section h3{margin:0 0 .5rem;font-size:1.15rem}.wm-section p{margin:.5rem 0;line-height:1.65}.wm-section .wm-options{display:flex;align-items:center;gap:.45rem;flex-wrap:wrap;margin:.65rem 0}.wm-section button,.wm-section select{font:inherit;color:#29503e;border:1px solid #bdcbc0;background:#fff;border-radius:5px;padding:.38rem .65rem;cursor:pointer}.wm-section button[aria-pressed=true]{background:#315b49;color:#fff;border-color:#315b49}.wm-section :is(button,input,select,summary):focus-visible{outline:2px solid #ad6243;outline-offset:3px}.wm-section [hidden]{display:none!important}
      .wm-section .wm-figure{margin:.8rem 0 .45rem;border-radius:7px;background:#eff3ec;padding:.75rem 1rem}.wm-section .wm-row{display:grid;grid-template-columns:2.3em minmax(3.2em,1fr) 2.2em;gap:.55rem;align-items:center;margin:.45rem 0}.wm-section .wm-track{height:.86rem;border-radius:3px;background:#dce5db;overflow:hidden}.wm-section .wm-bar{height:100%;background:#46816b;transition:width .22s ease-out}.wm-section .wm-row:nth-of-type(2) .wm-bar{background:#ad6243}.wm-section .wm-number{font-variant-numeric:tabular-nums;text-align:right}.wm-section .wm-small{font-size:.85rem;color:#52645a;line-height:1.55}.wm-section .wm-sliders{display:grid;gap:.3rem}.wm-section .wm-sliders label{display:flex;align-items:center;flex-wrap:wrap;gap:.55rem;line-height:1.6}.wm-section input[type=range]{max-width:48vw;accent-color:#315b49}.wm-section .wm-answer{padding:.55rem .85rem;background:#eef3eb;border-left:3px solid #688873}.wm-section .wm-equation{font-weight:650;color:#294e3c}.wm-section details{margin:.65rem 0 .1rem}.wm-section summary{cursor:pointer;font-weight:650}.wm-section .wm-readout{border-top:1px solid #d7dfd4;margin-top:.65rem;padding-top:.4rem}.wm-section .wm-readout label{display:inline-flex;align-items:center;gap:.55rem;flex-wrap:wrap}.wm-section .wm-title{font-weight:650}.wm-section .wm-chart-caption{display:block;margin-top:.4rem}.wm-section output{font-variant-numeric:tabular-nums}@media(prefers-reduced-motion:reduce){.wm-section .wm-bar{transition:none}}
    </style><div class="wm-section">
      <section class="wm-panel experiment"><h3>工厂选在甲地还是乙地？</h3>
        <p>韦伯先按运费寻找厂址，再考虑劳动力和产业集聚。逐次加入这两项因素，观察成本较低的厂址是否改变。</p>
        <div class="wm-options tabset" role="group" aria-label="选择本轮纳入的因素">${choices(['只计运费', '加入工资', '再计集聚节省'], 'stage')}</div>
        <p class="wm-equation" data-formula></p>
        <figure class="wm-figure figure"><figcaption class="wm-title">两处厂址的年费用 <small>／ 千元</small></figcaption>
          ${['甲地','乙地'].map((label,i)=>`<div class="wm-row"><span>${label}</span><div class="wm-track" aria-hidden="true"><div class="wm-bar" data-bar="${i}"></div></div><strong class="wm-number" data-amount="${i}"></strong></div>`).join('')}
          <span data-breakdown class="wm-small wm-chart-caption"></span>
        </figure>
        <div class="wm-sliders controls"><label data-wages-control hidden>乙地年工资（千元）<input data-wages type="range" min="8" max="26" value="12"><output data-wages-output>12</output></label>
          <label data-saving-control hidden>甲地集聚年节省额（千元）<input data-saving type="range" min="0" max="12" value="8"><output data-saving-output>8</output></label></div>
        <p class="wm-answer answer" aria-live="polite" data-verdict></p>
        <p class="wm-small note">教材第 50、52 页给出韦伯工业区位论的因素与修正顺序。甲、乙两地及费用均为课堂演示设定。</p>
      </section>
      <section class="wm-panel panel"><h3>怎样从选址问题走到可检验的结论？</h3>
        <div class="wm-options tabset" role="group" aria-label="选择建模主题">${choices(['思维导向','建模原则','建模步骤'], 'topic')}</div>
        <div class="wm-readout" data-view="0"><label>从哪里出发 <select data-orientation>${orientations.map((o,i)=>`<option value="${i}">${o.label}</option>`).join('')}</select></label>
          <p class="wm-title" data-start></p><p data-question></p>
          <div class="wm-options" role="group" aria-label="适用性判断">${choices(['适用','不适用'], 'fit', -1)}</div>
          <p class="wm-answer answer" aria-live="polite" data-route></p><p class="wm-small">教材主张优先从问题出发。三条判断路径据第 48—49 页图 3.2.1—3.2.3 改写。</p>
        </div>
        <div class="wm-readout" data-view="1" hidden><label>选择原则 <select data-principle>${principles.map(([label],i)=>`<option value="${i}">${label}原则</option>`).join('')}</select></label>
          <p class="wm-title" data-principle-question></p><details data-principle-reveal><summary>查看选址时怎样运用</summary><p data-principle-text></p></details></div>
        <div class="wm-readout" data-view="2" hidden><p>沿着教材图 3.2.4 的五步流程，查看每一步在选址问题中要完成的工作。</p>
          <div class="wm-options" role="group" aria-label="选择建模步骤">${choices(steps.map(s=>s[0]), 'step')}</div>
          <div aria-live="polite"><p class="wm-title" data-step-title></p><p data-step-case></p></div>
          <div data-checks hidden><p>运费以元／月记录，工资以千元／年记录，应回到哪里？</p>
            <div class="wm-options" role="group" aria-label="选择检查方式">${choices(['复核模型单位与计算','直接用实地结果验证'], 'check', -1)}</div>
            <p class="wm-answer" data-feedback aria-live="polite" hidden></p></div>
        </div>
      </section>
    </div>`;

    const find = s => host.querySelector(s);
    const all = s => [...host.querySelectorAll(s)];
    function mark(name, value) {
      for (const button of all(`[data-${name}]`)) {
        const on = Number(button.getAttribute(`data-${name}`)) === value;
        button.setAttribute('aria-pressed', String(on));
        button.classList.toggle('active', on);
      }
    }
    function bindChoices(name, update) {
      for (const button of all(`[data-${name}]`)) {
        button.addEventListener('click', () => update(Number(button.getAttribute(`data-${name}`))));
      }
    }

    const wages = find('[data-wages]');
    const saving = find('[data-saving]');
    let stage = 0;
    function calculate() {
      const wageB = Number(wages.value), savingA = Number(saving.value);
      const wageIncluded = stage >= 1, savingsIncluded = stage === 2;
      const a = 30 + (wageIncluded ? 26 : 0) - (savingsIncluded ? savingA : 0);
      const b = 40 + (wageIncluded ? wageB : 0);
      find('[data-wages-control]').hidden = !wageIncluded;
      find('[data-saving-control]').hidden = !savingsIncluded;
      find('[data-wages-output]').textContent = wageB;
      find('[data-saving-output]').textContent = savingA;
      find('[data-formula]').textContent = ['年费用 = 年运费','年费用 = 年运费 + 年工资','年费用 = 年运费 + 年工资 − 集聚年节省额'][stage];
      find('[data-breakdown]').textContent = `甲地 ${30}${wageIncluded?' + 26':''}${savingsIncluded?' − '+savingA:''} = ${a} 千元　·　乙地 40${wageIncluded?' + '+wageB:''}${savingsIncluded?' − 0':''} = ${b} 千元`;
      [a,b].forEach((value, i) => {
        find(`[data-bar="${i}"]`).style.width = `${100*value/70}%`;
        find(`[data-amount="${i}"]`).textContent = value;
      });
      const result = a === b ? '两地年费用相同。' : `${a < b ? '甲地' : '乙地'}每年少支出 ${Math.abs(a-b)} 千元。`;
      find('[data-verdict]').textContent = result + [
        '甲地有 10 千元的运费优势。加入工资，看看这项优势能否抵消工资差额。',
        `乙地能节省 ${26-wageB} 千元工资，多付 10 千元运费。把乙地工资调到 16 千元，两项刚好抵消。`,
        `乙地的工资优势为 ${26-wageB} 千元，甲地的运费与集聚优势合计 ${10+savingA} 千元。两项优势相等时，两地费用相同。`
      ][stage];
      mark('stage', stage);
    }
    bindChoices('stage', value => {stage = value; calculate();});
    wages.addEventListener('input', calculate);
    saving.addEventListener('input', calculate);

    bindChoices('topic', index => {
      mark('topic', index);
      all('[data-view]').forEach(view => {view.hidden = Number(view.dataset.view) !== index;});
    });
    const orientation = find('[data-orientation]');
    function orient(fit = -1) {
      const entry = orientations[Number(orientation.value)];
      find('[data-start]').textContent = entry.start;
      find('[data-question]').textContent = entry.question;
      find('[data-route]').textContent = fit === -1 ? '选择判断结果，查看下一步。' : (fit === 0 ? entry.yes : entry.no);
      mark('fit', fit);
    }
    orientation.addEventListener('change', () => orient());
    bindChoices('fit', orient);
    const principle = find('[data-principle]');
    function illustrate() {
      const [, question, explanation] = principles[Number(principle.value)];
      find('[data-principle-question]').textContent = question;
      find('[data-principle-text]').textContent = explanation;
      find('[data-principle-reveal]').open = false;
    }
    principle.addEventListener('change', illustrate);
    function showStep(index) {
      const [name, overview, example] = steps[index];
      mark('step', index);
      find('[data-step-title]').textContent = `第 ${index + 1} 步 · ${name}`;
      find('[data-step-case]').textContent = overview + example;
      find('[data-checks]').hidden = index !== 3;
      find('[data-feedback]').hidden = true;
      mark('check', -1);
    }
    bindChoices('step', showStep);
    bindChoices('check', index => {
      mark('check', index);
      const feedback = find('[data-feedback]');
      feedback.hidden = false;
      feedback.textContent = index === 0 ? '应先统一单位和时间口径，重新计算。模型内部检验通过后，再与实地资料比较。' : '先检查模型内部。单位不一致时，预测值与实地账目的差距可能只是换算错误。';
    });
    calculate(); mark('topic', 0); orient(); illustrate(); showStep(0);
  }

  chapters.methods = {
    title: '地理建模的思维导向、原则与步骤',
    question: '工厂选址时，加入工资和产业集聚条件会怎样改变选择？',
    summary: '从地理问题出发，确定边界和主要变量，建立模型，再用计算检查与实地资料检验结论。',
    source: '徐建华《现代地理学中的数学方法》第三版，第 48—52 页。思维导向见图 3.2.1—3.2.3，建模步骤见图 3.2.4。',
    render
  };
})();

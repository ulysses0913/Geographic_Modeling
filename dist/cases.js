(() => {
  'use strict';

  const chapter = window.GeographyChapter ||= {};
  const methods = [
    {
      name: '数据分析法', title: '排在第 r 位的城市有多大？',
      intro: '把城市按人口从多到少排列。若人口随位序呈幂律衰减，就能用一个指数描述首位城市与其余城市的差距。',
      formula: 'P<sub>r</sub> / P<sub>1</sub> = r<sup>−q</sup>', symbols: 'r 为城市位序，q 为衰减指数，P₁ 为首位城市人口。',
      caption: '按教材式 3.3.1 绘制。首位城市取 100%，图中各柱为公式计算值。',
      source: '第 53–55 页，图 3.3.1、式 3.3.1。',
      more: '探索性数据分析关注耐抗性、残差、重新表达和图表启示。用实际城市数据建模时，可先画位序与人口的双对数图，再用拟合残差检查哪些城市偏离规律。书中还以河流数、河流平均长度和流域平均面积说明霍顿定律。'
    },
    {
      name: '机理分析法', title: '城市增加的人口从哪里来？',
      intro: 'Keyfitz 把人口变化拆成自然增长与迁移。农村迁出的一人会同时计入城市迁入。改变迁移率，观察同一项在两个方程中怎样相抵。',
      formula: 'dR/dt = αR − mR　　dU/dt = βU + mR',
      symbols: 'R、U 为农村与城市人口，α、β 为各自的自然增长率，m 为农村人口向城市迁移的年率。',
      caption: '教材模型的课堂情景。初始农村 60 万人、城市 40 万人，α = 1%/年，β = 0.5%/年。图示当前时点的流量。',
      source: '第 55–59 页，Keyfitz 模型见式 3.3.9、3.3.10。',
      more: '机理分析可从结构、功能和过程三个角度入手。这里从过程列出流量。用实际人口资料时，可分别核查城乡出生、死亡和迁移记录，再与下一期普查人口比较。教材第 58 页的 Rogers 模型还允许城市人口迁回农村。'
    },
    {
      name: '量纲分析法', title: '怎样组合人口和面积，才能得到人口密度？',
      intro: '同一个地区可用平方米或平方千米计量。一条合理的物理关系在更换单位后仍然成立。用量纲检验等式，先排除含义不通的表达。',
      formula: '[人口密度] = P L⁻²', symbols: 'P 表示人口量纲，L 表示长度量纲，面积的量纲为 L²。',
      caption: '教材第 61 页以 1 km² = 1 000 000 m² 说明单位换算，并从人口与面积推导人口密度。',
      source: '第 60–63 页，量纲齐次性原理与 Π 定理。',
      more: '量纲齐次要求等式两侧及相加各项的量纲一致。若 n 个物理量的量纲矩阵秩为 m，Π 定理可把关系写成 n − m 个独立无量纲组合之间的关系。量纲检验通过后，比例常数和实际适用性仍要通过观测或实验确定。'
    },
    {
      name: '类比法', title: '怎样借信息熵描述地理分布？',
      intro: '把信息论中的“信号出现概率”对应到地理系统中“某类选择的概率”。观察二类选择的比例怎样影响抽取结果的不确定性。',
      formula: 'H = −Σ pᵢ ln pᵢ', symbols: 'pᵢ 为第 i 类的概率，总和为 1。这里用自然对数，H 的单位是 nat。',
      caption: '按教材式 3.3.54 构造两类选择的课堂情景。端点处按极限约定 0 ln 0 = 0。',
      source: '第 63–68 页，式 3.3.46、3.3.54，表 3.3.1。',
      more: '教材还把地貌发育与扩散过程类比，并用地形曲线构造地貌信息熵，见第 67–68 页。首页的斯特拉勒曲线展示了相应的流域应用。使用类比要指出对应量、说明适用条件，然后与目标对象的实际资料核对。'
    },
    {
      name: '仿真模拟方法', title: '同一地区采取两种迁移方案，结果会怎样？',
      intro: '将过程规则写成程序，从相同初态分别运行不同方案。这里沿用机理分析的人口模型，比较迁移率改变后城市人口占比的轨迹。',
      formula: 'R(t) = R₀ e⁻ᵐᵗ　　U(t) = U₀ + R₀ − R(t)',
      symbols: '课堂设 α = β = 0，m 为恒定迁移率，t 以年计。这里直接计算教材微分方程在此情景下的解。',
      caption: '课堂情景取 R₀ = 60 万人、U₀ = 40 万人，仅考虑由农村迁往城市，总人口保持 100 万。',
      source: '第 68–69 页，图 3.3.5。情景方程由第 57 页式 3.3.9、3.3.10 简化。',
      more: '教材流程从研究目的与系统边界出发，分析结构与机理，建模和编程后检验有效性，再运行多个方案。程序可先用“迁移率为零时人口不变”和“迁移前后总人口守恒”作检查。现实应用还要用未参与定参的历史人口数据检验轨迹，评估误差后再解释方案差异。'
    }
  ];

  const style = '<style>' +
    '.g3cases{display:grid;gap:1rem;color:inherit}.g3cases p{line-height:1.72;margin:.45rem 0}.g3cases h3{font-size:clamp(1.2rem,3vw,1.65rem);margin:.15rem 0 .4rem}.g3cases .gc-tabs{display:flex;flex-wrap:wrap;gap:.45rem}.gc-tabs button{cursor:pointer;border-radius:.5rem;border:1px solid #a7b5ae;background:#fffdf7;color:#243d35;padding:.48rem .78rem;font:inherit}.gc-tabs button[aria-pressed=true]{background:#214e41;border-color:#214e41;color:#fff}.g3cases .gc-main{padding:clamp(1rem,3.5vw,1.8rem);border:1px solid #c8d2c9;border-radius:14px;background:#fffffa}.gc-formula{font:600 clamp(1.05rem,3vw,1.45rem)/1.6 Georgia,serif;color:#204f41;overflow-wrap:anywhere}.gc-symbols,.gc-caption,.gc-source{font-size:.89rem;color:#495e52}.g3cases .gc-controls{display:flex;gap:.75rem 1.8rem;align-items:center;flex-wrap:wrap;margin:1rem 0}.gc-controls label{display:flex;align-items:center;gap:.55rem;flex-wrap:wrap}.gc-controls input{accent-color:#266047;width:clamp(7rem,24vw,13rem)}.gc-controls output{font-variant-numeric:tabular-nums;font-weight:700}.gc-controls select{max-width:100%;padding:.35rem;background:#fff;color:#253f33;border:1px solid #90a096;border-radius:.35rem}.g3cases .gc-fig{margin:.7rem 0}.gc-chart{display:block;width:100%;max-width:760px;height:auto}.gc-fig figcaption{margin-top:.3rem}.gc-result{border-left:3px solid #a6633e;padding:.4rem .8rem;margin:.6rem 0 .9rem;background:#f6f1e8;color:#353c32}.g3cases details{margin-top:1rem}.g3cases summary{cursor:pointer;font-weight:650}.gc-flow{display:flex;align-items:stretch;gap:.55rem;flex-wrap:wrap}.gc-flow div{border:1px solid #bccebe;border-radius:.65rem;padding:.65rem .8rem;background:#f2f6ef;display:grid;gap:.35rem;flex:1 1 7rem}.gc-flow div:nth-child(2){background:#fbf2df;border-color:#d9c7a4}.gc-flow b{font-size:1.08rem}.gc-popbar{display:flex;height:2rem;overflow:hidden;border:1px solid #879e91;border-radius:.3rem}.gc-popbar span:first-child{background:#31715c}.gc-popbar span:last-child{background:#dcab62}.gc-key{display:flex;gap:1.2rem;flex-wrap:wrap;font-size:.9rem}.gc-key span:before{content:"";display:inline-block;height:.7rem;width:.7rem;background:#31715c;margin-right:.35rem}.gc-key span+span:before{background:#dcab62}.gc-check{padding:.8rem;background:#f1f5ee;border-radius:.45rem;color:#234d40}.gc-axis{font:13px sans-serif;fill:#394b40}.gc-grid{stroke:#dce3db;stroke-width:1}.g3cases button:focus-visible,.g3cases input:focus-visible,.g3cases select:focus-visible,.g3cases summary:focus-visible{outline:3px solid #c46b32;outline-offset:2px}' +
    '</style>';

  function control(name, label, min, max, step, value, unit) {
    return '<label>' + label + '<input type="range" data-param="' + name + '" min="' + min + '" max="' + max +
      '" step="' + step + '" value="' + value + '" aria-label="' + label + '"><output data-reading="' +
      name + '">' + value + unit + '</output></label>';
  }

  function graph(label, body) {
    return '<svg class="gc-chart" viewBox="0 0 540 190" role="img" aria-label="' + label + '">' + body + '</svg>';
  }

  function text(x, y, label, anchor='middle') {
    return '<text class="gc-axis" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '">' + label + '</text>';
  }

  function zipf(q) {
    const ranks = Array.from({length: 6}, (_, i) => i + 1);
    let svg = text(38, 17, '相对人口（首位城市 = 100%）', 'start');
    for (const percent of [0, 50, 100]) {
      const y = 150 - 1.08 * percent;
      svg += '<path class="gc-grid" d="M43 ' + y + 'H525"/>' + text(38, y + 4, percent + '%', 'end');
    }
    for (const r of ranks) {
      const percent = 100 / Math.pow(r,q);
      const x = 70 + (r - 1) * 83;
      const y = 150 - 1.08 * percent;
      svg += '<rect x="' + (x - 17) + '" y="' + y + '" width="34" height="' + (150 - y) + '" rx="3" fill="' +
        (r === 2 ? '#a8613c' : '#44765f') + '"/>' + text(x, 175, '第 ' + r + ' 位');
    }
    return graph('各位序城市人口相对首位城市的比例', svg);
  }

  function cityShare(rate, year) {
    return 100 - 60 * Math.exp(-rate / 100 * year);
  }

  function simulation(rate, year) {
    const xp = t => 45 + 15.6 * t;
    const yp = share => 152 - (share - 40) * 1.9;
    let svg = text(44, 16, '城市人口占比（%）', 'start');
    for (const share of [40, 60, 80, 100]) {
      const y = yp(share);
      svg += '<path class="gc-grid" d="M45 ' + y + 'H513"/>' + text(38, y + 4, share, 'end');
    }
    for (const t of [0, 10, 20, 30]) svg += text(xp(t), 175, t + ' 年');
    for (const [m, color, dash] of [[rate, '#26694f',''],[1, '#9d602d','6 4']]) {
      const points = Array.from({length:31}, (_, t) => xp(t) + ',' + yp(cityShare(m,t))).join(' ');
      svg += '<polyline points="' + points + '" fill="none" stroke="' + color + '" stroke-width="3" stroke-dasharray="' + dash + '"/>';
    }
    const x = xp(year);
    svg += '<path d="M' + x + ' 38V152" fill="none" stroke="#647c6d" stroke-dasharray="3 5"/>' +
      '<circle cx="' + x + '" cy="' + yp(cityShare(rate, year)) + '" r="5" fill="#26694f" stroke="white" stroke-width="2"/>';
    return graph('固定 1% 迁移率基准与所选迁移率下的三十年城市人口占比曲线', svg);
  }

  const controls = [
    control('q','位序指数 q',0.4,2,0.1,1,''),
    control('m','农村向城市迁移率',0,5,.5,2,'%/年'),
    '<label>选择待检验的组合 <select data-dimension><option value="0">人口 × 面积</option><option value="1">人口 ÷ 面积</option><option value="2">人口 ÷ 面积的平方根</option></select></label>',
    control('share','A 类选择比例',0,100,1,50,'%'),
    control('sim-rate','情景迁移率',0,5,.5,3,'%/年') + control('year','观察年份',0,30,1,15,' 年')
  ];

  function render(host) {
    host.innerHTML = style + '<div class="g3cases"><div class="gc-tabs tabset" role="group" aria-label="选择地理建模方法">' +
      methods.map((method, i) => '<button type="button" data-method="' + i + '">' + method.name + '</button>').join('') +
      '</div><section class="gc-main experiment panel" data-case></section></div>';
    const body = host.querySelector('[data-case]');
    const buttons = host.querySelectorAll('[data-method]');

    function select(index) {
      const method = methods[index];
      for(const b of buttons) {
        const active = Number(b.dataset.method) === index;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('active', active);
      }
      body.innerHTML = '<h3>' + method.title + '</h3><p>' + method.intro + '</p><p class="gc-formula">' + method.formula +
        '</p><p class="gc-symbols">' + method.symbols + '</p><div class="gc-controls controls">' + controls[index] +
        '</div><figure class="gc-fig figure"><div data-plot></div><figcaption class="gc-caption">' + method.caption +
        '</figcaption></figure><div class="gc-result answer" aria-live="polite" data-result></div><details><summary>方法与检验</summary><p>' +
        method.more + '</p></details><p class="gc-source">教材依据 · ' + method.source + '</p>';
      const plot = body.querySelector('[data-plot]');
      const result = body.querySelector('[data-result]');
      const range = (name, format) => {
        const value = Number(body.querySelector('[data-param="' + name + '"]').value);
        body.querySelector('[data-reading="' + name + '"]').textContent = format(value);
        return value;
      };

      function draw() {
        if (index === 0) {
          const q = range('q', n => n.toFixed(1));
          plot.innerHTML = zipf(q);
          result.textContent = '第 2 位人口约为首位的 ' + (100 / Math.pow(2,q)).toFixed(1) + '%，第 6 位约为 ' +
            (100 / Math.pow(6,q)).toFixed(1) + '%。q 越大，位序靠后的城市与首位城市相差越大。';
        } else if (index === 1) {
          const m = range('m', n => n.toFixed(1) + '%/年');
          const moving = 60 * m / 100;
          const village = .6 - moving;
          const city = .2 + moving;
          const signed = n => (n > 0 ? '+' : '') + n.toFixed(2);
          plot.innerHTML = '<div class="gc-flow"><div>农村净变化<b>' + signed(village) + ' 万人/年</b></div>' +
            '<div>农村 → 城市<b>' + moving.toFixed(2) + ' 万人/年</b></div><div>城市净变化<b>' + signed(city) + ' 万人/年</b></div></div>';
          result.textContent = '自然增长贡献农村 0.60、城市 0.20 万人/年。调节内部迁移率，城乡合计净增始终为 0.80 万人/年。';
        } else if (index === 2) {
          const selected = Number(body.querySelector('[data-dimension]').value);
          const [expression, description] = [
            ['P × L² = P L²', '将人口乘以面积，所得量随面积扩大而增加。人口密度需要面积在分母。'],
            ['P ÷ L² = P L⁻²', '量纲吻合。同样多的人口若分布在两倍面积上，人口密度就减半。'],
            ['P ÷ L = P L⁻¹', '这表示每单位长度的人口。计算每单位面积的人口，还需再除以一个长度。']
          ][selected];
          plot.innerHTML = '<div class="gc-check"><b>所选组合的量纲</b><p class="gc-formula">' + expression + '</p></div>';
          result.textContent = description;
        } else if (index === 3) {
          const a = range('share', n => n + '%');
          const entropy = [a / 100, 1 - a / 100].reduce((h,p) => p > 0 ? h - p * Math.log(p) : h, 0);
          plot.innerHTML = '<div class="gc-popbar" role="img" aria-label="两类选择比例"><span style="width:' + a +
            '%"></span><span style="width:' + (100-a) + '%"></span></div><div class="gc-key"><span>A 类 ' + a +
            '%</span><span>B 类 ' + (100-a) + '%</span></div>';
          result.textContent = 'H = ' + entropy.toFixed(3) + ' nat。' + (a === 50 ? '两类等可能，抽到哪一类最难预判。' :
            (a === 100 || a === 0 ? '结果完全确定，信息熵为零。' : '两类比例越接近，对单次选择的预判就越困难。'));
        } else {
          const rate = range('sim-rate', n => n.toFixed(1) + '%/年');
          const year = range('year', n => n + ' 年');
          plot.innerHTML = simulation(rate,year) + '<p class="gc-caption">绿色实线为所选情景，棕色虚线为 1%/年基准。竖线标出观察年份。</p>';
          const chosen = cityShare(rate,year), base = cityShare(1,year);
          const diff = chosen - base;
          result.textContent = '第 ' + year + ' 年，基准城市人口占比为 ' + base.toFixed(1) + '%，所选情景为 ' +
            chosen.toFixed(1) + '%。' + (Math.abs(diff) < 1e-9 ? '两者此时相同。' : '情景比基准' +
            (diff > 0 ? '高 ' : '低 ') + Math.abs(diff).toFixed(1) + ' 个百分点。');
        }
      }
      for (const input of body.querySelectorAll('input[type=range]')) input.addEventListener('input', draw);
      const selectBox = body.querySelector('[data-dimension]');
      if (selectBox) selectBox.addEventListener('change', draw);
      draw();
    }
    for (const b of buttons) b.addEventListener('click', () => select(Number(b.dataset.method)));
    select(0);
  }

  chapter.cases = {
    title: '地理建模方法概述',
    question: '从观测、机制、量纲、类比或情景出发，怎样把地理问题写成可检验的模型？',
    summary: '五种方法各有出发点。可以从数据寻找关系，从机理写出过程，再用量纲检查表达式、用类比提出假设，并让仿真比较方案。',
    source: '徐建华《现代地理学中的数学方法》第三版，第 53–69 页。各互动分别标出教材公式和课堂情景。',
    render
  };
})();

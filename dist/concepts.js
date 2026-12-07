(() => {
  'use strict';

  const chapters = window.GeographyChapter ||= {};
  // Printed p. 74, Table 4.1.1. Values are in January-to-December order.
  const rain = [77.7,51.2,60.1,54.1,55.4,56.8,45.0,55.3,67.5,73.3,76.6,79.6];
  const total = rain.reduce((s,x) => s+x, 0);
  const one = n => n.toFixed(1);
  const types = [
    ['时间依赖','静态模型与动态模型','看输出是否依赖过去的状态或输入。只描述某时点的地类面积，可用静态模型；逐期更新水库蓄水量，需要动态模型。'],
    ['叠加关系','线性模型与非线性模型','检验输入的叠加能否对应到输出的叠加。若 y = ku，输入加倍，输出也加倍；若 y = ku²，输入加倍，输出变为四倍。'],
    ['变量取值','离散模型与连续模型','逐年记录人口，以年份为时间步长，就是离散时间。若用流量函数 Q(t) 描述任意时刻的变化，就是连续时间。'],
    ['结果是否唯一','确定性模型与不确定性模型','给定相同输入、初态与参数，确定性模型给出唯一结果。不确定性模型可以给出多种可能的结果，例如明日降水的概率分布。'],
    ['机制已知程度','黑色、白色与灰色模型','只掌握输入与输出时可用黑箱描述；内部机制与过程充分明确时可用白箱描述；已掌握部分结构时可用灰箱描述。'],
    ['空间差异','集中参数模型与分布参数模型','把全流域降水平均成一个输入，是集中处理；把流域分为网格，逐格表示降水和产流，可以保留空间差异。'],
    ['显式参数','非参数模型与参数模型','教材以实验记录的响应曲线说明非参数形式；若先设定 y = ax + b，再估计 a、b，就是参数形式。'],
    ['变量数目','单变量模型与多变量模型','只研究气温序列自身的变化，是单变量问题；把气温、降水等要素一起纳入分析，就是多变量问题。'],
    ['计算用途','计算模型与仿真模型','计算模型把问题转为可执行的数值计算；仿真模型还让系统按过程规则演化，例如按时步模拟流域的水量变化。']
  ];
  const features = [
    ['抽象性','研究季节起伏时保留月份和降水量，先略去与问题无直接关系的细节。'],
    ['与原型的相似性','抽象以后，模型仍要保存所研究的结构、过程或功能。'],
    ['可验证性','用独立观测核对模型给出的结果，检查假设是否适合研究对象。'],
    ['目的性','研究降水的季节差异和年际差异，需要不同的资料。'],
    ['多时空特征','先确定研究的是一个站、一个流域还是更大区域，再选日、月或年等时间尺度。'],
    ['应用性','把计算结果带回实际问题，例如判断何时应重点留意洪水。']
  ];

  function rainfallChart(annual, selected) {
    const data = annual ? [total] : rain;
    const max = annual ? 800 : 80;
    const left=49, right=537, top=25, bottom=154;
    const y = v => bottom - (bottom-top)*v/max;
    const slot=(right-left)/data.length;
    const width=annual ? 83 : slot*.65;
    const grid=[0,.25,.5,.75,1].map(f => '<line x1="'+left+'" x2="'+right+'" y1="'+y(f*max)+'" y2="'+y(f*max)+'" stroke="#cbd6ca"/><text x="'+(left-8)+'" y="'+(y(f*max)+4)+'" text-anchor="end">'+Math.round(f*max)+'</text>').join('');
    const bars=data.map((v,i) => {
      const x=left+slot*(i+.5);
      const label=annual?'12 个月合计':String(i+1);
      return '<rect x="'+(x-width/2)+'" y="'+y(v)+'" width="'+width+'" height="'+(bottom-y(v))+'" rx="2" fill="'+(annual||i===selected?'#a75333':'#44806a')+'"><title>'+label+(annual?'':' 月')+' · '+one(v)+' mm</title></rect><text x="'+x+'" y="173" text-anchor="middle">'+label+'</text>';
    }).join('');
    return '<svg role="img" aria-label="'+(annual?'12个月降水合计 '+one(total)+' 毫米':'伦敦各月降水量，7 月最少，12 月最多')+'" viewBox="0 0 555 199"><g font-family="system-ui,sans-serif" font-size="13" fill="#354a42"><text x="4" y="14">降水量 / mm</text>'+grid+bars+(annual?'':'<text x="294" y="194" text-anchor="middle">月份</text>')+'</g></svg>';
  }

  function render(host) {
    host.innerHTML = '<style>'+
      '.cc-section{--cc-line:#d2dacf;--cc-ink:#294b3e;display:grid;gap:1rem}.cc-block{border:1px solid var(--cc-line);border-radius:10px;padding:clamp(.85rem,2vw,1.35rem);background:var(--paper,#fcfcf7)}.cc-section h3{margin:0 0 .55rem;font-size:1.13rem}.cc-section p{margin:.45rem 0;line-height:1.75}.cc-tools{display:flex;gap:.45rem;align-items:center;flex-wrap:wrap;margin:.65rem 0}.cc-tools button,.cc-section select{font:inherit;border:1px solid #bccbbf;border-radius:5px;padding:.38rem .65rem;color:#244e3f;background:#fff;cursor:pointer}.cc-tools button[aria-pressed=true]{color:white;background:#315b49;border-color:#315b49}.cc-figure{margin:.55rem 0;background:#f2f5ee;border-radius:7px;padding:.55rem}.cc-figure svg{width:100%;height:auto;max-height:230px;display:block}.cc-figure figcaption{font-size:.84rem;line-height:1.5;color:#46594e}.cc-block label{display:inline-flex;align-items:center;gap:.6rem;flex-wrap:wrap}.cc-section input[type=range]{accent-color:#315b49;max-width:48vw}.cc-result{border-left:3px solid #688873;padding:.45rem .75rem;color:var(--cc-ink);background:#eef3eb}.cc-info{font-size:.86rem;color:#53645b}.cc-block details{margin:.5rem 0}.cc-block summary{cursor:pointer;font-weight:650}.cc-table{margin:.5rem 0;display:grid;grid-template-columns:minmax(6em,auto) 1fr;gap:.35rem .8rem}.cc-table dt{font-weight:650}.cc-table dd{margin:0}.cc-tools button:focus-visible,.cc-block summary:focus-visible,.cc-block select:focus-visible{outline:2px solid #ad6243;outline-offset:2px}.cc-section [hidden]{display:none!important}'+
      '</style><div class="cc-section"><section class="cc-block experiment"><h3>降水问题，应该按月看还是按年看？</h3>'+
      '<p>教材用降水说明模型的目的性。切换研究问题，观察时间尺度怎样改变你能读出的信息。</p>'+
      '<div class="cc-tools tabset" role="group" aria-label="选择研究问题"><button type="button" data-scale="month" aria-pressed="true">季节差异</button><button type="button" data-scale="year" aria-pressed="false">年际变化</button></div>'+
      '<figure class="cc-figure figure"><div data-chart></div><figcaption>伦敦月降水量取自教材第 74 页表 4.1.1。原表给出 12 个按月汇总的数值。</figcaption></figure>'+
      '<div data-month-control class="cc-tools controls"><label>突出显示月份 <input data-month type="range" min="1" max="12" value="7" aria-label="突出显示月份"> <output data-current></output></label></div>'+
      '<p class="cc-result answer" aria-live="polite" data-result></p></section>'+
      '<section class="cc-block panel"><h3>一个模型可以怎样分类？</h3><p>先选判断依据。同一流域模型可以同时是动态的、离散时间的和分布参数的。</p>'+
      '<label>判断依据 <select data-type>'+types.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')+'</select></label>'+
      '<div class="cc-result" aria-live="polite"><strong data-kind></strong><p data-explanation></p></div></section>'+
      '<section class="cc-block panel"><details><summary>地理模型的六个特点</summary><dl class="cc-table">'+features.map(([name,explanation])=>'<dt>'+name+'</dt><dd>'+explanation+'</dd>').join('')+'</dl></details>'+
      '<details><summary>地球仪、地图、计算机模拟怎样表示原型？</summary><p>地球仪按比例缩小，保留形状和位置关系，属于比例模型。地图用线条和颜色表示道路与地类，属于符号模型。计算机按规则重现流域产流过程，属于模拟模型。</p><p class="cc-info">教材第 41–42 页还举了风洞、人工降水径流试验场等例子。</p></details></section></div>';
    const monthControl=host.querySelector('[data-month-control]');
    const slider=host.querySelector('[data-month]');
    const buttons=host.querySelectorAll('[data-scale]');
    let scale='month';
    function draw(){
      const selected=Number(slider.value)-1;
      const annual=scale==='year';
      monthControl.hidden=annual;
      host.querySelector('[data-current]').textContent=(selected+1)+' 月';
      host.querySelector('[data-chart]').innerHTML=rainfallChart(annual,selected);
      for(const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.scale===scale));
      host.querySelector('[data-result]').textContent=annual?
        '这 12 个月合计 '+one(total)+' mm。要比较不同年份，须收集多个年份各自的降水总量。凭这一个合计值，无法判断逐年增减。':
        (selected+1)+' 月为 '+one(rain[selected])+' mm。12 月最多（79.6 mm），7 月最少（45.0 mm），两者相差 34.6 mm。';
    }
    for(const button of buttons) button.addEventListener('click',()=>{scale=button.dataset.scale;draw()});
    slider.addEventListener('input',draw);
    const type=host.querySelector('[data-type]');
    function classify(){
      const [,name,explanation]=types[Number(type.value)];
      host.querySelector('[data-kind]').textContent=name;
      host.querySelector('[data-explanation]').textContent=explanation;
    }
    type.addEventListener('change',classify);
    draw(); classify();
  }

  chapters.concepts = {
    title:'地理模型的概念、特点与分类',
    question:'为回答一个地理问题，应保留现实中的哪些信息？',
    summary:'地理模型是在特定目的和假设下，对地理对象、系统或过程的简化表达。它保留关键关系，使我们能解释、计算或检验一个问题。',
    source:'徐建华《现代地理学中的数学方法》第三版，第 41–47 页。降水尺度问题见第 44 页，互动图数据取自第 74 页表 4.1.1。',
    render
  };
})();

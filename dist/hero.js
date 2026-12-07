(() => {
  'use strict';

  // Relative coordinates traced from the three schematic curves of Figure 3.3.4.
  const curves = [[[0.0,1.0],[0.01,1.0],[0.02,1.0],[0.03,0.9998],[0.04,0.9986],[0.05,0.9978],[0.06,0.9978],[0.07,0.9978],[0.08,0.9976],[0.09,0.9967],[0.1,0.9956],[0.11,0.9947],[0.12,0.9939],[0.13,0.993],[0.14,0.9921],[0.15,0.9912],[0.16,0.9902],[0.17,0.9892],[0.18,0.9881],[0.19,0.9869],[0.2,0.9857],[0.21,0.9844],[0.22,0.9829],[0.23,0.9813],[0.24,0.9797],[0.25,0.9779],[0.26,0.976],[0.27,0.9739],[0.28,0.9716],[0.29,0.9693],[0.3,0.9669],[0.31,0.9644],[0.32,0.9619],[0.33,0.9592],[0.34,0.9564],[0.35,0.9536],[0.36,0.9507],[0.37,0.9478],[0.38,0.9448],[0.39,0.9416],[0.4,0.9382],[0.41,0.9346],[0.42,0.9307],[0.43,0.9266],[0.44,0.9224],[0.45,0.9183],[0.46,0.9143],[0.47,0.9103],[0.48,0.9062],[0.49,0.902],[0.5,0.8974],[0.51,0.8924],[0.52,0.887],[0.53,0.8814],[0.54,0.8756],[0.55,0.8698],[0.56,0.8641],[0.57,0.8583],[0.58,0.8524],[0.59,0.8463],[0.6,0.84],[0.61,0.8334],[0.62,0.8266],[0.63,0.8195],[0.64,0.8122],[0.65,0.8046],[0.66,0.7968],[0.67,0.7887],[0.68,0.7803],[0.69,0.7716],[0.7,0.7627],[0.71,0.7534],[0.72,0.7439],[0.73,0.7339],[0.74,0.7237],[0.75,0.713],[0.76,0.702],[0.77,0.6906],[0.78,0.6788],[0.79,0.6664],[0.8,0.6534],[0.81,0.6397],[0.82,0.6252],[0.83,0.61],[0.84,0.594],[0.85,0.5773],[0.86,0.5597],[0.87,0.5411],[0.88,0.5216],[0.89,0.5012],[0.9,0.4801],[0.91,0.4583],[0.92,0.4346],[0.93,0.4077],[0.94,0.3773],[0.95,0.3422],[0.96,0.3051],[0.97,0.2583],[0.98,0.1623],[0.99,0.0243],[1.0,0.0]],[[0.0,1.0],[0.01,0.9895],[0.02,0.9789],[0.03,0.9681],[0.04,0.957],[0.05,0.9459],[0.06,0.9346],[0.07,0.9234],[0.08,0.9136],[0.09,0.9049],[0.1,0.8962],[0.11,0.887],[0.12,0.8777],[0.13,0.8683],[0.14,0.859],[0.15,0.8499],[0.16,0.841],[0.17,0.8323],[0.18,0.8236],[0.19,0.8151],[0.2,0.8068],[0.21,0.7986],[0.22,0.7905],[0.23,0.7825],[0.24,0.7747],[0.25,0.7671],[0.26,0.7598],[0.27,0.7527],[0.28,0.7457],[0.29,0.7388],[0.3,0.7318],[0.31,0.7247],[0.32,0.7175],[0.33,0.7103],[0.34,0.7033],[0.35,0.6965],[0.36,0.69],[0.37,0.6838],[0.38,0.6777],[0.39,0.6716],[0.4,0.6656],[0.41,0.6596],[0.42,0.6535],[0.43,0.6476],[0.44,0.6417],[0.45,0.6358],[0.46,0.63],[0.47,0.6243],[0.48,0.6186],[0.49,0.6129],[0.5,0.6071],[0.51,0.6012],[0.52,0.5953],[0.53,0.5894],[0.54,0.5833],[0.55,0.5773],[0.56,0.5713],[0.57,0.5653],[0.58,0.5592],[0.59,0.553],[0.6,0.5464],[0.61,0.5394],[0.62,0.5322],[0.63,0.5246],[0.64,0.5168],[0.65,0.5088],[0.66,0.5005],[0.67,0.4919],[0.68,0.4831],[0.69,0.474],[0.7,0.4647],[0.71,0.4553],[0.72,0.4457],[0.73,0.4358],[0.74,0.4256],[0.75,0.415],[0.76,0.4039],[0.77,0.3924],[0.78,0.3805],[0.79,0.3681],[0.8,0.3554],[0.81,0.3422],[0.82,0.3285],[0.83,0.3144],[0.84,0.2998],[0.85,0.2848],[0.86,0.2693],[0.87,0.2533],[0.88,0.2369],[0.89,0.2201],[0.9,0.2031],[0.91,0.1859],[0.92,0.1682],[0.93,0.1493],[0.94,0.1292],[0.95,0.1082],[0.96,0.0855],[0.97,0.0625],[0.98,0.0426],[0.99,0.0243],[1.0,0.0]],[[0.0,1.0],[0.01,0.9753],[0.02,0.9512],[0.03,0.9275],[0.04,0.9043],[0.05,0.8819],[0.06,0.8603],[0.07,0.8397],[0.08,0.8208],[0.09,0.8036],[0.1,0.787],[0.11,0.7707],[0.12,0.7547],[0.13,0.739],[0.14,0.7236],[0.15,0.7086],[0.16,0.6939],[0.17,0.6795],[0.18,0.6654],[0.19,0.6516],[0.2,0.638],[0.21,0.6247],[0.22,0.6116],[0.23,0.5987],[0.24,0.5862],[0.25,0.574],[0.26,0.5622],[0.27,0.5507],[0.28,0.5395],[0.29,0.5286],[0.3,0.5177],[0.31,0.507],[0.32,0.4966],[0.33,0.4863],[0.34,0.476],[0.35,0.4658],[0.36,0.4555],[0.37,0.4451],[0.38,0.4348],[0.39,0.4247],[0.4,0.415],[0.41,0.4058],[0.42,0.3969],[0.43,0.3882],[0.44,0.3796],[0.45,0.3709],[0.46,0.3622],[0.47,0.3535],[0.48,0.3449],[0.49,0.3363],[0.5,0.3278],[0.51,0.3193],[0.52,0.3107],[0.53,0.3023],[0.54,0.294],[0.55,0.2859],[0.56,0.2781],[0.57,0.2706],[0.58,0.2632],[0.59,0.2558],[0.6,0.2483],[0.61,0.2406],[0.62,0.2326],[0.63,0.2248],[0.64,0.2171],[0.65,0.2097],[0.66,0.2028],[0.67,0.1961],[0.68,0.1896],[0.69,0.1831],[0.7,0.1766],[0.71,0.17],[0.72,0.1633],[0.73,0.1567],[0.74,0.15],[0.75,0.1435],[0.76,0.137],[0.77,0.1306],[0.78,0.1242],[0.79,0.1178],[0.8,0.1115],[0.81,0.1052],[0.82,0.099],[0.83,0.0927],[0.84,0.0866],[0.85,0.0806],[0.86,0.0747],[0.87,0.0689],[0.88,0.0631],[0.89,0.0575],[0.9,0.0519],[0.91,0.0465],[0.92,0.0412],[0.93,0.036],[0.94,0.0308],[0.95,0.0254],[0.96,0.0192],[0.97,0.0128],[0.98,0.007],[0.99,0.0022],[1.0,0.0]]];
  const stages = [
    { name: '幼年期', range: 'S > 0.60', detail: '大部分面积仍处于较高位置。' },
    { name: '壮年期', range: '0.35 ≤ S ≤ 0.60', detail: '高处和低处的面积较为接近。' },
    { name: '老年期', range: 'S < 0.35', detail: '低地占据较大面积，高地只占少数。' }
  ];
  const terrainCache = [];
  const round = n => Number(n.toFixed(2));
  const point = p => round(p.x) + ',' + round(p.y);
  const path = points => 'M' + points.map(point).join('L');
  const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
  const px = (u, v, z = 0) => ({ x: 287 + u * 126 - v * 94, y: 182 + u * 33 + v * 50 - z * 119 });
  const sans = "system-ui,'PingFang SC','Microsoft YaHei',sans-serif";
  const mono = "'IBM Plex Mono',ui-monospace,monospace";

  function traceHeight(stage, area) {
    const pos = clamp(area, 0, 1) * 100;
    const lo = Math.floor(pos);
    const hi = Math.min(100, lo + 1);
    return curves[stage][lo][1] * (1 - (pos - lo)) + curves[stage][hi][1] * (pos - lo);
  }

  function terrainField(u, v) {
    const w = u + .085 * Math.sin(4.6 * v + .9) + .045 * Math.cos(7.1 * v);
    const t = v + .10 * Math.sin(4.3 * u + 1.5);
    const gauss = (cx, cy, sx, sy, tilt) => {
      const x = w - cx, y = t - cy;
      return Math.exp(-Math.pow((x + tilt * y) / sx, 2) - Math.pow(y / sy, 2));
    };
    const ridges = .88 * gauss(-.30, -.12, .31, .73, -.36)
      + .81 * gauss(.13, .02, .28, .76, .58)
      + .71 * gauss(.49, -.28, .20, .52, -.48)
      + .36 * gauss(-.65, -.29, .23, .47, .22);
    return ridges + .022 * Math.sin(8 * w - 3 * t) + .014 * Math.cos(11 * t + 4 * w)
      - .13 * (Math.pow(u, 4) + Math.pow(v, 4));
  }

  const cells = 32;
  const nodes = [];
  for (let j = 0; j <= cells; j++) {
    for (let i = 0; i <= cells; i++) {
      const u = 2 * i / cells - 1, v = 2 * j / cells - 1;
      nodes.push({ u, v, raw: terrainField(u, v) });
    }
  }
  // Equal-area grid nodes are assigned heights by their descending elevation rank.
  [...nodes].sort((a, b) => b.raw - a.raw).forEach((p, i) => { p.area = i / (nodes.length - 1); });

  function terrain(stage) {
    if (terrainCache[stage]) return terrainCache[stage];
    const grid = nodes.map(p => {
      const h = traceHeight(stage, p.area);
      return { ...p, h, ...px(p.u, p.v, h) };
    });
    const at = (i, j) => grid[j * (cells + 1) + i];
    const faceParts = [];
    const corner = [px(-1,-1), px(1,-1), px(1,1), px(-1,1)];
    const floor = corner.map(p => ({x:p.x, y:p.y+9}));
    let s = '<g fill="none" stroke="#557d88" stroke-width=".65" opacity=".49">';
    for (let i = -7; i <= 7; i++) {
      const offset = i / 5;
      s += '<path d="' + path([px(offset,-1.35,-.09),px(offset,1.35,-.09)]) + '"/>';
      s += '<path d="' + path([px(-1.35,offset,-.09),px(1.35,offset,-.09)]) + '"/>';
    }
    s += '</g>';
    const rows = Array.from({length:cells+1}, (_, i) => i);
    const right = rows.map(j => at(cells,j)), left = rows.map(i => at(i,cells));
    s += '<path d="' + path([...right, floor[2], floor[1]]) + 'Z" fill="#406c74" stroke="#84a7a1" stroke-width=".55"/>';
    s += '<path d="' + path([...left, floor[2], floor[3]]) + 'Z" fill="#294e5b" stroke="#82a49e" stroke-width=".55"/>';
    const cuts = [.10,.20,.30,.40,.50,.60,.70,.80,.90];
    function triangle(a,b,c,wireA,wireB) {
      const du1=b.u-a.u, dv1=b.v-a.v, du2=c.u-a.u, dv2=c.v-a.v;
      const dz1=b.h-a.h, dz2=c.h-a.h, den=du1*dv2-du2*dv1;
      const slopeU=(dz1*dv2-dz2*dv1)/den, slopeV=(du1*dz2-du2*dz1)/den;
      const light = clamp((.71 + .44*slopeU + .55*slopeV) / Math.hypot(1, .83*slopeU, .83*slopeV), -.8, 1);
      const h=(a.h+b.h+c.h)/3;
      const tint=clamp(.35+.33*light+.29*h,0,1);
      const rgb=[Math.round(24+135*tint), Math.round(66+130*tint), Math.round(80+104*tint)];
      const fill='rgb('+rgb.join(',')+')';
      let facet='<path d="'+path([a,b,c])+'Z" fill="'+fill+'" stroke="'+fill+'" stroke-width=".65" stroke-linejoin="round"/>';
      if (wireA) facet+='<path d="'+path([a,b])+'" stroke="#193e4a" opacity=".36" stroke-width=".55"/>';
      if (wireB) facet+='<path d="'+path([b,c])+'" stroke="#193e4a" opacity=".36" stroke-width=".55"/>';
      const min=Math.min(a.h,b.h,c.h), max=Math.max(a.h,b.h,c.h);
      for (const level of cuts) {
        if (min>level || max<=level) continue;
        const lines=[];
        for (const [p,q] of [[a,b],[b,c],[c,a]]) {
          if ((p.h<=level) === (q.h<=level)) continue;
          const t=(level-p.h)/(q.h-p.h);
          lines.push({ x:p.x+(q.x-p.x)*t, y:p.y+(q.y-p.y)*t });
        }
        if(lines.length===2) facet+='<path d="'+path(lines)+'" stroke="'+(level===.50?'#f5d4a2':'#d6e5cf')+'" stroke-width="'+(level===.50?1.35:.78)+'" fill="none" opacity=".93"/>';
      }
      faceParts.push(facet);
    }
    for (let d=0;d<=2*(cells-1);d++) {
      for (let j=Math.max(0,d-cells+1);j<=Math.min(d,cells-1);j++) {
        const i=d-j, a=at(i,j), b=at(i+1,j), c=at(i+1,j+1), e=at(i,j+1);
        triangle(a,b,e,j%2===0,false);
        triangle(b,c,e,(i+1)%2===0,(j+1)%2===0);
      }
    }
    s += faceParts.join('');
    s += '<path d="'+path([floor[3],floor[2],floor[1]])+'" fill="none" stroke="#a4c5ba" opacity=".7" stroke-width=".8"/>';
    s += '<g transform="translate(47 41)" stroke="#a4bec2" fill="none"><path d="M0 8L4 0L8 8M4 0V22" stroke-width="1.2"/></g><text x="51" y="35" fill="#c3d5d2" font-family="'+mono+'" font-size="10" text-anchor="middle">N</text>';
    s += '<g transform="translate(450 32)" fill="#c6d3c9" font-family="'+sans+'" font-size="11"><path d="M0 0h17" fill="none" stroke="#e2d4b4" stroke-width="1.2"/><text x="23" y="4">等高线</text></g>';
    terrainCache[stage] = s;
    return s;
  }

  function chart(stage) {
    const xp=x=>70+430*x, yp=y=>220-174*y;
    let s='';
    for (const t of [0,.25,.50,.75,1]) {
      s+='<path d="M'+xp(t)+' 46V220M70 '+yp(t)+'H500" stroke="#52717c" fill="none" opacity=".48" stroke-dasharray="2 4"/>';
      s+='<g fill="#c5d4d4" font-family="'+mono+'" font-size="11"><text x="'+xp(t)+'" y="238" text-anchor="middle">'+t+'</text><text x="59" y="'+(yp(t)+4)+'" text-anchor="end">'+t+'</text></g>';
    }
    const active = curves[stage].map(([x,y])=>({x:xp(x),y:yp(y)}));
    s+='<path d="'+path(active)+'L500 220H70Z" fill="#e6b875" opacity=".10"/>';
    for(const k of [0,1,2].filter(i=>i!==stage).concat(stage)){
      const pts=curves[k].map(([x,y])=>({x:xp(x),y:yp(y)}));
      s+='<path d="'+path(pts)+'" fill="none" stroke="'+(k===stage?'#f5c781':'#8ab3b6')+'" stroke-width="'+(k===stage?3:1.4)+'" opacity="'+(k===stage?1:.73)+'" '+(k===stage?'':'stroke-dasharray="4 4"')+'/>';
    }
    s+='<path d="M70 42V220H505" fill="none" stroke="#c4d6d4"/>';
    s+='<g fill="#e2e9dd" font-family="'+sans+'" font-size="13"><text x="52" y="27">相对高程 h/H</text><text x="285" y="265" text-anchor="middle">相对面积 a/A</text></g>';
    return s;
  }
  const css = `
    .basin-plate{color:#f7f5e8;background:#142f40;border:1px solid #2a4654;box-shadow:0 12px 34px #152d3914;border-radius:14px;overflow:hidden;font-family:system-ui,"PingFang SC","Microsoft YaHei",sans-serif;text-align:left;min-width:0}
    .basin-plate *{box-sizing:border-box}
    .basin-plate .bp-head{padding:20px 23px 0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
    .basin-plate .bp-kicker{display:block;color:#b9cfcb;font:10px/1.5 ui-monospace,monospace;letter-spacing:.1em;margin-bottom:3px}
    .basin-plate .bp-heading{margin:0;color:#fff6e7;font:600 clamp(18px,2.1vw,24px)/1.45 "Songti SC","STSong",serif;letter-spacing:.03em}
    .basin-plate .bp-mode{display:flex;flex-shrink:0;margin-top:6px;padding:3px;border:1px solid #63818a;border-radius:5px;gap:2px}
    .basin-plate button{color:#cadddc;border:0;cursor:pointer;background:transparent;font:inherit;line-height:1.4;box-shadow:none;transform:none}
    .basin-plate .bp-mode button{font-size:12px;padding:4px 8px;border-radius:3px;min-height:25px}
    .basin-plate .bp-mode button[aria-pressed=true]{color:#183841;background:#deede4}
    .basin-plate button:hover{color:white;background:#365564}
    .basin-plate button:focus-visible{outline:2px solid #ffd797;outline-offset:2px}
    .basin-plate .bp-image{background:radial-gradient(ellipse at 50% 65%,#254a54 0%,#173547 55%,#142f40 78%);margin:0;padding:0;line-height:0}
    .basin-plate .bp-image svg{display:block;width:100%;height:auto;max-height:305px;min-width:0}
    .basin-plate .bp-bottom{border-top:1px solid #42606c;padding:13px 22px 15px;background:#173242}
    .basin-plate .bp-stages{display:flex;justify-content:space-between;gap:5px}
    .basin-plate .bp-stages button{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:6px 3px;border:1px solid #54727b;border-radius:4px;font-size:13px;font-weight:500}
    .basin-plate .bp-stages button[aria-pressed=true]{border-color:#efd09b;color:#fce2b2;background:#374747}
    .basin-plate .bp-icon{width:22px;height:12px}
    .basin-plate .bp-result{margin:10px 0 0;color:#dfeae3;font-size:12px;line-height:1.65;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap}
    .basin-plate .bp-value{font:600 12px/1.65 ui-monospace,monospace;color:#f4d29a}
    .basin-plate .bp-source{margin:0;padding:9px 22px 11px;background:#102937;color:#abc1c5;font-size:10px;line-height:1.6}
    @media(max-width:480px){.basin-plate .bp-head{padding:14px 14px 0}.basin-plate .bp-heading{font-size:17px}.basin-plate .bp-mode button{font-size:11px;padding:3px 5px}.basin-plate .bp-bottom{padding:10px 13px 12px}.basin-plate .bp-stages button{font-size:12px}.basin-plate .bp-result{gap:4px 8px}.basin-plate .bp-source{padding:8px 13px}.basin-plate .bp-image svg{min-height:145px}}
  `;
  function stageIcon(k) {
    const d=['M1 1C13 1 19 2 21 11','M1 1C8 3 13 9 21 11','M1 1C3 8 10 10 21 11'][k];
    return '<svg class="bp-icon" viewBox="0 0 22 12" aria-hidden="true"><path d="'+d+'" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  }
  window.renderBasin = function renderBasin(host) {
    let stage=1, view='terrain';
    host.innerHTML='<style>'+css+'</style><section class="basin-plate" aria-label="流域地貌交互图"><div class="bp-head"><div><span class="bp-kicker">FIG. 3.3.4</span><h2 class="bp-heading">流域面积与高程</h2></div><div class="bp-mode" role="group" aria-label="图形视角"><button type="button" data-bp-view="terrain">立体地形</button><button type="button" data-bp-view="curve">教材曲线</button></div></div><div class="bp-image"></div><div class="bp-bottom"><div class="bp-stages" role="group" aria-label="地貌发育阶段">'+stages.map((s,i)=>'<button data-bp-stage="'+i+'" type="button">'+stageIcon(i)+s.name+'</button>').join('')+'</div><p class="bp-result" aria-live="polite"></p></div><p class="bp-source"></p></section>';
    const image=host.querySelector('.bp-image'), result=host.querySelector('.bp-result'), source=host.querySelector('.bp-source');
    const stageButtons=[...host.querySelectorAll('[data-bp-stage]')], views=[...host.querySelectorAll('[data-bp-view]')];
    function draw() {
      const current=stages[stage];
      stageButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===stage)));
      views.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.bpView===view)));
      const label=current.name+(view==='terrain'?'流域地形构造示意':'相对面积与相对高程曲线');
      image.innerHTML='<svg viewBox="0 0 570 280" role="img" aria-label="'+label+'">'+(view==='terrain'?terrain(stage):chart(stage))+'</svg>';
      result.innerHTML='<span class="bp-value">'+current.range.replace('<','&lt;')+'</span><span>'+current.detail+'</span>';
      source.textContent=view==='terrain'?'立体形态按教材曲线构造，用于示意。分期阈值 S 见表 3.3.1（第 68 页）。':'实线按图 3.3.4（第 67 页）描点重绘，虚线供比较。曲线下面积 S 的分期见表 3.3.1。';
    }
    stageButtons.forEach((b,i)=>b.addEventListener('click',()=>{stage=i;draw()}));
    views.forEach(b=>b.addEventListener('click',()=>{view=b.dataset.bpView;draw()}));
    draw();
  };
})();

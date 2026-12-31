// All figures are drawn at display resolution from the values in the exercises.
const PATHS = {
  layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  book:'<path d="M12 21c-3-2-5-2-10-2V4c5 0 7 0 10 2 3-2 5-2 10-2v15c-5 0-7 0-10 2Zm0-15v15"/>',
  wrong:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m-6 0 6-6"/>',
  review:'<path d="M4 7v5h5M4.2 12a8.2 8.2 0 1 1 2.1 6M12 8v4l2.5 2"/>',
  bookmark:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon:'<path d="M20.8 14.2A9.2 9.2 0 0 1 9.8 3 9.2 9.2 0 1 0 20.8 14.2Z"/>',
  down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',left:'<path d="m15 6-6 6 6 6"/>',
  check:'<path d="m4 12 5 5L20 6"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  clock:'<circle cx="12" cy="12" r="9.3"/><path d="M12 6v6l4 2"/>',
  shuffle:'<path d="M3 5h2c6 0 8 14 14 14h2m-4-4 4 4-4 4M3 19h2c2 0 3.8-2 5-4M14 9c1.2-2 3-4 5-4h2m-4-4 4 4-4 4"/>',
  enter:'<path d="M20 4v9a2 2 0 0 1-2 2H3m5-5-5 5 5 5"/>',
  back:'<path d="M21 12H3m7-7-7 7 7 7"/>',next:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  translate:'<path d="M2 5h12M8 2v3m3 0c0 5-3.4 9-8 12M5 8c1 3 3.6 5.5 6 7m1 6 5-13 5 13m-8-4h6"/>',
  redo:'<path d="M3 4v6h6M3.4 10a9 9 0 1 1 2 8"/>',
  pen:'<path d="m4 15-1 6 6-1L21 8a2 2 0 0 0 0-3l-2-2a2 2 0 0 0-3 0ZM14 5l5 5"/>',
  file:'<path d="M5 3h10l4 4v14H5zM14 3v6h5M9 13h6M9 17h4"/>',
  keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M9 15h6"/>',
  saved:'<path d="M7 18a5 5 0 0 1-1.4-9.8 7 7 0 0 1 13 1.5A4.3 4.3 0 0 1 17 18M9 15l2 2 4-5"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  filter:'<path d="M3 5h18M6 12h12m-9 7h6"/>',
  tick:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  share:'<path d="m10 13 4-4M8 9l-3 3a5 5 0 0 0 7 7l3-3m1-2 3-3a5 5 0 0 0-7-7L9 7"/>'
}
function icon(name,size=18){
  return '<svg class="ic" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+PATHS[name]+'</svg>'
}
// A height field, with hidden grid segments removed by painting back to front.
function landscape(){
  const peak=(x,c,w)=>Math.exp(-(((x-c)/w)**2))
  const point=(x,t)=>{
    const u=x+86*t-28*t*Math.cos(x/75)
    const h=82*peak(x,352,99)*peak(t,.32,.36)+52*peak(x,620,122)*peak(t,.48,.5)
      +42*peak(x,130,105)*peak(t,.74,.43)+15*Math.cos(x/71-6*t)+9*Math.sin(x/36-3*t)
    return u.toFixed(1)+','+(106+t*85-h).toFixed(1)
  }
  let mesh=''
  for(let k=0;k<27;k++){
    const row=[0,1].map(s=>Array.from({length:73},(_,i)=>point(i*11-75,(k+s)/27)))
    mesh+='<path d="M'+row[0].join('L')+'L'+row[1].slice().reverse().join('L')+'Z" fill="var(--hill)" stroke="none"/><path d="M'+row[0].join('L')+row[1].map((p,i)=>'M'+row[0][i]+'L'+p).join('')+'"/>'
  }
  return `<svg viewBox="0 0 675 158" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="haze"><stop stop-color="var(--scene)" /><stop offset=".34" stop-color="var(--scene)" stop-opacity="0"/></linearGradient>
    <linearGradient id="orb" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#ffa671"/><stop offset="1" stop-color="#ffca96"/></linearGradient>
    <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".88" fill="var(--mesh)" opacity=".28"/></pattern></defs>
    <path fill="url(#dots)" d="M0 0H675V158H0z"/>
    <circle cx="505" cy="78" r="43" fill="url(#orb)"/>
    <g stroke="var(--mesh)" stroke-width=".85" fill="none" opacity=".67"><path d="M136 46h12m-6-6v12m85-30h8m-4-4v8m385 17h12m-6-6v12M448 14h9m-4.5-4v8"/><path d="M232 35v95M380 12v95M576 64v75" stroke-dasharray="3 4"/></g>
    <g stroke="var(--mesh)" stroke-width=".76" fill="none" stroke-linejoin="round">${mesh}</g>
    <path fill="url(#haze)" d="M0 0H675V158H0z"/></svg>`
}
function table(rows){
  return '<div class="scroll"><table>'+rows.map((r,i)=>'<tr>'+r.map(v=>i?'<td>'+v+'</td>':'<th scope="col">'+v+'</th>').join('')+'</tr>').join('')+'</table></div>'
}
function chart(label,w,h,content){
  return '<svg class="figure" viewBox="0 0 '+w+' '+h+'" style="max-width:'+w+'px" role="img" aria-label="'+label+'">'+content+'</svg>'
}
function matrix(name,rows){
  return '<span>'+name+' = </span><div class="matrix">'+rows.flatMap(n=>Array(3).fill('<b>'+n+'</b>')).join('')+'</div>'
}
function exhibit(id,zh){
  const n=Number(id.slice(1))
  if(id[0]!=='N')return ''
  const translated={Epoch:'轮次','Training loss':'训练损失','Validation loss':'验证损失',
    Layer:'层号',Op:'操作',Kernel:'核大小',Stride:'步长',Pad:'填充',Channels:'输出通道数',Side:'边长',Conv:'卷积',MaxPool:'最大池化',
    Detector:'检测器',Proposals:'区域提议','Conv features':'卷积特征',Classifier:'分类器','Box regression':'边框回归',
    'Per region':'每个区域单独计算',Separate:'独立回归器','Selective search':'选择性搜索',Shared:'整图共享','In-network':'网络内回归',
    Prediction:'预测框',Confidence:'置信度','IoU with A':'与 A 的 IoU','IoU with B':'与 B 的 IoU',Policy:'策略','Mean reward':'平均奖励'}
  const questionTable=rows=>table(zh?rows.map(row=>row.map(x=>translated[x]?x+'<br>'+translated[x]:x)):rows)
  if(n===17){
    const ticks=Array.from({length:5},(_,i)=>`<path d="M${54+29*i} 16V161 M25 ${132-29*i}H170" stroke="var(--line)"/><text x="${54+29*i}" y="181" text-anchor="middle">${i+1}</text><text x="8" y="${137-29*i}">${i+1}</text>`).join('')
    return chart('Class A (1,0), (4,2), (3,4). Class B (0,2), (2,1).',325,194,ticks+`<path d="M25 6v155h161m-5-4 5 4-5 4M21 11l4-5 4 5" fill="none" stroke="currentColor"/><text x="6" y="180">O</text><text x="191" y="165">x</text><text x="6" y="10">y</text>
     <g fill="var(--ink)"><circle cx="54" cy="161" r="5"/><circle cx="141" cy="103" r="5"/><circle cx="112" cy="45" r="5"/><circle cx="222" cy="64" r="5"/></g><path d="m25 97 6 6-6 6-6-6zM83 126l6 6-6 6-6-6zM222 98l6 6-6 6-6-6z" fill="var(--card)" stroke="var(--accent)" stroke-width="2.5"/><text x="239" y="69">Class A${zh?' 甲':''}</text><text x="239" y="109">Class B${zh?' 乙':''}</text>`)
  }
  if(n===24)return '<div class="formula">x &nbsp;→&nbsp; wx − 1 &nbsp;→&nbsp; ReLU &nbsp;→&nbsp; h &nbsp;→&nbsp; × v &nbsp;→&nbsp; ŷ</div>'
  if(n===27)return questionTable([['Epoch',1,2,3,4],['Training loss','0.63','0.38','0.21','0.12'],['Validation loss','0.68','0.45','0.49','0.57']])
  if(n===33)return '<div class="matrices">'+matrix('X',[1,4,7])+matrix('K',['−1',0,1])+'</div>'
  if(n>=35&&n<=37)return questionTable([['Layer','Op','Kernel','Stride','Pad','Channels','Side'],[1,'Conv','3×3',2,1,8,'①'],[2,'MaxPool','2×2',2,0,8,'②'],[3,'Conv','3×3',1,1,16,'②']])
  if(n===42)return questionTable([['Detector','Proposals','Conv features','Classifier','Box regression'],['R-CNN','①','Per region','②','Separate'],['SPP-Net','Selective search','③','④','Separate'],['Fast R-CNN','⑤','Shared','Softmax','⑥'],['Faster R-CNN','⑦','⑧','Softmax','In-network']])
  if(n===43)return chart('Two squares of side 4, offset by (2,1)',190,132,'<rect x="20" y="6" width="96" height="96" fill="#11978622" stroke="var(--accent)" stroke-width="2"/><rect x="68" y="30" width="96" height="96" fill="#fb9b642b" stroke="#e68347" stroke-width="2"/><text x="32" y="28">A</text><text x="140" y="115">B</text>')
  if(n===44)return questionTable([['Prediction','Confidence','IoU with A','IoU with B'],[1,'0.96','0.83','0.12'],[2,'0.85','0.71','0.18'],[3,'0.72','0.20','0.65']])
  if(n===56||n===57)return '<div class="formula">cₜ = ① × cₜ₋₁ + ② × '+(zh?'候选记忆':'candidate')+'<br>hₜ = ③ × tanh(cₜ)</div>'
  if(n>=60&&n<=64)return '<pre>Q = nn.Linear(128, 64, bias=False)(X)\nK = nn.Linear(128, 64, bias=False)(X)\nV = nn.Linear(128, 32, bias=False)(X)\nY = f(QKᵀ / c) V</pre>'
  if(n===78)return questionTable([['Policy','Mean reward','KL'],['A','2.2','0.30'],['B','1.8','0.10']])
  return ''
}

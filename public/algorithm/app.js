(()=>{
'use strict';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const here='/algorithm/',bank=here+'questions/',isQ=document.body.dataset.page==='bank';
const titles=['全部章节','稳定匹配','算法分析','图与遍历','贪心算法','分治算法','动态规划','网络流','复杂性理论'];
const idx=i=>String(i).padStart(2,'0');
const paths={
 book:'M12 6Q8 3 3 5v14q5-2 9 1 4-3 9-1V5q-5-2-9 1v14',
 sheets:'M8 3h12v15H8z M4 7v14h12 M11 8h6m-6 4h4',
 find:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zm-2 5 5 6',
 moon:'M20.5 14A9 9 0 1 1 10 3.5 8 8 0 0 0 20.5 14Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 right:'M4 12h16m-6-6 6 6-6 6',
 chevron:'m6 9 6 6 6-6',
 box:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 file:'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6m-6 4h4',
 graph:'M9 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0ZM2 18a3 3 0 1 0 6 0 3 3 0 1 0-6 0Zm14 0a3 3 0 1 0 6 0 3 3 0 1 0-6 0ZM6 15l5-7m2 0 5 7M8 18h8',
 mark:'M6 3h12v18l-6-4-6 4z',
 error:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v6m0 3h.01',
 list:'M4 6h16M4 12h16M4 18h16',close:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1',
 copy:'M9 8h11v13H9zM5 16H4V3h11v1',home:'M4 10l8-7 8 7v10H4zM10 20v-6h4v6',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
 edit:'m4 15 12-12 5 5L9 20l-6 1 1-6ZM14 5l5 5',bolt:'M13 2 4 14h7l-1 8 10-13h-8z'
};
const icon=(key,n=18)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem('sf-v1-'+k))??fallback}catch{return fallback}};
const write=(k,val)=>{try{localStorage.setItem('sf-v1-'+k,JSON.stringify(val))}catch{toast('浏览器未允许本地保存，本次进度仅在当前页有效')}};
const seen=new Set(read('seen',[])),saved=read('saved',{}),progress=read('progress',{}),drafts=read('drafts',{});
const qlink=id=>bank+'#q/'+id;
const sorted=[...questions].sort((a,b)=>(b.year||0)-(a.year||0));
const src=q=>q.year?`${q.year} 秋 · ${q.number}`:q.ref?`作业 ${q.ref} · 改编`:'仿期末';
const active=b=>b?' active':'';
const main=$('#main'),dialog=$('#search');
let page='',term='',timer;
function toast(s){clearTimeout(timer);$('#notice').textContent=s;$('#notice').classList.add('on');timer=setTimeout(()=>$('#notice').classList.remove('on'),2100)}
const modeIcon=()=>icon(document.documentElement.dataset.theme==='dark'?'sun':'moon',19);
$('#top').innerHTML=`<div class="topin">
<button id="menu" class="icon" aria-label="打开目录" aria-expanded="false">${icon('list',21)}</button>
<a class="brand" href="${here}"><img src="${here}mark.svg" alt="" width="33" height="33">算分手册</a>
<nav><a href="${here}" class="${active(!isQ)}">${icon('book')}知识与模板</a><a href="${bank}" class="${active(isQ)}">${icon('sheets')}分类题库</a></nav>
<div class="tools"><button id="find" aria-label="搜索全站">${icon('find')}<span>搜索知识点或题目</span><kbd>⌘ K</kbd></button>
<button id="theme" class="icon" aria-label="切换深浅色" title="切换深浅色">${modeIcon()}</button></div></div>`;
$('#theme').onclick=()=>{const d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';try{localStorage.setItem('sf-theme',d.theme)}catch{}$('#theme').innerHTML=modeIcon()};
function menu(on=false){document.body.classList.toggle('drawer',on);$('#cover').hidden=!on;$('#menu').setAttribute('aria-expanded',on)}
$('#menu').onclick=()=>menu(!document.body.classList.contains('drawer'));$('#cover').onclick=()=>menu();
const state=q=>progress[q.id]?.ok===false?'wrong':progress[q.id]?.ok?'pass':'new';
function sidebar(){
 const links=isQ?[['all','全部题目','box'],['mark','我的收藏','mark'],['wrong','错题回顾','error']]:[['home','考前速览','box'],['templates','大题模板','file'],['npc','NPC 精讲','graph']];
 const count=key=>key==='all'?questions.length:key==='mark'?questions.filter(q=>saved[q.id]).length:questions.filter(q=>state(q)==='wrong').length;
 const sidePage=isQ?listState.group:page;
 const row=([key,label,symbol])=>`<a class="side-link${active(sidePage===key)}" href="#${isQ?(reviewMode?'answers/':'list/'):''}${key}">${icon(symbol)}${label}${isQ?`<small>${count(key)}</small>`:key==='npc'?'<span class="pill">重点</span>':''}</a>`;
 const total=isQ?questions.length:8,done=isQ?questions.filter(q=>state(q)!=='new').length:seen.size;
 $('#side').innerHTML=`<div class="sidecap">${isQ?'练习记录':'快速入口'}<button type="button" aria-label="关闭目录" class="icon close-side">${icon('close')}</button></div>
 ${links.map(row).join('')}<div class="sep"></div><div class="sidecap">${isQ?'按章节练习':'课程目录'}</div>
 ${titles.slice(1).map((title,j)=>`<a class="side-link chapter${active(sidePage==='ch'+(j+1))}" href="#${isQ?(reviewMode?'answers/':'list/'):''}ch${j+1}"><span>${idx(j+1)}</span>${title}${isQ?`<small>${questions.filter(q=>q.topic===j+1).length}</small>`:seen.has(j+1)?icon('check',15):''}</a>`).join('')}
 <div class="footprogress"><div>${isQ?'已练题目':'已复习章节'}<b>${done} / ${total}</b></div><progress value="${done}" max="${total}"></progress></div>
 <a class="return" href="/">${icon('home',15)} 个人主页</a>`;
 $('.close-side').onclick=()=>menu();
}
const label=s=>`<span class="tag">${esc(s)}</span>`;
const next=(s,link,cl='plainlink')=>`<a class="${cl}" href="${link}">${esc(s)} ${icon('right',16)}</a>`;
const printBtn=`<button class="icon print" data-print aria-label="打印当前内容" title="打印当前内容">${icon('print',19)}</button>`;
const title=(s,lead,action='')=>`<div class="title"><div><h1>${esc(s)}</h1><p>${esc(lead)}</p></div><div class="headacts">${action}</div></div>`;
function table(rows){return `<div class="tablewrap"><table>${rows.map((r,i)=>`<tr>${r.map(s=>i?`<td>${esc(s)}</td>`:`<th>${esc(s)}</th>`).join('')}</tr>`).join('')}</table></div>`}
function related(ids){
 return `<div class="rel">${ids.map(id=>questions.find(q=>q.id===id)).filter(Boolean).map(q=>`<a href="${qlink(q.id)}">${label(src(q))} <b>${esc(q.title)}</b> ${icon('right',16)}</a>`).join('')}</div>`
}
const shortcuts='<div class="mobile-links"><button class="plainlink" data-menu>'+icon('list',15)+'章节目录</button><a href="#templates">'+icon('file',15)+'大题模板</a><a href="#npc">'+icon('graph',15)+'NPC 精讲</a></div>';
const info=`<footer><div>按 15 讲课件与 2022–2024 秋季试卷整理。题目经重述，解析供复习参考。</div><div>作业变式参考 <a href="https://github.com/Phimos/PKU-Algorithm-Design-2021-Fall/tree/main/assignments" target="_blank" rel="noopener noreferrer">PKU Algorithm Design 2021 Fall ↗</a> · 进度仅保存在本机浏览器</div></footer>`;
function examIndex(){
 const names=[['MST 唯一性','时钟同步','幂次面值找零'],['网格极小值','逆序区间对','有序矩阵查找'],['环形数组归并','双城常住地','最轻硬币方案'],['单边扩容','助教答疑排班','奖学金分配'],['燕园游桥','击中集','限度数 VC']];
 return `<div class="section-title"><h2>历年大题索引</h2>${next('全部真题',bank+'#list/all/exam')}</div>
 <div class="examgrid"><div class="gridrow labels"><span>考点</span>${[2024,2023,2022].map(y=>`<a href="${bank}#list/all/${y}">${y} 秋</a>`).join('')}</div>
 ${names.map((row,i)=>`<div class="gridrow"><a href="#ch${i+4}">${['贪心','分治','动态规划','网络流','复杂性'][i]}</a>${[24,23,22].map(y=>{let id=y+'-'+(i+2);return `<a href="${qlink(id)}"><span>${row[y-22]}</span><small>${questions.find(q=>q.id===id).points} 分</small></a>`}).join('')}</div>`).join('')}</div>`;
}
function graph(stage=0){
 const nodes=[[32,89],[126,28],[126,149],[223,87],[323,28],[323,149]];
 const edges=['01','02','12','13','23','14','34','35','25'];
 const chosen=stage?[0,4,5]:[1,2,3];
 let lines='';
 for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){
  if(edges.includes(''+a+b)===(stage===2))continue;
  let [x,y]=nodes[a],[xx,yy]=nodes[b];
  const hot=stage===2&&chosen.includes(a)&&chosen.includes(b);
  lines+=`<line x1="${x}" y1="${y}" x2="${xx}" y2="${yy}" stroke="${hot?'var(--brand)':'var(--wire)'}" stroke-width="${hot?3.5:2}"/>`;
 }
 return `<svg viewBox="0 0 356 180" class="network" role="img" aria-label="${['原图的 B、C、D 覆盖全部边','原图中 A、E、F 互不相邻','补图中 A、E、F 两两相邻'][stage]}">${lines}${nodes.map(([x,y],j)=>{
 const on=chosen.includes(j);
 return `<g transform="translate(${x},${y})">${on?'<circle r="26" fill="var(--brand)" opacity=".12"/>':''}<circle r="18" fill="${on?'var(--solid)':'var(--paper)'}" stroke="${on?'var(--solid)':'var(--wire)'}" stroke-width="2"/><text text-anchor="middle" y="6" fill="${on?'white':'var(--ink)'}" font-size="17" font-weight="600">${'ABCDEF'[j]}</text></g>`;
 }).join('')}</svg>`
}
function demo(stage=0){
 const copy=[['顶点覆盖','选中 B、C、D 就能覆盖全部 9 条边。切到独立集，看看剩下的三个点有什么关系。'],['独立集','换成剩下的 A、E、F。它们之间没有边，否则原来的覆盖就漏了一条边。'],['补图中的团','仍选 A、E、F，把边与非边互换。三个点两两相连，在补图中构成大小为 3 的团。']];
 return `<div class="graph-demo"><div class="graphcopy"><div class="eyebrow">${icon('graph',17)} NPC 归约图解</div><h2>${copy[stage][0]}</h2><p aria-live="polite">${copy[stage][1]}</p>${page==='npc'?next('回到图谱','#npc'):next('进入 NPC 精讲','#npc','primary')}</div><div class="graphpic">${graph(stage)}<div class="switcher" role="group" aria-label="选择图示">${['顶点覆盖','独立集','补图中的团'].map((s,j)=>`<button data-graph="${j}" aria-pressed="${j===stage}">${s}</button>`).join('')}</div></div></div>`
}
function split(model=0){
 const selected=[['v','xz'],['abcd','abcdy'],['vcd','xycd']][model];
 const draw=i=>{
 let positions={a:[25,25],b:[25,135],c:[261,25],d:[261,135],...(i?{x:[73,80],y:[143,80],z:[213,80]}:{v:[143,80]})};
 return `<div><b>${i?'拆点后':'原图'} · 选 ${selected[i].length} 个点</b><svg viewBox="0 0 286 160" role="img" aria-label="已选${selected[i]}">${(i?['ax','bx','xy','yz','cz','dz']:['av','bv','cv','dv']).map(([a,b])=>`<path d="M${positions[a]}L${positions[b]}" stroke="var(--wire)" stroke-width="2.4"/>`).join('')}${Object.entries(positions).map(([key,xy])=>{
 const on=selected[i].includes(key);
 return `<g transform="translate(${xy})"><circle r="17" stroke-width="2" stroke="${on?'var(--solid)':'var(--wire)'}" fill="${on?'var(--solid)':'var(--paper)'}"/><text text-anchor="middle" y="5" fill="${on?'white':'var(--ink)'}" font-size="16">${key}</text></g>`
 }).join('')}</svg></div>`
 };
 return `<div class="splitdemo"><div class="switcher">${['原图选 v','原图不选 v','反推选 x、y'].map((s,j)=>`<button data-split="${j}" aria-pressed="${model===j}">${s}</button>`).join('')}</div><div class="sketch">${draw(0)}<b>${model===2?'←':'→'}</b>${draw(1)}</div><small>实心点已选 · 每次拆点，覆盖预算增加 1</small></div>`
}
const traps=[
 [1,'稳定匹配的结果唯一吗？','偏好严格且完整时，固定由哪一侧提议，任意合法执行顺序的结果相同。换提议方可能得到另一组稳定匹配。'],
 [2,'O、Ω、Θ 分别说明什么？','O 给渐近上界，Ω 给下界，Θ 同时给出两者。O(n) 的算法也在 O(n²) 内。遇到“最准确”才优先选更紧的上界。'],
 [3,'平面性判定和三着色有何区别？','简单平面图在 n≥3 时有 m≤3n−6。平面性判定可在线性时间完成，平面图的三着色判定仍是 NP 完全问题。'],
 [4,'同样是调度，什么时候按截止期？','只求最多个兼容区间，按结束时间。最少教室，按开始时间配最早空闲的教室。单机任务都已就绪，最小化最大延误按截止时间。带权区间改用 DP。'],
 [5,'主定理为什么多出一个 log？','4T(n/2)+n² log n 的分治基准是 n²。各层代价依次为 n² log n、n²(log n−1)…，共 Θ(log n) 层，等差求和得 Θ(n² log² n)。'],
 [6,'二维 DP 就要 O(n²) 吗？','时间看状态总数乘每个状态枚举的选择数。双城题表格只有 n×2，每格最多看两个前驱，所以 O(n)。背包 O(nW) 受数值 W 而非位数制约，是伪多项式。'],
 [7,'算增广次数，要不要再乘时段数？','总共 c 小时，就需要 c 个单位流。每个项目需要 k 人、共 m 个项目，才需要 mk 个单位流。EK 为 O(nm²)，Dinic 为 O(n²m)，二分图匹配可达 O(m√n)。'],
 [8,'证明新问题 Y 是 NPC，箭头怎么写？','从已知 NPC 的 X 出发写 X ≤ₚ Y。再单独证明 Y ∈ NP。一次归约要证的是同一构造的正反两个方向，并不要求另写 Y ≤ₚ X。']
];
function home(){
 return title('算法分析与复杂性理论','8 个模块　/　15 讲课件　/　2022–2024 年秋季期末',printBtn)+shortcuts+demo()+examIndex()+
 `<div class="section-title"><h2>考前易错点</h2>${next('大题模板','#templates')}</div><section class="stack">${traps.map(([n,t,b])=>`<details><summary><i>${idx(n)}</i>${t}${icon('chevron')}</summary><div class="inner"><p>${b}</p>${next(titles[n],'#ch'+n)}</div></details>`).join('')}</section>
 <div class="section-title"><h2>复杂度速查</h2></div>${table([['算法','时间','条件或判断方法'],['Gale–Shapley','O(n²)','每对只提议一次，使用逆排名表'],['BFS、DFS、拓扑排序','O(n+m)','邻接表'],['Dijkstra、Prim','O((n+m) log n)','二叉堆。前者要求非负边权，后者可含负权'],['Kruskal','O(m log m)','连通图，排序后用并查集判环'],['归并排序、逆序对','Θ(n log n)','每层线性处理'],['0-1 背包','O(nW)','容量倒序。W 为数值，伪多项式'],['区间合并','O(n³)','区间数乘切分点数'],['Ford–Fulkerson','O((n+m)(F+1))','整数容量，零流起步，F 是最大流值'],['Edmonds–Karp','O(nm²)','每次 BFS 选一条最短路'],['Dinic','O(n²m)','每轮构造阻塞流。二分图最大匹配可用 O(m√n)'],['TSP 子集 DP','O(n² 2ⁿ)','每个子集枚举终点与前驱']])}`;
}
const sheetChapters={4:'贪心',5:'分治',6:'动态规划',7:'网络流',8:'复杂性'};
const essayNames={'24-2':'幂次找零','24-3':'方阵查找','24-4':'最轻付款','24-5':'奖学金分配','24-6':'限度数 VC','23-2':'时钟同步','23-3':'逆序区间对','23-4':'双城选址','23-5':'助教答疑','23-6':'击中集','22-2':'MST 唯一性','22-3':'网格极小值','22-4':'环形归并','22-5':'单边扩容','22-6':'燕园游桥'};
function sheetMarkup(s,key){
 let i=0;
 const old=read('slot-'+key,{});
 return esc(s).replace(/【([^】]+)】/g,(hint,label)=>{
  const index=i++;
  return `<span class="gaptext" contenteditable="plaintext-only" role="textbox" spellcheck="false" aria-label="填写${label}" data-field="${key}" data-n="${index}" data-hint="${hint}"${old[index]?' data-filled':''}>${old[index]?esc(old[index]):hint}</span>`;
 });
}
function scriptLink(dest,caption,on,cls=''){
 return `<a href="#templates/${dest}" class="${cls}${active(on)}"${on?' aria-current="page"':''}>${caption}</a>`;
}
function answerSheet(t,q,whole=false){
 const isExam=!!q,steps=q?examScripts[q.id]:t.lines,code=q?'a'+q.id:t.id;
 const pairs=t.refs.map(id=>questions.find(x=>x.id===id));
 const titleText=q?q.title:t.title;
 const prompt=q?q.prompt:t.use;
 const hasGaps=!isExam&&JSON.stringify(steps).includes('【');
 const relatedExam=pairs.map(p=>scriptLink('a'+p.id,`<span>${p.year} 秋</span> ${essayNames[p.id]} <small>${p.points} 分</small>`,q?.id===p.id)).join('');
 const intro=isExam?`${src(q)} · ${q.points} 分 · 题面重述`:t.label+' · '+titles[t.ch];
 const chunks=isExam?writtenSteps(steps):steps.map(([name,body],i)=>`<section class="sheet-part"><h3>${isExam?'':`<span>（${i+1}）</span>`}${esc(name)}</h3>${body.split('\n').map((s,j)=>`<p>${hasGaps?sheetMarkup(s,t.id+'-'+i+'-'+j):esc(s)}</p>`).join('')}</section>`).join('');
 const links=q?next('去题库作答',qlink(q.id),'secondary'):t.practice?next('配套练习',qlink(t.practice),'secondary'):'';
 const tools=`<button data-copy class="plainlink">${icon('copy',16)}复制${isExam?'作答':'模板'}</button>`;
 return `<section class="answer-sheet" data-script="${code}">
 ${!whole&&pairs.length?`<div class="sheet-choice" aria-label="切换模板和具体作答">${scriptLink(t.id,'通用模板',!isExam)}${relatedExam}</div>`:''}
 <div class="sheet-heading"><div><div class="eyebrow">${esc(intro)}</div><h2>${esc(titleText)}</h2></div>${tools}</div>
 <p class="condition">${esc(prompt)}</p>
 ${hasGaps?`<div class="fillguide">${icon('edit',15)}<span>蓝色括号可填，内容保存在本机。</span><button type="button" data-clearfields>恢复模板</button></div>`:''}
 <div class="copybody">${chunks}</div>
 ${q?'':`<div class="sheet-tip"><b>卷面自查</b>${esc(t.caution)}</div>`}
 ${whole?'':`<div class="routes">${links}${q?next('对照模板','#templates/'+t.id):pairs.length?next('看真题作答','#templates/a'+pairs[0].id):''}${t.ch===8?next('NPC 精讲','#npc'):next('回看知识点','#ch'+t.ch)}</div>`}
 </section>`;
}
function sheetIndex(){
 return `<div class="section-title"><h2>按年份找完整作答</h2>${next('查看全部作答','#templates/exams')}</div>
 <div class="examgrid script-grid"><div class="gridrow labels"><span>题型</span>${[2024,2023,2022].map(y=>`<span>${y} 秋</span>`).join('')}</div>
 ${[4,5,6,7,8].map(n=>`<div class="gridrow"><a href="#templates/${templates.find(x=>x.ch===n).id}">${sheetChapters[n]}</a>${[24,23,22].map(y=>{const id=y+'-'+(n-2);return `<a href="#templates/a${id}"><span>${essayNames[id]}</span><small>${questions.find(q=>q.id===id).points} 分</small></a>`}).join('')}</div>`).join('')}</div>
 <div class="section-title"><h2>按题型找模板</h2>${next('查看全部模板','#templates/all')}</div>
 <div class="sheet-list">${[4,5,6,7,8].map(ch=>`<div><b>${sheetChapters[ch]}</b><span>${templates.filter(x=>x.ch===ch).map(x=>scriptLink(x.id,x.label,false)).join('')}</span></div>`).join('')}</div>`;
}
function paperView(target){
 const overview=target==='index',all=target==='all',scripts=target==='exams';
 const q=target?.startsWith('a')&&examScripts[target.slice(1)]?questions.find(x=>x.id===target.slice(1)):null;
 const t=templates.find(x=>q?x.refs.includes(q.id):x.id===target)||templates.find(x=>x.id==='t7');
 const heads=title('考试答题模板','19 份模板 · 15 道真题示范 · 非官方参考作答',`<a class="secondary" href="#templates${overview?'':'/index'}">${icon(overview?'file':'list',16)}${overview?'看模板':'全部目录'}</a>${printBtn}`);
 if(overview)return heads+sheetIndex();
 if(scripts){
  const papers=Object.keys(examScripts).sort((a,b)=>+b.slice(0,2)-Number(a.slice(0,2))||a.localeCompare(b));
  return heads+'<div class="volumes">'+papers.map(id=>answerSheet(templates.find(t=>t.refs.includes(id)),questions.find(q=>q.id===id),true)).join('')+'</div>';
 }
 if(all)return heads+`<div class="volumes">${templates.map(s=>answerSheet(s,null,true)).join('')}</div>`;
 return heads+`<div class="shelf">
 <div class="sheet-tabs">${[4,5,6,7,8].map(n=>scriptLink(t.ch===n?t.id:templates.find(x=>x.ch===n).id,sheetChapters[n],t.ch===n)).join('')}</div>
 <div class="sheet-topics">${templates.filter(x=>x.ch===t.ch).map(x=>scriptLink(x.id,x.label,x===t)).join('')}</div></div>
 ${answerSheet(t,q)}<div class="sheet-end">${next('全部模板与真题目录','#templates/index')}${next('全部模板打印版','#templates/all')}</div>`;
}
function storeField(el){
 const fields=read('slot-'+el.dataset.field,{}),value=el.textContent.trim();
 if(!value||value===el.dataset.hint){delete fields[el.dataset.n];el.textContent=el.dataset.hint;delete el.dataset.filled}
 else{fields[el.dataset.n]=value;el.dataset.filled='';el.textContent=value}
 write('slot-'+el.dataset.field,fields);
}
document.addEventListener('focusin',e=>{
 const cell=e.target.closest('.gaptext');if(!cell||cell.hasAttribute('data-filled'))return;
 requestAnimationFrame(()=>{if(document.activeElement===cell)window.getSelection().selectAllChildren(cell)});
});
document.addEventListener('focusout',e=>{if(e.target.matches('.gaptext'))storeField(e.target)});
document.addEventListener('keydown',e=>{
 if(e.target.matches('.gaptext')&&e.key==='Enter'){e.preventDefault();e.target.blur()}
});
let mapMode='hint';
function mapBoard(mode='hint'){
 const wires=npcMap.filter(q=>q.parent).map(q=>{
  const p=nm(q.parent), y=q.y*90, start=p.x+Math.sign(q.x-p.x)*Math.min(44,Math.abs(q.x-p.x)*.28);
  const d=`M${start} ${y-18} C${start} ${y+3} ${q.x} ${y-6} ${q.x} ${y+11}`;
  return `<a class="edge" href="#npc/r-${q.id}" aria-label="${p.label} 到 ${q.label} 的规约"><title>${p.label} → ${q.label} · ${q.trick}</title><path class="hit" d="${d}"/><path class="line" d="${d}"/></a>`;
 }).join('');
 const nodes=npcMap.map(q=>`<a class="node" data-node="${q.id}" style="left:${q.x/10}%;top:${q.y*20+10}%" href="#npc/${mode==='trick'&&q.parent?'r-':''}${q.id}" title="${q.name} · ${q.abbr}"><b>${q.label}</b><span>${q[mode]}</span></a>`).join('');
 return `<section class="atlas" aria-label="14 个问题和 13 条规约"><div class="atlas-top"><span class="eyebrow">${icon('graph',17)} 规约关系图</span>
 <div class="switcher" role="group" aria-label="切换图中提示">${['hint','trick'].map((k,j)=>`<button data-map="${k}" aria-pressed="${mode===k}">${['看题意','看构造'][j]}</button>`).join('')}</div></div>
 <div class="tree"><svg viewBox="0 0 1000 450" preserveAspectRatio="none" aria-label="选择箭头直接读规约证明">${wires}</svg>${nodes}</div>
 <div class="tree-foot"><b>X → Y</b><span>表示 X ≤ₚ Y。把已知难题 X 变成 Y，证明 Y 也难。</span></div></section>`;
}
function truthTable(bits=5){
 const flag=[1,2,4].map(i=>!!(i&bits)),[x,y,z]=flag;
 const clause=(s,on)=>`<b class="${on?'yes':'no'}">(${s}) ${on?'✓':'×'}</b>`;
 return `<div class="lab logic"><div class="lab-top"><b>试着切换变量</b><div class="switcher">${flag.map((on,i)=>`<button data-bits="${bits^(1<<i)}" data-var="${i}" aria-pressed="${on}">${'xyz'[i]} ${on?'真':'假'}</button>`).join('')}</div></div>
 <div class="clauses" aria-live="polite">${clause('x ∨ y',x||y)} ∧ ${clause('¬x ∨ z',!x||z)}</div>
 <div class="lab-note">${(x||y)&&(!x||z)?'两个括号都成立，这套赋值可行。':!x&&!y?'x 和 y 都是假，第一个子句未满足。':'x 为真时 ¬x 为假，还得让 z 为真。'}</div></div>`;
}
function labTabs(tag,caption,options,current,mask=null){
 return `<div class="lab-top"><b>${caption}</b><div class="switcher">${options.map((v,i)=>`<button data-${tag}="${mask===null?i:mask^(1<<i)}" aria-pressed="${mask===null?i===current:!!(mask&(1<<i))}">${v}</button>`).join('')}</div></div>`;
}
function triangleLab(model=0){
 const dots=[[46,62],[100,154],[155,62],[261,62],[316,154],[371,62]];
 const off=model===0?'AE':model===1?'AD':'CF';
 const edges=['AB','BC','AC','DE','EF','DF','AD','CF'];
 const draw=([a,b],i)=>{
  const miss=off.includes(a)&&off.includes(b);
  let d=`M${dots['ABCDEF'.indexOf(a)]}L${dots['ABCDEF'.indexOf(b)]}`;
  if(i>5)d=i===6?'M46 62C66 -11 231 -11 261 62':'M155 62C185 140 351 140 371 62';
  return `<path d="${d}" stroke="var(--${miss?'bad':i>5?'amber':'wire'})" stroke-width="${miss?4:2.4}" fill="none" ${i>5?'stroke-dasharray="6 4"':''}/>`;
 };
 return `<div class="lab">${labTabs('tri','试着留两个点',['A、E','A、D','C、F'],model)}
 <svg class="tri" viewBox="0 0 417 187" role="img" aria-label="两个子句三角形 ABC 和 DEF，虚线连接互相矛盾的文字。">${edges.map(draw).join('')}${dots.map(([x,y],i)=>{
  const l='ABCDEF'[i],on=!off.includes(l);
  return `<g transform="translate(${x},${y})"><circle r="24" stroke="var(--${on?'solid':'wire'})" stroke-width="2" fill="var(--${on?'solid':'paper'})"/><text font-size="14" font-weight="600" fill="${on?'white':'var(--ink)'}" y="5" text-anchor="middle">${l} ${['x','y','z','¬x','y','¬z'][i]}</text></g>`;
 }).join('')}</svg><div class="lab-note">蓝点已选入覆盖，空心点留在外面。虚线是冲突边。</div>
 <div aria-live="polite" class="verdict ${model?'no':'yes'}">${['✓ 留下 x 和 y。两个文字能同时为真，所有边均被覆盖。','× 遗漏了 AD。x 和 ¬x 不可能同时为真。','× 遗漏了 CF。z 和 ¬z 不可能同时为真。'][model]}</div></div>`
}
function detourLab(mode=0){
 const pos=mode<2,toRight=mode%2===0,ok=pos===toRight;
 const pass=pos?'M153 94 L196 53 M224 53 L267 94':'M267 94 L224 53 M196 53 L153 94';
 const direct=['M48 114H112','M298 114H362',...ok?[]:['M162 114H246']];
 const line=(d,hot=true)=>`<path d="${d}" fill="none" stroke="var(--${hot?'brand':'wire'})" stroke-width="${hot?3:1.8}" ${hot?'':'stroke-dasharray="4 4"'} marker-end="url(#dir${hot?1:0})"/>`;
 return `<div class="lab">${labTabs('row','文字与行走方向',['x →','x ←','¬x →','¬x ←'],mode)}
 <svg class="tri" viewBox="0 0 420 152" role="img" aria-label="子句点在同一行的 a 与 b 之间形成单向绕行。"><defs>${[0,1].map(i=>`<marker id="dir${i}" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="var(--${i?'brand':'wire'})"/></marker>`).join('')}</defs>
 <path d="M30 114H390" stroke="var(--line)" stroke-width="2.5"/>
 ${pass.split(' M').map((d,i)=>line((i?'M':'')+d,ok)).join('')}
 ${toRight?direct.map(d=>line(d)).join(''):['M372 114H308','M122 114H58',...ok?[]:['M258 114H174']].map(d=>line(d)).join('')}
 ${[[32,114,'g'],[138,114,'a'],[282,114,'b'],[388,114,'h'],[210,36,'Cⱼ']].map(([x,y,l],i)=>`<g transform="translate(${x},${y})"><circle r="${i===0||i===3?16:23}" fill="var(--${i===4&&ok?'solid':'paper'})" stroke="var(--wire)" stroke-width="2"/><text text-anchor="middle" fill="${i===4&&ok?'#fff':'var(--ink)'}" font-size="18" y="6">${l}</text></g>`).join('')}</svg>
 <div class="lab-note">正文字 x 允许从 a 绕到 b，负文字 ¬x 允许从 b 绕到 a。</div>
 <div aria-live="polite" class="verdict ${ok?'yes':'no'}">${toRight?'向右走，x 为真':'向左走，x 为假'}。${ok?'可以顺路经过 Cⱼ。':'绕行箭头反了，必须直走，让其他真文字负责 Cⱼ。'}</div></div>`;
}
function subsetLab(mask=5){
 const picked=[1,2,4].filter(v=>v&mask),a=+(mask&1),b=+!!(mask&2),c=+!!(mask&4);
 const count=[a,a+b,b+c],digits=['110','011','001'],success=count.every(n=>n===1);
 return `<div class="lab">${labTabs('cover','选子集，观察每一位',['甲乙','乙丙','丙'],0,mask)}
 <div class="digits">${['甲','乙','丙'].map((s,i)=>`<div><span>${s}</span><b class="${count[i]===1?'yes':'no'}">${count[i]}</b></div>`).join('')}</div>
 <div class="lab-note">四进制　${picked.length?picked.map(v=>digits[Math.log2(v)]).join(' + '):'000'} = ${count.join('')}</div>
 <div class="verdict ${success?'yes':'no'}" aria-live="polite">${success?'每列都是 1。恰好覆盖了三个元素。':count.map((v,i)=>v===1?'':'甲乙丙'[i]+(v===0?'没有被覆盖':'被重复覆盖')).filter(Boolean).join('，')+'。'}</div></div>`;
}
function machineLab(mask=3){
 const vs=[2,3,4],picked=vs.filter((_,i)=>mask&(1<<i)),rest=vs.filter((_,i)=>!(mask&(1<<i)));
 const t=picked.reduce((s,v)=>s+v,0);
 const bar=(tag,items)=>{
  const sum=items.reduce((s,v)=>s+v,0);
  return `<div class="timebar"><b>${tag}</b><div>${items.map(v=>`<span style="width:${100*v/23}%">${v}</span>`).join('')}</div><em class="${sum>18?'no':sum===18?'yes':''}">${sum} / 18</em></div>`;
 };
 return `<div class="lab">${labTabs('job','哪些原数和 13 同机？',vs,0,mask)}
 <div class="timelines">${bar('甲',[13,...picked])}${bar('乙',[14,...rest])}</div>
 <div class="lab-note">虚线是截止时间 18。选中的任务在甲，其余在乙。</div>
 <div class="verdict ${t===5?'yes':'no'}" aria-live="polite">甲机分到的原数之和为 ${t}。${t===5?'两边刚好填满，子集和等于 5。':`${t>5?'甲':'乙'}机超时 ${Math.abs(5-t)}，调度不可行。`}</div></div>`;
}
function tourLab(mode=0){
 let pts=[[40,30],[240,30],[240,150],[40,150]],order=mode?'01320':'01230';
 let lines='';
 for(let x=0;x<4;x++)for(let y=x+1;y<4;y++){
  const hot=order.includes(''+x+y)||order.includes(''+y+x),diag=y-x===2;
  lines+=`<path d="M${pts[x]}L${pts[y]}" stroke="var(--${!hot?'line':diag?'bad':'brand'})" stroke-width="${hot?3.6:2.3}" ${diag?'stroke-dasharray="6 4"':''}/>`;
 }
 return `<div class="lab">${labTabs('tour','四城旅行',['沿外围走','走对角线'],mode)}
 <svg class="tour" viewBox="0 0 280 180" aria-label="外围四条边费用为一，两条对角线费用为二。" role="img">${lines}${pts.map(([x,y],j)=>`<circle cx="${x}" cy="${y}" r="18" stroke="var(--wire)" stroke-width="2" fill="var(--paper)"/><text x="${x}" y="${y+6}" text-anchor="middle" fill="var(--ink)" font-size="17">${'ABCD'[j]}</text>`).join('')}</svg>
 <div class="lab-note">实线为原有边，费用 1。虚线为补上的边，费用 2。</div><div class="verdict ${mode?'no':'yes'}" aria-live="polite">${mode?'A → B → D → C → A　1+2+1+2 = 6，超出预算。':'A → B → C → D → A　1+1+1+1 = 4，恰好达标。'}</div></div>`;
}
function nm(id){return npcMap.find(q=>q.id===id)}
function studySteps(q,i){
 const prev=nm(q.parent),name=prev?prev.label+' → '+q.label:'箭头的含义与证明顺序';
 const ps=s=>s.split('\n').map(t=>`<p>${esc(t)}</p>`).join('');
 const lesson=(head,s)=>`<h3>${head}</h3>${ps(s)}`;
 const demos={vc:triangleLab,subset:subsetLab,machines:machineLab,dhc:detourLab,tsp:tourLab};
 const onward=npcMap.filter(o=>o.parent===q.id);
 const also={sat:['certificates','NP 验证怎么写'],exact:['cover-sets','集合覆盖与击中集'],subset:['sat-subset','3-SAT 直接规约到子集和'],vc:['degree-three','2024 秋拆点证明'],is:['sat-is','课件的 3-SAT → IS'],clique:['graph-trio','换点和换边图解'],hc:['bridges','2022 秋游桥'],knapsack:['cost-bounds','门槛的用法'],'3sat':['sat-is','3-SAT → IS']}[q.id];
 const appendix=also?`<a class="plainlink" href="#npc/${also[0]}">${also[1]} ${icon('right',14)}</a>`:'';
 return `<details class="paper concept" data-index="${q.id}">
 <summary><i>${idx(i+1)}</i><span>${q.name} <em>${q.abbr}</em><small>${name}${prev?'　·　'+q.trick:''}</small></span>${icon('chevron')}</summary>
 <div class="inner"><div class="studytext">${ps(q.ask)}${q.terms?table(q.terms):''}<div class="casebox"><b>举个例子</b>${ps(q.example)}</div>
 ${q.id==='sat'?truthTable():''}${lesson('怎样证明它属于 NP',q.verify)}<div class="pitfall"><b>易错点</b>${esc(q.trap)}</div></div>
 <section class="reduction" id="r-${q.id}"><div class="prooftop"><span>${prev?'规约证明':'从这里开始'}</span><a href="#npc">${icon('graph',15)} 回到图谱</a></div>
 <h2>${prev?`${prev.label} ≤ₚ ${q.label}`:'SAT 为什么在最上面'}</h2>
 <div class="note">${q.idea}</div>
 ${prev?`<div class="recall"><a href="#npc/${q.parent}">回顾 ${prev.label}</a><a href="#npc/${q.id}">回顾 ${q.name}</a></div>`:''}
 ${lesson(prev?'怎么构造新实例':'怎样读箭头',q.build)}
 <div class="casebox"><b>${prev?'把一个例子走完':'最短的一条规约'}</b>${ps(q.worked)}</div>
 ${demos[q.id]?demos[q.id]():''}
 ${lesson('正向 · 原题有解 ⇒ 新题有解',q.forward)}
 ${lesson('反向 · 新题有解 ⇒ 原题有解',q.backward)}
 ${lesson('构造复杂度',q.cost)}
 ${prev?`<p class="qed">综上，${prev.label} ≤ₚ ${q.label}。已知 ${prev.label} 是 NP 完全问题，故 ${q.name} 的判定版为 NP 难。结合上面的多项式验证，它是 NP 完全问题。</p>`:''}
 <div class="note"><strong>考场速记</strong>${esc(q.tip)}</div>
 ${q.ref?`<div class="sub origin">相关课件　${q.ref}</div>`:''}</section>
 <div class="routes">${onward.map(p=>next(p.label,'#npc/'+p.id,'secondary')).join('')}${appendix}<a class="plainlink mapback" href="#npc">${icon('graph',15)} 回到图谱</a></div>
 </div></details>`;
}
function mapPage(tools,mode){
 const more=[...npc,subsetShortcut];
 let num=0;
 const group=(heading,ids,link='')=>`<div class="section-title"><h2>${heading}</h2>${link}</div><section class="stack">${ids.map(id=>{let i=more.findIndex(s=>s.id===id);return npcBlock(more[i],i,++num)}).join('')}</section>`;
 return title('NPC 精讲','14 个问题 / 13 条规约 / 3 道历年大题',tools)+
 `<div class="atlas-intro"><span>点题名看定义和例子，点箭头看双向证明。</span><a href="#npc/reductions">NPC 证明模板 ${icon('right',14)}</a></div>`+
 mapBoard(mode)+
 `<div class="fastlane"><b>历年大题</b><a href="#npc/degree-three">2024 限度数 VC</a><a href="#npc/cover-sets">2023 击中集</a><a href="#npc/bridges">2022 游桥</a></div>
 <div class="section-title"><h2>逐题详解</h2>${next('先分清 P、NP、NPC','#npc/certificates')}</div>
 <p class="preamble">图中每条箭头都表示多项式时间规约，也叫归约。以下统一讨论判定版。比如背包问“价值能否达到 V”，求最大价值的优化版则称为 NP 难。</p>
 <section class="stack" id="concept-list">${npcMap.map(studySteps).join('')}</section>`+
 group('概念和考卷写法',['certificates','dictionary','reductions'],next('专项练习',bank+'#list/ch8'))+
 group('课件里的其他常见规约',['graph-trio','sat-is','sat-subset','cost-bounds'])+
 group('把规约用在期末大题里',['degree-three','cover-sets','bridges'])+
 `<div class="routes"><a class="plainlink" href="#npc">${icon('graph',16)} 回到图谱</a></div>`;
}
function npcBlock(s,i,number){
 const refs=[['24-1-3','23-1-5'],['24-1-5'],['23-1-4','practice-22'],['practice-23','hw2-2'],['23-6','hw2-1'],['24-6'],['hw2-3'],['hw2-4'],['22-6'],[]][i];
 return `<details data-index="${s.id}" class="paper"><summary><i>${idx(number)}</i><span>${esc(s.title)}<small>${esc(s.summary)}</small></span>${icon('chevron')}</summary><div class="inner">${s.id==='degree-three'?split():s.id==='graph-trio'?demo():''}${s.blocks.map(b=>`<h3>${esc(b.heading)}</h3>${b.body.map(p=>`<p>${esc(p)}</p>`).join('')}${b.table?table(b.table):''}${b.formula?`<div class="formula">${esc(b.formula)}</div>`:''}${b.takeaway?`<div class="note">${esc(b.takeaway)}</div>`:''}`).join('')}${related(refs)}</div></details>`
}
function guide(key,target){
 page=key;
 const n=Number(key.slice(2));
 const tools=`<button class="secondary" data-all>展开全部</button>${printBtn}`;
 if(key==='templates'){
  main.innerHTML=paperView(target);
 }else if(key==='npc'){
  main.innerHTML=mapPage(tools,mapMode);
 }else if(/^ch[1-8]$/.test(key)){
  const qs=sorted.filter(q=>q.topic===n),ls=lectures.filter(x=>x.topic===n);
  main.innerHTML=title(idx(n)+'　'+titles[n],ls.length+' 讲课件　/　'+qs.filter(x=>x.year).length+' 道真题　/　'+qs.length+' 道章节练习',`<button class="secondary" data-seen="${n}">${seen.has(n)?'✓ 已复习':'标为已复习'}</button>${printBtn}`)+
   `<div class="note point"><strong>易错点 · ${traps[n-1][1]}</strong>${traps[n-1][2]}</div>
   <div class="actions">${next('练习本章',bank+'#list/ch'+n,'primary')}${n===8?next('NPC 精讲','#npc'):n>=4?next('对应模板','#templates/'+templates.find(t=>t.ch===n).id):''}</div>
   <div class="toc">${ls.map((s,i)=>`<a href="#${key}/l${i}">${s.title}</a>`).join('')}</div>
   ${ls.map((s,i)=>`<article data-index="l${i}" class="lecture"><h2>${esc(s.title)}</h2><p class="abstract">${esc(s.lead)}</p>${s.parts.map(([t,body])=>`<h3>${esc(t)}</h3>${body}`).join('')}<p class="sources">${esc(s.ref)}</p></article>`).join('')}
   <div class="section-title"><h2>本章练习</h2>${next('查看全部',bank+'#list/ch'+n)}</div>${related(qs.slice(0,4).map(q=>q.id))}`;
 }else{page='home';main.innerHTML=home()}
 main.insertAdjacentHTML('beforeend',info);
 if(target&&/^[a-z0-9-]+$/.test(target)){
  const proof=key==='npc'&&target.startsWith('r-')&&document.getElementById(target);
  const block=proof?proof.closest('details'):main.querySelector('[data-index="'+target+'"]');
  if(block){block.open=true;(proof||block).scrollIntoView({block:'start'})}
 }else if(page==='npc')$('.paper').open=true;
 sidebar();
}
let reviewMode=false,listState={group:'all',src:'all',kind:'all'},activeQ=null,filtered=[],choice=[],revealed=false;
const isScored=q=>q.options&&/^[A-Z]+$/.test(q.answer);
const originHW='https://github.com/Phimos/PKU-Algorithm-Design-2021-Fall/blob/main/assignments/';
const topicJump=q=>q.topic===8?here+'#npc/'+({'24-6':'degree-three','23-6':'cover-sets','22-6':'bridges','hw2-3':'sat-is','hw2-4':'cost-bounds','hw2-1':'cover-sets','practice-23':'graph-trio','23-1-4':'reductions','22-1-8':'reductions','24-1-5':'dictionary'}[q.id]||'certificates'):here+'#ch'+q.topic;
function getList(){
 const {group:g,src:s,kind:k}=listState;
 const norm=str=>str.toLowerCase().replace(/\s+/g,'');
 return sorted.filter(q=>{
  const group=g==='all'||g==='ch'+q.topic||g==='mark'&&saved[q.id]||g==='wrong'&&state(q)==='wrong';
  const source=s==='all'||s==='exam'&&q.year||s==='hw'&&q.ref||s==='mock'&&!q.year&&!q.ref||s===String(q.year);
  const kind=k==='all'||k==='mc'&&q.options||k==='long'&&!q.options||k==='new'&&state(q)==='new'||k===q.type;
  return group&&source&&kind&&(!term||norm([q.title,q.prompt,src(q),titles[q.topic],...(q.options||[])].join(' ')).includes(norm(term)))
 })
}
const options=(entries,selected)=>entries.map(([key,value])=>`<option value="${key}" ${selected===key?'selected':''}>${value}</option>`).join('');
const listUrl=(show=reviewMode)=>[show?'answers':'list',listState.group,listState.src,listState.kind,encodeURIComponent(term)].join('/');
function listLink(id){return '#'+listUrl()+'/'+id}
function bankView(seg){
 reviewMode=seg[0]==='answer'||seg[0]==='answers';
 let isDirect=seg[0]==='q'||seg[0]==='answer';
 const [,g='all',s='all',k='all',t='',id]=isDirect?[]:seg;
 listState={group:['all','wrong','mark'].includes(g)||/^ch[1-8]$/.test(g)?g:'all',src:['all','exam','2022','2023','2024','hw','mock'].includes(s)?s:'all',kind:['all','mc','long','new','单选','多选','分析','设计','证明'].includes(k)?k:'all'};
 try{term=decodeURIComponent(t).slice(0,120)}catch{term=''}
 const nav={all:'分类题库',mark:'我的收藏',wrong:'错题回顾'};
 main.innerHTML=title(nav[listState.group]||titles[Number(listState.group.slice(2))]+' · 专项练习','35 道历年真题　/　10 道作业改编　/　24 道仿期末题','<div id="bank-switch">'+modeToggle()+'</div>'+printBtn)+
 `<div class="filters">
 <div class="filter-tabs">${[['all','全部来源'],['exam','历年真题'],['hw','作业改编'],['mock','仿期末']].map(([v,n])=>`<button data-src="${v}" aria-pressed="${v===listState.src||v==='exam'&&/^20/.test(listState.src)}">${n}</button>`).join('')}</div>
 <div class="filter-fields"><button data-menu class="mobile-chapter" aria-label="选择章节">${icon('list',16)}章节</button><label class="lookup">${icon('find',16)}<input type="search" aria-label="查找题目" placeholder="搜索题目" maxlength="120" value="${esc(term)}"></label>
 <select id="year" aria-label="按年份筛选">${options([['','年份'],['2024','2024 秋'],['2023','2023 秋'],['2022','2022 秋']],listState.src)}</select>
 <select id="kind" aria-label="按题型筛选">${options([['all','全部题型'],['mc','选择题'],['long','大题'],['单选','单选'],['多选','多选'],['设计','设计'],['证明','证明'],['分析','分析'],['new','未练习']],listState.kind)}</select>
 </div></div>
 <div id="exercise"></div><div id="directory"></div>${info}`;
 $('.lookup input').oninput=e=>{term=e.target.value;history.replaceState(null,'','#'+listUrl());pick()};
 $('#kind').onchange=e=>{listState.kind=e.target.value;location.hash=listUrl()};
 $('#year').onchange=e=>{listState.src=e.target.value||'all';location.hash=listUrl()};
 pick(isDirect?seg[1]:id);
 sidebar();
}
function pick(id){
 filtered=getList();
 activeQ=filtered.find(q=>q.id===id)||filtered[0];
 $('#bank-switch').innerHTML=modeToggle(activeQ?.id);
 if(!activeQ){
  $('#exercise').innerHTML=`<div class="empty">${icon('sheets',28)}<h3>${term||listState.src!=='all'||listState.kind!=='all'?'没有符合条件的题目':listState.group==='mark'?'还没有收藏题目':listState.group==='wrong'?'暂无错题':'没有符合条件的题目'}</h3>${next('查看全部题目','#list/all','secondary')}</div>`;
  $('#directory').innerHTML='';return;
 }
 let mem=progress[activeQ.id];
 choice=!reviewMode&&mem?.choice?[...mem.choice]:[];revealed=reviewMode||!!mem;
 renderQ();directory();
}
function directory(){
 $('#directory').innerHTML=`<div class="section-title" id="list-start"><h2>题目目录</h2><span class="sub">共 ${filtered.length} 题</span></div>
 <div class="qlist">${filtered.map(q=>`<a class="${active(q===activeQ)}" href="${listLink(q.id)}"><span class="dot ${state(q)}" aria-label="${state(q)==='pass'?'已掌握':state(q)==='wrong'?'错题':'未作答'}">${state(q)==='pass'?'✓':state(q)==='wrong'?'×':''}</span><small>${esc(src(q))}</small><b>${esc(q.title)}</b><span>${titles[q.topic]}</span><small>${q.type}</small>${saved[q.id]?icon('mark',14):'<i></i>'}</a>`).join('')}</div>`
}
function writtenSteps(steps,brief=false){
 const hasParts=steps.some(([h])=>/^[（(]\d/.test(h));
 return steps.map(([heading,body],index)=>{
  const number=brief||hasParts?'':`<span>（${index+1}）</span>`;
  return `<section class="sheet-part"><h3>${number}${esc(heading)}</h3>${body.split('\n').map(s=>{
   const equation=/^[A-Z0-9a-zΑ-Ω∑∣|][^。]{1,100}[。．，,]?$/.test(s)&&/[=＝≤≥]/.test(s)&&!/[一-龥]/.test(s);
   return `<p${equation?' class="eqn"':''}>${esc(s)}</p>`;
  }).join('')}</section>`;
 }).join('');
}
function templateFor(q){
 const match=templates.find(t=>t.refs.includes(q.id))||templates.find(t=>t.id===({'practice-11':'t9','practice-12':'t0','practice-15':'t2','practice-20':'t16','practice-21':'t17','practice-23':'t7','practice-24':'t8'}[q.id]||(/hw2-[1-5]/.test(q.id)?'t7':'')));
 return match?next('通用模板',here+'#templates/'+match.id):'';
}
function modelAnswer(q,mem){
 const mc=!!q.options,grade=mc&&isScored(q)&&mem?.choice&&!reviewMode,canScore=isScored(q);
 const short=mc?(canScore?'选 '+q.answer.split('').join('、')+'。':q.discussion):'';
 const intro=mc?'判断依据':q.type==='证明'?'证明':'解';
 const hint=grade?`<span class="feedback ${mem.ok?'yes':'no'}">${mem.ok?'回答正确':'所选 '+mem.choice.join('、')}</span>`:'';
 return `<article class="solution" data-solution="${q.id}"><div class="answerline"><div class="eyebrow">${icon('file',15)} 卷面参考作答</div>${hint}<button class="plainlink" data-copy>${icon('copy',15)}复制作答</button></div>
 <div class="copybody" role="region" aria-label="卷面作答正文">
 ${mc?`<p class="short-response" role="status"><b>答</b>　${esc(short)}</p>`:''}
 <div class="written ${mc?'brief':''}"><h2 class="write-label">${intro}</h2>${writtenSteps(q.solution,mc)}</div></div>
 <div class="solution-notes">${q.course?`<span>${esc(q.course)}</span>`:''}${templateFor(q)}${examScripts[q.id]?next('单题打印版',here+'#templates/a'+q.id):''}</div></article>`;
}
function modeToggle(id){
 return `<div class="bank-mode" role="group" aria-label="题库阅读模式">${['独立做题','连续看答案'].map((text,j)=>`<a href="#${listUrl(!!j)}${id?'/'+id:''}" class="${active(reviewMode===!!j)}" ${reviewMode===!!j?'aria-current="page"':''}>${text}</a>`).join('')}</div>`;
}
function renderQ(){
 let q=activeQ,p=filtered.indexOf(q),mem=progress[q.id],auto=isScored(q);
 const jump=(step,txt)=>filtered[p+step]?`<a class="secondary" href="${listLink(filtered[p+step].id)}">${txt}</a>`:`<button class="secondary" disabled>${txt}</button>`;
 const ops=q.options?.map((opt,i)=>{
  const v='ABCDEFGHIJKLMNOPQRSTUVWXYZ'[i],sel=choice.includes(v),correct=auto&&revealed&&q.answer.includes(v),miss=auto&&revealed&&sel&&!correct;
  return `<button class="option${active(sel)}${correct?' ok':miss?' no':''}" data-select="${v}" aria-pressed="${sel}" ${revealed?'disabled':''}><i>${v}</i><span>${esc(opt)}</span>${correct?icon('check'):miss?icon('close'):''}</button>`
 }).join('')||'';
 const source=q.ref?`<a target="_blank" rel="noopener noreferrer" href="${originHW}Problem${q.ref[0]}.pdf">参考作业 ${q.ref} ↗</a>`:q.year?'往年题重述':'原创练习';
 const needle=q.topic===8&&q.id!=='practice-24'&&q.id!=='22-1-10';
 const hasGrade=mem!==undefined;
 $('#exercise').innerHTML=`<div class="qbar"><button class="plainlink" data-dir>${icon('list',16)}题目目录</button><span>${p+1} / ${filtered.length}</span><div>${jump(-1,'上一题')} ${jump(1,'下一题')}</div></div>
 <section class="question">
 <div class="qmeta">${label(src(q))} <span>${titles[q.topic]} · ${q.type}${q.points?' · '+q.points+' 分':''}</span>
 <button class="icon bookmark" data-save title="收藏题目" aria-label="收藏题目" aria-pressed="${!!saved[q.id]}">${icon('mark',21)}</button></div>
 <h2>${esc(q.title)}</h2><div class="prompt">${esc(q.prompt)}</div>
 ${ops?`<div class="options">${ops}</div>`:reviewMode?'':revealed?drafts[q.id]?`<details class="draft-review"><summary>对照我的草稿${icon('chevron',15)}</summary><p>${esc(drafts[q.id])}</p></details>`:'':`<textarea aria-label="我的作答" class="draft" placeholder="写下你的作答，草稿只保存在这台设备上…" rows="4">${esc(drafts[q.id])}</textarea>`}
 <div class="actions question-tools">${revealed?`<button class="secondary" data-retry>${reviewMode?'独立作答':'重新作答'}</button>`:`${auto?`<button class="primary" data-submit ${choice.length?'':'disabled'}>提交答案</button>`:''}<button class="${auto?'plainlink':'primary'}" data-reveal>${auto?'查看答案与依据':'查看卷面答案'}</button>`}
 ${hasGrade?`<span class="grade ${state(q)}">${mem.ok?'✓ 已掌握':'待复习'}</span>`:''}
 ${!revealed&&examScripts[q.id]?next('单题打印版',here+'#templates/a'+q.id):''}
 <a class="plainlink revisit" href="${needle?topicJump(q):here+'#ch'+q.topic}">${icon('book',16)} 回看${needle?'NPC 精讲':'知识点'}</a></div>
 ${revealed?`${modelAnswer(q,mem)}<div class="actions bottom">${!auto||!mem?.choice?`<button data-rate="pass" class="secondary">${icon('check',15)} 已掌握</button><button data-rate="wrong" class="secondary">加入错题</button>`:''}${p+1<filtered.length?next('下一题',listLink(filtered[p+1].id),'primary'):next('回到首题','#'+listUrl()+'/'+filtered[0].id,'secondary')}</div>`:''}
 <div class="byline">${source}<span>参考作答 · 非官方答案</span></div>
 </section>`;
 if($('.draft'))$('.draft').oninput=e=>{drafts[q.id]=e.target.value;write('drafts',drafts)};
}
function record(ok,vals){
 progress[activeQ.id]={ok,choice:vals};write('progress',progress);
 revealed=true;renderQ();sidebar();directory();
}
function choose(el){
 let letter=el.dataset.select;
 if(activeQ.type==='多选')choice=choice.includes(letter)?choice.filter(x=>x!==letter):[...choice,letter].sort();
 else choice=[letter];
 $$('.option').forEach(b=>{let on=choice.includes(b.dataset.select);b.classList.toggle('active',on);b.setAttribute('aria-pressed',on)});
 if($('[data-submit]'))$('[data-submit]').disabled=!choice.length;
}
const index=[
 ['home','考前速览','大题索引 复杂度 易错点',here],
 ['templates','大题模板','标准答题 思路',here+'#templates'],
 ['npc','NPC 精讲','NP 完全性 多项式归约',here+'#npc'],
 ...lectures.map((x,i)=>['课程 · '+titles[x.topic],x.title,x.parts.flat().join(' ').replace(/<[^>]+>/g,''),here+'#ch'+x.topic+'/l'+lectures.slice(0,i).filter(s=>s.topic===x.topic).length]),
 ...templates.map(x=>['考试模板',x.title,[x.label,titles[x.ch],x.caution,x.lines.flat().join(' ')].join(' '),here+'#templates/'+x.id]),
 ...Object.keys(examScripts).map(id=>{const q=questions.find(z=>z.id===id);return ['卷面示范',src(q)+' '+q.title,[essayNames[id],q.prompt,examScripts[id].flat().join(' ')].join(' '),here+'#templates/a'+id]}),
 ...npcMap.map(q=>['问题',q.name+' '+q.abbr,[q.label,q.ask,q.example,q.trap,q.verify].join(' '),here+'#npc/'+q.id]),
 ...npcMap.slice(1).map(q=>['规约',nm(q.parent).label+' → '+q.label,['归约 规约',nm(q.parent).name,q.name,q.idea,q.build,q.worked,q.forward,q.backward].join(' '),here+'#npc/r-'+q.id]),
 ...[...npc,subsetShortcut].map(x=>['NPC 精讲',x.title,JSON.stringify(x.blocks),here+'#npc/'+x.id]),
 ...sorted.map(q=>[src(q),q.title,[titles[q.topic],q.type,q.prompt,...(q.options||[]),q.answer,...q.solution.flat()].join(' '),qlink(q.id)])
];
dialog.innerHTML=`<div class="searchbar">${icon('find',22)}<input type="search" aria-label="搜索全站" placeholder="搜索知识点、题目或答题模板" autofocus><button class="icon" id="endsearch" aria-label="关闭搜索">${icon('close')}</button></div><div class="results"></div>`;
function search(query){
 let terms=query.toLowerCase().split(/\s+/);
 const results=index.filter(([kind,t,all])=>terms.every(s=>(kind+t+all).toLowerCase().includes(s))).sort((a,b)=>Number(b[1].toLowerCase().includes(terms[0]))-Number(a[1].toLowerCase().includes(terms[0])));
 $('.results').innerHTML=results.length?results.map(([k,t,,l])=>`<a href="${l}">${label(k==='home'?'首页':k==='templates'?'模板':k==='npc'?'专题':k)}<span>${esc(t)}</span>${icon('right',16)}</a>`).join(''):'<div class="empty">没有匹配内容，请试试更短的关键词。</div>';
}
$('#find').onclick=()=>{let field=$('#search input');field.value='';search('');dialog.showModal();field.focus()};
$('#endsearch').onclick=()=>dialog.close();
$('#search input').oninput=e=>search(e.target.value);
$('#search input').onkeydown=e=>{if(e.key==='Enter')$('.results a')?.click()};
dialog.onclick=e=>{if(e.target.closest('a')||e.target===dialog)dialog.close()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu();if(dialog.open){e.preventDefault();dialog.close()}}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!dialog.open)$('#find').click()}});
let toClose=[];
window.onbeforeprint=()=>{toClose=$$('main details:not([open])');toClose.forEach(d=>d.open=true)};
window.onafterprint=()=>toClose.forEach(d=>d.open=false);
function route(){
 const raw=location.hash.slice(1).split('/');
 const seg=raw.map((s,i)=>{try{return i===3?decodeURIComponent(s):s}catch{return s}});
 menu();window.scrollTo(0,0);
 if(isQ)bankView(seg);else guide(seg[0]||'home',seg[1]);
 document.title=($('main h1')?.textContent||'知识与模板')+' · 算分手册';
}
function showAnswer(){
 const box=$('.solution');
 if(box&&(box.getBoundingClientRect().top>window.innerHeight*.58||box.getBoundingClientRect().top<62))box.scrollIntoView({block:'start'});
}
document.addEventListener('click',async e=>{
 let a=e.target.closest('a');
 if(a){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(a.closest('#side'))menu();
  if((a.hash&&a.href===location.href)||(a.getAttribute('href')?.startsWith('#npc/')&&a.getAttribute('href')===location.hash)){e.preventDefault();route()}
  return;
 }
 let b=e.target.closest('button');if(!b||b.disabled)return;
 let d=b.dataset;
 if('menu' in d)menu(true);
 if('print' in d)window.print();
 if('map' in d){mapMode=d.map;$('.atlas').outerHTML=mapBoard(mapMode);$('[data-map="'+mapMode+'"]').focus({preventScroll:true})}
 for(const [tag,make] of Object.entries({bits:truthTable,tri:triangleLab,row:detourLab,cover:subsetLab,job:machineLab,tour:tourLab})){
  if(!(tag in d))continue;
  const lab=b.closest('.lab'),j=[...lab.querySelectorAll('button')].indexOf(b),container=lab.parentElement;
  lab.outerHTML=make(+d[tag]);container.querySelectorAll('.lab button')[j].focus({preventScroll:true});
 }
 if('graph' in d){$('.graph-demo').outerHTML=demo(+d.graph);$('[data-graph="'+d.graph+'"]').focus({preventScroll:true})}
 if('split' in d){$('.splitdemo').outerHTML=split(+d.split);$('[data-split="'+d.split+'"]').focus({preventScroll:true})}
 if('seen' in d){let n=+d.seen;seen.has(n)?seen.delete(n):seen.add(n);write('seen',[...seen]);sidebar();b.textContent=seen.has(n)?'✓ 已复习':'标为已复习'}
 if('all' in d){
  const all=!!$('main details:not([open])');
  $$('main details').forEach(el=>el.open=all);b.textContent=all?'收起全部':'展开全部'
 }
 if('clearfields' in d){
  const cells=[...b.closest('.answer-sheet').querySelectorAll('.gaptext')];
  if(!cells.some(el=>el.hasAttribute('data-filled')))return toast('当前已是原模板');
  if(!window.confirm('清除这一份模板中填写的内容，恢复为原句？'))return;
  cells.forEach(el=>{el.textContent=el.dataset.hint;storeField(el)});toast('已恢复模板')
 }
 if('copy' in d){
  const content=b.closest('.answer-sheet,.solution').querySelector('.copybody');
  try{await navigator.clipboard.writeText(content.innerText);toast('卷面正文已复制')}
  catch{let range=document.createRange();range.selectNodeContents(content);getSelection().removeAllRanges();getSelection().addRange(range);toast('正文已选中，可手动复制')}
 }
 if('src' in d){listState.src=d.src;location.hash=listUrl()}
 if('dir' in d)$('#list-start')?.scrollIntoView({block:'start'});
 if('select' in d)choose(b);
 if('save' in d){
  const id=activeQ.id;saved[id]=!saved[id];write('saved',saved);b.setAttribute('aria-pressed',saved[id]);sidebar();directory();toast(saved[id]?'已加入收藏':'已取消收藏')
 }
 if('submit' in d){record(choice.join('')===activeQ.answer,[...choice]);showAnswer()}
 if('rate' in d){record(d.rate==='pass',null);toast(d.rate==='pass'?'已标为掌握':'已加入错题')}
 if('reveal' in d){revealed=true;renderQ();showAnswer()}
 if('retry' in d){if(reviewMode){location.hash=listUrl(false)+'/'+activeQ.id;return}revealed=false;choice=[];renderQ();$('#exercise').scrollIntoView({block:'start'})}
});
document.addEventListener('toggle',e=>{
 if(e.target.matches('main details')&&$('[data-all]'))$('[data-all]').textContent=$('main details:not([open])')?'展开全部':'收起全部'
},true);
window.addEventListener('hashchange',route);
window.addEventListener('pageshow',e=>{if(e.persisted){Object.assign(saved,read('saved',{}));Object.assign(progress,read('progress',{}));sidebar()}});
route();
})();

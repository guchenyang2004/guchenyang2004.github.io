'use strict';
const topics = {
  perf:['性能与指令集','Performance & ISA','speed','#3467e7'],
  pipe:['流水线与多发射','Pipelining & Multiple Issue','pipe','#008d83'],
  ooo:['乱序执行与动态调度','Out-of-Order Execution','shuffle','#8056cc'],
  branch:['分支预测与推测执行','Branch Prediction & Speculation','branch','#e57626'],
  cache:['高速缓存与虚拟内存','Cache & Virtual Memory','layers','#3467e7'],
  dram:['DRAM 与内存系统','DRAM & Memory Systems','memory','#008d83'],
  multi:['多核与一致性','Multiprocessors & Consistency','network','#8056cc'],
  ext:['存储系统与 GPU','Storage Systems & GPU','disk','#d3662d']
};
const icons={
  speed:'<path d="M3 18a10 10 0 1 1 18 0H3ZM12 14l4-6M5 11l1 1m6-7v2m7 4-1 1"/><circle cx="12" cy="14" r="1.5"/>',
  pipe:'<rect x="2" y="4" width="7" height="4" rx="1"/><rect x="8" y="10" width="8" height="4" rx="1"/><rect x="15" y="16" width="7" height="4" rx="1"/><path d="M13 6h8M3 18h8"/>',
  shuffle:'<path d="M3 6h2c5 0 8 12 13 12h3m-4-4 4 4-4 4M3 18h2c2 0 3-1 5-3.5M14 9c2-3 3-3 5-3h2m-4-4 4 4-4 4"/>',
  branch:'<circle cx="6" cy="5" r="2.6"/><circle cx="6" cy="19" r="2.6"/><circle cx="18" cy="6" r="2.6"/><path d="M6 8v8m0 0c0-6 12 0 12-7"/>',
  layers:'<path d="m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5m-20 5 10 5 10-5"/>',
  memory:'<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M2 14h20M6 9v2m4-2v2m4-2v2m4-2v2M6 18v2m4-2v2m4-2v2m4-2v2"/>',
  network:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/>',
  disk:'<ellipse cx="12" cy="5.5" rx="8.5" ry="3.5"/><path d="M3.5 5.5v13c0 4.7 17 4.7 17 0v-13m0 6.5c0 4.7-17 4.7-17 0"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  moon:'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',
  bookmark:'<path d="M5 21V4q0-2 2-2h10q2 0 2 2v17l-7-4-7 4Z"/>',
  cap:'<path d="m1 9 11-5 11 5-11 5L1 9Zm4 2v6q7 5 14 0v-6M22 10v6"/>',
  arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  left:'<path d="m14 6-6 6 6 6"/>',
  right:'<path d="m9 6 6 6-6 6"/>',
  close:'<path d="M6 6l12 12M6 18 18 6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  flash:'<path d="M13 2 3 14h8l-1 8 11-13h-9l1-7Z"/>',
  refresh:'<path d="M3 10a9 9 0 0 1 16-4l2 3m0-6v6h-6m6 5a9 9 0 0 1-16 4l-2-3m0 6v-6h6"/>',
  ok:'<path d="m4 12 5 5L20 6"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  calculator:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8v3H8zM8 13h.2m3.8 0h.2m3.8 0h.2M8 17h.2m3.8 0h.2m3.8 0h.2"/>',
  external:'<path d="M14 3h7v7M10 14 21 3M11 5H4v15h15v-7"/>',
  flag:'<path d="M5 22V4c4-6 10 4 15-1v11c-5 5-11-5-15 1"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  timer:'<circle cx="12" cy="13" r="8.5"/><path d="M12 13V8m-3-6h6m3 5 2-2"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/>'
};
function icon(n,size=18){return '<svg width="'+size+'" height="'+size+'" class="ico i-'+n+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[n]+'</svg>'}
const $=s=>document.querySelector(s);
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=x=>String(x).padStart(2,'0');
const pages={home:'复习首页',learn:'双语考点',past:'往年题解',extra:'补充练习',saved:'错题本',topic:'专题复习',mix:'随机练习'};
const [knowledge,choices,problems,practice]=[window.CONCEPTS,window.CHOICES,window.PROBLEMS,window.PRACTICE];
const past=[...choices,...problems], questions=[...past,...practice], all=[...knowledge,...questions], bank=Object.fromEntries(all.map(x=>[x.id,x]));
const quickPool=[...practice,...choices].filter(x=>x.options);
const types={all:'全部',card:'考点',mc:'选择题',long:'大题',wrong:'错题',star:'收藏',history:'已作答'};
function typeOf(x){return x.zh?'card':x.options?'mc':'long'}
function pageOf(x){return x.zh?'learn':practice.includes(x)?'extra':'past'}
function url(x){return location.pathname+location.search+'#'+x}
function link(path,label,cl='',other=''){return '<a class="'+cl+'" href="'+esc(url(path))+'" '+other+'>'+label+'</a>'}
function btn(action,label,cl='',name=''){return '<button type="button" class="'+cl+'" data-action="'+action+'" '+(name?'aria-label="'+name+'" title="'+name+'"':'')+'>'+label+'</button>'}
function openItem(x){return pageOf(x)+'/all/'+typeOf(x)+'/'+x.id}
let state={answers:{},wrong:[],star:[],known:[],draft:{},mix:[],lang:'zh',last:'',quick:'s01'};
const key='arch-notes:1';
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
let inMemory=false;
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{if(!inMemory) toast('浏览器存储不可用，本次记录仅在当前页面保留');inMemory=true}}
let noteTimer;
function toast(msg){$('#message').textContent=msg;$('#message').className='show';clearTimeout(noteTimer);noteTimer=setTimeout(()=>$('#message').className='',1900)}
function flip(k,id){const a=state[k];a.includes(id)?a.splice(a.indexOf(id),1):a.push(id);save();return a.includes(id)}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
let page,topic,filter,active,list,attempt={},quick,routeBase;
const modal=$('#overlay');
function navigate(path){if(modal.open)modal.close();if(location.hash==='#'+path)render();else location.hash=path}
function header(){
 const p=page==='topic'?'learn':page==='mix'?'extra':page;
 $('#nav').innerHTML=link('home','<img src="logo.svg" width="36" height="36" alt="">ArchNotes','brand')+
 '<nav aria-label="主导航">'+Object.keys(pages).slice(0,5).map(r=>link(r,pages[r]+(r==='saved'&&state.wrong.length?'<small>'+state.wrong.length+'</small>':''),r===p?'current':'',r===p?'aria-current="page"':'')).join('')+'</nav>'+
 '<div class="actions">'+btn('search',icon('search')+'<span>搜索考点、题目</span><kbd>/</kbd>','searchbar','搜索考点、题目')+btn('theme',icon(document.documentElement.dataset.theme?'sun':'moon',21),'iconbtn','切换深色与浅色模式')+'</div>';
 $('#foot').innerHTML='<span>ArchNotes <b>·</b> 个人复习整理，非官方课程网站</span>'+btn('sources',icon('book',16)+' 资料来源与说明','plain');
}
function heading(title,ic,right='',cls=''){return '<div class="heading '+cls+'"><h2>'+icon(ic,21)+title+'</h2>'+right+'</div>'}
function home(){
 quick=bank[state.quick]||quickPool[0];active=quick;
 const rows=Object.entries(topics).map(([key,[name,en,ic,color]],i)=>{
   const ks=knowledge.filter(k=>k.topic===key),qs=questions.filter(q=>q.topic===key);
   const done=ks.filter(k=>state.known.includes(k.id)).length+qs.filter(q=>state.answers[q.id]).length;
   const percent=Math.round(done*100/(ks.length+qs.length));
   return link('topic/'+key,'<span class="serial">'+num(i+1)+'</span><i style="--accent:'+color+'">'+icon(ic,24)+'</i><div class="rowtitle"><strong>'+name+'</strong><small>'+en+'</small></div><div class="tcounts"><span>'+ks.length+' 个考点</span><b>·</b><span>'+qs.length+' 道题</span></div>'+'<span class="percent" id="percent-'+key+'" '+(percent?'':'hidden')+'>'+percent+'%</span>'+icon('right',18),'topicrow');
 }).join('');
 const last=bank[state.last];
 $('#main').innerHTML='<section class="hero"><div class="wrap"><div class="herotext"><div class="eyebrow">'+icon('cap',20)+'北京大学计算机学院<span></span>张杰老师课程</div><h1>高等计算机体系结构</h1><p>Advanced Computer Architecture</p><div class="ctas">'+
 link(last?state.lastPath:'topic/perf',(last?'继续复习':'开始复习')+icon('arrow',19),'btn primary')+btn('mix',icon('shuffle')+'随机练习','btn secondary')+'</div></div><img class="diagram" src="processor.svg" alt="处理器分层示意图，标出核心、缓存和输入输出接口"></div></section>'+
 '<div class="wrap board"><section>'+heading('专题复习','grid','<span class="muted">'+knowledge.length+' 个考点 <b>·</b> '+questions.length+' 道题</span>')+'<div class="panel topiclist">'+rows+'</div></section>'+
 '<div class="rail"><section>'+heading('易错一练','flash',btn('swap',icon('refresh',15)+'换一题','plain'),'orange')+'<article id="reader" class="panel quick"></article></section>'+
 '<section><div class="panel progress" id="progress"></div></section></div></div>'+
 '<section class="wrap toolstrip">'+heading('交互推演','calculator')+'<div class="toolgrid">'+tools.map((x,i)=>btn('tool:'+i,'<span>'+x.title+'<small>'+x.desc+'</small></span>'+icon('right'),'panel')).join('')+'</div></section>';
 progress();read();
}
function progress(){
 const a=Object.keys(state.answers).filter(id=>bank[id]),count=state.known.length+a.length;
 const section=all.filter(x=>x.topic===active.topic),bar=$('#percent-'+active.topic);
 const done=section.filter(x=>state.known.includes(x.id)||state.answers[x.id]).length;
 bar.hidden=!done;bar.textContent=Math.round(done/section.length*100)+'%';
 $('#progress').innerHTML='<div class="flexline"><strong>复习进度</strong><small>'+count+' / '+all.length+'</small></div><progress aria-label="复习进度" max="'+all.length+'" value="'+count+'"></progress><div class="stat">'+[['已掌握考点',state.known.length,'learn'],['已答题目',a.length,'saved/all/history'],['错题待练',state.wrong.length,'saved/all/wrong']].map(([name,n,path])=>link(path,'<strong>'+n+'</strong>'+name)).join('')+'</div>';
}
function groupFor(p){return ({past,learn:knowledge,extra:practice,topic:all,saved:all,mix:state.mix.map(id=>bank[id]).filter(Boolean)})[p]}
function filtered(group,f){return f==='all'?group:group.filter(x=>f==='history'?state.answers[x.id]:['wrong','star'].includes(f)?state[f].includes(x.id):typeOf(x)===f)}
function library(id){
 if(page==='mix'&&!state.mix.length){makeMix()}
 if(page==='topic'&&!topics[topic])topic='perf';
 const categories={past:['mc','long'],learn:['all'],topic:['all','card','mc','long'],extra:['all','mc','long'],saved:['wrong','star','history'],mix:['all']}[page];
 if(!categories.includes(filter))filter=categories[0];
 const base=groupFor(page),scope=base.filter(x=>topic==='all'||topic===x.topic);
 list=filtered(scope,filter);
 if(page==='saved')list=list.slice().reverse();
 active=list.find(x=>x.id===id)||list[0];
 routeBase=[page,topic,filter].join('/');
 if(active&&page!=='saved'&&page!=='mix'){state.last=active.id;state.lastPath=routeBase+'/'+active.id;save()}
 const name=page==='topic'?topics[topic][0]:pages[page];
 const lead={learn:'中英对照阅读，先独立解释，再核对易错点和例子。',past:'根据张杰老师本科班小测与期末样题改编。尚无可核实的研究生班整卷。',extra:'围绕易错步骤与课程实验自编，题干与选项支持中英文切换。',saved:'答错的题自动加入，复习后可手动移出。记录只保存在当前浏览器。',topic:topics[topic]?.[1],mix:'从往年题和补充练习抽取 10 道选择题，每次作答后查看解析。'}[page];
 const title='<div class="libhead"><div><h1>'+name+'</h1><p>'+lead+'</p></div>'+(page==='mix'?btn('mix',icon('shuffle')+'重新抽题','btn secondary'):btn('sources',icon('book',16)+'资料来源','plain'))+'</div>';
 const tabs=categories.length>1?'<div class="filters">'+categories.map(k=>link([page,topic,k].join('/'),(page==='topic'&&k==='all'?'全部':types[k])+' <span>'+filtered(scope,k).length+'</span>',k===filter?'on':'')).join('')+'</div>':'';
 const select=page==='mix'?'':'<label class="selector">'+icon('grid',16)+'<select aria-label="切换专题" id="topicselect">'+(page!=='topic'?'<option value="all">全部专题</option>':'')+Object.entries(topics).map(([k,t])=>'<option value="'+k+'" '+(topic===k?'selected':'')+'>'+t[0]+'</option>').join('')+'</select>'+icon('down',15)+'</label>';
 const toolsLink=btn('tool:0',icon('calculator',17)+'交互推演','plain');
 $('#main').innerHTML='<div class="wrap library">'+title+'<div class="toolbar">'+select+tabs+toolsLink+'</div>'+
 (active?'<div class="split"><details class="panel sidebar" open><summary>'+icon('list')+'目录 <small>'+list.length+' 项</small>'+icon('down',16)+'</summary><div id="toc"></div></details><article id="reader" class="panel full"></article></div>':
 '<div class="panel empty">'+icon(filter==='star'?'bookmark':'book',32)+'<h2>'+({wrong:'暂无待复习的错题',star:'还没有收藏',history:'暂无答题记录'}[filter]||'本专题下暂无此类内容')+'</h2><p>'+(topic!=='all'?'可以切换专题查看其他内容。':filter==='star'?'点击知识卡或题目右上角的书签即可收藏。':'先从一组往年选择题开始吧。')+'</p>'+link(topic!=='all'?page+'/all/'+filter:'past',topic!=='all'?'查看全部专题':'去做往年题','btn primary')+'</div>')+'</div>';
 if(active){
   const side=$('.sidebar');if(matchMedia('(max-width: 800px)').matches)side.open=false;
   side.ontoggle=()=>{if(side.open)scrollToc()};
   toc();read();
 }
}
function toc(){
 if(!$('#toc'))return;
 let last='';
 $('#toc').innerHTML=list.map((x,i)=>{
  const head=topic==='all'&&page!=='mix'&&page!=='saved'&&last!==x.topic?'<div class="subhead">'+topics[x.topic][0]+'</div>':'';
  last=x.topic;
  const status=page==='mix'?(state.mixScore[x.id]===undefined?'':state.mixScore[x.id]?'good':'bad'):x.zh?(state.known.includes(x.id)?'good':''):state.answers[x.id]?.ok?'good':state.answers[x.id]?'bad':'';
  return head+link(routeBase+'/'+x.id,'<small>'+num(i+1)+'</small><span>'+x.title+'</span>'+(status?'<i class="'+status+'">'+icon(status==='good'?'ok':'close',15)+'</i>':''),x===active?'selected':'');
 }).join('');
 scrollToc();
}
function scrollToc(){const c=$('#toc'),sel=$('#toc .selected');if(sel)c.scrollTop=Math.max(0,sel.offsetTop-c.clientHeight*.4)}
function table(rows){
 if(!rows||!rows.length)return '';
 return '<div class="table-wrap" tabindex="0"><table>'+rows.map((row,i)=>'<tr>'+row.map(c=>i?'<td>'+esc(c)+'</td>':'<th scope="col">'+esc(c)+'</th>').join('')+'</tr>').join('')+'</table></div>'
}
const letter=i=>'ABCD'[i];
const shortTitle={branch:'分支预测',pipe:'流水线',perf:'性能与 ISA',ooo:'乱序执行',cache:'Cache',dram:'DRAM',multi:'多核一致性',ext:'存储与 GPU'};
function read(){
 const x=active;if(!x)return;
 const home=page==='home',n=home?0:list.indexOf(x),saved=state.star.includes(x.id),master=state.known.includes(x.id),isWrong=state.wrong.includes(x.id);
 const solved=attempt.show,lang=state.lang,text=lang==='en'?x.en:x.q;
 const scope=x.options?'题干与选项':'题干';
 const langToggle='<div class="lang">'+btn('zh','中',lang==='zh'?'chosen':'','中文'+scope)+btn('en','EN',lang==='en'?'chosen':'','英文'+scope)+'</div>';
 const label='<span class="tag">'+shortTitle[x.topic]+'</span><span class="subtype">'+(x.zh?'双语考点':x.options?'单选题':'大题')+'</span>';
 let html='<div class="readerbar">'+label+'<span class="spacer"></span>'+(!x.zh?langToggle:'')+btn('star',icon('bookmark',19),'iconbtn '+(saved?'filled':''),saved?'取消收藏':'收藏')+'</div>';
 if(!home)html+='<div class="itemtitle"><span>'+num(n+1)+' / '+num(list.length)+'</span><h2>'+x.title+'</h2></div>';
 if(x.zh){
  html+='<div class="kicker">'+esc(x.en)+'</div><div class="pair"><p>'+esc(x.zh)+'</p><p lang="en">'+esc(x.english)+'</p></div>'+
    '<aside class="trap"><strong>'+icon('flash',17)+'易错提醒 <span>Watch out</span></strong><p>'+esc(x.trap)+'</p><p lang="en">'+esc(x.trapEn)+'</p></aside>'+
    '<div class="example"><h3>举例</h3><p>'+esc(x.example)+'</p></div>';
 }else{
  html+='<p class="question" lang="'+lang+'">'+esc(text)+'</p>'+table(x.given);
  if(x.options){
    const options=lang==='en'?x.optionsEn:x.options;
    html+='<div class="options" lang="'+lang+'">'+options.map((opt,i)=>{
      const status=solved?(i===x.answer?'good':i===attempt.pick?'bad':''):'';
      return '<button data-action="pick:'+i+'" '+(solved?'disabled':'')+' class="option '+status+'"><b>'+letter(i)+'</b><span>'+esc(opt)+'</span>'+(status?icon(status==='good'?'ok':'close'):'')+'</button>'
    }).join('')+'</div>';
    if(solved){
     const ok=attempt.pick===x.answer;
     html+='<div class="feedback '+(ok?'good':'bad')+'" role="status">'+icon(ok?'ok':'close',19)+(ok?'答对了':'已加入错题本')+' · 正确选项 '+letter(x.answer)+btn('retry','重做','plain')+'</div>';
    }
  }else{
   html+='<textarea id="draft" rows="4" maxlength="8000" placeholder="在这里写下思路或计算过程，草稿仅保存在本机…" aria-label="我的解答">'+esc(state.draft[x.id])+'</textarea>';
   if(!solved)html+=btn('show','查看分步解析 '+icon('down'),'btn primary');
  }
  if(solved){
    html+='<div class="solution"><h3>分步解析</h3><ol>'+x.steps.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol>'+table(x.table);
    html+=x.why?'<h3>逐项辨析</h3>'+x.why.map((s,i)=>'<div class="reason '+(i===x.answer?'rightanswer':'')+'"><b>'+letter(i)+'</b><p>'+esc(s)+'</p></div>').join(''):'<p class="answer"><strong>参考答案</strong>'+esc(x.answer)+'</p>';
    html+='<aside class="trap"><strong>'+icon('flash',17)+'易错提醒</strong><p>'+esc(x.trap)+'</p></aside></div>';
    if(!x.options)html+='<div class="grade">'+(attempt.grade!==undefined?'<strong>'+(attempt.grade?'已标为答对':'已加入错题本')+'</strong>'+btn('retry','收起解析','plain'):btn('grade:no','还没掌握','btn secondary')+btn('grade:yes',icon('ok')+'我答对了','btn primary'))+'</div>';
  }
 }
 if(!home||solved)html+='<div class="source">'+icon('book',15)+'<span>'+esc((x.kind?x.kind+' · ':'')+x.source)+'</span>'+btn('sources','查看来源','plain')+'</div>';
 if(home){if(solved)html+=btn('swap','下一题 '+icon('arrow'),'btn primary wide')}
 else{
 const toolsById={k27:0,k32:1,k35:2,k44:3,c16:0,p08:0,p10:1,p12:3,s01:0,s11:1,s13:2,s16:3,s19:2};
 let index=toolsById[x.id];
 html+='<div class="under">'+(x.zh?btn('known',icon('ok',16)+(master?'已掌握':'标记掌握'),'plain '+(master?'active':'')):'')+
 (index!==undefined?btn('tool:'+index,icon('calculator',16)+tools[index].title,'plain'):'')+
 (x.zh?link('topic/'+x.topic+'/mc','同专题练习 '+icon('right',15),'plain'):link('topic/'+x.topic+'/card','复习相关考点 '+icon('right',15),'plain'))+
 (isWrong?btn('remove','移出错题本','plain'):'')+'</div>';
 const end=page==='mix'?btn('summary','查看本组结果','btn primary'):link('home','返回首页','btn secondary');
 html+='<div class="next">'+(n?link(routeBase+'/'+list[n-1].id,icon('left')+'上一项','btn secondary'):'<span></span>')+
 (n<list.length-1?link(routeBase+'/'+list[n+1].id,'下一项'+icon('right'),'btn primary'):end)+'</div>';
 }
 $('#reader').innerHTML=html;
 for(const box of document.querySelectorAll('#reader .table-wrap')){
   if(box.scrollWidth>box.clientWidth+1)box.insertAdjacentHTML('afterend','<div class="hint">左右滑动查看完整表格 →</div>');
 }
 if($('#draft'))$('#draft').oninput=e=>{state.draft[x.id]=e.target.value;save()};
}
function render(){
 if(modal.open)modal.close();
 let [p,t,f,id]=location.hash.slice(1).split('/');
 page=Object.hasOwn(pages,p)?p:'home';topic=Object.hasOwn(topics,t)?t:'all';filter=f||'';
 attempt={};header();
 if(page==='home')home();else library(id);
 document.title=(page==='home'?'高等计算机体系结构':(active?active.title+' · ':'')+pages[page])+' · ArchNotes';
 window.scrollTo(0,0);
}
function mark(ok){
 const id=active.id;
 state.answers[id]={ok};
 if(page==='mix')state.mixScore[id]=ok;
 if(!ok&&!state.wrong.includes(id))state.wrong.push(id);
 save();header();read();
 if(page==='home')progress();else toc();
}
function makeMix(){
 state.mix=shuffle(quickPool).slice(0,10).map(x=>x.id);state.mixScore={};save()
}
function modalView(title,body){
 modal.innerHTML='<div class="modalhead"><h2>'+title+'</h2>'+btn('close',icon('close',21),'iconbtn','关闭')+'</div><div class="modalbody">'+body+'</div>';
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function search(){
 modalView('搜索考点与题目','<label class="find">'+icon('search')+'<input type="search" id="query" placeholder="输入 ROB、伪 LRU、Quiz 2B…" autocomplete="off"></label><div id="results"></div>');
 const input=$('#query');
 function results(){
 const str=input.value.trim().toLowerCase(),words=str.split(/\s+/);
 const score=x=>{
 const key=[x.title,x.en,topics[x.topic][0],x.source,x.kind].join(' ').toLowerCase(),full=key+' '+JSON.stringify(x).toLowerCase();
 if(!words.every(w=>full.includes(w)))return 0;
 return x.title.toLowerCase().includes(str)?3:key.includes(str)?2:1;
 };
 let hits=str?all.map(x=>[x,score(x)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).map(v=>v[0]):['k27','p07','k35','p15','k44','k11'].map(id=>bank[id]);
 $('#results').innerHTML='<p class="muted">'+(str?hits.length+' 条结果':'常见易错点')+'</p>'+hits.map(x=>link(openItem(x),'<span class="tag">'+(x.zh?'考点':practice.includes(x)?'补充':types[typeOf(x)])+'</span>'+esc(x.title)+icon('right',15),'res')).join('')+(!hits.length?'<p>请换一个关键词，或试试英文缩写。</p>':'');
 }
 input.oninput=results;input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#results a')?.click()};results();input.focus();
}
function sources(){
 const current=new Set();
 if(active&&past.includes(active)){
   if(active.kind==='样题改编')current.add('sample');
   for(const part of active.source.split(/／|参照/)){
      const year=part.match(/202[45] 秋/)?.[0].slice(0,4);
      if(year)for(const quiz of part.match(/[1-5][ABC]/g)||[])current.add(year+'-'+quiz);
   }
 }
 const ext=(href,name)=>'<a class="'+([...current].some(k=>SOURCES[k]===href)?'matchref':'')+'" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+icon('external',13)+'</a>';
 const question=active&&past.includes(active)?'<p class="itemsource">当前题目　'+esc(active.source)+'</p>':'';
 modalView('资料来源与说明','<div class="refs">'+question+
 '<h3>研究生课件 · 高等计算机体系结构</h3><p>以张杰老师的四份研究生课件为主线。L1 为课程概述，L2 为 Quick Review，L3 为 O3CPU，L4 为安全、分支预测、Cache 与内存。页码按原始文件顺序，含隐藏页。</p>'+
 '<h3>本科小测与样题 · 计算机组织与体系结构</h3><p>往年题解依据本科班 2024、2025 秋小测和期末样题改编。部分题目补充了假设或变更了问法。未核实到研究生班期末整卷。下列链接指向学生公开整理的原件，解析为独立推导，供复习参考。</p>'+
 ['2024','2025'].map(yr=>'<strong>'+yr+' 秋</strong><div class="reflinks">'+Object.entries(SOURCES).filter(([k])=>k.startsWith(yr)).sort().map(([k,u])=>ext(u,'Quiz '+k.split('-')[1])).join('')+'</div>').join('')+
 ext(SOURCES.sample,'2024 / 2025 秋期末说明与样题')+
 '<h3>拓展资料与练习</h3><p>本科课件、专题笔记和实验用于补充练习及扩展专题。补充题依据易错步骤另编。不同课程的范围和时序约定可能不同，请以当期通知和每道题的条件为准。</p><div class="reflinks">'+
 ext('https://github.com/zyy3077/Computer-Architecture-PKU-2025fall/tree/main/lecture','本科课件')+ext('https://github.com/zyy3077/Computer-Architecture-PKU-2025fall/tree/main/note','复习笔记')+ext('https://github.com/insomniapku/computer-architecture-notes','专题笔记')+ext('https://github.com/vwOvOwv/PKU-Undergraduate-Course/tree/ComputerScience/Computer%20Architectures/lab','gem5 实验')+ext('https://github.com/2379836379/Computer-Architectures-2026Fall-PKU','ChampSim 实验')+
 '</div><p>所有进度、收藏、错题和草稿仅保存在本机浏览器，清除网站数据后会丢失。</p></div>')
}
function summary(){
 const done=state.mix.filter(id=>Object.hasOwn(state.mixScore,id)),correct=done.filter(id=>state.mixScore[id]);
 modalView('本组练习结果','<p>已完成 '+done.length+' / '+state.mix.length+' 道，答对 '+correct.length+' 道。</p>'+state.mix.map((id,i)=>link('mix/all/all/'+id,'<span class="tag">'+(done.includes(id)?state.mixScore[id]?'正确':'错误':'未答')+'</span>'+num(i+1)+'　'+esc(bank[id].title)+icon('right',15),'res')).join('')+btn('mix','再练一组','btn primary wide'))
}
function handle(action){
 const [op,arg]=action.split(':');
 switch(op){
 case 'search':search();break;
 case 'theme':{
   const root=document.documentElement;
   if(root.dataset.theme)delete root.dataset.theme;else root.dataset.theme='dark';
   try{localStorage.setItem('arch-notes:theme',root.dataset.theme||'light')}catch{}
   header();break;
 }
 case 'mix':makeMix();navigate('mix/all/all/'+state.mix[0]);break;
 case 'summary':summary();break;
 case 'swap':{
   const pool=quickPool.filter(x=>x!==quick);
   active=quick=pool[Math.floor(Math.random()*pool.length)];state.quick=quick.id;save();attempt={};read();
   if($('#reader').getBoundingClientRect().top<65)$('#reader').scrollIntoView({block:'start'});
   break;
 }
 case 'star':{
   const added=flip('star',active.id);toast(added?'已加入错题本的收藏夹':'已取消收藏');
   if(page==='saved'&&filter==='star')render();else read();break;
 }
 case 'known':flip('known',active.id);read();toc();break;
 case 'remove':if(state.wrong.includes(active.id))flip('wrong',active.id);toast('已移出错题本');if(page==='saved')render();else{header();read()}break;
 case 'zh':case 'en':state.lang=op;save();read();break;
 case 'pick':if(!attempt.show){attempt={show:true,pick:+arg};mark(+arg===active.answer)}break;
 case 'show':attempt.show=true;read();$('.solution').scrollIntoView({block:'start'});break;
 case 'grade':attempt.grade=arg==='yes';mark(attempt.grade);break;
 case 'retry':attempt={};read();$('#reader').scrollIntoView({block:'start'});break;
 case 'close':modal.close();break;
 case 'sources':sources();break;
 case 'tool':openTool(+arg);break;
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(b)handle(b.dataset.action);
 const a=e.target.closest('a[href]');
 if(a&&!a.target&&a.hash&&!e.metaKey&&!e.ctrlKey&&a.hash!=='#main'){e.preventDefault();navigate(a.hash.slice(1))}
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
});
document.addEventListener('change',e=>{
 if(e.target.id==='topicselect')navigate([page,e.target.value,filter].join('/'));
});
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,textarea,select')||e.metaKey||e.altKey||e.ctrlKey||modal.open)return;
 if(e.key==='/'){e.preventDefault();search()}
 if(active?.options&&!attempt.show&&/^[a-dA-D]$/.test(e.key))handle('pick:'+'abcd'.indexOf(e.key.toLowerCase()));
});
window.addEventListener('hashchange',render);
render();

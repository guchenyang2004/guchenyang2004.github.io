;(function(){
'use strict'
const $ = id => document.getElementById(id)
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const letters='ABCD', number = q => q.id[0]==='B'?q.id.slice(1):Number(q.id.slice(1))
const byId=new Map(QUESTIONS.map(q=>[q.id,q]))
const inSource = (q,k) => k==='all'||q.id[0]===k
const active = bool => bool?' active':''
const btn = (act,content,cls='',attr='')=>`<button data-act="${act}" class="${cls}" ${attr}>${content}</button>`
const tip = (act,i,label,cls='',attr='')=>btn(act,icon(i,19),'square '+cls,`title="${label}" aria-label="${label}" ${attr}`)
const dialog=$('dialog')
const KEY='cv:study:1'
let storage=true, prefs={}
try {prefs=JSON.parse(localStorage.getItem(KEY))||{}}catch{storage=false}
let {answers={},marks={},drafts={},zh=false,positions={},source='N',group=0,shuffleSeed=0,filter='any'}=prefs
if(!Object.hasOwn(SOURCES,source))source='N'
if(!TOPICS[group])group=0
const modeNames={practice:'题库练习',mistakes:'错题本',starred:'我的收藏',notes:'复习提纲'}
const modes={practice:'layers',mistakes:'wrong',starred:'bookmark',notes:'book'}
const typeNames={any:'全部题型',single:'仅单选题',multi:'仅多选题',todo:'仅未答题'}
const mobileNames={M:'基础 300 题',S:'强化 300 题',R:'后六讲 150 题',T:'模拟卷 40 题',B:'改编 100 题'}
let mode='practice',current,queue=[],pool=[],focusGroup=0,reviewIds,editing='',toastTimer
const correct = q=>answers[q.id]===q.a
const wrong = q=>!!answers[q.id]&&!correct(q)
let reviewPending=new Set()
function setMistakes(list){
  reviewIds=new Set(list.filter(wrong).map(q=>q.id))
  reviewPending=new Set(reviewIds)
}
const attempted=q=>!!answers[q.id]&&!(mode==='mistakes'&&reviewPending.has(q.id))
const revealed=q=>attempted(q)&&editing!==q.id
const marked = q=>!!marks[q.id]
const position = ()=>[source,group,filter,shuffleSeed].join(':')
const counts = list=>{
  const done=list.filter(attempted).length,ok=list.filter(q=>attempted(q)&&correct(q)).length,fail=done-ok
  return {ok,fail,done,todo:list.length-done,acc:done?Math.round(100*ok/done)+'%':'—'}
}
function save(){
  try{
    localStorage.setItem(KEY,JSON.stringify({answers,marks,drafts,positions,source,group,zh,shuffleSeed,filter}))
    storage=true
  }catch{storage=false}
}
function notify(text){
  $('toast').textContent=text
  $('toast').classList.add('show')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2100)
}
function top(){
  $('tabs').innerHTML=Object.entries(modeNames).map(([k,t])=>btn('tab:'+k,icon(modes[k],17)+t,'navitem'+active(k===mode),k===mode?'aria-current="page"':'')).join('')
  const dark=document.documentElement.dataset.theme==='dark'
  $('tools').innerHTML=btn('search',icon('search',17)+'<span>搜索题目</span><kbd>⌘ K</kbd>','search','aria-label="搜索题目"')+tip('theme',dark?'sun':'moon',dark?'浅色模式':'深色模式')
  const multi=QUESTIONS.filter(q=>q.a.length>1).length
  $('summary').innerHTML=`<b>${QUESTIONS.length}</b> 道题目<i></i>单选 ${QUESTIONS.length-multi}<i></i>多选 ${multi}`
}
function shuffled(list,seed){
  if(!seed)return list
  const out=list.slice()
  for(let i=list.length-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const j=Math.floor(seed/4294967296*(i+1))
    ;[out[i],out[j]]=[out[j],out[i]]
  }
  return out
}
function loadQueue(to){
  editing=''
  if(mode==='practice'){
    pool=QUESTIONS.filter(q=>inSource(q,source))
    focusGroup=group
  }else{
    pool=QUESTIONS.filter(q=>reviewIds.has(q.id))
  }
  const visible=pool.filter(q=>(!focusGroup||q.g===focusGroup)&&(mode!=='practice'||filter==='any'||(filter==='todo'&&!answers[q.id])||(filter==='single'&&q.a.length===1)||(filter==='multi'&&q.a.length>1)))
  queue=shuffled(visible,mode==='practice'?shuffleSeed:0)
  const id=to||(mode==='practice'&&positions[position()])
  current=queue.find(q=>q.id===id)||queue.find(q=>!attempted(q))||queue[0]
  update()
}
function update(){
  if(current&&mode==='practice'){
    positions[position()]=current.id
    if(Object.keys(positions).length>90)delete positions[Object.keys(positions)[0]]
  }
  save()
  const target=mode==='practice'?current?.id:mode
  history.replaceState(null,'',location.pathname+location.search+(target?'#'+target:''))
  top()
  $('study').hidden=false
  $('outline').hidden=true
  side()
  render()
}
function tab(next){
  if(dialog.open)dialog.close()
  mode=next
  focusGroup=0
  if(mode==='notes'){
    top()
    $('study').hidden=true
    $('outline').hidden=false
    renderNotes()
    history.replaceState(null,'',location.pathname+location.search+'#notes')
  }else{
    if(mode==='mistakes')setMistakes(QUESTIONS)
    if(mode==='starred')reviewIds=new Set(QUESTIONS.filter(marked).map(q=>q.id))
    loadQueue()
  }
  window.scrollTo(0,0)
}
function setGroup(n){
  if(mode==='practice'){
    group=n
    if(!pool.some(q=>(!n||q.g===n)&&(filter==='single'?q.a.length===1:filter==='multi'?q.a.length>1:filter==='todo'?!answers[q.id]:true)))filter='any'
  }
  focusGroup=n
  loadQueue()
  align()
}
function setSource(key,n=0,to){
  source=key
  group=n
  mode='practice'
  filter='any'
  shuffleSeed=0
  loadQueue(to)
  align()
}
function align(){
  const y=$('work').getBoundingClientRect().top
  if(y<0||window.innerWidth<=760&&window.scrollY>90)window.scrollBy({top:y-15})
}
function jump(id){
  const q=byId.get(id)
  if(!q)return
  if(queue.includes(q)&&mode!=='notes'){current=q;editing='';update();align()}
  else setSource(id[0],0,id)
}
function move(step){
  const next=queue[queue.indexOf(current)+step]
  if(next)jump(next.id)
  else if(step>0)board()
}
function topicList(){
  return TOPICS.map(([name],i)=>{
    const num=i?pool.filter(q=>q.g===i).length:pool.length
    return i&&!num?'':btn('group:'+i,`<span class="idx">${i?String(i).padStart(2,'0'):icon('grid',16)}</span><span>${name}</span><span class="count">${num}</span>`,'topic'+active(focusGroup===i),`aria-pressed="${focusGroup===i}"`)
  }).join('')
}
function side(){
  const practice=mode==='practice',stat=counts(pool)
  const label=practice?SOURCES[source]:modeNames[mode]
  const name=mobileNames[source]?'<span class="fullBank">'+label+'</span><span class="shortBank">'+mobileNames[source]+'</span>':label
  const selector=practice?btn('sources',icon('layers',19)+name+icon('down',16),'source'):'<div class="source">'+icon(modes[mode])+label+'</div>'
  $('side').innerHTML=`<div class="panel moduleBox">
   <div class="pick">${selector}${btn('topics','<span>'+esc(TOPICS[focusGroup][0])+'</span>'+icon('down',15),'mobileTopics')}</div>
   <div class="wideTopics">
    <div class="sideTitle">复习模块${btn('notes',icon('book',15)+'提纲','subtle')}</div>
    <div class="topics">${topicList()}</div>
   </div></div>
   <div class="panel stat"><div class="statTitle"><strong>${practice?'题库进度':'复习进度'}</strong>${btn('board','详情 '+icon('right',14),'subtle')}</div>
    <div class="track"><u style="width:${stat.ok*100/(pool.length||1)}%"></u><u class="bad" style="width:${stat.fail*100/(pool.length||1)}%"></u></div>
    <div class="stats"><span>已答 <b>${stat.done}/${pool.length}</b></span><span>正确率 <b>${stat.acc}</b></span></div>
   </div>`
}
function toggleLanguage(){
  return btn('zh',icon('translate',18)+'中文翻译<span class="switch"></span>','toggle'+active(zh),`role="switch" aria-checked="${zh}"`)
}
function render(){
  const w=$('work'), q=current
  if(!q){
    const msg=mode==='practice'?['当前筛选下没有题目','换一个模块，或清除题型和作答状态筛选。']:mode==='mistakes'?['还没有错题','提交后答错的题目会自动出现在这里。']:['还没有收藏','点击题目右上角的书签，就能把它存到这里。']
    w.innerHTML=`<div class="panel empty">${icon(modes[mode],36)}<h2>${msg[0]}</h2><p>${msg[1]}</p>${btn(mode==='practice'?'filter:any':'tab:practice',mode==='practice'?'清除筛选':'返回题库','primary')}</div>`
    return
  }
  const submitted=revealed(q)
  const value=submitted?answers[q.id]:drafts[q.id]||''
  const idx=queue.indexOf(q), multi=q.a.length>1, end=idx===queue.length-1
  const [title,time]=TOPICS[q.g]
  const triage=mode==='practice'
  const opts=q.o.map((option,i)=>{
    const l=letters[i],checked=value.includes(l),key=submitted&&q.a.includes(l),bad=submitted&&checked&&!key
    const cls='option'+(submitted?(key?' correct':bad?' incorrect':''):(checked?' picked':''))
    return btn('answer:'+l,`<span class="letter${multi?' multi':''}">${l}</span><span class="optText"><span lang="en">${esc(option)}</span>${zh&&q.zo[i]!==option?'<span class="translation">'+esc(q.zo[i])+'</span>':''}</span>${key||bad||checked?icon(bad?'x':'check',19):''}`,cls,`aria-pressed="${checked}" ${submitted?'disabled':''}`)
  }).join('')
  const ref=(triage&&source!=='all'?'':SOURCES[q.id[0]]+' · ')+(q.id[0]==='B'?number(q):'第 '+number(q)+' 题')
  const prev=btn('prev',icon('back',17)+'上一题','secondary',idx?'':'disabled')
  const next=btn('next',(end?'查看结果':'下一题')+icon(end?'grid':'next',17),submitted?'primary':'secondary')
  w.innerHTML=`<article class="panel question">
   <div class="toolbar">
    <div class="counter"><strong>${String(idx+1).padStart(2,'0')}</strong><span>/</span>${queue.length}</div>
    <div class="toolbarActions">
    ${toggleLanguage()}<span class="divider"></span>
    ${triage?tip('shuffle','shuffle',shuffleSeed?'恢复顺序练习':'随机练习',active(shuffleSeed!==0),`aria-pressed="${!!shuffleSeed}"`):''}
    ${btn('board',icon('grid',17)+'<span>答题卡</span>','iconText','aria-label="答题卡" title="答题卡"')}
    ${tip('mark','bookmark',marked(q)?'取消收藏':'收藏此题','mark'+active(marked(q)),`aria-pressed="${marked(q)}"`)}
    </div>
   </div>
   <div class="position"><div style="width:${100*(idx+1)/queue.length}%"></div></div>
   <div class="questionBody">
    <div class="meta">
     <span class="badge${multi?' many':''}">${multi?'多选题':'单选题'}</span>
     ${time?btn('detail:'+q.g,title+'<span class="time">'+icon('clock',14)+time+'</span>','chapter','title="查看本模块复习提纲"'):title}
     ${triage?btn('filters',icon('filter',16)+(filter==='any'?'筛选':typeNames[filter]),'filter'+active(filter!=='any')):''}
    </div>
    ${q.c?'<div class="case"><b>Given</b> <span lang="en">'+esc(q.c)+'</span>'+(zh?'<p class="translation">'+esc(q.zc)+'</p>':'')+'</div>':''}
    <h2 id="stem" lang="en">${esc(q.q)}</h2>
    ${zh?'<p class="translation zhStem">'+esc(q.zh)+'</p>':''}
    ${exhibit(q.id,zh)}
    ${multi?'<p class="multiNote">Select all that apply.'+(zh?'  请选择所有符合题意的选项。':'')+'</p>':''}
    <div class="options" role="group" aria-labelledby="stem">${opts}</div>
    ${submitted?solution(q):''}
    <div class="actions">
     <div class="pager">${prev}${submitted?btn('redo',icon('redo',17)+'重新作答','retry'):next}</div>
     ${submitted?next:btn('submit','提交答案'+icon('enter',17),'primary',`aria-disabled="${!value}"`)}
    </div>
   </div>
  </article>
  <div class="beneath">
    <span>${btn('copy',icon('share',14)+esc(ref),'smallCopy','title="复制这道题的链接"')}</span>
    ${btn('help',icon('keys',17)+'快捷键','hint')}
    <span title="进度仅保存在当前浏览器">${icon(storage?'lock':'info',14)}${storage?'本地自动保存':'当前无法保存进度'}</span>
  </div>`
}
function solution(q){
  const ok=correct(q),choices=answers[q.id].split('').join('、')
  const origin=SOURCES[q.id[0]]+' · '+(q.id[0]==='B'?number(q):'第 '+number(q)+' 题')+(q.s?' · 课件 '+String(q.m).padStart(2,'0')+' 第 '+q.s+' 页':'')+(q.p?' · 原册第 '+q.p+' 页':'')
  return `<section class="solution${ok?'':' miss'}" id="solution" role="status">
    <div class="judgement">${icon(ok?'tick':'wrong',21)}<b>${ok?'回答正确':'回答错误'}</b>
     <span>正确答案 <strong>${q.a.split('').join('、')}</strong></span>${ok?'':'<span>你的选择 '+choices+'</span>'}</div>
    <h3>答案解析${q.tag?' <small lang="en">'+esc(q.tag)+'</small>':''}</h3>
    ${q.ex?'<p lang="en">'+esc(q.ex)+'</p>':''}
    ${zh||!q.ex?'<p>'+esc(q.x)+'</p>':btn('showWhy','查看中文解析 '+icon('down',14),'why')}
    <div class="origin">${esc(origin)}</div></section>`
}
function select(l){
  if(!current||revealed(current))return
  const id=current.id,v=drafts[id]||''
  drafts[id]=v.includes(l)?v.replace(l,''):current.a.length===1?l:(v+l).split('').sort().join('')
  save()
  // Preserve focus and scroll when selecting a long option.
  const old=document.activeElement?.dataset.act
  render()
  if(old?.startsWith('answer:'))document.querySelector('[data-act="'+old+'"]')?.focus({preventScroll:true})
}
function submit(){
  if(!current)return
  const id=current.id
  if(revealed(current)){move(1);return}
  if(!drafts[id]){notify('请先选择答案');return}
  answers[id]=drafts[id]
  reviewPending.delete(id)
  delete drafts[id]
  editing=''
  update()
  const y=$('solution').getBoundingClientRect()
  if(y.bottom>window.innerHeight-90)window.scrollBy({top:Math.min(y.top-36,y.bottom-window.innerHeight+104),behavior:'smooth'})
}
function show(title,html,cls=''){
  dialog.className=cls
  dialog.innerHTML=`<div class="dialogHead"><h2 id="d-title">${title}</h2>${tip('close','x','关闭')}</div><div class="dialogBody">${html}</div>`
  if(!dialog.open)dialog.showModal()
  dialog.querySelector('.dialogBody').scrollTop=0
}
function choices(items,key,action,desc){
  return Object.entries(items).map(([k,t])=>btn(action+':'+k,'<span>'+t+(desc?'<small>'+desc[k]+'</small>':'')+'</span>'+(key===k?icon('check'):''),'choice'+active(key===k))).join('')
}
function sources(){
  show('切换题库',choices(SOURCES,source,'source',{
    N:'按老师复习时间线编排的最新题目',M:'15 份课件对应的分模块选择题',S:'按 2026 春季期中题型编写的强化练习',
    R:'Transformer 至扩散模型 · 原编号 301–450',T:'20 道单选和 20 道多选',B:'简答、计算、推导题改编 · S / C / D 编号',all:'合并练习全部 '+QUESTIONS.length+' 题'
  }))
}
function board(){
  const st=counts(queue)
  const chips=[['已答',st.done],['正确',st.ok],['错误',st.fail],['未答',st.todo],['正确率',st.acc]]
  let src=''
  const mixed=mode==='practice'&&source==='all'&&shuffleSeed
  const tiles=queue.map((q,i)=>{
    const header=mixed||q.id[0]===src?'':'<h4>'+SOURCES[q.id[0]]+'</h4>'
    src=q.id[0]
    const state=!attempted(q)?'':correct(q)?'ok':'no'
    return header+btn('jump:'+q.id,(mixed?q.id:number(q))+(marked(q)?'<sup>★</sup>':''),'cell '+state+active(q===current),'title="'+esc(q.q)+'" aria-label="第 '+(i+1)+' 题 '+(state?(state==='ok'?'正确':'错误'):'未答')+'"')
  }).join('')
  show('答题卡',`<div class="boardStats">${chips.map(([name,count])=>'<span><b>'+count+'</b>'+name+'</span>').join('')}</div>
    <div class="boardActions">${btn('pending','跳到未答题','subtle',st.todo?'':'disabled')}${btn('mistakes','复习错题','subtle',st.fail?'':'disabled')}${btn('reset','重置本组记录','subtle',queue.length?'':'disabled')}</div>
    <div class="tiles">${tiles}</div>`,'large')
  const tile=dialog.querySelector('.cell.active')
  if(tile&&tile.offsetTop>dialog.clientHeight)dialog.querySelector('.dialogBody').scrollTop=tile.offsetTop-dialog.clientHeight/2
}
function search(){
  show('搜索全部题库',`<label class="searchInput">${icon('search',20)}<input type="search" id="query" placeholder="输入中英文关键词或题号，如 Dropout、位置编码、N033" aria-label="搜索全部题库" autocomplete="off"></label>
   <div id="results"></div>`,'large')
  const input=$('query')
  input.focus()
  input.oninput=()=>searchFor(input.value)
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('results').querySelector('.result')?.click()}
  searchFor('')
}
const plain=s=>s.toLowerCase().replace(/[\s\-–_]/g,'')
const searchIndex=QUESTIONS.map(q=>plain([q.id,q.q,q.zh,...q.o,...q.zo,q.tag,q.x,q.ex,q.c,q.zc,TOPICS[q.g][0]].join(' ')))
function searchFor(s){
  const words=s.trim().toLowerCase().split(/\s+/).map(plain)
  if(!s.trim()){
    $('results').innerHTML='<p>常用考点</p><div class="keywords">'+['Dropout','K-means','感受野','水平边缘','R-CNN','位置编码','BERT','SAM','扩散','OpenVLA','世界模型'].map(t=>btn('query:'+t,t,'tag')).join('')+'</div>'
    return
  }
  let matches=QUESTIONS.filter((q,i)=>words.every(w=>searchIndex[i].includes(w)))
  const rank=q=>plain(q.id)===plain(s)?0:words.every(w=>plain(q.q+q.zh+' '+q.tag).includes(w))?1:2
  matches.sort((a,b)=>rank(a)-rank(b))
  $('results').innerHTML='<p>'+matches.length+' 道相关题目</p>'+matches.map(q=>btn('jump:'+q.id,'<small>'+SOURCES[q.id[0]]+' · '+q.id+' · '+TOPICS[q.g][0]+'</small><span lang="en">'+esc(q.q)+'</span>'+(zh?'<span class="translation">'+esc(q.zh)+'</span>':''),'result')).join('')
}
function noteBody(g){
  const n=QUESTIONS.filter(q=>q.g===g&&q.id[0]==='N').length
  return TOPIC_NOTES[g].map(([name,body])=>'<h3>'+name+'</h3>'+(typeof body==='string'?'<p>'+body+'</p>':table(body))).join('')+
    '<div class="noteActions">'+btn('focus:'+g,'练最新 '+n+' 题 '+icon('next',16),'primary')+btn('more:'+g,'全部相关题 · '+QUESTIONS.filter(q=>q.g===g).length,'secondary')+'</div>'
}
function renderNotes(){
  $('outline').innerHTML='<div class="panel notes"><div class="noteHeading"><div><h2>复习提纲</h2><p>按课堂视频的时间顺序，选择模块查看考点和练习。</p></div>'+btn('expand','全部展开 '+icon('down',15),'subtle')+'</div>'+
    TOPICS.slice(1,11).map(([name,time],i)=>`<details${i?'':' open'}><summary><span class="idx">${String(i+1).padStart(2,'0')}</span><strong>${name}</strong><span class="time">${icon('clock',15)}${time}</span>${icon('down')}</summary><div class="noteBody">${noteBody(i+1)}</div></details>`).join('')+'</div>'
}
function help(){
  show('使用说明与快捷键',`<div class="help">
    <h3>如何练习</h3><p>选择题库和模块，点击选项后提交。多选题需要选全且没有错选才计为正确。重新作答后，以最后一次提交为准。答题卡中的数字是原题号，顶部数字是当前练习顺序。</p>
    <p>打开「中文翻译」即可对照题干和选项。题目旁的时间对应复习视频片段，点击可看本节提纲。点击题目下方的链接图标可复制单题链接。</p>
    <h3>练习快捷键</h3>
    <div class="shortcut"><span>选择或取消选项</span><kbd>A – D</kbd></div>
    <div class="shortcut"><span>提交 / 进入下一题</span><kbd>Enter</kbd></div>
    <div class="shortcut"><span>上一题 / 下一题</span><kbd>← →</kbd></div>
    <div class="shortcut"><span>切换中文翻译</span><kbd>T</kbd></div>
    <div class="shortcut"><span>收藏 / 取消收藏</span><kbd>F</kbd></div>
    <div class="shortcut"><span>搜索全部题库</span><kbd>⌘ / Ctrl + K</kbd></div>
    <h3>题源与记录</h3><p>最新 100 题来自分模块题目与解析。另收录基础 300 题、春季风格强化 300 题、后六讲补充 150 题、课件模拟卷 40 题。题册改编保留简答 S、计算 C、推导 D 的编号，并将原题考点改写为选择题。模拟与改编内容供练习使用。</p>
    <p>答题、错题与收藏都只保存在当前浏览器，不会跨设备同步。清除站点数据会移除记录。</p>
    </div>`,'large')
}
async function copyLink(){
  const url=location.origin+'/cv#'+current.id
  try{await navigator.clipboard.writeText(url);notify('已复制这道题的链接')}
  catch{show('复制单题链接','<input id="url" readonly value="'+esc(url)+'">');$('url').select()}
}
function handle(action){
  const [a,v]=action.split(':')
  if(dialog.open&&!['query','pending','reset','search'].includes(a))dialog.close()
  switch(a){
    case 'tab':tab(v);break
    case 'theme':{
      const theme=document.documentElement.dataset.theme==='dark'?'light':'dark'
      document.documentElement.dataset.theme=theme
      try{localStorage.setItem('cv:theme',theme)}catch{}
      top();break
    }
    case 'query':$('query').value=v;searchFor(v);$('query').focus();break
    case 'search':search();break
    case 'source':setSource(v);break
    case 'sources':sources();break
    case 'topics':show('复习模块','<div class="topics">'+topicList()+'</div>');break
    case 'notes':tab('notes');break
    case 'group':setGroup(Number(v));break
    case 'filters':show('练习筛选',choices(typeNames,filter,'filter'));break
    case 'filter':filter=v;loadQueue();align();break
    case 'shuffle':
      shuffleSeed=shuffleSeed?0:Math.floor(Math.random()*0xffffff)+1
      loadQueue();notify(shuffleSeed?'已打乱当前练习顺序':'已恢复原题顺序');break
    case 'zh':zh=!zh;save();render();break
    case 'mark':
      if(!current)return
      if(marked(current))delete marks[current.id]
      else marks[current.id]=true
      save();render();notify(marked(current)?'已加入我的收藏':'已取消收藏');break
    case 'answer':select(v);break
    case 'submit':submit();break
    case 'prev':move(-1);break
    case 'next':move(1);break
    case 'redo':editing=current.id;delete drafts[current.id];render();align();break
    case 'showWhy':{
      const p=document.createElement('p');p.textContent=current.x
      $('solution').querySelector('.why').replaceWith(p)
      break
    }
    case 'board':board();break
    case 'pending':{
      const pos=queue.indexOf(current)
      const first=queue.slice(pos+1).concat(queue.slice(0,pos+1)).find(q=>!attempted(q))
      if(first){dialog.close();jump(first.id)}
      break
    }
    case 'mistakes':
      setMistakes(queue);mode='mistakes';focusGroup=0;loadQueue();align();break
    case 'reset':show('确定重置本组记录？','<p class="confirm">将清除当前练习范围内 '+queue.length+' 道题的作答和错题记录。收藏会保留。</p><div class="noteActions">'+btn('confirm','确认重置','primary danger')+btn('board','取消','secondary')+'</div>');break
    case 'confirm':
      for(const q of queue){delete answers[q.id];delete drafts[q.id]}
      if(mode==='mistakes')tab('practice')
      else loadQueue(queue[0]?.id)
      notify('已重置本组作答记录');break
    case 'jump':jump(v);break
    case 'copy':copyLink();break
    case 'help':help();break
    case 'detail':show(TOPICS[v][0]+' · '+TOPICS[v][1],'<div class="noteBody">'+noteBody(Number(v))+'</div>','large');break
    case 'focus':case 'more':setSource(a==='focus'?'N':'all',Number(v));break
    case 'expand':{
      const items=Array.from(document.querySelectorAll('details'))
      const open=items.some(d=>!d.open)
      items.forEach(d=>d.open=open)
      $('outline').querySelector('[data-act="expand"]').innerHTML=(open?'全部收起':'全部展开')+icon('down',15)
      break
    }
  }
}
document.addEventListener('click',event=>{
  const el=event.target.closest('[data-act]')
  if(el&&!el.disabled)handle(el.dataset.act)
  else if(event.target===dialog){
    const box=dialog.getBoundingClientRect()
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close()
  }
})
document.addEventListener('keydown',e=>{
  const k=e.key.toLowerCase()
  if((e.metaKey||e.ctrlKey)&&k==='k'){e.preventDefault();search();return}
  if(dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.isComposing||e.repeat)return
  if(k==='/'){e.preventDefault();search();return}
  if(mode==='notes'||!current)return
  if(k==='enter'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&!e.target.dataset.act?.startsWith('answer:'))return
  const act=({arrowleft:'prev',arrowright:'next',enter:'submit',t:'zh',f:'mark','?':'help'})[k]||(/^[a-d]$/.test(k)?'answer:'+k.toUpperCase():/^[1-4]$/.test(k)?'answer:'+letters[+k-1]:null)
  if(act){e.preventDefault();handle(act)}
})
function init(){
  const hash=location.hash.slice(1)
  if(Object.hasOwn(modeNames,hash)){tab(hash);return}
  const q=byId.get(hash)
  mode='practice'
  if(q&&(!inSource(q,source)||(group&&group!==q.g)||filter!=='any'&&hash!==positions[position()]))setSource(q.id[0],0,q.id)
  else loadQueue(q?.id)
}
$('land').innerHTML=landscape()
window.addEventListener('hashchange',init)
init()
})()

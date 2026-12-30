'use strict'
// The recall set has separate answers, grading and reset controls from the homework bank.
const Paper=(()=>{
 const items=COURSE.paper, key='itml.2025fall.paper.1', names=['一','二','三','四','五','六','七','八']
 const intro='题型和大题分值来自 2025 秋季学期期末回忆。第一至七题按回忆中的考点另编，题干和数字供练习。第八题依据回忆整理，补充了观测条件。小问分值仅用于自测。'
 const read=()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
 let state=read()
 function save(){
   try{localStorage.setItem(key,JSON.stringify(state))}catch{toast('当前浏览器无法保存答题记录，记录仅在本页有效')}
 }
 const row=p=>state[p.id]||(state[p.id]={fields:[],graded:false})
 const value=(p,i)=>String(row(p).fields[i]??'').trim()
 const attempted=p=>p.parts.filter((_,i)=>value(p,i)).length
 const active=()=>items.find(p=>p.id===Number(route[1]))
 const ref=x=>'lesson/'+x.topic+'/'+(x.section-1)
 const unit=x=>lessons[x.topic-1].sections[x.section-1]
 const fromTopic=x=>link(ref(x),icon('book-open',15)+unit(x).title+icon('arrow-right',14),'subtle')
 const points=x=>String(Number(x.toFixed(2)))
 const textAns=a=>typeof a==='boolean'?(a?'正确':'错误'):Array.isArray(a)?a.join(' × '):typeof a==='number'?String(Number(a.toFixed(6))):a
 function expected(p,f){
  if(p.id===4&&Array.isArray(f.answer))return f.answer.join('，')
  return textAns(f.answer)
 }
 const present=(p,i)=>value(p,i).length>0
 const all=p=>p.parts.every((_,i)=>present(p,i))
 const marked=p=>row(p).graded===true
 function normalize(t){return t.normalize('NFKC').replace(/[−–﹣]/g,'-').replace(/⁄/g,'/').trim()}
 function toNumber(t){
  let s=normalize(t)
  const percent=s.endsWith('%')
  if(percent)s=s.slice(0,-1).trim()
  if(/^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s))s=s.replaceAll(',','')
  const nums=s.split('/').map(n=>n.trim())
  if(nums.length>2||!nums.every(n=>/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(n)))return NaN
  const x=Number(nums[0])/(nums[1]==null?1:Number(nums[1]))
  return percent?x/100:x
 }
 function correct(p,i){
  const f=p.parts[i],answer=f.answer,s=value(p,i)
  if(!s)return false
  if(typeof answer==='boolean'||f.options)return String(answer)===s
  if(Array.isArray(answer)){
   const vals=normalize(s).replace(/^[([（]\s*|\s*[)\]）]$/g,'').split(/\s*[,、xX×*]\s*|\s+/).map(toNumber)
   return vals.length===answer.length&&answer.every((v,j)=>vals[j]===v)
  }
  const x=toNumber(s)
  return Number.isFinite(x)&&Math.abs(answer-x)<=(Number.isInteger(answer)?1e-9:0.000050001)
 }
 const score=p=>p.parts.reduce((sum,f,i)=>sum+(correct(p,i)?f.points:0),0)
 const total=()=>items.reduce((n,p)=>n+(marked(p)?score(p):0),0)
 const label=p=>'第'+names[p.id-1]+'题'
 const more=(action,html,cls)=>`<button type="button" class="${cls}" data-paper="${action}">${html}</button>`
 const stat=p=>marked(p)?points(score(p))+' / '+p.points+' 分':attempted(p)?'已填 '+attempted(p)+' / '+p.parts.length:p.points+' 分'
 function banner(){
  return link('paper',`<span class="paper-seal">${icon('clipboard-check',23)}</span><span class="paper-banner-copy"><b>2025 秋 · 期末回忆版</b><span>8 道大题 · 100 分 · 同考点练习与解析</span></span><span class="paper-open">查看试卷 ${icon('arrow-right',17)}</span>`,'paper-banner panel')
 }
 function related(id){
  const rec=items.filter(p=>p.topic===id || (id===1&&p.id===8))
  return rec.length?`<h3>往年试题 · 2025 秋</h3><div class="related">${rec.map(p=>link('paper/'+p.id,`<span>${label(p)}</span>${p.title}${icon('chevron-right',15)}`)).join('')}</div>`:''
 }
 function overview(){
  const done=items.filter(marked).length
  const resume=items.find(p=>!marked(p)&&!all(p))||items.find(p=>!marked(p))||items[0]
  const started=items.some(p=>attempted(p)||marked(p))
  main.innerHTML=`<div class="paper-wrap">
  <div class="paper-cover panel">
   <div class="paper-cover-main"><div class="eyebrow">${icon('graduation-cap',20)} 机器学习概论 <i></i> 往年试题</div>
   <h1>2025 秋 · 期末回忆版</h1>
   <p>判断题 15 × 2 分　·　计算与推导 7 × 10 分</p>
   <div class="actions">${link('paper/'+resume.id,(done===8?'复盘试卷':started?'继续作答':'开始自测')+icon('arrow-right',16),'btn primary')}
   ${link('paper/print',icon('file-text',16)+'整卷练习','btn ghost')}${link('paper/key',icon('book-open',16)+'参考解析','btn ghost')}</div></div>
   <div class="paper-mark"><span>${done===8?'自测成绩':'已得分'}</span><strong id="paper-score">${points(total())} <small>/ 100</small></strong>
   <div class="track"><i style="width:${100*done/8}%"></i></div><span>已核对 ${done} / 8 道大题</span></div>
  </div>
  <p class="notice">${icon('lightbulb',19)}${intro}</p>
  <div class="section-head paper-heading"><h2>题型与回忆要点</h2>${started?more('reset',icon('rotate-ccw',15)+'清空本卷记录','subtle'):'<small>满分 100 分</small>'}</div>
  <div class="panel paper-index">${items.map(p=>link('paper/'+p.id,`<span class="paper-number">${pad(p.id)}</span><span class="paper-desc"><b>${p.title}</b><span>${fmt(p.recall)}</span></span><span class="paper-weight ${marked(p)?(score(p)===p.points?'ok':'needs-work'):''}">${stat(p)}</span>${icon('chevron-right',17)}`,'paper-row')).join('')}</div>
  <div class="paper-actions"><small>答题记录仅保存在当前浏览器中，与作业进度分开。</small>${started&&done<8?more('mark-all','整卷核对'+icon('check-check',17),'btn ghost'):''}</div></div>`
 }
 function top(p){
  return `<div class="paper-toolbar">${back('paper','2025 秋 · 期末回忆版')}<div class="paper-dots" aria-label="切换大题">${items.map(x=>`<a href="#paper/${x.id}" aria-label="${label(x)} ${x.title}" title="${x.title}" ${x.id===p.id?'aria-current="page"':''} class="${x.id===p.id?'here':marked(x)?'checked':attempted(x)?'started':''}">${x.id}</a>`).join('')}</div></div>`
 }
 function table(p){
  if(!p.table)return ''
  const counter=p.id===4
  return `<div class="paper-table-wrap" tabindex="0" aria-label="${counter?'爬山记录':'网络结构'}"><table class="paper-table"><thead><tr>${p.table.head.map(h=>`<th scope="col">${fmt(h)}</th>`).join('')}</tr></thead><tbody>${p.table.rows.map((r,i)=>`<tr ${counter?`data-row="${i}"`:''}>${r.map((x,j)=>`<td>${counter&&!j?`<button type="button" aria-label="标记第 ${i+1} 行" aria-pressed="false">${fmt(String(x))}</button>`:fmt(String(x))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  ${counter?`<div class="paper-count"><small>点击数据行逐条标记，已标记 <b id="row-count">0</b> 行</small>${more('clear-rows','清除标记','subtle')}</div>`:''}`
 }
 const tf=(p,f,i)=>`<fieldset class="tf-line" data-part="${i}">
  <legend>${pad(i+1)}</legend><div class="tf-inner"><span class="tf-index" aria-hidden="true">${pad(i+1)}</span>
  <div class="tf-prose" id="part${i}">${fmt(f.q)}</div>
  <div class="tf-choice">${['true','false'].map(v=>`<label><input type="radio" aria-describedby="part${i}" name="a${i}" value="${v}" ${value(p,i)===v?'checked':''}><span>${v==='true'?'正确':'错误'}</span></label>`).join('')}</div></div><div class="part-back"></div></fieldset>`
 function field(p,f,i){
  const v=value(p,i), list=Array.isArray(f.answer)
  const ph=list?(p.id===4?'按顺序填 '+f.answer.length+' 个数':'用 × 分隔 '+f.answer.length+' 个维度'):'填写数值'
  return `<div class="calc-line" data-part="${i}"><div class="calc-inner"><span class="tf-index">${pad(i+1)}</span><label for="answer${i}">${fmt(f.label)} <small>${f.points} 分</small></label>
   ${f.options?`<select required id="answer${i}" name="a${i}"><option value="">选择表达式</option>${f.options.map(t=>`<option value="${esc(t)}" ${t===v?'selected':''}>${esc(t)}</option>`).join('')}</select>`:`<input type="text" spellcheck="false" autocapitalize="off" id="answer${i}" name="a${i}" value="${esc(v)}" placeholder="${ph}" maxlength="90" autocomplete="off">`}</div><div class="part-back"></div></div>`
 }
 function solution(p){
  if(p.id===1)return p.parts.map((f,i)=>`<div class="tf-sol"><b>${pad(i+1)}　${textAns(f.answer)}</b><p>${fmt(f.explain)}</p>${fromTopic(f)}</div>`).join('')
  return stepsList(p.steps)+`<p class="paper-tip">${icon('lightbulb',17)}<span>${fmt(p.tip)}</span></p>`+
   (p.extra?`<div class="paper-extra"><h3>若只观测到记录结果 Y</h3>${p.extra.map(t=>`<p>${fmt(t)}</p>`).join('')}</div>`:'')+
   `<div class="paper-links">${fromTopic(p)}${p.id===8?link('lesson/1/0','联合分布与边缘分布'+icon('arrow-right',15),'subtle'):''}</div>`
 }
 function question(p){
  const introLine=p.id===1?'回忆未提供判断题题干，以下根据课程作业和复习纲要另编。':p.id===8?'按回忆整理 · 先在纸上推导，再选择相应表达式。':'同考点练习 · 数据为自拟，按回忆的题型编写。'
  const help=p.id===1?'':p.id===8?'前 4 空按真实结果、记录结果的顺序填写。后 2 空选择估计式。':(p.parts.some(f=>Array.isArray(f.answer))?'多项数值可用空格、逗号或 × 分隔。':'')+'支持分数与小数。非整数可保留 4 位小数。'
  main.innerHTML=`<div class="paper-wrap paper-task">${top(p)}
  <article class="panel paper-body"><div class="section-head"><span class="n">${label(p)}　/　共八题</span><b>${p.points} 分</b></div>
   <h1>${p.title}</h1><div class="source-tag">${introLine}</div>
   <div class="paper-stem">${p.stem.map(t=>`<p>${fmt(t)}</p>`).join('')}</div>${table(p)}
   <div class="paper-fill section-head"><h3>${p.id===1?'判断正误':'答题区'}</h3><span id="paper-progress"></span></div>${help?`<div class="paper-help">${help}</div>`:''}
   <form id="paper-form" novalidate>${p.parts.map((f,i)=>p.id===1?tf(p,f,i):field(p,f,i)).join('')}</form>
   <div class="paper-actions grade-controls">${more('grade',icon('clipboard-check',17)+'核对本题','btn primary')}${more('answer',icon('book-open',17)+'查看解析','btn ghost')}<small>未填的小问暂计 0 分</small></div>
   <div class="paper-feedback" role="status" hidden></div>
   <details id="paper-solution" class="paper-solution"><summary>分步解析与考点回顾</summary>${solution(p)}</details>
   <div class="paper-actions paper-next">${p.id>1?link('paper/'+(p.id-1),icon('chevron-left',16)+'上一题','btn ghost'):back('paper','试卷目录')}
   ${link(p.id===8?'paper':'paper/'+(p.id+1),(p.id===8?'返回成绩页':'下一题')+icon('arrow-right',16),'btn primary')}</div>
  </article></div>`
  const form=$('#paper-form')
  form.oninput=e=>update(p,e.target)
  form.onchange=e=>update(p,e.target)
  form.onsubmit=e=>{e.preventDefault();grade(p)}
  if(p.id===4)$('.paper-table tbody').onclick=e=>{
   const tr=e.target.closest('[data-row]')
   if(!tr)return
   const on=tr.classList.toggle('noted')
   tr.querySelector('button').setAttribute('aria-pressed',String(on))
   $('#row-count').textContent=$$('.noted').length
  }
  progress(p)
  if(marked(p))showScore(p)
 }
 function progress(p){
  $('#paper-progress').textContent='已填 '+attempted(p)+' / '+p.parts.length
 }
 function update(p,control){
  if(!control.name?.match(/^a\d+$/))return
  const i=Number(control.name.slice(1)),r=row(p)
  if(r.fields[i]===control.value)return
  if(r.graded){
   r.graded=false
   $('.paper-feedback').hidden=true
   $$('.part-back').forEach(b=>b.innerHTML='')
   $$('#paper-form [data-part]').forEach(f=>f.classList.remove('p-correct','p-wrong'))
  }
  r.fields[i]=control.value
  progress(p)
  save()
 }
 function showScore(p){
  const earned=score(p),n=p.parts.length
  const el=$('.paper-feedback')
  el.hidden=false
  el.classList.toggle('full',earned===p.points)
  el.innerHTML=`<strong>${points(earned)} / ${p.points} 分</strong><span>答对 ${p.parts.filter((_,i)=>correct(p,i)).length} 项　未填 ${n-attempted(p)} 项</span>`
  p.parts.forEach((f,i)=>{
   const ok=correct(p,i)
   const slot=$('[data-part="'+i+'"]')
   slot.classList.toggle('p-correct',ok)
   slot.classList.toggle('p-wrong',!ok)
   slot.querySelector('.part-back').innerHTML=`<span>${icon(ok?'circle-check':'circle-x',15)}${ok?'正确':(present(p,i)?'待改正':'未填')+' · 参考答案 '+esc(expected(p,f))}</span>${p.id===1?' '+fmt(f.explain):''}`
  })
 }
 function grade(p){
  row(p).graded=true
  save()
  showScore(p)
  $('.paper-feedback').scrollIntoView({block:'center'})
 }
 function confirm(kind){
  const reset=kind==='reset'
  dialog.innerHTML=`<div class="confirm"><h2 id="dialog-title">${reset?'清空本卷记录？':'核对整份试卷？'}</h2>
  <p>${reset?'将清空本套往年题的作答和得分。作业、收藏和专题进度保持原样。':'未填的小问暂计 0 分。核对后仍可修改答案并重新评分。'}</p>
  <div class="actions">${more('cancel','取消','btn ghost')}${more('confirm-'+kind,reset?'清空记录':'确认核对','btn primary')}</div></div>`
  dialog.showModal()
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-paper]')
  if(!b||route[0]!=='paper')return
  switch(b.dataset.paper){
   case 'grade':grade(active());break
   case 'answer':$('#paper-solution').open=true;$('#paper-solution').scrollIntoView({block:'start'});break
   case 'reset':case 'mark-all':confirm(b.dataset.paper);break
   case 'confirm-reset':state={};save();go('paper');break
   case 'confirm-mark-all':items.forEach(p=>{row(p).graded=true});save();go('paper');break
   case 'cancel':dialog.close();break
   case 'clear-rows':$$('.noted').forEach(r=>{r.classList.remove('noted');r.querySelector('button').setAttribute('aria-pressed','false')});$('#row-count').textContent=0;break
   case 'print':window.print();break
  }
 })
 function show(a){
  if(a==='print'||a==='key'){
   const solutions=a==='key'
   main.innerHTML=`<div class="paper-wrap"><div class="no-print paper-toolbar">${back('paper','2025 秋 · 期末回忆版')}
    <div class="actions">${link(solutions?'paper/print':'paper/key',solutions?'整卷练习':'参考解析','subtle')}${more('print',icon('file-text',16)+'打印 / 存为 PDF','btn primary')}</div></div>
    <div class="print-article">${sheetsHTML(solutions)}</div></div>`
  }else if(active())question(active())
  else overview()
 }
 return {show,banner,related}
})()

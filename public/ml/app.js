'use strict'
const {lessons,sets,pdf,sections}=COURSE, qs=sets.flatMap(h=>h.questions)
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const main=$('#main'), dialog=$('#modal'), root=document.documentElement
const pad=n=>String(n).padStart(2,'0')
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function fmt(s){
 return s.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g).map((p,i)=>{
   if(!(i%2))return esc(p).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replaceAll('\n','<br>')
   const d=p.startsWith('$$'),n=d?2:1
   return katex.renderToString(p.slice(n,-n),{displayMode:d,throwOnError:false,strict:'ignore',trust:false})
 }).join('')
}
const icon=(name,size=18,cls='')=>`<svg aria-hidden="true" class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]||''}</svg>`
const ext=(url,label,cls='')=>`<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}${icon('arrow-up-right',16)}</a>`
const link=(hash,label,cls='')=>`<a href="#${hash}" class="${cls}">${label}</a>`
const pdfLink=(id,page=1)=> (location.protocol==='file:'?'../课程PDF/'+pdf[id-1].file:pdf[id-1].url)+'#page='+page
const courseUrl='https://course.pku.edu.cn/webapps/blackboard/content/listContent.jsp?course_id=_104055_1&content_id=_1661531_1&mode=reset'
const button=(action,html,cls='',label='')=>`<button type="button" class="${cls}" data-action="${action}" ${label?`aria-label="${label}" title="${label}"`:''}>${html}</button>`
const fresh=()=>({done:[],answers:{},saved:[],last:0,layout:'list'})
let state=fresh(), timer, stage='all', formulaLesson=0, formulaText='', route=[], questionLocked=false
try{Object.assign(state,JSON.parse(localStorage.getItem('itml26.v1')||'{}'))}catch{}
window.addEventListener('storage',e=>{
 if(e.key!=='itml26.v1')return
 try{state=Object.assign(fresh(),JSON.parse(e.newValue||'{}'))}catch{return}
 if(route[0]==='home')home()
 if($('#done'))$('#done').checked=state.done.includes(+route[1])
})
function persist(){try{localStorage.setItem('itml26.v1',JSON.stringify(state))}catch{toast('当前浏览器未开启本地存储，进度仅在本次访问有效')}}
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2300)}
function go(hash){dialog.close();if(location.hash==='#'+hash)render();else location.hash=hash}
const isCorrect=q=>q.answer===state.answers[q.id]
const solved=q=>Number.isInteger(state.answers[q.id])
const wrong=()=>qs.filter(q=>solved(q)&&!isCorrect(q))
const bookmark=k=>button('save:'+k,icon('bookmark',19),'icon-btn mark '+(state.saved.includes(k)?'selected':''),state.saved.includes(k)?'取消收藏':'收藏')
const lessonQs=id=>qs.filter(q=>q.lecture===id)
const navs=[['home','学习路线'],['practice','作业练习'],['terms','术语索引'],['formulas','公式速查'],['resources','课程资料']]
const wrapPage=(title,desc='',extra='')=>`<div class="page-top"><div><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div>${extra}</div>`
function topbar(){
 let active=({lesson:'home',outline:'home',quiz:'practice',mistakes:'practice',result:'practice'})[route[0]]||route[0]
 $('#bar').innerHTML=link('home','<img alt="" src="logo.svg">ML Notes','logo')+
 `<nav>${navs.map(([a,b])=>link(a,b,a===active?'active':'')).join('')}</nav>
 <div class="tools"><a class="icon-btn pocket" href="#saved" aria-label="我的收藏">${icon("bookmark",19)}</a>${button('search',icon('search',17)+'<span>搜索知识点</span><kbd>/</kbd>','search','搜索知识点、公式与习题')}
 ${button('theme',icon(root.dataset.theme==='dark'?'sun':'moon',20),'icon-btn','切换明暗模式')}
 </div>`
}
function resume(){return state.last&&!state.done.includes(state.last)?state.last:(lessons.find(l=>!state.done.includes(l.id))?.id||1)}
function home(){
 const done=state.done.length,progress=Math.round(done*100/lessons.length)
 main.innerHTML=`<section class="hero"><canvas id="surface" aria-hidden="true"></canvas><div class="hero-info">
 <div class="eyebrow">${icon('graduation-cap',21)}北京大学 <i></i> 2026 秋季学期</div>
 <h1>机器学习概论</h1>
 <div class="counts"><span>${icon('book-open')}14 讲课程</span><span>${icon('notebook-pen')}10 次作业</span><span>${icon('pen-line')}39 道练习</span></div>
 <div class="actions">${link('lesson/'+resume(),(done===14?'重新复习':state.last?'继续学习':'开始学习')+icon('arrow-right',18),'btn primary')}${link('outline',icon('file-text',17)+'复习纲要','btn ghost')}</div></div></section>
 <div class="dashboard">
 <section class="catalog"><div class="section-head"><h2>章节目录</h2>
 <div class="row"><div class="select">${icon('sliders-horizontal',15)}<select aria-label="按知识模块筛选" id="stage"><option value="all">全部章节</option>${sections.map((s,i)=>`<option value="${i}" ${stage==i?'selected':''}>${s}</option>`).join('')}<option value="todo" ${stage==='todo'?'selected':''}>未完成</option></select>${icon('chevron-down',15)}</div>
 <div class="layout">${button('layout:list',icon('list',18),state.layout==='list'?'chosen':'','列表视图')}${button('layout:grid',icon('layout-grid',16),state.layout==='grid'?'chosen':'','网格视图')}</div></div></div>
 <div id="cards"></div></section>
 <aside><section class="panel progress"><div class="section-head"><h3>学习进度</h3>${button('reset',icon('rotate-ccw',16),'icon-btn','重置学习记录')}</div>
 <div class="progressbody"><div class="donut" style="--deg:${progress*3.6}deg"><strong>${progress}<small>%</small></strong></div>
 <div class="progressstats"><p><span>已学章节</span><b>${done} <em>/ 14</em></b></p><p><span>已做练习</span><b>${qs.filter(solved).length} <em>/ 39</em></b></p></div></div>
 <div class="quick">${link('mistakes',icon('book-marked',18,'warm')+'错题本 <b>'+wrong().length+'</b>')}${link('saved',icon('bookmark',18,'cool')+'我的收藏 <b>'+state.saved.length+'</b>')}</div>
 </section>
 <section class="panel practice-side"><div class="section-head"><h3>作业练习</h3>${link('practice','全部 '+icon('chevron-right',15),'subtle')}</div>
 ${sets.slice(0,4).map(h=>link('quiz/'+h.id,`<span class="index">${pad(h.id)}</span><div>${h.title}<small>${h.questions.filter(solved).length} / ${h.questions.length} 题</small></div>${icon('chevron-right',16)}`,'compact')).join('')}
 </section>
 <section class="panel tip"><h3>${icon('lightbulb')}零基础怎么学</h3><p>先学习第 1 讲中任务、经验和性能指标的定义，再区分样本、特征和标签。读完定义和公式后，独立计算例题，并用分步解析核对。</p>${link('terms','查阅术语定义 '+icon('arrow-right',16),'subtle')}</section></aside></div>`
 surface($('#surface'));drawCards()
 $('#stage').onchange=e=>{stage=e.target.value;drawCards()}
}
function drawCards(){
 const ls=lessons.filter(l=>stage==='all'||(stage==='todo'?!state.done.includes(l.id):l.stage===+stage))
 $('#cards').className=state.layout
 $('#cards').innerHTML=ls.map(l=>`<article class="lesson-card" data-to="lesson/${l.id}">
 ${mini(l.id)}<div class="card-body"><div class="card-name"><span class="n">第 ${pad(l.id)} 讲</span>${link('lesson/'+l.id,l.title)}</div>
 <div class="tags">${l.tags.slice(0,3).map(t=>`<span>${t}</span>`).join('')}</div></div>
 <div class="card-tools">${state.done.includes(l.id)?icon('circle-check',19,'ok'):''}${bookmark('l'+l.id)}${icon('chevron-right',18,'chev')}</div></article>`).join('')||empty('已完成所有章节','可在作业练习中回顾知识点。','practice','去练习')
 $$('.layout button').forEach(b=>b.classList.toggle('chosen',b.dataset.action==='layout:'+state.layout))
}
function empty(title,info,path,label){return `<div class="panel empty">${icon('book-open',32)}<h3>${title}</h3><p>${info}</p>${link(path,label,'btn primary')}</div>`}
function back(to='home',title='学习路线'){return link(to,icon('arrow-left',16)+title,'back')}
function lesson(id,focus){
 const l=lessons[id-1];if(!l)return go('home')
 const arr=lessonQs(id),done=state.done.includes(id)
 const recommended=id===4?[qs.find(q=>q.id==='5-1')]:arr
 const hasExperiment=[1,2,4,7,8,11,14].includes(id)
 const listed=[...l.sections.map(s=>s.title),'计算例题',...(hasExperiment?['互动实验']:[]),'易错点与自测']
 state.last=id;persist()
 main.innerHTML=`<div class="breadcrumb">${back()}<span>/</span>${sections[l.stage]}<span>/</span>第 ${pad(id)} 讲</div>
 <div class="reader"><aside class="panel toc">${button("contents",icon("list",17)+"本讲目录","subtle contents")}<h3>本讲目录</h3>${listed.map((t,i)=>button('jump:'+i,`<span>${pad(i+1)}</span>${t}`,'toc-link')).join('')}<hr>
 <label class="donecheck"><input type="checkbox" id="done" ${done?'checked':''}>标记本讲已学完</label></aside>
 <article class="panel reading"><div class="section-head"><span class="n">第 ${pad(id)} 讲</span><div class="row">${link('terms/'+id,'本讲术语','subtle')}${ext(pdfLink(id),'课件 PDF','subtle')}${bookmark('l'+id)}</div></div>
 <h1>${l.title}</h1><p class="lead">${fmt(l.lead)}</p>
 ${l.sections.map((s,i)=>`<section class="chapter" id="sec${i}"><h2><small>${pad(i+1)}</small>${esc(s.title)}</h2>
 <div class="english" lang="en">${esc(s.en)}</div>
 <p class="definition"><b>定义</b>${fmt(s.definition)}</p>
 ${s.body.map(b=>`<p>${fmt(b)}</p>`).join('')}
 <div class="equation">${fmt(s.formula)}<div>${fmt(s.note)}</div></div>
 <div class="section-links">${ext(pdfLink(s.sourceId||id,s.page),(s.sourceId===15?'复习纲要第 ':'课件第 ')+s.page+' 页','source')}
 ${arr.filter(q=>q.section===i+1).map(q=>link(questionLink(q),'作业 '+pad(q.hw)+' · 第 '+(q.idx+1)+' 题'+icon('arrow-right',14),'subtle')).join('')}</div></section>`).join('')}
 <section class="chapter" id="sec${l.sections.length}"><h2>${icon('calculator',22)}计算例题</h2><h4>${fmt(l.example.title)}</h4>${stepsList(l.example.steps)}</section>
 ${hasExperiment?`<div class="experiment-anchor" id="sec${l.sections.length+1}"><div id="experiment"></div></div>`:''}
 <section class="chapter" id="sec${listed.length-1}"><h2>易错点与自测</h2><ul>${l.pitfalls.map(p=>`<li>${fmt(p)}</li>`).join('')}</ul>
 <div class="self-check"><b>${l.check.type}题</b><p>${fmt(l.check.q)}</p>
 <details><summary>查看参考答案</summary><p>${fmt(l.check.a)}</p></details></div>
 <h3>${id===4?'关联练习 · Softmax 与反向传播':'对应作业'}</h3>
 <div class="related">${recommended.map(q=>link('quiz/'+q.hw+'/'+q.idx,`<span>作业 ${pad(q.hw)} · ${pad(q.idx+1)}</span>${q.tag}${icon('chevron-right',15)}`)).join('')}</div></section>
 <div class="actions bottom">${id>1?link('lesson/'+(id-1),icon('chevron-left',16)+'上一讲','btn ghost'):''}${button('finish:'+id,(done?'已学完':'标记学完')+ (id===14?'，回到首页':'，进入下一讲')+icon('arrow-right'),'btn primary')}</div>
 </article></div>`
 if(hasExperiment&&window.mountExperiment)window.mountExperiment($('#experiment'),id)
 $('#done').onchange=e=>{complete(id,e.target.checked);toast(e.target.checked?'已记录本讲进度':'已改为学习中');$('.bottom button').innerHTML=(e.target.checked?'已学完':'标记学完')+(id===14?'，回到首页':'，进入下一讲')+icon('arrow-right')}
 if(focus!==undefined)document.fonts.ready.then(()=>requestAnimationFrame(()=>jump(focus)))
}
function jump(num){dialog.close();if(/^\d+$/.test(num))$('#sec'+num)?.scrollIntoView({block:'start'})}
function complete(id,yes){state.done=state.done.filter(d=>d!==id);if(yes)state.done.push(id);persist()}
function stepsList(steps){return '<ol class="steps">'+steps.map(t=>`<li>${fmt(t)}</li>`).join('')+'</ol>'}
function practice(){
 const num=qs.filter(solved).length
 main.innerHTML=wrapPage('作业练习',`10 次作业 · 28 道判断题 · 11 道计算题${num?'　已答对 '+qs.filter(isCorrect).length+' / '+num+' 题':''}`,link('mistakes',icon('book-marked')+'错题本 ('+wrong().length+')','btn ghost'))+
 `<p class="notice">${icon('lightbulb',18)}根据每次作业改编。计算题建议先在纸上推导，再选择结果并核对步骤。进度以最近一次作答为准。</p>
 <div class="hw-list">${sets.map(h=>{
 const done=h.questions.filter(solved).length, n=h.questions.length
 const types=['判断','计算'].map(t=>[t,h.questions.filter(q=>q.type===t).length]).filter(a=>a[1]).map(([t,c])=>c+' 道'+t).join(' · ')
 return `<article class="panel hw" data-to="quiz/${h.id}"><div class="section-head"><span class="n">作业 ${pad(h.id)}</span><small>${types}</small></div><h3>${link('quiz/'+h.id,h.title)}</h3><div class="track"><i style="width:${100*done/n}%"></i></div><div class="section-head"><span>已完成 ${done} / ${n}</span><b>${done===n?'重做练习':done?'继续练习':'开始练习'} ${icon('arrow-right',16)}</b></div></article>`
 }).join('')}</div>`
}
function questionLink(q){return 'quiz/'+q.hw+'/'+q.idx}
function qrow(q){return link(questionLink(q),`<span class="n">作业 ${pad(q.hw)} · ${pad(q.idx+1)}</span><strong>${q.tag}</strong><small>${q.type}题</small>${icon('chevron-right',16)}`,'panel resource')}
function collection(type){
 const w=type==='mistakes',ls=w?[]:lessons.filter(l=>state.saved.includes('l'+l.id)),items=w?wrong():qs.filter(q=>state.saved.includes('q'+q.id))
 main.innerHTML=wrapPage(w?'错题本':'我的收藏',w?'答错的题目自动保留在这里。重新答对后，题目会自动移出。':'收藏的章节和练习保存在当前浏览器中。',back(w?'practice':'home',w?'作业练习':'学习路线'))+
 (ls.length+items.length===0?empty(w?'暂时没有错题':'还没有收藏',w?'做完一组题，检验自己是否真的理解。':'点击章节或题目旁边的书签，即可收藏。',w?'practice':'home',w?'去练习':'查看章节'):`<div class="stack">${ls.map(l=>link('lesson/'+l.id,`<span class="n">第 ${pad(l.id)} 讲</span><strong>${l.title}</strong>${icon('chevron-right',16)}`,'panel resource')).join('')}${items.map(qrow).join('')}</div>`)
}
function quiz(hw,idx,again=false){
 const h=sets[hw-1];if(!h)return go('practice')
 const n=h.questions.length, i=idx===undefined?Math.max(0,h.questions.findIndex(q=>!solved(q))):Number(idx)
 const q=h.questions[i];if(!q)return go('practice')
 const prev=h.questions[i-1], next=h.questions[i+1]
 questionLocked=false
 if(idx===undefined){
   const key=questionLink(q)
   history.replaceState(null,'',location.pathname+location.search+'#'+key)
   route=key.split('/')
 }
 main.innerHTML=`<div class="work">${back('practice','作业练习')}
 <div class="page-top"><h1>${pad(hw)}　${h.title}</h1>${link('mistakes','错题本 ('+wrong().length+')','subtle')}</div>
 <div class="numberbar">${h.questions.map((t,k)=>link(questionLink(t),k+1,(k===i?'current ': '')+(solved(t)?isCorrect(t)?'correct':'incorrect':''))).join('')}<small>${i+1} / ${n}</small></div>
 <article class="panel question"><div class="section-head"><span class="n">${q.type}题　·　${q.tag}</span>${bookmark('q'+q.id)}</div>
 <div class="stem">${fmt(q.q)}</div>
 <div class="options">${q.options.map((o,j)=>button('answer:'+j,`<span>${String.fromCharCode(65+j)}</span><div>${fmt(o)}</div>`,'option')).join('')}</div>
 <div id="feedback" aria-live="polite">${!again&&solved(q)?`<div class="previous"><small>上次选择 ${String.fromCharCode(65+state.answers[q.id])} · ${isCorrect(q)?'已答对':'待改正'}</small>${button('review','回看解析','subtle')}</div>`:''}</div>
 <div class="actions bottom">${prev?link(questionLink(prev),icon('arrow-left',16)+'上一题','btn ghost'):back('practice','返回列表')}
 ${next?link(questionLink(next),'下一题'+icon('arrow-right',16),'btn primary'):link('result/'+hw,'查看结果'+icon('arrow-right',16),'btn primary')}</div></article></div>`
 main.dataset.quiz=q.id
}
function answer(j){
 const q=qs.find(t=>t.id===main.dataset.quiz)
 if(!q||questionLocked)return
 questionLocked=true;state.answers[q.id]=j;persist()
 const ok=isCorrect(q)
 $$('.option').forEach((b,k)=>{b.disabled=true;if(k===q.answer||k===j){b.classList.add(k===q.answer?'correct':'incorrect');b.insertAdjacentHTML('beforeend',icon(k===q.answer?'circle-check':'circle-x'))}})
 $('.numberbar .current').className='current '+(ok?'correct':'incorrect')
 $('.work .page-top a').textContent='错题本 ('+wrong().length+')'
 $('#feedback').innerHTML=`<div class="feedback ${ok?'good':'bad'}"><h3>${ok?'回答正确':'正确答案为 '+String.fromCharCode(65+q.answer)}</h3><p>${fmt(q.explain)}</p></div>
 <details class="solution" ${q.type==='计算'?'open':''}><summary>分步解析</summary>${stepsList(q.steps)}</details>
 <div class="actions">${link('lesson/'+q.lecture+'/'+(q.section-1),icon('book-open',16)+'复习第 '+q.lecture+' 讲 · '+lessons[q.lecture-1].sections[q.section-1].title,'subtle')}${button('retry',icon('rotate-ccw',15)+'重做本题','subtle')}</div>`
 if($('#feedback').getBoundingClientRect().top>window.innerHeight-140)$('#feedback').scrollIntoView({block:'start',behavior:'smooth'})
}
function result(hw){
 const h=sets[hw-1];if(!h)return go('practice')
 const miss=h.questions.filter(q=>!isCorrect(q)),done=h.questions.filter(solved)
 main.innerHTML=`<div class="work">${back('practice','作业练习')}<section class="panel summary"><span class="n">作业 ${pad(hw)} · ${h.title}</span><h1>答对 ${done.filter(isCorrect).length} / ${h.questions.length} 题</h1><p>${miss.length?'点击下方的题目，继续完成或重做。':'本次作业全部答对。试着不看答案，复述解题思路。'}</p><div class="stack">${miss.map(q=>qrow(q).replace(q.type+'题',solved(q)?'待改正':'未作答')).join('')}</div><div class="actions bottom">${link('quiz/'+hw+'/0','从头重做','btn ghost')}${link(hw<10?'quiz/'+(hw+1):'practice',(hw<10?'下一份作业':'全部作业')+icon('arrow-right',16),'btn primary')}</div></section></div>`
}

const basics=[
 ['样本下标与预测值','$x_i, y_i, \\hat y_i$','第 i 个样本的输入、真实值、预测值。变量上方的尖角表示估计值或预测值。'],
 ['向量内积','$w^\\top x=\\sum_{j=1}^D w_jx_j$','上标 T 表示转置。两个同维实向量的内积是对应分量乘积之和，结果为标量。'],
 ['求和与连乘','$\\sum_{i=1}^4 i=10,\\quad\\prod_{i=1}^4 i=24$','前者是 1+2+3+4，后者是 1×2×3×4。'],
 ['指数与对数','$\\log(ab)=\\log a+\\log b$','同底对数把正数的乘积改写为和。ln 表示自然对数，它与指数函数 exp 互为反函数。'],
 ['条件概率','$P(A\\mid B)=P(A,B)/P(B)$','给定 B 发生时 A 发生的概率。分子为 A 和 B 的联合概率，分母为 B 的概率，必须大于 0。'],
 ['期望与方差','$\\mathbb E[X],\\quad\\mathrm{Var}(X)$','期望是按分布加权的平均值。方差是随机变量与其期望之差的平方的期望。'],
 ['高斯分布','$X\\sim\\mathcal N(\\mu,\\sigma^2)$','波浪号读作“服从”。一维高斯分布以 μ 为中心，标准差 σ 决定钟形曲线的宽度。'],
 ['最小化问题与最优解','$\\arg\\min_w (w-3)^2=3$','arg min 返回让目标最小的参数。这里最小值为 0，取到最小值的参数为 3。'],
 ['偏导数与梯度','$\\nabla L=(\\partial L/\\partial w_i)_i$','梯度由实值函数的一阶偏导数组成。对某个变量求偏导时，其他自变量保持不变。'],
 ['链式法则','$\\frac{dy}{dx}=\\frac{dy}{du}\\frac{du}{dx}$','若 u=g(x)、y=f(u) 且两个函数均可微，则复合函数关于 x 的导数等于两段导数的乘积。'],
 ['积分','$\\int_a^b p(x)\\,dx$','定积分可用区间划分后函数值与小区间长度乘积之和的极限定义。若 p 是概率密度，上式是落在区间 [a,b] 内的概率。'],
 ['矩阵乘法与维数','$(m\\times n)(n\\times k)\\to m\\times k$','左矩阵的列数须等于右矩阵的行数。乘积的行数为 m，列数为 k。逐元素乘法常写作 ⊙。']
]
const formulas=lessons.flatMap(l=>l.sections.map((s,i)=>({...s,id:l.id,index:i,lesson:l.title})))
const matches=(s,term)=>/^[a-z]{2,4}$/i.test(term)
 ?new RegExp('(?:^|[^a-z])'+term+'(?:$|[^a-z])','i').test(s)
 :s.toLowerCase().replace(/[\s-]/g,'').includes(term.toLowerCase().replace(/[\s-]/g,''))
const dict=()=>`<details class="panel dict"><summary>${icon('sigma',18)}零基础符号表</summary><div>${basics.map(([title,f,n])=>`<section><b>${title}</b><div>${fmt(f)}</div><p>${n}</p></section>`).join('')}</div></details>`
function formulaPage(){
 const terms=route[0]==='terms'
 formulaLesson=lessons[+route[1]-1]?.id||0
 formulaText=''
 const desc=terms?'按中文名、英文名或缩写检索定义。选择讲次可以集中复习该讲的术语。':'按知识点查阅公式、符号含义和适用条件。'
 main.innerHTML=wrapPage(terms?'术语索引':'公式速查',desc)+dict()+`<div class="filters"><label>${icon('search')}<input type="search" id="formula-search" placeholder="${terms?'搜索术语，如 最大似然、MLE、LSTM':'搜索公式、方法或关键词'}" aria-label="${terms?'查找术语':'查找公式'}"></label><select aria-label="选择讲次" id="formula-lesson"><option value="0">全部章节</option>${lessons.map(l=>`<option value="${l.id}" ${formulaLesson===l.id?'selected':''}>${pad(l.id)}　${l.title}</option>`).join('')}</select></div><section id="formula-results"></section>`
 $('#formula-lesson').onchange=e=>{
  formulaLesson=+e.target.value
  route=[route[0],...(formulaLesson?[String(formulaLesson)]:[])]
  history.replaceState(null,'','#'+route.join('/'))
  drawFormulas()
 }
 $('#formula-search').oninput=e=>{formulaText=e.target.value.trim();drawFormulas()}
 drawFormulas()
}
function drawFormulas(){
 const terms=route[0]==='terms', name=f=>f.title+' '+f.en
 const primary=f=>matches(name(f)+' '+f.definition,formulaText)
 const supplement=f=>[...f.body,f.note].find(t=>matches(t,formulaText))
 const result=formulas.filter(f=>(!formulaLesson||f.id===formulaLesson)&&(primary(f)||supplement(f)||(!terms&&matches(f.lesson+' '+f.formula,formulaText))))
 if(formulaText)result.sort((a,b)=>Number(matches(name(b),formulaText))-Number(matches(name(a),formulaText)))
 $('#formula-results').innerHTML=result.length?`<p class="caption" role="status">共 ${result.length} 条</p>
 <div class="formula-grid">${result.map(s=>`<article class="panel formula">
 <small>第 ${pad(s.id)} 讲 · ${s.lesson}</small><h3>${esc(s.title)}</h3>
 <div class="english" lang="en">${esc(s.en)}</div>
 ${terms?`<p class="term-text">${fmt(s.definition)}</p>${primary(s)?'':`<p class="term-match">${fmt(supplement(s))}</p>`}`:`<div class="fmath">${fmt(s.formula)}</div><p>${fmt(s.note)}</p>`}
 ${link('lesson/'+s.id+'/'+s.index,'查看讲解'+icon('arrow-right',15),'subtle')}</article>`).join('')}</div>`:`<div class="panel empty">没有找到匹配的${terms?'术语':'公式'}。${button('clear-f','清除筛选','subtle')}</div>`
}
const outlineData=[
 [3,'概率、统计推断与优化','用条件概率解释贝叶斯公式。能区分联合、边缘与条件分布，算出期望和方差，说明熵、交叉熵与 KL 散度的关系。比较最大似然、最大后验和贝叶斯预测，练习拉格朗日乘子法与梯度更新。',[1,2,4]],
 [4,'生成式模型、判别式模型与回归','手算朴素贝叶斯的两类分数并归一化。比较高斯判别与 Logistic 回归的建模方式，再从噪声和权重先验解释最小二乘与正则化。',[3,4,5]],
 [5,'前馈、卷积与序列网络','用链式法则传递梯度，说明激活函数、早停、Dropout 与批标准化的作用。手算卷积、池化、全连接层的尺寸，比较 RNN、LSTM、GRU 和多头自注意力。',[6,7,8]],
 [6,'泛化与误差','从训练和泛化误差出发，分清贝叶斯误差、近似误差与估计误差。解释经验风险、结构风险以及偏差和方差的关系。',[1,10]],
 [7,'决策树与支持向量机','用信息增益或基尼指数选择划分，比较 ID3 和 CART 的划分准则。能描述支持向量、间隔、原问题与对偶问题，并解释核函数的作用。',[9]],
 [8,'隐变量模型与聚类','说明 E 步求什么期望、M 步更新哪些参数。比较层次聚类、K-means、密度聚类与谱聚类，练习加权图矩阵。',[11,12]],
 [9,'表示学习与强化学习','区分监督、无监督与自监督信号。在马尔可夫决策过程中定义状态、动作、奖励、策略评估和规划，比较价值方法和策略方法的目标。',[13,14]]
]
function outline(){
 main.innerHTML=back()+wrapPage('复习纲要','按教师复习纲要第 2–9 页整理。',ext(pdfLink(15),'查看纲要 PDF','btn ghost'))+
 `<section class="notice">${icon('lightbulb',20)}<div>考试包含判断、填空、简答和计算题。重点是基本概念、方法和作业，课件里的算法详细推导可放在第二轮阅读。表示学习和强化学习侧重整体理解。</div></section>`+
 dict()+`<div class="stack outline">${outlineData.map(([page,title,body,ids],i)=>`<article class="panel"><div class="section-head"><h3><span>${pad(i+1)}</span>${title}</h3>${ext(pdfLink(15,page),'纲要 p.'+page,'source')}</div><p>${body}</p><div class="actions">${ids.map(n=>link('lesson/'+n,'第 '+n+' 讲 · '+lessons[n-1].title+icon('chevron-right',14),'subtle')).join('')}</div></article>`).join('')}</div>`
}
function resources(){
 main.innerHTML=wrapPage('课程资料','14 讲课件与 1 份复习纲要，共 '+pdf.reduce((n,p)=>n+p.pages,0).toLocaleString('en-US')+' 页。',ext(courseUrl,'北大教学网','btn ghost'))+
 `<p class="notice">${icon('file-text')}${location.protocol==='file:'?'PDF 链接指向本地「课程PDF」目录。':'PDF 链接指向北京大学教学网，需登录有课程权限的账号。'} 第 8、10 讲的封面编号与目录不同，此处按教学网目录排序。</p><div class="stack">
 ${[pdf[14],...pdf.slice(0,14)].map(p=>`<article class="resource panel">${icon('file-text',21,'cool')}<div><strong>${p.id===15?'复习纲要':p.file.slice(0,-4)}</strong><small>${p.pages} 页</small></div>
 ${link(p.id===15?'outline':'lesson/'+p.id,'笔记','subtle')}${ext(pdfLink(p.id),'PDF','subtle')}</article>`).join('')}</div>`
}
function search(){
 dialog.innerHTML=`<div class="modal-top">${icon('search',21)}<input type="search" id="dialog-title" placeholder="搜索中英文术语、公式和作业" aria-label="搜索中英文术语、公式和作业" autocomplete="off">${button('close',icon('x'),'icon-btn','关闭')}</div><div id="results"></div>`
 dialog.showModal();const input=$('#dialog-title');input.focus()
 input.oninput=()=>{
 const t=input.value.trim()
 const found=[...lessons.map(l=>['第 '+pad(l.id)+' 讲',l.title,'lesson/'+l.id,l.tags.join('')+l.lead]),
 ...qs.map(q=>['作业 '+pad(q.hw)+' · '+pad(q.idx+1),q.tag,questionLink(q),q.q+q.explain]),
 ...formulas.map(s=>['第 '+pad(s.id)+' 讲',s.title,'lesson/'+s.id+'/'+s.index,s.en+' '+s.definition+s.formula+s.note+s.body.join(' ')])]
 const filtered=t?found.filter(x=>matches(x[1],t)).concat(found.filter(x=>!matches(x[1],t)&&matches(x[3],t))):found.slice(0,14)
 $('#results').innerHTML=`<small>${t?filtered.length+' 条匹配结果':'按章节浏览'}</small>`+filtered.map(([no,title,to])=>link(to,`<span>${no}</span>${title}${icon('chevron-right',15)}`)).join('')
 };input.oninput()
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#results a')?.click()}
}
function reset(){
 dialog.innerHTML=`<div class="confirm"><h2 id="dialog-title">重置学习记录？</h2><p>这将清空当前浏览器的已学章节、练习结果和错题，保留所有收藏。</p><div class="actions">${button('close','取消','btn ghost')}${button('confirm','确认重置','btn primary')}</div></div>`;dialog.showModal()
}
function render(){
 dialog.close()
 route=(location.hash.slice(1)||'home').split('/')
 const [page,a,b]=route
 const views={home,lesson:()=>lesson(+a,b),practice,quiz:()=>quiz(+a,b),result:()=>result(+a),terms:formulaPage,formulas:formulaPage,resources,outline,saved:()=>collection('saved'),mistakes:()=>collection('mistakes')}
 topbar()
 document.title=(({lesson:lessons[+a-1]?.title,quiz:'作业练习',result:'练习结果',mistakes:'错题本',saved:'我的收藏',outline:'复习纲要',terms:'术语索引',formulas:'公式速查',resources:'课程资料',practice:'作业练习'})[page]||'机器学习概论')+' · ML Notes'
 if(Object.hasOwn(views,page))views[page]();else go('home')
 window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(a){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();go(a.getAttribute('href').slice(1));return}
 const btn=e.target.closest('button[data-action]')
 if(!btn){
 if(e.target===dialog&&e.clientX>=0){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()}
 const box=e.target.closest('[data-to]');if(box)go(box.dataset.to)
 return
 }
 const [action,param]=btn.dataset.action.split(':')
 switch(action){
 case 'theme':root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('ml-notes-theme',root.dataset.theme)}catch{}topbar();if($('#surface'))surface($('#surface'));break
 case 'layout':state.layout=param;persist();drawCards();break
 case 'save':{
 const exists=state.saved.includes(param)
 state.saved=exists?state.saved.filter(x=>x!==param):[...state.saved,param];persist()
 btn.outerHTML=bookmark(param)
 if($('.quick a:last-child b'))$('.quick a:last-child b').textContent=state.saved.length
 toast(exists?'已取消收藏':'已加入我的收藏');break}
 case 'reset':reset();break
 case 'confirm':state={...fresh(),saved:state.saved,layout:state.layout};persist();stage='all';go('home');toast('已重置学习记录');break
 case 'search':search();break
 case 'close':dialog.close();break
 case 'jump':jump(param);break
 case 'contents':dialog.innerHTML='<div class="modal-top"><h3 id="dialog-title">本讲目录</h3>'+button('close',icon('x'),'icon-btn','关闭')+'</div><div class="navlist">'+$$('.toc-link').map(b=>b.outerHTML).join('')+'</div>';dialog.showModal();break
 case 'finish':complete(+param,true);go(+param===14?'home':'lesson/'+(+param+1));break
 case 'answer':answer(+param);break
 case 'review':if(state.answers[main.dataset.quiz]!==undefined)answer(state.answers[main.dataset.quiz]);break
 case 'retry':quiz(+route[1],qs.find(q=>q.id===main.dataset.quiz).idx,true);window.scrollTo(0,0);break
 case 'clear-f':go(route[0]);break
 }
})
window.addEventListener('keydown',e=>{
 if(!dialog.open&&!/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&(e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'))){e.preventDefault();search()}
})
window.addEventListener('hashchange',render)
if('scrollRestoration' in history)history.scrollRestoration='manual'
render()

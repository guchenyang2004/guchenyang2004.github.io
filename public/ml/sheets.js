'use strict'
// Both print routes and the offline PDF renderer share this single paper layout.
function sheetsHTML(withAnswers) {
  const paper=COURSE.paper
  const pages=withAnswers?[[1],[2,3],[4,5],[6,7],[8]]:[[1],[2,3],[4],[5,6],[7,8]]
  const names=['一','二','三','四','五','六','七','八']
  const total=paper.reduce((sum,q)=>sum+q.points,0)
  const title=withAnswers?'参考解析':'同考点练习'
  const paragraphs=items=>items.map(t=>`<p>${fmt(t)}</p>`).join('')
  const grid=t=>`<div class="qs-tablebox"><table class="qs-data">
    <thead><tr>${t.head.map(x=>`<th scope="col">${fmt(String(x))}</th>`).join('')}</tr></thead>
    <tbody>${t.rows.map(row=>`<tr>${row.map(x=>`<td>${fmt(String(x))}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`
  function judgments(q) {
    return `<ol class="qs-judgments">${q.parts.map((p,i)=>`<li>
      <span class="qs-index">${pad(i+1)}</span>
      ${withAnswers?`<b class="qs-verdict">${p.answer?'正确':'错误'}</b>`:'<span class="qs-judgebox" aria-label="判断题答题栏">（　　）</span>'}
      <span>${fmt(withAnswers?p.explain:p.q)}</span>
    </li>`).join('')}</ol>`
  }
  function itemList(q){
    return `<ol class="qs-entries">${q.parts.map((p,i)=>{
      let label=p.label
      if(q.id===8&&i<4) label=`$P(X=${Math.floor(i/2)},Y=${i%2})$`
      return `<li><span class="qs-index">${pad(i+1)}</span><span>${fmt(label)}</span><span class="qs-line"></span><span class="qs-pts">${p.points} 分</span></li>`
    }).join('')}</ol>`
  }
  function shortResult(a,q){
    if(Array.isArray(a))return a.join(q.id===4?'，':' × ')
    if(Number.isInteger(a))return String(a)
    for(let d=2;d<=10000;d++){
      const n=Math.round(a*d)
      if(Math.abs(a-n/d)<1e-12)return n+'/'+d
    }
    return String(a)
  }
  function solution(q){
    const answers=q.id===8?'':`<div class="qs-answers">${q.parts.map((p,i)=>`<span><small>${pad(i+1)}</small>${shortResult(p.answer,q)}</span>`).join('')}</div>`
    return `${answers}<ol class="qs-steps">${q.steps.map((s,i)=>`<li><span class="qs-index">${i+1}</span><span>${fmt(s)}</span></li>`).join('')}</ol>
      <div class="qs-tip"><b>核对</b>${fmt(q.tip)}</div>
      ${q.extra?.length?`<div class="qs-extra"><h3>若只保留观测结果 ${fmt('$Y$')}</h3>${paragraphs(q.extra)}</div>`:''}`
  }
  function block(id){
    const q=paper.find(x=>x.id===id)
    const points=id===1?`${q.parts.length} 题 × 2 分　共 ${q.points} 分`:`${q.points} 分`
    return `<section class="qs-section qs-q${id}">
      <div class="qs-heading"><b>${names[id-1]}</b><h2>${fmt(q.title)}</h2><span>${points}</span></div>
      ${id===1?judgments(q):withAnswers?solution(q):`<div class="qs-stem">${paragraphs(q.stem)}</div>${q.table?grid(q.table):''}${itemList(q)}`}
    </section>`
  }
  const intro=`<div class="qs-intro"><div><h1>2025 秋期末回忆版<span>${title}</span></h1><b>${paper.length} 大题　${total} 分</b></div>
    <p>题型与各大题分值依据考后回忆。第一至七题为同考点自拟练习，第八题据回忆整理并补充观测条件。各小问分值仅供自测。</p>
    ${withAnswers?'':'<div class="qs-name"><span>姓名</span><i></i><span>日期</span><i></i><span>得分</span><i></i></div>'}</div>`
  return `<div class="qs-paper ${withAnswers?'qs-key':'qs-exam'}">${pages.map((ids,i)=>`<article class="qs-page qs-page${i+1}">
    <div class="qs-band"><b>机器学习概论</b><span>2025 秋　/　期末回忆版　/　${title}</span></div>
    ${i===0?intro:''}
    ${ids.map(block).join('')}
    ${!withAnswers&&i>1?`<div class="qs-work"><span>${i===4?'推导过程':'计算过程'}</span><div>${'<i></i>'.repeat([0,0,4,6,8][i])}</div></div>`:''}
    <div class="qs-foot"><span>ML Notes　·　${withAnswers?'自主核对':'期末复习'}</span><b>${pad(i+1)}　/　${pad(pages.length)}</b></div>
  </article>`).join('')}</div>`
}

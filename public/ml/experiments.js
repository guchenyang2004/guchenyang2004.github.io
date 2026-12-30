(function(){
  "use strict";
  const blue="var(--accent)", teal="var(--xp-teal)", ink="var(--ink)", muted="var(--muted)", grid="var(--line)", paper="var(--paper)";
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
  const fmt=(n,k=2)=>n.toLocaleString("zh-CN",{maximumFractionDigits:k});
  const pct=n=>(n*100).toFixed(1)+"%";
  const line=(x,y,u,v,color=grid,w=1,dash="",opacity=1)=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${w}" stroke-dasharray="${dash||'none'}" opacity="${opacity}" />`;
  const dot=(x,y,color=blue,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${paper}" stroke-width="1.4"/>`;
  const text=(x,y,s,color=muted,anchor="middle",size=12)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}">${s}</text>`;
  const rect=(x,y,w,h,color,opacity=1,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" opacity="${opacity}"/>`;
  const legend=(x,t,color=blue)=>dot(x,12,color,4.1)+text(x+9,16,t,ink,"start");
  function axes(xmin,xmax,ymax,xticks,yticks,left=29,right=302) {
    const x=t=>left+(right-left)*(t-xmin)/(xmax-xmin),y=t=>159-126*t/ymax;
    let bg=xticks.map(t=>line(x(t),29,x(t),159)+text(x(t),178,fmt(t))).join("");
    bg+=yticks.map(t=>line(left,y(t),right,y(t))+text(left-6,y(t)+4,fmt(t),muted,"end",11.5)).join("");
    const curve=(f,fill=false)=>{
      const path=seq(161,i=>{const u=xmin+(xmax-xmin)*i/160;return `${i?" L":"M"}${x(u).toFixed(2)},${y(f(u)).toFixed(2)}`;});
      return (fill?`<path d="${path} L${right} 159 H${left} Z" fill="${blue}" opacity=".10"/>`:"")+`<path d="${path}" stroke="${blue}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    };
    return {x,y,bg,curve};
  }

  function fit([w,b]){
    const data=[[20,1800],[30,2100],[40,3100],[50,3300],[60,4200]];
    const f=t=>w*t+b, mse=data.reduce((sum,[a,r])=>sum+(f(a)-r)**2,0)/data.length;
    const {x,y,bg,curve}=axes(0,64,7000,[0,20,40,60],[0,2000,4000,6000],42);
    const plot=legend(43,"预测租金（元）")+legend(170,"实际租金",teal)+text(304,16,"面积 m²",muted,"end")+bg+curve(f)
      +data.map(([a,r])=>line(x(a),y(r),x(a),y(f(a)),teal,1.7,"3 2")+dot(x(a),y(r),teal,4.6)).join("");
    return [plot,[["40 m² 预测",fmt(f(40))+" 元"],["均方误差",fmt(mse)+" 元²"]],
      mse===28000?"已找到这五套房的最小均方误差。即使拟合到最佳，真实租金也未必都落在直线上。":
      "每条竖虚线表示预测和实际租金的差距。把五个差值平方后取平均，结果越小越好。试试斜率 60、截距 500。"];
  }

  function coin([h,t]){
    // Beta(2,2) prior, updated by h heads and t tails.
    const a=2+h,b=2+t, mean=a/(a+b), mode=(a-1)/(a+b-2);
    let factor=a;
    for(let i=1;i<b;i++)factor*=(a+i)/i;
    const density=z=>factor*z**(a-1)*(1-z)**(b-1);
    const top=Math.ceil(density(mode)*1.05);
    const {x,y,bg,curve}=axes(0,1,top,[0,.25,.5,.75,1],[0,top/2,top]);
    const prior=seq(64,i=>line(x(i/64),y(6*i/64*(1-i/64)),x((i+1)/64),y(6*(i+1)/64*(1-(i+1)/64)),muted,1.45));
    const plot=legend(30,"先验密度",muted)+legend(124,"后验密度")+legend(222,"后验均值",teal)
      +bg+prior+curve(density,true)+line(x(mean),29,x(mean),159,teal,1.7,"4 3")+dot(x(mean),y(density(mean)),teal);
    return [plot,[["正面频率",h+t?pct(h/(h+t)):"无记录"],["后验峰值位置",pct(mode)],["下一次正面",pct(mean)]],
      `横轴是正面概率。先验 Beta(2, 2) 更新为 Beta(${a}, ${b})。下一次正面的概率是 ${a}/${a+b}。${h+t?"维持正反比例，改变总次数，观察曲线宽度。":"还没有抛掷记录，先验和后验完全重合。"}`];
  }

  function sigmoid([z,threshold]){
    const f=t=>1/(1+Math.exp(-t)), p=f(z);
    const {x,y,bg,curve}=axes(-6,6,1,[-6,-3,0,3,6],[0,.5,1],30);
    const plot=legend(30,"广告概率")+legend(137,"分类阈值",teal)+text(304,16,"横轴为分数 z",muted,"end")
      +bg+curve(f)+line(x(-6),y(threshold),x(6),y(threshold),teal,1.8,"5 3")
      +line(x(z),y(p),x(z),159,blue,1.5,"3 3")+dot(x(z),y(p),blue,5.5);
    const boundary=Math.log(threshold/(1-threshold));
    return [plot,[["广告概率",pct(p)],["分类结果",p>=threshold?"广告邮件":"普通邮件"]],
      `分数达到 ${fmt(boundary,3)} 时，概率达到阈值 ${pct(threshold)}。固定分数，移动阈值，观察判定何时改变。`];
  }

  function convolution([s,p,cell],inputs){
    const n=7+2*p, count=Math.floor((n-3)/s)+1;
    const position=inputs[2];
    position.max=count*count;
    cell=Math.min(cell,count*count);
    position.value=cell;
    const row=Math.floor((cell-1)/count), col=(cell-1)%count;
    const size=128/n;
    function drawGrid(num,left,isOutput){
      const a=128/num;
      return seq(num*num,i=>{
        const r=Math.floor(i/num),c=i%num, border=!isOutput&&(r<p||c<p||r>=p+7||c>=p+7);
        const active=isOutput?i===cell-1:r>=s*row&&r<s*row+3&&c>=s*col&&c<s*col+3;
        return rect(left+a*c+1,33+a*r+1,a-2,a-2,active?blue:border?teal:muted,active?(isOutput?1:.5):border?.27:.13);
      });
    }
    const plot=text(78,17,`输入 7 × 7`,ink)+text(242,17,`输出 ${count} × ${count}`,ink)
      +drawGrid(n,14,false)+drawGrid(count,178,true)
      +`<rect x="${14+size*s*col}" y="${33+size*s*row}" width="${size*3}" height="${size*3}" rx="3" fill="none" stroke="${blue}" stroke-width="2"/>`
      +`<path d="M150 97H170M163 90l7 7-7 7" stroke="${muted}" fill="none" stroke-width="1.8"/>`
      +text(78,180,p?"青色外圈为补零":"无补零")+text(242,180,`第 ${row+1} 行 · 第 ${col+1} 列`,blue);
    return [plot,[["输出形状",`${count} × ${count}`]],
      `3 × 3 核每次移动 ${s} 格。输出边长为 ⌊(${n} − 3) / ${s}⌋ + 1 = ${count}。切换输出位置，看左图中窗口怎样移动。`];
  }

  function attention([a,b]){
    const p=1/(1+Math.exp(b-a)),q=1-p;
    const branch=(y,t,v,w,color)=>{
      const d=`M73 92 C118 92 112 ${y} 166 ${y}`;
      return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${2+10*w}" opacity="${.3+.6*w}"/>`
        +rect(162,y-25,144,50,color,.09,7)+text(173,y-3,t,ink,"start",14)+text(173,y+15,v,muted,"start")
        +text(295,y+5,pct(w),color,"end",15);
    };
    const plot=branch(49,"苹果","值 (2, 0)",p,blue)+branch(135,"纸袋","值 (0, 4)",q,teal)
      +rect(13,65,62,54,blue,.11,9)+text(44,99,"它",blue,"middle",19)+text(44,138,"查询");
    return [plot,[["加权输出",`(${fmt(2*p,3)}, ${fmt(4*q,3)})`]],
      `两条线的粗细表示注意力权重。先对两个分数取指数，再除以它们的和。试试把两个分数设成相同值，看看“它”从两边各取多少信息。`];
  }

  function clusters(){
    const points=[[1,1],[1,3],[2,2],[2.8,4],[4,3],[6,4],[7,4],[7.5,5.5],[8.5,3],[9,5]];
    const dist=([x,y],[u,v])=>(x-u)**2+(y-v)**2;
    let centers=[[.6,.7],[2.3,1.8]], labels=null;
    const frames=[{centers,labels,title:"初始中心",hint:"圆点表示单车，菱形是两个停车区的中心。先按直线距离，把每辆车分给较近的中心。"}];
    for(let i=1;i<=15;i++){
      const next=points.map(pt=>Number(dist(pt,centers[1])<dist(pt,centers[0])));
      const changed=next.filter((v,j)=>labels&&labels[j]!==v).length;
      if(labels&&!changed){
        frames.push({centers,labels,title:"分组稳定",hint:"再分配时没有一辆车换组，两个中心也已经位于各组均值。算法收敛，但不同的初始位置可能产生不同结果。"});
        break;
      }
      const count=next.filter(v=>v===0).length;
      labels=next;
      frames.push({centers,labels,title:`第 ${i} 轮 · 分组`,hint:
        `${i===1?"每个点都连到了最近的中心。":`重新分配后有 ${changed} 辆车换组。`}A 组 ${count} 辆，B 组 ${points.length-count} 辆。下一步保持分组不变，分别求两组坐标的平均值。`});
      const prev=centers;
      centers=prev.map((center,k)=>{
        const group=points.filter((_,j)=>labels[j]===k);
        return center.map((v,axis)=>group.length?group.reduce((s,p)=>s+p[axis],0)/group.length:v);
      });
      frames.push({centers,labels,prev,title:`第 ${i} 轮 · 移动`,hint:"虚线表示中心的移动轨迹。中心移到本组平均位置后，距离平方和不会变大。再检查一次，有没有车离另一组的中心更近？"});
    }
    function render([step]){
      const {centers:c,labels:g,prev,title,hint}=frames[step];
      // Draw both dimensions at the same scale to preserve Euclidean distances.
      const {x,y,bg}=axes(0,10,6,[0,2,4,6,8,10],[0,2,4,6],59,269);
      const palette=[blue,teal];
      const plot=legend(31,"A 组")+legend(100,"B 组",teal)+text(302,16,title,ink,"end")+bg+
        points.map(([u,v],i)=>g?line(x(u),y(v),x(c[g[i]][0]),y(c[g[i]][1]),palette[g[i]],1.4,"",.4):"").join("")+
        (prev?prev.map(([u,v],i)=>line(x(u),y(v),x(c[i][0]),y(c[i][1]),ink,1.7,"3 3")).join(""):"")+
        points.map(([u,v],i)=>dot(x(u),y(v),g?palette[g[i]]:muted,4.7)).join("")+
        c.map(([u,v],i)=>`<rect x="${x(u)-6}" y="${y(v)-6}" width="12" height="12" rx="1" fill="${palette[i]}" stroke="${paper}" stroke-width="1.8" transform="rotate(45 ${x(u)} ${y(v)})"/>`).join("");
      const cost=g?fmt(points.reduce((a,p,i)=>a+dist(p,c[g[i]]),0)):"待分组";
      return [plot,[["距离平方和",cost],...c.map(([u,v],i)=>[`中心 ${i?"B":"A"}`,`(${fmt(u)}, ${fmt(v)})`])],hint];
    }
    return ["让两个停车区靠近单车",render,[["演算进度",0,frames.length-1,1,0]]];
  }

  function reward([gamma,r]){
    const value=gamma*r;
    const {x,y,bg}=axes(0,1,10,[0,.25,.5,.75,1],[0,2,5,10]);
    const plot=legend(29,"左路回报",teal)+legend(143,"右路回报")+text(303,16,"横轴为 γ",muted,"end")
      +bg+line(x(0),y(2),x(1),y(2),teal,2.4)+line(x(0),y(0),x(1),y(r),blue,2.4)
      +line(x(gamma),y(10),x(gamma),159,muted,1.5,"3 4")+dot(x(gamma),y(2),teal,4.8)+dot(x(gamma),y(value),blue,4.8);
    const diff=value-2,decision=Math.abs(diff)<1e-9?"两路等值":diff>0?"右路":"左路";
    return [plot,[["左路 · 立即", "2 分"],["右路 · 折后",`${fmt(value)} 分`],["更高回报",decision]],
      `左路立刻得 2 分，右路先得 0 分，下一步得 ${r} 分。右路回报为 ${fmt(gamma)} × ${r} = ${fmt(value)}。${r<2?"即使不打折，左路仍更高。":`两路在 γ = 2/${r} 时等值。`}`];
  }

  const experiments={
    1:["调一条预测租金的直线",fit,[["斜率 w",20,90,1,35],["截距 b",0,1000,50,850]]],
    2:["用抛硬币更新概率",coin,[["正面次数",0,20,1,3],["反面次数",0,20,1,1]]],
    4:["沿着 Sigmoid 曲线移动",sigmoid,[["邮件分数 z",-6,6,.1,1],["分类阈值",.1,.9,.05,.5]]],
    7:["滑动一个卷积窗口",convolution,[["步长",1,3,1,2],["每侧补零",0,1,1,1],["输出位置",1,49,1,6]]],
    8:["“它”更关注哪个词？",attention,[["苹果的分数",-2,2,.1,1],["纸袋的分数",-2,2,.1,0]]],
    11:clusters(),
    14:["等一步能多得几分？",reward,[["折扣因子 γ",0,1,.01,.8],["下一步奖励",0,10,1,5]]]
  };

  window.mountExperiment=function(element,lectureID){
    if(!element)return false;
    const id=Number(lectureID), exp=experiments[id];
    element.replaceChildren();
    element.classList.toggle("experiment",!!exp);
    if(!exp)return false;
    const [title,render,controls]=exp;
    const isKmeans=id===11;
    element.innerHTML=`<div class="xp-inner">
      <div class="xp-top"><div class="xp-title"><span>互动实验</span><strong>${title}</strong></div>
        <button class="xp-reset" type="button" aria-label="重置实验"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 2.5V6h3.5 M2 6a6 6 0 1 1 .5 5"/></svg>重置</button>
      </div>
      <div class="xp-work">
        <svg class="xp-chart" viewBox="0 0 320 190" role="img" aria-label="${title}"></svg>
        <div class="xp-panel">
          ${controls.map(([name,min,max,step,value])=>`<label class="xp-control"><span>${name}</span><span class="xp-value" aria-hidden="true"></span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`).join("")}
          ${isKmeans?'<div class="xp-actions"><button type="button">上一步</button><button type="button">下一步</button></div>':""}
          <div class="xp-live" role="status" aria-atomic="true"></div>
        </div>
      </div>
      <div class="xp-guide"></div>
    </div>`;
    const inputs=Array.from(element.querySelectorAll("input"));
    const values=element.querySelectorAll(".xp-value"), actions=element.querySelectorAll(".xp-actions button");
    const chart=element.querySelector(".xp-chart"),live=element.querySelector(".xp-live"),guide=element.querySelector(".xp-guide");
    function update(){
      const state=inputs.map(input=>Number(input.value));
      const [plot,metrics,hint]=render(state,inputs);
      chart.innerHTML=plot;
      inputs.forEach((input,i)=>{
        const showRange=isKmeans||(id===7&&i===2);
        values[i].textContent=showRange?`${input.value} / ${input.max}`:input.value;
      });
      live.innerHTML=metrics.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join("");
      guide.textContent=hint;
      if(isKmeans){
        const i=state[0];
        actions[0].disabled=i===0;
        actions[1].disabled=i===Number(inputs[0].max);
        actions[1].textContent=actions[1].disabled?"已收敛":i%2?"移动中心":"分配单车";
      }
    }
    inputs.forEach(input=>input.addEventListener("input",update));
    actions.forEach((button,i)=>button.addEventListener("click",()=>{
      inputs[0].value=Number(inputs[0].value)+(i?1:-1);
      update();
    }));
    element.querySelector(".xp-reset").addEventListener("click",()=>{
      inputs.forEach((input,i)=>{input.max=controls[i][2];input.value=controls[i][4];});
      update();
    });
    update();
    return true;
  };
})();

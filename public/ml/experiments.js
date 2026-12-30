(function(){
  "use strict";
  const blue="var(--accent)", teal="var(--xp-teal)", ink="var(--ink)", muted="var(--muted)", grid="var(--line)", paper="var(--paper)";
  const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join("");
  const fmt=(n,k=2)=>n.toLocaleString("zh-CN",{maximumFractionDigits:k});
  const pct=n=>fmt(n*100,2)+"%";
  const vector=(u,v,k=2)=>`(${fmt(u,k)}, ${fmt(v,k)})`;
  function ratio(a,b){
    let m=a,n=b;
    while(n) [m,n]=[n,m%n];
    return b===m?String(a/m):`${a/m}/${b/m}`;
  }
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
    const data=[[1,1],[2,4],[3,4]];
    const f=t=>w*t+b, sse=data.reduce((sum,[a,r])=>sum+(f(a)-r)**2,0);
    const {x,y,bg,curve}=axes(0,3,8,[0,1,2,3],[0,2,4,6,8]);
    const plot=legend(29,"拟合直线 ŷ")+legend(137,"观测值 y",teal)+text(304,16,"横轴 x",muted,"end")+bg+curve(f)
      +data.map(([a,r])=>line(x(a),y(r),x(a),y(f(a)),teal,1.7,"3 2")+dot(x(a),y(r),teal,4.6)).join("");
    // The sliders advance by tenths, so 100 times the sum of squares is integral.
    const mse=sse/data.length, scaledSSE=Math.round(100*sse);
    const mseText=scaledSSE%data.length===0?fmt(mse):`${ratio(scaledSSE,100*data.length)} ≈ ${fmt(mse,3)}`;
    return [plot,[["预测值 ŷ",`(${data.map(([a])=>fmt(f(a))).join(", ")})`],["残差平方和",fmt(sse)],["均方误差",mseText]],
      "样本为 (1, 1)、(2, 4)、(3, 4)，模型为 ŷ = ax + b。竖虚线长度为残差 y − ŷ 的绝对值。均方误差等于残差平方和除以 3。"+
      (w===1.5&&b===0?"当前参数为最小二乘解，均方误差达到最小值 0.5。":"最小二乘解为 a = 1.5、b = 0。")];
  }

  function bernoulli([s,f]){
    const a=2+s,b=2+f, mean=a/(a+b), mode=(a-1)/(a+b-2);
    let factor=a;
    for(let i=1;i<b;i++)factor*=(a+i)/i;
    const density=z=>factor*z**(a-1)*(1-z)**(b-1);
    const top=Math.ceil(density(mode)*1.05);
    const {x,y,bg,curve}=axes(0,1,top,[0,.25,.5,.75,1],[0,top/2,top]);
    const prior=seq(64,i=>line(x(i/64),y(6*i/64*(1-i/64)),x((i+1)/64),y(6*(i+1)/64*(1-(i+1)/64)),muted,1.45));
    const plot=legend(30,"先验密度",muted)+legend(124,"后验密度")+legend(222,"后验均值",teal)
      +bg+prior+curve(density,true)+line(x(mean),29,x(mean),159,teal,1.7,"4 3")+dot(x(mean),y(density(mean)),teal);
    return [plot,[["最大似然估计 MLE",s+f?ratio(s,s+f):"不唯一"],["最大后验估计 MAP",ratio(a-1,a+b-2)],["后验预测（取 1）",ratio(a,a+b)]],
      `横轴为伯努利参数 θ，即一次试验取 1 的概率，纵轴为概率密度。给定先验 Beta(2, 2)，观测后得到 Beta(${a}, ${b})。`+
      (s+f?"MLE 为样本中 1 的比例。":"无观测时似然为常数，任一 θ 都使似然最大。")+
      "MAP 为后验众数。下一次取 1 的后验预测概率等于 θ 的后验均值。"];
  }

  function sigmoid([z,threshold]){
    const f=t=>1/(1+Math.exp(-t)), p=f(z);
    const {x,y,bg,curve}=axes(-6,6,1,[-6,-3,0,3,6],[0,.5,1],30);
    const plot=legend(30,"概率 σ(z)")+legend(134,"分类阈值 τ",teal)+text(304,16,"横轴 z",muted,"end")
      +bg+curve(f)+line(x(-6),y(threshold),x(6),y(threshold),teal,1.8,"5 3")
      +line(x(z),y(p),x(z),159,blue,1.5,"3 3")+dot(x(z),y(p),blue,5.5);
    const boundary=Math.log(threshold/(1-threshold));
    return [plot,[["P(Y = 1 | x)",pct(p)],["预测类别",p>=threshold?"1":"0"],["得分阈值",fmt(boundary,3)]],
      `二项逻辑回归把线性得分 z = wᵀx + b 映射为概率 σ(z) = 1 / (1 + exp(−z))。当 σ(z) ≥ τ 时预测为 1，否则预测为 0。当前阈值 τ = ${fmt(threshold)} 对应的得分阈值为 ln(τ / (1 − τ)) ${threshold===.5?"=":"≈"} ${fmt(boundary,3)}。`];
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
    const plot=text(78,17,`${p?"填充后":"输入"} ${n} × ${n}`,ink)+text(242,17,`输出 ${count} × ${count}`,ink)
      +drawGrid(n,14,false)+drawGrid(count,178,true)
      +`<rect x="${14+size*s*col}" y="${33+size*s*row}" width="${size*3}" height="${size*3}" rx="3" fill="none" stroke="${blue}" stroke-width="2"/>`
      +`<path d="M150 97H170M163 90l7 7-7 7" stroke="${muted}" fill="none" stroke-width="1.8"/>`
      +text(78,180,p?"边界零填充":"无填充")+text(242,180,`第 ${row+1} 行 · 第 ${col+1} 列`,blue);
    return [plot,[["输出尺寸",`${count} × ${count}`],["卷积核权重数","9"]],
      `输入为 7 × 7 的单通道矩阵，采用一个 3 × 3 卷积核。输出边长为 ⌊(7 + 2 × ${p} − 3) / ${s}⌋ + 1 = ${count}。输出按行从 1 开始编号。第 ${cell} 个输出对应左图方框内的 3 × 3 区域，各位置共享同一组权重。`];
  }

  function attention([a,b]){
    const s1=a/Math.SQRT2, s2=b/Math.SQRT2;
    const p=1/(1+Math.exp(s2-s1)),q=1-p;
    const branch=(y,t,v,w,color)=>{
      const d=`M73 92 C118 92 112 ${y} 166 ${y}`;
      return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${2+10*w}" opacity="${.3+.6*w}"/>`
        +rect(162,y-25,144,50,color,.09,7)+text(173,y-3,t,ink,"start",14)+text(173,y+15,v,muted,"start")
        +text(298,y+5,pct(w),color,"end",13);
    };
    const plot=branch(49,`k₁ = ${vector(a,0)}`,"v₁ = (2, 0)",p,blue)+branch(135,`k₂ = ${vector(0,b)}`,"v₂ = (0, 4)",q,teal)
      +rect(13,65,62,54,blue,.11,9)+text(44,86,"查询 q",blue)+text(44,105,"(1, 1)",ink,"middle",14);
    return [plot,[["得分 s₁",fmt(s1,3)],["得分 s₂",fmt(s2,3)],["输出向量",vector(2*p,4*q,3)]],
      "查询 q = (1, 1)，键 k₁ = (a, 0)、k₂ = (0, b)。缩放点积得分为 sᵢ = qᵀkᵢ / √2，分别等于 a / √2 和 b / √2。对两个得分作 Softmax 得到权重 α₁、α₂，图中以百分比显示。输出为 α₁v₁ + α₂v₂。"];
  }

  function clusters(){
    const points=[[1,1],[1,3],[2,2],[3,4],[4,3],[6,4],[7,4],[7,5],[8,3],[9,5]];
    const dist=([x,y],[u,v])=>(x-u)**2+(y-v)**2;
    let centers=[points[1],points[3]], labels=null;
    const frames=[{centers,labels,title:"初始化",hint:"设 K = 2。圆点表示 10 个二维样本，菱形表示簇中心。选取样本 (1, 3) 和 (3, 4) 作为初始中心。目标函数是各样本到所属簇中心的欧氏距离平方和。"}];
    for(let i=1;i<=15;i++){
      const next=points.map(pt=>Number(dist(pt,centers[1])<dist(pt,centers[0])));
      const changed=next.filter((v,j)=>labels&&labels[j]!==v).length;
      if(labels&&!changed){
        frames.push({centers,labels,title:"划分稳定",hint:"重新分配后，各样本所属的簇均未改变。两个簇中心分别等于各簇的样本均值，迭代终止。不同的初始中心可能产生不同的最终划分。"});
        break;
      }
      const count=next.filter(v=>v===0).length;
      labels=next;
      frames.push({centers,labels,title:`第 ${i} 轮 · 样本分配`,hint:
        `固定簇中心，将每个样本分配到欧氏距离最近的中心。${i===1?"":`有 ${changed} 个样本改变了所属的簇。`}簇 1 包含 ${count} 个样本，簇 2 包含 ${points.length-count} 个样本。实线连接样本与所属簇的中心。`});
      const prev=centers;
      centers=prev.map((center,k)=>{
        const group=points.filter((_,j)=>labels[j]===k);
        return center.map((v,axis)=>group.length?group.reduce((s,p)=>s+p[axis],0)/group.length:v);
      });
      frames.push({centers,labels,prev,title:`第 ${i} 轮 · 中心更新`,hint:"固定样本所属的簇，对每个簇分别计算各维坐标的算术平均值，得到新的簇中心。虚线表示中心的位置变化。这一步使当前划分下的簇内平方和最小。"});
    }
    function render([step]){
      const {centers:c,labels:g,prev,title,hint}=frames[step];
      // Draw both dimensions at the same scale to preserve Euclidean distances.
      const {x,y,bg}=axes(0,10,6,[0,2,4,6,8,10],[0,2,4,6],59,269);
      const palette=[blue,teal];
      const plot=legend(31,"簇 1")+legend(100,"簇 2",teal)+text(302,16,title,ink,"end")+bg+text(298,163,"x₁")+text(29,37,"x₂")+
        points.map(([u,v],i)=>g?line(x(u),y(v),x(c[g[i]][0]),y(c[g[i]][1]),palette[g[i]],1.4,"",.4):"").join("")+
        (prev?prev.map(([u,v],i)=>line(x(u),y(v),x(c[i][0]),y(c[i][1]),ink,1.7,"3 3")).join(""):"")+
        points.map(([u,v],i)=>dot(x(u),y(v),g?palette[g[i]]:muted,4.7)).join("")+
        c.map(([u,v],i)=>`<rect x="${x(u)-6}" y="${y(v)-6}" width="12" height="12" rx="1" fill="${palette[i]}" fill-opacity=".16" stroke="${palette[i]}" stroke-width="2" transform="rotate(45 ${x(u)} ${y(v)})"/>`).join("");
      const cost=g?fmt(points.reduce((a,p,i)=>a+dist(p,c[g[i]]),0)):"待分配";
      return [plot,[["簇内平方和",cost],...c.map(([u,v],i)=>[`簇中心 μ${i?"₂":"₁"}`,vector(u,v)])],hint];
    }
    return ["K 均值聚类的迭代过程",render,[["迭代步骤",0,frames.length-1,1,0]]];
  }

  function posterior([prior,first,second]){
    const v=prior/100, p=first/100, q=second/100, a=v*p, b=(1-v)*q, total=a+b;
    const table=[["类别","B 发生","B 未发生","合计"],
      ["C₁",pct(a),pct(v-a),pct(v)],["C₂",pct(b),pct(1-v-b),pct(1-v)],["合计",pct(total),pct(1-total),"100%"]]
    const plot=rect(69,10,80,150,blue,.09,6)+rect(69,49,80,36,blue,.11,4)+
      seq(4,i=>seq(4,j=>text([32,109,197,280][j],34+36*i,table[i][j],j===1?blue:ink,"middle",13)))+
      seq(3,i=>line(4,47+36*i,315,47+36*i))+text(160,181,"表内为联合概率，边栏为边缘概率",muted)
    return [plot,[["联合概率 P(C₁, B)",pct(a)],["边缘概率 P(B)",pct(total)],["后验概率 P(C₁ | B)",total?pct(a/total):"无定义"]],
    "C₁ 和 C₂ 是两个互斥且完备的类别，B 是观测事件。先验给出 C₁ 所占比例。"+
    (total?"已知 B 发生，只看蓝色列。用第一行的联合概率 "+fmt(a,4)+" 除以该列合计 "+fmt(total,4)+"，得到后验概率 "+fmt(a/total,4)+"。":"B 的概率为零，不能用它作为条件。")]
  }

  const experiments={
    1:["贝叶斯公式与联合概率表",posterior,[["先验 P(C₁)（%）",0,100,5,40],["类条件概率 P(B | C₁)（%）",0,100,5,75],["类条件概率 P(B | C₂)（%）",0,100,5,25]]],
    5:["一元线性回归与均方误差",fit,[["斜率 a",0,2,.1,1],["截距 b",0,2,.1,1]]],
    2:["Beta–伯努利模型的参数估计",bernoulli,[["成功次数 s（取 1）",0,20,1,3],["失败次数 f（取 0）",0,20,1,1]]],
    4:["逻辑回归的分类阈值",sigmoid,[["线性得分 z",-6,6,.1,1],["分类阈值 τ",.1,.9,.05,.5]]],
    7:["卷积窗口与输出尺寸",convolution,[["步长 S",1,3,1,2],["每侧填充量 P",0,1,1,1],["输出位置编号",1,49,1,6]]],
    8:["缩放点积注意力",attention,[["键 k₁ 的第一分量 a",-3,3,.1,1],["键 k₂ 的第二分量 b",-3,3,.1,0]]],
    12:clusters()
  };

  window.mountExperiment=function(element,lectureID){
    if(!element)return false;
    const id=Number(lectureID), exp=experiments[id];
    element.replaceChildren();
    element.classList.toggle("experiment",!!exp);
    if(!exp)return false;
    const [title,render,controls]=exp;
    const isKmeans=id===12;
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
        actions[1].textContent=actions[1].disabled?"已收敛":i%2?"更新中心":"分配样本";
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

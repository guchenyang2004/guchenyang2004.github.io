'use strict';
const fixed=x=>+x.toFixed(5);
const tools=[
 {title:'分支预测',desc:'逐步更新两位计数器',fields:[['初始状态','01',['00','01','10','11']],['实际分支序列','NNTTNTTTNN','text']],run([initial,seq]){
    const actual=seq.toUpperCase().replace(/[\s,，]/g,'');
    if(!/^[TN]{1,64}$/.test(actual))return '请输入 1–64 个 T 或 N，可用空格或逗号分隔。';
    let n=parseInt(initial,2),hits=0;
    const binary=n=>n.toString(2).padStart(2,'0');
    const data=[...actual].map((ch,i)=>{
      let prev=n,pred=n<2?'N':'T',ok=pred===ch;
      if(ok)hits++;
      n=Math.min(3,Math.max(0,n+(ch==='T'?1:-1)));
      return [i+1,binary(prev),pred,ch,ok?'对':'错',binary(n)];
    });
    return '<strong>预测正确 '+hits+' / '+actual.length+' 次，准确率 '+fixed(hits/actual.length*100)+'%</strong><p>用旧值最高位预测。按实际方向训练，T 加一，N 减一，00 与 11 是边界。</p>'+table([['次序','旧值','预测','实际','对错','新值'],...data]);
 }},
 {title:'Cache 地址',desc:'拆分标签、组号与偏移',fields:[['地址宽度 / bit','32',['24','32','36','40','48','64']],['容量 / KiB','32',['1','4','8','16','32','64','128','256','512']],['每行 / B','64',['16','32','64','128','256']],['相联度','4',['1','2','4','8','16','全相联']],['十六进制字节地址','0x1234ABCD','text']],run([width,cap,bytes,way,addr]){
    width=+width;
    const lines=cap*1024/bytes,sets=way==='全相联'?1:lines/way;
    if(sets<1)return '相联度超过总行数，请调整参数。';
    const s=addr.trim().replace(/^0x/i,'');
    if(!/^[0-9a-f]{1,16}$/i.test(s))return '请输入一个十六进制地址。';
    const val=BigInt('0x'+s),bits=val.toString(2).padStart(width,'0');
    if(bits.length>width)return '地址超过选定的位宽。';
    const i=Math.log2(sets),o=Math.log2(bytes),t=width-i-o;
    const parts=[bits.slice(0,t),bits.slice(t,t+i),bits.slice(t+i)];
    return '<strong>'+lines+' 行 · '+sets+' 组 · '+(lines/sets)+' 路</strong><p>偏移取 log₂(每行字节数)，索引取 log₂(组数)，剩余高位用作标签。</p>'+table([['字段','位数','二进制','十进制'],...['Tag','Index','Offset'].map((n,k)=>[n,[t,i,o][k],parts[k]||'—',BigInt('0b'+(parts[k]||'0')).toString()])]);
 }},
 {title:'多级 AMAT',desc:'换算局部与全局缺失率',fields:[['L1 查询 / ns',1],['L1 缺失率 / %',5],['L2 查询 / ns',5],['L2 局部缺失率 / %',20],['主存额外开销 / ns',100]],run([a,p,b,q,m]){
    if(p>100||q>100)return '缺失率不能超过 100%。';
    p/=100;q/=100;
    return '<strong>AMAT = '+fixed(a+p*(b+q*m))+' ns</strong><p>按顺序查询，每级开销单独给出。每次 L1 缺失都访问 L2。</p><p>'+a+' + '+fixed(p)+' × ('+b+' + '+fixed(q)+' × '+m+') = '+fixed(a+p*(b+q*m))+' ns</p>'+table([['项目','结果'],['L2 全局缺失率',fixed(p*q*100)+'%'],['L2 查询时间贡献',fixed(p*b)+' ns'],['主存时间贡献',fixed(p*q*m)+' ns'],['移除 L2 后的 AMAT',fixed(a+p*m)+' ns']]);
 }},
 {title:'DRAM 时序',desc:'比较三种行状态的延迟',fields:[['tRCD / ns',14],['tCL / ns',12],['tRP / ns',14],['tRAS / ns',32],['旧行已激活 / ns',32]],run([d,c,p,a,e]){
    const wait=Math.max(0,a-e);
    return '<strong>行冲突需先等待 '+fixed(wait)+' ns 才能预充电</strong><p>从请求到达到首个数据。命中时可立即读，空闲时可立即激活，冲突时只考虑旧行 tRAS 约束，忽略排队和传输。</p>'+table([['状态','操作','延迟 / ns'],['行命中','READ',c],['已预充电','ACT → READ',fixed(d+c)],['行冲突','等待 → PRE → ACT → READ',fixed(wait+p+d+c)]])+'<p>同一 bank 的最小行周期按 tRAS + tRP 计算，为 '+fixed(a+p)+' ns。</p>';
 }}
];
function openTool(index){
 const tool=tools[index];
 modalView('交互推演','<div class="tooltabs">'+tools.map((x,j)=>btn('tool:'+j,x.title,index===j?'on':'')).join('')+'</div><form id="inputs">'+tool.fields.map(([name,initial,choices])=>'<label>'+name+(Array.isArray(choices)?'<select>'+choices.map(v=>'<option '+(v===initial?'selected':'')+'>'+v+'</option>').join('')+'</select>':'<input value="'+initial+'" '+(choices==='text'?'maxlength="140"':'type="number" min="0" max="1000000" step="any"')+'>')+'</label>').join('')+'</form><div id="computed" aria-live="polite"></div>');
 const form=$('#inputs');
 form.onsubmit=e=>e.preventDefault();
 const compute=()=>{
   const args=[...form.elements].map(x=>x.type==='number'?x.valueAsNumber:x.value);
   $('#computed').innerHTML=args.some(x=>typeof x==='number'&&(!Number.isFinite(x)||x<0||x>1e6))?'请填写 0 到 1000000 之间的数字。':tool.run(args);
 };
 form.oninput=compute;compute();
}

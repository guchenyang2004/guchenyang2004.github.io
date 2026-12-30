/* Project a sampled height field in oblique coordinates. */
function surface(canvas) {
 const c=canvas.getContext('2d'), dark=document.documentElement.dataset.theme==='dark'
 const W=720,H=310, factor=2.5
 canvas.width=W*factor; canvas.height=H*factor
 c.scale(factor,factor)
 const xy=(u,v)=>{
   const hill=(a,b,w,h)=>Math.exp(-(((u-a)/w)**2+((v-b)/h)**2))
   const ht=148*hill(421,.38,112,.265)+85*hill(142,.59,115,.24)+111*hill(616,.73,123,.26)-39*hill(340,.74,155,.22)+12*Math.sin(u/86-v*8)
   return [u+160*v-35,143+v*177-ht]
 }
 let seed=48273
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<180;i++){
  const x=rand()*720,y=rand()*260
  c.fillStyle='rgba(61,114,250,'+rand()*.45+')'
  c.beginPath();c.arc(x,y,rand()*1.6+.3,0,Math.PI*2);c.fill()
 }
 const step=1/43
 function grad(v){
  const g=c.createLinearGradient(0,0,34,343)
  g.addColorStop(0,dark?'#63e7ff':'#67caff')
  g.addColorStop(.34,dark?'#336ff4':'#3f84ff')
  g.addColorStop(.58,dark?'#283ea8':'#385ef3')
  g.addColorStop(.8,dark?'#163272':'#6aaaff')
  g.addColorStop(1,dark?'#152a49':'#cdf4ff')
  return g
 }
 c.save()
 for(let j=-10;j<=62;j++){
  let v=j*step
  const coords=[]
  for(let u=-240;u<=870;u+=4)coords.push(xy(u,v))
  const line=()=>{c.beginPath();coords.forEach(([x,y])=>c.lineTo(x,y))}
  line(); c.lineTo(850,600);c.lineTo(-200,600);c.closePath()
  c.fillStyle=grad(v);c.fill()
  line();c.strokeStyle=dark?'rgba(152,233,255,.5)':'rgba(223,249,255,.77)';c.lineWidth=.85;c.stroke()
  c.beginPath()
  for(let u=-240;u<870;u+=12){
   c.moveTo(...xy(u,v));c.lineTo(...xy(u,v+step))
  }
  c.strokeStyle=dark?'rgba(136,189,255,.45)':'rgba(221,248,255,.66)';c.lineWidth=.78;c.stroke()
 }
 const glow=c.createLinearGradient(10,180,720,95)
 ;[[0,'#a5dfff'],[.37,'#4efffa00'],[.52,'#4555fd18'],[.76,'#a73cff16'],[1,'#3aefff6d']].forEach(([s,v])=>glow.addColorStop(s,v))
 c.globalCompositeOperation='source-atop';c.fillStyle=glow;c.fillRect(0,0,W,H)
 c.restore()
 const route=[[418,.38],[393,.445],[376,.5],[358,.55],[335,.59],[302,.64],[268,.685]]
 const points=route.map(([u,v])=>xy(u,v))
 function drawCurve(ps){
   c.beginPath();c.moveTo(...ps[0])
   for(let i=1;i<ps.length-1;i++){
    const [x,y]=ps[i],[xx,yy]=ps[i+1];c.quadraticCurveTo(x,y,(x+xx)/2,(y+yy)/2)
   }c.lineTo(...ps.at(-1));c.stroke()
 }
 c.strokeStyle='white';c.lineWidth=2.3;c.setLineDash([5,5]);drawCurve(points);c.setLineDash([])
 function dot(x,y,r,col){
   c.save();c.shadowColor='#184fd8aa';c.shadowBlur=12;c.beginPath();c.arc(x,y,r+2.4,0,2*Math.PI);c.fillStyle='white';c.fill()
   c.shadowBlur=0;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=col;c.fill();c.restore()
 }
 points.forEach(([x,y],i)=>dot(x,y,i===0?6.4:i===6?6:3.4,i===6?'#ff9641':'#184aff'))
 const [a,b]=points[0]
 c.lineWidth=1.1;c.strokeStyle=dark?'#98bdfd':'#6998ff'
 drawCurve([[a+10,b-3],[a+29,b-23],[a+76,b-23]])
 c.fillStyle=dark?'#a4ccff':'#3369eb';c.font='italic 19px Georgia, serif';c.fillText('L(θ)',a+82,b-18)
 c.font='italic 17px Georgia, serif';c.fillText('−∇L(θ)',208,84)
}
function mini(id){
 const hues=['blue','green','purple','orange','blue','purple','green','blue','orange','purple','green','blue','purple','orange']
 const dot=(x,y,r=2.5,op=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor" opacity="'+op+'" stroke="none"/>'
 const path=(s,a='')=>'<path d="'+s+'" '+a+'/>'
 const line=(x,y,a,b,opacity=.6)=>path('M'+x+' '+y+' L'+a+' '+b,'opacity="'+opacity+'"')
 const dots=(points,r)=>points.map(([x,y],i)=>dot(x,y,r,.6+.4*(i%3)/2)).join('')
 const axis=path('M8 7V48H80','opacity=".35" stroke-width="1.1"')
 let p=''
 switch(id){
 case 1:case 5:
 p=axis+line(10,43,76,12,1)+dots([[15,35],[22,41],[27,30],[32,35],[39,23],[45,31],[51,18],[56,25],[61,12],[68,21],[71,9]],2.45)
 if(id===5)p+=path('M22 41V37M39 23V29M45 31V27M71 9V14','stroke-dasharray="2 2"')
 break
 case 2:case 12:
 p=path('M5 46H82','opacity=".45" stroke-width="1"')+path('M6 46C30 46 27 9 43 9S56 46 81 46','fill="currentColor" fill-opacity=".13"')+path('M43 9V46M29 23V46M57 23V46','opacity=".6" stroke-dasharray="2 3" stroke-width="1.2"')
 if(id===12)p+=path('M16 46C40 46 43 20 57 20S65 45 82 46')
 break
 case 3:case 11:
 p='<g stroke-width="1.3" stroke-dasharray="3 3"><ellipse cx="27" cy="23" rx="21" ry="13" transform="rotate(-30 27 23)"/><ellipse cx="60" cy="34" rx="19" ry="12" transform="rotate(-32 60 34)"/></g>'+dots([[17,23],[22,29],[25,18],[30,24],[34,13],[39,20],[50,35],[57,27],[55,41],[63,36],[69,29],[68,39]],2.6);break
 case 4:p=axis+path('M11 45C28 45 36 44 43 27S54 9 78 9')+path('M10 27H78M43 6V48','stroke-dasharray="3 3" opacity=".5" stroke-width="1"')+dot(43,27,3);break
 case 6:case 8:
 for(const a of [16,28,40]) for(const b of [9,22,35,48]) p+=line(16,a,43,b,.34)+line(43,b,70,a,.34)
 for(const y of [16,28,40])p+=dot(16,y,4)+dot(70,y,4)
 for(const y of [9,22,35,48])p+=dot(43,y,4);break
 case 7:
 for(let i=2;i>=0;i--)p+='<g transform="translate('+i*13+' '+(7-i*3)+')">'+path('M15 6L48 12V44L15 38Z','fill="currentColor" fill-opacity=".13"')+path('M26 8V40M37 10V42M15 17L48 23M15 28L48 34','stroke-width="1"')+'</g>';break
 case 9:p=path('M28 49L56 6')+path('M15 49L43 6M41 49L69 6','stroke-dasharray="3 3" opacity=".5"')+dots([[12,14],[20,18],[15,30],[24,9],[30,17],[52,42],[63,27],[58,37],[69,33],[75,23]],3);break
 case 10:p=axis+path('M10 9Q13 47 76 45M10 14Q30 63 77 16')+line(40,16,40,47);break
 case 13:p=axis+path('M15 43L70 9M58 9H70V21')+dots([[23,31],[33,29],[40,33],[37,22],[49,27],[54,16],[65,22]]);break
 case 14:p=path('M21 27Q32 6 46 24T71 31M22 33Q45 59 67 36','stroke-dasharray="4 4"')+dot(17,29,6)+dot(71,30,6)+dot(39,19,5);break
 }
 return '<div class="mini '+hues[id-1]+'"><svg aria-hidden="true" viewBox="0 0 86 56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg></div>'
}

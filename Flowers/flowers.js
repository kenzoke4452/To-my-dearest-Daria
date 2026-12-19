const canvas=document.querySelector('canvas')
canvas.width=864
canvas.height=1000
const view=canvas.getContext('2d')
view.scale(4,4)
view.imageSmoothingEnabled=false
function layer(){
 const c=document.createElement('canvas')
 c.width=216;c.height=250
 return c.getContext('2d')
}
const sky=layer(),caption=layer()
let ctx=sky
const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function line(x,y,X,Y,w,c){
 const n=Math.max(Math.abs(x-X),Math.abs(y-Y),1)
 for(let i=0;i<=n;i++)box(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c)
}
function sprite(x,y,rows,colors,k=1,dir=1){
 rows.forEach((row,j)=>[...row].forEach((v,i)=>{
 if(v!=='.')box(x+dir*(i-(row.length-1)/2)*k,y+(j-(rows.length-1)/2)*k,k,k,colors[v])
 }))
}
const pink=['','#611f46','#a92b57','#e64671','#ff8191','#ffd2b8']
const peach=['','#842e50','#c24b60','#fa796e','#ffb18b','#fff1c1']
const light=['','#82385c','#c85583','#f781a6','#ffc0c3','#fff1df']
const green=['','#16333e','#20564e','#348169','#74b975','#b3dc89']
function star(x,y,r,c){
 box(x-r,y,2*r+1,1,c);box(x,y-r-1,1,2*r+3,c)
 if(r>2)box(x-1,y-1,3,3,c)
}
let seed=72
function random(){return (seed=seed*16807%2147483647)/2147483647}
for(let i=0;i<96;i++)box(9+random()*198,12+random()*181,1,1,i%3?'#744364':'#d48a90')
function sparkle(t){for(const [x,y,r] of [[29,62,3],[56,25,2],[146,19,3],[185,53,2],[197,113,3],[45,146,2],[71,176,3],[161,156,3],[136,184,1],[88,15,1],[15,100,1]]){
 const glow=(1+Math.sin(t*2.4+x))/2
 ctx.globalAlpha=.35+.65*glow
 star(x,y,Math.round(r*glow),'#ffd9a1')
}
ctx.globalAlpha=1
}
const heart=['.22.22.','2432332','2333332','.23332.','..232..','...2...']
function floatHearts(t){for(const [x,y,k] of [[173,34,2],[36,123,1],[77,39,1],[175,133,1]])sprite(x,y+3*Math.sin(t*1.6+x),heart,pink,k)
for(let i=0;i<6;i++){
 const phase=(t/6+i/6)%1
 ctx.globalAlpha=.8*Math.sin(phase*Math.PI)
 sprite(108+(i%2?1:-1)*(65+15*Math.sin(i+phase*3)),174-phase*140,heart,pink)
}
ctx.globalAlpha=1
}
ctx=caption
const glyphs={
 ч:[0,0,17,17,15,1,1],э:[0,0,30,1,15,1,30],м:[0,0,17,27,21,17,17],х:[0,0,17,10,4,10,17],
 п:[0,0,31,17,17,17,17],е:[0,0,14,17,31,16,14],р:[0,0,30,17,17,17,30,16,16],
 с:[0,0,15,16,16,16,15],т:[0,0,31,4,4,4,4],а:[0,0,14,1,15,17,15],
 н:[0,0,17,17,31,17,17],у:[0,0,17,17,17,17,15,1,14],б:[3,12,16,30,17,17,14],
 я:[0,0,15,17,15,9,17],л:[0,0,15,9,9,9,17],ю:[0,0,18,21,29,21,18],
 и:[0,0,17,19,21,25,17],ь:[0,0,16,16,30,17,30],к:[0,0,17,18,28,18,17],
 о:[0,0,14,17,17,17,14],г:[0,0,31,16,16,16,16],д:[0,0,14,10,10,10,31,17],
 з:[0,0,30,1,14,1,30],в:[0,0,30,17,30,17,30],' ':[]
}
const words=['перестану тебя любить','когда они завянут','удачки на экзаменах']
canvas.setAttribute('aria-label',canvas.getAttribute('aria-label')+'. '+words.join(' '))
words.forEach((row,n)=>[...row].forEach((letter,j)=>{
 glyphs[letter].forEach((bits,y)=>{
 for(let i=0;i<5;i++)if(bits&(16>>i))box(108-row.length*3+j*6+i,[190,204,226][n]+y,1,1,n===2?'#ff9bb5':'#ffe6d9')
 })
}))
function makeBouquet(){
 const cells=new Map(),tau=Math.PI*2
 const key=(x,y,z)=>x+256*y+65536*z
 function block(x,y,z,color){
 x=Math.round(x);y=Math.round(y);z=Math.round(z)
 cells.set(key(x,y,z),{x,y,z,color})
 }
 function radial(a,r,y,u,color){
 block(Math.sin(a)*r+Math.cos(a)*u,y,Math.cos(a)*r-Math.sin(a)*u,color)
 }
 function stem(a,r,h){
 for(let y=0;y<=h;y+=.4){
 const d=r*(y-11)/(h-11)
 radial(a,d,y,0,green[3])
 radial(a,d,y,.7,green[2])
 }
 }
 // Cupped petals grow around a tilted axis.
 function flower(a,r,h,tilt,p,daisy=false){
 stem(a,r,h)
 const C=Math.cos(tilt),S=Math.sin(tilt)
 function put(x,z,y,color){
 radial(a,r+z*C+y*S,h+y*C-z*S,x,color)
 }
 if(daisy){
 for(let j=0;j<8;j++){
 const b=j*tau/8
 for(let d=0;d<4;d+=.3)for(let w=-.6;w<=.6;w+=.4)
 put(d*Math.sin(b)+w*Math.cos(b),d*Math.cos(b)-w*Math.sin(b),d*.19,d<2?'#ffbfba':'#fff4d8')
 }
 for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)put(x,z,1.3,'#ffb537')
 put(0,0,2,'#ffe591')
 return
 }
 for(let j=0;j<4;j++){
 const petals=3+j
 for(let i=0;i<petals;i++)for(let t=-1;t<=1;t+=.065){
 const b=(i+t*.53)*tau/petals+j*2.35
 const top=5.1-j*.86-1.6*t*t
 for(let y=-2;y<=top;y+=.34){
 const d=(1.1+j*1.35)*(.55+.45*(y+2)/(top+2))+.28*t
 put(d*Math.sin(b),d*Math.cos(b),y,p[y>top-.64?4:y>top-1.7?3:y>0?2:1])
 }
 }
 }
 put(0,0,4,p[5])
 }
 for(let i=0;i<16;i++){
 const a=tau*i/16
 for(let t=0;t<=1;t+=.025){
 const width=3*Math.sin(Math.PI*t)
 for(let w=-width;w<=width;w+=.45)
 radial(a,2+t*(i%2?17:15),14+12*t+3*Math.sin(t*3)-Math.abs(w)*.55,w,green[Math.abs(w)<.4?4:w<0?2:3])
 }
 }
 for(let i=0;i<8;i++){
 const a=tau*(i+.5)/8
 stem(a,16,34)
 for(let j=0;j<7;j++)radial(a,15+j*.34,31+j,(j%2?1:-1)*.8,j%2?'#c793f1':'#915cc3')
 flower(a,15,24+i%2,1.1,null,true)
 }
 flower(0,0,39,.1,pink)
 for(let i=0;i<5;i++)flower(tau*i/5,8.5,35,.61,[light,peach,pink,light,peach][i])
 for(let i=0;i<8;i++){
 flower(tau*i/8,13.3,28+i%2,1.12,[pink,light,peach,pink][i%4])
 flower(tau*(i+.5)/8,12,32,.8,null,true)
 }
 for(let j=0;j<90;j++)for(let y=10;y<=12;y++)radial(j*tau/90,3,y,0,pink[y===12?4:2])
 for(const side of [-1,1]){
 for(let t=0;t<tau;t+=.05){
 const x=side*(4+4*Math.cos(t))
 for(let k=0;k<2;k++)block(x,11+2*Math.sin(t)+Math.abs(x)*.3+k,4+Math.sin(t),pink[k?4:3])
 }
 for(let t=0;t<=1;t+=.03)for(let k=0;k<3;k++)block(side*(t*6+k),11-9*t,4+2*Math.sin(5*t),pink[k+2])
 }
 for(let x=-1;x<=1;x++)for(let y=10;y<=12;y++)block(x,y,6,pink[4])

 const blocks=[...cells.values()]
 const tiles=new Map()
 return t=>{
 const angle=t*tau/10,c=Math.cos(angle),s=Math.sin(angle)
 const axes=[[c,.28*s,-.96*s],[0,-.96,.28],[s,-.28*c,.96*c]]
 tiles.clear()
 for(const b of blocks){
 const z=b.z*c-b.x*s
 b.depth=.96*z+.28*b.y
 b.u=Math.round(432+15*(b.x*c+b.z*s))
 b.v=Math.round(392+15*(.96*(22-b.y)-.28*z))
 }
 blocks.sort((a,b)=>a.depth-b.depth)
 view.setTransform(1,0,0,1,0,0)
 for(const b of blocks){
 let tile=tiles.get(b.color)
 if(!tile){
 tile=document.createElement('canvas')
 tile.width=tile.height=32
 const g=tile.getContext('2d'),rgb=parseInt(b.color.slice(1),16)
 axes.forEach(([x,y,d],i)=>{
 const sign=Math.sign(d)
 if(!sign)return
 const a=axes[(i+1)%3],h=axes[(i+2)%3]
 const light=.72+.35*Math.max(0,sign*(-.55*x-.82*y+.35*d))
 g.fillStyle=g.strokeStyle='rgb('+[rgb>>16,rgb>>8&255,rgb&255].map(n=>Math.round(n*light)).join(',')+')'
 g.beginPath()
 for(const [j,k] of [[1,1],[1,-1],[-1,-1],[-1,1]])
 g.lineTo(16+7.5*(sign*x+j*a[0]+k*h[0]),16+7.5*(sign*y+j*a[1]+k*h[1]))
 g.closePath();g.stroke();g.fill()
 })
 tiles.set(b.color,tile)
 }
 view.drawImage(tile,b.u-16,b.v-16)
 }
 }
}
const render3D=makeBouquet()
let last=-100
function frame(ms){
 if(ms-last>=32){
 last=ms
 const t=ms/1000
 ctx=view
 ctx.clearRect(0,0,216,250)
 ctx.drawImage(sky.canvas,0,0)
 sparkle(t)
 floatHearts(t)
 ctx.save()
 render3D(t)
 ctx.restore()
 ctx.drawImage(caption.canvas,27,56,162,187.5)
 const pulse=1+.15*Math.pow(Math.max(0,Math.sin(t*3)),4)
 ctx.save()
 ctx.translate(108,242)
 ctx.scale(pulse,pulse)
 sprite(0,0,heart,pink)
 ctx.restore()
 }
 requestAnimationFrame(frame)
}
frame(0)
document.querySelector('button').onclick=()=>{
 const output=document.createElement('canvas'),p=output.getContext('2d')
 output.width=1728;output.height=2000
 const gradient=p.createRadialGradient(864,860,0,864,860,1280)
 gradient.addColorStop(0,'#321933');gradient.addColorStop(.55,'#171226');gradient.addColorStop(1,'#0b0914')
 p.fillStyle=gradient;p.fillRect(0,0,1728,2000)
 p.imageSmoothingEnabled=false;p.drawImage(canvas,0,0,1728,2000)
 const link=document.createElement('a')
 link.href=output.toDataURL();link.download='bouquet.png';link.click()
}


const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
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
const rose=[
'.....33333.......',
'...334444433333..',
'..34432222344443.',
'.343225555222443.',
'.3322543335422332',
'22225432234322232',
'23323423243223432',
'24432243332234432',
'13443222223344321',
'12344333334443221',
'12234444443322231',
'.132233332222331.',
'.123322222233321.',
'..1223333333221..',
'....112222211....',
'......11111......']
const pink=['','#611f46','#a92b57','#e64671','#ff8191','#ffd2b8']
const peach=['','#842e50','#c24b60','#fa796e','#ffb18b','#fff1c1']
const light=['','#82385c','#c85583','#f781a6','#ffc0c3','#fff1df']
const green=['','#16333e','#20564e','#348169','#74b975','#b3dc89']
const leaf=['4..........','3444.......','234444.....','23354444...','.23353333..','.233353333.','..233353332','...22335332','....2223532','......22252','.........22']
function star(x,y,r,c){
 box(x-r,y,2*r+1,1,c);box(x,y-r-1,1,2*r+3,c)
 if(r>2)box(x-1,y-1,3,3,c)
}
let seed=72
function random(){return (seed=seed*16807%2147483647)/2147483647}
for(let i=0;i<96;i++)box(9+random()*198,12+random()*181,1,1,i%3?'#744364':'#d48a90')
for(const [x,y,r] of [[29,62,3],[56,25,2],[146,19,3],[185,53,2],[197,113,3],[45,146,2],[71,176,3],[161,156,3],[136,184,1],[88,15,1],[15,100,1]])star(x,y,r,'#ffd9a1')
const heart=['.22.22.','2432332','2333332','.23332.','..232..','...2...']
for(const [x,y,k] of [[173,34,2],[36,123,1],[77,39,1],[175,133,1],[108,233,2]])sprite(x,y,heart,pink,k)
for(let i=-5;i<=5;i++){
 const x=107+i*12,y=44+Math.abs(i)*10
 line(x,y,106,147,4,green[1]);line(x,y,107,147,2,green[3])
 line(106,146,106-i*2.7,186-Math.abs(i)*2,4,green[1])
 line(107,146,107-i*2.7,186-Math.abs(i)*2,2,i%2?green[4]:green[3])
}
for(const side of [-1,1]){
 for(const [x,y,k] of [[26,56,2],[51,70,2],[62,94,2],[47,117,2],[29,132,2],[16,139,1],[50,53,1],[72,83,1],[58,114,1]]){
 sprite(108+side*x,y,leaf,green,k,-side)
 }
 for(const [x,y] of [[20,27],[54,48],[76,77],[36,39]]){
 const X=108+x*side
 line(X,y,X-side*15,y+45,2,green[3])
 for(let i=0;i<8;i++){
 const u=X+side*((i%2?2:-2)-i),v=y+i*4
 box(u,v,4,5,'#744785');box(u,v,3,3,'#b681dd');box(u,v,2,1,'#f3bfef')
 }
 }
}
for(const [x,y,p,k] of [[105,50,light,2],[67,78,pink,2],[144,72,peach,2],[104,91,pink,3],[61,108,peach,1],[151,107,light,2],[86,121,light,1],[124,124,peach,1]])sprite(x,y,rose,p,k)
function daisy(x,y,r){
 for(let j=0;j<8;j++){
 const a=j*Math.PI/4,u=Math.cos(a),v=Math.sin(a)
 line(x-2,y-1,x+r*u-2,y+r*v-1,4,'#c18397')
 line(x-2,y-2,x+r*u-2,y+r*v-2,4,'#fff2dc')
 }
 box(x-3,y-3,7,7,'#d67539');box(x-3,y-3,6,5,'#ffb83f');box(x-2,y-3,3,2,'#fff18b')
}
for(const args of [[80,56,7],[127,60,6],[47,94,6],[76,102,7],[166,87,7],[129,98,6],[105,120,7],[66,122,4],[143,127,4]])daisy(...args)
for(const side of [-1,1]){
 for(let i=0;i<3;i++)sprite(108+side*(12+i*11),139-i*6,leaf,green,1,-side)
 for(let i=0;i<32;i++){
 const t=i/31,x=108+side*(6+30*t),y=147+32*t+4*Math.sin(t*5)
 box(x-5,y,10,7,pink[2]);box(x-4,y,8,4,pink[3]);box(x-4,y,8,1,pink[4])
 }
 sprite(108+side*16,148,['.........44443','......44433333','....4433332222','..443332221112','43333221111122','33322222222223','2333333333333.','..2222222222..'],pink,2,side)
}
box(101,142,15,14,pink[2]);box(103,142,11,11,pink[3]);box(104,143,8,3,pink[4])
const glyphs={
 п:[0,0,31,17,17,17,17],е:[0,0,14,17,31,16,14],р:[0,0,30,17,17,17,30,16,16],
 с:[0,0,15,16,16,16,15],т:[0,0,31,4,4,4,4],а:[0,0,14,1,15,17,15],
 н:[0,0,17,17,31,17,17],у:[0,0,17,17,17,17,15,1,14],б:[3,12,16,30,17,17,14],
 я:[0,0,15,17,15,9,17],л:[0,0,15,9,9,9,17],ю:[0,0,18,21,29,21,18],
 и:[0,0,17,19,21,25,17],ь:[0,0,16,16,30,17,30],к:[0,0,17,18,28,18,17],
 о:[0,0,14,17,17,17,14],г:[0,0,31,16,16,16,16],д:[0,0,14,10,10,10,31,17],
 з:[0,0,30,1,14,1,30],в:[0,0,30,17,30,17,30],' ':[]
}
const words=['перестану тебя любить','когда они завянут']
canvas.setAttribute('aria-label',canvas.getAttribute('aria-label')+'. '+words.join(' '))
words.forEach((row,n)=>[...row].forEach((letter,j)=>{
 glyphs[letter].forEach((bits,y)=>{
 for(let i=0;i<5;i++)if(bits&(16>>i))box(108-row.length*3+j*6+i,198+n*13+y,1,1,n?'#ff9bb5':'#ffe6d9')
 })
}))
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

import gsap from 'gsap'
import {icon} from './icons'
const stage=document.getElementById('art')!
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
// Keep animation time aligned with scheduled cuts after dropped frames.
gsap.ticker.lagSmoothing(0)
let timeline=gsap.timeline()
export function clearArt(){
 timeline.kill();stage.replaceChildren();stage.className=''
}
export function point(x:number,y:number){
 if(reduced.matches)return
 stage.querySelectorAll<HTMLElement>('.eye img').forEach(el=>{
 const r=el.parentElement!.getBoundingClientRect()
 const dx=x-r.left-r.width/2,dy=y-r.top-r.height/2
 const factor=12/Math.max(100,Math.hypot(dx,dy))
 el.style.translate=dx*factor+'% '+dy*factor+'%'
 })
}
export function scene(n:number,seed:number,film:boolean){
 clearArt()
 stage.className='scene s'+n
 const tl=timeline=gsap.timeline()
 const still=reduced.matches
 const random=()=>((seed=seed*16807%2147483647)/2147483647)
 const portrait=innerHeight>innerWidth
 function layer(cls:string,x:number,y:number,size:number,t:number,html='',angle=0){
 const el=document.createElement('div')
 el.className='layer '+cls;el.innerHTML=html
 Object.assign(el.style,{left:x+'%',top:y+'%',width:size+'vmin',rotate:angle+'deg'})
 stage.append(el)
 if(!still)tl.from(el,{scale:.02,opacity:0,duration:.46,ease:'back.out(1.6)'},t)
 return el
 }
 function photo(name:string,x:number,y:number,w:number,t:number,angle=0){
 const el=layer(name,x,y,w,t,'<img src="./'+name+'.webp" alt="">',angle)
 if(!still && name==='flower')tl.to(el,{rotation:180,duration:12,ease:'none'},t+.4)
 if(!still && name==='eye' && film)tl.fromTo(el.firstChild,{xPercent:-10},{xPercent:10,duration:.8,yoyo:true,repeat:5},t+.45)
 return el
 }
 const panel=(name:string,x:number,y:number,w:number,t:number,text='')=>layer('frame raised',x,y,w,t,'<header>'+icon(5)+name+'<b>×</b></header>'+text)
 function type(word:string,y:number,t:number,angle=0){
 const el=layer('type',50,y,100,t,word,angle)
 if(!still)tl.from(el,{xPercent:-70,duration:.52,ease:'expo.out'},t)
 }
 if(n===0){
 panel('System Error',50,46,54,0,'<p>An unexpected error has developed taste.</p>')
 layer('disc',50,54,35,.7)
 photo('head',50,55,34,.9,-10)
 layer('strip',51,71,35,1.5,'FATAL BEAUTY',-6)
 }else if(n===1){
 for(let i=0;i<5;i++){
 const x=[50,19,81,18,82][i],y=[49,24,76,77,23][i],w=i?23:45
 panel('Look.exe',x,y,w+4,i*.44,'<div class="socket"></div>')
 const eye=photo('eye',x,y+2,w,i*.44+.17)
 if(!still)tl.to(eye,{scaleY:.04,repeat:1,yoyo:true,duration:.09},2.65+i*.1)
 }
 }else if(n===2){
 layer('dots',50,50,200,0)
 type('BLOOM',48,.1)
 for(let i=0;i<14;i++){
 const a=i*Math.PI/7
 const f=photo('flower',50+45*Math.cos(a),50+45*Math.sin(a),22+random()*23,.22+i*.12)
 if(i%3===0)f.style.filter='hue-rotate(300deg)'
 }
 photo('flower',50,50,54,1.8)
 photo('eye',50,50,21,2.2)
 }else if(n===3){
 layer('grid',50,87,230,0)
 for(let i=0;i<4;i++)panel('C:&#92;Sea',44+i*4,42+i*4,65,.2+i*.14,'<div class="water"></div>')
 for(let i=0;i<9;i++){
 const w=i===8?67:12+random()*20
 const f=photo('fish',still?random()*80+10:-30,i===8?51:12+random()*76,w,.4+i*.21,-12)
 if(!still)tl.to(f,{left:'135%',duration:i===8?4:2.6,ease:'none'},.4+i*.21)
 }
 }else if(n===4){
 type('TRASH',24,0,-6);type('GOLD',76,.3,5)
 layer('disc',50,50,55,.3)
 const bin=layer('bin',50,52,36,.4,icon(3),-10)
 if(!still)tl.to(bin,{rotation:165,duration:.6},.95)
 for(let i=0;i<10;i++){
 const a=i*Math.PI/5
 const item=i%2?photo(['head','eye','flower','fish','head'][i>>1],50,50,23,1+i*.09):layer('bin',50,50,18,1+i*.09,icon(i%3))
 const dest={left:50+37*Math.cos(a)+'%',top:50+36*Math.sin(a)+'%',rotation:random()*90-45}
 if(still)gsap.set(item,dest)
 else tl.to(item,{...dest,duration:1.2,ease:'expo.out'},1+i*.09)
 }
 }else{
 layer('checks',50,86,250,0)
 for(let i=0;i<6;i++)panel('Art has stopped responding',38+i*4,34+i*4,70,.09*i,'<div class="water"></div>')
 type('CTRL+',20,.7,-5)
 layer('disc',50,48,71,.65)
 const head=photo('head',48,51,portrait?78:66,.85,-8)
 photo('flower',31,37,32,1.35)
 photo('eye',31,37,13,1.62)
 photo('fish',72,62,43,1.8,-25)
 type('ART!',80,2,-5)
 layer('strip',65,31,40,2.35,'NOT RESPONDING',9)
 if(!still){
 tl.to(head,{scale:1.14,rotation:7,yoyo:true,repeat:5,duration:.55},2.4)
 tl.to(stage,{backgroundColor:'#ff5314',duration:.2,repeat:3,repeatDelay:.5,yoyo:true},3)
 tl.to(stage.children,{scale:0,duration:.4,stagger:.035,ease:'back.in'},5.1)
 }
 }
}



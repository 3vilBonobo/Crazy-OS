import {connect,manager,play,drawFrom,interrupted,dismiss} from './mischief'
import {icon} from './icons'
import {scene,clearArt,point} from './scenes'

const $=(s:string)=>document.querySelector<HTMLElement>(s)!
const labels=['My Computer','My Documents','Read Me.txt','Recycle Bin','Play Movie','CTRL+ART+DEL']
const menu=$('aside'), tasks=$('#tasks'), desktop=$('#windows')
const button=(i:number)=>`<button data-app="${i}">${icon(i)}${labels[i]}</button>`
$('nav').innerHTML=[0,1,2,3,4,5].map(button).join('')
menu.innerHTML=[5,4,0,1,2,3].map(button).join('')+'<hr><button data-do="manager">'+icon(5)+'Task Manager</button><button data-do="shutdown">Shut Down...</button><button data-do="reset">Restart...</button>'
let z=1, step=0, busy=false, film=false, played=false, muted=false
let audio:AudioContext|undefined
function tone(f=520,d=.13){
 if(muted||!audio)return
 const o=audio.createOscillator(),g=audio.createGain()
 o.type='triangle';o.frequency.value=f
 const t=audio.currentTime
 g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(g).connect(audio.destination);o.start();o.stop(t+d)
}
connect(tone)
const sound=$('#sound')
sound.innerHTML=icon(6)
function clock(){
 $('time').textContent=film?'12:00 PM':new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})
}
clock();setInterval(clock,1000)
const cover=`<div class="poster inset">
<div class="sun"></div><div class="checks"></div>
<h1>CTRL+<br>ART+<br>DEL</h1>
<img src="./head.webp" alt=""><img class="bloom" src="./flower.webp" alt="">
<div class="tag">EXPERIMENT 002</div></div>
<div class="choices"><button data-do="explore">Explore Desktop</button>
<button data-app="4">▶ &nbsp;Play Movie</button></div>`
const content=[
 '<div class="folder"><button data-do="next">'+icon(0)+'Local Disk (C:)</button>'+button(1)+'<button data-do="manager">'+icon(5)+'Task Manager</button>'+'</div>',
 '<div class="folder"><button data-do="next">'+icon(1)+'Aquarium</button><button data-do="next">'+icon(1)+'Garden</button></div>',
 '<textarea aria-label="Read Me" spellcheck="false">CTRL+ART+DEL\n\nOpen files, drag windows or empty the bin.\n\nStart > Task Manager runs all 32 questionable processes.\n\nEsc returns to the desktop.</textarea>',
 '<div class="folder"><button data-do="next">'+icon(3)+'Empty Recycle Bin</button></div>','',cover]
function openApp(i:number){
 const old=document.getElementById('a'+i)
 if(old){old.hidden=false;old.style.zIndex=String(++z);return}
 const w=document.createElement('article'),task=document.createElement('button')
 w.id='a'+i;w.className='raised';w.style.zIndex=String(++z)
 w.innerHTML=`<header>${icon(i)}${labels[i]}${i===5?'.exe':''}<button aria-label="Minimize">_</button><button aria-label="Maximize">□</button><button aria-label="Close">×</button></header>${content[i]}`
 desktop.append(w);tasks.append(task);task.innerHTML=icon(i)+labels[i]
 if(i!==5 && innerWidth>700){w.style.left=(innerWidth-w.offsetWidth)*(.28+i*.1)+'px';w.style.top=(innerHeight-w.offsetHeight)*(.22+i*.09)+'px'}
 task.onclick=()=>{w.hidden=!w.hidden&&+w.style.zIndex===z;w.style.zIndex=String(++z)}
 w.onpointerdown=()=>{w.style.zIndex=String(++z)}
 const bar=w.querySelector('header')!
 const [min,max,close]=bar.querySelectorAll('button')
 min.onclick=()=>{w.hidden=true;if(i!==5)react('close')}
 max.onclick=()=>{w.classList.toggle('max');if(i!==5)react('drag')}
 close.onclick=()=>{w.remove();task.remove();if(i!==5)react('close')}
 bar.onpointerdown=e=>{
 if((e.target as Element).closest('button')||w.classList.contains('max'))return
 bar.setPointerCapture(e.pointerId)
 const dx=e.clientX-w.offsetLeft,dy=e.clientY-w.offsetTop
 let moved=false
 bar.onpointermove=p=>{
 if(Math.hypot(p.clientX-e.clientX,p.clientY-e.clientY)>6)moved=true
 w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,p.clientX-dx))+'px'
 w.style.top=Math.max(0,Math.min(innerHeight-80,p.clientY-dy))+'px'
 }
 bar.onlostpointercapture=()=>{bar.onpointermove=null;if(i!==5&&moved)react('drag')}
 }
}
const timers:number[]=[]
function later(fn:()=>void,ms:number){timers.push(window.setTimeout(fn,ms))}
const groups={
 computer:[0,1,2,3],documents:[4,5,6,7],bin:[8,9,10,11],close:[12,13,14,15],
 drag:[16,17,18,19],clock:[20,21,22,23],pointer:[24,25],idle:[26,27],
 text:[28,29],shutdown:[30,31]
}
let quiet=2,interruptions=0,active=false,lastInput=0,travel=0
function react(group:keyof typeof groups){
 if(film||busy||interrupted())return
 active=true
 lastInput=Date.now()
 if(quiet>0){quiet--;return}
 quiet=1+Number(Math.random()<.28)
 if(++interruptions%3===0){advance();return}
 play(drawFrom(group,groups[group]))
}
setInterval(()=>{
 if(!active||film||busy||interrupted())return
 if(Date.now()-lastInput>45000 && document.hasFocus() && document.activeElement?.tagName!=='TEXTAREA'){
 active=false
 if(quiet===0){quiet=1;play(drawFrom('idle',groups.idle))}
 }
 travel=0
},1000)
function reset(){
 dismiss();quiet=2;interruptions=0;active=false;travel=0
 timers.splice(0).forEach(clearTimeout);clearArt();step=0;busy=film=false
 document.body.classList.remove('playing')
 desktop.inert=false;tasks.replaceChildren();desktop.replaceChildren();openApp(5);clock()
 if(played)$('#a5 .choices button:last-child').textContent='▶  Replay Movie'
}
function reboot(){
 clearArt();$('#art').innerHTML='<div class="boot">Removing good taste...<br>Normality restored. _</div>';tone(110,.7)
 later(reset,1600)
}
let seed=2
function show(n:number){
 scene(n,seed,film);tone([310,620,740,260,390,155][n],.5)
 for(let j=1;j<=3;j++)later(()=>tone(195*2**((j+n)%4/2),.24),j*340)
}
function advance(){
 if(busy||film)return
 busy=true
 if(!step)seed=Math.floor(Math.random()*10000)
 show(step++)
 if(step===6){later(reboot,6100);return}
 later(()=>{clearArt();busy=false},step<3?3200:4300)
}
function movie(){
 reset();film=played=true;seed=2;clock();document.body.classList.add('playing')
 tasks.innerHTML='<button data-do="reset">■ &nbsp; Stop Movie</button>'
 later(()=>{desktop.replaceChildren();openApp(0);desktop.inert=true},1200)
 ;[2500,6800,11000,15600,20700,26000].forEach((time,i)=>later(()=>show(i),time))
 later(reboot,33400)
}
document.addEventListener('click',e=>{
 const b=(e.target as Element).closest('button')
 menu.hidden=b?.id==='start'?!menu.hidden:true
 if(!b)return
 audio??=new AudioContext();void audio.resume()
 if(b===sound){muted=!muted;sound.classList.toggle('off',muted);sound.ariaLabel=muted?'Enable sound':'Mute sound';tone();return}
 tone(800,.08)
 if(b.dataset.do==='reset'){reset();return}
 if(film)return
 if(b.dataset.do==='manager'){if(!busy)manager();return}
 if(b.dataset.do==='shutdown'){if(!busy)play(drawFrom('shutdown',groups.shutdown));return}
 if(b.id==='clock'){if(!busy)play(drawFrom('clock',groups.clock));return}
 if(b.dataset.do==='explore'){$('#a5').hidden=true;openApp(0);return}
 if(b.dataset.do==='next'){
 const app=b.closest('article')?.id
 if(app==='a0')openApp(1)
 if(app==='a3')b.textContent='Recycle Bin is empty'
 if(app==='a1'&&!busy){
 busy=true;show(b.textContent==='Garden'?2:3)
 later(()=>{clearArt();busy=false},4400)
 }else react(app==='a3'?'bin':'computer')
 return
 }
 if(b.dataset.app){
 const i=+b.dataset.app
 if(i===4){movie();return}
 if(i!==5){document.getElementById('a5')?.setAttribute('hidden','')}
 openApp(i)
 if(i!==5)react((['computer','documents','text','bin'] as const)[i])
 }
})
document.addEventListener('pointermove',e=>{
 lastInput=Date.now()
 if(film||interrupted())return
 point(e.clientX,e.clientY)
 if(active&&!e.buttons&&quiet===0&&!busy&&document.activeElement?.tagName!=='TEXTAREA'){
 travel+=Math.hypot(e.movementX,e.movementY)
 if(travel>2400){travel=0;react('pointer')}
 }
})
document.addEventListener('input',()=>{lastInput=Date.now()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.hidden=true;reset()}})
reset()



window.addEventListener('resize',()=>{
 for(const w of desktop.querySelectorAll<HTMLElement>('article')){
 if(!w.style.left)continue
 w.style.left=Math.max(0,Math.min(parseFloat(w.style.left),innerWidth-Math.min(460,innerWidth*.96)))+'px'
 w.style.top=Math.max(0,Math.min(parseFloat(w.style.top),innerHeight-280))+'px'
 }
})


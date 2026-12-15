import {connect,manager,interrupted,dismiss} from './mischief'
import {filename,source,works,type Exhibit} from './gallery'
import {audioCues,exhibit,cancelArt,creation,fresh,investigate,ordinary,pointer,settle,tide} from './interventions'
import {icon} from './icons'
import {scene,clearArt} from './scenes'

const $=(s:string)=>document.querySelector<HTMLElement>(s)!
const labels=['My Computer','My Documents','Read Me.txt','Recycle Bin','Play Movie','CTRL+ART+DEL']
const menu=$('aside'), tasks=$('#tasks'), desktop=$('#windows')
const canvas=$('main')
canvas.tabIndex=0
canvas.ariaLabel='Desktop. Press Enter here to summon the pointer artwork.'
canvas.addEventListener('keydown',e=>{
 if(e.target===canvas&&e.key==='Enter'&&!film)creation(innerWidth*.45,innerHeight*.42,true)
})
const mode=new URLSearchParams(location.search).get('preview')
const legacy=mode==='legacy'
const managerLink=legacy?'<button data-do="manager">'+icon(5)+'Task Manager</button>':''
const button=(i:number)=>`<button data-app="${i}">${icon(i)}${labels[i]}</button>`
$('nav').innerHTML=[0,1,2,3].map(button).join('')
menu.innerHTML=[5,4,0,1,2,3].map(button).join('')+'<hr>'+managerLink+'<button data-do="reset">Restart...</button>'
let z=1,film=false,muted=false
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
audioCues(tone)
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
 '<div class="folder"><button data-do="next">'+icon(0)+'Local Disk (C:)</button>'+button(1)+managerLink+'</div>',
 '<div class="folder"><button data-do="next">'+icon(1)+'Aquarium</button><button data-do="next">'+icon(1)+'Garden</button></div>',
 '<textarea aria-label="Read Me" spellcheck="false">CTRL+ART+DEL\n\nOffice hours: Monday to Friday, inclusive.\n\nUse the arrow keys on a title bar to move a window. Press Escape to dismiss an effect. Start > Restart clears the desktop.</textarea>',
 '<div class="folder"><button data-do="next">'+icon(3)+'Empty Recycle Bin</button></div>','',cover]
// The last discarded item receives the solo show. Files are fictional copies.
const bin=new Set<Exhibit>(['banana'])
function contents(){
 const folder=document.querySelector<HTMLElement>('#a3 .folder')
 if(!folder)return
 const empty=folder.querySelector('button')!
 empty.disabled=!bin.size
 empty.innerHTML=icon(3)+(bin.size?'Empty Recycle Bin':'Recycle Bin is empty')
 folder.querySelector('.bin-files')?.remove()
 const files=document.createElement('div')
 files.className='bin-files'
 files.innerHTML=[...bin].reverse().map(id=>
  `<figure><img alt="" src="${source(id)}"><figcaption>${filename(id)}</figcaption></figure>`
 ).join('')
 folder.append(files)
}
function discard(id:Exhibit){
 bin.delete(id)
 bin.add(id)
 contents()
}
function releaseWave(){settle(()=>discard('boat'))}

function openApp(i:number){
 const old=document.getElementById('a'+i)
 if(old){old.hidden=false;old.style.zIndex=String(++z);return}
 const w=document.createElement('article'),task=document.createElement('button')
 w.id='a'+i;w.className='raised';w.style.zIndex=String(++z)
 w.innerHTML=`<header>${icon(i)}${labels[i]}${i===5?'.exe':''}<button aria-label="Minimize">_</button><button aria-label="Maximize">□</button><button aria-label="Close">×</button></header>${content[i]}`
 desktop.append(w);if(i===3)contents();tasks.append(task);task.innerHTML=icon(i)+labels[i]
 if(i!==5 && innerWidth>700&&innerHeight>=450){w.style.left=(innerWidth-w.offsetWidth)*(.28+i*.1)+'px';w.style.top=(innerHeight-w.offsetHeight)*(.22+i*.09)+'px'}
 task.onclick=()=>{
 if(film)return
 w.hidden=!w.hidden&&+w.style.zIndex===z
 w.style.zIndex=String(++z)
 ordinary()
 }
 w.onpointerdown=()=>{w.style.zIndex=String(++z)}
 const bar=w.querySelector('header')!
 const [min,max,close]=bar.querySelectorAll('button')
 min.onclick=()=>{w.hidden=true;ordinary()}
 max.onclick=()=>{w.classList.toggle('max');ordinary()}
 close.onclick=()=>{
 const rect=w.getBoundingClientRect()
 w.remove();task.remove()
 if(!film)investigate(rect)
 }
 bar.tabIndex=0
 bar.ariaLabel=labels[i]+' title bar. Arrow keys move the window.'
 function move(x:number,y:number,delta:number){
 w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,x))+'px'
 w.style.top=Math.max(0,Math.min(canvas.clientHeight-w.offsetHeight,y))+'px'
 tide(delta,w.getBoundingClientRect())
 }
 bar.onkeydown=e=>{
 if(e.target!==bar||!e.key.startsWith('Arrow')||w.classList.contains('max'))return
 e.preventDefault()
 ordinary()
 const dx=e.key==='ArrowRight'?80:e.key==='ArrowLeft'?-80:0
 move(w.offsetLeft+dx,w.offsetTop+(e.key==='ArrowUp'?-30:e.key==='ArrowDown'?30:0),dx)
 releaseWave()
 }
 bar.onpointerdown=e=>{
 if((e.target as Element).closest('button')||w.classList.contains('max'))return
 bar.setPointerCapture(e.pointerId)
 const dx=e.clientX-w.offsetLeft,dy=e.clientY-w.offsetTop
 let moved=false
 bar.onpointermove=p=>{
 if(!moved&&Math.hypot(p.clientX-e.clientX,p.clientY-e.clientY)>6){ordinary();moved=true}
 if(moved)move(p.clientX-dx,p.clientY-dy,p.clientX-e.clientX)
 }
 bar.onlostpointercapture=()=>{bar.onpointermove=null;releaseWave()}
 }
}
const timers:number[]=[]
function later(fn:()=>void,ms:number){timers.push(window.setTimeout(fn,ms))}
function reset(){
 dismiss();fresh();menu.hidden=true
 bin.clear();bin.add('banana')
 timers.splice(0).forEach(clearTimeout);clearArt();film=false
 document.body.classList.remove('playing')
 desktop.inert=false;tasks.replaceChildren();desktop.replaceChildren();clock()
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
function movie(){
 reset();film=true;seed=2;clock();document.body.classList.add('playing')
 openApp(5);desktop.inert=true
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
 if(b.dataset.do==='manager'&&legacy){cancelArt();manager();return}
 if(b.id==='clock'){
 const t=$('time')
 t.textContent=new Date().toLocaleDateString()
 return
 }
 if(b.dataset.do==='explore'){$('#a5').hidden=true;openApp(0);ordinary();return}
 if(b.dataset.do==='next'){
 const app=b.closest('article')?.id
 if(app==='a0')openApp(1)
 if(app==='a3'){
 const latest=[...bin].pop()
 if(!latest)return
 bin.clear();contents()
 b.closest('article')?.querySelector('header')?.focus()
 exhibit(latest)
 return
 }
 if(app==='a1'){
 const name=b.textContent==='Garden'?'flower':'fish'
 const folder=b.parentElement!
 folder.querySelector('.discard')?.remove()
 const copy=document.createElement('button')
 copy.className='discard'
 copy.innerHTML=`<img alt="${name}" src="${source(name)}">Discard copy`
 copy.onclick=()=>{
 discard(name)
 copy.textContent='Sent to Recycle Bin'
 copy.disabled=true
 }
 folder.append(copy)
 }
 ordinary()
 return
 }
 if(b.dataset.app){
 const i=+b.dataset.app
 if(i===4){movie();return}
 if(i!==5){document.getElementById('a5')?.setAttribute('hidden','')}
 openApp(i)
 ordinary()
 }
})
let previous:PointerEvent|undefined
document.addEventListener('pointermove',e=>{
 if(film||interrupted()||!menu.hidden)return
 if(e.pointerType==='touch'&&e.target!==canvas)return
 if(e.buttons&&e.pointerType!=='touch')return
 const distance=previous?Math.hypot(e.clientX-previous.clientX,e.clientY-previous.clientY):0
 previous=e
 pointer(e.clientX,e.clientY,distance,e.target===canvas)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 menu.hidden=true
 if(film)reset()
 else cancelArt()
 }
})
reset()

// Review shortcuts invoke the same compositions as the actual desktop.
if(mode==='review'){
 const controls=document.createElement('div')
 controls.id='review'
 document.body.append(controls)
 function replay(label:string,run:()=>void){
 const button=document.createElement('button')
 button.textContent=label
 button.onclick=()=>{reset();run()}
 controls.append(button)
 }
 replay('1 · Closure',()=>{
 openApp(0)
 const rect=$('#a0').getBoundingClientRect()
 later(()=>{desktop.replaceChildren();tasks.replaceChildren();investigate(rect,true)},600)
 })
 replay('2 · Creation',()=>creation(innerWidth*.45,innerHeight*.42,true))
 replay('3 · Wave',()=>{tide(innerWidth*.4,new DOMRect(innerWidth*.35,100,250,155),true);releaseWave()})
 let selection=0
 replay('4 · Gallery',()=>exhibit(works[selection++%works.length]))
 replay('Clear',()=>{})
}

window.addEventListener('resize',()=>{
 cancelArt()
 for(const w of desktop.querySelectorAll<HTMLElement>('article')){
 if(!w.style.left)continue
 const width=Math.min(w.id==='a5'?650:460,innerWidth*.96)
 w.style.left=Math.max(0,Math.min(parseFloat(w.style.left),innerWidth-width))+'px'
 w.style.top=Math.max(0,Math.min(parseFloat(w.style.top),canvas.clientHeight-Math.max(w.offsetHeight,230)))+'px'
 }
})


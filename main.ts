import {desktopPersonality} from './desktop'
import {attitude} from './brat'
import {newSession,session} from './collection'
import {movie,project} from './movie'
import {finalExhibition} from './finale'
import {clearMinistry,clearSpy,compress,leaveOverlap,overlap,unpack} from './ministry'
import {residents} from './residents'
import {driveWindow,operations,type Operation} from './drive'
import {connect,manager,interrupted,dismiss} from './mischief'
import {filename,source,works,type Exhibit} from './gallery'
import {audioCues,drive,exhibit,cancelArt,creation,fresh,investigate,pointer,settle,tide} from './interventions'
import {icon} from './icons'
import {scene,clearArt} from './scenes'

const $=(s:string)=>document.querySelector<HTMLElement>(s)!
const labels=['My Computer','My Documents','Read Me.txt','Recycle Bin','Play Movie','CTRL+ART+DEL','Drive (B:)']
const menu=$('aside'), tasks=$('#tasks'), desktop=$('#windows')
const canvas=$('main')
canvas.tabIndex=0
canvas.ariaLabel='Desktop. Press Enter here to summon the pointer artwork.'
canvas.addEventListener('keydown',e=>{
 if(!live&&e.target===canvas&&e.key==='Enter'&&!film){
  if(brat)brat.comic('desktop')
  else creation(innerWidth*.45,innerHeight*.42)
 }
})
const mode=new URLSearchParams(location.search).get('preview')
const live=mode===null||mode==='brat'
if(live){
 labels[2]='READ ME (IF YOU MUST)'
 labels[7]='Control Panel'
 labels[8]='Task Manager'
 labels[9]='Notepad'
 labels.push('Paint','Calculator','Command Prompt')
 canvas.tabIndex=-1
 canvas.ariaLabel='BRAT.OS desktop'
}
const legacy=mode==='legacy'
const projecting=mode==='cinema'&&window.parent!==window
const managerLink=legacy?'<button data-do="manager">'+icon(5)+'Task Manager</button>':''
const button=(i:number)=>`<button data-app="${i}">${icon(i===6?0:i===9?2:i)}${labels[i]}</button>`
$('nav').innerHTML=(live?[0,1,3,7,2]:[0,1,2,3]).map(button).join('')
menu.innerHTML=(live?[10,11,12,9,8,7,0,1,3,2]:[5,4,0,1,2,3]).map(button).join('')+'<hr>'+managerLink+'<button data-do="shutdown">Shut Down...</button><button data-do="reset">Restart...</button>'
let z=1,film=false,muted=false
const brat=mode==='classic'?attitude():undefined
if(brat)canvas.ariaLabel='Desktop. Press Enter for a reaction.'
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
 if(brat?.clockBusy())return
 $('time').textContent=film||projecting?'12:00 PM':new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})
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
 '<div class="folder"><button data-do="next">'+icon(0)+'Local Disk (C:)</button>'+button(6)+button(1)+managerLink+'</div>',
 '<div class="folder"><button data-resident="fish">'+icon(1)+'Aquarium</button><button data-resident="flower">'+icon(1)+'Garden</button></div>',
 '<textarea aria-label="Read Me" spellcheck="false">CTRL+ART+DEL\n\nOpen Aquarium and Garden in My Documents. Drag one onto the other or tap either to trade costumes. Use Bin to send one to the gallery.\n\nClick the empty desktop for a little divine assistance.\n\nUse the arrow keys on a title bar to move a window. Press Escape to dismiss an effect. Start > Restart clears the desktop.</textarea>',
 '<div class="folder"><button data-do="next">'+icon(3)+'Empty Recycle Bin</button></div>','',cover,driveWindow]
const os=live?desktopPersonality(openApp):undefined
if(os){
 for(const i of [0,1,3,7,8])content[i]='<div class="panel"></div>'
 for(const i of [9,10,11,12])content[i]=''
 content[2]='<textarea aria-label="Read Me" spellcheck="false">BRAT.OS\\n\\nStart has Paint, Calculator, Command Prompt and Notepad. Try terms in Command Prompt.\\n\\nStay out of My Documents. Especially the diary.\\n\\nOpen Notepad and try Please. Rename FINAL in My Documents.\\n\\nYou may call yourself Administrator. Control Panel has the paperwork.\\n\\nTry maximising a window. If I become difficult, Start → Task Manager → End Attitude.exe. My manners were last seen in the Recycle Bin.\\n\\nArrow keys move a focused title bar. Escape dismisses an encounter or closes a window.</textarea>'
}
const pets=residents(canvas,discard)
const bin=new Set<Exhibit>(['banana'])
const binButton=$('nav [data-app="3"]')
function contents(){
 if(live)return
 const latest=[...bin].at(-1)
 const visible=latest&&session.discarded.has(latest)
 const peek=binButton.querySelector<HTMLImageElement>('.bin-peek')
 if(visible){
  if(peek?.dataset.item!==latest){
   peek?.remove()
   binButton.insertAdjacentHTML('beforeend',`<img class="bin-peek" data-item="${latest}" src="${source(latest)}" alt="">`)
  }
 }else peek?.remove()
 binButton.title=visible?'Last discarded · '+filename(latest):'Recycle Bin'
 const folder=document.querySelector<HTMLElement>('#a3 .folder')
 if(!folder)return
 const empty=folder.querySelector('button')!
 empty.disabled=!bin.size
 empty.innerHTML=icon(3)+(bin.size?'Empty Recycle Bin':'Recycle Bin is empty')
 folder.querySelector('.bin-files')?.remove()
 const files=document.createElement('div')
 files.className='bin-files'
 files.innerHTML=[...bin].reverse().map(id=>
  id==="fish"||id==="flower" ? `<button data-resident="${id}"><img alt="" src="${source(id)}">Restore ${filename(id)}</button>` : `<figure><img alt="" src="${source(id)}"><figcaption>${filename(id)}</figcaption></figure>`
 ).join('')
 folder.append(files)
}
function discard(id:Exhibit){
 session.remember(id)
 session.discarded.add(id)
 bin.delete(id)
 bin.add(id)
 contents()
}
function releaseWave(){leaveOverlap();settle(()=>discard('boat'))}

function openApp(i:number){
 const old=document.getElementById('a'+i)
 if(old){unpack(old);old.style.zIndex=String(++z);brat?.opened(i,old);if(os)old.querySelector("header")?.focus();return}
 const glyph=icon(i===6?0:i===9?2:i)
 const w=document.createElement('article'),task=document.createElement('button')
 w.id='a'+i;w.className='raised';w.style.zIndex=String(++z)
 w.innerHTML=`<header>${glyph}${labels[i]}${i===5?'.exe':''}<button aria-label="Minimize">_</button><button aria-label="Maximize">□</button><button aria-label="Close">×</button></header>${content[i]}`
 desktop.append(w);if(!live&&i===1)pets.update();if(i===3)contents();tasks.append(task);task.innerHTML=glyph+labels[i]
 if(!os&&i!==5 && innerWidth>700&&innerHeight>=450){w.style.left=(innerWidth-w.offsetWidth)*(.28+i%5*.1)+'px';w.style.top=(innerHeight-w.offsetHeight)*(.22+i%5*.09)+'px'}
 task.onclick=()=>{
 os?.recall(w)
 os?.clearApp(w)
 if(film)return
 clearSpy()
 const revealing=cancelArt()
 if(w.hidden||(!revealing&&+w.style.zIndex===z))compress(w,task,!w.hidden)
 w.style.zIndex=String(++z)
 }
 if(os)w.addEventListener('focusin',()=>{if(+w.style.zIndex!==z)w.style.zIndex=String(++z)})
 w.onpointerdown=()=>{clearSpy();w.style.zIndex=String(++z)}
 const bar=w.querySelector('header')!
 const [min,max,close]=bar.querySelectorAll('button')
 min.onclick=()=>{os?.recall(w);os?.clearApp(w);clearSpy();compress(w,task,true);task.focus();brat?.minimize(task);os?.minimized(task)}
 max.onclick=()=>{os?.recall(w);os?.clearApp(w);w.classList.toggle('max');brat?.beauty(w);os?.maximize(w)}
 if(os){
  close.onpointerenter=e=>{if(e.pointerType==='mouse')os.escapeButton(w,close)}
  bar.ondblclick=e=>{if(!(e.target as Element).closest('button'))os.escapeButton(w,close)}
 }
 close.onclick=()=>{

 os?.recall(w)
 os?.clearApp(w)
 const rect=w.getBoundingClientRect()
 w.remove();task.remove()
 clearSpy()
 if(os){
  const origin=document.querySelector<HTMLElement>('nav [data-app="'+i+'"]')
  ;(origin??$('#start')).focus()
  return
 }
 if(brat){brat.closed(rect);return}
 // Inspect an actual vacancy, never a window just uncovered by closing another.
 const exposed=document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)
 if(!film&&!exposed?.closest('article'))investigate(rect,false,labels[i],()=>{
  session.appeals++
  session.appealedWindow=labels[i]
  if(document.getElementById(w.id)){openApp(i);return}
  desktop.append(w);tasks.append(task)
  w.style.zIndex=String(++z)
  if(i===1)pets.update()
  if(i===3)contents()
  bar.focus()
 })
 }
 bar.tabIndex=0
 bar.ariaLabel=labels[i]+' title bar. Arrow keys move the window. Shift and a sideways arrow pulls the wave.'
 if(os){
  bar.ariaLabel=labels[i]+' title bar. Arrow keys move the window.'
  task.dataset.task=String(i)
  os.open(i,w)
 }
 let gesture:'spy'|'wave'|undefined
 function move(x:number,y:number,delta:number){
 w.style.left=Math.max(0,Math.min(innerWidth-w.offsetWidth,x))+'px'
 w.style.top=Math.max(0,Math.min(canvas.clientHeight-w.offsetHeight,y))+'px'
 const rect=w.getBoundingClientRect()
 if(brat||os)return
 if(gesture!=='wave'&&overlap(w,rect)){
  gesture='spy'
 }else if(gesture!=='spy'&&tide(delta,rect,false,i,labels[i]))gesture='wave'
 }
 bar.onkeydown=e=>{
 if(e.target!==bar||!e.key.startsWith('Arrow')||w.classList.contains('max'))return
 e.preventDefault()
 os?.resist(w)
 cancelArt()
 gesture=undefined
 const dx=e.key==='ArrowRight'?80:e.key==='ArrowLeft'?-80:0
 move(w.offsetLeft+dx,w.offsetTop+(e.key==='ArrowUp'?-30:e.key==='ArrowDown'?30:0),e.shiftKey?dx*3:dx)
 if(os)os.moved(w)
 else releaseWave()
 }
 bar.onpointerdown=e=>{
 if((e.target as Element).closest('button')||w.classList.contains('max'))return
 gesture=undefined
 os?.resist(w)
 bar.setPointerCapture(e.pointerId)
 const start=w.getBoundingClientRect()
 const dx=e.clientX-start.left,dy=e.clientY-start.top
 let moved=false
 bar.onpointermove=p=>{
 if(!moved&&Math.hypot(p.clientX-e.clientX,p.clientY-e.clientY)>6)moved=true
 if(moved)move(p.clientX-dx,p.clientY-dy,p.clientX-e.clientX)
 }
 bar.onlostpointercapture=()=>{
  bar.onpointermove=null
  if(brat){if(moved)brat.comic('drag')}
  else if(os){if(moved)os.moved(w)}
  else releaseWave()
 }
 }
 brat?.opened(i,w)
}
const timers:number[]=[]
function later(fn:()=>void,ms:number){timers.push(window.setTimeout(fn,ms))}
function reset(){
 brat?.reset()
 Object.assign(session,newSession())
 clearMinistry();dismiss();fresh();pets.reset();menu.hidden=true
 bin.clear();bin.add('banana')
 contents()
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
function legacyMovie(){
 reset();film=true;seed=2;clock();document.body.classList.add('playing')
 openApp(5);desktop.inert=true
 tasks.innerHTML='<button data-do="reset">■ &nbsp; Stop Movie</button>'
 later(()=>{desktop.replaceChildren();openApp(0);desktop.inert=true},1200)
 ;[2500,6800,11000,15600,20700,26000].forEach((time,i)=>later(()=>show(i),time))
 later(reboot,33400)
}
// An explicit desktop action owns the next frame, including keyboard activation.
function takeFocus(e:Event){
 const el=e.target as Element
 if(brat&&e.type==='pointerdown'&&!el.closest('.mischief'))brat.clear()
 if(e.type==='click'&&el.closest('header')&&!el.closest('button'))return
 if(!el.closest('nav,article,.resident,#souvenir,aside [data-app]'))return
 if(!el.closest('header'))clearSpy()
 if(canvas.querySelector('#intervention[class*="act-"]'))cancelArt()
}
document.addEventListener('pointerdown',takeFocus,true)
document.addEventListener('click',takeFocus,true)
document.addEventListener('click',e=>{
 const b=(e.target as Element).closest('button')
 const menuWasOpen=!menu.hidden
 menu.hidden=b?.id==='start'?!menu.hidden:true
 if(os){
  $('#start').setAttribute('aria-expanded',String(!menu.hidden))
  if(!menu.hidden)menu.querySelector('button')?.focus()
 }
 os?.menu(!menu.hidden)
 brat?.menu(!menu.hidden)
 if(!b){
  if(!live&&e.target===canvas&&!menuWasOpen&&!film&&!interrupted()){
   if(brat){brat.comic('desktop');return}
   clearSpy()
   if(!cancelArt())creation(e.clientX,e.clientY)
  }
  return
 }
 const id=b.dataset.resident
 if(id==='fish'||id==='flower'){
  cancelArt()
  pets.release(id,b)
  if(brat&&id==='fish')brat.fish()
  if(bin.delete(id))contents()
  return
 }
 if(!projecting){audio??=new AudioContext();void audio.resume()}
 if(b===sound){muted=!muted;sound.classList.toggle('off',muted);sound.ariaLabel=muted?'Enable sound':'Mute sound';tone();brat?.sound(sound,muted);os?.mute(muted);return}
 tone(800,.08)
 if(b.dataset.do==='reset'){if(os){location.reload();return}reset();return}
 if(film)return
 if(b.dataset.do==='shutdown'){
  if(os){os.shutdown();return}
  if(brat){brat.comic('shutdown');return}
  clearMinistry()
  cancelArt()
  finalExhibition(reset)
  return
 }
 if(b.dataset.do==='manager'&&legacy){cancelArt();manager();return}
 if(b.id==='clock'){
 if(os){os.date();return}
 if(brat){brat.time();return}
 const t=$('time')
 t.textContent=new Date().toLocaleDateString()
 return
 }
 if(b.dataset.do==='explore'){$('#a5').hidden=true;openApp(0);return}
 if(b.dataset.drive){
 drive(b.dataset.drive as Operation,(b.querySelector('.drive-level')??b).getBoundingClientRect(),()=>discard('slice'))
 return
 }
 if(b.dataset.do==='next'){
 const app=b.closest('article')?.id
 if(app==='a0')openApp(1)
 if(app==='a3'){
 const collection=[...bin].reverse()
 const latest=collection[0]
 if(!latest)return
 bin.clear();contents()
 b.closest('article')?.querySelector('header')?.focus()
 if(brat)brat.spill(collection)
 else exhibit(latest,collection)
 return
 }
 return
 }
 if(b.dataset.app){
 const i=+b.dataset.app
 if(i===4){
  if(legacy)legacyMovie()
  else if(!projecting)movie(b)
  return
 }
 if(i!==5){document.getElementById('a5')?.setAttribute('hidden','')}
 openApp(i)

 }
})
document.addEventListener('pointermove',e=>{
 if(live||film||interrupted()||!menu.hidden)return
 if(e.pointerType==='touch'&&e.target!==canvas)return
 if(e.buttons&&e.pointerType!=='touch')return
 pointer(e.clientX,e.clientY)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
 if(os){
  if(!menu.hidden){menu.hidden=true;$('#start').setAttribute('aria-expanded','false');$('#start').focus()}
  else os.escape()
  return
 }
 if(document.querySelector('#cinema'))return
 brat?.escape()
 brat?.menu(false)
 clearMinistry()
 menu.hidden=true
 if(film)reset()
 else cancelArt()
 }
})
reset()
if(projecting)window.addEventListener('load',()=>project(pets.escapeFish),{once:true})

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
 replay('2 · Creation',()=>creation(innerWidth*.45,innerHeight*.42))
 replay('3 · Wave',()=>{tide(innerWidth*.4,new DOMRect(innerWidth*.35,100,250,155),true);releaseWave()})
 let selection=0
 replay('4 · Gallery',()=>exhibit(works[selection++%works.length]))
 operations.forEach((op,index)=>replay((5+index)+' · '+op,()=>{
 openApp(6)
 const rect=$('.drive-level').getBoundingClientRect()
 drive(op,rect,()=>discard('slice'))
 }))
 replay('Clear',()=>{})
}

window.addEventListener('resize',()=>{
 clearMinistry()
 // The responsive exhibition owns the only remaining copy of an emptied bin.
 if(!projecting&&!canvas.querySelector('.act-gallery,.act-drive'))cancelArt()
 for(const w of desktop.querySelectorAll<HTMLElement>('article')){
 if(os&&(w.hidden||w.classList.contains('max'))){w.style.removeProperty('left');w.style.removeProperty('top')}
 if(!w.style.left)continue
 const width=os?w.offsetWidth:Math.min(w.id==='a5'?650:460,innerWidth*.96)
 w.style.left=Math.max(0,Math.min(parseFloat(w.style.left),innerWidth-width))+'px'
 w.style.top=Math.max(0,Math.min(parseFloat(w.style.top),canvas.clientHeight-Math.max(w.offsetHeight,230)))+'px'
 }
})


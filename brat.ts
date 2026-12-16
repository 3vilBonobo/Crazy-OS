import {dismiss,play} from './mischief'
import {source,type Exhibit} from './gallery'
import './brat.css'
import {icon} from './icons'

// Each ordinary action has its own punchlines. A quiet turn follows each short run.
const replies={
 computer:[0,1,2,null],documents:[6,7,null],bin:[10,8,9,11,null],
 close:[12,13,14,15,null],drag:[16,17,18,19,null],clock:[20,21,22,23,null],
 desktop:[24,25,26,27,null],read:[28,29,5,null],shutdown:[30,31],fish:[3]
} as const
type Action=keyof typeof replies
export function attitude(){
 const positions=new Map<Action,number>()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const desktop=document.querySelector('main')!
 let timer=0
 let clockUntil=0
 let admin=false
 let ours=false
 let standards=false
 let tiny=false
 const start=document.getElementById('start')!
 const clock=document.querySelector('time')!
 const bubble=document.createElement('div')
 bubble.className='retort'
 bubble.role='status'
 bubble.hidden=true
 document.body.append(bubble)
 function clear(){
  dismiss()
  clearTimeout(timer)
  bubble.hidden=true
 }
 function say(anchor:HTMLElement,line:string){
  clear()
  bubble.textContent=line
  bubble.hidden=false
  const r=anchor.getBoundingClientRect()
  const x=Math.max(9,Math.min(innerWidth-bubble.offsetWidth-9,r.x+r.width/2-50))
  const above=r.top>bubble.offsetHeight+24
  bubble.style.left=x+'px'
  bubble.style.top=(above?r.top-bubble.offsetHeight-12:r.bottom+10)+'px'
  bubble.style.setProperty('--tip',Math.max(14,Math.min(bubble.offsetWidth-28,r.x+r.width/2-x))+'px')
  bubble.classList.toggle('below',!above)
  timer=window.setTimeout(()=>{bubble.hidden=true},3200)
 }
 function change(id:number){
  if(id===3){
   admin=true
   desktop.querySelector('.resident.fish')?.classList.add('promoted')
  }
  if(id===18)desktop.querySelector('nav')?.classList.toggle('no-gravity')
  if(id===16){
   const top=[...desktop.querySelectorAll<HTMLElement>('article:not([hidden]):not(.max)')].sort((a,b)=>+b.style.zIndex- +a.style.zIndex)[0]
   if(top){
    top.style.left=Math.round((desktop.clientWidth-top.offsetWidth)/2)+1+'px'
    top.style.top=Math.round((desktop.clientHeight-top.offsetHeight)/2)+'px'
   }
  }
  if(id===22){clockUntil=performance.now()+8000;clock.textContent='3:74 PM'}
  if(id===29)desktop.querySelector('textarea')?.classList.toggle('bad-taste')
 }
 function comic(action:Action){
  clear()
  const pool=replies[action]
  const index=positions.get(action)??0
  positions.set(action,(index+1)%pool.length)
  const id=pool[index]
  if(id!==null)play(id,false,true,change)
 }
 function rename(label:string){
  for(const node of document.querySelectorAll('button[data-app="0"],#a0 header,#tasks button')){
   for(const text of node.childNodes){
    if(text.nodeType===3&&['My Computer','Our Computer'].includes(text.textContent??''))text.textContent=label
   }
  }
  document.querySelector('article#a0 header')?.setAttribute('aria-label',label+' title bar. Arrow keys move the window.')
 }
 function opened(i:number,w:HTMLElement){
  clear()
  if(i===0){
   rename('Our Computer')
   if(!ours){
    ours=true
    say(w.querySelector('header')!,'“My”? You can have Thursdays.')
   }else comic('computer')
  }
  if(i===1){
   if(w.querySelector('.finals')){comic('documents');return}
   const stack=document.createElement('button')
   stack.className='finals'
   stack.innerHTML=icon(1)+'<span>FINAL</span>'
   const label=stack.querySelector('span')!
   const revise=()=>{label.textContent+='_FINAL';stack.scrollTop=stack.scrollHeight}
   stack.onclick=()=>{
    if(label.textContent==='FINAL')play(4,false,true,revise)
    else revise()
   }
   w.querySelector('.folder')!.append(stack)
  }
  if(i===2){
   if(!w.dataset.read){
    w.dataset.read='yes'
    const area=w.querySelector('textarea')!
    area.value='Read Me.txt\n\nOh, so you CAN follow instructions.\n\nDon’t edit this bit.'
    area.addEventListener('input',()=>{w.querySelector('header')!.childNodes[1].textContent='I said don’t.'},{once:true})
   }else comic('read')
  }
  if(i===3)comic('bin')
 }
 function beauty(w:HTMLElement){
  clear()
  showDavid(w,standards,()=>{standards=true})
 }
 function closed(rect:DOMRect){
  clear()
  if(positions.has('close')){comic('close');return}
  positions.set('close',0)
  const cross=document.createElement('span')
  cross.className='dropped-x raised'
  cross.textContent='×'
  cross.style.left=Math.max(0,rect.right-32)+'px'
  cross.style.top=Math.min(rect.y+7,desktop.clientHeight-25)+'px'
  desktop.append(cross)
  say(cross,'Fine. Keep the button.')
  if(!reduced.matches){
   const fall=desktop.clientHeight-cross.offsetTop-25
   cross.animate([{transform:'none'},{transform:'translateY('+fall+'px) rotate(350deg)',offset:.7},{transform:'translateY('+fall+'px) rotate(350deg)'}],{duration:1200,easing:'ease-in',fill:'forwards'})
  }
  window.setTimeout(()=>cross.remove(),2100)
 }
 function time(){
  if(!positions.has('clock')){
   positions.set('clock',0)
   clockUntil=performance.now()+5000
   clock.textContent='3:74 PM'
   say(clock,'I’ve added a few minutes. You looked behind.')
  }else comic('clock')
 }
 function spill(items:Exhibit[]){
  clear()
  const bin=document.querySelector<HTMLElement>('nav [data-app="3"]')!
  const origin=bin.getBoundingClientRect()
  items.forEach((id,i)=>{
   const item=document.createElement('img')
   item.className='litter'
   item.alt=''
   item.src=source(id)
   item.style.left=(12+(i*29)%65)+'%'
   item.style.bottom=(5+(i%3)*16)+'%'
   desktop.append(item)
   const r=item.getBoundingClientRect()
   if(!reduced.matches)item.animate([{transform:'translate('+(origin.x-r.x)+'px,'+(origin.y-r.y)+'px) scale(.1)'},{transform:'rotate(360deg)'}],{duration:570,delay:i*90,fill:'backwards'})
   window.setTimeout(()=>item.remove(),4300)
  })
  say(bin,'You said empty. You didn’t say where.')
 }
 function minimize(task:HTMLElement){
  if(tiny)return
  tiny=true
  say(task,'Smaller?')
  if(!reduced.matches)task.animate([{scale:'1'},{scale:'.24',offset:.28},{scale:'.24',offset:.7},{scale:'1'}],1200)
 }
 function reset(){
  clear()
  positions.clear()
  ours=standards=tiny=admin=false
  clockUntil=0
  desktop.querySelector('nav')?.classList.remove('no-gravity')
  rename('My Computer')
  desktop.querySelectorAll('.dropped-x,.litter').forEach(el=>el.remove())
  start.lastChild!.textContent='Start'
 }
 return {opened,comic,beauty,closed,time,minimize,clear,reset,spill,
  clockBusy:()=>performance.now()<clockUntil,
  fish:()=>{if(admin)change(3);else comic('fish')},
  sound:(el:HTMLElement,muted:boolean)=>say(el,muted?'I CAN STILL TYPE.':'As I was saying—'),
  menu:(open:boolean)=>{start.lastChild!.textContent=open?'Stop':'Start'},
  escape(){
   clear()
   desktop.querySelectorAll('.dropped-x,.litter').forEach(el=>el.remove())
   const page=document.querySelector('.beauty')
   page?.parentElement?.querySelector('header')?.focus()
   page?.remove()
  }}
}

export function showDavid(w:HTMLElement,standards:boolean,onLower:()=>void){
  const old=w.querySelector('.beauty')
  if(old){old.remove();return}
  if(!w.classList.contains('max'))return
  const page=document.createElement('section')
  page.className='beauty'
  page.innerHTML=`
   <div class="beauty-sun"></div><b>FATAL<br>BEAUTY</b>
   <img src="./head.webp" alt="David">
   <div class="standard">BEAUTY STANDARDS</div>
   <div class="you">↖ YOU</div>
   <div class="david-line" role="status"></div>
   <div class="beauty-actions"><button>Lower standards</button><button>Back to work</button></div>`
  w.append(page)
  const line=page.querySelector<HTMLElement>('.david-line')!
  const [lower,back]=page.querySelectorAll('button')
  line.textContent=standards?'Oh. You again.':'You said maximise. I assumed you meant me.'
  lower.onclick=()=>{
   onLower()
   page.classList.add('lowered')
   line.textContent='There. You qualify.'
   lower.hidden=true
   back.focus({preventScroll:true})
  }
  back.onclick=()=>{page.remove();w.querySelector('header')?.focus()}
  lower.focus({preventScroll:true})
 }

import type {Personality} from './personality'
import './diva.css'

export type DivaTool='calculator'|'paint'|'notepad'|'terminal'|'documents'

// A scheme owns only its props. The underlying application never moves or loses input.
export function diva(state:Personality,say:(line:string)=>void,refresh:()=>void){
 let scene:HTMLElement|undefined,kind='',anchor:HTMLElement|undefined
 let next=Date.now()+11000+Math.random()*6000,phase=0,deadline=0,held=false
 let callback='',origin='',previous=''
 const active=()=>[...document.querySelectorAll<HTMLElement>('#windows article:not([hidden])')]
  .sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex))[0]
 const teased=new WeakSet<HTMLElement>()
 let lastTease=0
 document.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse'||state.cooperative||Date.now()-lastTease<18000||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const b=(e.target as Element).closest<HTMLElement>('.ransom button,.giant-four button,.evidence,.apples button,.petition button')
  if(!b||teased.has(b)||b.contains(e.relatedTarget as Node|null))return
  teased.add(b);lastTease=Date.now()
  const direction=b.getBoundingClientRect().left>55?-38:26
  b.animate([{translate:'0'},{translate:direction+'px',offset:.18},{translate:direction+'px',offset:.65},{translate:'0'}],720)
  const caption=b.querySelector('small')
  if(caption){
   const original=caption.textContent
   caption.textContent='Ha! I’ll hold still.'
   setTimeout(()=>caption.textContent=original,1300)
  }else say('Ha! All right. I’ll hold still.')
 })
 function pause(){next=Math.max(next,Date.now()+2200)}
 document.addEventListener('keydown',pause)
 document.addEventListener('input',pause)
 document.addEventListener('pointerdown',()=>{held=true;pause()})
 for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,()=>{held=false;pause()})
 function close(cancel=true){
  if(cancel&&kind)state.cancelScheme(kind,Date.now())
  document.querySelector('.travelling-token')?.remove()
  scene?.remove();scene=undefined
  anchor?.classList.remove('borrowed-key');anchor=undefined
  kind=''
 }
 function resolve(caught:boolean){
  if(!scene)return
  const line=state.finishScheme(kind,caught,Date.now())
  close(false);refresh();say(line)
 }
 function react(tool:DivaTool,action=''){
  pause()
  if(state.cooperative)return
  if(scene&&!(kind==='theft'&&action==='='))close()
  if(action==='save')say(state.saved())
  if(tool==='calculator'&&scene&&kind==='theft'&&action==='=')resolve(true)
 }
 function remember(key:string){
  const line:Record<string,string>={
   eyes:'Apparently looking is a crime now. I’ve retained one eyewitness.',
   invoice:'Calculator has found a barrister. Summons No. 50 is in My Documents.',
   folder:'I’ve renamed my objection. It’s called “Fine”.',
   reject:'I’ve changed my appearance. Have a look at Portrait in Control Panel.',
   catch:'My Dignity.exe is still in the bin. In case you were looking for yours.'}
  if(Object.hasOwn(line,key)){callback=line[key];origin=active()?.id||''}
 }
 function tick(now:number){
  const w=active(),id=w?.id||''
  if(state.cooperative){close();callback='';return}
  if(scene&&w?.querySelector('.antic:not([hidden]),.paint-challenge:not([hidden]),.beauty,.fugitive'))close()
  if(scene&&((!state.vain&&['mirror','election'].includes(kind))||id!==previous)){close();return}
  if(document.hidden||held||document.querySelector('dialog[open],aside:not([hidden])'))return
  if(scene){
   if(now>=deadline&&!scene.contains(document.activeElement)){resolve(false);return}
   if(now>=phase&&!scene.classList.contains('caught')){
    scene.classList.add('caught')
    scene.querySelector('strong')!.textContent=kind==='complaint'?'Exhibit A. Me, suffering.':kind==='theft'?'I found this loose.':kind==='mirror'?'A touch to the left. Perfect.':'Elected by a landslide.'
   }
   return
  }
  if(now<next||!w||w.querySelector('[data-drawing]')||w.querySelector('.antic:not([hidden]),.paint-challenge:not([hidden]),.beauty,.fugitive,.proofreader,.model:not([hidden])')||
   document.querySelector('.review-request,.relapse,.theatrics,.notice:not([hidden])'))return
  next=now+10000+Math.random()*11000
  if(callback&&id!==origin){
   if(!(callback.includes('Dignity')&&state.files.get('My Dignity.exe')!=='bin')&&!(state.verdict&&callback.includes('Summons'))&&(state.vain||!callback.includes('Portrait')))say(callback)
   callback='';return
  }
  const plan=state.plan(id,now,false)
  if(!plan)return
  kind=plan;previous=id
  const complaint=kind==='complaint',theft=kind==='theft'
  scene=document.createElement('section')
  scene.className='scheme raised '+kind
  scene.ariaLabel='BRAT.OS side activity'
  scene.innerHTML='<div class="scheme-title"><span></span><button aria-label="Dismiss activity">×</button></div>'+
   '<button class="evidence"><span class="theatre" aria-hidden="true"><img class="subject"><img class="fingers" src="./hand.webp"><i></i></span><strong></strong><small></small></button>'
  scene.querySelector('.scheme-title span')!.textContent=complaint?'Formal Complaint.txt':theft?'Key maintenance':kind==='mirror'?'Official portrait':'Employee of the Month'
  scene.querySelector<HTMLImageElement>('.subject')!.src=complaint?'./printer.webp':theft?'./eye.webp':'./head.webp'
  scene.querySelector('strong')!.textContent=complaint?'Dear Me, it’s happened again.':theft?'Hold still…':kind==='mirror'?'Just checking the frame.':'Nominations closed. Quickly.'
  scene.querySelector('small')!.textContent=complaint?'Read over her shoulder':theft?'Take it back':'Confiscate crown'
  scene.querySelector('button')!.onclick=()=>resolve(false)
  scene.querySelector<HTMLButtonElement>('.evidence')!.onclick=()=>resolve(true)
  if(theft){
   anchor=w.querySelector<HTMLElement>('[data-key="="]')??undefined
   anchor?.classList.add('borrowed-key')
  }
  const signature=document.createElement('b')
  signature.textContent=state.sender
  scene.querySelector('.theatre')!.after(signature)
  scene.querySelector<HTMLElement>('i')!.style.setProperty('--crown','url("./crown.webp")')
  document.body.append(scene)
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const prop=scene.querySelector<HTMLElement>('i')!
   const source=anchor??(complaint?document.querySelector('nav [data-app="1"]'):null)
   if(source){
    const from=source.getBoundingClientRect(),to=prop.getBoundingClientRect()
    const token=prop.cloneNode(true) as HTMLElement
    token.className='prop travelling-token'
    token.textContent=theft?'=':'✎'
    Object.assign(token.style,{left:from.left+'px',top:from.top+'px'})
    document.body.append(token)
    const dx=to.left-from.left,dy=to.top-from.top
    const trip=token.animate([{translate:'0 0'},{translate:'0 -9px',offset:.19},{translate:'0 0',offset:.35},{translate:dx+'px '+dy+'px',rotate:'360deg'}],1150)
    trip.onfinish=()=>token.remove()
   }
  }
  phase=now+3600;deadline=now+11000
 }
 return {react,close,tick,remember,active:()=>!!scene,dismiss(){if(!scene)return false;resolve(false);return true}}
}

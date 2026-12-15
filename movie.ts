import {cues,duration} from './movie-cues'
import './movie.css'

// Keep the visitor's DOM, object positions, text edits and collection in their original document.
export function movie(trigger:HTMLElement){
 const player=document.createElement('dialog')
 player.id='cinema'
 player.ariaLabel='CTRL+ART+DEL · 35 second desktop demonstration'
 player.innerHTML='<iframe title="Desktop demonstration" tabindex="-1" inert></iframe><div><span role="status">Loading…</span><button autofocus>■ Stop Movie</button></div>'
 const frame=player.querySelector('iframe')!
 const status=player.querySelector('span')!
 const stop=player.querySelector('button')!
 let timeout=window.setTimeout(()=>{status.textContent='Unable to load movie'},15000)
 function finish(){
  if(!player.isConnected)return
  clearTimeout(timeout)
  player.close()
  player.remove()
  const origin=trigger.getClientRects().length?trigger:document.getElementById('start')
  origin?.focus({preventScroll:true})
 }
 stop.onclick=e=>{e.stopPropagation();finish()}
 player.oncancel=e=>{e.preventDefault();finish()}
 frame.addEventListener('movie-stop',finish)
 frame.addEventListener('movie-ready',()=>{
  clearTimeout(timeout)
  status.textContent='My Computer'
  player.classList.add('rolling')
  timeout=window.setTimeout(finish,duration)
 },{once:true})
 frame.addEventListener('movie-caption',event=>{
  status.textContent=(event as CustomEvent<string>).detail
 })
 frame.addEventListener('movie-error',()=>{
  status.textContent='Movie interrupted'
  player.classList.remove('rolling')
 })
 frame.src='./?preview=cinema'
 document.body.append(player)
 player.showModal()
}

export function project(escapeFish:(x:number,y:number)=>boolean){
 if(!window.frameElement)return
 const frame=window.frameElement
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 const cursor=document.createElement('div')
 cursor.className='film-pointer'
 cursor.ariaHidden='true'
 document.body.append(cursor)
 const find=(selector:string)=>{
  const el=document.querySelector<HTMLElement>(selector)
  if(!el)throw new Error('Missing movie control: '+selector)
  return el
 }
 function centre(el:HTMLElement){
  const r=el.getBoundingClientRect()
  return {x:r.left+r.width/2,y:r.top+r.height/2}
 }
 function aim(el:HTMLElement){
  const {x,y}=centre(el)
  cursor.style.left=x+'px'
  cursor.style.top=y+'px'
 }
 function perform(action:string){
  if(action==='carry'){
   const fish=find('.resident.fish')
   const start=centre(fish)
   const bin=find('nav [data-app="3"]')
   const end=centre(bin)
   aim(bin)
   if(!still)fish.animate([{transform:'none'},{transform:'translate('+(end.x-start.x)+'px,'+(end.y-start.y)+'px)'}],
    {duration:1000,easing:'ease-in-out',fill:'forwards',id:'carry'})
  }else if(action==='escape'){
   const bin=centre(find('nav [data-app="3"]'))
   find('.resident.fish').getAnimations().find(a=>a.id==='carry')?.cancel()
   escapeFish(bin.x,bin.y)
  }else if(action==='overlap'){
   const bar=find('#a1 header')
   const other=find('#a0')
   // The title bar already implements keyboard movement and overlap detection.
   const before=centre(bar)
   const target=centre(other)
   const steps=Math.max(1,Math.round(Math.abs(before.x-target.x)/80))
   for(let i=0;i<steps;i++){
    bar.dispatchEvent(new KeyboardEvent('keydown',{key:before.x>=target.x?'ArrowLeft':'ArrowRight',bubbles:true}))
   }
   aim(bar)
  }else{
   const control=find(action)
   aim(control)
   if(!still)cursor.animate([{scale:'1'},{scale:'.6'},{scale:'1'}],{duration:220})
   control.click()
  }
 }
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();frame.dispatchEvent(new Event('movie-stop'))}
 },true)
 const targets:Record<string,string>={carry:'.resident.fish',escape:'nav [data-app="3"]',overlap:'#a1 header'}
 const captions:Record<string,string>={
  '#a1 [data-resident="fish"]':'Gerald leaves the tank',
  escape:'Gerald escapes the bin',
  overlap:'A witness at the blinds',
  '#a6 [data-drive="Defragment"]':'Defragmenting lunch',
  '.reclaim':'Slice 05 goes to the bin',
  '#a3 [data-do="next"]':'Slice 05 goes on display',
  'aside [data-do="shutdown"]':'The Final Exhibition'
 }
 const timers:number[]=[]
 function schedule(at:number,fn:()=>void){
  timers.push(window.setTimeout(()=>{
   try{fn()}catch(error){
    timers.forEach(clearTimeout)
    console.error(error)
    frame.dispatchEvent(new Event('movie-error'))
   }
  },at))
 }
 for(const [at,action] of cues){
  schedule(at-340,()=>{
   const target=find(targets[action]??action)
   target.scrollIntoView({block:'nearest',inline:'nearest'})
   aim(target)
  })
  schedule(at,()=>{
   perform(action)
   if(captions[action])frame.dispatchEvent(new CustomEvent('movie-caption',{detail:captions[action]}))
  })
 }
 frame.dispatchEvent(new Event('movie-ready'))
}

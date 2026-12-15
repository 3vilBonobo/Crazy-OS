import './ministry.css'

const still=matchMedia('(prefers-reduced-motion: reduce)')
const taskFor=new WeakMap<HTMLElement,HTMLButtonElement>()
const flights=new Map<HTMLElement,()=>void>()

// Animate a disposable print so the real controls stay usable during a rapid reversal.
export function compress(w:HTMLElement,task:HTMLButtonElement,hide:boolean){
 taskFor.set(w,task)
 flights.get(w)?.()
 w.hidden=false
 const box=w.getBoundingClientRect()
 const tray=task.parentElement!
 if(task.getBoundingClientRect().left<tray.getBoundingClientRect().left||task.getBoundingClientRect().right>tray.getBoundingClientRect().right)
  task.scrollIntoView({block:'nearest',inline:'nearest'})
 const target=task.getBoundingClientRect()
 w.hidden=hide
 task.classList.toggle('packed',hide)
 if(still.matches||!box.width)return
 const print=w.cloneNode(true) as HTMLElement
 print.hidden=false
 print.removeAttribute('id')
 print.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'))
 print.classList.remove('max')
 print.classList.add('paper-copy')
 print.inert=true
 Object.assign(print.style,{left:box.x+'px',top:box.y+'px',width:box.width+'px',height:box.height+'px',zIndex:'5'})
 document.body.append(print)
 if(!hide)w.style.opacity='0'
 const dx=target.x+target.width/2-box.x-box.width/2
 const dy=target.y+target.height/2-box.y-box.height/2
 const motion=print.animate([
  {transform:'none'},
  {transform:'translateY(12px) scale(1.04,.18) skewX(-14deg)',offset:.42},
  {transform:'translate('+dx+'px,'+dy+'px) scale('+target.width/box.width+','+target.height/box.height+')',opacity:.25}
 ],{duration:420,easing:'ease-in-out',direction:hide?'normal':'reverse'})
 function finish(){
  motion.onfinish=null
  motion.cancel()
  print.remove()
  w.style.opacity=''
  flights.delete(w)
 }
 flights.set(w,finish)
 motion.onfinish=finish
}
export function unpack(w:HTMLElement){
 const task=taskFor.get(w)
 if(task&&w.hidden)compress(w,task,false)
 else w.hidden=false
}

let spy:HTMLElement|undefined
let timer=0
export function clearSpy(){
 clearTimeout(timer)
 spy?.remove()
 spy=undefined
}
export function clearMinistry(){
 clearSpy()
 flights.forEach(finish=>finish())
}
export function leaveOverlap(){
 if(!spy)return
 spy.classList.add('caught')
 clearTimeout(timer)
 timer=window.setTimeout(clearSpy,1750)
}

// Keep the cutout inside the shared client area, below both title bars.
export function overlap(w:HTMLElement,rect:DOMRect){
 const others=Array.from(w.parentElement!.querySelectorAll<HTMLElement>('article:not([hidden])'))
  .filter(other=>other!==w).sort((a,b)=>Number(b.style.zIndex)-Number(a.style.zIndex))
 for(const other of others){
  const r=other.getBoundingClientRect()
  const x=Math.max(rect.left,r.left)+5
  const y=Math.max(rect.top,r.top)+42
  const width=Math.min(rect.right,r.right)-x-5
  const height=Math.min(rect.bottom,r.bottom)-y-5
  if(width<90||height<75)continue
  if(!spy){
   spy=document.createElement('div')
   spy.className='shared-office'
   spy.setAttribute('aria-hidden','true')
   spy.innerHTML='<img class="skyline" src="./plates/sky.webp" alt=""><img class="witness" src="./pigeon.webp" alt=""><div class="blinds"></div><b>PRIVATE</b>'
   document.querySelector('main')!.append(spy)
  }
  clearTimeout(timer)
  spy.classList.remove('caught')
  const opening=Math.min(90,Math.round(width/Math.min(rect.width,r.width)*115))
  Object.assign(spy.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'})
  spy.style.setProperty('--opening',opening+'%')
  spy.style.setProperty('--facing',rect.x<r.x?'1':'-1')
  return true
 }
 clearSpy()
 return false
}

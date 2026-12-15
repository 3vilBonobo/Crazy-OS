import {session} from './collection'
import {source} from './gallery'
import './residents.css'

type Resident='fish'|'flower'
const names={fish:'Gerald',flower:'Daisy'}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const binIcon=()=>document.querySelector<HTMLElement>('nav [data-app="3"]')
const clamp=(n:number,max:number)=>Math.max(0,Math.min(n,max))

export function residents(main:HTMLElement,discard:(id:Resident)=>void){
 const live=new Map<Resident,HTMLElement>()
 const status=document.createElement('span')
 status.className='spoken'
 status.role='status'
 main.append(status)
 let escaped=false
 function escapeFish(x:number,y:number){
  const el=live.get('fish')
  if(!el||escaped)return false
  escaped=true
  session.escaped=true
  session.remember('fish')
  dock(el,'fish')
  animate(el,x-el.offsetLeft,y-el.offsetTop)
  el.querySelector('span')!.textContent='Nice try.'
  status.textContent='Gerald escaped. Try again.'
  return true
 }
 function place(el:HTMLElement,x:number,y:number){
  el.style.left=clamp(x,main.clientWidth-el.offsetWidth)+'px'
  el.style.top=clamp(y,main.clientHeight-el.offsetHeight)+'px'
 }
 function animate(el:HTMLElement,x:number,y:number){
  if(reduced.matches)return
  el.animate([{transform:'translate('+x+'px,'+y+'px) scale(.25) rotate(-23deg)'},{transform:'translateY(-9px) rotate(6deg)',offset:.8},{transform:'none'}],{duration:510,easing:'ease-out'})
 }
 function dock(el:HTMLElement,id:Resident){
  place(el,main.clientWidth-(id==='fish'?1:2)*(el.offsetWidth+6),main.clientHeight-el.offsetHeight-6)
 }
 function update(){
  for(const folder of main.querySelectorAll<HTMLElement>('#a1 [data-resident]')){
   const id=folder.dataset.resident as Resident
   folder.querySelector('small')?.remove()
   if(live.has(id))folder.insertAdjacentHTML('beforeend','<small>Find '+names[id]+'</small>')
  }
  for(const [id,el] of live){
   if(live.size===1){
    el.classList.remove('dressed')
    el.querySelector('.costume')?.remove()
    el.querySelector('span')!.textContent=names[id]
   }
   const action=el.querySelector('button')!
   action.ariaLabel=live.size===2?'Swap costumes with '+names[id==='fish'?'flower':'fish']:id==='fish'?'Flip Gerald':'Spin Daisy'
   action.title=action.ariaLabel+' · Drag or use arrow keys'
  }
 }
 function release(id:Resident,from:HTMLElement){
  session.remember(id)
  const origin=from.getBoundingClientRect()
  const existing=live.get(id)
  if(existing){
   live.forEach(dock)
   existing.querySelector('button')!.focus()
   animate(existing,0,-36)
   return
  }
  const el=document.createElement('div')
  el.className='resident '+id
  el.innerHTML='<button class="portrait"><img draggable="false" alt="" src="'+source(id)+'"><span>'+names[id]+'</span></button><button class="send" aria-label="Send '+names[id]+' to Recycle Bin">Bin</button>'
  main.append(el)
  live.set(id,el)
  dock(el,id)
  const other=live.get(id==='fish'?'flower':'fish')
  if(other&&Math.abs(el.offsetLeft-other.offsetLeft)<el.offsetWidth&&Math.abs(el.offsetTop-other.offsetTop)<el.offsetHeight)live.forEach(dock)
  update()
  const [face,send]=el.querySelectorAll('button')
  face.focus({preventScroll:true})
  status.textContent=names[id]+' is on the desktop. Drag or use arrow keys. '+face.ariaLabel+'.'
  animate(el,origin.x+origin.width/2-el.offsetLeft-el.offsetWidth/2,origin.y-el.offsetTop)
  function remove(){
   const bin=document.querySelector<HTMLElement>('#a3:not([hidden]) header')??binIcon()
   if(bin&&!reduced.matches&&!el.classList.contains('carried')){
    const from=el.getBoundingClientRect(),to=bin.getBoundingClientRect()
    const copy=face.querySelector('img')!.cloneNode() as HTMLImageElement
    copy.alt=''
    Object.assign(copy.style,{position:'fixed',pointerEvents:'none',objectFit:'contain',zIndex:'3',
     left:from.x+'px',top:from.y+'px',width:from.width+'px',height:from.height+'px'})
    main.append(copy)
    const dx=to.x+to.width/2-from.x-from.width/2,dy=to.y+to.height/2-from.y-from.height/2
    const flight=copy.animate([{transform:'none'},{transform:'translate('+dx+'px,'+dy+'px) rotate(110deg) scale(.08)'}],{duration:380,easing:'ease-in'})
    flight.onfinish=()=>copy.remove()
   }
   live.delete(id)
   el.remove()
   update()
   discard(id)
   status.textContent=names[id]+' moved to Recycle Bin.'
   binIcon()?.focus()
  }
  send.onclick=remove
  function play(){
   if(live.size===1){el.classList.toggle('turned');return}
   for(const [key,item] of live){
    const other=key==='fish'?'flower':'fish'
    const dressed=item.classList.toggle('dressed')
    item.querySelector('.costume')?.remove()
    if(dressed)item.querySelector('button')!.insertAdjacentHTML('beforeend','<img draggable="false" class="costume" alt="" src="'+source(other)+'">')
    animate(item,0,-18)
    item.querySelector('span')!.textContent=dressed?(key==='fish'?'Florist':'Aquarium'):names[key]
   }
   status.textContent=el.classList.contains('dressed')?'Gerald wears a daisy. Daisy grows a fish.':'Costumes returned.'
  }
  face.onkeydown=e=>{
   if(e.key==='Delete'){remove();return}
   if(!e.key.startsWith('Arrow'))return
   e.preventDefault()
   place(el,el.offsetLeft+(e.key==='ArrowLeft'?-16:e.key==='ArrowRight'?16:0),el.offsetTop+(e.key==='ArrowUp'?-16:e.key==='ArrowDown'?16:0))
  }
  let moved=false
  face.onclick=e=>{if(!moved||!e.detail)play()}
  face.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   moved=false
   face.setPointerCapture(e.pointerId)
   const x=el.offsetLeft,y=el.offsetTop
   el.classList.add('carried')
   face.onpointermove=p=>{
    const dx=p.clientX-e.clientX,dy=p.clientY-e.clientY
    if(Math.hypot(dx,dy)>5)moved=true
    if(moved)place(el,x+dx,y+dy)
   }
   face.onlostpointercapture=()=>{
    face.onpointerup=null
    face.onpointermove=null
    el.classList.remove('carried')
   }
   face.onpointerup=p=>{
    if(!moved)return
    const target=document.elementsFromPoint(p.clientX,p.clientY).find(n=>!el.contains(n))
    if(target?.closest('nav [data-app="3"],#a3')){
     if(id!=='fish'||!escapeFish(p.clientX,p.clientY))remove()
    }else if(target?.closest('.resident')){
     play()
     dock(el,id)
     const other=id==='fish'?'flower':'fish'
     dock(live.get(other)!,other)
    }
   }
  }
 }
 window.addEventListener('resize',()=>live.forEach(dock))
 return {release,update,escapeFish,reset(){
  live.forEach(el=>el.remove())
  live.clear()
  escaped=false
  status.textContent=''
 }}
}

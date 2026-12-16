import type {Personality} from './personality'
import './warfare.css'

// One short performance at a time. Cancelling always returns the borrowed window.
export function warfare(state:Personality,say:(line:string)=>void){
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 let stage:HTMLElement|undefined,borrowed:HTMLElement|undefined
 let deadline=0,next=Date.now()+4200,shown=false,tugged=false,split=false
 let reaction='',lastInput=0,held=false
 const audience=()=>!document.hidden&&!state.cooperative&&!document.querySelector('dialog[open],aside:not([hidden]),.scheme,.review-request,.relapse,article:not([hidden]) :is(.antic:not([hidden]),.paint-challenge:not([hidden]),.beauty,.fugitive,[data-drawing])')
 document.addEventListener('pointerdown',()=>{held=true})
 for(const event of ['pointerup','pointercancel','blur'])window.addEventListener(event,()=>{held=false;lastInput=Date.now()})
 document.addEventListener('keydown',()=>lastInput=Date.now())
 function clear(){
  const had=!!stage
  stage?.remove();stage=undefined
  if(borrowed){borrowed.classList.remove('kidnapped');borrowed=undefined}
  if(had)next=Date.now()+9500
  return had
 }
 window.addEventListener('resize',clear)
 function end(line:string){
  clear()
  if(!state.cooperative)say(line)
 }
 function release(){
  if(!borrowed||!stage||still.matches)return
  const r=stage.getBoundingClientRect()
  const hand=document.createElement('img')
  hand.src='./hand.webp';hand.alt='';hand.className='prop retreating'
  Object.assign(hand.style,{left:r.left+'px',top:r.top+'px'})
  document.body.append(hand)
  hand.animate([{rotate:'150deg'},{translate:'-14px 8px',rotate:'174deg',offset:.27},{translate:'85px -150px',rotate:'80deg',opacity:0}],510).onfinish=()=>hand.remove()
 }
 function grab(w:HTMLElement){
  if(tugged||stage||state.cooperative||w.classList.contains('max'))return
  tugged=true;borrowed=w
  stage=document.createElement('button')
  stage.className='grip';stage.ariaLabel='Take back window'
  stage.innerHTML='<img src="./hand.webp" alt=""><b>Mine.</b>'
  stage.onclick=()=>{release();end('I was straightening it. You’ve made it straight the other way.')}
  w.querySelector('header')!.append(stage)
  const dx=Math.min(146,Math.max(0,w.offsetLeft-9))
  const dy=Math.min(90,Math.max(0,w.offsetTop-8))
  w.style.setProperty('--haul',dx>45?dx+'px 0':'0 '+dy+'px')
  w.classList.add('kidnapped')
  deadline=Date.now()+6500
 }
 function resist(w:HTMLElement){
  if(w!==borrowed)return
  const r=w.getBoundingClientRect()
  release()
  clear()
  w.style.left=r.left+'px';w.style.top=r.top+'px'
  if(!still.matches)w.animate([{translate:'0'},{translate:'10px 4px',offset:.35},{translate:'0'}],310)
  say('Oh. You pull back. Interesting.')
 }
 function show(w:HTMLElement,reason:string){
  const box=document.createElement('section')
  stage=box;box.className='intruder raised';box.ariaLabel='Uninvited picture'
  const r=w.getBoundingClientRect()
  const tiny=innerWidth<620
  const title=reason==='reject'?'Completely_Fine.bmp':reason==='praise'?'Modest.bmp':reason==='mute'?'Silent.bmp':'Innocent.bmp'
  const caption=reason==='reject'?'I HAD OTHER PLANS ANYWAY':reason==='praise'?'OH, STOP.  GO ON.':reason==='mute'?'ᴀᴀᴀᴀᴀᴀᴀᴀ':w.id==='a11'?'SHOW YOUR WORKING':w.id==='a9'?'I CAN READ UPSIDE DOWN':'I WAS NEVER HERE'
  box.innerHTML='<div class="picture-bar">'+title+'<button aria-label="Catch runaway X">×</button></div><button class="print" aria-label="Catch the picture"><img class="bust" src="./head.webp" alt=""><img class="accessory" alt=""><b></b></button><button class="quit-picture">Dismiss now</button>'
  box.querySelector<HTMLImageElement>('.accessory')!.src='./'+(reason==='mute'?'lips':reason==='praise'?'crown':reason==='reject'?'hand':'shades')+'.webp'
  box.querySelector('b')!.textContent=caption
  box.dataset.reason=reason
  document.body.append(box)
  const x=Math.max(4,innerWidth-box.offsetWidth-12)
  const y=Math.max(4,innerHeight-box.offsetHeight-60)
  box.style.left=x+'px';box.style.top=Math.min(y,Math.max(5,r.top+58))+'px'
  deadline=Date.now()+14500
  const exit=box.querySelector<HTMLButtonElement>('.quit-picture')!
  exit.onclick=clear
  const cross=box.querySelector<HTMLButtonElement>('.picture-bar button')!
  let tries=0
  function catchIt(){
   if(!stage||stage!==box)return
   if(reason&&tries===0){
    tries=2;box.classList.add('scandal')
    box.querySelector('b')!.textContent='WOW.'
    box.querySelector<HTMLImageElement>('.accessory')!.src='./eye.webp'
    return
   }
   if(!split&&tries>=2&&!reason){
    split=true
    box.className='intruder twins'
    box.replaceChildren()
    for(const word of ['Actually…','Furthermore…']){
     const b=document.createElement('button')
     b.innerHTML='<img src="./eye.webp" alt=""><span>'+word+'</span> ×'
     b.onclick=()=>{
      b.remove()
      const other=box.querySelector('.twins span')
      if(other){other.textContent='I won.';box.querySelector('button')?.focus()}
      else end('Fine.')
     }
     box.append(b)
    }
    box.append(exit);deadline=Date.now()+6800;return
   }
   if(!still.matches)box.animate([{scale:'1'},{scale:'1.03',offset:.65},{scale:'0',rotate:'-19deg'}],750)
   deadline=Date.now()+(still.matches?0:750)
   box.classList.add('surrender')
  }
  cross.onclick=()=>{
   if(reason||tries>=2){catchIt();return}
   tries++
   if(tries===1){
    cross.style.marginLeft='0';box.classList.add('duck')
    box.querySelector('b')!.textContent='MISSED.'
   }else{
    box.style.left=Math.max(4,Math.min(x,r.left-box.offsetWidth*.44))+'px'
    box.style.top=(tiny?y:Math.min(y,r.bottom-box.offsetHeight*.8))+'px'
    box.classList.add('hiding')
    if(!still.matches)box.querySelector('.print')!.animate([{clipPath:'inset(0)'},{clipPath:'inset(0 60% 0 0)',offset:.55},{clipPath:'inset(0)'}],850)
    box.querySelector('b')!.textContent='SHH.'
   }
  }
  box.querySelector<HTMLButtonElement>('.print')!.onclick=catchIt
 }
 function tick(now:number){
  if(state.cooperative){clear();reaction='';return}
  if(stage){
   if(now>=deadline&&borrowed)release()
   if(now>=deadline||!stage.isConnected||borrowed?.hidden||!audience())clear()
   return
  }
  if((shown&&!reaction)||!state.vain||now<next||held||now-lastInput<1450||!audience())return
  const top=[...document.querySelectorAll<HTMLElement>('#windows article:not([hidden])')].sort((a,b)=>+b.style.zIndex-+a.style.zIndex)[0]
  if(!top||top.id==='a8')return
  show(top,reaction)
  if(!reaction)shown=true
  reaction=''
 }
 return {grab,resist,clear,tick,active:()=>!!stage,react(key:string){
  if(!state.cooperative&&state.vain&&['reject','praise','mute'].includes(key)){
   reaction=key;next=Math.max(next,Date.now()+2800)
  }
 }}
}

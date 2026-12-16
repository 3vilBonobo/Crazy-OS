import type {Personality,Memory} from './personality'
import './keepsakes.css'

const clock=new Intl.DateTimeFormat(undefined,{hour:'2-digit',minute:'2-digit',hour12:false})

export function keepsakes(state:Personality,render:()=>void){
 const desk=document.querySelector('main')!
 const disguise=document.createElement('div')
 disguise.className='disguise'
 disguise.ariaHidden='true'
 disguise.innerHTML='<img src="./head.webp" alt=""><svg viewBox="0 0 120 32" aria-hidden="true"><path d="M60 14Q44 -4 26 15T1 7Q5 40 60 23Q115 40 119 7Q112 29 94 15T60 14Z"/></svg>'
 desk.prepend(disguise)
 function refresh(){
  disguise.hidden=!(state.vain&&state.rejected&&state.paper==='Portrait'&&!state.cooperative)
  if(state.cooperative)document.querySelectorAll('.theatrics').forEach(el=>el.remove())
 }
 refresh()
 function act(name:string,html:string,ms=2700,parent:HTMLElement=document.body){
  const el=document.createElement('div')
  el.className='theatrics '+name
  el.ariaHidden='true'
  el.innerHTML=html
  parent.append(el)
  setTimeout(()=>el.remove(),ms)
 }
 function sign(){
  if(state.quiet()||state.silences<2)return
  act('picket','<span>I AM BEING<br>QUIET.</span><img src="./hand.webp" alt="">',3100)
 }
 function perform(key:Memory){
  if(state.cooperative||document.querySelector('dialog[open]'))return
  if(key==='reject'||key==='standards')faint()
  if(state.vain&&key==='praise'&&state.encounter('parade')){
   const pieces=Array.from({length:24},(_,i)=>`<i style="left:${(i*37)%100}%;--n:${i%7}"></i>`).join('')
   act('parade',pieces+'<div><img src="./head.webp" alt=""><img src="./crown.webp" alt=""></div>')
  }
  if(key==='claim'&&state.negotiating===false&&document.querySelector('#a7:not([hidden])')&&state.encounter('protest')){
   act('picket','<span>DOWN WITH<br>MANAGEMENT</span><img src="./hand.webp" alt="">')
  }
 }
 function faint(){
  if(state.encounter('faint'))act('swoon','<img src="./head.webp" alt=""><strong>Oh.</strong>')
 }
 function watch(w:HTMLElement){
  if(state.temperament==='intrigued'&&state.encounter('watching')){
   act('snoop','<img src="./eye.webp" alt=""><img src="./eye.webp" alt="">',2300,w)
  }
 }
 function open(index:number){
  const title=state.documents[index]
  if(!title)return
  const dialog=document.createElement('dialog')
  dialog.className='raised keepsake'
  dialog.ariaLabel=title
  dialog.innerHTML=`<header>${title}<button aria-label="Close document">×</button></header><section></section>`
  const paper=dialog.querySelector('section')!
  const close=dialog.querySelector('button')!
  close.onclick=()=>dialog.close()
  dialog.onclose=()=>{
   dialog.remove()
   document.querySelector<HTMLElement>('#a1 [data-id="builtin:'+index+'"]')?.focus()
  }
  if(index===0){
   const lines=state.diary.slice().reverse()
   paper.className='journal'
   paper.innerHTML=`<h2>${state.sender} · Private. Especially you.</h2><p>${state.reflection}</p>
    ${lines.map(entry=>`<div><time>${clock.format(entry.time)}</time><span>${entry.line}</span></div>`).join('')}`
   if(lines.length&&!state.cooperative&&!state.seen.has('diary')){
    state.seen.add('diary')
    const hand=document.createElement('button')
    hand.className='cover-entry'
    hand.innerHTML='<img src="./hand.webp" alt=""><span>Move hand</span>'
    let moved=false
    hand.onclick=()=>{
     const second=paper.querySelectorAll('div')[1]
     if(!moved&&second){moved=true;second.append(hand);hand.querySelector('span')!.textContent='Both hands off';hand.focus();return}
     hand.remove();close.focus()
     paper.querySelector('p')!.textContent='Fine. Enjoy your little biography.'
    }
    paper.querySelector('div')!.append(hand)
    setTimeout(()=>hand.remove(),5000)
   }
   state.remember('read')
  }else if(index===1){
   paper.className='certificate'
   paper.innerHTML=`<small>BRAT.OS · OFFICE OF MINOR DEFEATS</small><h2>Temporarily Correct</h2>
    <p>It is reluctantly certified that you ${state.victories.slice(0,2).join(' and ')}.</p>
    <b>Signed under considerable emotional pressure</b>
    <div class="seal">${state.identity}</div>
    <p role="status">${state.conceded?'One minute of cooperation awarded.':state.victories.length<2?'One more victory and I’ll behave for a minute. Try catching my close button or renaming FINAL.':''}</p>`
   if(!state.conceded&&state.victories.length>=2&&!state.cooperative){
    const truce=document.createElement('button')
    truce.textContent='Enforce one minute of cooperation'
    truce.onclick=()=>{
     paper.querySelector('[role=status]')!.textContent=state.terminal('terms')
     truce.remove()
     close.focus()
     render()
    }
    paper.append(truce)
   }
  }else{
   paper.className='summons'
   paper.innerHTML=`<small>SMALL CLAIMS · EXCEEDINGLY SMALL</small>
    <h2>Calculator v. You</h2><p>Charge • disputing a £50 fee for being right.</p>
    <div>Original invoice <b>VOID</b></div><div>Fee for voiding invoice <b>£50</b></div>
    <p role="status">${state.verdict||'How do you plead?'}</p>`
   if(!state.verdict){
    const actions=document.createElement('div')
    actions.className='hearing'
    actions.innerHTML='<button>That’s the same bill!</button><button>Pardon Calculator</button>'
    actions.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
     paper.querySelector('[role=status]')!.textContent=state.resolveCase(i===0)
     actions.remove()
     close.focus()
    })
    paper.append(actions)
   }
  }
  document.body.append(dialog)
  dialog.showModal()
 }
 state.onMemory=key=>queueMicrotask(()=>{render();perform(key)})
 return {open,refresh,watch,sign,faint}
}

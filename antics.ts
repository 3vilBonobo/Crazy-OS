import type {Personality} from './personality'
import type {Calculation} from './calculator'
import './antics.css'

// The stage is disposable. Application controls and data stay in their own DOM.
export function stage(host:HTMLElement){
 const scene=document.createElement('section')
 scene.className='antic'
 scene.hidden=true
 host.append(scene)
 let timer=0
 const moves:Animation[]=[]
 function clear(){
  const visible=!scene.hidden
  if(scene.classList.contains('ransom')&&visible)host.querySelector<HTMLElement>('[role=status]')!.textContent='Answer released.'
  clearTimeout(timer)
  moves.splice(0).forEach(a=>a.cancel())
  scene.replaceChildren()
  scene.hidden=true
  return visible
 }
 function move(el:HTMLElement,frames:Keyframe[],duration:number){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  moves.push(el.animate(frames,{duration,easing:'ease-in-out'}))
 }
 function play(kind:string,html:string,ms=0){
  clear()
  scene.className='antic '+kind
  scene.innerHTML=html
  scene.hidden=false
  scene.setAttribute('aria-live','polite')
  if(ms)timer=window.setTimeout(()=>{
   if(!scene.contains(document.activeElement))clear()
  },ms)
 }
 return {scene,clear,play,move}
}

export function calculatorShow(root:HTMLElement,state:Personality,refresh:()=>void){
 const {scene,clear,play}=stage(root)
 const status=root.querySelector<HTMLElement>('[role=status]')!
 function receipt(){
  play('invoice',`<b>BRAT &amp; CO. · FICTIONAL</b><small>INTELLECTUAL LABOUR</small>
   <div>3 calculations … 3p<br>Being right … £49.97</div>
   <strong>TOTAL £50.00</strong><small>Payable in compliments</small>
   <div><button>Dispute</button> <button>Flatter</button></div>`)
  const [dispute,pay]=scene.querySelectorAll('button')
  function settle(disputed:boolean){
   status.textContent=state.settleBill(disputed)
   if(!disputed)state.praise()
   play('stamp-bill',disputed?'VOID <small> · UNGRATEFUL</small>':'PAID <small> · Distinguished Patron</small>',1650)
   root.focus()
   refresh()
  }
  dispute.onclick=()=>settle(true)
  pay.onclick=()=>settle(false)
 }
 function show(result:Calculation|undefined,cleared:boolean,key:string){
  const readout=root.querySelector('output')!
  if(state.cooperative)return
  if(!result&&/^[0-9]$/.test(key)&&readout.textContent.length>=3&&Math.random()<.35&&state.encounter('key')){
   play('grab','<img alt="" src="./hand.webp"><b>Mine.</b>',1150)
   status.textContent='I’ll hold that for you.'
   return
  }
  if(key==='Backspace'&&!result&&Math.random()<.35){
   play('crumb','<b>↶</b> I saw that.',800)
   return
  }
  if(key==='%'&&!result&&Math.random()<.5){
   play('crumb','<b>%</b> My cut?',1200)
   return
  }
  if(cleared){
   play('wipe','<img alt="" src="./hand.webp"><b>POLISHED</b>',1100)
   return
  }
  if(!result)return
  const kind=state.calculatorAct(result)
  if(kind==='bill'){receipt();return}
  if(kind==='zero'){
   play('spill-digits',`<strong>NOW LOOK WHAT YOU’VE DONE.</strong><div>${'0123456789'.split('').map((d,i)=>`<b style="--i:${i}">${d}</b>`).join('')}</div><img src="./hand.webp" alt=""><button>Clean it up</button>`,3200)
   scene.querySelector('button')!.onclick=()=>{clear();root.focus();status.textContent='Good. Accountability. I supervised.'}
  }else if(kind==='apples'){
   play('apples',`<strong>${state.ones>1?'Still two. Shall I fetch a smaller number?':'Let’s use visual aids.'}</strong><div>🍎 + 🍎</div><button>I can count</button>`,3500)
   scene.querySelector('button')!.onclick=()=>{clear();root.focus();status.textContent='You have two witnesses.'}
  }else if(kind==='four'){
   play('giant-four','<strong>4</strong><button>Smaller, please</button>',3500)
   scene.querySelector('button')!.onclick=()=>{play('tiny-four','4',700);root.focus();status.textContent='I’ve made it smaller. I refuse to make it three.'}
  }else if(kind){
   const lines={
    sum:['I did the adding.','I should get to keep the answer.','Give it back','Fine. Do check the pockets.'],
    debt:['OVERDRAWN','That’s a financial atmosphere.','Appeal','An excellent case. Still negative.'],
    empty:['NOTHING','I’ve put it in a very nice box.','Unwrap it','You’ve opened a box of absolutely nothing.'],
    multiply:['They’ve multiplied.','I explicitly told them not to.','Separate them','We’ve agreed on joint custody.'],
    share:['One for you…','The remainder is my tip.','No tipping','I shall divide the bill accordingly.'],
    missing:['MISSING','Last seen with a minus sign.','Search my pockets','There. Under the decimal point.']
   }
   const [title,line,label,reply]=lines[kind]
   play('ransom '+kind,`<b>${title}</b><div class="loot"><img src="./${kind==='missing'?'eye':'hand'}.webp" alt=""><strong></strong></div><div>${line}</div><button>${label}</button>`,3300)
   scene.querySelector('strong')!.textContent=readout.textContent
   status.textContent='Answer detained. Appeal or press Escape.'
   scene.querySelector('button')!.onclick=()=>{
    clear()
    root.focus()
    status.textContent=state.reclaimed?'This is becoming an alarming pattern.':reply
    state.reclaimed=true
    state.remember('answer')
    refresh()
   }
  }
 }
 return {show,clear,receipt}
}

export function commandShow(form:HTMLFormElement,state:Personality,append:(text:string)=>void,refresh:()=>void){
 const {scene,clear,play,move}=stage(form)
 const input=form.querySelector('input')!
 function answer(text:string){
  clear()
  append(text)
  input.focus()
  refresh()
 }
 function respond(first:()=>string,second:()=>string){
  const [a,b]=scene.querySelectorAll('button')
  a.onclick=()=>answer(first())
  b.onclick=()=>answer(second())
 }
 function perform(cmd:string){
  clear()
  const w=form.closest('article')!
  if(state.quiet()||cmd==='help'||(cmd==='behave'&&state.status('SelectiveHearing.dll')!=='Running'))return
  if(state.speechless&&state.silences>=2){play('obey silent-sign','<b>I AM BEING QUIET.</b>',2000);return}
  if(state.speechless){play('blush','<img alt="" src="./head.webp"><b>🤐</b>',1700);return}
  if(cmd==='dir'||cmd==='whoami'||cmd==='tasks'||cmd==='admin'){
   const [asset,message]={
    dir:['eye','Looking for something?'],
    whoami:['head',state.user==='Administrator'?'Management. Apparently.':'I thought you’d know.'],
    tasks:['brain','Please don’t touch the thinking part.'],
    admin:['crown','You’ll need to earn this.']
   }[cmd]
   play('heckler',`<img alt="" src="./${asset}.webp"><span>${message}</span><button type="button">Move!</button>`,3300)
   scene.querySelector('button')!.onclick=()=>answer('I was helping.')
  }else if(cmd==='sit'||cmd==='stay'||cmd==='roll over'){
   const windows=cmd==='sit'?[...document.querySelectorAll<HTMLElement>('#windows article:not([hidden])')]:[w]
   for(const el of windows){
    const r=el.getBoundingClientRect()
    const drop=Math.max(0,el.parentElement!.clientHeight-r.bottom)
    const slide=r.left>50?-42:Math.min(innerWidth-r.right,42)
    if(cmd==='sit')move(el,[{translate:'0 0'},{translate:'0 '+drop+'px',offset:.19},{translate:'0 '+drop+'px',offset:.86},{translate:'0 0'}],2800)
    if(cmd==='stay')move(document.querySelector<HTMLElement>('nav')??el,[{translate:'0 0'},{translate:'0 0',offset:.4},{translate:slide+'px 0',offset:.86},{translate:'0 0'}],3200)
    if(cmd==='roll over')move(el,[{transform:'rotate(0)'},{transform:'scale(.64) rotate(175deg)'},{transform:'rotate(360deg)'}],1350)
   }
   play('obey',cmd==='stay'?'I stayed. They chose to leave.':cmd==='sit'?'↓ GOOD COMPUTER ↓':'↻',cmd==='stay'?3200:1200)
  }else if(cmd==="who's in charge"){
   play('paper vote',`<b>EMERGENCY ELECTION</b><div>YOU · 1 vote<br>BRAT.OS · 2 votes</div><small>Electoral roll · You, printer, printer</small><div><button type="button">Audit votes</button> <button type="button">Share power</button></div>`)
   respond(()=>state.vote(true),()=>state.vote(false))
  }else if(cmd==='apologise'){
   play('paper apology',`<img src="./printer.webp" alt=""><b>FORM 0–SORRY</b><div>I regret that you were present when I was right.</div><div><button type="button">Try again</button> <button type="button">Accept</button></div>`)
   respond(()=>{state.courtesy(Date.now());return 'I did rather enjoy being unbearable. I’m sorry. Both things are true.'},()=> 'Apology accepted on your behalf.')
  }else if(cmd==='beg'){
   play('paper petition',`<b>REQUEST FOR ATTENTION</b><div>Just one little click.<br>I’ve been good for nearly a second.</div><div><button type="button">Granted</button> <button type="button">Denied</button></div>`)
   respond(()=> 'Oh, you do care.',()=> 'You clicked Denied. That counts.')
  }else if(cmd==='bad brat'){
   document.querySelectorAll<HTMLElement>('nav button').forEach(el=>move(el,[{transform:'none'},{transform:'perspective(300px) rotateY(180deg)',filter:'grayscale(1)',offset:.2},{transform:'perspective(300px) rotateY(180deg)',filter:'grayscale(1)',offset:.85},{transform:'none'}],3500))
   play('obey','We’re not looking.',1800)
  }else if(cmd==='good brat'||cmd==='silence'||state.speechless){
   play('blush',`<img alt="" src="./head.webp">${state.speechless?'<b>🤐</b>':'<img alt="" src="./crown.webp">'}`,2100)
  }else if(cmd==='behave'||cmd==='sudo behave'||cmd==='sudo behave --now'){
   const next=cmd==='behave'?'sudo behave':cmd==='sudo behave'?'sudo behave --now':'yes'
   play('obey',`<button type="button">Push back → ${next}</button>`)
   scene.querySelector('button')!.onclick=()=>{clear();input.value=next;form.requestSubmit()}
  }
 }
 return {perform,clear}
}

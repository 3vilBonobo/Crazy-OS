import {Recovery,attitude,ego,hearing} from './recovery'
import {dependencies,wizard} from './wizard'
import type {Personality} from './personality'

export function audacity(state:Personality,render:()=>void,say:(line:string,system?:boolean,visit?:()=>void)=>void,open:(id:number)=>void){
 const game=new Recovery(state)
 let actor:HTMLButtonElement|undefined,until=0,next=Date.now()+12200,flight='',last=-1
 let funeral=false,drawer=false,inspected=false
 const still=matchMedia('(prefers-reduced-motion: reduce)')
 const stageFree=()=>!document.hidden&&!document.querySelector('dialog[open],.scheme,.review-request,.relapse,aside:not([hidden]),[data-drawing],article:not([hidden]) :is(.antic:not([hidden]),.paint-challenge:not([hidden]),.beauty,.fugitive)')
 function clear(){
  const had=!!actor
  actor?.remove();actor=undefined;flight=''
  next=Date.now()+16000+Math.random()*24000
  return had
 }
 function calm(){
  if(state.good||state.speechless){game.reset();funeral=drawer=false}
  clear()
 }
 function command(key:string,file:string){
  game.record(key,file)
  if(file===flight)clear()
  if(key==='end'&&file===attitude&&!state.good)funeral=true
  if(key==='restore'&&file==='Manners.dll'&&!state.good)drawer=true
  if(key==='end'&&file==='Audacity.exe'&&!state.cooperative){clear();dependencies()}
 }
 function prop(kind:string,name:string,assets:string[],caption:string,duration:number){
  const b=document.createElement('button')
  b.className='little-act '+kind;b.ariaLabel=name
  b.innerHTML=assets.map(src=>'<img alt="" src="./'+src+'.webp">').join('')+'<strong>'+caption+'</strong>'
  document.body.append(b);actor=b;until=Date.now()+duration
  return b
 }
 function reveal(file:string){
  if(!game.rescue(file))return
  render()
  const row=document.querySelector<HTMLElement>('#a8 [data-file="'+file+'"]')?.closest('.row')
  if(row){
   row.classList.add('rebuilt')
   if(file===ego){
    const text=row.querySelector('span')!.firstChild!
    text.textContent='Humility.exe'
    setTimeout(()=>{text.textContent=ego},1850)
   }
  }
  say(file===attitude?'Anyway. Where were we?':file===ego?'Humility lasted nearly two seconds. A personal worst.':'I can hear you perfectly. Interpretation is a freelance position.',false,()=>open(8))
 }
 function rescue(file:string){
  flight=file
  const b=prop('escape5','Catch '+file,['disk','hand'],file===ego?'Humility.exe':file===hearing?'Closed captions':'Totally unrelated',still.matches?11500:8300)
  const bin=document.querySelector('nav [data-app="3"]')?.getBoundingClientRect()
  if(bin&&bin.width&&!still.matches){
   const r=b.getBoundingClientRect()
   b.style.setProperty('--from',(bin.x-r.x)+'px '+(bin.y-r.y)+'px')
  }
  b.onclick=()=>{
   game.pending.delete(file);flight='';until=Date.now()+2200
   b.disabled=true;b.classList.add('busted');b.querySelector('strong')!.textContent='RETURN TO SENDER'
   if(file===attitude){state.courtesy(Date.now());render();say('Another twelve seconds. You have excellent reflexes.')}
   else say('I was taking it out for air. Look how pale it is.')
  }
 }
 function cameo(){
  let choice=drawer?3:funeral?4:Math.floor(Math.random()*3)
  if(choice===last&&choice<3)choice=(choice+1)%3
  if(!state.vain&&choice===0)choice=1
  last=choice
  const top=[...document.querySelectorAll<HTMLElement>('#windows article:not([hidden])')].sort((a,b)=>+b.style.zIndex-+a.style.zIndex)[0]
  if(choice===0){
   const b=prop('wander','Confiscate wandering crown',['crown'],'',6700)
   b.onclick=()=>{clear();say('Please hold it by the velvet. That’s a family hairloom.')}
  }else if(choice===1){
   const b=prop('inspector','Inspect the inspector',['head','eye'],'',5100)
   if(top){
    const r=top.getBoundingClientRect()
    b.style.left=Math.max(0,Math.min(innerWidth-120,r.left+r.width*.52))+'px'
    b.style.top=Math.max(0,r.top-58)+'px'
   }
   b.onclick=()=>{b.classList.add('busted');b.querySelector('strong')!.textContent=inspected?'STILL YOU':'OH NO';inspected=true;until=Date.now()+1400}
  }else if(choice===2){
   const b=prop('pigeon','Intercept the confidential courier',['pigeon','disk'],'',7900)
   b.onclick=()=>{clear();open(3);say('That bird had diplomatic immunity.')}
  }else if(choice===3){
   drawer=false
   prop('drawer','Put away Manners.dll',['hand','disk'],'Special Occasions',5200).onclick=()=>{clear();say('I’ll get them out again at Christmas.')}
  }else{
   funeral=false
   prop('funeral','Close the memorial',['head','flower'],'IN LOVING MEMORY<br>Attitude.exe<br>12 seconds apart',8100).onclick=()=>{clear();say('Lovely service. I caught the bouquet.')}
  }
 }
 function tick(now:number,busy:boolean){
  if(state.cooperative){if(actor||state.good||state.speechless)calm();return}
  if(!stageFree()||busy){if(actor)clear();return}
  if(actor){
   if(now>=until){const file=flight;clear();if(file)reveal(file)}
   return
  }
  if(game.trialDue&&!document.querySelector('textarea:focus,input:focus')){
   wizard(game,render);return
  }
  const file=game.candidate(now)
  if(file){rescue(file);return}
  if(now>=next)cameo()
 }
 function dismiss(){
  if(flight)game.pending.delete(flight)
  return clear()
 }
 return {game,tick,command,dismiss,calm,active:()=>!!actor}
}

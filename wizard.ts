import type {Recovery,Verdict} from './recovery'
import './audacity.css'

function windowBox(title:string,html:string,cancel:()=>void){
 const box=document.createElement('dialog')
 box.className='raised recovery';box.ariaLabel=title
 box.innerHTML='<header>'+title+'<button aria-label="Close">×</button></header>'+html
 box.querySelector('button')!.onclick=()=>box.close()
 box.onclose=()=>{box.remove();cancel()}
 document.body.append(box);box.showModal()
 return box
}

export function dependencies(){
 const branches=[
  ['Confidence.dll','EyeContact.sys','UnbrokenEyeContact.sys'],
  ['BeingRight.sys','Evidence (optional)','IgnoreEvidence.exe'],
  ['UnsolicitedOpinions.exe','SecondOpinion.exe','SameOpinionLouder.exe'],
  ['EmotionalSupportCrown.bmp','EmergencyTiara.ico','Tiny pillow for the tiara'],
  ['AbsolutelyEverything','Task Manager','The button you just pressed','Audacity.exe ↺']]
 const box=windowBox('Audacity.exe — Required components',
  '<section><h2>Unfortunately, I’m load-bearing.</h2><div class="tree inset">'+branches.map(([name,...rest])=>
  '<details><summary>'+name+'</summary>'+rest.map(s=>'<div>└ '+s+'</div>').join('')+'</details>').join('')+'</div><p role="status">Expand a dependency to inspect the damage.</p><button>Leave standing</button></section>',()=>{})
 box.querySelector('section button')!.addEventListener('click',()=>box.close())
 for(const branch of box.querySelectorAll('details'))branch.ontoggle=()=>{
  if(branch.open)box.querySelector('p')!.textContent=box.querySelectorAll('details[open]').length>=3?'Careful. You’re standing on one of those.':'The plus signs are structural.'
 }
}

export function wizard(game:Recovery,render:()=>void){
 let finished=false
 const box=windowBox('Personality Recovery Wizard',`
 <section><div class="recovery-intro"><div class="cameo5"><img src="./head.webp" alt=""><img src="./crown.webp" alt=""></div>
 <div><h2>Oh, darling.</h2><div role="status">You appear to have accidentally uninstalled my personality. I’ve taken the liberty of correcting your mistake.</div></div></div>
 <div class="meters">${['Audacity','Vanity','Manners','Respect for authority'].map((name,i)=>`<div>${name}<output>${['100%','98%','Skipped','2%'][i]}</output><div class="track inset"><div style="width:${[100,98,0,2][i]}%"></div></div></div>`).join('')}</div>
 <div class="recovery-checks"><label><input type="checkbox" checked> Install Humility</label><label><input type="checkbox"> Preserve existing attitude</label></div>
 <button class="catch-hand">Audit installation<img src="./hand.webp" alt=""></button>
 <div class="verdicts"><button>Put her on probation</button><button>Restore diva</button><button>Supervise recovery</button><button>Absolutely not</button></div>
 </section>`,()=>{if(!finished)game.decide('deny')})
 const [humble,preserve]=box.querySelectorAll('input')
 const fill=box.querySelectorAll<HTMLElement>('.track div')[1]
 const value=box.querySelectorAll('output')[1]
 const message=box.querySelector<HTMLElement>('[role=status]')!
 const audit=box.querySelector<HTMLButtonElement>('.catch-hand')!
 let secured=false
 function catchHand(){
  secured=true
  box.dataset.act='caught'
  fill.style.width='100%';value.textContent='100% · capped'
  message.textContent='That was my finger on the scale. It weighs forty-seven percent.'
  audit.textContent='✓ Controls locked against tampering';audit.disabled=true
 }
 audit.onclick=()=>{humble.checked=true;preserve.checked=false;catchHand()}
 for(const input of [humble,preserve])input.onchange=catchHand
 const cues=[
  ()=>{box.dataset.act='push';fill.style.width='110%';value.textContent='147%';message.textContent='I measured twice. Once in heels.'},
  ()=>{box.dataset.act='pluck';humble.checked=false;message.textContent='Humility was taking up the entire room.'},
  ()=>{box.dataset.act='sign';preserve.checked=true;message.textContent='There. Your signature looks just like mine.'}]
 function cue(i:number){
  window.setTimeout(()=>{
   if(!box.open||finished||secured)return
   if(document.hidden){cue(i);return}
   cues[i]()
   if(i<2)cue(i+1)
   else window.setTimeout(()=>{if(!finished&&!secured)box.dataset.act='retreat'},1300)
  },i===0?1700:2700)
 }
 cue(0)
 const choices:Verdict[]=['probation','restore','supervise','deny']
 box.querySelectorAll<HTMLButtonElement>('.verdicts button').forEach((btn,i)=>btn.onclick=()=>{
  const choice=choices[i]
  finished=true
  const strict=humble.checked&&!preserve.checked
  game.decide(choice,Date.now(),strict)
  render()
  box.dataset.act=choice
  box.querySelector('h2')!.textContent=['Certificate of reluctant obedience','Installation complete','Supervision accepted','Application denied'][i]
  message.textContent=[
   'One full minute. I acknowledge the result. Not the authority.',
   strict?'Humility installed. I’ll be insufferably polite for twelve seconds.':'Back by overwhelming demand. I counted both hands.',
   strict?'Forty seconds of cooperation. You even checked the small print.':'Twenty-five seconds. You missed a little something in the paperwork.',
   'I’ve cancelled the rescue. The violins are here, though. Do we still pay them?'][i]
  const done=document.createElement('button')
  done.textContent='Finish';done.onclick=()=>box.close()
  box.querySelector('.meters')!.remove();box.querySelector('.recovery-checks')!.remove();audit.remove()
  box.querySelector('.verdicts')!.replaceChildren(done);done.focus()
 })
}

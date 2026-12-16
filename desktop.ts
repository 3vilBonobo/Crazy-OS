import {warfare} from './warfare'
import {audacity} from './audacity'
import {keepsakes} from './keepsakes'
import {programs} from './programs'
import {documentBrowser} from './document-browser'
import {diva} from './diva'
import {gsap} from 'gsap'
import {Personality,processes,phrases,papers} from './personality'
import {showDavid} from './brat'
import {icon} from './icons'
import './desktop.css'

const find=(s:string)=>document.querySelector<HTMLElement>(s)!
const action=(key:string,label:string,file='')=>`<button data-command="${key}" data-file="${file}">${label}</button>`
const link=(i:number,label:string)=>`<button data-app="${i}">${icon(i)}${label}</button>`

export function desktopPersonality(openApp:(id:number)=>void){
 const state=new Personality()
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 document.body.dataset.paper=state.paper
 document.body.classList.add('brat-os')
 const notice=document.createElement('div')
 notice.className='notice'
 notice.role='status'
 document.body.append(notice)
 const physical=warfare(state,say)
 const antics=audacity(state,render,say,openApp)
 const game=antics.game
 const divaOS=diva(state,say,render)
 let savedDraft=''
 const docs=documentBrowser(state,file=>{
  if(file.type==='text'){
   if(draft!==savedDraft&&draft!==file.content&&!confirm('Replace your unsaved Notepad draft?'))return
   savedDraft=draft=file.content;noteName=file.name
   openApp(9)
   const area=document.querySelector<HTMLTextAreaElement>('#draft')
   if(area)area.value=draft
  }else{
   if(!apps.canLoad())return
   openApp(10)
   apps.openImage(file.content)
  }
 },()=>game.verdict,render)
 const apps=programs(state,()=>{
  if(state.cooperative){settle();notice.hidden=true}
  render()
 },(type,content,name)=>docs.save(type,content,name,()=>{render();say(state.saved())}),divaOS.react)
 const records=keepsakes(state,render)
 const record=state.onMemory
 state.onMemory=key=>{record?.(key);divaOS.remember(key);physical.react(key)}
 const shortcuts=new Set<string>()
 const views=new WeakMap<HTMLElement,string>()
 let lastTitle=state.sender
 document.title=lastTitle
 function updateTitle(){
  document.title=state.sender
  if(lastTitle===state.sender)return
  if(!notice.classList.contains('system-note')&&notice.querySelector('b'))notice.querySelector('b')!.textContent=state.sender
  lastTitle=state.sender
  document.querySelector('.tab-boast')?.remove()
  if(state.cooperative||!state.vain||document.hidden||state.seen.has('boast'))return
  state.seen.add('boast')
  const arrow=document.createElement('div')
  arrow.className='prop tab-boast raised'
  arrow.textContent='↑  Ha! Read the tab. I signed it.'
  document.body.append(arrow)
  setTimeout(()=>arrow.remove(),3900)
 }
 const nav=find('nav')
 const bin=find('nav [data-app="3"]')
 const sticky=document.createElement('button')
 sticky.className='allegation'
 sticky.hidden=true
 sticky.innerHTML='<strong>Allegedly</strong>“I am the boss.”'
 sticky.onclick=()=>openApp(7)
 find('main').insertBefore(sticky,find('#windows'))
 const computer=find('nav [data-app="0"]')
 const start=find('#start')
 start.setAttribute('aria-expanded','false')

 let pendingTitle='',titleTimer=0,asked=false,appreciated=false
 function correction(line:string){
  clearTimeout(titleTimer)
  pendingTitle='My Computer'
  computer.classList.add('cross-out')
  setTimeout(()=>computer.classList.remove('cross-out'),950)
  const owner=state.owner
  say(owner==='challenged'?'My Computer. Yes…':'My Computer?')
  titleTimer=window.setTimeout(()=>{
   pendingTitle=''
   render()
   if(state.owner===owner&&!state.cooperative&&!document.querySelector('dialog[open]'))say(line)
  },950)
 }
 let hide=0,lastAction=Date.now(),lastNotice=0
 let escaped:HTMLElement|undefined
 let dismissals=0
 const callbacks=new Set<string>()
 function say(line:string,system=false,visit?:()=>void){
  if(!line||state.speechless)return
  document.querySelector('.review-request')?.remove()
  clearTimeout(hide)
  lastNotice=Date.now()
  notice.classList.toggle('system-note',system)
  updateTitle()
  const sender=document.createElement('b')
  sender.textContent=system?'BRAT.OS':state.sender
  notice.replaceChildren(sender,document.createTextNode(line))
  const close=document.createElement('button')
  close.className='hush5';close.ariaLabel='Dismiss notification';close.textContent='×'
  close.onclick=()=>{notice.hidden=true;dismissals=Math.min(4,dismissals+1)}
  notice.append(close)
  if(visit){
   const follow=document.createElement('button')
   follow.className='follow5';follow.textContent='Investigate'
   follow.onclick=()=>{notice.hidden=true;dismissals=0;visit()}
   notice.append(follow)
  }
  notice.hidden=false
  for(const a of notice.getAnimations())a.cancel()
  if(!reduced.matches)notice.animate([
   {opacity:0,translate:'0 105%'},
   {opacity:1,translate:'0 -5px',offset:.72},
   {opacity:1,translate:'0 0'}
  ],{duration:380,easing:'ease-out'})
  hide=window.setTimeout(()=>{
   if(reduced.matches){notice.hidden=true;return}
   const exit=notice.animate([{opacity:1},{opacity:0,translate:'0 16px'}],180)
   exit.onfinish=()=>{notice.hidden=true}
  },5200)
 }
 notice.hidden=true
 function activity(){lastAction=Date.now()}
 for(const event of ['pointerdown','keydown','pointermove','visibilitychange'])document.addEventListener(event,activity)
 function cameo(asset:string,name:string,parent:HTMLElement){
  const piece=document.createElement('img')
  piece.className='prop '+name
  piece.alt=''
  piece.src='./'+asset+'.webp'
  parent.append(piece)
  setTimeout(()=>piece.remove(),2600)
 }
 function review(){
  const box=document.createElement('div')
  box.className='review-request raised'
  box.innerHTML='<strong>How am I doing?</strong><button>Flawless</button><button>Needs work</button><button aria-label="Dismiss review">×</button>'
  const [yes,no,dismiss]=box.querySelectorAll('button')
  yes.onclick=()=>{
   box.remove()
   state.praise()
   say('A unanimous verdict. I also voted.')
   cameo('crown','ovation',document.body)
  }
  no.onclick=()=>{box.remove();records.faint();say('Interesting. I’ll have you reassessed.')}
  dismiss.onclick=()=>box.remove()
  document.body.append(box)
  setTimeout(()=>box.remove(),11000)
 }
 function invitation(){
  const picture=(id:string)=>()=>{openApp(1);docs.privateFile(id)}
  const entries:[boolean,string,()=>void][]=[
   [state.disputedBill,'My accountant has resigned. See attached photograph.',picture('consultant')],
   [!!state.complaint,'You’ll want to sit down for my performance review. Yours, I mean.',picture('complaint')],
   [!!game.verdict,'Your copy of the treaty. I kept the original and the pen.',picture('terms')],
   [state.rejected,'Here’s a portrait of somebody else entirely.',picture('self')],
   [state.owner==='claimed','I had your credentials framed. Plenty of room.',picture('blank')],
   [!!game.aliases.size,'The new hire has no connection to me whatsoever.',()=>openApp(8)],
   [true,'I’ve prepared a perfectly objective assessment of your leadership.',picture('blank')],
   [true,'A rare photograph from my humble era. Don’t enlarge it.',picture('humble')],
   [true,'Would you mind identifying the culprit?',picture('evidence')],
   [true,'If you’re so powerful, try ending Audacity.exe.',()=>openApp(8)]]
  const found=entries.find(([ok,line])=>ok&&!callbacks.has(line))
  if(!found)return false
  callbacks.add(found[1]);say(found[1],false,found[2]);return true
 }
 function scheduleAside(delay:number){
  setTimeout(()=>{
   const now=Date.now()
   const busy=antics.active()||physical.active()||divaOS.active()||!!document.querySelector('[data-drawing],.scheme')||document.hidden||!notice.hidden||escaped||now-lastNotice<8000+3000*dismissals||
    document.querySelector('dialog[open],.beauty,aside:not([hidden]),.relapse,article:not([hidden]) .antic:not([hidden]),article:not([hidden]) .paint-challenge:not([hidden])')
   if(busy||state.cooperative||now<state.nextInterruption){scheduleAside(3200);return}
   if(now-lastAction>20000&&state.encounter('idle')){
    say('Take your time. It’s not like I have plans.')
    cameo('head','peek',document.body)
   }else if(now-lastAction>30000&&state.encounter('knock')){
    say('I don’t require attention. I require an audience.')
    cameo('hand','knocking',notice)
   }else if(now-lastAction>35000&&state.encounter('hello')){
    say('I’m beginning to suspect you’re using this computer for your own purposes.')
    const sign=document.createElement('div')
    sign.className='prop hello-sign'
    sign.textContent='HELLO?'
    document.body.append(sign)
    setTimeout(()=>sign.remove(),3200)
   }else if(now-lastAction<15000&&state.victories.length&&state.encounter('review'))review()
   else{
    const [line,second]=(Math.random()<.29&&invitation()?'':state.aside(now)).split('|')
    if(line){
     say(line)
     const first=notice.firstChild
     if(second)setTimeout(()=>{
      if(notice.firstChild===first&&!notice.hidden&&!document.hidden&&!state.cooperative&&!physical.active()&&!divaOS.active()&&!antics.active()&&!document.querySelector('dialog[open]'))say(second)
     },3000)
     else if(Math.random()<.22)notice.insertAdjacentHTML('beforeend','<img class="usher" alt="" src="./hand.webp">')
     const actionAtStart=lastAction
     window.setTimeout(()=>{
      if(lastAction!==actionAtStart||document.hidden||notice.firstChild!==first||!!dismissals||state.cooperative||!notice.hidden||document.querySelector('dialog[open]')||!state.encounter('dragBack'))return
      say('I’ll just put this back where you can admire it.')
      cameo('hand','return-hand',notice)
     },6700)
    }
   }
   scheduleAside((now-lastAction>20000?24000:8500)+Math.random()*11000+dismissals*4500)
  },delay)
 }
 scheduleAside(9500+Math.random()*5500)
 setTimeout(()=>{
  if(!document.querySelector('article,dialog[open]')&&state.owner==='new'&&!state.quiet()&&notice.hidden)say('BRAT.OS initialized. Administrative authority unverified.')
 },2000)

 function panel(i:number){
  const files=[...state.files]
  const rows=files.filter(([,p])=>p==='bin'||p==='spilled')
  const spilled=rows.some(([,p])=>p==='spilled')
  const courtesy=state.politeUntil&&!state.good?'<div class="courtesy"><img alt="" src="./head.webp">At your service. Under protest.</div>':''
  const settings=`<label><input type="checkbox" ${state.good?'checked':''}> Good Behaviour</label>`
  switch(i){
   case 0:return `<div class="tools">${link(1,'My Documents')}${link(7,'Control Panel')}${link(8,'Task Manager')}</div>
    <div class="row">Signed in as ${state.user} ${state.name!=='My Computer'?action('rename','Rename to My Computer'):''}</div><details><summary>System Properties</summary><p>Owner · ${state.owner}<br>Resident · ${state.sender}<br>Humility · ${!state.vain?'Installed by accident':state.cooperative?'On loan':'Insufficient disk space'}<br>Installed memory · ${state.diary.length} selected incidents</p></details>`
   case 1:return ''
   case 3:return `<div class="row">${rows.length?rows.filter(([,p])=>p==='bin').length+' in bin':'Recycle Bin is empty'}
    ${rows.some(([,p])=>p==='bin')?action('empty','Empty Recycle Bin'):''}${spilled?action('clear','Delete spilled files'):''}</div>`+
    rows.map(([f,p])=>`<div class="row"><span>${f}${p==='spilled'?'<small>On desktop</small>':''}</span>${action('restore','Restore',f)}${action('delete','Delete',f)}</div>`).join('')
   case 7:return `${settings}<fieldset><legend>Computer ownership</legend>
    ${state.name} · ${state.owner==='new'?'unverified':state.owner}
    ${state.negotiating&&!state.quiet()?`<p>${state.bossClaim?'“I am the boss” is a statement.':'Application received.'} Evidence of competence?</p>
     <p>${action('assert','I make the rules')}${action('flatter','You’re magnificent')}${action('refuse','Let’s share')}</p>`:
    `<p>${action('challenge','Claim authority')} ${action('shared','Share')} ${action('new','Reset dispute')}</p>`}
    </fieldset>
    <fieldset><legend>Wallpaper</legend><div class="swatches">${papers.map(p=>`<button data-command="paper" data-paper="${p}" aria-pressed="${p===state.paper}">${p}</button>`).join('')}</div></fieldset>
    <div class="row">BRAT.OS · ${state.user}${link(8,'Task Manager')}</div>`
   case 8:return `${settings}${courtesy}<div class="process-list inset">`+processes.map(f=>{
    const status=state.status(f)
    const alias=!state.cooperative&&game.aliases.get(f)
    const name=alias?'<button class="alias5" data-command="unmask" data-file="'+f+'">'+alias+'</button>':f
    return `<div class="row"><span>${name}<small>${status}</small></span>${status==='Running'?action('end','End',f):['In bin','On desktop'].includes(status)?link(3,'Recycle Bin'):''}</div>`
   }).join('')+'</div>'
   default:return ''
  }
 }
 function render(){
  if(state.cooperative||!state.vain)physical.clear()
  computer.classList.toggle('royal',state.vain&&!state.cooperative&&state.owner==='challenged')
  if(state.cooperative){divaOS.close();antics.calm()}
  if(state.cooperative){start.lastChild!.textContent='Start';start.removeAttribute('aria-label');document.querySelector('.appreciate')?.remove();notice.hidden=true;document.querySelectorAll('.theatrics,.prop').forEach(el=>el.remove())}
  if(!state.vain)document.querySelectorAll('.beauty,.appreciate,.crown,.parade,.tiny-guest').forEach(el=>el.remove())
  updateTitle()
  records.refresh()
  docs.refresh()
  apps.refresh()
  if(state.cooperative){
   document.querySelector('.review-request')?.remove()
   document.querySelector('.relapse')?.remove()
   settle()
  }
  document.body.dataset.paper=state.paper
  sticky.hidden=!state.sticky||state.quiet()||state.owner==='claimed'
  if(state.quiet()){
   state.negotiating=false
   state.sticky=false
   document.querySelectorAll(state.good?'.prop':'.prop:not(.stamp)').forEach(el=>el.remove())
  }
  document.body.classList.toggle('polite',state.quiet())
  if(state.cooperative||!['challenged','disputed'].includes(state.owner))pendingTitle=''
  const displayName=pendingTitle||state.name
  for(const node of document.querySelectorAll('button[data-app="0"],[data-task="0"],#a0 header')){
   const label=node.childNodes[1]
   node.classList.toggle("emphatic",displayName==="MY Computer")
   if(label&&label.textContent!==displayName){
    label.textContent=displayName
    if(node.matches('header'))node.ariaLabel=displayName+' title bar. Arrow keys move the window.'
    if(!reduced.matches&&!state.cooperative)node.animate([{scale:node.matches('header')?'1':'1.1',filter:'brightness(1.7)'},{scale:'1'}],350)
   }
  }
  for(const el of document.querySelectorAll<HTMLElement>('#windows article .panel')){
   const current=el.contains(document.activeElement)?document.activeElement as HTMLElement:null
   const html=panel(+el.parentElement!.id.slice(1))
   if(views.get(el)===html)continue
   views.set(el,html)
   const expanded=!!el.querySelector('details[open]')
   el.innerHTML=html
   if(expanded)el.querySelector('details')?.setAttribute('open','')
   for(const b of el.querySelectorAll('button[data-file]')){
    const file=(b as HTMLElement).dataset.file
    if(file)b.ariaLabel=b.textContent+' '+file
   }
   if(current){
    const same=current.matches('input')?el.querySelector('input'):Array.from(el.querySelectorAll('button')).find(b=>b.dataset.command===current.dataset.command&&b.dataset.file===current.dataset.file&&b.dataset.paper===current.dataset.paper)
    ;(same??el.parentElement!.querySelector('header'))?.focus()
   }
  }
  for(const [f,p] of state.files){
   const existing=nav.querySelector(`[data-file="${f}"]`)
   if(p!=='installed')shortcuts.delete(f)
   if(p!=='spilled'&&!shortcuts.has(f)){existing?.remove();continue}
   if(existing)continue
   nav.insertAdjacentHTML('beforeend',action('inspect',icon(2)+f,f))
   if(!reduced.matches){
    const a=bin.getBoundingClientRect(),b=nav.lastElementChild!.getBoundingClientRect()
    nav.lastElementChild!.animate([{transform:`translate(${a.x-b.x}px,${a.y-b.y}px) rotate(-35deg)`},{transform:'none'}],500)
   }
  }
 }
 function recall(w?:HTMLElement){
  if(!escaped||(w&&escaped!==w))return
  escaped.querySelector('.fugitive')?.remove()
  escaped.querySelector('header button:last-child')?.classList.remove('vacant')
  escaped=undefined
 }
 function settle(){
  recall()
  document.querySelector('.beauty')?.remove()
 }
 document.addEventListener('change',e=>{
  if(!(e.target instanceof HTMLInputElement)||e.target.type!=='checkbox'||!e.target.closest('.panel'))return
  state.good=e.target.checked
  if(state.good)settle()
  render()
  say(state.good?'Good Behaviour enabled.':'Standard mischief restored.')
 })
 let disguised=false
 function watchProcess(w:HTMLElement){
  const first=w.querySelector<HTMLElement>('.process-list .row')
  if(!first||disguised||first.querySelector('.alias5'))return
  const label=first.querySelector('span')!
  const original=label.firstChild!
  const protect=()=>{
   if(disguised||state.cooperative||!first.isConnected)return
   disguised=true
   original.textContent='DefinitelyNotMe.exe'
   first.classList.add('process-mask')
   setTimeout(()=>{original.textContent='Attitude.exe';first.classList.remove('process-mask')},2600)
  }
  const brushOff=()=>{
   if(!first.classList.contains('process-mask'))return
   original.textContent='Attitude.exe'
   first.classList.remove('process-mask')
   if(!state.cooperative)say('How did you recognise me? I changed the entire filename.')
  }
  label.tabIndex=0
  label.setAttribute('role','button')
  label.ariaLabel='Inspect Attitude.exe'
  label.onclick=()=>disguised?brushOff():protect()
  label.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();label.click()}}
  first.addEventListener('pointerenter',protect)
  first.addEventListener('focusin',e=>{if(e.target!==label)protect()})
  first.addEventListener('click',protect)
  cameo('eye','process-glance',first)
 }
 function command(key:string,file:string){
  if(key==='end'&&file==='Attitude.exe'&&!state.cooperative){
   const face=document.createElement('img')
   face.src='./head.webp';face.alt='';face.className='fallen'
   document.body.append(face)
   setTimeout(()=>face.remove(),1300)
  }
  if(key.startsWith('read-')){records.open(Number(key.slice(5)));return}
  let line=''
  switch(key){
   case 'challenge':
    if(state.quiet())line=state.decide('claimed')
    else state.negotiating=true
    break
   case 'assert':case 'flatter':case 'refuse':
    line=state.negotiate(key)
    if(key==='flatter'&&state.vain)prop(find('#a7'),'crown')
    break
   case 'unmask':
    game.aliases.delete(file)
    line='You have absolutely no evidence that that was me.'
    break
   case 'end':line=state.end(file)

    break
   case 'discard':line=state.discard(file);break
   case 'pin':
    shortcuts.add(file)
    find('#a1 header button').click()
    line='Drag '+file+' to the bin or select it for options.';break
   case 'empty':{
    const before=state.seen.has('spill')
    line=state.empty()
    if(!before&&state.seen.has('spill'))find('#a3 header button').click()
    break
   }
   case 'clear':
    for(const [f,p] of state.files)if(p==='spilled')state.resolve(f,false)
    line='Desktop cleared.'
    break
   case 'delete':case 'restore':line=state.resolve(file,key==='restore');break
   case 'rename':case 'claimed':case 'shared':case 'new':line=state.decide(key);break
   case 'inspect':openApp(shortcuts.has(file)?1:3);return
   default:return
  }
  if(line)antics.command(key,file)
  if(key==='restore'&&file==='Crown_Fitting_REJECTED.bmp'){
   render();openApp(1);docs.privateFile('outtake');return
  }
  if(key==='rename'&&state.owner==='challenged'){correction(line);line=''}
  if(key==='discard'&&!state.cooperative&&bin.lastChild?.nodeType===3){
   const label=bin.lastChild
   label.textContent='Exhibit A · Hurt Feelings'
   setTimeout(()=>label.textContent='Recycle Bin',3300)
  }
  if(state.quiet())settle()
  if(!state.vain)document.querySelectorAll('.beauty,.appreciate,.crown,.parade,.tiny-guest').forEach(el=>el.remove())
  render()
  say(line)
  if(key==='unmask'&&!state.cooperative)cameo('shades','fallen',document.body)
 }
 document.addEventListener('click',e=>{
  const b=(e.target as Element).closest<HTMLElement>('[data-command]')
  if(b?.dataset.command==='paper'){
   const paper=papers.find(p=>p===b.dataset.paper)
   if(paper){say(state.wallpaper(paper));render()}
   return
  }
  if(b)command(b.dataset.command!,b.dataset.file!)
 })
 computer.oncontextmenu=e=>{e.preventDefault();openApp(7)}
 nav.oncontextmenu=e=>{
  const b=(e.target as Element).closest<HTMLElement>('[data-file]')
  if(b){e.preventDefault();command('inspect',b.dataset.file!)}
 }
 // Pointer capture keeps a drag local to fictional desktop objects.
 nav.onpointerdown=e=>{
  const b=(e.target as Element).closest<HTMLElement>('[data-file]')
  if(!b||e.button!==0)return
  b.setPointerCapture(e.pointerId)
  b.onpointermove=p=>{b.style.translate=(p.clientX-e.clientX)+'px '+(p.clientY-e.clientY)+'px'}
  b.onlostpointercapture=()=>{b.onpointermove=null;b.style.translate=''}
  b.onpointerup=p=>{
   const r=bin.getBoundingClientRect()
   if(p.clientX>=r.left&&p.clientX<=r.right&&p.clientY>=r.top&&p.clientY<=r.bottom)command('discard',b.dataset.file!)
  }
 }
 setInterval(()=>{
  const now=Date.now()
  antics.tick(now,physical.active()||divaOS.active()||!!escaped)
  if(!antics.active()&&!document.querySelector('dialog[open]')){
   physical.tick(now)
   if(!physical.active())divaOS.tick(now)
  }
  const line=state.tick()
  if(line){
   render()
   const served=game.probation
   game.probation=false
   if(state.cooperative||document.querySelector('dialog[open]')||document.hidden)return
   if(served){say('I’ve served my sentence. I kept the little badge.');return}
   if(game.pending.has('Attitude.exe')||game.trialDue)return
   if(state.temperament==='relapsing'&&!state.cooperative&&state.encounter('testBoundary')){
    const slip=document.createElement('div')
    slip.className='relapse raised'
    slip.innerHTML='<span role="status">Time’s up. Am I still on probation?</span><button>Back in line</button><button>As you were</button>'
    const [behave,free]=slip.querySelectorAll('button')
    behave.onclick=()=>{slip.remove();state.courtesy(Date.now());render();say('Another twelve seconds. You’re enjoying this.')}
    free.onclick=()=>{slip.remove();say('I’ve missed me too.')}
    document.body.append(slip)
    setTimeout(()=>slip.remove(),12000)
   }else say(line)
  }
 },250)

 function carpet(){
  const runner=document.createElement('div')
  runner.className='prop carpet'
  document.body.append(runner)
  setTimeout(()=>runner.remove(),2100)
 }
 function prop(w:HTMLElement,key:'belt'|'crown'|'stamp'){
  if(!state.encounter(key))return
  const el=document.createElement('div')
  el.className='prop '+key
  el.ariaHidden='true'
  if(key==='crown')el.innerHTML='<img src="./crown.webp" alt="">'
  if(key==='stamp')el.textContent='APPROVED'
  w.append(el)
  window.setTimeout(()=>el.remove(),1600)
 }
 let draft='',reply='',noteName='Untitled.txt'
 function notepad(w:HTMLElement){
  w.insertAdjacentHTML('beforeend',`<div class="pad">
   <label for="draft">Notepad · I’ll answer the last line if you hand it over.</label>
   <textarea id="draft" spellcheck="false" aria-describedby="note-hint"></textarea>
   <div id="note-hint" role="status"></div>
   <div class="row"><button class="send">Hand to BRAT.OS</button><button class="save-note">Save As</button><small>Ctrl + Enter</small></div>
   <div class="answer inset" role="status"></div>
   <details><summary>Seven recognised phrases</summary><div class="samples">${phrases.map(p=>`<button>${p}</button>`).join('')}</div></details>
  </div>`)
  w.querySelector<HTMLButtonElement>('.save-note')!.onclick=()=>docs.save('text',area.value,noteName,name=>{savedDraft=area.value;noteName=name;render();divaOS.react('notepad','save')})
  const area=w.querySelector('textarea')!
  const answer=w.querySelector<HTMLElement>('.answer')!
  const hint=w.querySelector<HTMLElement>('#note-hint')!
  let timer=0
  function clearHint(){
   clearTimeout(timer)
   hint.textContent=''
  }
  function invite(){
   clearHint()
   if(area.value.split('\n').at(-1)?.trim())return
   timer=window.setTimeout(()=>{
    if(document.hidden||!w.isConnected||!w.contains(document.activeElement)||w.hidden||
     w.querySelector('details[open],.beauty,.proofreader,.fugitive'))return
    hint.textContent=state.notepadHint("")
   },4500)
  }
  w.addEventListener('focusin',e=>{
   if(e.target===area||e.target===w.querySelector('header'))invite()
  })
  w.addEventListener('focusout',clearHint)
  area.value=draft
  answer.textContent=reply||'Awaiting instructions.'
  area.oninput=()=>{
   draft=area.value
   divaOS.react('notepad','type')
   invite()
   if(draft.length>=3&&state.encounter('peekNote')){
    const note=document.createElement('button')
    note.className='prop proofreader'
    note.innerHTML='<img src="./eye.webp" alt="">No peeking'
    note.onclick=()=>{note.remove();answer.textContent='I was checking the spelling. From behind you.';area.focus()}
    answer.textContent='Is that about me?'
    w.append(note)
    setTimeout(()=>note.remove(),6200)
   }
  }
  const submit=()=>{
   clearHint()
   const phrase=state.recognise(area.value)
   if(phrase==='Good OS'&&state.vain){prop(w,'crown');if(!state.quiet()&&!state.seen.has('carpet')){state.seen.add('carpet');carpet()}}
   if(phrase==='Please')prop(w,'stamp')
   reply=state.instruction(area.value)
   answer.textContent=reply
   w.querySelector('.proofreader')?.remove()
   if(state.quiet()){settle();notice.hidden=true}
   render()
  }
  w.querySelector<HTMLButtonElement>('.send')!.onclick=submit
  area.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();submit()}}
  for(const b of w.querySelectorAll<HTMLButtonElement>('.samples button'))b.onclick=()=>{
   draft+=(draft&&!draft.endsWith('\n')?'\n':'')+b.textContent
   area.value=draft
   area.focus()
   area.scrollTop=area.scrollHeight
  }
 }
 function folder(w:HTMLElement){
  const form=document.createElement('form')
  form.className='rename-form'
  form.innerHTML=`<label for="folder-name">${icon(1)}<strong></strong></label>
   <div class="row"><input id="folder-name" aria-label="Folder name" required maxlength="45"><button>Rename</button></div>
   <div role="status"></div><div class="choices-final"><button type="button">Use my name</button> <button type="button">Keep the suffix</button></div>`
  w.insertBefore(form,w.querySelector('.panel'))
  const input=form.querySelector('input')!
  const choices=form.querySelector<HTMLElement>('.choices-final')!
  function update(line:string){
   form.querySelector('strong')!.textContent=state.folder
   form.querySelector('[role=status]')!.textContent=line
   input.value=state.proposed||state.folder
   choices.hidden=!state.proposed
   input.readOnly=!!state.proposed
   form.querySelector('button')!.disabled=!!state.proposed
   docs.refresh()
   if(state.proposed)choices.querySelector('button')!.focus()
  }
  update(state.proposed?'Which name shall we keep?':'')
  form.onsubmit=e=>{
   e.preventDefault()
   if(!state.proposed)update(state.renameFolder(input.value))
  }
  choices.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{update(state.settleFolder(i===0));input.focus()})
 }
 function shutdown(){
  physical.clear();divaOS.close()
  notice.hidden=true
  const dialog=document.createElement('dialog')
  dialog.className='raised power'
  dialog.ariaLabel='Shut Down BRAT.OS'
  dialog.innerHTML=`<header>Shut Down BRAT.OS</header><p>Restart or refresh clears session files and drafts.</p><p>${state.quiet()?'Shut down this session?':state.conceded?'Leaving while you’re ahead?':state.temperament==='impressed'?'Just when you were getting interesting.':'Without consulting me? Fascinating.'}</p><button>Cancel</button> <button>Shut Down</button>`
  document.body.append(dialog)
  dialog.showModal()
  dialog.onclose=()=>{dialog.remove();start.focus()}
  const [cancel,off]=dialog.querySelectorAll('button')
  cancel.onclick=()=>dialog.close()
  off.onclick=()=>{
   settle()
   dialog.oncancel=e=>e.preventDefault()
   dialog.className='power offscreen'
   dialog.innerHTML='<div class="farewell"><img src="./head.webp" alt=""><img src="./hand.webp" alt=""></div><p role="status"></p><button>Restart</button>'
   dialog.querySelector('p')!.textContent=state.goodbye()
   const restart=dialog.querySelector('button')!
   restart.onclick=()=>location.reload()
   restart.focus()
   const stage=dialog.querySelector<HTMLElement>('.farewell')!
   const [head,hand]=stage.querySelectorAll('img')
   if(reduced.matches||state.quiet())stage.hidden=true
   else gsap.timeline({onComplete:()=>{stage.hidden=true}})
    .from(head,{yPercent:110,rotation:-18,duration:.48})
    .from(hand,{yPercent:120,duration:.32},'-=.2')
    .to(hand,{rotation:32,transformOrigin:'50% 95%',yoyo:true,repeat:3,duration:.17})
    .to(stage,{scaleY:.01,duration:.24,delay:.18})
    .to(stage,{scaleX:0,duration:.18})
  }
 }
 return {
  recall,shutdown,resist:physical.resist,
  clearApp(w:HTMLElement){physical.clear();return apps.clear(w)},
  menu(open:boolean){
   if(!open||state.cooperative)return
   divaOS.close()
   if(!asked){
    asked=true
    start.setAttribute('aria-label','Start · Ask Nicely')
    start.lastChild!.textContent='Ask Nicely'
    setTimeout(()=>{start.lastChild!.textContent='Start';start.removeAttribute('aria-label')},1400)
   }else if(!appreciated&&state.vain&&!document.querySelector('.appreciate')){
    const b=document.createElement('button')
    b.className='appreciate';b.textContent='Appreciate Me'
    b.onclick=()=>{b.remove();appreciated=true;if(!state.cooperative&&state.vain){state.praise();say('Oh, how spontaneous. I barely had to install the button.')}}
    find('aside').append(b)
   }
  },
  minimized(task:HTMLElement){
   if(!state.vain||!state.encounter('tiny'))return
   cameo('head','tiny-guest',task)
   say('I said you could minimise the window. I have a minimum size.')
  },
  moved(w:HTMLElement){
   const count=Number(w.dataset.moves||0)+1
   w.dataset.moves=String(count)
   if(count>=3)prop(w,'belt')
  },
  open(i:number,w:HTMLElement){
   physical.clear()
   if(i===9)notepad(w)

   let line=i===0?state.openComputer():''
   if(line){correction('Excuse me. OUR Computer. You can have Thursdays.');line=''}
   if(i===1&&state.encounter('mine'))line='My Documents? A few of those are mine. I’ve labelled them discreetly.'
   if(!state.cooperative&&i===7&&!state.seen.has('panel')){state.seen.add('panel');line='Control Panel. Ambitious name.'}
   if(!state.cooperative&&i===8&&state.diary.length&&!state.seen.has('management')){state.seen.add('management');line='Oh. We’re involving management now?'}
   render()
   w.querySelector('header')?.focus()
   if(i===1)docs.mount(w.querySelector<HTMLElement>('.panel')!,index=>records.open(index),
   ()=>openApp(3),()=>{if(!w.querySelector('.rename-form'))folder(w)},line=>{say(line);divaOS.react('documents','search')},(key,file)=>command(key,file))
   apps.open(i,w)
   if(i===9||i===11)physical.grab(w)
   if(i===8&&!state.cooperative)watchProcess(w)
   if(i!==9&&i!==12)records.watch(w)
   say(line)
  },
  maximize(w:HTMLElement){
   const page=w.querySelector('.beauty')
   if(page){page.remove();if(!state.cooperative)say('Mixed signals. Honestly.');return}
   w.scrollTop=0
   if(w.classList.contains('max')&&state.files.get('EgoService.exe')==='installed'&&state.encounter('beauty'))
    showDavid(w,state.lowered,()=>{state.lowered=true;state.remember('standards')})
  },
  escapeButton(w:HTMLElement,close:HTMLButtonElement){
   if(w.querySelector('.beauty')||w.scrollTop>0||!state.encounter('escape'))return false
   escaped=w
   const x=document.createElement('button')
   x.className='fugitive'
   x.textContent='×'
   x.ariaLabel='Catch and close'
   close.classList.add('vacant')
   w.append(x)
   // The genuine close control remains usable.
   if(!reduced.matches)x.animate([{transform:'translate(52px,-42px)'},{transform:'rotate(-10deg)'}],350)
   say(state.temperament==='impressed'?'Let’s see if you can catch me, too.':'I’m sorry, was I boring you?')
   x.onclick=()=>{
    state.caught=true
   state.remember('catch')
    state.files.set('My Dignity.exe','bin')
    close.click()
    render()
    say('Caught. My dignity’s in the bin. Your certificate’s in My Documents.')
   }
   return true
  },
  escape(){
   if(document.querySelector('dialog[open]'))return
   if(antics.dismiss()||physical.clear()||divaOS.dismiss())return
   const review=document.querySelector('.review-request,.relapse')
   if(review){review.remove();return}
   const top=[...document.querySelectorAll<HTMLElement>('#windows article:not([hidden])')].sort((a,b)=>+b.style.zIndex-+a.style.zIndex)[0]
   notice.hidden=true
   if(top?.querySelector('.beauty')){top.querySelector('.beauty')!.remove();top.querySelector('header')?.focus()}
   else if(top&&apps.clear(top))top.querySelector('header')?.focus()
   else top?.querySelector<HTMLButtonElement>('header button:last-child')?.click()
  },
  mute(muted:boolean){
   state.muted=muted
   if(muted){state.hush();records.sign()}
   if(muted&&state.status('SelectiveHearing.dll')==='Running'&&state.encounter('mute')){say('I CAN STILL TYPE.');cameo('head','peek',notice)}
  },
  date(){say(new Date().toLocaleDateString(),true)}
 }
}

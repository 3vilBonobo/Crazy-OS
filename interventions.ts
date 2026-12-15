import {session} from './collection'
import './gallery.css'
import gsap from 'gsap'
import {operate,printDrive,descriptions,type Operation} from './drive'
import {fingerprint,gallery,type Exhibit} from './gallery'
import {icon} from './icons'
import './interventions.css'

const main=document.querySelector('main')!
const reviewing=new URLSearchParams(location.search).get('preview')==='review'
const stage=document.createElement('div')
stage.id='intervention'
stage.setAttribute('aria-hidden','true')
main.append(stage)
const notice=document.createElement('div')
notice.className='spoken'
notice.setAttribute('role','status')
main.append(notice)
const exit=document.createElement('button')
exit.id='dismiss-art'
exit.textContent='×'
exit.ariaLabel=exit.title='Dismiss artwork'
exit.hidden=true
exit.onclick=()=>cancelArt()
main.append(exit)
const still=matchMedia('(prefers-reduced-motion: reduce)')
const q=(s:string)=>stage.querySelector<HTMLElement>(s)!
const plate=(name:string,cls=name)=>`<img class="${cls}" alt="" src="./plates/${name}.webp">`
type Kind='drive'|'gallery'|'closure'|'creation'|'tide'
let acquisition=0
let restoreFocus:HTMLElement|null=null
let current:Kind|undefined
let tl=gsap.timeline()
let lastInspection=0
let contact=false, landed=false
let handX=0,handY=0

let sound:(frequency:number,duration:number)=>void=()=>{}
export function audioCues(fn:typeof sound){sound=fn}
const clamp=gsap.utils.clamp

export function cancelArt(){
 const hadArt=!!current
 const returnToControl=(current==='drive'||current==='gallery')&&(stage.contains(document.activeElement)||document.activeElement===exit)
 if(current==='drive'||current==='gallery'){
  document.querySelectorAll<HTMLElement>('[data-art-covered]').forEach(el=>{el.inert=false;delete el.dataset.artCovered})
 }
 current=undefined
 exit.hidden=true
 tl.kill()
 gsap.killTweensOf([stage,...stage.querySelectorAll('*')])
 stage.removeAttribute('style')
 stage.className=''
 stage.replaceChildren()
 stage.setAttribute('aria-hidden','true')
 if(returnToControl)restoreFocus?.focus()
 restoreFocus=null
 main.classList.remove('printing')
 notice.textContent=''
 return hadArt
}
export function fresh(){
 cancelArt()
 acquisition=0
 lastInspection=0
 document.querySelector('#souvenir')?.remove()
}
function begin(kind:Kind,html:string,description:string){
 cancelArt()
 current=kind
 if(kind==='drive'||kind==='gallery'){
  restoreFocus=document.activeElement as HTMLElement
  for(const el of main.querySelectorAll<HTMLElement>('nav,#windows,.resident')){
   if(!el.inert){el.inert=true;el.dataset.artCovered=''}
  }
 }
 exit.hidden=false
 stage.className='act-'+kind
 stage.innerHTML=html
 notice.textContent=description
 tl=gsap.timeline({defaults:{ease:'power3.out'}})
}
function retire(time:number){
 if(reviewing)return
 tl.to(stage,{opacity:0,duration:still.matches?0:.32},time).call(()=>{cancelArt()})
}

// The report measures the actual vacancy, including partially obscured windows.
export function investigate(rect:DOMRect,preview=false,title='',reopen?:()=>void){
 if(!preview){
  if(current||performance.now()<lastInspection)return
  lastInspection=performance.now()+20000
  session.inspections++
 }
 const width=Math.min(rect.width,main.clientWidth-16)
 const height=Math.min(Math.max(174,rect.height),main.clientHeight-20)
 const x=clamp(8,main.clientWidth-width-8,rect.x)
 const y=clamp(10,main.clientHeight-height-10,rect.y)
 const area=Math.round(rect.width*rect.height).toLocaleString('en-GB')
 begin('closure',`<div class="vacancy">
  <div class="inspection"><div class="measuring"></div><div class="survey">
  <small>MINISTRY OF INTERIORS　 /　FORM X</small>
  <strong>${area}</strong><small>PIXELS OF UNACCOUNTED-FOR SPACE</small>
  <div class="verdict">ABSENT</div></div>
  <div class="surveyor">${plate('clerk')}<div class="ledger">X</div></div>
  <div class="supervisor">${plate('chief')}<span>?</span></div>
  <div class="audit">Who authorised the gap?</div></div>
 </div>`,'Two officials are inspecting the space left by the window. '+area+' pixels unaccounted for.')
 Object.assign(q('.vacancy').style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'})
 if(reopen){
  stage.removeAttribute('aria-hidden')
  const appeal=document.createElement('button')
  appeal.className='audit'
  const finding:Record<string,string>={
   'My Computer':'The computer is still on.',
   'My Documents':session.escaped?'One fish still at large.':'The paperwork has vanished.',
   'Read Me.txt':'We assume you read it.',
   'Recycle Bin':'Where do we put the bin?',
   'Drive (B:)':session.discarded.has('slice')?'One sector short.':'Fruit left unattended.'
  }
  const repeat=session.appealedWindow===title
  const report=repeat?'We just put that back.':finding[title]??'Who authorised the gap?'
  q('.survey small').textContent='FORM X  /  '+title.toUpperCase()
  appeal.textContent='Appeal · Reopen '+title
  if(repeat)q('.verdict').textContent='AGAIN?'
  q('.survey small:last-of-type').textContent=report
  appeal.onclick=()=>{cancelArt();reopen()}
  q('.audit').replaceWith(appeal)
  notice.textContent+=' '+report+' Appeal to reopen '+title+'.'
 }
 if(!still.matches){
 tl.from(q('.surveyor'),{y:44,opacity:0,rotation:-3,duration:.29},.05)
 .from(q('.measuring'),{scaleX:0,duration:.64},.3)
 .to(q('.surveyor'),{rotation:12,repeat:1,yoyo:true,duration:.34},.4)
 .from(q('.ledger'),{rotation:82,scale:0,duration:.22},.84)
 .from(q('.survey'),{scaleY:0,duration:.25},1)
 .from(q('.verdict'),{scale:4.5,opacity:0,duration:.18,ease:'power3.in'},1.68)
 .call(()=>sound(86,.23),[],1.86)
 .from(q('.vacancy'),{y:6,repeat:3,yoyo:true,duration:.04},1.86)
 .from(q('.supervisor'),{x:70,opacity:0,duration:.32},2.4)
 .to(q('.supervisor'),{rotation:main.clientWidth<600?-5:-11,duration:.42},2.8)
 .from(q('.supervisor span'),{scale:0,duration:.15},3)
 .from(q('.audit'),{clipPath:'inset(0 100% 0 0)',duration:.4},reopen ? .35 : 3.12)
 .to(q('.surveyor'),{rotation:main.clientWidth<600?-2:-8,duration:.3},3.3)
 }
 retire(reopen?6:5.9)
}

function reach(x:number,y:number){
 const arm=q('.finger')
 const side=stage.classList.contains('leftward')?-1:1
 // Register the fingertip, not the midpoint of the scan, on the pointer.
 const angle=clamp(-19,19,(main.clientHeight/2-y)*.06)*side
 const width=Math.max(340,side===1?main.clientWidth-x+110:x+110)
 const h=width*162/313
 const pose={left:x-width*(side===1 ? .01 : .99),top:y-h*.52,width,rotation:angle}
 if(still.matches){gsap.set(arm,pose);return}
 gsap.to(arm,{...pose,duration:.34,overwrite:'auto',ease:'power2.out'})
}
export function creation(x:number,y:number){
 begin('creation',`<div class="heaven">${plate('sky')}<div class="halo"></div>
 <img class="pillar" alt="" src="./column.webp"><img class="pillar twin" alt="" src="./column.webp"></div>
 <div class="finger">${plate('finger','finger-scan')}</div><div class="miracle"><div class="slip">LET THERE<br>BE LIGHT.<hr>TONER LOW</div>
 <img alt="" src="./printer.webp"></div>`,'A painted hand reaches towards the pointer.')
 contact=false
 handX=x;handY=y
 const left=x>main.clientWidth/2
 stage.classList.toggle('leftward',left)
 gsap.set(q('.finger'),{left:left?'-65%':'110%',width:'60%',top:y-100})
 reach(x,y)
 if(!still.matches)tl.from(q('.heaven'),{opacity:0,duration:1},0)
 // Let a moving pointer evade the fingertip.
 for(let i=0;i<16;i++)tl.call(()=>{
 if(contact)return
 const arm=q('.finger')
 const gap=Math.hypot(arm.offsetLeft+arm.offsetWidth*(left ? .99 : .01)-handX,arm.offsetTop+arm.offsetHeight*.52-handY)
 if(gap<22||still.matches)touch()
 },[],1.2+i*.18)
 tl.call(()=>{if(!contact)cancelArt()},[],4.15)
 retire(6.6)
}
function touch(){
 if(current!=='creation'||contact)return
 contact=true
 const x=clamp(68,main.clientWidth-68,handX),y=clamp(65,main.clientHeight-150,handY)
 reach(x,y)
 main.classList.add('printing')
 notice.textContent='The cursor has become a printer. Let there be light. Toner low.'
 const printer=q('.miracle')
 Object.assign(printer.style,{left:x+'px',top:y+'px',visibility:'visible'})
 sound(880,.26)
 if(!still.matches){
 gsap.from(printer,{scale:0,rotation:-24,duration:.35,ease:'back.out(2)'})
 gsap.from(q('.slip'),{y:-64,duration:1.15,delay:.35,ease:'steps(9)'})
 gsap.to(q('.finger'),{xPercent:stage.classList.contains('leftward')?-110:110,duration:.7,delay:1.15})
 }
}
export function pointer(x:number,y:number){
 if(current==='creation'){
 handX=x;handY=y
 if(!contact)reach(x,y)
 else if(!still.matches)gsap.to(q('.miracle'),{left:clamp(60,main.clientWidth-60,x),top:clamp(60,main.clientHeight-150,y),duration:.16,overwrite:'auto'})
 return
 }
}

export function tide(dx:number,windowRect:DOMRect,preview=false,app=0,title='My Computer'){
 if(current!=='tide'){
 if(!preview&&(current||document.querySelector('#souvenir')||Math.abs(dx)<clamp(110,200,innerWidth*.18)))return false
 landed=false
 begin('tide',`<div class="sea">
 ${plate('wave')}<div class="sunrise"></div>
 <div class="ocean-title">SEA</div>${plate('crest')}
 <div class="vessel">${plate('boat')}${icon(app===6?0:app)}</div>
 <img class="jetsam" alt="" src="./printer.webp">
 <div class="manifest">${title}　→　Pacific Ocean</div>
 </div><div class="relocated">MOVED　✓</div>`,title+' has caught the Pacific Ocean. Drag to move the wave.')
 if(!still.matches)tl.from(q('.sea'),{opacity:0,duration:.32})
 }
 if(landed)return false
 const ratio=clamp(0,1,(windowRect.x+windowRect.width/2)/main.clientWidth)
 const pull=clamp(0,1,Math.abs(dx)/(main.clientWidth*.35))
 if(still.matches)return true
 gsap.set(q('.sea'),{clipPath:'inset(0 '+((1-pull)*28)+'% 0 0)'})
 gsap.set(q('.crest'),{xPercent:(ratio-.5)*48,yPercent:14-28*pull,rotation:-10*pull})
 gsap.set(q('.vessel'),{xPercent:(ratio-.5)*110,yPercent:-46*pull,rotation:12-24*pull})
 gsap.set(q('.ocean-title'),{scale:.68+pull*.32})
 gsap.set(q('.jetsam'),{rotation:dx*.12})
 return true
}
export function settle(discardBoat:()=>void){
 if(current!=='tide'||landed)return
 landed=true
 stage.classList.add('landed')
 tl.kill();tl=gsap.timeline()
 const x=q('.vessel')
 if(!still.matches){
 tl.to(q('.sea'),{clipPath:'inset(0 0% 0 0)',opacity:1,duration:.4},0)
 .to(q('.crest'),{xPercent:0,yPercent:-3,rotation:0,duration:.9},0)
 .to(q('.ocean-title'),{scale:1,duration:.4},0)
 .to(q('.jetsam'),{rotation:-20,yPercent:-32,duration:.56,repeat:1,yoyo:true},0)
 .to(x,{rotation:6,yPercent:-22,xPercent:0,duration:.54,ease:'sine.inOut',yoyo:true,repeat:1},0)
 .from(q('.relocated'),{scale:3,opacity:0,duration:.22},.48)
 .from(q('.manifest'),{xPercent:110,duration:.45},.7)
 }
 tl.call(()=>sound(190,.32),[],.65)
 tl.call(()=>{
 if(document.querySelector('#souvenir'))return
 const boat=document.createElement('button')
 boat.id='souvenir';boat.innerHTML=plate('boat')
 boat.ariaLabel=boat.title='Move the Pacific Ocean to the Recycle Bin'
 boat.onclick=()=>{boat.remove();discardBoat()}
 document.querySelector('.tray')!.before(boat)
 if(!still.matches){
  const to=boat.getBoundingClientRect(),from=x.getBoundingClientRect()
  gsap.to(x,{x:to.x+to.width/2-from.x-from.width/2,y:to.y-from.y-from.height/2,scale:.1,duration:.52,ease:'power2.in'})
  gsap.from(boat,{scale:0,duration:.22,delay:.47,ease:'back.out'})
 }
 },[],1.45)
 retire(2.05)
}

export function exhibit(id:Exhibit,collection:Exhibit[]=[id]){
 const changing=current==='gallery'
 session.remember(id)
 const work=gallery(id,++acquisition,session.escaped)
 begin('gallery',work.html,work.description)
 stage.removeAttribute('aria-hidden')
 if(collection.length>1){
  const next=document.createElement('button')
  next.className='next-work'
  const index=collection.indexOf(id)
  next.textContent='Next ›  '+(index+1)+' / '+collection.length
  next.onclick=()=>{
   const origin=restoreFocus
   exhibit(collection[(index+1)%collection.length],collection)
   restoreFocus=origin
  }
  stage.append(next)
 }
 const piece=q('.masterpiece')
 const visitors=stage.querySelectorAll('.critic,.public-left,.public-right')
 // The illustration sits over the desktop. Prevent clicks passing through to hidden windows.
 q('.exhibition').onclick=e=>e.stopPropagation()
 piece.focus({preventScroll:true})
 if(changing&&!still.matches){
  tl.from(q('.masterpiece img'),{xPercent:95,rotation:12,opacity:0,duration:.44})
    .from(q('.caption'),{opacity:0,duration:.22},.18)
 }else if(!still.matches){
  tl.from(q('.exhibition'),{clipPath:'inset(48% 49%)',duration:.46})
   .from(q('.show-title'),{yPercent:-130,duration:.52},.25)
   .from(q('.plinth'),{yPercent:180,duration:.54},.35)
   .from(q('.beam'),{opacity:0,duration:.12},.75)
   .from(q('.masterpiece img'),{scale:.03,rotation:-34,duration:.75,ease:'back.out(1.7)'},.75)
   .call(()=>sound(392,.45),[],1.32)
   .from(visitors,{yPercent:120,stagger:.15,duration:.46},1.42)
   .from(q('.caption'),{opacity:0,duration:.3},1.5)
   .from(q('.masterpiece em'),{scale:0,duration:.24},2.1)
 }
 if(collection.length===1)retire(10)
 function credit(){
  piece.ariaDisabled='true'
  piece.insertAdjacentHTML('beforeend',fingerprint)
  q('.caption small').textContent='ANONYMOUS　 &　 YOU'
  q('.caption span').textContent='Mixed media with one fresh fingerprint.'
  q('.masterpiece em').textContent='Joint authorship'
  q('.exhibition').classList.add('touched')
  notice.textContent=work.title+'. Anonymous and you. Mixed media with one fresh fingerprint.'
 }
 if(session.signed.has(id))credit()
 piece.onclick=()=>{
  if(piece.ariaDisabled==='true')return
  if(!still.matches)tl.pause().seek(changing ? .44 : 2.65)
  tl.kill()
  tl=gsap.timeline()
  session.signed.add(id)
  credit()
  sound(120,.23)
  if(!still.matches){
   tl.from(q('.accuser'),{xPercent:135,duration:.34})
    .to(q('.masterpiece img'),{rotation:17,scale:.9,duration:.16,repeat:1,yoyo:true},.28)
    .to(q('.first-critic'),{rotation:18,duration:.25},.35)
    .to(q('.second-critic'),{rotation:-18,duration:.25},.52)
    .from(q('.caption'),{scale:1.24,duration:.4},.64)
  }
  if(collection.length===1)retire(6)
 }
}

export function drive(op:Operation,origin:DOMRect,discard:()=>void){
 session.drive=op
 session.remember('banana')
 begin('drive',printDrive(op),descriptions[op])
 stage.removeAttribute('aria-hidden')
 q('.drive-art').onclick=e=>e.stopPropagation()
 operate(op,stage,tl,still.matches,origin,discard,sound)
}

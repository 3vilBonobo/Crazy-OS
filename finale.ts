import gsap from 'gsap'
import {compose,session} from './collection'
import {fingerprint} from './gallery'
import './finale.css'

const plates=new Set(['chief','boat','slice','scope','dividers','gauge','sky'])
const image=(id:string,cls:string)=>`<img class="${cls}" alt="" src="./${plates.has(id)?'plates/':''}${id}.webp">`

export function finalExhibition(restart:()=>void){
 const art=compose(session)
 const show=document.createElement('dialog')
 show.id='final-exhibition'
 show.setAttribute('aria-labelledby','work-title')
 show.setAttribute('aria-describedby','wall-text')
 const curator=art.hero===art.curator?'crown':art.curator
 const extras:string[]=art.evidence.filter(id=>id!==curator)
 if(session.inspections&&art.curator!=='chief')extras.push('chief')
 show.innerHTML=`
 <div class="final-print">
  <div class="final-picture" role="img" aria-label="Collage featuring ${[art.hero,curator,art.instrument,...extras].filter(Boolean).join(', ')}">
   <div class="final-orbit">${image('sky','final-sky')}</div>
   <div class="final-rays"></div>
   ${image('column','final-plinth')}
   ${art.instrument?image(art.instrument,'final-tool'):''}
   ${image(art.hero,'final-subject')}
   ${image(curator,'final-guest guest-'+curator)}
   <div class="final-stamp">${art.stamp}</div>
   ${art.signature?fingerprint:''}
   <div class="final-proofs">${extras.map(id=>image(id,'final-proof')).join('')}</div>
  </div>
  <div class="final-label">
   <div class="final-edition">CTRL+ART+DEL　 /　 1 OF 1</div>
   <h2 id="work-title">${art.title}</h2>
   <p id="wall-text">${art.notes}</p>
   <div class="final-credit">YOU &amp; THE OPERATING SYSTEM<br>${art.signature?'Signed under protest':'Mixed media on borrowed time'}</div>
  </div>
 </div>
 <div class="final-controls"><button autofocus>Return to Desktop</button><button>Restart</button></div>`
 document.body.append(show)
 const [back,again]=show.querySelectorAll('button')
 const timeline=gsap.timeline()
 function leave(){
  timeline.kill()
  show.close()
  show.remove()
  document.getElementById('start')?.focus()
 }
 show.oncancel=e=>{e.preventDefault();leave()}
 back.onclick=leave
 again.onclick=()=>{leave();restart()}
 show.showModal()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const find=(s:string)=>show.querySelector(s)!
  timeline.from(find('.final-orbit'),{scale:.1,duration:.45})
   .from(find('.final-plinth'),{yPercent:105,duration:.42},0)
   .from(find('.final-subject'),{scale:.05,rotation:-35,ease:'back.out(1.4)',duration:.62},.16)
   .from(find('.final-guest'),{yPercent:150,duration:.5},.38)
   .from(find('.final-stamp'),{scale:2.5,opacity:0,duration:.18},.86)
  if(extras.length)timeline.from(show.querySelectorAll('.final-proof'),{yPercent:160,stagger:.07,duration:.25},.65)
 }
}

import type gsap from 'gsap'
import './drive.css'

export const operations=['Benchmark','Defragment','Capacity'] as const
export type Operation=typeof operations[number]
export const driveWindow=`<div class="drive-panel">
 <div class="drive-info"><img src="./disk.webp" alt="">Removable Disk (B:)</div>
 <button data-drive="Capacity" class="capacity-control">Capacity <span class="drive-level inset"></span>  101%</button>
 <div><button data-drive="Benchmark">Benchmark</button><button data-drive="Defragment">Defragment</button></div>
</div>`

const fruit='<img class="specimen" src="./banana.webp" alt="">'
const sections=Array.from({length:10},(_,i)=>
 `<div class="segment" style="clip-path:inset(0 ${90-10*i}% 0 ${10*i}%)">${fruit}</div>`).join('')
const scale=Array.from({length:11},(_,i)=>`<text x="${10+i*38}" y="29">${i*10}</text>`).join('')
const ruler=`<svg viewBox="0 0 400 34" aria-hidden="true">
 <pattern id="notches" width="38" height="14" patternUnits="userSpaceOnUse" x="10">
 <path d="M1 0v13m9-13v6m9-6v8m9-8v6" stroke="currentColor" fill="none"/></pattern>
 <rect x="10" width="381" height="14" fill="url(#notches)"/>${scale}</svg>`

export const descriptions={
 Benchmark:'A microscope examines a banana. Move the lens to inspect the specimen.',
 Defragment:'Ten pieces of banana go through defragmentation. Only nine return.',
 Capacity:'A banana has outgrown the disk. Press the fruit to remove some of it.'
}
const labels={
 Benchmark:'<b>Read speed</b> 0.003 fruit/s<br><b>Write speed</b> Pencil recommended<br><b>Capacity</b> Thursday',
 Defragment:'An improvement of almost 0%.',
 Capacity:'Please remove some of the banana.'
}

export function printDrive(op:Operation) {
 const study=`<img class="instrument scope" alt="" src="./plates/scope.webp">
 <img class="instrument gauge" alt="" src="./plates/gauge.webp">
 <img class="instrument calipers" alt="" src="./plates/dividers.webp">
 <div class="lab-fruit">${fruit}<div class="lens"></div></div>
 <label class="calibration">${ruler}<input aria-label="Move inspection lens" type="range" min="0" max="100" value="45"></label>`
 const sorting=`<div class="sector-list">${Array.from({length:10},(_,i)=>`<span>${String(i+1).padStart(2,'0')}</span>`).join('')}</div>
 <div class="slices">${sections}</div>
 <img class="thief" alt="" src="./hand.webp">
 <button class="reclaim"><img alt="" src="./plates/slice.webp">Send spare slice to Recycle Bin</button>`
 const storage=`<div class="giant-level inset"><span></span></div>
 <div class="strain">101%</div>
 <button class="bulge" aria-label="Remove some of the banana">${fruit}</button>`
 return `<section class="drive-art ${op.toLowerCase()}">
 <div class="drive-heading">B:　 /　 ${op==='Benchmark'?'Weights & Measures':op==='Defragment'?'Disk Maintenance':'Volume Control'}</div>
 <strong class="drive-title">${op==='Benchmark'?'Fig. 1.':op==='Defragment'?'DEFRAG':'FULL'}</strong>
 ${op==='Benchmark'?study:op==='Defragment'?sorting:storage}
 <div class="drive-report" aria-live="polite">${labels[op]}</div></section>`
}

export function operate(op:Operation,root:HTMLElement,tl:gsap.core.Timeline,still:boolean,
 origin:DOMRect,discard:()=>void,tone:(hz:number,d:number)=>void){
 const get=(s:string)=>root.querySelector<HTMLElement>(s)!
 const report=get('.drive-report')
 const control=get('input,button')
 if(op!=='Defragment'||still)control.focus({preventScroll:true})
 if(op==='Benchmark'){
  const input=control as HTMLInputElement
  const lens=get('.lens')
  function measure(){
   const value=input.valueAsNumber
   lens.style.left=value+'%'
   lens.style.backgroundPosition=value+'% 70%'
   lens.style.top=(75-55*Math.pow(value/100,4))+'%'
   input.ariaValueText=value+' per cent along specimen'
  }
  measure()
  input.oninput=measure
  const fruit=get('.lab-fruit')
  fruit.onpointermove=e=>{
   const box=fruit.getBoundingClientRect()
   input.value=String(100*(e.clientX-box.left)/box.width)
   measure()
  }
  if(!still){
   tl.from(get('.scope'),{xPercent:100,rotation:24,duration:.65},0)
    .from(get('.gauge'),{xPercent:-100,duration:.5},0)
    .from(get('.calipers'),{rotation:63,transformOrigin:'95% 50%',duration:.9},.32)
    .from(fruit,{scale:.1,rotation:-45,duration:.75,ease:'back.out'},.18)
    .from(lens,{opacity:0,scale:2,duration:.4},.9)
    .from(report,{clipPath:'inset(0 0 100% 0)',duration:.8,ease:'steps(3)'},1.28)
  }
 }else if(op==='Defragment'){
  const slices=root.querySelectorAll<HTMLElement>('.segment')
  const spare=slices[4]
  const sector=get('.sector-list span:nth-child(5)')
  if(!still){
   control.hidden=true
   const exit=document.getElementById('dismiss-art')
   exit?.focus({preventScroll:true})
   tl.to(slices,{xPercent:i=>(i-4.5)*4,yPercent:i=>i%2?-13:13,duration:.52,stagger:.046},.25)
    .to(slices,{xPercent:i=>((i*3)%10-i)*10,yPercent:i=>i%2?7:-7,duration:.6,ease:'steps(6)'},1.22)
    .to(slices,{xPercent:0,yPercent:0,duration:.72,stagger:.04},1.97)
    .fromTo(get('.thief'),{xPercent:130},{xPercent:0,duration:.44},3)
    .to(get('.thief'),{xPercent:135,duration:.52,ease:'power3.in'},3.62)
    .to(spare,{x:'72vw',duration:.52,ease:'power3.in'},3.62)
    .to(sector,{opacity:.22,duration:.15},3.9)
    .from(report,{opacity:0,duration:.2},4.18)
    .call(()=>tone(150,.3),[],4.15)
    .call(()=>{
     control.hidden=false
     if(document.activeElement===exit)control.focus({preventScroll:true})
    },[],4.32)
    .from(control,{opacity:0,duration:.18},4.32)
    .from(get('.reclaim img'),{x:'55vw',rotation:210,duration:.38,ease:'back.out'},4.26)
  }else{
   spare.hidden=true
   sector.style.opacity='.22'
   get('.thief').hidden=true
  }
  control.onclick=()=>{
   discard()
   control.textContent='Slice 05 sent to Recycle Bin'
   control.ariaDisabled='true'
   control.onclick=null
  }
 }else{
  const meter=get('.giant-level')
  const target=meter.getBoundingClientRect()
  if(!still){
   tl.from(meter,{x:origin.x-target.x,y:origin.y-target.y,scaleX:origin.width/target.width,scaleY:origin.height/target.height,transformOrigin:'0 0',duration:.62},0)
    .from(get('.giant-level span'),{scaleX:.04,transformOrigin:'left',duration:.6},.25)
    .from(control,{scale:.03,rotation:42,duration:1.04,ease:'elastic.out(1,.55)'},.75)
    .from(meter,{borderRadius:0,duration:.4},.85)
    .from(get('.strain'),{scale:2,opacity:0,duration:.16},1.25)
    .from(report,{opacity:0,duration:.23},1.6)
  }
  control.onclick=()=>{
   if(!still&&tl.time()<1.9)tl.seek(1.9)
   control.classList.add('relieved')
   meter.classList.add('relieved')
   get('.strain').textContent='100%'
   report.textContent='One per cent has been removed. The disk is still full.'
   control.ariaDisabled='true'
   control.onclick=null
   discard()
   tone(115,.28)
  }
 }
}

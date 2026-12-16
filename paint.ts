import type {Personality} from './personality'

export function paint(state:Personality,saveDocument:(content:string)=>void,react:()=>void){
 const root=document.createElement('div')
 root.className='studio'
 const tools=['Brush','Eraser','Line','Box','Oval']
 root.innerHTML=`
 <div class="paint-tools">${tools.map(t=>'<button>'+t+'</button>').join('')}
 <label>Ink <input type="color" value="#000080"></label>
 <label>Size <input type="range" min="1" max="36" value="6"></label></div>
 <div class="easel inset"><canvas width="840" height="460" tabindex="0" aria-label="Painting. Arrow keys move the brush, Space starts and ends a stroke."></canvas>
 <img class="model" src="./head.webp" alt="David" hidden><i hidden></i></div>
 <div class="paint-actions"><button>Undo</button><button>Clear</button><button>Portrait</button><button hidden>Keep</button><button hidden>Reject</button><button>Save As</button><button>Export PNG</button></div>
 <div role="status">Draw here. Portrait adds a separate layer.</div>`
 const canvas=root.querySelector('canvas')!
 const ctx=canvas.getContext('2d',{willReadFrequently:true})!
 const {width,height}=canvas
 const model=root.querySelector('img')!
 const cursor=root.querySelector('i')!
 const [colour,size]=root.querySelectorAll('input')
 const buttons=root.querySelectorAll<HTMLButtonElement>('.paint-tools button')
 const paths=['M5 19Q1 19 3 14L7 12L17 2L20 5L10 15Q10 20 5 19Z','M2 14L13 3L21 10L11 20H8ZM7 9L15 16','M3 19L20 3','M3 5H20V18H3Z','M2 12A9 7 0 1 0 20 12A9 7 0 1 0 2 12']
 buttons.forEach((b,i)=>{
  b.title=tools[i];b.ariaLabel=tools[i]
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2" fill="'+(i===1?'#f7a9c1':'none')+'" d="'+paths[i]+'"/></svg>'
 })
 const palette=document.createElement('div')
 palette.className='ink-palette'
 for(const hex of ['000000','808080','800000','808000','008000','008080','000080','800080','ffffff','c0c0c0','ff0000','ffff00','00ff00','00ffff','0000ff','ff00ff']){
  const swatch=document.createElement('button')
  swatch.title=swatch.ariaLabel='Ink #'+hex
  swatch.style.backgroundColor='#'+hex
  swatch.onclick=()=>{colour.value='#'+hex;colour.dispatchEvent(new Event('change'))}
  palette.append(swatch)
 }
 root.querySelector('.paint-actions')!.after(palette)
 const [undo,clear,portrait,keep,reject,save,exportPng]=root.querySelectorAll<HTMLButtonElement>('.paint-actions button')
 const status=root.querySelector<HTMLElement>('[role=status]')!
 const history:ImageData[]=[]
 let tool='Brush',x=width/2,y=height/2,startX=x,startY=y
 let drawing=false,dirty=false,automatic=false
 let pointer:number|undefined
 const easel=root.querySelector<HTMLElement>('.easel')!
 const eyes=document.createElement('div')
 eyes.className='nosy'
 eyes.innerHTML='<span></span><span></span>'
 eyes.hidden=true
 const autograph=document.createElement('div')
 autograph.className='autograph'
 autograph.hidden=true
 autograph.innerHTML='<img src="./hand.webp" alt=""><b>Brat.</b>'
 easel.append(eyes,autograph)
 const challenge=document.createElement('div')
 challenge.className='paint-challenge'
 challenge.hidden=true
 root.append(challenge)
 let stamped=false
 function stamp(){
  stamped=true;dismiss()
  const proof=document.createElement('div')
  proof.className='paint-proof';proof.textContent='NEEDS MORE ME'
  easel.append(proof)
  const erase=()=>{
   dismiss()
   const reply=document.createElement('div')
   reply.className='paint-proof';reply.style.left='58%';reply.textContent='RUDE'
   easel.append(reply);setTimeout(()=>reply.remove(),1650)
   status.textContent='That was an original. Now it’s a limited edition of zero.'
   setTimeout(()=>{
    if(!state.cooperative&&status.isConnected&&status.textContent?.startsWith('That was an original')){
     status.innerHTML='<span class="critic5">★☆☆☆☆ Artist resistant to constructive criticism.</span>'
    }
   },1800)
  }
  ask('Erase stamp',erase)
  status.textContent='A tiny curatorial adjustment. Try the eraser.'
 }
 let dodged=false,delay=0
 function dismiss(){
  const visible=!challenge.hidden
  if(visible)status.textContent='Canvas ready.'
  clearTimeout(delay)
  easel.querySelectorAll('.squatter,.paint-proof').forEach(el=>el.remove())
  eyes.hidden=autograph.hidden=challenge.hidden=true
  challenge.replaceChildren()
  return visible
 }
 function ask(label:string,respond:()=>void){
  challenge.hidden=false
  const b=document.createElement('button')
  b.textContent=label
  b.onclick=()=>{respond();canvas.focus({preventScroll:true})}
  challenge.replaceChildren(b)
  if(label.includes('Better')){
   const decline=document.createElement('button')
   decline.textContent='Keep my ink'
   decline.onclick=()=>{dismiss();status.textContent='Fine. I’ll wear the pink myself.'}
   challenge.append(decline)
  }
 }
 function refuse(){
  state.unsigned=true
  state.remember('signature')
  dismiss()
  status.textContent='REJECTED. I was going to thank you in my speech.'
  const stamp=document.createElement('strong')
  stamp.className='denied'
  stamp.textContent='REJECTED'
  easel.append(stamp)
  setTimeout(()=>stamp.remove(),1100)
 }
 function signLater(){
  clearTimeout(delay)
  delay=window.setTimeout(()=>{
   if(!state.vain||!root.offsetWidth||!root.closest('article')?.contains(document.activeElement)||drawing||!model.hidden||!state.encounter('signature'))return
   dismiss()
   autograph.hidden=false
   status.textContent='Hold still. I’m just adding the most valuable six letters.'
   ask('Remove signature',refuse)
   undo.disabled=false
  },challenge.hidden?5200:14000)
 }
 function shoo(){
  if(!dodged){
   clearTimeout(delay)
   dodged=true
   eyes.style.left=parseFloat(eyes.style.left)>50?'26%':'74%'
   status.textContent='Missed. I saw that coming.'
   ask('Erase eyes again',shoo)
   return
  }
  state.erased=true
  state.remember('eyes')
  dismiss()
  status.textContent='I hope you’re happy. I can’t see whether you are.'
  const tear=document.createElement('span')
  tear.className='tear'
  tear.style.left=eyes.style.left
  tear.style.top=eyes.style.top
  easel.append(tear)
  setTimeout(()=>tear.remove(),1100)
  signLater()
 }
 function watch(){
  dismiss()
  eyes.style.left=Math.max(18,Math.min(82,(x+startX)*50/width))+'%'
  eyes.style.top=Math.max(21,Math.min(79,(y+startY)*50/height))+'%'
  eyes.style.width=Math.max(16,Math.min(37,Math.abs(x-startX)*76/width))+'%'
  eyes.hidden=false
  status.textContent='I’m not staring. I’m sitting for the next one.'
  ask('Erase eyes',shoo)
 }
 colour.onchange=()=>{
  if(!challenge.hidden||!state.encounter('ink'))return
  status.textContent='Your colour is certainly available.'
  ask('Use Objectively Better™',()=>{
   colour.value='#ff167d'
   status.textContent='There. A little less municipal.'
   dismiss()
  })
 }
 canvas.addEventListener('pointermove',e=>{
  if(eyes.hidden)return
  const r=eyes.getBoundingClientRect()
  eyes.style.setProperty('--dx',Math.max(-24,Math.min(24,(e.clientX-r.left-r.width/2)/4))+'%')
  eyes.style.setProperty('--dy',Math.max(-20,Math.min(20,(e.clientY-r.top-r.height/2)/4))+'%')
 })
 canvas.addEventListener('pointerdown',e=>{
  if(tool==='Eraser'&&easel.querySelector('.paint-proof')&&!challenge.hidden){
   e.stopImmediatePropagation();challenge.querySelector('button')?.click();return
  }
  if(tool!=='Eraser'||eyes.hidden)return
  const r=eyes.getBoundingClientRect()
  if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){
   e.stopImmediatePropagation()
   shoo()
  }
 },true)
 function choose(name:string){
  tool=name
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.title===name)))
  if(name==='Eraser'&&!model.hidden&&state.encounter('eraser')){
   model.classList.add('flinch')
   status.textContent='I’ll just stand over here.'
  }else model.classList.remove('flinch')
 }
 buttons.forEach(b=>b.addEventListener('click',()=>choose(b.title)))
 choose(tool)
 function blank(){
  ctx.fillStyle='white'
  ctx.fillRect(0,0,width,height)
 }
 blank()
 undo.disabled=true
 function remember(){
  history.push(ctx.getImageData(0,0,width,height))
  if(history.length>18)history.shift()
  undo.disabled=false
  dirty=true
 }
 function begin(){
  if(drawing)return
  clearTimeout(delay)
  if(!autograph.hidden)dismiss()
  canvas.dataset.drawing="true"
  drawing=true
  startX=x
  startY=y
  remember()
  stroke(x,y)
 }
 function stroke(nx:number,ny:number){
  ctx.strokeStyle=tool==='Eraser'?'white':colour.value
  ctx.lineWidth=Number(size.value)
  ctx.lineJoin=ctx.lineCap='round'
  ctx.beginPath()
  if(tool==='Brush'||tool==='Eraser'){
   ctx.moveTo(x,y)
   ctx.lineTo(nx,ny)
  }else{
   ctx.putImageData(history.at(-1)!,0,0)
   if(tool==='Line'){ctx.moveTo(startX,startY);ctx.lineTo(nx,ny)}
   if(tool==='Box')ctx.rect(startX,startY,nx-startX,ny-startY)
   if(tool==='Oval')ctx.ellipse((nx+startX)/2,(ny+startY)/2,Math.abs(nx-startX)/2,Math.abs(ny-startY)/2,0,0,Math.PI*2)
  }
  ctx.stroke()
  x=nx
  y=ny
 }
 function finish(){
  if(!drawing)return
  delete canvas.dataset.drawing
  drawing=false
  pointer=undefined
  if((state.vain||tool==='Line')&&model.hidden&&['Line','Box'].includes(tool)&&state.encounter(tool==='Line'?'perch':'frame')){
   dismiss()
   const prop=document.createElement('img')
   prop.className='squatter'
   prop.alt=''
   prop.src=tool==='Line'?'./pigeon.webp':'./head.webp'
   prop.style.left=Math.max(16,Math.min(84,(x+startX)*50/width))+'%'
   prop.style.top=Math.max(33,Math.min(85,(y+startY)*50/height))+'%'
   easel.append(prop)
   status.textContent=tool==='Line'?'A perfectly good perch.':'Oh good. My own office.'
   ask(tool==='Line'?'Shoo!':'Evict David',()=>{dismiss();status.textContent='I’ll take my business elsewhere.'})
  }else if(model.hidden&&tool!=='Eraser'&&(tool==='Oval'||Math.hypot(x-startX,y-startY)>65)&&state.encounter('eyes'))watch()
  if(!stamped&&model.hidden&&!state.cooperative&&state.vain&&tool==='Brush'&&challenge.hidden)stamp()
  if(model.hidden&&autograph.hidden)signLater()
  if(tool==='Eraser'&&challenge.hidden&&state.encounter('dust')){
   status.textContent='Evidence removed. I shall remember everything.'
   const dust=document.createElement('strong')
   dust.className='denied'
   dust.textContent='CLASSIFIED'
   easel.append(dust)
   setTimeout(()=>dust.remove(),1300)
  }
  if(history.length===3&&state.encounter('critic'))status.textContent=state.lowered?'I see the new standards are working.':'Bold. Is the perspective on leave?'
 }
 function position(e:PointerEvent):[number,number]{
  const r=canvas.getBoundingClientRect()
  return [(e.clientX-r.left)*width/r.width,(e.clientY-r.top)*height/r.height]
 }
 canvas.onpointerdown=e=>{
  react()
  if(e.button!==0||pointer!==undefined)return
  finish()
  cursor.hidden=true
  pointer=e.pointerId
  canvas.setPointerCapture(pointer)
  ;[x,y]=position(e)
  begin()
 }
 canvas.onpointermove=e=>{if(pointer===e.pointerId)stroke(...position(e))}
 canvas.onpointerup=e=>{if(pointer===e.pointerId){stroke(...position(e));finish()}}
 canvas.onlostpointercapture=e=>{if(pointer===e.pointerId)finish()}
 canvas.onblur=()=>{cursor.hidden=true;finish()}
 canvas.onkeydown=e=>{
  if(pointer!==undefined||(!e.key.startsWith('Arrow')&&e.key!==' '))return
  e.preventDefault()
  const step=e.shiftKey?30:6
  const nx=Math.max(0,Math.min(width,x+(e.key==='ArrowRight'?step:e.key==='ArrowLeft'?-step:0)))
  const ny=Math.max(0,Math.min(height,y+(e.key==='ArrowDown'?step:e.key==='ArrowUp'?-step:0)))
  if(e.key===' '){if(!e.repeat)drawing?finish():begin()}
  else if(drawing)stroke(nx,ny)
  else{x=nx;y=ny}
  cursor.hidden=false
  cursor.style.left=x/width*100+'%'
  cursor.style.top=y/height*100+'%'
 }
 clear.onclick=()=>{finish();dismiss();remember();blank();status.textContent='Canvas cleared. Undo restores it.'}
 undo.onclick=()=>{
  if(!autograph.hidden){refuse();return}
  finish()
  dismiss()
  const prior=history.pop()
  if(prior)ctx.putImageData(prior,0,0)
  undo.disabled=!history.length
  status.textContent='Last change undone.'
 }
 function layer(visible:boolean){
  model.hidden=keep.hidden=reject.hidden=!visible
  portrait.hidden=visible
  model.classList.remove('flinch')
  if(!visible)automatic=false
 }
 function offer(){
  dismiss()
  layer(true)
  status.textContent=state.cooperative||!state.vain?'Portrait preview. Keep or reject?':'I’ve supplied the subject. You may do the background.'
 }
 portrait.onclick=offer
 reject.onclick=()=>{
  layer(false)
  state.rejected=true
  state.remember('reject')
  status.textContent=state.cooperative||!state.vain?'Portrait removed.':'Removing the focal point. Brave.'
  portrait.focus()
 }
 keep.onclick=()=>{
  if(!model.naturalWidth)return
  finish()
  remember()
  const h=height*.86,w=h*model.naturalWidth/model.naturalHeight
  const leaning=model.classList.contains('flinch')
  ctx.save()
  ctx.translate(width*(leaning ? .73 : .5),height-h/2)
  if(leaning)ctx.rotate(Math.PI/20)
  ctx.drawImage(model,-w/2,-h/2,w,h)
  ctx.restore()
  layer(false)
  state.praisedArt=true
  state.remember('keep')
  status.textContent=state.cooperative||!state.vain?'Portrait added.':'You have an excellent eye. Both of mine, in fact.'
  portrait.focus()
 }
 save.onclick=()=>saveDocument(canvas.toDataURL('image/png'))
 exportPng.onclick=()=>{
  const link=document.createElement('a')
  link.download='BRAT-OS.png'
  link.href=canvas.toDataURL('image/png')
  link.click()
  status.textContent=model.hidden?'PNG export requested.':'Exported without the preview. Choose Keep to include it.'
 }
 function load(content:string){
  finish();dismiss();layer(false)
  const image=new Image()
  image.onload=()=>{
   finish();remember()
   ctx.clearRect(0,0,width,height)
   ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height)
   ctx.drawImage(image,0,0,width,height)
   dirty=true
   status.textContent='Document opened.'
  }
  image.src=content
 }
 return {root,dismiss,load,canLoad:()=>!dirty||confirm("Open this image over the current painting? Undo will restore it."),refresh(){
  if(!state.vain&&(easel.querySelector('.paint-proof')||!autograph.hidden||easel.querySelector('.squatter[src$="head.webp"]')))dismiss()
  if(state.cooperative){dismiss();easel.querySelectorAll('.tear,.denied').forEach(el=>el.remove())}
  if(automatic&&(state.quiet()||state.status('EgoService.exe')!=='Running')){
   layer(false)
   status.textContent='Canvas ready.'
  }
 },invite(){
  if(!dirty&&challenge.hidden&&model.hidden&&root.offsetWidth&&state.status('EgoService.exe')==='Running'&&state.encounter('portrait')){
   automatic=true
   offer()
  }
 }}
}

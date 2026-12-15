import {encounters} from './encounters'
import {icon} from './icons'
import './mischief.css'

// Each print has two states. Coordinates are percentages of a 5:3 plate.
type Draw = (answered:boolean)=>void
type Trick = [string,string,string,string,Draw]
const dialog=document.createElement('dialog')
dialog.className='raised mischief'
dialog.ariaLabel='System interruption'
document.body.append(dialog)
const plate=document.createElement('div')
plate.className='plate'
plate.ariaHidden='true'
const colors=['#ff5332','#f8f1d5','#ff78be','#ceff14','#69d9ff','#ffc424']
function piece(content:string,x:number,y:number,width:number,angle=0,style=''){
 const el=document.createElement('span')
 Object.assign(el.style,{left:x+'%',top:y+'%',width:width+'%',rotate:angle+'deg'})
 el.innerHTML=content;el.className=style;plate.append(el)
 return el
}
const pic=(name:string,x=50,y=50,size=38,a=0,style='')=>piece('<img alt="" src="./'+name+'.webp">',x,y,size,a,style)
const ink=(s:string,x=50,y=50,size=12,a=0)=>piece('<strong style="font-size:'+size+'cqw">'+s+'</strong>',x,y,100,a)
const sticker=(s:string,x:number,y:number,a=0)=>piece('<em>'+s+'</em>',x,y,70,a)
const repeat=(n:number,fn:(i:number)=>void)=>{for(let i=0;i<n;i++)fn(i)}
function ring(n:number,r:number,fn:(x:number,y:number,i:number)=>void){
 repeat(n,i=>{const a=i*2*Math.PI/n;fn(50+r*Math.cos(a),50+1.5*r*Math.sin(a),i)})
}
function windowCard(s:string,x:number,y:number,w=35,a=0){
 return piece('<b>'+s+'　×</b>',x,y,w,a,'mini')
}
const tricks:Trick[]=[
 ['Joint custody','My Computer? Interesting choice of pronoun.','Check ownership','OUR computer. You can have Thursdays.',yes=>{
 ink(yes?'OURS':'MINE',50,51,26)
 pic('head',yes?24:78,65,41,-12)
 if(yes)pic('head',78,63,41,12,'mirror')
 sticker(yes?'50 / 50':'PROPERTY OF ME',50,79,-8)
 }],
 ['Renaissance Setup','Your taste drivers are from 1491.','Install Italy','Installed 14 GB of cheekbone. No room for Excel.',yes=>{
 if(yes)pic('column',50,50,29)
 if(yes)repeat(6,i=>pic('head',i*18+5,55,33,i*5-15))
 else pic('disk',50,44,40,-9)
 piece('<i style="width:'+(yes?100:12)+'%"></i>',50,83,75,0,'meter')
 sticker(yes?'FLORENCE • 100%':'1491 • 12%',50,21,5)
 }],
 ['Disk check','Please insert disk 2 of 847.','Use a banana','Drive B: has ripened. Your warranty has not.',yes=>{
 ink('B:',27,50,37)
 pic('disk',68,50,48)
 if(yes)pic('banana',65,31,45,36,'drop')
 }],
 ['System administrator','Your password needs one uppercase fish.','Promote Gerald','Gerald changed the password. He forgot it.',yes=>{
 pic('fish',50,52,60,-6)
 if(yes){pic('crown',71,22,18,8);sticker('ADMINISTRATOR',48,83,-4)}
 else sticker('GUEST',50,82,4)
 }],
 ['Version control','You named a folder FINAL. That’s adorable.','Make it final','One hundred finals. Still a draft.',yes=>{
 const cols=yes?10:1
 repeat(cols*cols,i=>piece(icon(1),50+((i%cols)-(cols-1)/2)*10,44+(Math.floor(i/cols)-(cols-1)/2)*9,yes?6:34))
 sticker(yes?'FINAL_final_REAL_100':'FINAL',50,80,-5)
 }],
 ['Print queue','The printer needs cyan to print your apology.','Print in tears','Beautiful. Completely illegible.',yes=>{
 pic('printer',50,45,51,-7)
 if(yes)repeat(13,i=>piece('',24+i*4,24+i*13%36,3,0,'drip'))
 sticker(yes?'S O R R Y':'NO CYAN',51,50,-7)
 }],
 ['File compression','Your portfolio is mostly air.','Zip it','A career, now available as a postage stamp.',yes=>{
 repeat(5,i=>pic(['berry','tin','eye','shoe','disk'][i],yes?50:14+18*i,50,yes?8:29,i*13-20))
 if(yes){piece('',50,50,15,0,'stamp');pic('hand',85,52,52)}
 }],
 ['Exhibition opening','This folder has never been exhibited.','Invite critics','Three critics attended. Two were the same man.',yes=>{
 piece(icon(1),50,40,28,0,'gilt')
 if(yes)repeat(3,i=>{pic(i===1?'pigeon':'head',22+i*28,89,29,i*10-10);sticker(['2/10','Derivative','2/10'][i],22+i*28,65,i*8-9)})
 }],
 ['Family values','These files have families.','Meet them','You just made Thanksgiving incredibly awkward.',yes=>{
 piece(icon(3),50,52,40)
 if(yes)repeat(4,i=>piece(icon(3),[14,30,70,86][i],76,14,i*10-15,'hop'))
 sticker(yes?'DAD?':'LAST KNOWN ADDRESS',50,19,-4)
 }],
 ['Evidence locker','Deleting your browser history? Very conceptual.','Shred evidence','We made confetti for your hearing.',yes=>{
 if(!yes)piece(icon(2),50,50,43)
 else repeat(44,i=>piece('',i*37%100,i*23%100,2,i*43,'confetti'))
 ink(yes?'OOPS':'TOP SECRET',50,50,yes?26:12,-9)
 }],
 ['Lost and found','We found your motivation in the bin.','Restore it','It saw your calendar and left.',yes=>{
 windowCard('Monday',48,54,56)
 pic('brain',yes?95:50,yes?9:54,32,yes?70:-10,yes?'flee':'')
 if(yes)sticker('RESIGNED',47,57,-12)
 }],
 ['Compost wizard','Your old ideas are biodegradable.','Add water','Congratulations on your first original thought.',yes=>{
 pic('toilet',50,70,21)
 if(yes)pic('butterfly',78,19,18,-22,'hop')
 if(yes)repeat(7,i=>pic('flower',23+i*9,45-Math.sin(i*.53)*24,21,i*37,'spin'))
 else pic('disk',50,36,23,20)
 }],
 ['Exit interview','We haven’t finished talking.','Close harder','Fine. I’ll take the door with me.',yes=>{
 windowCard('Goodbye',yes?88:50,yes?12:50,48,yes?32:0)
 if(yes)pic('hand',35,62,70,158,'push')
 else pic('lips',50,58,27)
 }],
 ['Window nursery','You closed a parent window.','Check dependents','You’re legally responsible for the pop-ups.',yes=>{
 if(yes)repeat(9,i=>windowCard('baby '+(i+1),18+i%3*32,22+Math.floor(i/3)*30,26,i%2?7:-7))
 else windowCard('Mother.exe',50,50,64)
 }],
 ['Curtain call','Leaving before the standing ovation?','Take a bow','The audience was entirely paid in exposure.',yes=>{
 if(yes)pic('disco',22,21,26,0,'spin')
 pic('head',50,51,41,yes?63:0)
 repeat(6,i=>pic('hand',i<3?10:90,21+i%3*30,29,i<3?180:0,yes?'hop':''))
 }],
 ['Witness protection','Your window wants a new identity.','Issue disguise','Never seen this folder in my life.',yes=>{
 piece(icon(1),50,52,56)
 pic('eye',42,51,12);pic('eye',59,51,12)
 if(yes){pic('shades',50,50,40);pic('banana',50,69,24,180)}
 }],
 ['Manual alignment','You call that centred?','Let me do it','There. Off by exactly one pixel. Live with it.',yes=>{
 piece('',50,50,100,0,'axis')
 windowCard('Untitled',yes?50.3:24,yes?50:68,32,yes?0:-14)
 pic('hand',yes?85:63,49,41,0,'push')
 }],
 ['Elastic licence','You pulled a window muscle.','Stretch gently','Gently, I said.',yes=>{
 const card=windowCard('Physio.exe',50,50,yes?93:29)
 if(yes)card.style.scale='1 .44'
 pic('lips',50,56,yes?65:16,0,yes?'stretch':'')
 }],
 ['Gravity settings','Gravity is an optional dependency.','Uninstall','Your files are on the ceiling. Get a broom.',yes=>{
 repeat(6,i=>piece(icon(i),10+i*16,yes?12+i%2*8:80,14,yes?180+i*5:0,yes?'rise':''))
 if(yes)pic('hand',51,75,46,87)
 }],
 ['Window shopping','You dragged that through a very expensive district.','Check price','Three months’ rent. No natural light.',yes=>{
 windowCard('Studio',50,52,57)
 if(yes){piece('',50,53,55,-4,'bars');sticker('€ 4,800 / mo',51,39,-12)}
 else pic('flower',49,57,20)
 }],
 ['Time management','You weren’t using those minutes.','Rewind','It’s Monday again. That one’s on you.',yes=>{
 ring(12,26,(x,y,i)=>ink(String((i+2)%12+1),x,y,5))
 pic('hand',50,50,32,0,yes?'reverse':'')
 if(yes)sticker('MONDAY',50,76,6)
 }],
 ['Lunch break','Your processor has unionised.','Provide lunch','It ate the taskbar first.',yes=>{
 piece('<b>Start　　▰ ▰ ▰　　12:00</b>',50,54,74,0,'lunch')
 pic('burger',50,52,32)
 pic('lips',yes?50:12,53,yes?68:22,0,yes?'chew':'')
 }],
 ['Time zone','Choose your current location.','Somewhere else','Welcome to 3:74 PM, International Waters.',yes=>{
 ink(yes?'3:74':'12:00',50,48,29)
 if(yes){piece('',50,80,110,-6,'tide');pic('fish',55,59,39,-14,'swim')}
 }],
 ['Snooze','Your alarm has anxiety.','Five more minutes','It has invited four friends for support.',yes=>{
 repeat(yes?5:1,i=>{const x=[50,17,83,22,78][i],y=[49,26,26,76,76][i];pic('alarm',x,y,20,0,yes?'hop':'');sticker('07:0'+i,x,y+14,i*4-7)})
 }],
 ['Pointer review','Your mouse applied for management.','Approve raise','It now points at things you already did.',yes=>{
 pic('hand',50,54,61,-16,yes?'follow':'')
 if(yes){sticker('SENIOR POINTER',52,80,-6);ink('★',57,39,12)}
 }],
 ['Motion sickness','The eye would like you to slow down.','Spin faster','Lovely. Now the wallpaper needs a bucket.',yes=>{
 piece('',50,50,115,0,yes?'whirl spin':'whirl')
 pic('eye',50,50,yes?43:23,0,yes?'wobble':'')
 }],
 ['Screen saver','Hello? Am I still being perceived?','Blink twice','Thank you. That was legally binding.',yes=>{
 pic('tv',50,50,55);pic('eye',46,53,24,0,yes?'blink':'')
 if(yes)sticker('CONSENT RECORDED',50,73,-10)
 }],
 ['Divine support','God is typing…','Read reply','“Have you tried turning yourself off and on?”',yes=>{
 pic('phone',50,50,39,yes?14:0);pic('hand',19,35,48,154)
 pic('hand',81,65,48,-24)
 ink(yes?'⚡':'...',50,51,21)
 if(yes)sticker('TICKET CLOSED',51,81,4)
 }],
 ['Spell check','You used a perfectly good word. How basic.','Add drama','Your sentence has been nominated for an Oscar.',yes=>{
 ink(yes?'OH!':'oh.',50,50,yes?35:8,yes?-12:0)
 if(yes)repeat(4,i=>pic('lips',i<2?14:85,i%2?80:19,24,i*28,'chew'))
 }],
 ['Font police','Your document contains traces of good taste.','Make it worse','Seven fonts. One restraining order.',yes=>{
 ;[...'ELEGANT'].forEach((c,i)=>{
 const el=ink(c,10+i*13,yes?32+i*21%44:50,yes?12+i:13,yes?i*14-42:0)
 if(yes){el.style.fontFamily=['Georgia','Impact','monospace','cursive'][i%4];el.style.color=['blue','red','black'][i%3]}
 })
 }],
 ['Terms of service','Would you like to shut down or discuss our relationship?','Discuss','I need space. About 40 GB.',yes=>{
 pic('lips',yes?18:50,50,yes?29:56)
 if(yes){pic('disk',84,50,25);ink('← 40GB →',50,50,6)}
 }],
 ['Emotional update','Installing unnecessary emotions.','Skip feelings','Too late. The hard drive misses its mother.',yes=>{
 pic('disk',50,50,46)
 pic('eye',50,38,19)
 if(yes)repeat(5,i=>piece('',45+i*3,50+i*6,2,0,'tear'))
 sticker(yes?'FEELINGS • 101%':'APATHY • 0%',50,86,-3)
 }]
]

const cues:Record<number,string>={
 1:'Drag to install',2:'Slide in the banana',4:'Tap to duplicate',6:'Drag to compress',
 10:'Flick to release',11:'Tap to water',16:'Drag to align',17:'Pull sideways',
 18:'Swipe up',20:'Drag to rewind',24:'Move the pointer',25:'Move to spin',26:'Tap to blink',28:'Tap to shout'
}
export const deck=encounters()
const title=document.createElement('header')
const msg=document.createElement('p')
msg.setAttribute('aria-live','polite')
const controls=document.createElement('div')
controls.className='responses'
const list=document.createElement('div')
list.className='processes'
dialog.append(title,plate,msg,controls,list)
const close=()=>{dialog.close();dialog.classList.remove('comic')}
let beep:(f:number,d?:number)=>void=()=>{}
export function connect(fn:typeof beep){beep=fn}
export const interrupted=()=>dialog.open
export function dismiss(){if(dialog.open)close()}
dialog.onclick=e=>e.stopPropagation()
dialog.onkeydown=e=>{
 e.stopPropagation()
 if(e.key==='Escape'&&dialog.classList.contains('comic'))close()
}
function button(parent:HTMLElement,label:string,fn:()=>void){
 const b=document.createElement('button')
 b.textContent=label;b.onclick=fn;parent.append(b)
 return b
}
function frame(name:string,manager:boolean,comic=false){
 dialog.classList.toggle('comic',comic)
 title.innerHTML=icon(5)+name
 button(title,'×',close).ariaLabel='Close'
 list.hidden=!manager
 plate.hidden=manager
 list.replaceChildren();controls.replaceChildren()
 if(!dialog.open){
  if(comic)dialog.show()
  else dialog.showModal()
 }
}
export function manager(selected=-1){
 frame('Task Manager',true)
 msg.textContent='32 questionable processes. Select one to run it.'
 tricks.forEach(([name],i)=>{
 const b=button(list,String(i+1).padStart(2,'0')+'   '+name,()=>play(i,true))
 if(i===Math.max(0,selected))b.focus()
 })
 button(controls,'Back to work',close)
}
export function play(id:number,fromList=false,comic=false,answeredAction?:(id:number)=>void){
 deck.remember(id)
 const [name,prompt,action,result,draw]=tricks[id]
 frame(name+'.exe',false,comic)
 msg.textContent=prompt
 plate.style.backgroundColor=colors[id%colors.length]
 plate.replaceChildren()
 draw(false)
 const cue=cues[id]
 if(cue)sticker(cue,50,94,0).classList.add('cue')
 let answered=false
 const finish=()=>{
 if(answered)return
 answered=true
 plate.replaceChildren()
 plate.style.backgroundColor=colors[(id+3)%colors.length]
 draw(true);msg.textContent=result
 answeredAction?.(id)
 beep(340+id*17,.38)
 controls.replaceChildren()
 if(fromList)button(controls,'Task Manager',()=>manager(id)).focus()
 else button(controls,'Fine.',close).focus()
 if(!comic)button(controls,'Make it worse',()=>play((id+1)%tricks.length,fromList))
 }
 button(controls,action,finish).focus()
 button(controls,fromList?'Task Manager':'Absolutely not',fromList?()=>manager(id):close)
 beep(230+id*11,.18)
 let startX=0,startY=0,taps=0
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 plate.onpointerdown=e=>{
 if(answered||!cue)return
 startX=e.clientX;startY=e.clientY
 plate.setPointerCapture(e.pointerId)
 if([4,11,26,28].includes(id)){
 taps++
 if(id===4)piece(icon(1),15+taps*15,20+taps%2*45,18,taps*11)
 if(id===11)pic('flower',22+taps*14,40-taps*5,18)
 if(id===26&&!still)plate.children[1].animate([{scale:'1 .04'},{scale:'1 1'}],250)
 if(id===28)plate.children[0].setAttribute('style','left:50%;top:50%;width:100%;scale:'+taps)
 beep(180*taps,.15)
 if(taps>=([4,11].includes(id)?4:2))finish()
 }
 }
 plate.onpointermove=e=>{
 const r=plate.getBoundingClientRect()
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 const first=plate.children[0] as HTMLElement
 if(id===24&&!still){first.style.left=x*100+'%';first.style.top=y*100+'%'}
 if(answered||!cue)return
 if(id===24||id===25){
 if(!still&&id===25)first.style.rotate=x*540+'deg'
 if(++taps>=14)finish()
 return
 }
 if(!plate.hasPointerCapture(e.pointerId)||[4,11,26,28].includes(id))return
 const dx=(e.clientX-startX)/r.width,dy=(startY-e.clientY)/r.height
 const amount=Math.min(1,(id===18?Math.max(0,dy):Math.abs(dx))*3)
 if(!still)switch(id){
 case 1:plate.querySelector('i')!.style.width=amount*100+'%';break
 case 2:first.style.translate=(-50+amount*90)+'% -50%';break
 case 6:plate.querySelectorAll('span:not(.cue)').forEach(el=>(el as HTMLElement).style.scale=String(1-amount*.8));break
 case 10:(plate.children[1] as HTMLElement).style.left=x*100+'%';break
 case 16:(plate.children[1] as HTMLElement).style.left=24+amount*26+'%';break
 case 17:first.style.scale=1+amount*2+' 1';break
 case 18:plate.querySelectorAll('span:not(.cue)').forEach(el=>(el as HTMLElement).style.top=80-amount*65+'%');break
 case 20:(plate.children[12] as HTMLElement).style.rotate=-amount*360+'deg';break
 }
 if(amount===1)finish()
 }
}


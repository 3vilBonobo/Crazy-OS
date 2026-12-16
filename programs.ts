import {calculatorShow,commandShow} from './antics'
import {Calculator} from './calculator'
import {paint} from './paint'
import type {Personality} from './personality'
import type {DivaTool} from './diva'
import './programs.css'

function calculator(state:Personality,refresh:()=>void,react:(tool:DivaTool,action?:string)=>void){
 const calc=new Calculator()
 const root=document.createElement('div')
 root.className='calculator'
 root.tabIndex=0
 const keys=['C','Backspace','%','/','7','8','9','*','4','5','6','-','1','2','3','+','±','0','.','=']
 const symbols:Record<string,string>={Backspace:'⌫','/':'÷','*':'×','-':'−'}
 root.innerHTML=`<div class="readout inset"><small></small><output>0</output></div>
 <div class="keypad">${keys.map(k=>`<button data-key="${k}" ${k==='Backspace'?'aria-label="Backspace"':''}>${symbols[k]??k}</button>`).join('')}</div>
 <div role="status">Ready</div>`
 const line=root.querySelector('small')!
 const answer=root.querySelector('output')!
 const status=root.querySelector<HTMLElement>('[role=status]')!
 const act=calculatorShow(root,state,refresh)
 function press(key:string){
  act.clear()
  react('calculator',key)
  const cleared=key==='C'&&calc.display!=='0'
  const result=calc.press(key)
  answer.textContent=calc.display
  line.textContent=calc.expression
  status.textContent=(result?state.calculate(result):cleared&&state.encounter('clear')?'There goes my contribution.':'')||'Ready'
  if(key==='='||!result)act.show(result,cleared,key)
 }
 root.onclick=e=>{
  const key=(e.target as HTMLElement).dataset.key
  if(key)press(key)
 }
 root.onkeydown=e=>{
  if(e.ctrlKey||e.altKey||e.metaKey)return
  if(e.key==='Enter'&&e.target!==root)return
  const key=e.key==='Enter'?'=':e.key==='Delete'||e.key==='c'?'C':e.key
  if(keys.includes(key)){e.preventDefault();root.focus();press(key)}
 }
 return {root,act}
}

function terminal(state:Personality,refresh:()=>void,react:(tool:DivaTool,action?:string)=>void){
 const form=document.createElement('form')
 form.className='command-line'
 form.innerHTML=`<div role="log" tabindex="0">BRAT.OS [Department of Selective Obedience]\nType “help” for commands.</div>
 <div class="command-hint" role="status"></div>
 <div class="prompt-row"><span></span><input aria-label="Command" autocapitalize="off" autocomplete="off" spellcheck="false" enterkeyhint="go"><button type="submit">Run</button></div>`
 const log=form.querySelector<HTMLElement>('[role=log]')!
 const prompt=form.querySelector('span')!
 const input=form.querySelector('input')!
 const hint=form.querySelector<HTMLElement>('.command-hint')!
 const history:string[]=[]
 let hintTimer=0
 function clearHint(){
  clearTimeout(hintTimer)
  hint.textContent=''
 }
 function invite(){
  clearHint()
  if(input.value||state.cooperative)return
  hintTimer=window.setTimeout(()=>{
   if(document.hidden||document.activeElement!==input||input.value||form.querySelector('.antic:not([hidden])'))return
   hint.textContent=state.commandHint(history)
  },4500)
 }
 input.onfocus=invite
 input.onblur=clearHint
 input.oninput=invite
 let index=0
 prompt.textContent=state.prompt
 function append(text:string){
  log.textContent=(log.textContent+'\n'+text).slice(-18000)
  log.scrollTop=log.scrollHeight
 }
 const act=commandShow(form,state,append,refresh)
 function run(text:string){
  const cmd=text.trim()
  if(!cmd)return
  history.push(cmd)
  if(history.length>60)history.shift()
  index=history.length
  react('terminal','run')
  act.clear()
  if(cmd.toLowerCase()==='cls')log.textContent=''
  else{
   const action=cmd.toLowerCase().replaceAll('’',"'")
   const result=state.terminal(action.startsWith('echo ')?cmd:action)
   log.textContent=(log.textContent+'\n\n'+prompt.textContent+' '+cmd+'\n'+(state.speechless&&action!=='help'?'…   [speak]':result)).slice(-18000)
   act.perform(action)
  }
  prompt.textContent=state.prompt
  input.value=''
  input.focus({preventScroll:true})
  log.scrollTop=log.scrollHeight
  refresh()
  invite()
 }
 function recall(step:number){
  index=Math.max(0,Math.min(history.length,index+step))
  clearHint()
  input.value=history[index]??''
  input.focus()
 }
 form.onsubmit=e=>{e.preventDefault();run(input.value)}
 input.onkeydown=e=>{
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();recall(e.key==='ArrowUp'?-1:1)}
 }
 return {root:form,act,clearHint}
}

export function programs(state:Personality,refresh:()=>void,save:(type:'text'|'image',content:string,name:string)=>void,react:(tool:DivaTool,action?:string)=>void){
 const studio=paint(state,(content)=>save('image',content,'BRAT-OS.png'),()=>react('paint','stroke'))
 const calc=calculator(state,refresh,react),shell=terminal(state,refresh,react)
 const apps=new Map<number,HTMLElement>([[10,studio.root],[11,calc.root],[12,shell.root]])
 return {canLoad:studio.canLoad,openImage:studio.load,clear(w:HTMLElement){
  if(w.contains(calc.root))return calc.act.clear()
  if(w.contains(shell.root))return shell.act.clear()
  if(w.contains(studio.root))return studio.dismiss()
  return false
 },refresh(){
  studio.refresh()
  if(state.cooperative){calc.act.clear();shell.clearHint()}
  if(state.cooperative&&!state.speechless)shell.act.clear()
 },open(i:number,w:HTMLElement){
  const root=apps.get(i)
  if(!root)return
  w.append(root)
  if(i===10)setTimeout(()=>{if(w.isConnected&&w.contains(document.activeElement))studio.invite()},10500)
  if(i===11){root.focus();if(!state.cooperative&&state.bill==='due')calc.act.receipt()}
  if(i===12)root.querySelector('input')!.focus()
 }}
}

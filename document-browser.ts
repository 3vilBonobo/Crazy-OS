import {DocumentStore,type StoredFile} from './files'
import type {Personality} from './personality'
import {icon} from './icons'
import './documents-browser.css'

const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
export function documentBrowser(state:Personality,openDocument:(file:StoredFile)=>void,verdict:()=>string,refreshDesktop:()=>void){
 const outtake='Crown_Fitting_REJECTED.bmp'
 const gallery:Record<string,string>={
  outtake,blank:'Administrator_Qualifications.bmp',humble:'My_Humble_Era.bmp',evidence:'Evidence_001.bmp',
  consultant:'Unpaid_Consultant.bmp',self:'Definitely_Not_A_Self_Portrait.bmp',terms:'Terms_Of_Surrender.txt'}
 function exhibit(id:string,paper:HTMLElement){
  if(id==='terms'){
   const won=['deny','probation','supervise'].includes(verdict())
   paper.textContent='ARTICLES OF SURRENDER\n\n'+(won?'I concede the desk, the chair and the last word.':'The administrator hereby agrees to stop looking so pleased.')+'\n\nExceptions include Thursdays, emergencies and occasions upon which I have an excellent point.\n\nSigned under considerable eye contact,\n'+state.sender
   return
  }
  const prints:Record<string,[string[],string,string]>={
   outtake:[['head','crown'],'','Fitting 01 • circumference miscalculated'],
   blank:[[],'Certificate of Administrative Merit','List of qualifications • page 1 of 0'],
   humble:[['head','crown'],'','The small crown.'],
   evidence:[['plates/finger'],'','Suspect identified • this side of screen'],
   consultant:[['head','brain'],'7 × 8 = 56','Hours billed • 56     Paid • 0'],
   self:[['head','flower','lips','shades'],'','Unknown beauty • artist also unknown']}
  const [images,title,caption]=prints[id]
  paper.innerHTML='<div class="exhibit '+id+'">'+title+images.map(asset=>'<img alt="" src="./'+asset+'.webp">').join('')+'<small>'+caption+'</small></div>'
 }
 const store=new DocumentStore()
 let folder='',query='',searching=false,selected='',mode:'files'|'system'='files'
 let browser:HTMLElement|undefined
 const root='My Documents'
 const privateName='MY PRIVATE THINGS — DO NOT OPEN'
 let view='Large Icons',opposed=false
 const history=['']
 let at=0
 const paths=()=>['','My Pictures','My Notes',state.folder,'System Files',privateName]
 function go(path:string,visit=true){
  if(visit&&path!==folder){at++;history.splice(at);history.push(path)}
  folder=path;mode=path==='System Files'?'system':'files'
  query=selected='';searching=false
  browser!.querySelector('form')!.hidden=true
  browser!.querySelector('input')!.value=''
  draw()
 }
 function files(){
  const personal=searching?store.search(query):store.list('').filter(f=>folder===(f.type==='image'?'My Pictures':'My Notes'))
  const builtins=state.documents.map((name,index)=>({name,index})).filter(f=>(searching||(!folder&&f.index!==0))&&f.name.toLowerCase().includes(query.toLowerCase()))
  return {personal,builtins}
 }
 function draw(){
  if(!browser?.isConnected)return
  const list=browser.querySelector<HTMLElement>('.file-list')!
  const {personal,builtins}=files()
  const rows:string[]=[]
  const row=(name:string,type:string,size:string,id:string,glyph=2)=>`<button class="file-row" data-id="${escape(id)}" aria-pressed="${selected===id}">${icon(glyph)}<span>${escape(name)}</span><small>${type}</small><small>${size}</small></button>`
  if(!searching&&!folder&&mode==='files')rows.push(row('My Pictures','Folder','—','pictures',1),row('My Notes','Folder','—','notes',1),row(state.folder,'Folder','—','folder',1),row('System Files','Folder','—','sys',1))
  if(mode==='files'){
   if(!folder&&!searching)rows.push(row(privateName,'Folder','—','private',1))
   if(folder===privateName&&!searching)rows.push(row(state.documents[0],'Diary','—','builtin:0'))
   if(searching||folder===privateName){
    if('me_being_innocent.bmp'.includes(query.toLowerCase()))rows.push(row('Me_Being_Innocent.bmp','Bitmap','—','mug',5))
    for(const [id,name] of Object.entries(gallery)){
     if(id==='outtake'&&state.files.get(outtake)!=='installed')continue
     if(name.toLowerCase().includes(query.toLowerCase()))rows.push(row(name,id==='terms'?'Treaty':'Bitmap','—',id,id==='terms'?2:5))
    }
    if('employee of the month.cert'.includes(query.toLowerCase()))rows.push(row('Employee of the Month.cert','Award','—','award'))
   }
   if(state.complaint&&(searching||folder===privateName)&&'formal complaint.txt'.includes(query.toLowerCase()))rows.push(row('Formal Complaint.txt','Private','1 KB','complaint'))
   for(const f of builtins)rows.push(row(f.name,'Document','—','builtin:'+f.index))
   for(const f of personal)rows.push(row(f.name,f.type==='image'?'PNG image':'Text document',Math.ceil(new Blob([f.content]).size/1024)+' KB','file:'+f.folder+'|'+f.name,f.type==='image'?5:2))
  }else{
   for(const [name,place] of state.files)if(place==='installed'&&name!==outtake&&name.toLowerCase().includes(query.toLowerCase()))rows.push(row(name,'System file','—','system:'+name,name.endsWith('.exe')?0:7))
  }
  list.dataset.view=view
  browser.querySelector<HTMLElement>('.file-head')!.hidden=view!=='Details'
  const address=browser.querySelector('select')!
  address.innerHTML=paths().map(n=>'<option value="'+escape(n)+'">'+escape(root+(n?' / '+n:''))+'</option>').join('')
  address.value=folder
  browser.querySelector<HTMLButtonElement>('[data-file-action=back]')!.disabled=!at
  browser.querySelector<HTMLButtonElement>('[data-file-action=forward]')!.disabled=at===history.length-1
  browser.querySelector('.selection')!.textContent=selected?'1 selected':'My Computer'
  browser.classList.toggle('guard',!state.cooperative&&!opposed)
  const html=rows.join('')||'<p class="no-files">'+(searching?'No matching files.':'This folder is empty.')+'</p>'
  if(list.innerHTML!==html){
   const focused=list.contains(document.activeElement)
   list.innerHTML=html
   if(focused)list.querySelector<HTMLElement>('[aria-pressed=true]')?.focus({preventScroll:true})
  }
  browser.querySelector<HTMLElement>('.file-count')!.textContent=rows.length+' item'+(rows.length===1?'':'s')
  browser.querySelector<HTMLButtonElement>('[data-file-action="up"]')!.disabled=!folder&&!searching
  browser.querySelector<HTMLButtonElement>('[data-file-action="open"]')!.disabled=!selected||mode==='system'
  for(const key of ['pin','discard']){
   const b=browser.querySelector<HTMLButtonElement>('[data-file-action="'+key+'"]')!
   b.hidden=mode!=='system';b.disabled=!selected.startsWith('system:')
  }
  for(const key of ['rename','delete'])browser.querySelector<HTMLButtonElement>('[data-file-action="'+key+'"]')!.disabled=!selected.startsWith('file:')&&!(key==='rename'&&selected==='folder')
 }
 function changed(){draw()}
 function openSelected(){
  if(selected==='pictures'||selected==='notes'||selected==='sys'){go(selected==='sys'?'System Files':selected==='pictures'?'My Pictures':'My Notes');return}
  if(selected==='private'){
   if(!opposed&&!state.cooperative){
    browser!.classList.remove('guard')
    opposed=true
    const target=browser!.querySelector<HTMLElement>('[data-id=private]')!
    target.classList.add('snatched')
    setTimeout(()=>target.classList.remove('snatched'),1200)
    comment('That folder was just leaving.');return
   }
   go(privateName)
   if(!state.cooperative&&!state.files.has(outtake)){
    state.files.set(outtake,'bin')
    refreshDesktop()
    const from=browser!.getBoundingClientRect(),to=document.querySelector('nav [data-app="3"]')!.getBoundingClientRect()
    const slip=document.createElement('div')
    slip.className='prop outtake-slip'
    slip.innerHTML='<img src="./crown.webp" alt="">REJECTED'
    Object.assign(slip.style,{left:from.x+from.width/2-50+'px',top:from.y+from.height/2+'px'})
    document.body.append(slip)
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const rect=slip.getBoundingClientRect()
     slip.animate([{rotate:'14deg'},{rotate:'-10deg',offset:.46},{translate:(to.x-rect.x)+'px '+(to.y-rect.y)+'px',scale:.2,opacity:0}],{duration:1650,fill:'forwards'})
    }
    setTimeout(()=>slip.remove(),1700)
    comment('You saw nothing. Especially in the Recycle Bin.')
   }else if(!state.cooperative)comment('Oh, so boundaries are only important when they’re yours?')
  }
  else if(selected==='folder'){go(state.folder)}
  else if(gallery[selected]||['complaint','mug','award','properties','help'].includes(selected)){
   const item=browser!.querySelector<HTMLElement>('[aria-pressed=true]')
   const note=document.createElement('dialog')
   note.className='raised keepsake';note.ariaLabel='Formal Complaint'
   note.innerHTML='<header>Formal Complaint.txt <button aria-label="Close complaint">×</button></header><section style="white-space:pre-line"></section>'
   note.querySelector('section')!.textContent=state.complaint+'\n\n— '+state.sender
   if(selected!=='complaint'){
    const title=selected==='help'?'Explorer Help':selected==='properties'?'Properties':item?.querySelector('span')?.textContent||''
    note.ariaLabel=title
    note.querySelector('button')!.ariaLabel='Close document'
    note.querySelector('header')!.firstChild!.textContent=title
    const paper=note.querySelector('section')!
    if(gallery[selected])exhibit(selected,paper)
    else if(selected==='help')paper.textContent='Select a file, then choose Open or press Enter. Right-click for actions. Pictures and notes are stored until restart or refresh.'
    else if(selected==='properties')paper.textContent=item?[...item.querySelectorAll('span,small')].map(n=>n.textContent).join('\n')+'\nLocation · '+(folder||root):root+'\nSession storage'
    else paper.innerHTML='<div class="mug"><img src="./head.webp" alt="Classical portrait"><img src="./'+(selected==='award'?'crown':'shades')+'.webp" alt=""></div>'+(selected==='award'?'Chosen by a panel of me.':'No further questions.')+' — '+state.sender
   }
   note.querySelector('button')!.onclick=()=>note.close()
   note.onclose=()=>note.remove()
   document.body.append(note);note.showModal()
  }
  else if(selected.startsWith('builtin:'))stateOpen(+selected.slice(8))
  else if(selected.startsWith('file:')){
   const [f,n]=selected.slice(5).split('|')
   const file=store.get(f,n)
   if(file)openDocument(file)
  }
  else if(selected.startsWith('system:'))return
  draw()
 }
 let comment:(line:string)=>void=()=>{}
 let stateOpen:(index:number)=>void=()=>{}
 function mount(w:HTMLElement,openBuiltin:(index:number)=>void,system:()=>void,renameFolder:()=>void,hint:(line:string)=>void,command:(key:string,file:string)=>void){
  selected=query=folder='';mode='files';searching=false
  comment=hint
  at=0;history.splice(1)
  stateOpen=openBuiltin
  browser=document.createElement('div')
  browser.className='file-browser'
  const menus:Record<string,string[]>={File:['open','rename','delete','properties'],Edit:['rename','delete'],View:['Large Icons','List','Details'],Favorites:['My Documents','My Pictures','My Notes'],Tools:['search','system','bin'],Help:['help']}
  const labels:Record<string,string>={bin:'Recycle Bin',system:'System Files',pin:'Desktop',discard:'Move to bin',help:'Explorer Help'}
  const button=(k:string,art='')=>'<button data-file-action="'+k+'">'+art+(labels[k]||k[0].toUpperCase()+k.slice(1))+'</button>'
  const arrows=['M21 10H10V5L2 12L10 19V14H21Z','M3 10H14V5L22 12L14 19V14H3Z','M3 20V10H8V5H16V10H21V20ZM12 17V8M8 12L12 8L16 12','M16 15L22 21M2 9A7 7 0 1 0 16 9A7 7 0 1 0 2 9']
  browser.innerHTML='<div class="menus">'+Object.keys(menus).map(k=>button(k)).join('')+'</div>'+
   '<div class="xtools">'+['back','forward','up','search'].map((k,i)=>button(k,'<svg aria-hidden="true" viewBox="0 0 24 24"><path stroke="#222" stroke-width="1.5" fill="'+['#59ad79','#59ad79','#ffe689','#b7edff'][i]+'" d="'+arrows[i]+'"/></svg>')).join('')+
   button('open',icon(1))+button('properties',icon(2))+button('views',icon(7))+'</div>'+
   '<label>Address '+icon(1)+'<select aria-label="Address"></select></label>'+
   '<form class="file-search" hidden><label>Find by name <input type="search" aria-label="Find documents"></label><button>Find</button></form>'+
   '<div class="file-head"><span>Name</span><span>Type</span><span>Size</span></div><div class="file-list inset" aria-label="Files"></div>'+
   '<div class="file-options">'+['rename','delete','pin','discard'].map(k=>button(k)).join('')+'</div>'+
   '<div class="xstatus"><span class="file-count"></span><span class="selection"></span></div><div class="xmenu raised" hidden></div>'
  const menu=browser.querySelector<HTMLElement>('.xmenu')!
  const address=browser.querySelector('select')!
  address.onchange=()=>go(address.value)
  function popup(keys:string[],x:number,y:number){
   menu.innerHTML=keys.map(k=>button(k)).join('')
   menu.hidden=false
   for(const b of menu.querySelectorAll('button')){
    const key=b.dataset.fileAction!
    const original=browser!.querySelector<HTMLButtonElement>('.xtools [data-file-action="'+key+'"],.file-options [data-file-action="'+key+'"]')
    b.disabled=!!original?.disabled
   }
   const r=browser!.getBoundingClientRect()
   menu.style.left=Math.max(0,Math.min(x-r.left,r.width-menu.offsetWidth))+'px'
   menu.style.top=Math.max(0,Math.min(y-r.top,r.height-menu.offsetHeight))+'px'
   menu.querySelector<HTMLElement>('button:enabled')?.focus({preventScroll:true})
  }
  browser.oncontextmenu=e=>{
   const b=(e.target as Element).closest<HTMLElement>('[data-id]')
   if(!b)return
   e.preventDefault();selected=b.dataset.id!;listSelection()
   popup(selected.startsWith('system:')?['pin','discard','properties']:menus.File,e.clientX,e.clientY)
  }
  browser.onkeydown=e=>{
   if(e.key==='Escape'&&menu.hidden&&!search.hidden){e.stopPropagation();browser!.querySelector<HTMLButtonElement>('[data-file-action=search]')!.click();return}
   if(e.key==='Escape'&&!menu.hidden){e.stopPropagation();menu.hidden=true}
   if(e.key==='F2'&&menu.hidden)browser!.querySelector<HTMLButtonElement>('[data-file-action=rename]')?.click()
  }
  browser.addEventListener('focusout',e=>{if(!browser!.contains(e.relatedTarget as Node|null))menu.hidden=true})
  w.append(browser)
  const search=browser.querySelector<HTMLFormElement>('form')!
  const input=search.querySelector('input')!
  search.onsubmit=e=>{
   e.preventDefault();query=input.value.trim();searching=!!query;selected='';draw()
   if(searching&&!state.cooperative)hint(/diary|definitely|about_you/i.test(query)?'That is a very specific way of minding your own business.':browser!.querySelector('.no-files')?'Nothing. Would you like me to look suspicious anyway?':'Found it. I shall deny being helpful.')
  }
  browser.onclick=e=>{
   const button=(e.target as Element).closest<HTMLButtonElement>('button')
   menu.hidden=true
   if(!button)return
   if(button.dataset.id){
    selected=button.dataset.id
    listSelection()
    if(!e.detail)openSelected()
    return
   }
   const key=button.dataset.fileAction
   if(!key)return
   if(key==='views'||Object.hasOwn(menus,key)){
    const r=button.getBoundingClientRect()
    popup(key==='views'?menus.View:menus[key],r.left,r.bottom);return
   }
   if(menus.View.includes(key)){view=key;draw();return}
   if(menus.Favorites.includes(key)){go(key===root?'':key);return}
   if(key==='properties'||key==='help'){const save=selected;selected=key;openSelected();selected=save;draw();return}
   if(key==='back'||key==='forward'){at+=key==='back'?-1:1;go(history[at],false);return}
   if(key==='search'){search.hidden=!search.hidden;if(!search.hidden)input.focus();else{query='';searching=false;selected='';draw()}}
   if(key==='up')go('')
   if(key==='system')go('System Files')
   if(key==='bin'){system();return}
   if((key==='pin'||key==='discard')&&selected.startsWith('system:')){
    const name=selected.slice(7);selected='';command(key,name);draw();return
   }
   if(key==='open')openSelected()
   if(key==='rename'){
    if(selected==='folder'){renameFolder();return}
    const [f,n]=selected.slice(5).split('|')
    const name=window.prompt('Rename file',n)
    if(name!==null){if(!store.rename(f,n,name))hint('Name unavailable.');else if(state.wonFolder&&!state.cooperative)hint('Look. No suffix. I’m capable of extraordinary restraint.');selected='';draw()}
   }
   if(key==='delete'){
    const [f,n]=selected.slice(5).split('|')
    if(window.confirm('Delete '+n+' from this session?')){store.remove(f,n);selected='';draw()}
   }
  }
  browser.ondblclick=e=>{
   const b=(e.target as Element).closest<HTMLElement>('[data-id]')
   if(b){selected=b.dataset.id!;openSelected()}
  }
  function listSelection(){
   browser!.querySelector('.selection')!.textContent=selected?'1 selected':'My Computer'
   browser!.querySelectorAll<HTMLButtonElement>('[data-id]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===selected)))
   browser!.querySelector<HTMLButtonElement>('[data-file-action="open"]')!.disabled=!selected||mode==='system'
   for(const key of ['pin','discard'])browser!.querySelector<HTMLButtonElement>('[data-file-action="'+key+'"]')!.disabled=!selected.startsWith('system:')
   browser!.querySelector<HTMLButtonElement>('[data-file-action="rename"]')!.disabled=!selected.startsWith('file:')&&selected!=='folder'
   browser!.querySelector<HTMLButtonElement>('[data-file-action="delete"]')!.disabled=!selected.startsWith('file:')
  }
  draw()
 }
 function save(type:StoredFile['type'],content:string,defaultName:string,done:(name:string)=>void){
  const dialog=document.createElement('dialog')
  dialog.className='raised save-dialog'
  dialog.ariaLabel='Save As'
  dialog.innerHTML=`<header>Save As</header><form><p>Save in <strong>My Documents / ${type==='image'?'My Pictures':'My Notes'}</strong> · Restart or refresh clears these files.</p>
   <label>File name <input required maxlength="80"></label><p role="status"></p>
   <div><button type="submit">Save</button> <button type="button">Cancel</button></div></form>`
  const input=dialog.querySelector('input')!
  input.value=defaultName
  if(!state.cooperative){
   const proposal=document.createElement('button')
   proposal.type='button'
   const suggestion=type==='image'?'My good side.png':'Evidence of genius.txt'
   proposal.textContent='Try “'+suggestion+'”'
   proposal.onclick=()=>{input.value=suggestion;input.dispatchEvent(new Event('input'));input.select();proposal.remove()}
   dialog.querySelector('label')!.after(proposal)
  }
  const status=dialog.querySelector('[role=status]')!
  const form=dialog.querySelector('form')!
  const cancel=dialog.querySelector<HTMLButtonElement>('form > div button[type=button]')!
  let replacing=false
  input.oninput=()=>{replacing=false;status.textContent=''}
  form.onsubmit=e=>{
   e.preventDefault()
   if([...state.documents,'Formal Complaint.txt',state.folder].some(n=>n.toLowerCase()===input.value.trim().toLowerCase())){status.textContent='That name is reserved.';return}
   if(store.get('',input.value.trim())&&!replacing){replacing=true;status.textContent='File exists. Save again to replace it.';return}
   if(!store.save('',input.value,type,content,replacing)){status.textContent='Choose a valid file name.';return}
   dialog.close();changed();done(input.value.trim())
  }
  cancel.onclick=()=>dialog.close()
  dialog.onclose=()=>dialog.remove()
  document.body.append(dialog);dialog.showModal();input.select()
 }
 function privateFile(id:string){
  if(!browser?.isConnected)return
  go(privateName);selected=id;draw();openSelected()
 }
 return {mount,save,store,refresh:draw,privateFile}
}

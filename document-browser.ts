import {DocumentStore,type StoredFile} from './files'
import type {Personality} from './personality'
import {icon} from './icons'
import './documents-browser.css'

const escape=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
export function documentBrowser(state:Personality,openDocument:(file:StoredFile)=>void){
 const store=new DocumentStore()
 let folder='',query='',searching=false,selected='',mode:'files'|'system'='files'
 let browser:HTMLElement|undefined
 const root='My Documents'
 const privateName='MY PRIVATE THINGS — DO NOT OPEN'
 function files(){
  const personal=searching?store.search(query):store.list(folder)
  const builtins=state.documents.map((name,index)=>({name,index})).filter(f=>(searching||!folder)&&f.name.toLowerCase().includes(query.toLowerCase()))
  return {personal,builtins}
 }
 function draw(){
  if(!browser?.isConnected)return
  const list=browser.querySelector<HTMLElement>('.file-list')!
  const {personal,builtins}=files()
  const rows:string[]=[]
  const row=(name:string,type:string,size:string,id:string,glyph=2)=>`<button class="file-row" data-id="${escape(id)}" aria-pressed="${selected===id}">${icon(glyph)}<span>${escape(name)}</span><small>${type}</small><small>${size}</small></button>`
  if(!searching&&!folder&&mode==='files')rows.push(row(state.folder,'Folder','—','folder',1))
  if(mode==='files'){
   if(!folder&&!searching)rows.push(row(privateName,'Folder','—','private',1))
   if(folder===privateName&&!searching)rows.push(row(state.documents[0],'Diary','—','builtin:0'))
   if(state.complaint&&(searching||!folder||folder===privateName)&&'formal complaint.txt'.includes(query.toLowerCase()))rows.push(row('Formal Complaint.txt','Private','1 KB','complaint'))
   for(const f of builtins)rows.push(row(f.name,'Document','—','builtin:'+f.index))
   for(const f of personal)rows.push(row(f.name,f.type==='image'?'PNG image':'Text document',Math.ceil(new Blob([f.content]).size/1024)+' KB','file:'+f.folder+'|'+f.name,f.type==='image'?5:2))
  }else{
   for(const [name,place] of state.files)if(place==='installed'&&name.toLowerCase().includes(query.toLowerCase()))rows.push(row(name,'System file','—','system:'+name,0))
  }
  const html=rows.join('')||'<p class="no-files">No matching files.</p>'
  if(list.innerHTML!==html){
   const focused=list.contains(document.activeElement)
   list.innerHTML=html
   if(focused)list.querySelector<HTMLElement>('[aria-pressed=true]')?.focus({preventScroll:true})
  }
  browser.querySelector<HTMLElement>('.file-path')!.textContent=mode==='system'?'System files':root+(folder?' / '+folder:'')
  browser.querySelector<HTMLElement>('.file-count')!.textContent=rows.length+' item'+(rows.length===1?'':'s')
  browser.querySelector<HTMLButtonElement>('[data-file-action="up"]')!.disabled=!folder&&mode==='files'
  browser.querySelector<HTMLButtonElement>('[data-file-action="open"]')!.disabled=!selected||mode==='system'
  for(const key of ['pin','discard']){
   const b=browser.querySelector<HTMLButtonElement>('[data-file-action="'+key+'"]')!
   b.hidden=mode!=='system';b.disabled=!selected.startsWith('system:')
  }
  for(const key of ['rename','delete'])browser.querySelector<HTMLButtonElement>('[data-file-action="'+key+'"]')!.disabled=!selected.startsWith('file:')&&!(key==='rename'&&selected==='folder')
 }
 function changed(){draw()}
 function openSelected(){
  if(selected==='private'){folder=privateName;selected='';if(!state.cooperative)comment('Oh, so boundaries are only important when they’re yours?')}
  else if(selected==='folder'){folder=state.folder;searching=false;query='';selected=''}
  else if(selected==='complaint'){
   const note=document.createElement('dialog')
   note.className='raised keepsake';note.ariaLabel='Formal Complaint'
   note.innerHTML='<header>Formal Complaint.txt <button aria-label="Close complaint">×</button></header><section style="white-space:pre-line"></section>'
   note.querySelector('section')!.textContent=state.complaint+'\n\n— '+state.sender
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
  stateOpen=openBuiltin
  browser=document.createElement('div')
  browser.className='file-browser'
  browser.innerHTML=`<div class="file-toolbar">
   <button data-file-action="up">Up</button><button data-file-action="search">Search</button>
   <button data-file-action="system">System files</button><button data-file-action="bin">Recycle Bin</button></div>
   <form class="file-search" hidden><label>Find by name <input type="search" aria-label="Find documents"></label><button>Find</button></form>
   <div class="file-path inset"></div><div class="file-head"><span>Name</span><span>Type</span><span>Size</span></div>
   <div class="file-list inset" aria-label="Files"></div>
   <div class="file-toolbar"><button data-file-action="open">Open</button><button data-file-action="rename">Rename</button>
   <button data-file-action="delete">Delete</button><button hidden data-file-action="pin">Desktop</button><button hidden data-file-action="discard">Move to bin</button><span class="file-count"></span></div>`
  w.append(browser)
  const search=browser.querySelector<HTMLFormElement>('form')!
  const input=search.querySelector('input')!
  search.onsubmit=e=>{
   e.preventDefault();query=input.value.trim();searching=!!query;selected='';draw()
   if(searching&&!state.cooperative)hint(/diary|definitely|about_you/i.test(query)?'That is a very specific way of minding your own business.':browser!.querySelector('.no-files')?'Nothing. Would you like me to look suspicious anyway?':'Found it. I shall deny being helpful.')
  }
  browser.onclick=e=>{
   const button=(e.target as Element).closest<HTMLButtonElement>('button')
   if(!button)return
   if(button.dataset.id){
    selected=button.dataset.id
    listSelection()
    return
   }
   const key=button.dataset.fileAction
   if(key==='search'){search.hidden=!search.hidden;if(!search.hidden)input.focus();else{query='';searching=false;selected='';draw()}}
   if(key==='up'){folder='';mode='files';query='';searching=false;search.hidden=true;selected='';draw()}
   if(key==='system'){
    mode=mode==='files'?'system':'files';folder='';query='';searching=false;search.hidden=true;selected='';draw();return
   }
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
  dialog.innerHTML=`<header>Save As</header><form><p>Save in <strong>My Documents</strong> · Restart or refresh clears these files.</p>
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
 return {mount,save,store,refresh:draw}
}

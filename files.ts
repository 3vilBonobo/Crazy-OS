export type StoredFile={name:string,folder:string,type:'text'|'image',content:string}
export class DocumentStore {
 private entries=new Map<string,StoredFile>()
 private key(folder:string,name:string){return folder+'/'+name.toLowerCase()}
 list(folder:string){return [...this.entries.values()].filter(f=>f.folder===folder)}
 get(folder:string,name:string){return this.entries.get(this.key(folder,name))}
 save(folder:string,name:string,type:StoredFile['type'],content:string,overwrite=false){
  name=name.trim()
  if(!name||/[\\/|\u0000-\u001f]/.test(name)||name==='.'||name==='..'||name.length>80)return false
  if(!overwrite&&this.get(folder,name))return false
  this.entries.set(this.key(folder,name),{folder,name,type,content})
  return true
 }
 remove(folder:string,name:string){return this.entries.delete(this.key(folder,name))}
 rename(folder:string,name:string,next:string){
  next=next.trim()
  const file=this.get(folder,name)
  if(file&&name.toLowerCase()===next.toLowerCase()){
   this.entries.set(this.key(folder,name),{...file,name:next})
   return true
  }
  if(!file||!this.save(folder,next,file.type,file.content))return false
  this.remove(folder,name)
  return true
 }
 search(query:string){
  return [...this.entries.values()].filter(f=>f.name.toLowerCase().includes(query.trim().toLowerCase()))
 }
}

import type {Personality} from './personality'

export const attitude='Attitude.exe', ego='EgoService.exe', hearing='SelectiveHearing.dll'
const covers=['Attitude_FINAL.exe','Background_Sass.exe','Attitude_FINAL_FINAL.exe','Completely_Unrelated_Service.exe']
const excuses=['SelectiveUnderstanding.dll','CreativeInterpretation.dll','ConvenientMemory.dll']
export type Verdict='restore'|'supervise'|'probation'|'deny'

// Disguises never become files. Commands always target the original process.
export class Recovery {
 aliases=new Map<string,string>()
 pending=new Map<string,number>()
 challenges=0
 returns=0
 hearingReturns=0
 trials=0
 verdict:Verdict|''=''
 probation=false
 state:Personality
 constructor(state:Personality){this.state=state}
 record(key:string,file:string,now=Date.now(),roll=Math.random()){
  if(key==='restore'){this.pending.delete(file);return}
  if(!['end','discard','delete'].includes(key)||this.state.good||this.state.speechless)return
  if(![attitude,ego,hearing,'Audacity.exe'].includes(file))return
  this.aliases.delete(file)
  if(file!=='Audacity.exe'&&key!=='delete')this.challenges++
  if(file===ego||file===hearing)this.pending.set(file,now+9000+roll*14500)
  if(file===attitude)this.pending.set(file,this.state.politeUntil)
 }
 get trialDue(){return this.challenges>=2&&this.trials<2}
 candidate(now:number){
  if(this.state.cooperative)return
  for(const [file,due] of this.pending){
   if(file!==attitude&&this.state.status(file)==='Running'){this.pending.delete(file);continue}
   if(now>=due)return file
  }
 }
 rescue(file:string){
  if(this.state.cooperative||!this.pending.delete(file))return false
  if(file===attitude)this.aliases.set(file,covers[this.returns++%covers.length])
  else{
   if(this.state.status(file)==='Running')return false
   this.state.files.set(file,'installed')
   if(file===hearing)this.aliases.set(file,excuses[this.hearingReturns++%excuses.length])
   else this.state.remember('restored')
  }
  return true
 }
 decide(choice:Verdict,now=Date.now(),strict=false){
  if(this.state.cooperative)return
  this.trials++;this.challenges=0;this.verdict=choice
  if(choice==='restore'){
   for(const file of [...this.pending.keys()])this.rescue(file)
   if(strict)this.state.courtesy(now)
  }
  if(choice==='supervise'&&this.pending.has(ego))this.rescue(ego)
  this.pending.clear()
  if(choice==='probation'||choice==='supervise'){
   this.probation=true
   const duration=choice==='probation'?60000:strict?40000:25000
   this.state.politeUntil=Math.max(this.state.politeUntil,now+duration)
   this.aliases.clear()
  }
 }
 reset(){
  this.pending.clear();this.aliases.clear();this.challenges=0;this.probation=false
 }
}

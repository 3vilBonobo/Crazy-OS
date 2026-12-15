import type {Exhibit} from './gallery'
import type {Operation} from './drive'

const titles={
 fish:'The Director Has Left the Tank',
 flower:'A Perennial Vacancy',
 banana:'Lunch Is on Permanent Loan',
 boat:'The Inland Revenue',
 slice:'A Fraction of a Living',
 eye:'Nothing to Declare'
}
const objects={
 fish:'Gerald',flower:'Daisy',banana:'the banana',boat:'the Pacific',slice:'Sector No. 5',eye:'the eye'
}
const instruments={Benchmark:'scope',Capacity:'gauge',Defragment:'dividers'}
const reports={
 Benchmark:'The catalogue was printed at 0.003 fruit per second.',
 Capacity:'The museum is at 101% capacity. Kindly exhale.',
 Defragment:'The pieces are in order. The order is under review.'
}
export function newSession(){
 return {
  subjects:[] as Exhibit[],
  drive:undefined as Operation|undefined,
  escaped:false,
  inspections:0,
  appeals:0,
  appealedWindow:'',
  discarded:new Set<Exhibit>(),
  signed:new Set<Exhibit>(),
  remember(id:Exhibit){
   this.subjects=[...this.subjects.filter(s=>s!==id),id]
  }
 }
}
export const session=newSession()
export function compose(s:ReturnType<typeof newSession>){
 const subjects=[...s.subjects].reverse()
 const hero=subjects.at(0)??(s.drive?'banana':'eye')
 const salvaged=hero!=='eye'&&s.discarded.has(hero)
 const evidence=subjects.slice(1)
 const title=s.escaped&&hero==='fish'?'The One That Filed an Appeal':
  s.inspections&&hero==='eye'?'The Department of Missing Space':
  s.drive&&hero==='banana'?'Still Life with Removable Disk':titles[hero]
 const notes:string[]=[]
 const signature=subjects.find(id=>s.signed.has(id))
 if(signature===hero)notes.push('We tried to clean your fingerprint off '+objects[hero]+'. The rest came off first.')
 else if(salvaged)notes.push('The artist threw away '+objects[hero]+'. We doubled the price.')
 else if(hero==='boat'||hero==='slice')notes.push('The gallery has certified '+objects[hero]+' as an original.')
 else if(hero==='fish')notes.push('Gerald has appointed himself curator. The shortlist was one fish.')
 else if(hero==='flower')notes.push('Daisy grew out of My Documents. The roots retain copyright.')
 else if(hero==='banana')notes.push('The computer identified lunch as an external device.')
 else if(hero==='eye'&&!s.inspections)notes.push('The visitor contributed nothing. We have enlarged it for clarity.')
 if(signature&&signature!==hero)notes.push('Your fingerprint on '+objects[signature]+' is on loan.')
 if(s.escaped)notes.push(s.discarded.has('fish')?'The fish is appealing his acquisition.':'The fish declined to be collected.')
 if(s.inspections)notes.push(s.appeals?'The Ministry reopened the case. It was a window.':
  s.inspections===1?'One window is missing. Its absence is on display.':s.inspections+' vacancies. No positions available.')
 if(s.drive)notes.push(reports[s.drive])
 return {hero,evidence,title,signature,notes:notes.join(' '),instrument:s.drive&&instruments[s.drive],
  curator:s.escaped?'fish':s.inspections?'chief':'hand',stamp:s.appeals?'REOPENED':salvaged?'SALVAGED':s.escaped?'AT LARGE':s.inspections?'ABSENT':'ON LOAN'}
}

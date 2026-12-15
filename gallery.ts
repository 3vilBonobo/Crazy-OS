const catalogue = {
  banana: ['Lunch.bmp', 'The Last Banana', 'Potassium and public money.', 'Staff canteen'],
  fish: ['Aquarium.bmp', 'Still Life', 'The sitter declined to remain still.', 'Aquarium'],
  flower: ['Garden.bmp', 'Landscape, Abridged', 'The rest of the garden is in storage.', 'My Documents'],
  boat: ['Pacific.bmp', 'The Pacific Ocean', 'Water removed for conservation.', 'Taskbar'],
  slice: ['Sector 05.bmp', 'Sector No. 5', 'The rest remains in active service.', 'Drive B:']
}
export type Exhibit = keyof typeof catalogue
export const works = Object.keys(catalogue) as Exhibit[]
export const source = (id:Exhibit) => id==='boat'||id==='slice' ? './plates/'+id+'.webp' : './'+id+'.webp'
export const filename = (id:Exhibit) => catalogue[id][0]

// A fictional ink impression shared by the gallery and the final print.
export const fingerprint=`<svg class="ink-print" aria-hidden="true" viewBox="0 0 64 80" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
 ${Array.from({length:7},(_,i)=>{
  const r=4+i*4
  return `<path d="M${32-r} 55 V37 a${r} ${r+3} 0 0 1 ${2*r} 0 q0 20 -8 ${36-i*2}" stroke-dasharray="${18+i*5} 3 ${32+i*4} 2"/>`
 }).join('')}
 <path d="M32 37q1 23-10 33M6 60l4 4m5-4-1 7m9-10-4 9"/>
</svg>`

export function gallery(id:Exhibit, accession:number,escaped=false){
 const [,title,label,origin]=catalogue[id]
 const medium=id==='fish'&&escaped?'Caught on the second attempt.':label
 const number=String(accession).padStart(3,'0')
 return {
  title,
  description:`The Retrospective. ${title}. ${medium} From ${origin}.`,
  html:`<div class="exhibition work-${id}">
   <div class="museum">NATIONAL GALLERY OF DELETED ITEMS　 /　 ROOM ${number}</div>
   <div class="show-title">Retrospective</div>
   <div class="gallery-floor"></div>
   <div class="beam"></div>
   <div class="plinth">
    <div class="caption"><small>UNATTRIBUTED　 /　 ${origin}</small>
     <b>${title}</b><span>${medium}</span>
    </div>
   </div>
   <div class="critic first-critic"><img src="./plates/clerk.webp" alt=""></div>
   <div class="critic second-critic"><img src="./plates/chief.webp" alt=""></div>
   <img class="public-left" alt="" src="./plates/audience-left.webp">
   <img class="public-right" alt="" src="./plates/audience-right.webp">
   <button class="masterpiece" aria-label="Touch ${title}">
    <img alt="" src="${source(id)}"><em>Please do not touch</em>
   </button>
   <img class="accuser" alt="" src="./hand.webp">
  </div>`
 }
}

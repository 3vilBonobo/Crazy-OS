import './gallery.css'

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

export function gallery(id:Exhibit, accession:number){
 const [,title,medium,origin]=catalogue[id]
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

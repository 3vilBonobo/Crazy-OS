// Original 32-unit desktop sprites
const paths=[
'<path fill="#ccc" d="M5 2h22v20H5zM2 23h28v6H2z"/><path fill="#008080" d="M8 5h16v13H8z"/><path stroke="white" d="M6 21V3h20M3 28v-4h25M8 19h17V5"/><path d="M20 26h6M9 10V6h6" stroke="#111"/><path stroke="lime" d="M5 26h2"/>',
'<path fill="#fc3" d="M1 7h11l3 3h13v17H1z"/><path fill="#ff8" d="M1 27l4-14h26l-4 14z"/><path stroke="white" d="M3 22l3-8h23M2 13V8h9"/>',
'<path fill="#fff" d="M6 2h16l5 5v23H6z"/><path stroke="#888" d="M9 10h14M9 14h14M9 18h14M9 22h9"/><path fill="#ff3" d="M13 27l1-5L28 8l3 3-14 14z"/>',
'<path fill="#bbb" d="M5 7h22l-3 22H8z"/><path fill="white" d="M4 5l12-3 12 3v4H4z"/><path stroke="white" d="M8 10l2 17m3-17 1 17m4-17v17m5-17-2 17"/><path fill="#008040" d="M11 19l5-7 5 7h-3v4h-5v-4z"/>',
'<path fill="#171717" d="M2 4h28v24H2z"/><path stroke="white" stroke-width="2" stroke-dasharray="3 2" d="M4 7h25M4 25h25"/><path fill="#0ff" d="M11 10l12 6-12 6z"/>',
'<path fill="#fff" d="M3 3h26v26H3z"/><path fill="navy" d="M3 3h26v6H3z"/><path fill="#ff2793" d="M6 25L14 10l8 15z"/><circle fill="#ff0" cx="21" cy="17" r="6"/>',
'<path fill="#ff4" d="M2 13h7l9-8v22l-9-8H2z"/><path fill="none" stroke-width="2" d="M21 11q6 5 0 10M25 7q9 9 0 18"/>',
'<path fill="silver" d="M2 3h28v26H2z"/><path stroke="navy" stroke-width="4" d="M3 6h26"/><path d="M9 11v15m7-15v15m7-15v15"/><path fill="#fff" d="M6 14h6v4H6zm7 6h6v4h-6zm7-9h6v4h-6z"/>',
'<path fill="silver" d="M1 3h30v25H1z"/><path fill="black" d="M4 6h24v19H4z"/><path stroke="lime" fill="none" stroke-width="2" d="M5 18h6l3-9 4 13 3-7h6"/>',
'',
'<path fill="#eee" d="M3 5h23v21H3z"/><path fill="#fc3" d="M3 5h23v5H3z"/><path fill="#e33" d="M6 17h5v5H6z"/><path fill="#3cf" d="M13 13h5v5h-5z"/><path fill="#a65a25" d="M14 24L28 4l3 2-14 20z"/><path fill="navy" d="M17 25q-2 6-10 4l7-6z"/>',
'<path fill="silver" d="M5 2h22v28H5z"/><path fill="#cfe596" d="M8 5h16v6H8z"/><path stroke="white" d="M6 29V3h20"/><path stroke-width="3" stroke-dasharray="3 2" d="M8 15h15M8 20h15M8 25h10"/><path fill="red" d="M18 23h5v4h-5z"/>',
'<path fill="silver" d="M1 4h30v24H1z"/><path fill="navy" d="M2 5h28v4H2z"/><path d="M3 10h26v16H3z"/><path fill="none" stroke="#5f5" stroke-width="2" d="M6 13l5 4-5 4m7 0h8"/>'
]
export const icon=(i:number)=>'<svg aria-hidden="true" viewBox="0 0 32 32" shape-rendering="crispEdges" stroke="black">'+paths[i]+'</svg>'

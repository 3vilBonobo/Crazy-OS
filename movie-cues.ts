export const duration=35000

// Absolute offsets keep the cuts independent of animation duration and reduced motion.
export const cues=[
 [1000,'nav [data-app="0"]'],
 [3000,'#a0 [data-do="next"]'],
 [5000,'#a1 [data-resident="fish"]'],
 [6100,'#a1 [aria-label="Minimize"]'],
 [6900,'#a0 [aria-label="Minimize"]'],
 [7900,'carry'],
 [8900,'escape'],
 [10000,'nav [data-app="0"]'],
 [10900,'#a0 [data-app="1"]'],
 [11800,'overlap'],
 [13800,'#a1 [aria-label="Minimize"]'],
 [14500,'#a0 [data-app="6"]'],
 [15100,'#a6 [data-drive="Defragment"]'],
 [19700,'.reclaim'],
 [20500,'#dismiss-art'],
 [21100,'#start'],
 [21700,'aside [data-app="3"]'],
 [22500,'#a3 [data-do="next"]'],
 [24800,'.masterpiece'],
 [26000,'#start'],
 [27000,'aside [data-do="shutdown"]']
] as const

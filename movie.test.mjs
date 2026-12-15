import {test} from 'node:test'
import assert from 'node:assert/strict'
import {cues,duration} from './movie-cues.ts'

const time=action=>cues.find(cue=>cue[1]===action)?.[0]
test('the 35-second cut leaves time for every approach and the closing print',()=>{
 assert.equal(duration,35000)
 let previous=0
 for(const [at] of cues){
  assert.ok(at-previous>340)
  previous=at
 }
 assert.equal(duration-previous,8000)
 assert.equal(cues.at(-1)[1],'aside [data-do="shutdown"]')
})

test('Gerald escapes before the overlap, and the actual spare slice reaches the gallery',()=>{
 assert.equal(time('escape')-time('carry'),1000)
 assert.ok(time('#a1 [data-resident="fish"]')<time('carry'))
 assert.ok(time('escape')<time('overlap'))
 assert.ok(time('overlap')<time('#a6 [data-drive="Defragment"]'))
 // The cursor approaches 340 ms before the click. The button finishes appearing at 4.5s.
 assert.ok(time('.reclaim')-340-time('#a6 [data-drive="Defragment"]')>=4500)
 assert.ok(time('.reclaim')<time('#dismiss-art'))
 assert.ok(time('#dismiss-art')<time('#a3 [data-do="next"]'))
 assert.ok(time('.masterpiece')-time('#a3 [data-do="next"]')>=2100)
 assert.ok(time('.masterpiece')<time('aside [data-do="shutdown"]'))
})

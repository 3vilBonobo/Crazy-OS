import test from 'node:test'
import assert from 'node:assert/strict'
import {encounters} from './encounters.ts'

test('the original folder route always produces an interaction',()=>{
 for(const value of [0,.5,.999]){
  const deck=encounters(()=>value)
  assert.equal(deck.next('computer'),null)
  const id=deck.next('computer')??deck.next('aquarium')
  assert.equal(typeof id,'number')
  assert.equal(deck.next('garden'),null)
 }
})

test('normal exploration alone finds every gag before repeating, even across reboots',()=>{
 let seed=873
 const deck=encounters(()=>((seed=seed*16807%2147483647)/2147483647))
 let hits=0,gap=0,scenes=0,last=-1,seen=new Set()
 for(let i=0;i<10000;i++){
  const result=deck.next('garden')
  gap++
  if(result===null)continue
  assert.ok(gap>=2&&gap<=3)
  gap=0
  hits++
  if(result==='scene'){
   if(++scenes%6===0)deck.reset()
   continue
  }
  assert.notEqual(result,last)
  assert.ok(Number.isInteger(result)&&result>=0&&result<32&&!seen.has(result))
  last=result
  seen.add(result)
  if(seen.size===32)seen.clear()
 }
 assert.ok(hits>=3500&&hits<=4500)
 console.log(hits+' surprises in 10,000 routine actions')
})

test('context favours relevant choices and explicit surprises allow a quiet next action',()=>{
 const deck=encounters(()=>0)
 assert.equal(deck.surprise('pointer'),24)
 assert.equal(deck.next('text'),null)
 assert.equal(deck.next('text'),28)
 assert.equal(deck.surprise('idle'),26)
 assert.equal(deck.next('drag'),null)
 assert.equal(deck.next('drag'),16)
})

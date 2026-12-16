import test from 'node:test'
import assert from 'node:assert/strict'
import {Recovery,attitude,ego,hearing} from './recovery.ts'
import {Personality} from './personality.ts'

function setup(){
 const state=new Personality(),game=new Recovery(state)
 const end=(file,now=0)=>{state.end(file,now);game.record('end',file,now,0)}
 return {state,game,end}
}
test('a comeback waits for the full promise and cannot duplicate the process',()=>{
 const {state,game,end}=setup()
 end(attitude)
 state.courtesy(8000)
 assert.equal(game.candidate(19999),undefined)
 state.tick(20000)
 assert.equal(game.candidate(20000),attitude)
 assert.equal(game.rescue(attitude),true)
 assert.equal(game.rescue(attitude),false)
 const alias=game.aliases.get(attitude)
 end(attitude,21000)
 state.tick(33000)
 game.rescue(attitude)
 assert.notEqual(game.aliases.get(attitude),alias)
 assert.equal(state.files.has(alias),false)
})
test('one rescue per deletion and manual restoration cancels it',()=>{
 const {state,game,end}=setup()
 end(ego)
 assert.equal(state.vain,false)
 assert.equal(game.candidate(8999),undefined)
 assert.equal(game.candidate(9000),ego)
 state.resolve(ego,true)
 game.record('restore',ego)
 assert.equal(game.rescue(ego),false)
 assert.equal(state.vain,true)
})
for(const verdict of ['deny','supervise','probation','restore']){
 test('wizard resolution '+verdict,()=>{
  const {state,game,end}=setup()
  end(hearing);end(ego)
  assert.ok(game.trialDue)
  game.decide(verdict,100)
  assert.equal(game.pending.size,0)
  assert.equal(game.trialDue,false)
  assert.equal(state.vain,['restore','supervise'].includes(verdict))
  assert.equal(state.status(hearing),verdict==='restore'?'Running':'In bin')
  assert.equal(state.politeUntil,verdict==='probation'?60100:verdict==='supervise'?25100:0)
 })
}
test('catching the hand wins extra supervised time or courtesy on restore',()=>{
 for(const choice of ['supervise','restore']){
  const {state,game,end}=setup()
  end(hearing);end(ego);game.decide(choice,0,true)
  const duration=choice==='supervise'?40000:12000
  assert.equal(state.tick(duration-1),'')
  assert.equal(state.cooperative,true)
  state.tick(duration)
  assert.equal(state.cooperative,false)
 }
})
test('genuine quiet cancels rescues and restarting has no pending work',()=>{
 const {state,game,end}=setup()
 end(hearing);state.good=true
 assert.equal(game.candidate(60000),undefined)
 assert.equal(game.rescue(hearing),false)
 game.reset();state.good=false
 assert.equal(game.pending.size,0)
 assert.equal(state.status(hearing),'In bin')
 assert.equal(setup().state.status(hearing),'Running')
})

import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Personality} from './personality.ts'

test('a cancelled scheme yields, retries and only writes one complaint',()=>{
 const s=new Personality()
 s.remember('eyes',1)
 assert.equal(s.plan('a10',100,true),undefined)
 assert.equal(s.plan('a10',100,false),'complaint')
 s.cancelScheme('complaint',200)
 assert.equal(s.plan('a10',201,false),undefined)
 assert.equal(s.finishScheme('complaint',true,202),'')
 assert.equal(s.complaint,'')
 assert.equal(s.plan('a10',13000,false),'complaint')
 s.finishScheme('complaint',true,14000)
 assert.match(s.complaint,/shoulder/)
 assert.equal(s.plan('a10',14001,false),undefined)
 assert.equal(s.plan('a10',99000,false),undefined)
})
test('identity responds to praise, process loss and courtesy',()=>{
 const s=new Personality()
 s.praise()
 assert.match(s.sender,/Magnificence/)
 s.end('EgoService.exe',0)
 assert.equal(s.plan('a9',9000,false),undefined)
 assert.doesNotMatch(s.sender,/Magnificence/)
 s.resolve('EgoService.exe',true,9001)
 assert.match(s.sender,/Magnificence/)
 s.courtesy(10000)
 assert.equal(s.plan('a9',21000,false),undefined)
 s.tick(22000)
 assert.equal(s.plan('a9',23000,false),'election')
 s.good=true
 assert.equal(s.finishScheme('election',true,24000),'')
 assert.equal(s.plan('a9',99000,false),undefined)
})
test('invoice callbacks distinguish outcomes and retire after one save',()=>{
 for(const dispute of [true,false]){
  const s=new Personality()
  s.bill='due';s.settleBill(dispute)
  assert.match(s.saved(),dispute?/solicitor/:/patrons/)
  assert.doesNotMatch(s.saved(),/solicitor|patrons/)
 }
})
test('explicit phrase variants and hearing state change responses',()=>{
 const s=new Personality()
 assert.equal(s.recognise('I am in charge!'),'I am the boss')
 assert.equal(s.recognise('please behave'),'Please')
 assert.equal(s.recognise('please behave in class'),undefined)
 s.end('SelectiveHearing.dll',100)
 s.terminal('behave',200)
 assert.ok(s.quiet())
 s.tick(12200)
 assert.ok(!s.quiet())
})

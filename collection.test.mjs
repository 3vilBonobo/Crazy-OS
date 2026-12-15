import {test} from 'node:test'
import assert from 'node:assert/strict'
import {compose,newSession} from './collection.ts'
import {gallery} from './gallery.ts'

test('only a previously escaped Gerald gets the second-attempt gallery credit',()=>{
 const label='Caught on the second attempt.'
 assert.ok(!gallery('fish',1).html.includes(label))
 assert.ok(gallery('fish',1,true).html.includes(label))
 assert.ok(gallery('fish',1,true).description.includes(label))
 assert.ok(!gallery('flower',2,true).html.includes(label))
})

test('immediate shutdown has a complete work and does not invent activity',()=>{
 const work=compose(newSession())
 assert.equal(work.hero,'eye')
 assert.equal(work.title,'Nothing to Declare')
 assert.ok(work.notes)
 assert.deepEqual(work.evidence,[])
})

test('the most recent subject takes the plinth and repeat visits preserve history',()=>{
 const s=newSession()
 for(const id of ['fish','flower','boat','flower'])s.remember(id)
 s.discarded.add('flower')
 const work=compose(s)
 assert.equal(work.hero,'flower')
 assert.deepEqual(work.evidence,['boat','fish'])
 assert.equal(work.stamp,'SALVAGED')
 assert.deepEqual(compose(s),work)
 assert.deepEqual(s.subjects,['fish','boat','flower'])
})

test('appeal and escape change the same print without overwriting each other',()=>{
 const s=newSession()
 s.inspections++
 assert.equal(compose(s).curator,'chief')
 s.appeals++
 s.remember('fish')
 s.escaped=true
 const work=compose(s)
 assert.equal(work.stamp,'REOPENED')
 assert.match(work.notes,/declined/)
 assert.match(work.notes,/reopened/)
 assert.equal(compose(newSession()).title,'Nothing to Declare')
})

test('each utility leaves different visual evidence even after another subject arrives',()=>{
 for(const [drive,instrument] of Object.entries({Benchmark:'scope',Capacity:'gauge',Defragment:'dividers'})){
  const s=newSession()
  s.drive=drive
  s.remember('banana')
  s.remember('slice')
  assert.equal(compose(s).instrument,instrument)
  assert.equal(compose(s).hero,'slice')
  assert.ok(compose(s).notes)
 }
})
test('a touched print retains its signature after another exhibit takes the plinth',()=>{
 const s=newSession()
 s.remember('slice')
 assert.equal(compose(s).signature,undefined)
 s.signed.add('slice')
 assert.match(compose(s).notes,/fingerprint off Sector No. 5/)
 s.remember('flower')
 assert.equal(compose(s).hero,'flower')
 assert.equal(compose(s).signature,'slice')
 assert.match(compose(s).notes,/Sector No. 5 is on loan/)
 assert.equal(compose(newSession()).signature,undefined)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import {Personality} from './personality.ts'

test('opening, focusing and reopening keep one ownership dispute',()=>{
 const s=new Personality()
 assert.match(s.openComputer(),/Our Computer/)
 assert.equal(s.openComputer(),'')
 s.decide('rename')
 assert.equal(s.name,'MY Computer')
 assert.equal(s.user,'Guest With Opinions')
 s.decide('claimed')
 assert.equal(s.openComputer(),'')
 assert.equal(s.name,'My Computer')
 assert.match(s.goodbye(),/Apparently/)
 s.decide('shared')
 assert.equal(s.name,'Our Computer')
 s.decide('new')
 assert.ok(s.openComputer())
})

test('interruption budget delays other encounters without consuming them',()=>{
 const s=new Personality()
 assert.ok(s.encounter('escape',0))
 assert.ok(!s.encounter('beauty',100))
 assert.ok(s.encounter('beauty',1500))
 assert.ok(!s.encounter('escape',60000))
})

test('Good Behaviour outlasts temporary politeness and skips disruptive actions',()=>{
 const s=new Personality()
 s.end('Attitude.exe',0)
 assert.equal(s.status('Attitude.exe'),'On leave')
 assert.equal(s.tick(11999),'')
 s.good=true
 s.tick(12000)
 assert.equal(s.status('Attitude.exe'),'Suspended')
 assert.equal(s.openComputer(),'')
 assert.ok(!s.encounter('escape'))
 s.empty()
 assert.equal(s.status('Manners.dll'),'Deleted')
 s.good=false
 assert.ok(s.encounter('escape'))
})

test('restoring Manners borrows it for one interval and cleans up once',()=>{
 const s=new Personality()
 s.resolve('Manners.dll',true,1)
 assert.equal(s.status('Manners.dll'),'Running')
 assert.equal(s.resolve('Manners.dll',true,2),'')
 assert.match(s.tick(12001),/Audacity/)
 assert.equal(s.tick(12002),'')
 assert.equal(s.status('Manners.dll'),'In bin')
})

test('spill, return to bin and second empty cannot duplicate files',()=>{
 const s=new Personality()
 s.empty(0)
 assert.equal(s.status('Manners.dll'),'On desktop')
 s.discard('Manners.dll',2000)
 assert.equal(s.files.get('Your Authority.exe'),'bin')
 s.resolve('Your Authority.exe',true)
 assert.equal(s.owner,'claimed')
 s.empty(5000)
 assert.equal(s.status('Manners.dll'),'Deleted')
 assert.equal(s.resolve('Manners.dll',true),'')
 assert.equal(s.empty(),'')
})

test('process actions change actual files and shutdown callbacks',()=>{
 const s=new Personality()
 assert.match(s.end('Audacity.exe'),/dependency/)
 assert.equal(s.ended,false)
 s.end('EgoService.exe')
 assert.equal(s.status('EgoService.exe'),'In bin')
 assert.match(s.goodbye(),/terminate/)
 s.resolve('EgoService.exe',true)
 assert.equal(s.status('EgoService.exe'),'Running')
 s.muted=true
 assert.match(s.goodbye(),/writing/)
 assert.equal(new Personality().seen.size,0)
})

test('retaliation followed immediately by empty still spills recoverable files',()=>{
 const s=new Personality()
 s.discard('SelectiveHearing.dll',100)
 s.empty(110)
 assert.equal(s.files.get('Your Authority.exe'),'spilled')
 assert.equal(s.files.get('SelectiveHearing.dll'),'spilled')
 s.resolve('SelectiveHearing.dll',true)
 assert.equal(s.status('SelectiveHearing.dll'),'Running')
})

test('asides use a shuffled pool with cooldowns and no immediate repeats',()=>{
 const s=new Personality()
 const lines=Array.from({length:17},(_,i)=>s.aside(i*32000,()=>0))
 assert.equal(new Set(lines.slice(0,16)).size,16)
 assert.notEqual(lines[15],lines[16])
 assert.equal(s.aside(16*32000+10),'')
 s.good=true
 assert.equal(s.aside(600000),'')
 s.good=false
 s.courtesy(600000)
 assert.equal(s.aside(600001),'')
})

test('Notepad recognises only complete commands on the final line',()=>{
 const s=new Personality()
 assert.match(s.instruction('Please open files'),/Choose a phrase/)
 assert.match(s.instruction('Some notes\n  BEHAVE! '),/omitted/)
 assert.match(s.instruction('please.',200),/Twelve/)
 assert.equal(s.tick(12199),'')
 assert.match(s.tick(12200),/Audacity/)
 assert.match(s.instruction('Thank you'),/inspection/)
 s.instruction('Shut up')
 assert.equal(s.good,true)
 assert.equal(s.encounter('belt'),false)
})

test('Notepad claim, authority negotiation and farewell remember the player',()=>{
 const s=new Personality()
 s.instruction('I am the boss')
 assert.equal(s.sticky,true)
 assert.match(s.negotiate('assert'),/memo/)
 assert.equal(s.user,'Administrator')
 assert.match(s.goodbye(),/boss/)
 s.negotiate('refuse')
 assert.equal(s.owner,'shared')
 s.negotiate('flatter')
 assert.equal(s.complimented,true)
})

test('folder contest resolves once, respects later changes and quiet mode',()=>{
 const s=new Personality()
 s.renameFolder('Draft')
 assert.equal(s.folder,'Draft_FINAL')
 s.settleFolder(true)
 assert.equal(s.folder,'Draft')
 assert.match(s.goodbye(),/FINAL/)
 s.renameFolder('Archive')
 assert.equal(s.folder,'Archive')
 const other=new Personality()
 other.good=true
 other.renameFolder('Records')
 assert.equal(other.folder,'Records')
 assert.equal(other.proposed,'')
})

test('appearance remembers David and respects the selected wallpaper',()=>{
 const s=new Personality()
 s.lowered=true
 assert.match(s.wallpaper('Rose'),/standards/)
 assert.equal(s.paper,'Rose')
 assert.match(s.instruction('Good OS'),/standards/)
 s.good=true
 assert.equal(s.wallpaper('Teal'),'Wallpaper updated.')
})

test('Notepad hints rotate only on an empty final line and respect quiet settings',()=>{
 const s=new Personality()
 assert.equal(s.notepadHint('unfinished',0),'')
 assert.match(s.notepadHint('',0),/I am the boss/)
 assert.equal(s.notepadHint('',5000),'')
 assert.match(s.notepadHint('Good OS.\n',21000),/Behave/)
 s.good=true
 assert.equal(s.notepadHint('',42000),'')
 s.good=false
 s.speechless=true
 assert.equal(s.notepadHint('',43000),'')
 s.speechless=false
 s.courtesy(44000)
 assert.equal(s.notepadHint('',45000),'')
})

test('temperament follows distinct wins, the truce and its expiry',()=>{
 const s=new Personality()
 assert.equal(s.temperament,'unimpressed')
 s.openComputer()
 assert.equal(s.temperament,'provoked')
 s.decide('claimed')
 assert.equal(s.temperament,'intrigued')
 assert.ok(s.documents.includes('Temporarily Correct.cert'))
 s.renameFolder('Draft')
 s.settleFolder(true)
 assert.equal(s.temperament,'impressed')
 s.terminal('terms',100)
 assert.equal(s.temperament,'tamed')
 assert.match(s.goodbye(),/rematch/)
 assert.equal(s.tick(60099),'')
 s.tick(60100)
 assert.equal(s.temperament,'relapsing')
 assert.equal(s.diary.at(-1).key,'relapse')
 assert.match(s.terminal('terms',61000),/remember/)
})

test('diary is bounded by unique reactions, never echoes drafts, and starts fresh',()=>{
 const s=new Personality()
 s.terminal('echo secret')
 s.instruction('secret\nGood OS',3000)
 s.instruction('Good OS',5000)
 s.renameFolder('secret')
 s.settleFolder(true)
 s.instruction('Good OS',6000)
 assert.deepEqual(s.diary.map(d=>d.key),['praise','folder','soft'])
 assert.equal(s.diary[0].time,3000)
 assert.doesNotMatch(JSON.stringify(s.diary),/secret/)
 assert.deepEqual(new Personality().diary,[])
})

test('summons requires a disputed invoice, keeps a single verdict and appears in dir',()=>{
 const s=new Personality()
 assert.equal(s.resolveCase(true),'')
 assert.equal(s.documents.length,1)
 s.bill='due'
 s.settleBill(true)
 s.terminal('cd documents')
 assert.match(s.terminal('dir'),/Summons/)
 assert.match(s.resolveCase(true),/dismissed/)
 assert.match(s.resolveCase(false),/dismissed/)
 assert.match(s.goodbye(),/adjourned/)
})

test('cooperation and authority lead to different farewells, Good Behaviour takes priority',()=>{
 const kind=new Personality()
 kind.instruction('Please')
 kind.instruction('Thank you')
 assert.match(kind.goodbye(),/pleasant/)
 const boss=new Personality()
 boss.instruction('I am the boss')
 boss.openComputer()
 boss.decide('rename')
 boss.hush()
 assert.match(boss.goodbye(),/constitutional/)
 boss.good=true
 assert.equal(boss.encounter('parade'),false)
 assert.equal(boss.encounter('testBoundary'),false)
 assert.equal(boss.goodbye(),'Thank you for using BRAT.OS.')
})


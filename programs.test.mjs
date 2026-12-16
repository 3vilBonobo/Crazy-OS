import test from 'node:test'
import assert from 'node:assert/strict'
import {Calculator} from './calculator.ts'
import {Personality} from './personality.ts'

function compute(keys){
 const calc=new Calculator()
 for(const key of keys)calc.press(key)
 return calc.display
}

test('desk arithmetic, decimals, chaining, percent and repeated equals',()=>{
 assert.equal(compute('2+2='),'4')
 assert.equal(compute('0.1+0.2='),'0.3')
 assert.equal(compute('5+3*2='),'16')
 assert.equal(compute('120+10%='),'132')
 assert.equal(compute('8/2=='),'2')
 assert.equal(compute('3±*4='),'-12')
 assert.equal(compute('1/0='),'Undefined')
 assert.equal(compute('1/0=7-3='),'4')
 assert.equal(compute(['9','8','Backspace','-','2','=']),'7')
})
test('calculator teasing leaves the result intact and honours quiet mode',()=>{
 const s=new Personality(),calc=new Calculator()
 for(const key of '2+2')calc.press(key)
 assert.match(s.calculate(calc.press('=')),/needed/)
 assert.equal(calc.display,'4')
 s.good=true
 assert.equal(s.calculate({left:1,op:'/',right:0,result:Infinity}),'')
})
test('terminal looks up fictional files and processes only',()=>{
 const s=new Personality()
 s.terminal('cd documents')
 assert.match(s.terminal('dir'),/FINAL/)
 assert.match(s.terminal('tasks'),/EgoService.exe  Running/)
 s.terminal('end egoservice.exe')
 assert.equal(s.status('EgoService.exe'),'In bin')
 assert.doesNotMatch(s.terminal('dir'),/EgoService/)
 assert.match(s.terminal('invalid'),/help/)
 assert.equal(s.terminal('echo Hello'),'Hello')
})
test('two distinct victories buy one full minute, once per session',()=>{
 const s=new Personality()
 s.rejected=true
 assert.match(s.terminal('terms'),/1\/2/)
 assert.match(s.terminal('admin'),/grounds/)
 s.terminal('because I said so')
 assert.equal(s.terminal('whoami'),'Administrator')
 assert.match(s.terminal('terms',1000),/vetoed my portrait and claimed authority/)
 s.terminal('behave \/please',2000)
 assert.equal(s.tick(60999),'')
 assert.equal(s.encounter('review',60999),false)
 assert.match(s.tick(61000),/Time’s up/)
 assert.match(s.terminal('terms',63000),/remember/)
 assert.match(s.goodbye(),/rematch/)
})
test('terminal courtesy expires without overriding Good Behaviour',()=>{
 const s=new Personality()
 s.terminal('behave /please',0)
 assert.equal(s.status('Attitude.exe'),'On leave')
 s.good=true
 s.tick(12000)
 assert.equal(s.status('Attitude.exe'),'Suspended')
 assert.equal(s.encounter('portrait'),false)
})

test('ordinary arithmetic and exceptional results trigger distinct performances',()=>{
 const s=new Personality()
 const act=(left,op,right,result)=>s.calculatorAct({left,op,right,result})
 s.calculations=1
 assert.equal(act(7,'+',5,12),'sum')
 assert.equal(act(7,'-',5,2),'missing')
 assert.equal(act(7,'*',5,35),'multiply')
 assert.equal(act(8,'/',2,4),'share')
 assert.equal(act(3,'-',9,-6),'debt')
 assert.equal(act(8,'-',8,0),'empty')
 assert.equal(act(1,'/',0,Infinity),'zero')
 assert.equal(act(2,'+',2,4),'four')
 assert.equal(act(1,'+',1,2),'apples')
 s.good=true
 assert.equal(act(7,'+',5,12),'')
})

test('three sums produce one bill which can be disputed and binned',()=>{
 const s=new Personality()
 const c={left:7,op:'+',right:5,result:12}
 for(let i=0;i<3;i++)s.calculate(c)
 assert.equal(s.calculatorAct(c),'bill')
 s.settleBill(true)
 assert.equal(s.files.get('VOID Invoice.txt'),'bin')
 assert.equal(s.settleBill(false),'')
 assert.equal(s.victories.length,1)
 s.calculate(c)
 assert.equal(s.calculatorAct(c),'')
})

test('two art and calculator wins earn cooperation and silence can be reversed',()=>{
 const s=new Personality()
 s.terminal('silence')
 assert.equal(s.encounter('eyes'),false)
 assert.equal(s.aside(),'')
 s.terminal('speak')
 assert.ok(s.encounter('eyes'))
 s.erased=s.reclaimed=true
 assert.match(s.terminal('terms'),/reclaimed/)
 assert.equal(s.encounter('signature'),false)
})

test('voting and the command dare both concede real control',()=>{
 const s=new Personality()
 s.vote(true)
 assert.equal(s.user,'Administrator')
 assert.match(s.terminal('behave'),/Make me/)
 assert.match(s.terminal('sudo behave'),/now/)
 assert.match(s.terminal('sudo behave --now'),/yes/)
 s.terminal('yes',10)
 assert.equal(s.victories.length,2)
 assert.equal(s.status('Attitude.exe'),'On leave')
 assert.equal(s.tick(12009),'')
 assert.ok(s.tick(12010))
 assert.equal(s.status('Attitude.exe'),'Running')
})

test('command hints rotate between pauses, respect silence and skip familiar commands',()=>{
 const s=new Personality()
 assert.match(s.commandHint([],0),/behave/)
 assert.equal(s.commandHint(['dir'],5000),'')
 assert.equal(s.commandHint(['admin'],21000),'')
 assert.match(s.commandHint(["who’s in charge",'dir'],22000),/roll over/)
 s.good=true
 assert.equal(s.commandHint([],45000),'')
 s.good=false
 s.speechless=true
 assert.equal(s.commandHint([],46000),'')
 s.speechless=false
 s.erased=s.reclaimed=true
 assert.match(s.commandHint([],47000),/terms/)
})


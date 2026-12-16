import test from 'node:test'
import assert from 'node:assert/strict'
import {DocumentStore} from './files.ts'

test('documents can be saved, found, reopened and renamed',()=>{
 const store=new DocumentStore()
 assert.equal(store.save('','Memo.txt','text','hello'),true)
 assert.equal(store.save('','memo.txt','text','other'),false)
 assert.equal(store.search(' MEMO ')[0].content,'hello')
 assert.equal(store.rename('','Memo.txt','Memo 2.txt'),true)
 assert.equal(store.get('','Memo.txt'),undefined)
 assert.equal(store.rename('','Memo 2.txt','MEMO 2.txt'),true)
 assert.equal(store.get('','memo 2.txt').name,'MEMO 2.txt')
 assert.equal(store.remove('','memo 2.txt'),true)
})
test('invalid names and collisions preserve files',()=>{
 const store=new DocumentStore()
 for(const name of ['','../x','a|b','..','a/b'])assert.equal(store.save('',name,'text','x'),false)
 store.save('','one','text','1')
 store.save('','two','image','2')
 assert.equal(store.rename('','one','two'),false)
 assert.equal(store.get('','one').content,'1')
 assert.equal(store.save('','two','image','3',true),true)
 assert.equal(store.get('','two').content,'3')
 assert.equal(store.list('other').length,0)
})

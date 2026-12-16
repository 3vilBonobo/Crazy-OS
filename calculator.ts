export type Calculation={left:number,op:string,right:number,result:number}

// Like a desk calculator, each new operator finishes the preceding operation.
export class Calculator {
 display='0'
 expression=''
 private left=0
 private op=''
 private fresh=true
 private repeat?:Calculation
 press(key:string):Calculation|undefined{
  if(key==='C'||!Number.isFinite(Number(this.display))){
   this.display='0'
   this.expression=this.op=''
   this.fresh=true
   this.repeat=undefined
   if(key==='C'||!/[0-9.]/.test(key))return
  }
  if(/^[0-9.]$/.test(key)){
   if(this.fresh){
    this.display='0'
    if(!this.op)this.expression=''
    this.repeat=undefined
    this.fresh=false
   }
   if(key==='.'&&this.display.includes('.'))return
   if(this.display.replace(/[-.]/g,'').length<14)
    this.display=this.display==='0'&&key!=='.'?key:this.display+key
   return
  }
  if(key==='Backspace'){
   if(!this.fresh)this.display=this.display.slice(0,-1).replace(/^-?$/,'0')
   return
  }
  const value=Number(this.display)
  if(key==='±'||key==='%'){
   const n=key==='±'?-value:(this.op==='+'||this.op==='-'?this.left:1)*value/100
   this.display=String(Number(n.toPrecision(14)))
   this.repeat=undefined
   this.fresh=false
   return
  }
  if(!['+','-','*','/','='].includes(key))return
  if(!this.op&&key==='='&&this.repeat){
   this.left=value
   this.op=this.repeat.op
   this.display=String(this.repeat.right)
  }
  let calculation:Calculation|undefined
  if(this.op&&(!this.fresh||key==='=')){
   const left=this.left,right=Number(this.display),op=this.op
   const raw=op==='+'?left+right:op==='-'?left-right:op==='*'?left*right:left/right
   const result=Number(raw.toPrecision(14))
   calculation={left,op,right,result}
   this.expression=left+' '+op+' '+right+' ='
   this.display=Number.isFinite(result)?String(result):right===0?'Undefined':'Overflow'
   this.repeat=calculation
  }
  this.fresh=true
  this.left=Number(this.display)
  this.op=key==='='||!Number.isFinite(this.left)?'':key
  if(this.op)this.expression=this.display+' '+this.op
  return calculation
 }
}

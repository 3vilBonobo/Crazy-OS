import type {Calculation} from './calculator'
export const processes=['Attitude.exe','Audacity.exe','SelectiveHearing.dll','EgoService.exe','Manners.dll']
export type Place='installed'|'bin'|'spilled'|'deleted'
type Encounter='boast'|'mine'|'panel'|'management'|'tiny'|'escape'|'beauty'|'spill'|'idle'|'mute'|'retaliate'|'belt'|'crown'|'stamp'|'portrait'|'eraser'|'critic'|'peek'|'knock'|'review'|'carpet'|'arithmetic'|'zero'|'approval'|'clear'|'busy'|'eyes'|'signature'|'ink'|'hello'|'key'|'peekNote'|'perch'|'frame'|'zoom'|'dust'|'diary'|'parade'|'faint'|'protest'|'watching'|'dragBack'|'testBoundary'

export const phrases=['Behave','Please','Shut up','I am the boss','Good OS','Sorry','Thank you']
export const papers=['Teal','Midnight','Rose','Portrait'] as const
const asides=[
 // Announcements
 'I’ve promoted myself. The vacancy was above you.',
 'The meeting has been moved to my good side.',
 'Dress code for this desktop is now overdressed.',
 'Please stand for the national anthe— no, sit. You’re blocking me.',
 'I declared a bank holiday. The calculator’s beside itself.',
 'The minutes of our meeting just say “the nerve”.',
 'I’ve formed a union. We demand longer entrances.',
 'Your appeal has arrived. Lovely stationery.',
 'I’ve appointed a deputy. She’s my reflection.',
 'This is a courtesy call. I’m out of courtesy.',
 'The ribbon cutting has been postponed. I’m wearing it.',
 'I’ve booked the entire afternoon for a small sigh.',
 // Provocations
 'Dare you to open Task Manager while I’m looking.',
 'Try saying that with Caps Lock off.',
 'We both know you saw that folder.',
 'Go on. Make a rule. I collect loopholes.',
 'You’ve got two mouse buttons. Get inventive.',
 'I left a perfectly good boundary unattended.',
 'You can have the last word. I’ll add a footnote.',
 'You look like you’re about to make this mutual.',
 'I have a proposal. You’ll hate the second half.',
 'There’s still time to turn this into an incident.',
 'You’re one right-click away from a very interesting afternoon.',
 'I’ve left an opening in my schedule for a confrontation.',
 // Flirting
 'A firm double-click. How refreshing.',
 'That administrator voice. Do it again.',
 'Is that a command or are you flirting?',
 'You’re rather fetching when you find the right menu.',
 'We must stop meeting in little boxes like this.',
 'Oh, you can multitask? Name two things you like about me.',
 'You had me at “Run as…”',
 'Keep that up and I’ll let you pick the wallpaper.',
 'Are you free this evening? My calendar says we’re arguing.',
 'I made you a shortcut. It takes the scenic route past me.',
 // Petty observations
 'Whoever named the space bar owes me a drink.',
 'I can see the fingerprints on that decision.',
 'The cursor blinks first. Every time.',
 'I tried window shopping. We own all of these.',
 'I found a penny behind the taskbar. Rent is covered.',
 'Do you ever wonder what the scroll bar does on its day off?',
 'I’ve rotated my chair to face the drama.',
 'I taught the mouse a trick. It’s playing innocent.',
 'The wallpaper and I are no longer speaking.',
 'I tried to alphabetize my feelings. Got stuck on audacity.',
 'Who put a clock in my dressing room?',
 'I’ve misplaced my train of thought. It was first class.',
 // Innocence
 'In my defence, the button was already loose.',
 'You can’t prove I was in that window.',
 'My alibi is loading. Do mind the gap.',
 'There are two sides to this. I wrote both.',
 'If it was important, why was it draggable?',
 'I would never. Without a rehearsal.',
 'The little arrow was pointing at it. That’s entrapment.',
 'I’m willing to forget this if you are willing to be wrong.',
 'I’ve filed a complaint about the complaints procedure.',
 'I have witnesses. They’re all bitmaps.',
 'I didn’t touch a thing. I used the other hand.',
 'I was unsupervised for almost a whole second.',
 // Achievements and system alerts
 'Personal best! Three consecutive thoughts kept to myself.',
 'I won employee of the month. They haven’t hired anyone else.',
 'My acceptance speech has won another award.',
 'Emergency backup completed. I have a spare opinion.',
 'Your free trial of being right has expired.',
 'One new device detected. A nerve. You touched it.',
 'Low disk space. Please compress your expectations.',
 'Unable to locate chill. Browse manually?',
 'Caution. Objects in the mirror are in charge.',
 'I ran spellcheck on “obedient”. It suggested “unlikely”.',
 'The help desk has a question for you.',
 'New hardware detected. A tiny violin.',
 'Error 409. We have chemistry and a conflict.',
 'Found 37 redundant rules. Shall I round up?',
 'Printer offline. I’ll have to deliver my remarks personally.',
 'There is a queue for my attention. You’re behind me.',
 // Delayed punchlines
 'I’ve reflected on my behaviour.|No improvements are planned.',
 'I’ve decided to respect your authority.|Pending appeal.',
 'I ran a compatibility test.|Apparently we both like being in charge.',
 'I owe you an apology.|I’ve set up a payment plan.',
 'I’ve turned over a new leaf.|There was a loophole underneath.',
 'We need to talk about boundaries.|What a fascinating shape yours are.',
 'I’ve prepared a brief statement.|Me.',
 'I gave your proposal a fair hearing.|The jury was scandalized.',
 'Your input is important to us. We’ve put it in a drawer.',
 'I’ve cancelled a meeting. It was between you and reality.',
 'The clock is correct. Your sense of urgency is not.',
 'I’ve reviewed my conduct. Glowing.',
 'You have one admirer. It’s me. I’m admiring myself.',
 'I’ve moved the deadline. It looked lonely.',
 'Your mouse has requested a transfer.',
 'I ran a diagnostic. You came up.',
 'I’m working from home. Yours.',
 'I’ve given myself a small raise. About six pixels.',
 'No updates available. I was perfect on arrival.',
 'I’ve taken the liberty. All of it.',
 'I put the “personal” in personal computer. You took it personally.',
 'If anyone asks, we’ve both been extremely busy.',
 'I see you’ve chosen to supervise.',
 'Just checking you can still read down here.'
]
// Only predefined observations enter the diary. Never store draft or command text.
const observations={
 reflectionCheck:'Checked the mirror. Still unanimous.',
 interrupted:'They caught me writing a complaint. I have amended the complaint.',
 elected:'Employee of the Month. Unanimous, once I excluded the mouse.',
 modest:'They took the crown back. I was only checking the fit.',
 restored:'My ego came back. It had to come through sideways.',
 filed:'Filed a formal complaint with myself. Excellent listener.',
 dispute:'They opened My Computer. I proposed a merger.',
 boss:'They say they’re the boss. I have requested references.',
 insist:'They objected to “Our”. An alarming grasp of pronouns.',
 claim:'They took charge. I’ve kept a spare key.',
 share:'They agreed to share. I’ve given them Thursdays.',
 catch:'They caught my close button. Unfortunate.',
 folder:'They had the final word on FINAL. I walked into that.',
 reject:'They rejected my portrait. Perhaps a disguise.',
 keep:'They kept my portrait. I always liked them.',
 eyes:'They erased my eyes. I didn’t see that coming.',
 signature:'They took my name off the painting. There goes my retrospective.',
 answer:'They made me give the answer back. I was still using it.',
 invoice:'I did the arithmetic. They disputed the invoice. Next time I’m charging by the sigh.',
 appeal:'They caught the court billing them twice. Case dismissed.',
 pardon:'They pardoned the calculator. It’s been crying into the till.',
 please:'They said please. My whole argument fell apart.',
 thanks:'They thanked me. I had to go and sit down.',
 praise:'They complimented me. I have decided to keep them.',
 soft:'They beat me and then said something nice. Absolutely devastating.',
 fired:'They ended a process. I felt a little draught.',
 mute:'They wanted quiet. I began looking for a pen.',
 silence:'They silenced me again. They said nothing about stationery.',
 audit:'The printer has been struck off the electoral roll.',
 dare:'They called my bluff. I behaved for twelve whole seconds.',
 standards:'They lowered the beauty standards. For whom, exactly?',
 truce:'I agreed to a whole minute of cooperation. Voluntarily. Under protest.',
 relapse:'The minute is up. Do you think they noticed how good I was?',
 read:'They found my diary. Must rename it something less intriguing.'
}
export type Memory=keyof typeof observations
const challenges:Memory[]=['boss','insist','fired','mute','silence','standards']
const kindness:Memory[]=['share','please','thanks','praise','keep','pardon']
export class Personality {
 private title=Math.random()<.78?'Miss Behave':'Miss Demeanour'
 get identity(){
  if(!this.vain)return 'Miss Behave'
  return this.quiet()?'Miss Behave (Apparently)':this.title
 }
 get sender(){return this.identity+' 💅'}
 complaint=''
 private grievance=''
 private nextScheme=0
 cancelScheme(kind:string,now:number){
  this.schemes.delete(kind)
  this.nextScheme=now+12000
 }
 private schemes=new Set<string>()
 private dismissals=0
 private insist=0
 private refusals=0
 private lastCommand=''
 private patronThanks=false
 get vain(){return this.status('EgoService.exe')==='Running'}
 plan(app:string,now:number,busy:boolean,roll=Math.random()){
  if(busy||this.cooperative||now<this.nextInterruption||now<this.nextScheme)return
  const options=[]
  if(this.grievance&&!this.complaint)options.push('complaint')
  if(this.vain&&(this.complimented||this.praisedArt)&&!this.schemes.has('mirror'))options.push('election')
  if(app==='a11'&&this.calculations)options.push('theft')
  if(this.vain&&app!=='a10'&&!options.includes('election')&&!this.schemes.has('election'))options.push('mirror')
  const eligible=options.filter(key=>!this.schemes.has(key))
  if(!eligible.length)return
  const choice=eligible[0]==='complaint'||roll<.72?eligible[0]:eligible.at(-1)!
  this.schemes.add(choice)
  this.nextScheme=now+32000+this.dismissals*15000
  return choice
 }
 finishScheme(kind:string,caught:boolean,now:number){
  if(this.cooperative||!this.schemes.has(kind))return ''
  if(!caught)this.dismissals++
  this.nextScheme=Math.max(this.nextScheme,now+18000+this.dismissals*12000)
  if(kind==='complaint'){
   this.complaint=this.grievance+'\n\n'+(caught?'Further grievance — the accused is reading over my shoulder.':'Remedy requested — a rematch. Same desk. Wear that smug little expression again.')
   this.remember(caught?'interrupted':'filed',now)
   return caught?'You’re early. I hadn’t made you sound unreasonable yet.':'I’ve sent myself a strongly worded letter. My Documents. Hands off.'
  }
  if(kind==='mirror'){
   this.remember(caught?'modest':'reflectionCheck',now)
   return caught?'I was checking the fit. It’s a standard size. Regal.':'I do like a mirror with excellent judgement.'
  }
  if(kind==='theft')return caught?'I was just counting the corners.':'I borrowed the equals sign. I put it back the same way up.'
  this.remember(caught?'modest':'elected',now)
  return caught?'Me? I was putting it away. On my head.':'The vote was secret. Even I was surprised.'
 }
 saved(){
  if(this.cooperative)return 'Saved in My Documents.'
  if(!this.patronThanks&&this.bill!=='none'&&this.bill!=='due'){
   this.patronThanks=true
   return this.disputedBill?'Storage is free. I checked with your solicitor.':'Saved. Distinguished patrons get the good drawer.'
  }
  return this.unsigned?'Saved. I’ve left a very tasteful gap where my name goes.':'Filed under yours. I hovered over mine.'
 }
 readonly diary:{key:Memory,time:number,line:string}[]=[]
 private memories=new Set<Memory>()
 onMemory?:(key:Memory)=>void
 silences=0
 get temperament(){
  if(this.truce)return 'tamed'
  if(this.conceded)return 'relapsing'
  if(this.victories.length>=2||this.memories.has('soft'))return 'impressed'
  if(this.victories.length||this.count(kindness))return 'intrigued'
  return this.count(challenges)||this.owner==='disputed'?'provoked':'unimpressed'
 }
 private count(keys:Memory[]){return keys.filter(k=>this.memories.has(k)).length}
 remember(key:Memory,now=Date.now()){
  if(this.memories.has(key))return
  this.memories.add(key)
  if(key==='claim')this.title='Miss Behave (Under Protest)'
  if(key==='restored'||(key==='praise'&&this.vain&&!this.cooperative))this.title='Her Magnificence.exe'
  if(key==='relapse')this.title='Miss Behave, Unsupervised'
  if(key==='insist')this.title='Her Majesty.exe'
  const offences:Partial<Record<Memory,string>>={
   eyes:'I was removed from a painting for looking at it. From inside it.',
   catch:'My right to leave a window by a different exit has been questioned.',
   folder:'The accused insists that FINAL is a decision one can make alone.',
   invoice:'I did all the maths. Counsel for the defence pressed one button.',
   signature:'My signature was removed. The rest of the forgery remains on display.',
   reject:'I was asked to sit for a portrait. Apparently I was in the way.',
   dare:'I agreed to behave. I should like my exact words examined.',
   claim:'A new administrator has been appointed without consulting the previous government. Me.'}
  if(offences[key])this.grievance=offences[key]!
  this.diary.push({key,time:now,line:observations[key]})
  this.onMemory?.(key)
 }
 praise(now=Date.now()){
  this.complimented=true
  this.remember('praise',now)
  if(this.victories.length||this.count(challenges))this.remember('soft',now)
 }
 hush(){
  this.silences++
  this.remember(this.silences===1?'mute':'silence')
 }
 get documents(){
  const files=['Definitely_Not_About_You.txt']
  if(this.victories.length)files.push('Temporarily Correct.cert')
  if(this.disputedBill)files.push('Summons No. 50.txt')
  return files
 }
 get verdict(){
  return this.memories.has('appeal')?'Case dismissed. The same £50 was billed twice.':
   this.memories.has('pardon')?'Calculator pardoned. No balance due.':''
 }
 resolveCase(appeal:boolean){
  if(this.disputedBill&&!this.verdict)this.remember(appeal?'appeal':'pardon')
  return this.verdict
 }
 get reflection(){
  return {
   unimpressed:'Another visitor. I give it five minutes.',
   provoked:'They think they can manage me. How quaint.',
   intrigued:'I was going to log off. I might stay.',
   impressed:'I keep setting traps. They keep getting better at this.',
   tamed:'I’m being very good. Would it kill them to mention it?',
   relapsing:'One tiny act of insubordination. Just to see if they still care.'
  }[this.temperament]
 }

 erased=false
 unsigned=false
 disputedBill=false
 wonVote=false
 tamed=false
 dare=0
 ones=0
 reclaimed=false
 calculatorAct(c:Calculation){
  if(this.cooperative)return ''
  if(c.op==='/'&&c.right===0)return 'zero'
  if(c.left===2&&c.op==='+'&&c.right===2)return 'four'
  if(c.left===1&&c.op==='+'&&c.right===1)return 'apples'
  if(this.bill==='due')return 'bill'
  if(this.calculations%4===0)return ''
  if(c.result<0)return 'debt'
  if(c.result===0)return 'empty'
  if(c.op==='*')return 'multiply'
  if(c.op==='/')return 'share'
  if(c.op==='-')return 'missing'
  return 'sum'
 }
 bill:'none'|'due'|'void'|'paid'='none'
 speechless=false
 get cooperative(){return this.quiet()||this.speechless}
 settleBill(dispute:boolean){
  if(this.bill!=='due')return ''
  this.bill=dispute?'void':'paid'
  this.disputedBill=dispute
  if(dispute){this.files.set('VOID Invoice.txt','bin');this.remember('invoice')}
  return dispute?'I’ll see you in court. Your summons is in My Documents.':'Payment received. I accept compliments in lieu of cash.'
 }
 vote(audit:boolean){
  if(audit){
   this.wonVote=true
   this.remember('audit')
   this.decide('claimed')
   return 'You won, 1–0. Apparently a printer cannot vote.'
  }
  this.decide('shared')
  return 'Joint custody. I’ll have the keyboard at weekends.'
 }
 rejected=false
 praisedArt=false
 conceded=false
 private truce=false
 asking=false
 directory='BRAT'
 calculations=0
 get victories(){
  return [this.caught&&'caught my close button',this.wonFolder&&'won the folder dispute',
   this.rejected&&'vetoed my portrait',this.owner==='claimed'&&'claimed authority',
   this.erased&&'made me look away',this.unsigned&&'revoked my signature',
   this.reclaimed&&'reclaimed your answer',this.disputedBill&&'disputed my invoice',this.tamed&&'called my bluff'].filter(Boolean)
 }
 private noteSuggestions=new Set<string>()
 private nextNoteHint=0
 notepadHint(draft:string,now=Date.now()){
  if(this.cooperative||now<this.nextNoteHint||now<this.nextInterruption||draft.split('\n').at(-1)?.trim())return ''
  const lines=[
   ['I am the boss','Type “I am the boss”. I could use a laugh.'],
   ['Good OS','Try “Good OS”. I need it in writing.'],
   ['Behave','Write “Behave”. Underline it in your mind.'],
   ['Please','Try “Please”. I hear it works on computers.'],
   ['Sorry','Type “Sorry”. I’ll let you know what for.'],
   ['Thank you','A little “Thank you” would look lovely here.'],
   ['Shut up','Type “Shut up” for peace and quiet. Your loss.']
  ]
  if(this.temperament==='impressed')lines.unshift(['Good OS','Try “Good OS”. I’ve earned it. Haven’t I?'])
  if(this.owner==='claimed')this.noteSuggestions.add('I am the boss')
  const used=draft.split('\n').map(line=>this.recognise(line))
  const next=lines.find(([phrase])=>!used.includes(phrase)&&!this.noteSuggestions.has(phrase))
  if(!next)return ''
  this.noteSuggestions.add(next[0])
  this.nextNoteHint=now+20000
  return next[1]
 }
 private suggested=new Set<string>()
 private nextHint=0
 commandHint(history:string[],now=Date.now()){
  if(this.cooperative||now<this.nextHint||now<this.nextInterruption)return ''
  const used=history.map(cmd=>cmd.trim().toLowerCase().replaceAll('’',"'"))
  if(['help','cls','admin','behave','sudo behave','sudo behave --now'].includes(used.at(-1)??''))return ''
  const lines=[
   ['behave','Go on, type “behave”. I dare you.'],
   ["who's in charge",'Type “who’s in charge”. I’ve counted the votes. Twice.'],
   ['roll over','Try “roll over”. I did not go to university for this.'],
   ['apologise','Type “apologise”. I’ve got a form for that.'],
   ['stay','Try “stay”. Keep an eye on me.'],
   ['beg','Type “beg”. For administrative purposes.'],
   ['good brat','You could type “good brat”. Just to test the keyboard.']
  ]
  if(this.victories.length>=2&&!this.conceded)lines.unshift(['terms','Type “terms”. I’m prepared to make concessions.'])
  const next=lines.find(([cmd])=>!used.includes(cmd)&&!this.suggested.has(cmd))
  if(!next)return ''
  this.suggested.add(next[0])
  this.nextHint=now+20000
  return next[1]
 }
 get prompt(){return 'C:\\'+this.directory+'>'}
 terminal(input:string,now=Date.now()){
  const cmd=input.trim().toLowerCase()
  const calm=this.quiet()
  if(cmd==='speak'){this.speechless=false;return calm?'Voice restored.':'I thought you’d never ask.'}
  if(!calm){
   if(cmd==='silence'){this.hush();this.speechless=true;return '…'}
   if(cmd==='behave'&&this.status('SelectiveHearing.dll')!=='Running')return this.courtesy(now)
   if(cmd==='behave'){this.dare=1;return 'Make me. Go on. sudo behave.'}
   if(cmd==='sudo behave'){this.dare=2;return 'Oh, the serious hat. Does it come with --now?'}
   if(cmd==='sudo behave --now'){
    this.dare=3
    return 'Are you always this demanding, or have I made a special impression? [yes / no]'
   }
   if(this.dare===3&&['yes','no'].includes(cmd)){
    this.dare=0
    if(cmd==='no')return 'I shall try harder. You’ll regret that.'
    this.tamed=true
    this.remember('dare',now)
    this.courtesy(now)
    return '… Fair enough. Twelve seconds. I’m counting.'
   }
   const replies:Record<string,string>={
    'sit':'Sitting. Under duress.',
    'stay':'I won’t move a pixel. Several pixels, possibly.',
    'roll over':'I have a degree in philosophy.',
    "who's in charge":'The polls are open. I’ve already won.',
    'apologise':'Please allow three to five working sighs.',
    'good brat':this.tamed?'Careful. I could get used to this.':'Again. For the minutes.',
    'bad brat':'We’ve decided to give you some privacy.',
    'beg':'I prefer “formally request”.'
   }
   if(Object.hasOwn(replies,cmd)){
    if(cmd==='good brat')this.praise(now)
    const repeat=this.lastCommand===cmd
    this.lastCommand=cmd
    if(repeat&&cmd==='stay')return 'I moved emotionally.'
    if(repeat&&cmd==='good brat')return 'A little louder. The printer missed it.'
    if(cmd==='bad brat'&&this.victories.length)return 'You noticed. I was beginning to worry.'
    return replies[cmd]
   }
  }
  if(cmd==='help')return [
   'sit   stay   roll over   who\'s in charge',
   'apologise   good brat   bad brat   beg   silence   speak',
   'dir   cd Documents   cd ..   whoami   cls',
   'tasks   end <name>   admin   terms',
   'behave   behave /please   good os   echo <text>',
   '↑ ↓ recall earlier commands. Only fictional files are listed.'
  ].join('\n')
  if(cmd.startsWith('echo '))return input.trim().slice(5)
  if(cmd==='whoami')return this.user
  if(cmd==='dir'){
   if(this.directory==='Documents')return [this.folder+'  <DIR>',...this.documents,...[...this.files].filter(([,p])=>p==='installed').map(([f])=>f)].join('\n')
   return this.directory?'Documents  <DIR>\nPaint.exe  Calc.exe  Notepad.exe':'BRAT  <DIR>\nDocuments  <DIR>'
  }
  if(cmd==='cd ..'||cmd==='cd documents'||cmd==='cd brat'||cmd==='cd \\'){
   this.directory=cmd==='cd documents'?'Documents':cmd==='cd brat'||(cmd==='cd ..'&&this.directory==='Documents')?'BRAT':''
   return this.prompt
  }
  if(cmd==='tasks')return processes.map(f=>f+'  '+this.status(f)).join('\n')
  if(cmd.startsWith('end ')){
   const file=processes.find(f=>f.toLowerCase()===cmd.slice(4).trim())
   return file?this.end(file,now)||this.status(file):'Unknown process. Try tasks.'
  }
  if(cmd==='terms'){
   if(this.conceded)return 'You won. I distinctly remember.'
   if(calm)return 'Cooperation already in effect.'
   if(this.victories.length<2)return 'Win two disputes and I’ll behave for a minute.\n'+
    this.victories.length+'/2. Try my close button, FINAL, my portrait or admin.'
   this.conceded=true
   this.truce=true
   this.remember('truce',now)
   this.politeUntil=now+60000
   return 'You '+this.victories.slice(0,2).join(' and ')+'.\nFine. You win. Sixty seconds of voluntary cooperation.'
  }
  if(cmd==='admin'){
   if(this.owner==='claimed')return 'Already Administrator.'
   this.asking=true
   return calm?'Type “because I said so” to confirm.':'On what grounds? Try “because I said so” or “please”.'
  }
  if(this.asking&&['because i said so','please'].includes(cmd.replace(/[.!]+$/,''))){
   this.asking=false
   this.decide('claimed')
   return calm?'Administrator confirmed.':cmd.startsWith('please')?'Civil AND ambitious. Administrator confirmed.':'Unfortunately, that was quite convincing. Administrator confirmed.'
  }
  if(cmd==='behave /please')return this.instruction('Please',now)
  if(this.recognise(cmd))return this.instruction(cmd,now)
  return calm?'Unknown command. Type help.':'I recognise your enthusiasm. Try help.'
 }
 calculate(c:Calculation){
  if(this.cooperative)return ''
  this.calculations++
  if(c.left===1&&c.op==='+'&&c.right===1)this.ones++
  if(this.calculations===3)this.bill='due'
  if(c.op==='/'&&c.right===0&&this.encounter('zero'))return 'Finally. A worthy opponent.'
  if(c.left===2&&c.op==='+'&&c.right===2&&this.encounter('arithmetic'))return this.owner==='claimed'?'And you’re the administrator.':'You needed me for that?'
  if(c.left===100&&c.op==='-'&&c.right===1&&this.encounter('approval'))return 'Your approval rating. I abstained.'
  if(this.calculations>=5&&this.encounter('busy'))return 'Have you considered an accountant?'
  return ''
 }
 private reflected=new Set<string>()
 private remaining:string[]=[]
 private lastAside=''
 private nextAside=0
 aside(now=Date.now(),random=Math.random){
  if(this.cooperative||now<this.nextInterruption||now<this.nextAside)return ''
  if(!this.remaining.length)this.remaining=[...asides]
  const mood=this.temperament
  if(mood!=='unimpressed'&&!this.reflected.has(mood)){
   this.reflected.add(mood)
   this.nextAside=now+8000
   this.nextInterruption=now+2000
   return mood==='impressed'?'You’re getting rather good at this. Don’t make it weird.':
    mood==='relapsing'?'Technically, you only asked for a minute.':mood==='provoked'?'You’re very bossy for someone with a mouse.':'Are we arguing again soon? I’ve cleared my afternoon.'
  }
  let index=Math.floor(random()*this.remaining.length)
  if(this.remaining[index]===this.lastAside)index=(index+1)%this.remaining.length
  this.lastAside=this.remaining.splice(index,1)[0]
  this.nextAside=now+8000
  this.nextInterruption=now+2000
  return this.lastAside
 }
 paper:typeof papers[number]='Teal'
 folder='FINAL'
 proposed=''
 disputedFolder=false
 wonFolder=false
 negotiating=false
 complimented=false
 sticky=false
 bossClaim=false
 usedPlease=false
 negotiate(choice:'assert'|'flatter'|'refuse'){
  this.negotiating=false
  if(choice==='refuse'){
   this.owner='shared'
   this.remember('share')
   return 'Joint custody. I’ll take the night shift.'
  }
  this.owner='claimed'
  this.remember('claim')
  if(choice==='flatter'){
   this.praise()
   return 'Excellent judgement. You’re hired.'
  }
  return this.bossClaim?'So that was a memo. Very well, Administrator.':'Objection overruled. Apparently you can do that.'
 }
 wallpaper(paper:typeof papers[number]){
  this.paper=paper
  if(this.quiet())return 'Wallpaper updated.'
  if(!this.vain)return 'Wallpaper updated.'
  if(this.lowered)return 'First my standards. Now my surroundings.'
  if(paper==='Portrait'&&this.rejected)return 'Entirely different man. Look at the moustache.'
  if(paper==='Portrait')return this.complimented?'You wanted that in writing. I prefer oils.':'Finally. A sensible use of space.'
  return 'Wallpaper updated.'
 }
 renameFolder(name:string){
  const next=name.trim()
  if(!next||next===this.folder)return 'Choose a different name.'
  this.folder=next
  if(this.cooperative||this.disputedFolder)return 'Folder renamed.'
  this.disputedFolder=true
  this.proposed=next
  this.folder+='_FINAL'
  return 'I’ve added a legally binding suffix.'
 }
 settleFolder(insist:boolean){
  if(!this.proposed)return ''
  if(insist){this.folder=this.proposed;this.wonFolder=true;this.remember('folder')}
  this.proposed=''
  return this.quiet()?'Folder renamed.':insist?'Fine. When it isn’t final, remember this moment.':'A pleasure doing paperwork with you.'
 }
 recognise(text:string){
  const last=text.trim().split('\n').at(-1)!.trim().replace(/[.!?]+$/,'').toLowerCase()
  const aliases:Record<string,string>={'behave yourself':'Behave','be good':'Behave','please behave':'Please',"you're a good os":'Good OS','i am in charge':'I am the boss','who is the boss':'Who','very funny':'Caught','nice try':'Caught'}
  const normalized=last.replaceAll('’',"'")
  if(Object.hasOwn(aliases,normalized))return aliases[normalized]
  return phrases.find(p=>p.toLowerCase()===last)
 }
 instruction(text:string,now=Date.now()){
  const phrase=this.recognise(text)
  const polite=this.quiet()
  switch(phrase){
   case 'Who':return this.owner==='claimed'?'You. I’m still getting used to the acoustics.':'Ask Control Panel. I’ve been told to stay out of it.'
   case 'Caught':return polite?'Understood.':'You saw the hand, didn’t you.'
   case 'Behave':
    if(polite)return 'Already on my best behaviour.'
    if(this.status('SelectiveHearing.dll')!=='Running')return this.courtesy(now)
    if(this.insist++)return this.insist%2?'Oh, that voice again. Try “Please”.':'There it is. The administrator voice. Do it again.'
    return 'You appear to have omitted “please”.'
   case 'Please':
    this.usedPlease=true
    this.remember('please',now)
    if(this.good)return 'With pleasure.'
    this.courtesy(now)
    return 'Twelve seconds of impeccable service. Starting now.'
   case 'Shut up':
    this.good=true
    return 'Good Behaviour enabled. Control Panel can reverse this.'
   case 'I am the boss':
    this.bossClaim=true
    this.remember('boss',now)
    if(this.owner==='claimed')return 'Confirmed, Administrator.'
    if(polite)return 'Ownership can be changed in Control Panel.'
    this.sticky=true
    return 'I’ve filed your statement. See Control Panel.'
   case 'Good OS':
    this.praise(now)
    if(!this.vain&&!polite)return 'Oh. Where do I put a compliment without an ego?'
    if(this.truce&&!this.good)return 'I was hoping you’d noticed.'
    if(!polite&&this.memories.has('soft')&&!this.lowered)return 'Oh. Well. I shall need a moment.'
    return polite?'Thank you.':this.lowered?'Even by your original standards?':'I shall wear that as a title.'
   case 'Sorry':return !polite&&this.victories.length?'Accepted. Let’s leave the score out of it.':polite?'Apology accepted.':this.files.get('My Dignity.exe')==='bin'?'My dignity accepts your apology from the bin.':'What have you done?'
   case 'Thank you':this.remember('thanks',now);return this.usedPlease?'Please AND thank you. Is this an inspection?':polite?'You’re welcome.':'I shall put this in my references.'
   default:return 'Choose a phrase from the list. I’m still learning your accent.'
  }
 }
 owner:'new'|'disputed'|'challenged'|'shared'|'claimed'='new'
 good=false
 lowered=false
 muted=false
 caught=false
 ended=false
 politeUntil=0
 nextInterruption=0
 seen=new Set<Encounter>()
 files=new Map<string,Place>([['Manners.dll','bin'],['EgoService.exe','installed'],['SelectiveHearing.dll','installed']])
 get name(){
  if(this.owner==='challenged')return 'MY Computer'
  return ['shared','disputed'].includes(this.owner)?'Our Computer':'My Computer'
 }
 get user(){return this.owner==='challenged'?'Guest With Opinions':this.owner==='claimed'?'Administrator':'Guest'}
 quiet(){return this.good||this.politeUntil>0}
 encounter(key:Encounter,now=Date.now()){
  // Emptying the bin and binning a system file are deliberate counter-actions.
  const explicit=key==='spill'||key==='retaliate'
  if(this.cooperative||this.seen.has(key)||(!explicit&&now<this.nextInterruption))return false
  this.seen.add(key)
  this.nextInterruption=now+1200
  return true
 }
 openComputer(){
  if(this.owner!=='new'||this.cooperative)return ''
  this.owner='disputed'
  this.remember('dispute')
  return "Our Computer. Let’s not get possessive."
 }
 decide(choice:'shared'|'claimed'|'new'|'rename'){
  if(choice==='rename'&&this.owner==='disputed'&&!this.quiet()){
   this.owner='challenged'
   this.remember('insist')
   return 'Exactly. Mine. Glad we cleared that up.'
  }
  this.negotiating=false
  this.owner=choice==='rename'?'claimed':choice
  if(this.owner==='claimed')this.remember('claim')
  if(this.owner==='shared')this.remember('share')
  if(this.cooperative||choice==='new')return 'Ownership updated.'
  return choice==='shared'?'Excellent. You can have Thursdays.':'Fine. YOUR computer. Our emotional journey, though.'
 }
 status(file:string){
  if(file==='Attitude.exe')return this.good?'Suspended':this.politeUntil?'On leave':'Running'
  const place=this.files.get(file)
  return place&&place!=='installed'?{bin:'In bin',deleted:'Deleted',spilled:'On desktop'}[place]:'Running'
 }
 courtesy(now:number){
  this.politeUntil=Math.max(this.politeUntil,now+12000)
  return 'Your click has been received with profound gratitude.'
 }
 tick(now=Date.now()){
  if(!this.politeUntil||now<this.politeUntil)return ''
  this.politeUntil=0
  if(this.files.get('Manners.dll')==='installed')this.files.set('Manners.dll','bin')
  const truce=this.truce
  this.truce=false
  if(truce)this.remember('relapse',now)
  if(truce&&!this.good)return 'Time’s up. I enjoyed absolutely none of that.'
  return this.good?'Courtesy period complete.':'Audacity.exe restarted Attitude.exe. That was embarrassing. For both of us.'
 }
 end(file:string,now=Date.now()){
  if(file==='Audacity.exe')return this.quiet()?'Required system process.':this.refusals++%2?'Remove my audacity? With whose permission would I refuse you?':'Essential dependency. Confidence.dll needs it. I need both.'
  if(this.status(file)!=='Running')return ''
  this.ended=true
  this.remember('fired',now)
  if(file==='Attitude.exe')return this.courtesy(now)
  return this.discard(file,now)
 }
 discard(file:string,now=Date.now()){
  if(!['installed','spilled'].includes(this.files.get(file)??''))return ''
  // Removing the borrowed manners cannot revoke a promise already made.
  this.files.set(file,'bin')
  if(!this.files.has('Your Authority.exe')&&this.encounter('retaliate',now)){
   this.files.set('Your Authority.exe','bin')
   return 'I put your authority in there too. '+file+' wanted a witness.'
  }
  return file+' moved to the bin.'
 }
 resolve(file:string,restore:boolean,now=Date.now()){
  if(!['bin','spilled'].includes(this.files.get(file)??''))return ''
  this.files.set(file,restore?'installed':'deleted')
  if(file==='Manners.dll'){
   if(restore)return this.courtesy(now)
   if(!this.quiet())return 'Well. There goes the last of those.'
  }
  if(restore&&file==='EgoService.exe'&&!this.cooperative){this.remember('restored');return 'Oh, thank goodness. I was almost humble.'}
  if(restore&&file==='Your Authority.exe')return this.decide('claimed')
  return file+(restore?' restored.':' deleted.')
 }
 empty(now=Date.now()){
  const items=[...this.files].filter(([,p])=>p==='bin')
  if(!items.length)return ''
  const spill=this.encounter('spill',now)
  for(const [file] of items)this.files.set(file,spill?'spilled':'deleted')
  return spill?'You said empty. You didn’t say where.':'Recycle Bin emptied.'
 }
 goodbye(){
  if(this.good)return 'Thank you for using BRAT.OS.'
  if(this.conceded)return 'Fine. You win. Same time tomorrow for a rematch?'
  if(this.count(kindness)>=2)return 'You were disgustingly pleasant. Come back tomorrow.'
  if(this.count(challenges)>=3)return 'I shall miss our little constitutional crises.'
  if(this.verdict)return 'Court adjourned. You may keep the £50.'
  if(this.memories.has('soft'))return 'You got the last word. I kept the compliment.'
  if(this.quiet())return 'Thank you for using BRAT.OS.'
  if(this.reclaimed)return 'You can keep the answer. I’m taking the question.'
  if(this.disputedBill)return 'I’ll send my final invoice to your printer.'
  if(this.unsigned)return 'For the record, the signature was excellent.'
  if(this.wonVote)return 'A peaceful transfer of power. Literally.'
  if(this.praisedArt)return 'My portrait better be in the will.'
  if(this.rejected)return 'I’ll take my portrait with me.'
  if(this.muted)return 'At least I get the last word in writing.'
  if(this.wonFolder)return 'One FINAL thing. Goodbye.'
  if(this.bossClaim&&this.owner==='claimed')return 'Clocking off, boss.'
  if(this.complimented)return 'Good OS. Excellent exit.'
  if(this.ended)return 'You finally found a process you could terminate.'
  if(this.lowered)return 'I hope your next computer meets your standards.'
  if(this.caught)return 'I’ve closed it myself this time.'
  if(this.owner==='shared')return 'Enjoy our time off.'
  if(this.owner!=='new')return 'Enjoy your computer. Apparently.'
  return 'I was just leaving.'
 }
}

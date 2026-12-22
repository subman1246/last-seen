// Fair guesses: 600 simulated days without AI. The real clue rules, the local Mum's guesses and the referee's verdicts.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../case.js';
const L=globalThis.LastSeen;

function day(seed){
 const run=L.newRun('fair'+seed),T=run.truth;let x=seed*7919+13;
 const rnd=()=>(x=(x*1103515245+12345)%2147483648)/2147483648;
 let clock=L.START+20;const tally={locked:0,wrong:0,suspected:0};
 const guess=()=>{
  const out=L.localMum(L.mumView(run,{event:'idle',clock,chat:[]}));
  for(const t of out.theories){const r=L.judge(run,t);if(r.result in tally)tally[r.result]++}
 };
 // Being somewhere leaves presence clues now and then. None of them proves a secret.
 const visit=id=>{
  if(rnd()<.4)L.addClue(run,{source:'Call noise',text:'noise',at:clock,place:id,supports:L.whereSupports(id)});
  if(rnd()<.3)L.addClue(run,{source:'Live location',text:'location',at:clock,place:id,supports:L.whereSupports(id)});
  if(rnd()<.3)L.addClue(run,{source:'Photo',text:'sign',at:clock,place:id,supports:L.whereSupports(id)});
  if(rnd()<.1)L.addClue(run,{source:'Sharma Aunty',text:'aunty',at:clock,place:id,supports:L.whereSupports(id)});
  guess();clock+=25
 };
 const places=Object.keys(L.PLACES).filter(p=>p!=='station');
 const detour=()=>{if(rnd()<.5)visit(places[Math.floor(rnd()*places.length)])};
 visit(T.meet.where);L.secretClue(run,'meet',clock);
 if(rnd()<.25)L.addClue(run,{source:'Tagged story',text:'story',at:clock,supports:[{secret:'meet',slot:'who',values:[T.meet.who]}]});
 guess();detour();
 visit(T.golgappa.where);
 if(rnd()<.5)L.addClue(run,{source:'UPI alert',text:'golgappas',at:clock,direct:true,supports:[...L.whereSupports(T.golgappa.where),{secret:'golgappa',slot:'what',values:T.golgappa.what==='twelve'?['twelve']:['spicy','icy']}]});
 L.secretClue(run,'golgappa',clock);guess();detour();
 // The gift is bought in the market and pays nothing toward the golgappas.
 visit('market');if(rnd()<.5)L.addClue(run,{source:'UPI alert',text:'gift',at:clock,place:'market',supports:[]});guess();
 clock=Math.max(clock,L.SUNSET);visit(T.sunset.where);
 if(rnd()<.4)L.addClue(run,{source:'Photo',text:'orange sky',at:clock,direct:true,supports:[{secret:'sunset',slot:'where',values:[T.sunset.where]}]});
 L.secretClue(run,'sunset',clock);guess();detour();
 return tally
}

test('600 simulated days: wrong accusations stay under 15 percent',()=>{
 let locked=0,wrong=0,suspected=0;
 for(let i=1;i<=600;i++){const t=day(i);locked+=t.locked;wrong+=t.wrong;suspected+=t.suspected}
 const rate=wrong/Math.max(1,locked+wrong);
 console.log('fair guesses: '+locked+' right accusations, '+wrong+' wrong, '+suspected+' suspicions, wrong rate '+(rate*100).toFixed(1)+'%');
 assert.ok(locked>100,'Ma still catches things');
 assert.ok(rate<.15,'wrong accusations '+(rate*100).toFixed(1)+'%')
});

test('a place alone is only a suspicion, and a gift in the market never counts toward golgappas',()=>{
 const run=L.newRun('market');
 const a=L.addClue(run,{source:'Call noise',text:'noise',at:700,place:'market',supports:L.whereSupports('market')});
 L.addClue(run,{source:'Live location',text:'here',at:710,place:'market',supports:L.whereSupports('market')});
 const gift=L.addClue(run,{source:'UPI alert',text:'gift',at:720,place:'market',supports:[]});
 assert.equal(gift.supports.length,0);assert.equal(gift.place,'market');
 const ev=L.evidenceOf(run.clues,{secret:'golgappa',slot:'where',value:'market'});
 assert.equal(ev.independent,1,'two presence clues are one kind of evidence');assert.equal(ev.accuse,false);
 const r=L.judge(run,{secret:'golgappa',slot:'where',value:'market',clueId:a.id,confidence:99});
 assert.notEqual(r.result,'locked');assert.notEqual(r.result,'wrong');assert.equal(run.boxes['golgappa.where'].confidence,L.SUSPECT_CAP);
 // A golgappa payment is direct.
 const pay=L.addClue(run,{source:'UPI alert',text:'golgappas',at:730,direct:true,supports:[{secret:'golgappa',slot:'what',values:['twelve']}]});
 assert.ok(L.evidenceOf(run.clues,{secret:'golgappa',slot:'what',value:'twelve'}).accuse);
 assert.equal(pay.direct,true)
});

test('the local Mum does not panic into accusations when worry is high',()=>{
 const run=L.newRun('panic');run.worry=95;
 L.addClue(run,{source:'Phone tower',text:'tower',at:700,place:run.truth.meet.where,supports:L.whereSupports(run.truth.meet.where)});
 const out=L.localMum(L.mumView(run,{event:'idle',clock:705,chat:[]}));
 assert.ok(out.theories.every(t=>t.confidence<=L.SUSPECT_CAP))
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../case.js';
const L=globalThis.LastSeen;

const at=600;
function clueFor(run,secret,slot,values){return L.addClue(run,{source:'Test',text:'test',at,supports:[{secret,slot,values}]})}
function truthOf(run,key){const [s,k]=key.split('.');return run.truth[s][k]}
function wrongOf(run,key){return L.candidates(key).find(v=>v!==truthOf(run,key))}

test('a seed always gives the same case, and Daily Case follows the IST date',()=>{
 assert.deepEqual(L.makeCase('2026-12-22'),L.makeCase('2026-12-22'));
 const cases=new Set(['a','b','c','d','e','f','g','h'].map(s=>JSON.stringify(L.makeCase(s).truth)));
 assert.ok(cases.size>4,'different seeds give different days');
 assert.equal(L.istDate(Date.parse('2026-12-21T19:00:00Z')),'2026-12-22');
 assert.equal(L.istDate(Date.parse('2026-12-21T18:00:00Z')),'2026-12-21');
 assert.notEqual(L.freeSeed(),L.freeSeed());
});
test('each secret has a who, where and what from its candidates, at three different places',()=>{
 for(let i=0;i<60;i++){
  const c=L.makeCase('seed'+i),places=Object.values(c.truth).map(t=>t.where);
  assert.deepEqual(Object.keys(c.truth),['meet','golgappa','sunset']);
  for(const [s,t] of Object.entries(c.truth))for(const k of L.SLOTS)assert.ok(L.candidates(s+'.'+k).includes(t[k]),s+'.'+k);
  for(const p of places)assert.ok(L.PLACES[p]);
  assert.equal(new Set(places).size,3);
  assert.ok(L.GIFTS[c.gift]);assert.equal(c.surprises.length,2);assert.equal(new Set(c.surprises).size,2);
 }
 assert.equal(L.BOXES.length,9);
 for(const s of Object.keys(L.SECRETS))assert.equal(L.candidates(s+'.what').length,3);
 assert.equal(L.candidates('meet.who').length,4);
});
test('clues keep only known slots and values, and can be ambiguous',()=>{
 const run=L.newRun('clues');
 const c=L.addClue(run,{source:'UPI',text:'x',at,supports:[{secret:'meet',slot:'who',values:['riya','zoya','nobody']},{secret:'meet',slot:'colour',values:['red']}]});
 assert.equal(c.id,'c1');assert.equal(c.time,'10:00 AM');
 assert.deepEqual(c.supports,[{secret:'meet',slot:'who',values:['riya','zoya']}]);
 assert.ok(L.supports(c,'meet','who','zoya'));assert.ok(!L.supports(c,'meet','where','zoya'));
 for(const s of L.whereSupports('chai'))assert.ok(L.SECRETS[s.secret].places.includes('chai'));
});
test('every secret leaves a soft clue: a true place, or the truth and one decoy',()=>{
 for(let i=0;i<30;i++){
  const run=L.newRun('soft'+i);
  for(const s of Object.keys(L.SECRETS)){
   const c=L.secretClue(run,s,900);
   if(c.source==='Phone tower'){
    // Only the real place is named, and it points at every secret possible there, not at one.
    assert.equal(c.place,run.truth[s].where);assert.ok(c.text.includes(L.PLACES[run.truth[s].where]));
    assert.ok(c.supports.every(x=>x.slot==='where'&&x.values.length===1&&x.values[0]===run.truth[s].where));
    continue
   }
   const [sup]=c.supports;
   assert.equal(sup.secret,s);assert.equal(sup.values.length,2);
   assert.ok(sup.values.includes(run.truth[s][sup.slot]));
  }
 }
});
test('a box locks only for a right, confident guess citing a visible clue that supports it',()=>{
 const run=L.newRun('lock'),key='meet.who',right=truthOf(run,key),wrong=wrongOf(run,key);
 const c=clueFor(run,'meet','who',[right,wrong]),other=clueFor(run,'golgappa','where',[run.truth.golgappa.where]);
 assert.equal(L.judge(run,{secret:'meet',slot:'who',value:'ghost',clueId:c.id,confidence:90}).result,'rejected');
 assert.equal(L.judge(run,{secret:'meet',slot:'who',value:right,clueId:'c99',confidence:90}).reason,'clue not visible');
 assert.equal(L.judge(run,{secret:'meet',slot:'who',value:right,clueId:other.id,confidence:90}).reason,'clue does not support');
 assert.equal(L.judge(run,{secret:'meet',slot:'who',value:right,clueId:c.id,confidence:69}).result,'suspected');
 assert.equal(run.boxes[key].state,'suspected');
 c.visible=false;
 assert.equal(L.judge(run,{secret:'meet',slot:'who',value:right,clueId:c.id,confidence:95}).result,'rejected');
 c.visible=true;
 // One clue of one kind is only a suspicion, however confident Ma sounds.
 assert.equal(L.judge(run,{secret:'meet',slot:'who',value:right,clueId:c.id,confidence:95}).result,'suspected');
 assert.equal(run.boxes[key].confidence,L.SUSPECT_CAP);
 L.addClue(run,{source:'Voice note',text:'t',at,supports:[{secret:'meet',slot:'who',values:[right,wrong]}]});
 assert.equal(L.judge(run,{secret:'meet',slot:'who',value:right,clueId:c.id,confidence:70}).result,'locked');
 assert.equal(run.boxes[key].state,'locked');assert.equal(run.boxes[key].clueId,c.id);
 assert.equal(L.judge(run,{secret:'meet',slot:'who',value:right,clueId:c.id,confidence:99}).reason,'already locked');
});
test('a wrong accusation lowers worry by 10, earns a power card and is ruled out',()=>{
 const run=L.newRun('wrong'),key='sunset.what',wrong=wrongOf(run,key),c=clueFor(run,'sunset','what',[wrong,truthOf(run,key)]);
 L.addClue(run,{source:'Voice note',text:'t',at,supports:[{secret:'sunset',slot:'what',values:[wrong,truthOf(run,key)]}]});
 run.worry=50;const cards=Object.values(run.cards).reduce((a,b)=>a+b,0);
 const r=L.judge(run,{secret:'sunset',slot:'what',value:wrong,clueId:c.id,confidence:80});
 assert.equal(r.result,'wrong');assert.ok(L.CARDS[r.card]);
 assert.equal(run.worry,40);assert.equal(run.wrong,1);
 assert.equal(Object.values(run.cards).reduce((a,b)=>a+b,0),cards+1);
 assert.equal(run.boxes[key].state,'unknown');
 assert.equal(L.judge(run,{secret:'sunset',slot:'what',value:wrong,clueId:c.id,confidence:90}).reason,'ruled out');
});
test('three locked boxes bust a secret and two busted secrets end the day',()=>{
 const run=L.newRun('bust');
 for(const s of ['meet','golgappa']){
  for(const k of L.SLOTS){
   const c=L.addClue(run,{source:'Test',text:'test',at,direct:true,supports:[{secret:s,slot:k,values:[run.truth[s][k]]}]}),r=L.judge(run,{secret:s,slot:k,value:run.truth[s][k],clueId:c.id,confidence:85});
   assert.equal(r.result,'locked');assert.equal(r.busted,k==='what'?s:null);
  }
 }
 assert.deepEqual(run.busted,['meet','golgappa']);assert.equal(run.over,'busted');
});
test('the first 100 worry brings an urgent call, answering resets to 55, a second 100 loses',()=>{
 const run=L.newRun('worry');
 assert.equal(L.setWorry(run,70),null);
 assert.equal(L.setWorry(run,130),'call');assert.ok(run.calling);assert.equal(run.worry,100);
 assert.equal(L.setWorry(run,20),null);assert.equal(run.worry,100,'worry holds while the phone rings');
 assert.ok(L.answerCall(run));assert.equal(run.worry,55);assert.ok(!run.calling);
 assert.equal(L.setWorry(run,100),'lose');assert.equal(run.over,'worry');
 const quiet=L.newRun('missed');L.setWorry(quiet,100);assert.ok(L.missCall(quiet));assert.equal(quiet.over,'worry');
});
test('the train unlocks after three secrets and a gift, and leaves at 7:40',()=>{
 const run=L.newRun('train');
 for(const id of ['meet','golgappa','sunset'])L.complete(run,id);
 assert.ok(!L.canBoard(run));L.complete(run,'gift');assert.ok(L.canBoard(run));
 assert.equal(L.checkTrain(run,L.TRAIN-1),null);assert.equal(L.checkTrain(run,L.TRAIN),'train');
});
test('Truth Bomb locks its box, resets worry to 10 and removes one other unsolved clue',()=>{
 const run=L.newRun('truth');run.worry=88;
 const mine=clueFor(run,'meet','who',[run.truth.meet.who]),target=clueFor(run,'golgappa','what',[run.truth.golgappa.what]);
 L.judge(run,{secret:'golgappa',slot:'what',value:run.truth.golgappa.what,clueId:target.id,confidence:50});
 const r=L.truthBomb(run,'meet.who');
 assert.equal(run.boxes['meet.who'].state,'locked');assert.equal(run.boxes['meet.who'].value,run.truth.meet.who);
 assert.equal(run.worry,10);assert.equal(r.removed,target.id);assert.equal(target.visible,false);assert.equal(mine.visible,true);
 assert.equal(run.boxes['golgappa.what'].state,'unknown');
 assert.equal(L.truthBomb(run,'meet.where'),null,'single use');
});
test('scores, ranks, streaks and a spoiler-free result',()=>{
 const run=L.newRun('2026-12-22','daily');
 const won=L.score(run,{won:true,clock:L.TRAIN-30,giftRight:true}),lost=L.score(run,{won:false});
 assert.ok(won.total>lost.total);assert.ok(won.rank);
 assert.deepEqual(L.nextStreak({date:'2026-12-21',count:3},'2026-12-22'),{date:'2026-12-22',count:4});
 assert.deepEqual(L.nextStreak({date:'2026-12-19',count:3},'2026-12-22'),{date:'2026-12-22',count:1});
 assert.deepEqual(L.nextStreak({date:'2026-12-22',count:2},'2026-12-22'),{date:'2026-12-22',count:2});
 const text=L.resultText(run,{won:true,score:won,clock:1150,giftRight:true});
 assert.match(text,/Daily Case 2026-12-22/);
 for(const t of Object.values(run.truth))for(const v of Object.values(t)){
  const name=L.FRIENDS[v]||L.PLACES[v];if(name)assert.ok(!text.includes(name),'no spoilers: '+name)
 }
});
test('every run starts fresh: no memory in the view, no "Last time" line, eating is not a place claim',()=>{
 const run=L.newRun('fresh'),v=L.mumView(run,{event:'idle',clock:700,chat:[],memory:'At the bookshop'});
 assert.ok(!('memory' in v));assert.ok(!('memory' in L.cleanView(JSON.parse(JSON.stringify(v)))));
 for(let i=0;i<20;i++)assert.doesNotMatch(L.localMum(L.mumView(L.newRun('f'+i),{event:'idle',clock:700,chat:[]})).message,/Last time/);
 for(const t of ['Ate kachori, Ma','Kachori kha li Ma, bahut tasty','I had two kachori and chai'])assert.ok(!L.extractClaims(t).some(c=>c.slot==='where'),t);
 assert.ok(L.extractClaims('At the kachori stall, Ma').some(c=>c.value==='breakfast'),'naming the stall is still a place');
 const game=readFileSync(new URL('../game.js',import.meta.url),'utf8');
 assert.doesNotMatch(game,/Last time you told me|store\.set\('lie'|g\.memory/);
});

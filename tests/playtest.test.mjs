// Playtest fixes: the train, truthful locations and photos. game.js is a browser script, so its rules are checked in source;
// the browser runs check the behaviour.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import '../case.js';
import {buildPrompt} from '../api/mum.mjs';
const L=globalThis.LastSeen,game=readFileSync(new URL('../game.js',import.meta.url),'utf8');
const fn=name=>{const a=game.indexOf('function '+name+'(');assert.ok(a>=0,name);return game.slice(a,game.indexOf('\nfunction ',a+10))};

test('train: one ticket per run, 25 seconds, 3 minutes per miss, no interruptions',()=>{
 const t=fn('lastTrain');
 assert.match(t,/g\.ticket\|\|=/,'the ticket is made once and reused');
 assert.match(t,/rush\(25,/);assert.match(t,/g\.clock\+=3;/);assert.doesNotMatch(t,/g\.clock\+=10/);
 assert.match(t,/T\.gotPf&&n===T\.pf\?' class="chosen"'/,'the right platform stays marked on a retry');
 assert.match(game,/if\(act\?\.id!=='train'\)g\.clock\+=dt\*CLOCK_RATE/,'the clock waits on the train screen');
 for(const f of ['think','phoneCall','askLocation'])assert.match(fn(f),/act\?\.id==='train'/,f+' waits while the train screen is open');
});

test('truthful locations: last known place, questions instead of place bluffs, trips are not arrivals',()=>{
 const run=L.newRun('truth');
 L.addClue(run,{source:'Call noise',text:'noise',at:700,place:'market',supports:L.whereSupports('market')});
 L.addClue(run,{source:'Voice note',text:'voice',at:710,supports:[{secret:'meet',slot:'what',values:['lassi','selfie']}]});
 const v=L.mumView(run,{event:'idle',clock:720,chat:[]});
 assert.deepEqual(v.lastKnown,{place:L.PLACES.market,source:'Call noise',time:'11:40 AM'});
 assert.deepEqual(L.cleanView(JSON.parse(JSON.stringify(v))).lastKnown,v.lastKnown,'the server keeps it');
 const out=L.localMum(v);
 if(out.theories[0]?.slot==='where')assert.match(out.message,/Where|Which place/,'a place guess becomes a question');
 assert.ok(!Object.values(L.PLACES).some(p=>out.message.includes(p)&&p!==L.PLACES.market));
 const p=buildPrompt(v);
 assert.match(p,/never state where she is as fact/);assert.match(p,/past tense/);assert.match(p,/Where are you now\?/);
 assert.match(game,/item:'a trip to '\+stops\[dest\]\.name,price:60,vendor:'auto RJ 14 '\+plate,sub:'Fare',supports:\[\]/);
 assert.match(fn('placeGuard'),/moved/,'outdated place words are dropped once she moves');
});

test('photos: every photo shows where it was taken, and Ma comments only on what is in it',()=>{
 assert.doesNotMatch(game,/market:'mural'/);
 assert.match(fn('photoGame'),/shotOf\(pid\)/);assert.match(fn('shotOf'),/mapShot/);
 assert.match(buildPrompt(L.mumView(L.newRun('p'),{})),/only details listed in its Photo clues/);
});

test('walking speed: 110 on foot, 180 by auto, a 12 s boost that refreshes but never stacks',()=>{
 assert.match(game,/const WALK=110,BOOST=1\.4;/);assert.match(game,/g\.ride\?180:WALK\*\(g\.life<g\.boostUntil\?BOOST:1\)/);
 assert.match(fn('boost'),/g\.boostUntil=g\.life\+12;/,'set, not added');
 assert.match(game,/g\.until-=moved\*76\/pace/,'encounters stay as frequent per second as before');
 assert.match(game,/Feeling good! Faster for 12s/);
 assert.match(fn('resolveEncounter'),/if\(won\)boost\(\)/);assert.match(fn('completeSecret'),/boost\(\)/);
});

test('new mini games: timers, fail clues, and only the Golgappe shout supports a box',()=>{
 assert.match(game,/group:\{name:'Galti se Family Group',[^}]*seconds:9/);assert.match(game,/voice:\{name:'Shh, Voice Note',[^}]*seconds:9/);assert.match(game,/bangle:\{name:'Bangle Maker',[^}]*seconds:12/);
 const m=fn('missClue');
 assert.match(m,/Cute! Who is with her\?/);assert.match(m,/new bangles jingling/);
 assert.equal((m.match(/supports:\[\]/g)||[]).length,2,'Mausi and the bangles support nothing');
 assert.match(m,/n\[0\]==='golgappe'&&here&&L\.SECRETS\.golgappa\.places\.includes\(here\)\?\[\{secret:'golgappa',slot:'where',values:\[here\]\}\]:\[\]/);
 for(const n of ['horn','bell','camel','scooter','golgappe'])assert.match(game,new RegExp("\\['"+n+"',"));
 assert.match(fn('coins'),/rush\(15,/);assert.match(fn('coins'),/paid\(pay,'upi'\)/);
 // A golgappa shout alone is one kind of evidence: never enough to accuse.
 const run=L.newRun('shout'),c=L.addClue(run,{source:'Voice note',text:'shout',at:700,supports:[{secret:'golgappa',slot:'where',values:['market']}]});
 assert.notEqual(L.judge(run,{secret:'golgappa',slot:'where',value:'market',clueId:c.id,confidence:99}).result,'locked');
});

test('alternate: 3 of 5 per run, never twice, unseen ones first, never during another screen',()=>{
 const DECK=['scooter','charge','group','voice','bangle'];
 const make=last=>new Function('store','L','DECK',fn('pickDeck')+';return pickDeck')({get:()=>last},L,DECK)();
 for(let i=0;i<50;i++){
  const d=make(['scooter','charge','group']);
  assert.equal(d.length,3);assert.equal(new Set(d).size,3);
  assert.deepEqual(d.slice(0,2).sort(),['bangle','voice'],'the two not played last run come first');
  assert.ok(make(null).every(k=>DECK.includes(k)))
 }
 assert.match(game,/!g\.ride&&g\.deck\.length&&g\.until<=0&&g\.battery>0&&!g\.call&&!g\.waiting&&!paused/);
 assert.match(fn('step'),/if\(act\)return;/,'never during another card, including the train screen');
});

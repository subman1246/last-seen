// LAST SEEN rules. Pure functions with no DOM, shared by the browser game, the server and the tests.
// Loads as a classic script (sets globalThis.LastSeen) and as an ES module import.
(function(root){
'use strict';
const START=600, SUNSET=1005, TRAIN=1180;
const FRIENDS={riya:'Riya',kabir:'Kabir',zoya:'Zoya',tanvi:'Tanvi'};
const FRIEND_NOTES={riya:'the one who bunks tuition',kabir:'that boy with the loud bike',zoya:'the one who dyed her hair blue',tanvi:'Tanvi of "just five minutes, aunty"'};
const PLACES={station:'Jaipur Junction',chai:'Chai stall',breakfast:'Kachori stall',auto:'Auto stand',market:'Johari Bazaar',charge:'Charging point',palace:'Hawa Mahal',mural:'Peacock lane',books:'Bookshop',stepwell:'Stepwell',roof:'Rooftop',lake:'Lakeside ghat'};
const SECRETS={
 meet:{title:'Meet a friend Ma dislikes',short:'The friend',places:['mural','books','chai','stepwell'],
  whats:{lassi:'Share a lassi',selfie:'Take a selfie together',pillion:'Ride pillion on her scooter'},
  noise:{lassi:'a straw slurping the last of a lassi',selfie:'a camera shutter, twice',pillion:'a scooter revving'}},
 golgappa:{title:'Golgappas with a cold',short:'The golgappas',places:['market','breakfast','auto','chai'],
  whats:{spicy:'Extra spicy pani',icy:'Ice-cold pani',twelve:'A full plate of twelve'},
  noise:{spicy:'a sniffle and a cough',icy:'teeth chattering',twelve:'someone counting "eleven, twelve"'}},
 sunset:{title:'Stay for sunset',short:'The sunset',places:['roof','lake','palace','stepwell'],
  whats:{ledge:'Sit on the ledge',kite:'Fly a kite',lamps:'Stay till the lamps come on'},
  noise:{ledge:'wind roaring past the phone',kite:'a kite string reel spinning',lamps:'temple bells at dusk'}}
};
const SLOTS=['who','where','what'];
const BOXES=Object.keys(SECRETS).flatMap(s=>SLOTS.map(k=>s+'.'+k));
const GIFTS={bangles:'Lac bangles',dupatta:'Bandhani dupatta',jhumkas:'Silver jhumkas',mug:'Blue pottery mug',juttis:'Embroidered juttis',ghewar:'Box of ghewar'};
const HINTS={
 bangles:['My wrists look so empty at weddings these days.','Your Nani\'s glass ones broke years ago, na?','I like a little clinking when I knead the atta.'],
 dupatta:['My old red one faded in the wash, beta.','Mrs Mehta wore such a pretty tie and dye one to kirtan.','Something to cover my head at the temple would be nice.'],
 jhumkas:['I lost one earring at the sabzi market. Again.','My ears feel lonely in family photos.','Something that swings a little when I laugh.'],
 mug:['My tea mug has a chip. I still use it.','Blue is such a calming colour, no?','Something to hold my evening chai.'],
 juttis:['My chappal strap broke on the stairs.','My feet hurt in these hard shoes.','Something with thread work, for my feet. Not too fancy.'],
 ghewar:['I have not had anything sweet since Diwali.','Your Papa says no sugar, but Papa is not the boss of me.','That round honeycomb sweet from Jaipur. Just saying.']
};
const SURPRISES=['aunty','tagged','cow','location'];
const CARDS={papa:'Papa',reverse:'Reverse',truth:'Truth Bomb'};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function fmt(m){const t=Math.floor(m);return (Math.floor(t/60)%12||12)+':'+String(t%60).padStart(2,'0')+(t>=720?' PM':' AM')}
// Deterministic random numbers so a Daily Case is the same for everyone on the same IST date.
function rng(seed){
 let h=1779033703^String(seed).length;
 for(const ch of String(seed)){h=Math.imul(h^ch.charCodeAt(0),3432918353);h=h<<13|h>>>19}
 let a=(Math.imul(h^h>>>16,2246822507)^Math.imul(h^h>>>13,3266489909))>>>0;
 return ()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function istDate(now=Date.now()){return new Date(now+330*60000).toISOString().slice(0,10)}
function dayBefore(date){return new Date(Date.parse(date+'T00:00:00Z')-864e5).toISOString().slice(0,10)}
function freeSeed(){return 'free-'+Math.random().toString(36).slice(2,10)}
function candidates(key){
 const [s,k]=String(key).split('.');if(!SECRETS[s]||!SLOTS.includes(k))return [];
 return k==='who'?Object.keys(FRIENDS):k==='where'?SECRETS[s].places.slice():Object.keys(SECRETS[s].whats)
}
function makeCase(seed){
 const r=rng('case:'+seed),pick=a=>a[Math.floor(r()*a.length)],truth={},used=new Set();
 for(const s of Object.keys(SECRETS)){
  const where=pick(SECRETS[s].places.filter(p=>!used.has(p)));used.add(where);
  truth[s]={who:pick(Object.keys(FRIENDS)),where,what:pick(Object.keys(SECRETS[s].whats))}
 }
 return {seed:String(seed),truth,gift:pick(Object.keys(GIFTS)),surprises:shuffle(SURPRISES.slice(),r).slice(0,2)}
}
function newRun(seed,mode='free'){
 const c=makeCase(seed);
 return {...c,mode,clues:[],claims:[],boxes:Object.fromEntries(BOXES.map(k=>[k,{state:'unknown',ruledOut:[]}])),
  log:[],worry:13,hits:0,calling:false,busted:[],done:[],cards:{papa:1,reverse:1,truth:1},wrong:0,quick:0,over:null,
  hintsGiven:[],n:{c:0,k:0},rand:rng('run:'+seed+':'+mode)}
}
// A clue says which slots and values it supports. Several values for one slot make it ambiguous.
function cleanSupports(list){
 const out=[];
 for(const s of Array.isArray(list)?list:[]){
  const ok=candidates(s?.secret+'.'+s?.slot),values=[...new Set((s?.values||[]).filter(v=>ok.includes(v)))];
  if(values.length)out.push({secret:s.secret,slot:s.slot,values})
 }
 return out
}
function addClue(run,{source,text,supports,at=START}){
 const clue={id:'c'+(++run.n.c),time:fmt(at),at,source:String(source),text:String(text),supports:cleanSupports(supports),visible:true};
 run.clues.push(clue);return clue
}
function supports(clue,secret,slot,value){return !!clue?.supports?.some(s=>s.secret===secret&&s.slot===slot&&s.values.includes(value))}
// Places of a kind: every secret whose possible places include this place, so a clue never hints at the truth by itself.
function whereSupports(place){return Object.keys(SECRETS).filter(s=>SECRETS[s].places.includes(place)).map(secret=>({secret,slot:'where',values:[place]}))}
function decoy(run,key,truthValue){const pool=candidates(key).filter(v=>v!==truthValue);return pool[Math.floor(run.rand()*pool.length)]}
// Every secret leaves a soft clue: one slot, the true value plus one decoy, in random order.
function secretClue(run,secret,at){
 const slot=SLOTS[Math.floor(run.rand()*3)],t=run.truth[secret],key=secret+'.'+slot,values=shuffle([t[slot],decoy(run,key,t[slot])],run.rand);
 const S=SECRETS[secret];let source,text;
 if(slot==='who'){source='Mutual friend\'s story';text='"Spotted '+FRIENDS[values[0]]+' or maybe '+FRIENDS[values[1]]+' in Jaipur today?? Someone familiar in the corner."'}
 else if(slot==='where'){source='Phone tower';text='Your phone pinged a tower somewhere between '+PLACES[values[0]]+' and '+PLACES[values[1]]+'.'}
 else{source='Voice note';text='Background noise in your voice note: '+S.noise[values[0]]+', or was it '+S.noise[values[1]]+'?'}
 return addClue(run,{source,text,at,supports:[{secret,slot,values}]})
}
function isBusted(run,secret){return SLOTS.every(k=>run.boxes[secret+'.'+k].state==='locked')}
function bust(run,secret){
 if(run.busted.includes(secret)||!isBusted(run,secret))return false;
 run.busted.push(secret);if(run.busted.length>=2)run.over='busted';return true
}
function earnCard(run){const k=Object.keys(CARDS)[Math.floor(run.rand()*3)];run.cards[k]++;return k}
// The referee. Mum's guess locks a box only if it is right, cites a visible clue that supports it and is confident (70+).
function judge(run,t){
 const key=t?.secret+'.'+t?.slot,box=run.boxes[key];
 if(!box||!candidates(key).includes(t.value))return {result:'rejected',reason:'unknown box or value'};
 if(box.state==='locked')return {result:'rejected',reason:'already locked',key};
 if(box.ruledOut.includes(t.value))return {result:'rejected',reason:'ruled out',key};
 const clue=run.clues.find(c=>c.id===t.clueId&&c.visible);
 if(!clue)return {result:'rejected',reason:'clue not visible',key};
 if(!supports(clue,t.secret,t.slot,t.value))return {result:'rejected',reason:'clue does not support',key};
 const confidence=clamp(Math.round(Number(t.confidence)||0),0,100),right=run.truth[t.secret][t.slot]===t.value,entry={key,value:t.value,clueId:clue.id,confidence};
 if(confidence>=70&&right){
  Object.assign(box,{state:'locked',value:t.value,clueId:clue.id,confidence});run.log.push({...entry,result:'locked'});
  return {result:'locked',key,busted:bust(run,t.secret)?t.secret:null}
 }
 if(confidence>=70){
  box.ruledOut.push(t.value);if(box.value===t.value)Object.assign(box,{state:'unknown',value:null,clueId:null,confidence:0});
  run.wrong++;const card=earnCard(run);setWorry(run,run.worry-10);run.log.push({...entry,result:'wrong',card});
  return {result:'wrong',key,card}
 }
 Object.assign(box,{state:'suspected',value:t.value,clueId:clue.id,confidence});run.log.push({...entry,result:'suspected'});
 return {result:'suspected',key}
}
// Worry. The first time it reaches 100 Mum makes an urgent call. A second 100, or a missed call, ends the day.
function setWorry(run,v){
 if(run.over)return null;
 if(run.calling){run.worry=100;return null}
 run.worry=clamp(v,0,100);
 if(run.worry<100)return null;
 run.hits++;
 if(run.hits>=2){run.over='worry';return 'lose'}
 run.calling=true;return 'call'
}
function answerCall(run){if(!run.calling)return false;run.calling=false;run.worry=55;return true}
function missCall(run){if(!run.calling)return false;run.calling=false;run.hits=2;run.over='worry';return true}
function complete(run,id){if(!run.done.includes(id))run.done.push(id)}
function canBoard(run){return Object.keys(SECRETS).every(s=>run.done.includes(s))&&run.done.includes('gift')}
function checkTrain(run,clock){if(!run.over&&clock>=TRAIN)run.over='train';return run.over}
function useCard(run,k){if(!run.cards[k]||run.over)return false;run.cards[k]--;return true}
// Truth Bomb: confess one box. It locks, worry drops to 10, and one other unsolved clue disappears.
function truthBomb(run,key){
 const box=run.boxes[key];if(!box||box.state==='locked'||!run.cards.truth||run.over)return null;
 run.cards.truth--;const [secret,slot]=key.split('.');
 Object.assign(box,{state:'locked',value:run.truth[secret][slot],clueId:null,confidence:100,confessed:true});
 run.log.push({key,value:box.value,clueId:null,confidence:100,result:'confessed'});
 run.calling=false;run.worry=10;
 const open=k=>k!==key&&run.boxes[k].state!=='locked';
 const target=run.clues.filter(c=>c.visible&&c.supports.some(s=>open(s.secret+'.'+s.slot)))
  .sort((a,b)=>Math.min(...a.supports.map(s=>s.values.length))-Math.min(...b.supports.map(s=>s.values.length))||a.at-b.at)[0];
 if(target){
  target.visible=false;target.removed=true;
  for(const b of Object.values(run.boxes))if(b.clueId===target.id&&b.state==='suspected')Object.assign(b,{state:'unknown',value:null,clueId:null,confidence:0})
 }
 return {key,removed:target?.id||null,busted:bust(run,secret)?secret:null}
}
function lockedCount(run){return Object.values(run.boxes).filter(b=>b.state==='locked').length}
const RANKS=[[1700,'Ghost of Jaipur'],[1350,'Alibi Artist'],[1000,'Sweet Talker'],[600,'Under Watch'],[0,'Grounded']];
function score(run,{won=false,clock=TRAIN,giftRight=false,gift=false}={}){
 const parts={base:won?1000:250,spare:won?Math.max(0,Math.round((TRAIN-clock)*2)):0,gift:giftRight?400:gift?60:0,
  fooled:run.wrong*60,cards:Object.values(run.cards).reduce((a,b)=>a+b,0)*30,locked:-lockedCount(run)*70,calls:-run.hits*120};
 const total=Math.max(0,Object.values(parts).reduce((a,b)=>a+b,0));
 return {total,parts,rank:RANKS.find(([n])=>total>=n)[1]}
}
function nextStreak(prev,today){
 if(prev?.date===today)return prev;
 return {date:today,count:prev?.date===dayBefore(today)?prev.count+1:1}
}
// A result to paste anywhere. It shows how close Mum came, never who, where or what.
function resultText(run,{won,score:sc,clock,giftRight}){
 const mark={unknown:'⬜',suspected:'🟨',locked:'🟥'};
 const rows=Object.keys(SECRETS).map(s=>SLOTS.map(k=>mark[run.boxes[s+'.'+k].state]).join('')).join(' ');
 return ['LAST SEEN · '+(run.mode==='daily'?'Daily Case '+run.seed:'Free Play'),'Ma\'s notebook '+rows,
  (won?'🚆 Caught the 7:40 at '+fmt(clock):'🚫 '+({busted:'Busted',worry:'Ma called Papa',train:'Missed the 7:40'}[run.over]||'Day over'))+(giftRight?' · 🎁 Ma loved the gift':''),
  'Score '+sc.total+' · '+sc.rank].join('\n')
}
const LastSeen={START,SUNSET,TRAIN,FRIENDS,FRIEND_NOTES,PLACES,SECRETS,SLOTS,BOXES,GIFTS,HINTS,SURPRISES,CARDS,
 fmt,rng,shuffle,istDate,dayBefore,freeSeed,candidates,makeCase,newRun,addClue,supports,whereSupports,secretClue,judge,
 setWorry,answerCall,missCall,complete,canBoard,checkTrain,useCard,truthBomb,lockedCount,score,nextStreak,resultText,isBusted};
root.LastSeen=LastSeen;
})(globalThis);

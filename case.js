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
// A clue may pin a real place: given, or read from supports that all point at one place.
function addClue(run,{source,text,supports,at=START,place=null,direct=false}){
 const sup=cleanSupports(supports),wh=[...new Set(sup.filter(s=>s.slot==='where').flatMap(s=>s.values))];
 const clue={id:'c'+(++run.n.c),time:fmt(at),at,source:String(source),text:String(text),supports:sup,visible:true,place:PLACES[place]?place:wh.length===1?wh[0]:null,direct:!!direct};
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
 // The tower only ever names the true place, and a place alone never points at one secret.
 else if(slot==='where'){return addClue(run,{source:'Phone tower',text:'Your phone pinged a tower near '+PLACES[t.where]+'.',at,place:t.where,supports:whereSupports(t.where)})}
 else{source='Voice note';text='Background noise in your voice note: '+S.noise[values[0]]+', or was it '+S.noise[values[1]]+'?'}
 return addClue(run,{source,text,at,supports:[{secret,slot,values}]})
}
function isBusted(run,secret){return SLOTS.every(k=>run.boxes[secret+'.'+k].state==='locked')}
function bust(run,secret){
 if(run.busted.includes(secret)||!isBusted(run,secret))return false;
 run.busted.push(secret);if(run.busted.length>=2)run.over='busted';return true
}
function earnCard(run){const k=Object.keys(CARDS)[Math.floor(run.rand()*3)];run.cards[k]++;return k}
// What the clues really prove about one guess. Being somewhere is not proof of a secret: every clue that only
// shows where she was counts together as one kind. A named person, a golgappa payment or a sunset sky photo is direct.
function evidenceOf(clues,t){
 const sup=clues.filter(c=>c.visible!==false&&supports(c,t.secret,t.slot,t.value));
 const direct=sup.some(c=>c.direct||(t.slot==='who'&&c.supports.some(x=>x.secret===t.secret&&x.slot==='who'&&x.values.length===1)));
 const kinds=new Set(sup.map(c=>t.slot==='where'&&!c.direct?'place':c.source));
 return {direct,independent:kinds.size,accuse:direct||kinds.size>=2}
}
const SUSPECT_CAP=55;
// The referee. Mum's guess locks a box only if it is right, cites a visible clue that supports it, is confident (70+)
// and the evidence allows an accusation. Without it, any guess is only a suspicion, capped at 55.
function judge(run,t){
 const key=t?.secret+'.'+t?.slot,box=run.boxes[key];
 if(!box||!candidates(key).includes(t.value))return {result:'rejected',reason:'unknown box or value'};
 if(box.state==='locked')return {result:'rejected',reason:'already locked',key};
 if(box.ruledOut.includes(t.value))return {result:'rejected',reason:'ruled out',key};
 const clue=run.clues.find(c=>c.id===t.clueId&&c.visible);
 if(!clue)return {result:'rejected',reason:'clue not visible',key};
 if(!supports(clue,t.secret,t.slot,t.value))return {result:'rejected',reason:'clue does not support',key};
 const confidence=Math.min(evidenceOf(run.clues,t).accuse?100:SUSPECT_CAP,clamp(Math.round(Number(t.confidence)||0),0,100)),right=run.truth[t.secret][t.slot]===t.value,entry={key,value:t.value,clueId:clue.id,confidence};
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
// ---- Mum's mind. Everything below sees only what Mum can see: never run.truth. ----
const MOODS=['calm','worried','suspicious','angry','relieved'],MOVES=['text','call','askPhoto','liveLocation','bluff','hint'],MAJOR=['call','askPhoto','liveLocation'],DREAMS=['maze','pigeon','wrongtrain','autos'];
const label=v=>FRIENDS[v]||PLACES[v]||Object.values(SECRETS).map(s=>s.whats[v]).find(Boolean)||String(v);
function valueOk(secret,slot,value){
 if(slot==='where')return !!PLACES[value];if(slot==='who')return !!FRIENDS[value];
 if(slot==='what')return !!SECRETS[secret]?.whats[value];return false
}
const str=(v,n)=>typeof v==='string'?v.replace(/[\x00-\x1f<>]/g,' ').replace(/\s*[\u2014\u2013]\s*/g,', ').replace(/\s+/g,' ').trim().slice(0,n):'';
const idOk=v=>typeof v==='string'&&/^[ckm]\d{1,3}$/.test(v);
// Where Ma last had real word of her, from what Ma can see: the place, how she knows, and when.
function lastKnown(run){const c=run.clues.filter(c=>c.visible&&c.place).at(-1);return c?{place:PLACES[c.place],source:c.source,time:c.time}:null}
function mumView(run,{event='reply',clock=START,chat=[],memory='',moment=''}={}){
 return {event,time:fmt(clock),worry:Math.round(run.worry),lastKnown:lastKnown(run),
  clues:run.clues.filter(c=>c.visible).slice(-20).map(({id,time,source,text,supports,place,direct})=>({id,time,source,text,supports,place:place||null,direct:!!direct})),
  chat:chat.slice(-16).map(m=>({id:m.id,from:m.me?'daughter':'ma',time:m.time,text:String(m.text).slice(0,160)})),
  claims:run.claims.slice(-8).map(({id,msg,time,text,secret,slot,value,denies})=>({id,msg,time,text,secret,slot,value,denies})),
  notebook:Object.fromEntries(BOXES.map(k=>{const b=run.boxes[k];return [k,{state:b.state,value:b.value||null,clueId:b.clueId||null,confidence:b.confidence||0,ruledOut:b.ruledOut.slice()}]})),
  hints:run.hintsGiven.slice(0,3),memory:String(memory||'').slice(0,140),moment:String(moment||'').slice(0,80)}
}
// The server accepts only a bounded, well-formed view. Anything else is dropped.
function cleanView(v){
 if(!v||typeof v!=='object'||!['reply','clue','idle','call','photo','start'].includes(v.event))return null;
 const clues=(Array.isArray(v.clues)?v.clues:[]).slice(-20).filter(c=>idOk(c?.id)&&c.id[0]==='c').map(c=>({id:c.id,time:str(c.time,9),source:str(c.source,40),text:str(c.text,220),supports:cleanSupports(c.supports),place:PLACES[c.place]?c.place:null,direct:c.direct===true}));
 const chat=(Array.isArray(v.chat)?v.chat:[]).slice(-16).filter(m=>idOk(m?.id)&&m.id[0]==='m').map(m=>({id:m.id,from:m.from==='daughter'?'daughter':'ma',time:str(m.time,9),text:str(m.text,160)}));
 const claims=(Array.isArray(v.claims)?v.claims:[]).slice(-8).filter(k=>idOk(k?.id)&&k.id[0]==='k').map(k=>cleanClaim(k,k.id,idOk(k.msg)?k.msg:null)).filter(Boolean);
 const notebook={};
 for(const key of BOXES){
  const b=v.notebook?.[key]||{},[s,k]=key.split('.'),ok=x=>candidates(key).includes(x);
  notebook[key]={state:['unknown','suspected','locked'].includes(b.state)?b.state:'unknown',value:ok(b.value)?b.value:null,clueId:idOk(b.clueId)?b.clueId:null,
   confidence:clamp(Math.round(Number(b.confidence)||0),0,100),ruledOut:(Array.isArray(b.ruledOut)?b.ruledOut:[]).filter(ok)};
  if(!valueOk(s,k,notebook[key].value))notebook[key].value=null
 }
 const k=v.lastKnown&&typeof v.lastKnown==='object'?v.lastKnown:null,lastKnownPlace=k&&Object.values(PLACES).includes(k.place)?{place:k.place,source:str(k.source,40),time:str(k.time,9)}:null;
 return {event:v.event,time:str(v.time,9),worry:clamp(Math.round(Number(v.worry)||0),0,100),lastKnown:lastKnownPlace,clues,chat,claims,notebook,
  hints:(Array.isArray(v.hints)?v.hints:[]).slice(0,3).map(h=>str(h,120)).filter(Boolean),memory:str(v.memory,140),moment:str(v.moment,80)}
}
function cleanClaim(k,id,msg){
 const text=str(k?.text,120);if(!text)return null;
 const secret=SECRETS[k.secret]?k.secret:null,slot=SLOTS.includes(k.slot)?k.slot:null,value=slot&&valueOk(secret,slot,k.value)?k.value:null;
 return {...(id?{id}:{}),...(msg?{msg}:{}),text,secret,slot,value,denies:k.denies===true}
}
// Strict check of a reply from the AI, or from the local Mum. Unknown ids and values are rejected.
function validateMum(view,raw){
 const errors=[];let d=raw;
 if(typeof d==='string'){try{d=JSON.parse(d.trim().replace(/^```(?:json)?\s*|\s*```$/g,''))}catch{return {ok:false,strict:false,errors:['not JSON']}}}
 if(!d||typeof d!=='object'||Array.isArray(d))return {ok:false,strict:false,errors:['not an object']};
 for(const k of ['message','mood','comfort','claims','theories','contradiction','move','dream','draft'])if(!(k in d))errors.push('missing '+k);
 const message=str(d.message,220);if(!message)errors.push('message');
 const mood=MOODS.includes(d.mood)?d.mood:(errors.push('mood'),'worried');
 const comfort=typeof d.comfort==='number'&&isFinite(d.comfort)?clamp(Math.round(d.comfort),0,100):(errors.push('comfort'),40);
 const ids=new Set([...view.clues.map(c=>c.id),...view.chat.map(m=>m.id),...view.claims.map(k=>k.id)]);
 const claims=[];
 for(const k of Array.isArray(d.claims)?d.claims.slice(0,3):(errors.push('claims'),[])){
  const c=cleanClaim(k);if(!c){errors.push('claim');continue}
  if(k.value!=null&&!c.value)errors.push('claim value '+k.value);
  claims.push(c)
 }
 const theories=[];
 for(const t of Array.isArray(d.theories)?d.theories.slice(0,3):(errors.push('theories'),[])){
  const key=t?.secret+'.'+t?.slot,box=view.notebook[key],clue=view.clues.find(c=>c.id===t?.clueId);
  if(!box||!candidates(key).includes(t.value)){errors.push('theory value '+key+'='+t?.value);continue}
  if(!clue){errors.push('theory clue '+t.clueId);continue}
  if(!supports(clue,t.secret,t.slot,t.value)){errors.push('theory unsupported '+t.clueId);continue}
  if(box.state==='locked'||box.ruledOut.includes(t.value)){errors.push('theory repeats '+key);continue}
  theories.push({secret:t.secret,slot:t.slot,value:t.value,clueId:t.clueId,confidence:clamp(Math.round(Number(t.confidence)||0),0,100)})
 }
 let contradiction=null;const cd=d.contradiction;
 if(cd!==null&&cd!==undefined){
  const pair=Array.isArray(cd?.ids)?cd.ids:[cd?.a,cd?.b];
  if(pair.length===2&&pair[0]!==pair[1]&&pair.every(x=>ids.has(x)))contradiction={ids:pair.slice(),why:str(cd.why,140)};
  else errors.push('contradiction ids')
 }
 const move=MOVES.includes(d.move)?d.move:(errors.push('move'),'text');
 const dream=DREAMS.includes(d.dream)?d.dream:(errors.push('dream'),'maze');
 const draft=str(d.draft,140);if(!draft)errors.push('draft');
 return {ok:!!message,strict:errors.length===0,errors,out:{message,mood,comfort,claims,theories,contradiction,move,dream,draft}}
}
// Reads a daughter's message, in English or Hinglish, for claims about where, who and what.
const ALIASES={station:['station','junction','platform'],chai:['chai stall','chai wala','chaiwala','tea stall'],breakfast:['kachori'],auto:['auto stand','auto mein','in the auto','in an auto'],
 market:['johari','bazaar','bazar','market'],charge:['charging','charger'],palace:['hawa mahal','palace'],mural:['peacock','mural'],books:['bookshop','book shop','books','kitaab'],
 stepwell:['stepwell','baori','baoli'],roof:['rooftop','roof','terrace','chhat'],lake:['lake','ghat','jal mahal']};
function extractClaims(text){
 const t=' '+String(text).toLowerCase().replace(/[^a-z0-9 ]+/g,' ')+' ',out=[],has=w=>t.includes(' '+w+' ')||t.includes(' '+w);
 const neg=/\b(no|not|never|nahi|nahin|nai|didn t|didnt|haven t|mat)\b/.test(t);
 for(const [p,words] of Object.entries(ALIASES))if(words.some(has)){out.push({text:'Says she is at '+PLACES[p],secret:null,slot:'where',value:p,denies:false});break}
 for(const f of Object.keys(FRIENDS))if(has(f))out.push({text:(neg?'Says she is not with ':'Mentions ')+FRIENDS[f],secret:null,slot:'who',value:neg?null:f,denies:neg});
 if(/\b(alone|akeli|akela|by myself|koi nahi)\b/.test(t))out.push({text:'Says she is alone',secret:'meet',slot:'who',value:null,denies:true});
 if(/(golgapp|pani ?puri|puchk|chaat|street food)/.test(t)&&neg)out.push({text:'Denies eating golgappas',secret:'golgappa',slot:null,value:null,denies:true});
 if(/(before dark|before sunset|not staying|leaving now|nikal rahi|nikal gayi)/.test(t))out.push({text:'Says she is leaving before sunset',secret:'sunset',slot:null,value:null,denies:true});
 return out.slice(0,3)
}
function comfortOf(text){
 const t=String(text).toLowerCase();let c=32;
 if(extractClaims(t).some(k=>k.slot==='where'&&k.value))c+=22;
 if(/(ate|eat|khana|kha li|kha liya|lunch|breakfast|kachori|water|paani)/.test(t))c+=12;
 if(/(safe|theek|fine|okay|ok |don.t worry|chinta mat)/.test(t))c+=8;
 if(t.length>34)c+=10;if(t.length<9)c-=16;if(/(\?\?|lol|chill|relax)/.test(t))c-=8;
 return clamp(c,0,100)
}
const LINES={
 accuse:{who:['{v}? Of all people, {v}? Beta, I know.','So {v} is in Jaipur too. Interesting. Very interesting.'],where:['{v}, hmm? You went there, na? Mothers know these things.','You were at {v}. Don\'t act smart with me.'],what:['{v}? I was not born yesterday, beta.','{v}. I can see it from here.']},
 bluff:['Someone just told me {v}. Should I believe them or you?','Funny. My friend\'s daughter mentioned {v} today.'],
 ask:['Where are you now, beta?','Where exactly are you? Tell me the name.','Which place is this now? Just tell me.'],
 contradiction:['You said "{a}". But {b}. Explain that, madam.','"{a}"? Then why does {b}? I am waiting.'],
 askPhoto:['Send me a photo right now. Proof of life.','Photo bhejo, abhi. I want to see your face.'],
 liveLocation:['Send live location NOW. No arguments.','Location share karo. Abhi ke abhi.'],
 call:['Pick up. I am calling.','Calling you. Phone uthao.'],
 hint:['Anyway, forget me. I am just your old mother.','Leave it. Nobody asks what I want.'],
 warm:['Accha. Good. Keep telling me like this.','Okay, that I believe. Drink water.','See, when you tell me properly I don\'t worry.'],
 cold:['Hmm. Short answers make me nervous.','"Fine" is not an answer, beta.','Itna chhota reply? Who is with you?'],
 low:['Did you drink water?','Are you wearing the shawl or is it in the bag?','Did you eat something proper or only Instagram?'],
 mid:['Why so quiet? Silence makes me imagine things.','Who all are with you? Names, please.','Your Papa is asking. I said you are fine. Am I right?'],
 high:['Beta, answer me. I am counting the minutes.','If you don\'t reply soon I am calling Papa.'],
 memory:['Last time you told me "{v}". I checked. Don\'t try that today.']
};
const DRAFTS=['I made two cups of tea again. Yours is getting cold.','I nearly called the Jaipur police. Then I laughed at myself.','You looked so grown up at the station. When did that happen?','I keep your old school bag in the cupboard still.'];
function pickLine(list,n){return list[Math.abs(n)%list.length]}
function localMum(view){
 const n=view.chat.length+view.clues.length,last=view.chat.filter(m=>m.from==='daughter').at(-1),fresh=view.event==='reply'&&last;
 const claims=fresh?extractClaims(last.text):[];
 const theories=[];
 for(const key of BOXES){
  const box=view.notebook[key];if(box.state==='locked')continue;
  const [s,k]=key.split('.'),votes={},cite={};
  for(const c of view.clues)for(const sup of c.supports)if(sup.secret===s&&sup.slot===k)for(const v of sup.values){
   if(box.ruledOut.includes(v))continue;votes[v]=(votes[v]||0)+1/sup.values.length;
   if(!cite[v]||sup.values.length<=cite[v].n)cite[v]={id:c.id,n:sup.values.length}
  }
  const ranked=Object.keys(votes).sort((a,b)=>votes[b]-votes[a]);if(!ranked.length)continue;
  const top=ranked[0],tie=ranked[1]&&votes[ranked[1]]===votes[top];
  // Same rule as the referee: accuse only on direct or two independent kinds of evidence, else suspect.
  const ev=evidenceOf(view.clues,{secret:s,slot:k,value:top});
  let conf=tie?48:ev.accuse?Math.min(90,72+Math.round((votes[top]-1)*12)):SUSPECT_CAP;
  if(box.state==='suspected'&&box.value===top&&conf<=box.confidence)continue;
  theories.push({secret:s,slot:k,value:top,clueId:cite[top].id,confidence:conf})
 }
 theories.sort((a,b)=>b.confidence-a.confidence);theories.length=Math.min(theories.length,2);
 // Contradictions: her latest place or denial against what Mum can see.
 let contradiction=null,why='';
 // A place claim only clashes with a place clue from about the same time: she moves around.
 const mins=t=>{const m=/(\d+):(\d+)\s*(AM|PM)/.exec(t||'');return m?(+m[1]%12+(m[3]==='PM'?12:0))*60+ +m[2]:null};
 const near=(claim,clue)=>{const x=mins(claim),y=mins(clue);return x===null||y===null||(y>=x-20&&y<=x+5)};
 const claimSet=[...claims.map(c=>({...c,id:last?.id,time:last?.time})),...view.claims.map(c=>({...c,id:c.id}))];
 for(const c of claimSet){
  const clash=view.clues.slice().reverse().find(cl=>cl.supports.some(sup=>
   (c.slot==='where'&&c.value&&sup.slot==='where'&&sup.values.length===1&&!sup.values.includes(c.value)&&['UPI alert','Call noise','Live location','Photo'].includes(cl.source)&&near(c.time,cl.time))||
   (c.denies&&c.secret&&sup.secret===c.secret&&sup.values.length===1&&(c.slot===null||sup.slot===c.slot))));
  if(clash&&c.id){contradiction={ids:[c.id,clash.id],why:'"'+c.text+'" against '+clash.source};why=clash.source.toLowerCase()+' says otherwise';break}
 }
 const comfort=fresh?comfortOf(last.text):Math.max(10,40-view.worry/3);
 const top=theories[0];let move='text',message;
 if(contradiction){
  const a=claimSet.find(c=>c.id===contradiction.ids[0]);
  message=pickLine(LINES.contradiction,n).replace('{a}',a?.text||'that').replace('{b}','the '+why);
 }else if(top&&top.confidence>=70)message=pickLine(LINES.accuse[top.slot],n).replaceAll('{v}',label(top.value));
 else if(top){move=top.slot==='where'?'text':'bluff';message=top.slot==='where'?pickLine(LINES.ask,n):pickLine(LINES.bluff,n).replace('{v}',label(top.value))}
 else if(view.memory&&!view.chat.some(m=>m.from==='ma'&&m.text.startsWith('Last time')))message=pickLine(LINES.memory,0).replace('{v}',view.memory);
 else if(view.worry>=80){move='call';message=pickLine(LINES.call,n)}
 else if(view.worry>=62&&view.event!=='reply'){move=n%2?'askPhoto':'liveLocation';message=pickLine(LINES[move],n)}
 else if(view.event==='idle'&&view.hints.length<3){move='hint';message=pickLine(LINES.hint,n)}
 else if(fresh)message=pickLine(comfort>=55?LINES.warm:LINES.cold,n);
 else message=pickLine(view.worry>=65?LINES.high:view.worry>=35?LINES.mid:LINES.low,n);
 const mood=contradiction||top?.confidence>=70?'suspicious':view.worry>=80?'angry':comfort>=60?'relieved':view.worry>=40?'worried':'calm';
 return {message,mood,comfort,claims,theories,contradiction,move,dream:DREAMS[n%4],draft:pickLine(DRAFTS,n)}
}
const LastSeen={LINES,lastKnown,evidenceOf,SUSPECT_CAP,START,SUNSET,TRAIN,FRIENDS,FRIEND_NOTES,PLACES,SECRETS,SLOTS,BOXES,GIFTS,HINTS,SURPRISES,CARDS,MOODS,MOVES,MAJOR,DREAMS,
 fmt,rng,shuffle,istDate,dayBefore,freeSeed,candidates,makeCase,newRun,addClue,supports,whereSupports,secretClue,judge,
 setWorry,answerCall,missCall,complete,canBoard,checkTrain,useCard,truthBomb,lockedCount,score,nextStreak,resultText,isBusted,
 label,mumView,cleanView,validateMum,extractClaims,comfortOf,localMum};
root.LastSeen=LastSeen;
})(globalThis);

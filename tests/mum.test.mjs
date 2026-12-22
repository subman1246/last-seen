import test from 'node:test';
import assert from 'node:assert/strict';
import '../case.js';
import mum from '../api/mum.mjs';
const L=globalThis.LastSeen;

const run=L.newRun('server-test');
const clue=L.addClue(run,{source:'UPI alert',text:'Paid ₹40 to Sharma Chaat Corner for golgappas.',at:700,supports:L.whereSupports('market')});
const view=L.mumView(run,{event:'reply',clock:720,chat:[{id:'m1',me:false,text:'Where are you?',time:'12:00 PM'},{id:'m2',me:true,text:'At the bookshop, Ma.',time:'12:00 PM'}]});
const reply={message:'Bookshop? Then who paid Sharma Chaat Corner?',mood:'suspicious',comfort:20,claims:[{text:'At the bookshop',secret:null,slot:'where',value:'books',denies:false}],
 theories:[{secret:'golgappa',slot:'where',value:'market',clueId:clue.id,confidence:75},{secret:'meet',slot:'who',value:'riya',clueId:'c99',confidence:90}],
 contradiction:{ids:['m2',clue.id],why:'bookshop against a bazaar payment'},move:'askPhoto',dream:'maze',draft:'I almost believed you.'};
const chat=obj=>Response.json({choices:[{message:{content:JSON.stringify(obj)}}]});
let ip=0;
async function request(body={view},overrides={}){
 const req={method:'POST',headers:{'content-type':'application/json'},socket:{remoteAddress:String(++ip)},body,...overrides};
 const out={};
 await mum(req,{writeHead(s){out.status=s},end(raw){out.body=JSON.parse(raw)}});
 return out
}
test.beforeEach(()=>{for(const f of ['AI_MODEL','AI_API_KEY','AI_BASE_URL','GEMINI_API_KEY','GEMINI_MODEL','GROQ_API_KEY','GROQ_MODEL'])delete process.env[f]});
const hopscotch=()=>Object.assign(process.env,{AI_MODEL:'test-model',AI_API_KEY:'example-gateway',AI_BASE_URL:'https://example.com/v1/'});

test('rejects invalid calls and handles missing credentials without sending data',async()=>{
 assert.equal((await request()).status,503);
 assert.equal((await request({view:{event:'hack'}})).status,400);
 assert.equal((await request({})).status,400);
 assert.equal((await request({view},{method:'GET'})).status,405);
 assert.equal((await request({view},{headers:{}})).status,415);
 assert.equal((await request({view},{headers:{'content-type':'application/json','sec-fetch-site':'cross-site'}})).status,403);
 assert.equal((await request({view},{headers:{'content-type':'application/json','content-length':'17000'}})).status,413);
});
test('Hopscotch gets only Mum\'s view, and unknown ids and values never reach the game',async t=>{
 hopscotch();process.env.GEMINI_API_KEY='example-direct';
 const stub=t.mock.method(global,'fetch',async(url,options)=>{
  assert.equal(url,'https://example.com/v1/chat/completions');
  assert.equal(options.headers.Authorization,'Bearer example-gateway');
  const body=JSON.parse(options.body);assert.equal(body.temperature,undefined);
  for(const s of Object.values(run.truth))assert.ok(!options.body.includes('"truth"')&&!options.body.includes(JSON.stringify(s)));
  return chat({...reply,secret:'nope'})
 });
 const out=await request({view:{...view,truth:run.truth}});
 assert.equal(out.status,200);assert.equal(out.body.provider,'hopscotch');assert.equal(out.body.secret,undefined);
 assert.deepEqual(out.body.theories,[{secret:'golgappa',slot:'where',value:'market',clueId:clue.id,confidence:75}]);
 assert.deepEqual(out.body.contradiction.ids,['m2',clue.id]);
 assert.equal(stub.mock.callCount(),1)
});
test('falls back from Hopscotch to Groq to Gemini',async t=>{
 hopscotch();Object.assign(process.env,{GROQ_API_KEY:'example-groq',GROQ_MODEL:'fast',GEMINI_API_KEY:'example-direct'});
 const seen=[];
 t.mock.method(global,'fetch',async(url,options)=>{
  seen.push(new URL(url).host);
  if(url.startsWith('https://example.com/'))throw Error('timeout');
  if(url.startsWith('https://api.groq.com/')){assert.equal(options.headers.Authorization,'Bearer example-groq');return new Response('busy',{status:503})}
  assert.equal(options.headers['x-goog-api-key'],'example-direct');
  return Response.json({steps:[{type:'model_output',content:[{text:JSON.stringify(reply)}]}]})
 });
 const out=await request();
 assert.equal(out.body.provider,'gemini');assert.deepEqual(seen,['example.com','api.groq.com','generativelanguage.googleapis.com'])
});
test('broken output is never passed to the UI',async t=>{
 hopscotch();
 t.mock.method(global,'fetch',async()=>Response.json({choices:[{message:{content:'not a scene'}}]}));
 assert.deepEqual(await request(),{status:502,body:{offline:true}})
});
test('limits bursts from a single address',async()=>{
 const client={socket:{remoteAddress:'burst'}};
 for(let i=0;i<20;i++)assert.equal((await request({view},client)).status,503);
 assert.equal((await request({view},client)).status,429)
});
test('strict validation flags every unknown id, value or missing key',()=>{
 const good=L.validateMum(view,JSON.stringify({...reply,theories:[reply.theories[0]]}));
 assert.ok(good.ok&&good.strict,good.errors.join());
 const bad=L.validateMum(view,{...reply,mood:'furious',move:'teleport',contradiction:{ids:['m2','c42']},claims:[{text:'x',slot:'where',value:'mars'}]});
 assert.ok(bad.ok);assert.ok(!bad.strict);
 assert.equal(bad.out.move,'text');assert.equal(bad.out.contradiction,null);assert.equal(bad.out.theories.length,1);assert.equal(bad.out.claims[0].value,null);
 assert.equal(L.validateMum(view,'```json\n'+JSON.stringify(reply)+'\n```').ok,true);
 assert.equal(L.validateMum(view,'nope').ok,false);
 assert.ok(!L.validateMum(view,{...reply,message:'Haan beta \u2014 okay'}).out.message.includes('\u2014'),'no em dashes in copy');
});
test('the server view is bounded and drops anything Mum should not see',()=>{
 const v=L.cleanView({...view,truth:run.truth,clues:[...view.clues,{id:'x1',text:'bad'}],chat:[{id:'m9',from:'daughter',text:'a'.repeat(500)}]});
 assert.equal(v.truth,undefined);assert.equal(v.clues.length,1);assert.equal(v.chat[0].text.length,160);
 assert.equal(L.cleanView({event:'nope'}),null);
});
test('the local Mum plays properly: matches clues to boxes, catches a lie and bluffs when unsure',()=>{
 const r=L.newRun('local');
 const strong=L.addClue(r,{source:'UPI alert',text:'x',at:700,supports:[{secret:'golgappa',slot:'what',values:['twelve']}]});
 L.addClue(r,{source:'Phone tower',text:'y',at:705,supports:[{secret:'meet',slot:'who',values:['riya','zoya']}]});
 L.addClue(r,{source:'UPI alert',text:'z',at:710,supports:L.whereSupports('market')});
 const v=L.mumView(r,{event:'reply',clock:715,chat:[{id:'m1',me:true,text:'Main bookshop pe hoon Ma, golgappe bilkul nahi khaye',time:'11:55 AM'}]});
 const out=L.localMum(v),checked=L.validateMum(v,out);
 assert.ok(checked.strict,checked.errors.join());
 const t=out.theories.find(x=>x.secret==='golgappa'&&x.slot==='what');
 assert.ok(t&&t.clueId===strong.id&&t.confidence>=70,'single clear clue becomes an accusation');
 assert.ok(out.contradiction&&out.contradiction.ids.includes('m1'),'bookshop claim or golgappa denial is caught');
 assert.ok(out.claims.some(c=>c.slot==='where'&&c.value==='books'));
 const calm=L.newRun('calm');L.addClue(calm,{source:'Phone tower',text:'y',at:705,supports:[{secret:'meet',slot:'who',values:['riya','zoya']}]});
 const unsure=L.localMum(L.mumView(calm,{event:'idle',clock:720,chat:[]}));
 assert.equal(unsure.move,'bluff');assert.ok(unsure.theories.every(x=>x.confidence<70));
});

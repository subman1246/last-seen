import test from 'node:test';
import assert from 'node:assert/strict';
import mum from '../api/mum.mjs';

const day={event:'arrival',replies:[['mum','Reached?'],['daughter','Yes Ma!']]};
const scene={message:'Send a picture?',draft:'I am still holding my phone.',dream:'maze',wish:'lake'};
const google=()=>Response.json({steps:[{type:'model_output',content:[{text:JSON.stringify(scene)}]}]});
let ip=0;
async function request(body=day,overrides={}){
 const req={method:'POST',headers:{'content-type':'application/json'},socket:{remoteAddress:String(++ip)},body,...overrides};
 const out={};
 await mum(req,{writeHead(s){out.status=s},end(raw){out.body=JSON.parse(raw)}});
 return out
}
test.beforeEach(()=>{
 for(const field of ['AI_MODEL','AI_API_KEY','AI_BASE_URL','GEMINI_API_KEY','GEMINI_MODEL'])delete process.env[field]
});
function gateway(){
 Object.assign(process.env,{AI_MODEL:'test-model',AI_API_KEY:'example-gateway',AI_BASE_URL:'https://example.com/v1/'})
}
test('rejects invalid calls and handles missing credentials without sending data',async()=>{
 assert.equal((await request()).status,503);
 assert.equal((await request({event:'chat'})).status,400);
 assert.equal((await request(day,{method:'GET'})).status,405);
 assert.equal((await request(day,{headers:{}})).status,415);
 assert.equal((await request(day,{headers:{'content-type':'application/json','sec-fetch-site':'cross-site'}})).status,403);
 assert.equal((await request(day,{headers:{'content-type':'application/json','content-length':'7000'}})).status,413);
});
test('gateway receives bounded events, offers a quest and sends no secrets to players',async t=>{
 gateway();
 process.env.GEMINI_API_KEY='example-direct';
 const stub=t.mock.method(global,'fetch',async (url,options)=>{
  assert.equal(url,'https://example.com/v1/chat/completions');
  assert.equal(options.headers.Authorization,'Bearer example-gateway');
  assert.ok(!options.body.includes('nope'));
  return Response.json({choices:[{message:{content:JSON.stringify({...scene,noise:'nope'})}}]})
 });
 assert.deepEqual(await request({...day,missed:['nope'],shared:'lake'}),{status:200,body:{...scene,provider:'gateway'}});
 assert.equal(stub.mock.callCount(),1)
});
test('Google works alone or after a gateway failure, with independent credentials',async t=>{
 process.env.GEMINI_API_KEY='example-direct';
 const stub=t.mock.method(global,'fetch',async (url,options)=>{
  if(url.startsWith('https://example.com/'))throw Error('timeout');
  assert.ok(url.startsWith('https://generativelanguage.googleapis.com/'));
  assert.equal(options.headers['x-goog-api-key'],'example-direct');
  assert.equal(options.headers.Authorization,undefined);
  return google()
 });
 assert.equal((await request()).body.provider,'gemini');
 gateway();
 assert.deepEqual(await request(),{status:200,body:{...scene,provider:'gemini'}});
 assert.equal(stub.mock.callCount(),3)
});
test('broken output is never passed to the UI',async t=>{
 gateway();
 t.mock.method(global,'fetch',async()=>Response.json({choices:[{message:{content:'not a scene'}}]}));
 assert.deepEqual(await request(),{status:502,body:{offline:true}})
});
test('limits bursts from a single address',async()=>{
 const client={socket:{remoteAddress:'burst'}};
 for(let i=0;i<14;i++)assert.equal((await request(day,client)).status,503);
 assert.equal((await request(day,client)).status,429)
});

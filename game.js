'use strict';
// LAST SEEN. The browser runs the day and referees Mum. Rules live in case.js (globalThis.LastSeen).
const L=globalThis.LastSeen;
const $=id=>document.getElementById(id), all=q=>Array.from(document.querySelectorAll(q));
const paths={
 sun:'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 train:'M5 16V6q0-3 3-3h8q3 0 3 3v10q0 2-2 2H7q-2 0-2-2M5 11h14M12 4v7m-4 4h1m6 0h1M8 18l-3 4m11-4 3 4M7 21h10',
 arrow:'M3 12h17m-7-7 7 7-7 7',lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
 clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 6v6l4 2',
 wallet:'M20 8V5L5 7a2 2 0 0 1 0-4h12M3 5v13a2 2 0 0 0 2 2h15v-4m1-6h-6q-3 3 0 6h6zm-4 3h.1',
 battery:'M2 6h17v12H2zM22 10v4M6 10v4m4-4v4',
 heart:'M12 21 3 12C-3 4 7 0 12 7c5-7 15-3 9 5z',
 pause:'M7 5h3v14H7zM15 5h3v14h-3z',check:'M4 12l5 5L20 6',x:'M6 6l12 12M18 6 6 18',
 pin:'M12 22C9 19 4 14 4 9a8 8 0 1 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 camera:'M2 7h5l2-3h6l2 3h5v13H2zM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',
 chat:'M3 18V8Q3 3 8 3h8q5 0 5 5v6q0 5-5 5H9l-6 3zM7 10h10M7 14h6',leaf:'M4 21 16 9M7 18C-2 6 12 5 21 3q1 19-14 15',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 send:'M2 3 22 12 2 21 6 12zM6 12h16',bars:'M3 19v-3h2v3zm5 0v-7h2v7zm5 0V8h2v11zm5 0V4h2v15z',
 cup:'M4 10h13v5q0 5-6 5h-1q-6 0-6-5zm14 0q7 1-1 6M7 3l1 4m4-4 1 4',
 food:'M2 18h20M4 15a8 8 0 1 1 16 0zM12 4v3',auto:'M4 11l2-6h12l2 6v7H4zm0 0h16m-13 4h1m8 0h1M6 18v2m12-2v2',
 market:'M3 9l2-5h14l2 5q0 5-6 2-3 3-6 0-6 3-6-2M5 13v7h14v-7m-9 7v-5h4v5',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',palace:'M2 21h20M4 21V10l3-3 3 3v11m4 0V10l3-3 3 3v11M8 8l4-6 4 6m-5 7h2m-6-2v2m10-2v2',
 rewind:'M12 6 3 12l9 6zm9 0-9 6 9 6z',
 eye:'M2 12q10-13 20 0-10 13-20 0m13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 secret:'M12 2 4 5v6c0 5 3.5 9.5 8 11 4.5-1.5 8-6 8-11V5z',
 gift:'M3 8h18v5H3zM5 13v8h14v-8M12 8v13M12 8Q8 1 6 5q0 3 6 3m0 0q4-7 6-3 0 3-6 3',
 book:'M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM5 17a2 2 0 0 1 2-2h12M9 7h6',
 phone:'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2'
};
function icon(n){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'}
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const asset=n=>'assets/'+n+'.webp';
const art={};
const artList='cover girl platform night train walk city evening calm worried angry relieved maze pigeon wrongtrain autos auto scooter uncle aunty books lake roof mural stepwell chai breakfast rickshaw palace'.split(' ');
for(const name of artList){const img=new Image();img.src=asset(name);art[name]=img}
const bg=n=>'url("'+asset(n)+'")';
$('home').style.backgroundImage=bg('cover');$('ending').style.backgroundImage=bg('evening');document.querySelector('.girl').style.backgroundImage=bg('girl');
const canvas=$('world'),ctx=canvas.getContext('2d'), clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function esc(s){return String(s).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';')}
const fmt=L.fmt;
function read(k){try{return localStorage.getItem('reach.'+k)}catch{return null}}
function write(k,v){try{localStorage.setItem('reach.'+k,v)}catch{}}
let mode='home',g,paused=false,sound=true,act=null,held=new Set(),ac,beat=0,last=performance.now(),W,H,camera,toastTimer,replay=null,hush=null,boardTimer;
const CLOCK_RATE=1.9; // game minutes per real second: 10:00 AM to 7:40 PM is about five minutes
function tone(from,to,len,volume=.05,delay=0,wave='sine'){
 if(!sound||!ac||paused||document.hidden)return;
 const t=ac.currentTime+delay,o=ac.createOscillator(),v=ac.createGain();
 o.type=wave;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len);
 v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(volume,t+.025);v.gain.exponentialRampToValueAtTime(.0001,t+len);
 o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+len+.02);
}
function audio(){try{if(!ac)ac=new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}}
function buzz(){if(g?.life<g?.silentUntil)return;tone(123,97,.21,.062,0,'triangle');tone(138,108,.23,.067,.25,'triangle');tone(819,815,.36,.037,.12);tone(1100,1050,.44,.04,.23);$('phone').animate([{translate:'0'},{translate:'-4px'},{translate:'3px'},{translate:'0'}],{duration:120,iterations:3})}
function happy(){[440,554,659].forEach((n,i)=>tone(n,n,.37,.053,i*.075))}
function toast(s){clearTimeout(toastTimer);$('toast').textContent=s;toastTimer=setTimeout(()=>$('toast').textContent='',2800)}
function page(id){for(const n of ['home','play','ending'])$(n).hidden=n!==id;held.clear()}
$('sound').onclick=()=>{audio();sound=!sound;$('sound').innerHTML=icon(sound?'sound':'mute');if(sound)tone(470,660,.23)};
const gems=['palace','mural','books','stepwell','roof','lake'];
const places={
 station:[269,917,'Jaipur Junction','train'],
 chai:[377,974,'Chai stall','cup'],
 breakfast:[537,1093,'Kachori stall','food'],
 auto:[768,1074,'Auto stand','auto'],
 market:[969,722,'Johari Bazaar','market'],
 charge:[811,551,'Charging point','bolt'],
 palace:[628,614,'Hawa Mahal','palace'],
 mural:[1093,704,'Peacock lane','camera'],
 books:[927,345,'Bookshop','camera'],
 stepwell:[187,735,'Stepwell','camera'],
 roof:[336,302,'Rooftop','camera'],
 lake:[1074,323,'Lakeside ghat','camera']
};
const stops=Object.fromEntries(Object.entries(places).map(([id,[x,y,name,ico]])=>[id,{id,x,y,name,ico}]));
const sceneArt={station:'platform',chai:'chai',breakfast:'breakfast',auto:'rickshaw',palace:'palace',mural:'mural',books:'books',stepwell:'stepwell',roof:'roof',lake:'lake'};
const noises={station:'train announcements',chai:'a chaiwala calling "garam chai"',breakfast:'oil sizzling in a kadhai',auto:'a crowd of auto horns',market:'shopkeepers bargaining',charge:'a shop radio',palace:'tour guides shouting',mural:'a street painter\'s radio',books:'pages turning in a hushed shop',stepwell:'echoes off stone steps',roof:'wind and pigeons',lake:'water slapping the ghat steps'};
const giftPrices={bangles:120,dupatta:150,jhumkas:140,mug:90,juttis:130,ghewar:100};
// Street encounters spring on the walk. Missing one costs time; a failed power bank silences the phone.
const events={
 charge:{name:'Borrow a power bank',miss:'Lost the power bank',seconds:9,cost:10,ico:'bolt'},
 scooter:{name:'Scooter coming!',miss:'Stuck in traffic',seconds:6,cost:10,ico:'auto'},
 group:{name:'Galti se Family Group',miss:'Mausi saw the selfie',seconds:9,cost:5,ico:'chat'},
 voice:{name:'Shh, Voice Note',miss:'Ma heard it',seconds:9,cost:5,ico:'sound'},
 bangle:{name:'Bangle Maker',miss:'Ma heard new bangles',seconds:12,cost:5,ico:'gift'}
};
// The new mini games. Only the Golgappe shout supports a box (golgappa, where, at a golgappa place); the rest are soft clues Ma can see but never cite.
const POPUPS=['Mausi is typing...','Rate this chat: 5 stars?','Storage almost full!','Chacha forwarded: Good Morning rose','Turn on chat backup?','Bua reacted with a heart'];
const NOISES=[['horn','Pom pom!','A loud auto horn honks in your voice note.'],['bell','Ding dong','Temple bells ring in the background of your voice note.'],['camel','Grrumph','A camel grunts somewhere in your voice note.'],['scooter','Vroom','A scooter zooms past in your voice note.'],['golgappe','"Golgappe!"','A man shouts "Golgappe!" right behind you in your voice note.']];
const BANGLES=[['red','\u25cf'],['green','\u25a0'],['blue','\u25b2'],['gold','\u25c6']];
function missClue(){
 if(act.id==='group')leave({source:'Family group',text:'Mausi replied in the family group: "Cute! Who is with her?"',supports:[]});
 if(act.id==='voice'){const n=NOISES[act.missed??act.order.find(i=>!act.gone.has(i))],here=near()?.id;
  leave({source:'Voice note',text:n[2],supports:n[0]==='golgappe'&&here&&L.SECRETS.golgappa.places.includes(here)?[{secret:'golgappa',slot:'where',values:[here]}]:[]})}
 if(act.id==='bangle')leave({source:'Call noise',text:'Ma heard new bangles jingling on your wrist.',supports:[]});
}
// Encounters are spread out: about 9 to 13 seconds of walking between them.
// Five encounters, three per run, never twice: the ones not played last run come first.
const DECK=['scooter','charge','group','voice','bangle'];
function pickDeck(){const last=store.get('seen')||[],fresh=L.shuffle(DECK.filter(k=>!last.includes(k)),Math.random),old=L.shuffle(DECK.filter(k=>last.includes(k)),Math.random);return [...fresh,...old].slice(0,3)}
function strideUntilNext(){return 700+Math.random()*300}
function drawTimer(){
 const secs=Math.ceil(act.left), n=$('rushCount');
 if(!n)return;
 if(secs!==act.tick){
  if(secs<=3&&secs>0)tone(640,400,.11,.045);
  n.textContent=secs+'s';act.tick=secs;
  $('rush').classList.toggle('urgent',secs<=3)
 }
 $('rushFill').style.transform='scaleX('+clamp(act.left/act.limit,0,1)+')'
}
function rush(seconds,label,onTimeout){
 Object.assign(act,{rush:true,limit:seconds,left:seconds,onTimeout});
 panel.querySelector('.modalHead').innerHTML='<small>'+label+'</small><b id="rushCount"></b>';
 panel.querySelector('.modalHead').insertAdjacentHTML('afterend','<div id="rush"><i id="rushFill"></i></div>');
 panel.querySelector('.card').classList.add('rushCard');drawTimer()
}
function startEncounter(id){
 const info=events[id],path=g.path,goal=g.aim;
 g.deck=g.deck.filter(k=>k!==id);g.until=strideUntilNext();g.walk=false;g.played.push(id);store.set('seen',g.played);
 clearTimeout(toastTimer);$('toast').textContent='';
 if(document.activeElement===$('draft'))$('draft').blur();
 openGame(id);Object.assign(act,{path,goal,encounter:true});
 rush(info.seconds,'On the way &nbsp; / &nbsp; +'+info.cost+' min if missed',()=>resolveEncounter(false));
 tone(410,760,.18,.06);tone(590,940,.14,.05,.12);
}
function resolveEncounter(won,message){
 const {id,path,goal}=act,info=events[id];
 if(!won){missClue();g.clock+=info.cost;message=info.miss+' · +'+info.cost+' min';tone(340,135,.38,.055);if(id==='charge')silence()}
 closeCard();aim(goal);g.path=path||[];g.rest=1.2;toast(message);logDay();if(won)boost();
}
const lanes=[],nodes=[],edges=[];
function road(coords){
 let prev;
 for(let i=0;i<coords.length;i+=2){
 const x=coords[i],y=coords[i+1];let p=nodes.find(n=>n.x===x&&n.y===y);
 if(!p){p={x,y,links:[]};nodes.push(p)}
 if(prev){edges.push([prev,p]);p.links.push(prev);prev.links.push(p)}
 prev=p;
 }
}
road([40,736,86,729,187,735,286,733,358,744,446,743,535,719,564,668,628,644,678,669,710,723,807,739,865,735,969,722,1093,704,1193,706,1225,691]);
road([535,719,561,762,614,780,687,770,710,723]);
road([286,733,301,771,269,853,269,917,334,949,377,974,413,1003,452,1063,493,1086,537,1093,650,1091,723,1096,768,1074,787,1000,746,879,710,808,687,770]);
road([86,729,98,856,144,908,218,914,269,917]);
road([768,1074,873,1104,976,1110,1041,1092,1112,1040,1169,989,1215,940]);
road([1193,706,1203,788,1169,877,1169,989]);
road([564,668,464,626,410,576,405,507,416,423,417,350,420,312,336,302,230,299,105,275,30,249]);
road([420,312,476,273,543,230,587,146,600,48]);
road([678,669,769,628,811,551,845,450,870,384,891,349,927,345,1074,323,1219,282]);
road([891,349,827,261,770,223,747,168,704,124]);
road([628,644,628,614]);
const closest=(p,list)=>list.reduce((best,n)=>dist(n,p)<dist(best,p)?n:best);
function nearestRoad(p){
 let min=Infinity,r;
 for(const [a,b] of edges){let dx=b.x-a.x,dy=b.y-a.y, t=clamp(((p.x-a.x)*dx+(p.y-a.y)*dy)/(dx*dx+dy*dy),0,1);
 let n={x:a.x+t*dx,y:a.y+t*dy,a,b};const d=dist(n,p);if(d<min){r=n;min=d}}
 return r;
}
function route(start,end){
 const from=nearestRoad(start),to=nearestRoad(end);if(from.a===to.a)return [to];
 const costs=new Map([[from.a,dist(start,from.a)],[from.b,dist(start,from.b)]]),prev=new Map(),q=new Set(nodes);
 while(q.size){const cur=Array.from(q).reduce((a,b)=>(costs.get(a)??Infinity)<(costs.get(b)??Infinity)?a:b);q.delete(cur);
 if(!costs.has(cur))break;
 for(const v of cur.links){const sum=costs.get(cur)+dist(cur,v);if(sum<(costs.get(v)??Infinity)){costs.set(v,sum);prev.set(v,cur)}}}
 let p=costs.get(to.a)+dist(to.a,to)<costs.get(to.b)+dist(to.b,to)?to.a:to.b;
 const arr=[to];while(p){arr.unshift(p);p=prev.get(p)}
 return arr;
}
function near(){const p=closest(g,Object.values(stops));return dist(p,g)<58?p:null}
// The plan: three secrets, a gift and the train. The player knows all of it. Mum must work it out.
function goals(){
 const r=g.run,t=r.truth,list=Object.keys(L.SECRETS).map(s=>({id:s,place:t[s].where,done:r.done.includes(s),title:L.SECRETS[s].title,detail:secretLine(s)}));
 list.push({id:'gift',place:'market',done:r.done.includes('gift'),title:'A gift for Ma',detail:'Johari Bazaar'});
 list.push({id:'train',place:'station',done:false,locked:!L.canBoard(r),title:'Catch the 7:40',detail:L.canBoard(r)?'Jaipur Junction, now!':'Unlocks after the other four'});
 return list
}
function secretLine(s){
 const t=g.run.truth[s],who=L.FRIENDS[t.who],at=L.PLACES[t.where],what=L.SECRETS[s].whats[t.what];
 return s==='meet'?who+' at '+at+'. '+what+'.':s==='golgappa'?'With '+who+' at '+at+'. '+what+'.':'With '+who+' at '+at+'. '+what+'. After 4:45 PM.'
}
function nextGoal(){
 const list=goals().filter(x=>!x.done&&!x.locked),now=list.filter(x=>x.id!=='sunset'||g.clock>=L.SUNSET-80);
 return (now[0]||list[0]||{place:'station'}).place
}
function aim(id){g.aim=id;g.guide=route(g,stops[id]);g.lastGuide={x:g.x,y:g.y}}
function go(id){if(mode!=='city'||act||g.ride)return;aim(id);g.path=[...g.guide];toast('Walking to '+stops[id].name)}
const WALK=110,BOOST=1.4;
// A win or a finished plan: 12 s faster, refreshed by the next win but never stacked.
function boost(){g.boostUntil=g.life+12;g.boostText=g.life+2.6}
function step(dt){
 if(act)return;
 if(g.rest>0){g.rest-=dt;g.walk=false;return}
 const k=s=>!g.ride&&held.has(s)?1:0;
 let dx=k('d')+k('ArrowRight')-k('a')-k('ArrowLeft'),dy=k('s')+k('ArrowDown')-k('w')-k('ArrowUp');
 if(dx||dy)g.path=[];
 while(g.path.length&&dist(g,g.path[0])<4)g.path.shift();
 if(g.path.length){dx=g.path[0].x-g.x;dy=g.path[0].y-g.y}
 let len=Math.hypot(dx,dy);g.walk=false;
 if(len>.01){
 // Walking 110, auto 180, and 1.4 times faster for 12 s after a win.
 const pace=g.ride?180:WALK*(g.life<g.boostUntil?BOOST:1);
 let v=Math.min(dt*pace,g.path.length?len:1000);
 const p={x:g.x+dx/len*v,y:g.y+dy/len*v},r=nearestRoad(p),d=dist(p,r),limit=23;
 if(d>limit){p.x=r.x+(p.x-r.x)*limit/d;p.y=r.y+(p.y-r.y)*limit/d}
 const moved=dist(g,p);g.walk=moved>.04;g.x=p.x;g.y=p.y;
 // Encounters are spaced by time, not distance: faster walking does not bring them sooner.
 if(!g.ride)g.until-=moved*76/pace;
 if(!g.ride&&g.walk&&g.life<g.boostUntil&&g.life-(g.lastPuff||0)>.11){g.lastPuff=g.life;g.puffs.push({x:g.x+(Math.random()-.5)*6,y:g.y-2,t:g.life})}
 g.dir=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy>0?'down':'up');if(g.walk)g.stride+=v;
 }
 if(g.ride&&!g.path.length){
  g.ride=false;toast('Arrived at '+stops[g.aim].name+'. Press E.');logDay()
 }else if(!g.ride&&g.deck.length&&g.until<=0&&g.battery>0&&!g.call&&!g.waiting&&!paused){
  startEncounter(g.deck[0]);return
 }
 if(!g.lastGuide||dist(g,g.lastGuide)>15)aim(g.aim)
}
function resize(){
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio||1);
 if(!w||!h)return;
 if(W!==w||H!==h){W=w;H=h;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
}
function picture(n,x,y,w,h){const im=art[n];if(im?.naturalWidth)ctx.drawImage(im,x,y,w,h)}
function sprite(x,y,h,dir,index){
 const sheet=art.walk;if(!sheet.naturalWidth)return;
 let w=h*.75;
 ctx.save();ctx.translate(x,y);if(dir==='left')ctx.scale(-1,1);
 ctx.fillStyle='#35181042';ctx.beginPath();ctx.ellipse(0,0,h*.21,h*.04,0,0,Math.PI*2);ctx.fill();
 const i=dir==='up'?2+index%2:dir==='down'?index%2:4+index%4;
 const offsets=[.56,.53,.49,.45,.58,.51,.46,.46];
 ctx.drawImage(sheet,(i%4)*384,Math.floor(i/4)*512,384,512,-w*offsets[i],-h*.967,w,h);
 ctx.restore()
}
function label(x,y,txt,current=false,sz=13){
 ctx.save();ctx.font='bold '+sz+'px "Segoe UI",sans-serif';const w=ctx.measureText(txt).width+sz*1.6;
 ctx.fillStyle=current?'#ffcb63':'#ffefcf';ctx.strokeStyle=current?'#753e1c':'#735134';ctx.lineWidth=1.16;ctx.shadowColor='#3a200a4d';ctx.shadowBlur=4;ctx.shadowOffsetY=2;
 ctx.beginPath();ctx.roundRect(x-w/2,y-1.1*sz,w,2.15*sz,sz*.52);ctx.fill();ctx.stroke();ctx.shadowBlur=0;ctx.shadowOffsetY=0;
 ctx.fillStyle=current?'#562a18':'#133b36';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y);ctx.restore()
}
function birds(t){
 ctx.save();ctx.strokeStyle='#172726bb';ctx.lineWidth=1.75;
 for(let i=0;i<6;i++){const x=(t*32+73*i)%(W+260)-110,y=H*(.19+.037*Math.sin(t+i))+(i%3)*12,flap=5*Math.sin(t*5+i);
 ctx.beginPath();ctx.moveTo(x-9,y+flap);ctx.quadraticCurveTo(x-4,y-4,x,y);ctx.quadraticCurveTo(x+4,y-4,x+9,y+flap);ctx.stroke()}ctx.restore()
}
function station(){
 const t=g.intro, ratio=1672/941,sw=Math.max(W,H*ratio);
 picture('platform',W-sw,0,sw,H);
 const tw=H*1.72,th=tw/3, pos=W*.46-W*1.55*Math.pow(1-clamp(t/3.6,0,1),2.7);
 for(let i=-2;i<=2;i++)picture('train',pos-tw/2+i*tw,H*.728-th,tw,th);
 if(t>3.6){
 const leave=clamp((t-3.6)/1.18,0,1),goout=clamp((t-g.exitTime)/3,0,1);
 const x=W*(.46+.025*leave+.59*goout),y=H*(.59+.275*leave-.083*goout);
 if(leave>0){ctx.save();ctx.globalAlpha=Math.min(leave*3,1);sprite(x,y,H*(.204+.128*leave),goout>0?'right':'down',goout>0?Math.floor(goout*20):leave<1?Math.floor(leave*5):0);ctx.restore()}
 }
 birds(t);if(t>4.8)label(W*.83,H*.53,'Exit  ›',true,W*.021)
}
// A mirror of the morning arrival. Gameplay and the case clock stop while she boards.
function beginDeparture(){
 mode='departure';g.depart=0;g.asking?.ctrl.abort();clearTimeout(toastTimer);
 $('play').classList.add('leaving');$('departure').hidden=false;$('departText').hidden=true;
 $('departureInfo').textContent='7:40 PM · Platform '+g.ticket.pf+' · Coach '+g.ticket.coach;
 page('play');resize();last=performance.now();drawDeparture(0);
 tone(285,244,.82,.043);tone(431,383,.86,.029);tone(96,45,1.6,.052,0,'triangle')
}
function endDeparture(){
 if(mode!=='departure')return;
 $('play').classList.remove('leaving');$('departure').hidden=true;
 mode='ending';page('ending');showEndCard()
}
function drawDeparture(dt){
 const before=g.depart,t=g.depart+=dt;
 if(t>=8.65)return endDeparture();
 const progress=(a,b)=>clamp((t-a)/(b-a),0,1),ease=x=>x*x*(3-2*x),cross=at=>before<at&&t>=at;
 const sw=Math.max(W,H*1672/941),sh=sw*941/1672;
 // Preserve the lanterns, moon and platform edge on narrow displays.
 picture(art.night.naturalWidth?'night':'platform',(W-sw)*.5,(H-sh)*.7,sw,sh);
 const tw=H*1.54,th=tw/3,door=W*.475,top=H*.729-th;
 const arrival=(W+tw*.52)*Math.pow(1-progress(0,1.8),2.4);
 const away=(W+tw*2.24)*Math.pow(progress(5.52,8.16),1.85);
 const trainX=door+arrival-away;
 for(let i=0;i<3;i++){
  const x=trainX+i*tw;
  if(x-tw/2>W||x+tw/2<0)continue;
  ctx.save();
  picture('train',x-tw/2,top,tw,th);
  // Reflections travel with the lit carriage windows.
  ctx.globalCompositeOperation='screen';
  for(const f of [-.43,-.32,-.17,-.11,.11,.17,.32,.43]){
   const wx=x+tw*f;
   const light=ctx.createRadialGradient(wx,H*.49,0,wx,H*.49,H*.096);
   light.addColorStop(0,'#ffab414d');light.addColorStop(1,'#ff922500');
   ctx.fillStyle=light;ctx.fillRect(wx-H*.10,H*.39,H*.2,H*.2)
  }
  ctx.restore();
  const w=tw*.057,dh=th*.391,y=top+th*.31;
  const shut=i?1:Math.max(1-ease(progress(1.35,1.86)),ease(progress(4.88,5.29)));
  if(shut>0){
   ctx.save();ctx.beginPath();ctx.rect(x-w/2,y,w*shut,dh);ctx.clip();
   ctx.fillStyle='#194885';ctx.fillRect(x-w/2,y,w,dh);
   ctx.fillStyle='#102545';ctx.fillRect(x-w*.34,y+dh*.10,w*.68,dh*.31);
   ctx.fillStyle='#fcbd63';ctx.fillRect(x-w*.28,y+dh*.13,w*.56,dh*.24);
   ctx.fillStyle='#e7bb74';ctx.fillRect(x+w*.30,y+dh*.5,w*.045,dh*.17);ctx.restore()
  }
  if(!i&&shut<1){
   const spill=ctx.createLinearGradient(0,H*.59,0,H*.88);
   spill.addColorStop(0,'rgba(255,181,71,'+(.44*(1-shut))+')');spill.addColorStop(1,'#ffad4300');
   ctx.fillStyle=spill;ctx.beginPath();ctx.moveTo(x-w/2,H*.59);ctx.lineTo(x+w/2,H*.59);ctx.lineTo(x+w*1.5,H*.88);ctx.lineTo(x-w*1.5,H*.88);ctx.fill()
  }
 }
 // Walk in from the same exit, turn her back, then plant each foot on a step.
 if(t<4.86){
  const walk=progress(.65,2.86),approach=progress(2.86,3.62),stairs=progress(3.62,4.52)*4;
  const fraction=stairs%1,lift=Math.floor(stairs)+ease(fraction);
  const x=door+(W*1.065-door)*(1-walk);
  const y=H*(.842+.033*walk-.192*approach-.026*lift-.008*Math.sin(fraction*Math.PI));
  const height=H*(.303-.074*approach-.008*lift);
  ctx.save();ctx.globalAlpha=1-ease(progress(4.51,4.86));
  if(t>4.38){ctx.beginPath();ctx.rect(door-tw*.033,top+th*.30,tw*.066,th*.49);ctx.clip()}
  sprite(x,y,height,walk<1?'left':'up',walk<1?Math.floor(walk*15):Math.floor(approach*5+stairs));
  ctx.restore()
 }
 if(cross(1.62))tone(190,65,.26,.034);
 if(cross(5.12)){tone(124,44,.21,.06,0,'triangle');tone(369,326,.84,.037,.1);tone(493,446,.77,.02,.13)}
 if(t>5.5&&t<8.1&&Math.floor((t-5.5)*6)!==Math.floor((before-5.5)*6))tone(88,40,.17,.055*(1-progress(7,8.2)),0,'triangle');
 if(cross(5.52)&&g.sent){
  $('departText').hidden=false;$('departText').textContent=g.lastWords;tone(490,790,.18,.033)
 }
 const fade=Math.max(1-progress(0,.34),progress(8.03,8.65));
 if(fade>0){ctx.fillStyle='rgba(4,16,27,'+fade+')';ctx.fillRect(0,0,W,H)}
}
function trail(p,t,loop=true){
 let lengths=p.slice(1).map((a,i)=>dist(p[i],a)),sum=lengths.reduce((a,b)=>a+b,0),d=loop?t%sum:t;
 for(let i=0;i<lengths.length;i++){if(d<=lengths[i]){let a=p[i],b=p[i+1];return {x:a.x+(b.x-a.x)*d/lengths[i],y:a.y+(b.y-a.y)*d/lengths[i],flip:b.x<a.x}}d-=lengths[i]}return p[p.length-1]
}
const traffic=[
 ['auto',35,270,47,[[20,733],[195,735],[358,744],[446,743],[535,719],[564,668],[628,644],[678,669],[710,723],[807,739],[970,721],[1093,704],[1248,690]]],
 ['scooter',49,600,37,[[1214,943],[1105,1041],[970,1110],[781,1078],[650,1094],[530,1094],[450,1066],[380,979],[300,938],[224,917],[140,909],[100,860],[80,745]]],
 ['aunty',13,65,38,[[135,909],[271,917],[367,971],[411,1004],[458,1068],[537,1092],[721,1095],[774,1073],[741,867],[704,809],[649,778],[560,760],[530,719],[355,749],[188,737],[86,729],[98,856],[135,909]]],
 ['uncle',15,55,38,[[1176,701],[898,735],[712,719],[759,635],[810,538],[883,351],[1044,331],[1164,307],[1044,331],[883,351],[810,538],[759,635],[712,719],[898,735],[1176,701]]],
 ['scooter',47,130,35,[[610,644],[476,622],[410,573],[416,356],[397,312],[119,287],[37,254]]],
 ['aunty',15,27,34,[[450,607],[578,656],[634,637],[761,611],[634,637],[578,656],[450,607]]],
 ['auto',29,106,49,[[757,1070],[1018,1090],[1158,978],[1210,810],[1175,705]]]
].map(([n,v,off,size,points])=>({n,v,off,size,points:points.map(([x,y])=>({x,y}))}));
function object(n,x,y,h,flip=false){
 ctx.save();ctx.translate(x,y);if(flip)ctx.scale(-1,1);
 ctx.fillStyle='#3d241944';ctx.beginPath();ctx.ellipse(0,0,h*(n==='auto'||n==='scooter'?.42:.18),h*.065,0,0,Math.PI*2);ctx.fill();
 picture(n,-h/2,-h*.941,h,h);ctx.restore()
}
function placeDone(id){const list=goals().filter(x=>x.place===id&&x.id!=='train');return list.length>0&&list.every(x=>x.done)}
function planHere(id){return goals().some(x=>x.place===id&&!x.done&&!x.locked&&x.id!=='train')}
function city(){
 const t=g.life,z=Math.max(W/616,H/505),cw=W/z,ch=H/z,ox=clamp(g.x-cw*.5,0,1254-cw),oy=clamp(g.y-ch*.59,0,1254-ch);
 camera={ox,oy,z};ctx.save();ctx.scale(z,z);ctx.translate(-ox,-oy);
 picture('city',0,0,1254,1254);
 if(!g.ride&&dist(g,stops[g.aim])>56){
 ctx.save();ctx.strokeStyle='#0d6058eb';ctx.lineWidth=4;ctx.setLineDash([1,10]);ctx.lineDashOffset=-t*14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(g.x,g.y);
 g.guide.forEach(p=>ctx.lineTo(p.x,p.y));ctx.stroke();ctx.restore()
 }
 for(const a of traffic){const p=trail(a.points,t*a.v+a.off);object(a.n,p.x,p.y,a.size,p.flip)}
 if(!g.ride)object('auto',767,1061,57,true);
 for(const [sx,sy] of [[375,960],[563,933],[405,970]]){
 for(let i=0;i<3;i++){let f=(t*.52+i/3)%1;ctx.strokeStyle='rgba(255,255,238,'+(1-f)*.85+')';ctx.lineWidth=2+f*3;ctx.beginPath();ctx.moveTo(sx+i*3,sy-40*f);ctx.quadraticCurveTo(sx-5+Math.sin(t*3)*6,sy-40*f-10,sx+4,sy-40*f-17);ctx.stroke()}
 }
 const nearby=near();g.clicks=[];
 for(const p of Object.values(stops)){
 if(p.x<ox-16||p.x>ox+cw+16||p.y<oy-16||p.y>oy+ch+56)continue;
 let hot=g.aim===p.id,close=nearby===p,done=placeDone(p.id),plan=planHere(p.id);
 let y=p.y-(close?88:50)+(hot?2*Math.sin(t*3):0),x=clamp(p.x,ox+61,ox+cw-61);
 y=Math.max(y,oy+43);
 ctx.save();ctx.beginPath();ctx.arc(p.x,p.y,hot?15+2*Math.sin(t*4):plan?12:9,0,Math.PI*2);ctx.fillStyle=hot?'#ffb34480':plan?'#ff8a6a80':'#ffebae8c';ctx.fill();ctx.strokeStyle=hot?'#98411b':'#584531a8';ctx.lineWidth=1.5;ctx.stroke();
 ctx.beginPath();ctx.moveTo(x,y+10);ctx.lineTo(p.x,p.y-8);ctx.strokeStyle='#4d281ba6';ctx.setLineDash([3,3]);ctx.stroke();ctx.restore();
 label(x,y,(done?'✓ ':plan?'★ ':'')+p.name,hot||close,clamp(14/z,9.6,14.5));
 g.clicks.push({x,y,p});
 }
 g.puffs=g.puffs.filter(f=>g.life-f.t<.6);
 for(const f of g.puffs){const a=(g.life-f.t)/.6;ctx.fillStyle='rgba(222,200,160,'+(.42*(1-a)).toFixed(3)+')';ctx.beginPath();ctx.arc(f.x,f.y,2.5+6*a,0,7);ctx.fill()}
 if(g.life<g.boostText){const fs=clamp(13/z,9,14);ctx.font='700 '+fs+'px system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#2a1a0e';ctx.fillStyle='#ffe7a8';ctx.strokeText('Feeling good! Faster for 12s',g.x,g.y-78);ctx.fillText('Feeling good! Faster for 12s',g.x,g.y-78)}
 if(g.ride)object('auto',g.x,g.y,72,g.dir==='left');
 else{const ht=68;ctx.save();ctx.shadowColor='#36201677';ctx.shadowBlur=2;
 sprite(g.x,g.y,ht,g.walk?g.dir:'down',g.walk?Math.floor(g.stride/11)%4:0);ctx.restore()}
 ctx.restore();
 birds(t);
 if(g.clock>L.SUNSET-40){
  const dusk=clamp((g.clock-L.SUNSET+40)/78,0,1),night=clamp((g.clock-L.SUNSET-15)/112,0,1);
  ctx.fillStyle='rgba(220,92,20,'+dusk*.19*(1-night)+')';ctx.fillRect(0,0,W,H);
  if(night){ctx.fillStyle='rgba(19,25,83,'+night*.32+')';ctx.fillRect(0,0,W,H)}
 }
}
function canvasPoint(e,el){
 let r=el.getBoundingClientRect();
 if(matchMedia('(orientation: portrait)').matches)return [(e.clientY-r.top)/r.height,1-(e.clientX-r.left)/r.width];
 return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]
}
canvas.onpointerdown=e=>{
 if(paused||act)return;
 if(mode==='intro'){if(g.intro>4.8)reply();return}
 if(mode!=='city'||g.ride)return;
 const [u,v]=canvasPoint(e,canvas),{ox,oy,z}=camera,p={x:u*W/z+ox,y:v*H/z+oy};
 const hit=g.clicks.find(n=>Math.abs(n.x-p.x)<51&&Math.abs(n.y-p.y)<17)?.p;
 const stop=hit||closest(p,Object.values(stops));
 if(hit||dist(p,stop)<25){if(dist(g,stop)<58)interact(stop);else go(stop.id);return}
 g.path=route(g,p)
};
const journal=$('quests'),app=$('app');
function logDay(){
 if(!g)return;
 journal.innerHTML='<div class="plan">'+goals().map(x=>'<button class="quest '+(x.done?'done':x.locked?'locked':g.aim===x.place?'current':'')+'" data-go="'+x.place+'"><i>'+icon(x.done?'check':x.locked?'lock':x.id==='gift'?'gift':x.id==='train'?'train':'secret')+'</i><span><b>'+x.title+'</b><small>'+esc(x.detail)+'</small></span></button>').join('')+'</div>';
 if(g.tab==='notes')notebook();
 renderCards();
 const seen=g.run.clues.filter(c=>c.visible).length;
 $('seen').innerHTML=icon('eye')+'<span>Ma can see <b>'+seen+'</b> clue'+(seen===1?'':'s')+'</span>';
}
function updateHud(){
 const r=g.run,low=g.battery<15,clock=fmt(g.clock),power=Math.ceil(g.battery)+'%',w=Math.floor(r.worry);
 $('clock').textContent=clock;$('wallet').textContent='₹'+g.cash;$('battery').textContent=power;
 $('power').classList.toggle('low',low);$('miniTime').textContent=clock;$('miniPower').textContent=g.life<g.silentUntil?'Silent':power;
 $('worryNum').textContent=w+'%'+(r.hits?' · 1 strike':'');$('meter').firstElementChild.style.width=w+'%';
 $('shade').style.opacity=clamp((w-20)/82,0,.89);
 const face=$('mface'),moods={calm:'calm',worried:'worried',suspicious:'worried',angry:'angry',relieved:'relieved'};if(face)face.style.backgroundImage=bg(g.moodUntil>g.life?moods[g.mood]:w>=78?'angry':w>=37?'worried':g.goodUntil>g.life?'relieved':'calm');
 const st=$('mstatus');if(st)st.textContent=g.thinking?'typing…':g.life<g.papaUntil?'With Papa at the temple':'At home';
 const dot=$('dot');if(dot){dot.style.left=g.x/12.54+'%';dot.style.top=g.y/12.54+'%';const pin=$('goal');pin.style.left=stops[g.aim].x/12.54+'%';pin.style.top=stops[g.aim].y/12.54+'%'}
 const p=near();
 $('placeText').textContent=mode==='intro'?'Jaipur Junction':g.ride?'In the auto':p?.name||(g.y>810?'Station Road':g.x<452?'Old City':g.y<355?'Lake Road':'Pink City');
 let hint='',active=false;
 if(mode==='intro'){
 if(g.intro<4.82)hint='Jaipur Junction · Platform 1';
 else if(!g.reached){hint='<kbd>Space</kbd> Reply to Mum';active=true}
 else hint='Leaving the station…'
 }else if(mode==='city'&&!act){
 if(g.ride)hint='In the auto';
 else if(L.canBoard(g.run)&&p?.id!=='station'&&!g.path.length&&g.aim==='station'){hint=icon('train')+' Walk to Jaipur Junction';active=true}
 else if(p){hint='<kbd>E</kbd> '+p.name+(planHere(p.id)?' · plan here':'');active=true}
 else hint=icon('pin')+stops[g.aim].name+' · '+Math.ceil(dist(g,stops[g.aim])*.6)+' m'
 }
 if(g.hint!==hint){$('hint').innerHTML=hint;g.hint=hint;$('hint').className=!hint?'empty':active?'active':''}
}
// Fixed lines Ma may need more than once get their own variants before the shared pool.
const VARY={'You cut my call? Okay. Okay.':['Cut my call again? Fine.','Again you cut my call. I am noting it.'],
 'Weak network? Since when does Jaipur have weak network? Hmm.':['Weak network again? Hmm.','Again the network? Very convenient.'],
 '(Call, 0:25) Accha, okay. I heard you. Now I can make dinner.':['(Call, 0:20) Okay, I heard you. Go, but text me.','(Call, 0:30) Good. Your voice is enough. Text me later.'],
 '(Call, 0:42) Theek hai. I just needed to hear your voice. Go, but text me.':['(Call, 0:35) Theek hai, beta. Text me in between.','(Call, 0:40) Okay. I feel better now. Go.'],
 'I told you already, beta! Think a little.':['I already told you, beta.','Think a little, beta. I told you.']};
function person(text,me=false,photo=null){
 if(!me&&mode!=='ending'){const t=unrepeat(text,null,VARY[text]||[]);if(!t)return;text=t}
 g.messages.push({id:'m'+(g.messages.length+1),text,me,photo,time:fmt(g.clock),clock:g.clock,at:g.life,doing:me||mode==='ending'?'':doingNow()});
 if(!me){if(!g.unread)g.since=g.life;g.unread++;buzz()}
 if(g.tab==='chat')thread();dock();
}
function thread(){
 const th=$('thread');if(!th)return;
 th.innerHTML='<span class="daytag">Today</span>'+g.messages.map(m=>'<div class="bubble '+(m.me?'me':'')+'">'+(m.photo?'<img src="'+m.photo+'" alt="Photo sent to Mum">':'')+esc(m.text)+'<time>'+m.time+(m.me?' ✓✓':'')+'</time></div>').join('')+(g.thinking?'<div class="bubble typing">Ma is typing<i>.</i><i>.</i><i>.</i></div>':'');
 th.scrollTop=th.scrollHeight;
 $('quick').textContent=quickText();
 $('instruction').textContent=mode==='intro'&&!g.reached?'Press Space to send':g.life<g.silentUntil?'Phone silenced':g.unread?'Space · Quick reply':'';
}
function quickText(){
 if(!g.reached)return 'Reached, Ma! I’m safe.';
 if(g.ride)return 'In the auto. I checked the plate.';
 if(L.canBoard(g.run))return 'Heading to the station now, Ma.';
 if(g.ate&&!g.saidAte)return 'I ate, Ma. Kachori!';
 if(near())return 'At '+near().name+', Ma. All good.';
 return 'All good, Ma. Just exploring.';
}
function dock(){
 all('[data-tab]').forEach(btn=>{
 btn.classList.toggle('selected',btn.dataset.tab===g.tab);
 btn.classList.toggle('unread',btn.dataset.tab==='chat'&&g.unread>0||btn.dataset.tab==='notes'&&g.nbNew&&g.tab!=='notes');
 btn.classList.toggle('saving',btn.dataset.tab==='save'&&g.saver)
 })
}
function openTab(name){
 if(paused||!['city','intro'].includes(mode))return;
 if(mode==='intro'&&name!=='chat'){toast('Wait for Mum’s message first.');return}
 if(!g.battery&&name!=='map'){flat();return}
 g.tab=name;dock();
 if(name==='chat'){
 app.innerHTML='<div class="contact"><span id="mface" class="avatar"></span><div><h3>Mum</h3><small id="mstatus">At home</small></div></div><div id="thread" class="thread" aria-live="polite"></div><div class="reply"><div id="instruction" class="prompt"></div><button id="quick"></button><form id="compose"><input id="draft" aria-label="Type a message to Mum" placeholder="Message Mum…" maxlength="120" autocomplete="off"><button aria-label="Send message">'+icon('send')+'</button></form></div>';
 $('draft').value=g.draft||'';$('draft').oninput=e=>g.draft=e.target.value;
 $('compose').onsubmit=e=>{e.preventDefault();reply()};$('quick').onclick=()=>reply(quickText());thread()
 }else if(name==='notes'){
 app.innerHTML='<div class="contact">'+icon('book')+'<div><h3>Ma\'s notebook</h3><small>3 locked boxes on one plan and it is busted</small></div></div><div class="phonePanel notebook" id="notebook"></div>';notebook()
 }else if(name==='map'){
 app.innerHTML='<div class="contact">'+icon('map')+'<h3>Jaipur</h3></div><div class="phonePanel"><div id="miniMap"><img src="'+asset('city')+'" alt="Jaipur map"><i id="dot"></i><i id="goal"></i></div><p>Blue is you. Tap a stop to walk there.</p>'+Object.keys(stops).map(k=>'<button class="choice" data-go="'+k+'"><b>'+(placeDone(k)?'✓':planHere(k)?'★':'›')+'</b>'+stops[k].name+'</button>').join('')+'</div>';
 $('miniMap').onclick=e=>{const [x,y]=canvasPoint(e,$('miniMap'));go(closest({x:x*1254,y:y*1254},Object.values(stops)).id)}
 }else if(name==='camera'){
 app.innerHTML='<div class="contact">'+icon('camera')+'<h3>Camera</h3></div><div class="phonePanel" id="photoBody"><div id="finder"></div><button class="wide" data-action="snap">Take a photo here · 3%</button><p>Ma loves photos. She also reads every corner of them. Crop before you send.</p>'+gems.map(k=>'<button class="choice" data-go="'+k+'">'+stops[k].name+'<b>›</b></button>').join('')+'</div>';updateFinder(true)
 }else{
 app.innerHTML='<div class="contact">'+icon('leaf')+'<h3>Battery</h3></div><div class="phonePanel"><h3>'+Math.ceil(g.battery)+'% left</h3><p>Battery saver halves background drain. Messages and photos still use power.</p><button class="wide" id="saver">'+(g.saver?'Turn saver off':'Turn saver on')+'</button><button class="wide" data-go="charge">Find a charger</button></div>';
 $('saver').onclick=()=>{g.saver=!g.saver;openTab('save');tone(435,655,.2)}
 }
 updateHud();
}
// Ma's notebook: 9 boxes, each unknown, suspected or locked, and every guess names the clue behind it.
// What Ma figured out, in plain words: what you said or did, what she thought, and whether she was right.
function plainClue(c){return c.source==='UPI alert'&&/^Paid /.test(c.text)?'You p'+c.text.slice(1):c.source==='Mutual friend\u2019s story'||c.source==="Mutual friend's story"?'A friend\u2019s story said '+c.text:c.text}
function idea(key,v){
 const [s,k]=key.split('.'),w=L.label(v),lc=w[0].toLowerCase()+w.slice(1);
 if(k==='who')return 'you met '+w;
 if(k==='where')return s==='meet'?'you met your friend at '+w:s==='golgappa'?'you had golgappas at '+w:'you watched the sunset at '+w;
 return s==='meet'?'you and your friend would '+lc:s==='golgappa'?'you had '+lc:'you would '+lc
}
function figured(max=4){
 const r=g.run,clue=id=>r.clues.find(c=>c.id===id),out=[],seen=new Set();
 for(const e of r.log.slice().reverse()){
  if(!e.clueId||!['locked','wrong','suspected'].includes(e.result))continue;
  const id=e.key+'>'+e.value;if(seen.has(id)||(e.result==='suspected'&&seen.has(e.key)))continue;seen.add(id);seen.add(e.key);
  const c=clue(e.clueId);if(!c)continue;
  const right=r.truth[e.key.split('.')[0]][e.key.split('.')[1]]===e.value,ok=e.result==='locked'||e.result==='suspected'&&right;
  const same=out.find(o=>o.clue===c.id&&o.kind===e.result&&o.ok===ok);
  if(same){same.ideas.push(idea(e.key,e.value));continue}
  out.push({clue:c.id,kind:e.result,ideas:[idea(e.key,e.value)],at:c.at,rank:e.result==='locked'?0:e.result==='wrong'?2:3,ok})
 }
 for(const o of out){const th=o.ideas.join(', and that ');o.text=plainClue(clue(o.clue))+' '+(o.kind==='locked'?'She knew '+th+'.':o.kind==='wrong'?'She thought '+th+'. She was wrong.':'She began to wonder if '+th+'.')}
 const said=new Set();
 for(const x of r.contradictions||[]){
  const m=x.ids.find(i=>i[0]==='m'),c=clue(x.ids.find(i=>i[0]==='c')),msg=g.messages.find(y=>y.id===m);
  if(!c||!msg||said.has(m))continue;
  // Clues are always true, so a clash with a recent clue is a lie unless the words she used were read and found true.
  const when=msg.clock??toMin(msg.time),claims=r.claims.filter(k=>k.msg===m),denies=L.extractClaims(msg.text).some(k=>k.denies);
  if(when-c.at>30&&!denies)continue;said.add(m);
  const lie=claims.length?claims.some(k=>k.lie):true;
  const q=msg.text.length>70?msg.text.slice(0,70)+'\u2026':msg.text;
  out.push({at:when,rank:1,ok:lie,text:'You said \u201c'+q+'\u201d'+(/[.!?\u2026]$/.test(q)?'':'.')+' But '+plainClue(c).replace(/^(You|Your|A|An|On|Background)\b/,a=>a.toLowerCase())+' '+(lie?'She knew you were lying.':'She thought you were lying, but you were not.')})
 }
 return out.filter((e,i)=>out.findIndex(x=>x.text===e.text)===i).sort((a,b)=>a.rank-b.rank).slice(0,max).sort((a,b)=>a.at-b.at)
}
function toMin(t){const m=/(\d+):(\d+)\s*(AM|PM)/.exec(t||'');return m?(+m[1]%12+(m[3]==='PM'?12:0))*60+ +m[2]:0}
function workedOut(){const r=g.run;return Object.keys(L.SECRETS).filter(s=>L.SLOTS.some(k=>r.boxes[s+'.'+k].state==='locked')).length}
function notebook(){
 const el=$('notebook');if(!el)return;
 g.nbNew=false;dock();
 const list=figured(8),n=workedOut();
 el.innerHTML='<div class="figured small"><h4>What Ma figured out</h4>'+(list.length?'<ol>'+list.map(e=>'<li><span>'+esc(e.text)+'</span> <b class="'+(e.ok?'tick':'cross')+'">'+(e.ok?'\u2713':'\u2717')+'</b></li>').join('')+'</ol>':'<p class="none">Nothing yet. Keep it that way.</p>')+'<p class="sum">So far she has worked out '+n+' of your 3 secrets.</p></div>'
}
// One short card so a first-time player knows the goal before the clock starts.
function mission(){
 const t=g.run.truth,f=L.FRIENDS[t.meet.who];
 paused=true;held.clear();$('paused').hidden=false;
 $('paused').innerHTML='<div class="card mission"><small>'+(g.run.mode==='daily'?'Daily Case · '+g.run.seed:'Free Play')+'</small><h2>Your secret day</h2><ol><li>'+icon('secret')+'<span><b>Do 3 secret plans</b> on the left: meet '+f+', golgappas with a cold, and the sunset.</span></li><li>'+icon('gift')+'<span><b>Buy Ma a gift.</b> She drops hints about what she wants.</span></li><li>'+icon('train')+'<span><b>Catch the 7:40 PM train.</b></span></li><li>'+icon('eye')+'<span><b>Ma is watching.</b> Payments, photos and calls leave clues. 3 locked boxes in her notebook bust a plan. 2 busts, or worry at 100 twice, and you are grounded.</span></li></ol><button class="wide" data-action="resume">Let\'s go</button></div>'
}
function flat(){moment('dead');g.tab='off';dock();app.innerHTML='<div class="phonePanel"><h3>Phone flat</h3><p>Mum can’t reach you, and every silent minute counts. Follow the road to the charging point.</p><button class="wide" data-go="charge">Walk to the charger</button></div>';if(mode==='city')aim('charge')}
function usePower(n){const was=g.battery;g.battery=Math.max(0,g.battery-n);if(was>15&&g.battery<=15)moment('battery');if(!g.battery&&g.tab!=='off')flat()}
// Every photo shows where it was taken: the place's own picture, or a crop of the city map at that very spot.
function mapShot(x,y){try{const c=document.createElement('canvas');c.width=360;c.height=240;c.getContext('2d').drawImage(art.city,clamp(x-180,0,1254-360),clamp(y-120,0,1254-240),360,240,0,0,360,240);return c.toDataURL('image/jpeg',.82)}catch{return asset('city')}}
function shotOf(pid){return pid&&sceneArt[pid]?asset(sceneArt[pid]):pid?mapShot(stops[pid].x,stops[pid].y):mapShot(g.x,g.y)}
function updateFinder(force=false){
 if(!$('finder'))return;const p=closest(g,Object.values(stops)),id=dist(g,p)<75?p.id:'';
 if(!force&&g.finder===id)return;g.finder=id;
 $('finder').innerHTML='<img alt="Viewfinder" src="'+shotOf(id)+'"><p>'+(id?p.name:'A Jaipur street')+'</p>';
}
// Worry goes through the referee so the urgent call and the double strike are handled in one place.
function bump(d){
 if(!g||mode==='ending'||mode==='home')return;
 const r=L.setWorry(g.run,g.run.worry+d);
 if(r==='call')urgentCall();
 if(g.run.over)finish(g.run.over)
}
function silence(){g.silentUntil=g.life+20;bump(15);toast('Short circuit. Your phone went silent for 20 seconds.')}
function reply(text){
 if(paused||!g||!['intro','city'].includes(mode))return;
 if(mode==='intro'&&(g.intro<4.82||g.reached))return;
 if(g.battery<=0){flat();return}
 if(g.life<g.silentUntil){toast('Your phone is silent for a few more seconds.');return}
 if(g.tab!=='chat')openTab('chat');
 const typed=!text&&g.draft.trim(),content=text||typed||quickText();
 if(g.life-g.lastReply<1.2)return;
 if(!g.unread&&g.messages.at(-1)?.text===content){toast('You just sent that. Give Ma a moment.');return}
 const wait=g.unread?g.life-g.since:0;
 g.silence=Math.max(wait,g.silence);g.lastReply=g.life;g.draft='';$('draft').value='';$('draft').blur();
 // Quick replies help less each time. Typed replies get judged by Mum herself.
 const quick=!typed,relief=quick?Math.round(20*Math.pow(.65,g.run.quick)):6;if(quick)g.run.quick++;
 if(content.startsWith('I ate'))g.saidAte=true;
 bump(-(g.unread?relief:relief/3));
 g.unread=0;g.goodUntil=g.life+6;g.reached=true;person(content,true);tone(510,820,.16);usePower(1);
 if(mode==='intro'){g.exitTime=g.intro+.35;logDay();g.firstReply=content}
 else{const p=closest(g,Object.values(stops));g.replyAt={spot:dist(g,p)<75?p.id:null,friend:!!(g.friend&&g.life<g.friend.until)};g.replyDoing=doingNow();g.pendingReply=true;think('reply')}
}
// Ma's unsent drafts. Each real moment of the day leaves one; the live AI's draft field words it when it can.
const DRAFT_LINES={
 arrival:['I shouted this morning. I wanted to say be careful.','Your tiffin is still on the counter. I packed it anyway.'],
 silence:['I called the station enquiry. I told them I was asking for a neighbour.','Two ticks. Still not blue. Two ticks.','Just send a dot, beta. One dot is enough.','Papa says leave her alone. I am leaving you alone. See?','I am not counting the minutes. Fourteen.'],
 battery:['Did you take the charger I kept in the side pocket?','Keep some battery for the road home. Please.'],
 dead:['Phone is off. It is only the battery. It is only the battery.','If something happens, who will they call? Is my number written anywhere?'],
 lie:['You said you ate. You always say you ate.','Am I so strict that you had to lie to me?','I could tell from the way you typed. It is okay. It is not okay.'],
 contradiction:['Am I so strict that you had to lie to me?','I am not angry. I only want to be someone you can tell things to.','My phone told me where you were before you did.'],
 missed:['It rang till the end. Maybe the bazaar is too loud. Maybe.','Pick up once. I will not even talk. I will just listen.'],
 location:['I opened the map only to see your little blue dot.','You are somewhere I have never been. I read every street name.'],
 photo:['I zoomed in on your photo, hoping to see your face in a reflection.','You look thinner. Or it is the camera. Eat something, beta.'],
 sunset:['It is getting dark there. Please be near people.','The sky went orange here also. I wondered if you were looking at it.'],
 home:['When you were small you told me everything.','Your room is clean. I cleaned it twice today.'],
 ate:['You said you ate. You always say you ate.','Is your throat okay? Cold things will make it worse, na.'],
 friend:['Who is near you? Just tell me one name.','Are you with someone? I only want to know you are not alone.'],
 ride:['Did you check the auto number? I always check. You know that.'],
 gift:['Do not spend money on me. Keep it for the auto home.'],
 reply:['I made two cups of chai again. Yours has gone cold.','Papa asked if you called. I said yes. I lied also.','I wanted to ask about your day properly. Not like an exam.','You did not need me today. I am happy. I am also something else.','I keep your old school bag in the cupboard still.']
};
const DRAFT_SENT={arrival:'Reached?',silence:'Beta?',battery:'Charge your phone.',dead:'Call when you can.',lie:'Ok beta.',contradiction:'Hmm. Ok.',missed:'Call me when free.',location:'Ok.',photo:'Nice. Eat something.',sunset:'Leave on time, beta.',home:'Accha. Come safely.',ate:'Eat properly.',friend:'Ok. Be careful.',ride:'Sit properly in the auto.',gift:'Accha.',reply:'Ok beta.'},SENT_SPARE=['Ok beta.','Hmm.','Accha.','Theek hai.','Ok.','Drink water.','Hmm. Ok.'];
// What Ma herself can see at that moment. The AI gets only this, never the truth.
const DRAFT_FELT={arrival:'she has just reached Jaipur',silence:'she has not replied for a while',dead:'her phone has switched off',lie:'her last message did not sound true',contradiction:'her story does not match what Ma saw',missed:'she did not pick up Ma\'s call',location:'Ma asked for her live location',photo:'she just sent Ma a photo',sunset:'it is getting dark in Jaipur',home:'her train home is soon'};
const DRAFT_WEIGHT={dead:6,missed:6,contradiction:5,lie:5,sunset:4,location:4,silence:3,battery:3,photo:3,home:2,arrival:2};
const DRAFT_DREAM={dead:'maze',missed:'wrongtrain',silence:'maze',contradiction:'pigeon',lie:'pigeon',sunset:'autos',location:'maze',battery:'maze',photo:'pigeon',home:'wrongtrain'};
const DRAFT_CAP={silence:4,lie:2,contradiction:2,reply:3},FILL=['ate','friend','ride','gift','reply'];
const PLACE_AT={station:'at Jaipur Junction',chai:'at the chai stall',breakfast:'at the kachori stall',auto:'at the auto stand',market:'in Johari Bazaar',charge:'at the charging point',palace:'near Hawa Mahal',mural:'in Peacock lane',books:'at the bookshop',stepwell:'at the stepwell',roof:'on the rooftop',lake:'at the lakeside ghat'};
const DOING={meet:{lassi:'sharing a lassi with',selfie:'taking selfies with',pillion:'riding pillion behind'},
 golgappa:{spicy:'laughing over extra spicy golgappas with',icy:'eating ice-cold golgappas with',twelve:'counting golgappas up to twelve with'},
 sunset:{ledge:'sitting on a ledge with',kite:'flying a kite with',lamps:'waiting for the lamps to come on with'}};
const giftName=k=>(['dupatta','mug','ghewar'].includes(k)?'a ':'')+L.GIFTS[k].toLowerCase();
function planDoing(s){const t=g.run.truth[s];return 'You were '+DOING[s][t.what]+' '+L.FRIENDS[t.who]+' '+PLACE_AT[t.where]+'.'}
// What she was really doing at this minute, from the game state, for the ending.
function doingNow(){
 if(mode==='intro')return 'You were stepping off the train at Jaipur Junction.';
 const a=act?.id,p=near(),at=p?' '+PLACE_AT[p.id]:'',T=g.run.truth;
 if(a==='meet')return planDoing('meet');
 if(a==='sunset'||g.waiting)return 'You were waiting for the sunset with '+L.FRIENDS[T.sunset.who]+' '+PLACE_AT[T.sunset.where]+'.';
 if(g.recent&&g.life<g.recent.until)return g.recent.text;
 if(g.homeward&&!act&&!g.ride)return 'You were on your way back to Jaipur Junction.';
 if(g.battery<=0)return 'Your phone was dead in your pocket'+at+'.';
 if(g.ride)return 'You were in an auto, the wind in your hair.';
 if(a==='chai')return 'You were pouring a cutting chai at the stall.';
 if(a==='gift')return 'You were choosing a gift for her in Johari Bazaar.';
 if(a==='photo')return 'You were framing a photo for her'+at+'.';
 if(a==='scooter')return 'You were dodging scooters in the old city.';
 if(a==='charge')return 'You were fixing your charger wire'+at+'.';
 if(a==='surprise'&&act.kind){const s={aunty:'You were trying not to be seen by Sharma Aunty',cow:'You were pulling your bag back from a cow',tagged:'You were staring at a story you were tagged in'}[act.kind];if(s)return s+at+'.'}
 if(g.friend&&g.life<g.friend.until)return 'You were walking with '+L.FRIENDS[g.friend.who]+at+'.';
 if(p)return 'You were '+PLACE_AT[p.id]+'.';
 return 'You were walking through the Pink City.'
}
function moment(trigger,doing){
 if(!g?.drafts||mode==='home')return null;
 if(g.drafts.filter(d=>d.trigger===trigger).length>=(DRAFT_CAP[trigger]||1))return null;
 const d={trigger,at:g.life,clock:g.clock,time:fmt(Math.min(g.clock,L.TRAIN)),doing:doing||doingNow(),text:'',ai:false};
 g.drafts.push(d);return d
}
const plain=s=>String(s).toLowerCase().replace(/[^a-z ]/g,'').replace(/\s+/g,' ').trim();
// Two drafts are the same if they share any run of four words.
const grams=t=>{const w=plain(t).split(' ');return new Set(w.slice(0,-3).map((x,i)=>w.slice(i,i+4).join(' ')))};
const sameDraft=(a,b)=>{if(plain(a)===plain(b))return true;const B=grams(b);return [...grams(a)].some(x=>B.has(x))};
// Game words, or talking about her instead of to her, and the written line is used instead.
const DRAFT_BAN=/notebook|clue|worry|score|secret|game|level|\bbox|\bpoints?\b|\bshe\b|\bher\b|\bherself\b|payment|upi|notification|proof|evidence|caught|suspect|museum|hotel|machine/i;
// The AI's draft words the moment Ma was asked about, else one its own answer made, else it stands as a quiet moment of its own.
function takeDraft(text,dream,asked,fresh){
 text=String(text||'').trim();
 if(!text||text.length>140||DRAFT_BAN.test(text)||g.drafts.some(d=>d.text&&sameDraft(d.text,text)))return;
 const open=[asked,...fresh].find(d=>d&&!d.text&&g.drafts.includes(d))||moment('reply');
 if(open){open.text=text;open.ai=true;if(L.DREAMS.includes(dream))open.dream=dream}
}
// The drafts the ending plays: 7 to 10, in time order, never the same words twice.
function draftList(){
 const used=[],fresh=t=>t&&!used.some(u=>sameDraft(u,t)),line=k=>(DRAFT_LINES[k]||[]).find(fresh)||DRAFT_LINES.reply.find(fresh);
 const word=d=>{const w=d.ai&&fresh(d.text)&&!DRAFT_BAN.test(d.text)?d.text:line(d.trigger);if(w)used.push(w);return w};
 let out=g.drafts.slice().sort((a,b)=>a.at-b.at).map(d=>({...d,words:word(d)})).filter(d=>d.words);
 const weight=d=>FILL.includes(d.trigger)&&!d.ai?0:d.ai?(DRAFT_WEIGHT[d.trigger]||1)+.5:DRAFT_WEIGHT[d.trigger]||1;
 while(out.length>10){
  const pool=out.filter(d=>!['arrival','home'].includes(d.trigger)),low=pool.reduce((m,d)=>weight(d)<weight(m)||(weight(d)===weight(m)&&d.trigger==='silence')?d:m,pool[0]);
  out.splice(out.indexOf(low),1)
 }
 // Too few: Ma also typed something before her real texts. Use those minutes.
 const mums=g.messages.filter(m=>!m.me&&m.at!==undefined&&!out.some(d=>Math.abs(d.at-m.at)<8));
 for(let i=0;out.length<7&&i<mums.length;i++){
  const m=mums[Math.floor(i*mums.length/Math.max(1,7-out.length+i))]||mums[i];if(out.some(d=>d.at===m.at))continue;
  const w=line('reply');if(!w)break;used.push(w);out.push({trigger:'reply',at:m.at,time:m.time,doing:m.doing||'You were walking through the Pink City.',words:w,sent:m.text.length<=34?m.text:''})
 }
 out.sort((a,b)=>a.at-b.at);
 const sentUsed=new Set();
 for(const d of out){
  if(!d.sent){const m=g.messages.find(m=>!m.me&&m.at>=d.at-.5&&m.at<=d.at+20&&m.text.length<=34&&!sentUsed.has(m.text));if(m)d.sent=m.text}
  if(!d.sent||sentUsed.has(d.sent))d.sent=[DRAFT_SENT[d.trigger],...SENT_SPARE].find(t=>t&&!sentUsed.has(t))||'Ok beta.';
  sentUsed.add(d.sent)
 }
 // The same place twice in a row reads as still being there.
 out.forEach((d,i)=>{if(i&&d.doing===out[i-1].doing.replace('You were still ','You were '))d.doing=d.doing.replace(/^You were /,'You were still ')});
 // Her imagined pictures sit behind the three strongest.
 const pics=new Set();
 out.slice().sort((a,b)=>weight(b)-weight(a)||b.at-a.at).slice(0,3).forEach(d=>{let p=d.dream||DRAFT_DREAM[d.trigger]||'maze';if(pics.has(p))p=L.DREAMS.find(x=>!pics.has(x))||p;pics.add(p);d.pic=p});
 return out
}
// The last draft uses one true thing from this run.
function lastDraft(){
 const r=g.run,T=r.truth,F=s=>L.FRIENDS[T[s].who],locked=s=>L.SLOTS.filter(k=>r.boxes[s+'.'+k].state==='locked').length;
 if(g.result==='won'){
  const s=Object.keys(L.SECRETS).filter(locked).sort((a,b)=>locked(b)-locked(a))[0];
  if(!s)return 'I don\'t know what you did today. I hope it was wonderful.';
  const where=r.boxes[s+'.where'].state==='locked'?' '+PLACE_AT[T[s].where]:'';
  return (s==='golgappa'?'I knew about the golgappas'+where:s==='meet'?'I knew you were with '+F('meet')+where:'I knew you stayed for the sunset'+where)+'. You sounded so happy. I let you have your day.'
 }
 if(g.result==='busted'){const s=r.busted[0];return (s==='meet'?'I know you were with '+F('meet'):s==='golgappa'?'I know about the golgappas':'I know you stayed for the sunset')+'. It does not matter now. Just reach home safe.'}
 if(g.result==='train')return 'The 7:40 has gone without you. Stay near the ticket counter. I only want you home safe.';
 return 'I could not reach you, so I called Papa. I was scared, not angry. Just reach home safe.'
}
// Where she really was when the day ended.
function finalDoing(){
 if(g.result==='won')return 'You were on the 7:40, finding your seat.';
 const d=(g.endDoing||'You were in the Pink City.').replace(/\.$/,'');
 return d+({train:', and the 7:40 left without you.',busted:', when she put it all together.',worry:', when she called Papa.'}[g.result]||'.')
}
// A clue Mum can now see. The notebook and her brain pick it up from here.
function seen(c){
 toast('👁 Ma can see this now: '+c.source);g.nbNew=true;logDay();dock();
 tone(260,190,.25,.04,0,'triangle');
 if(g.life-g.lastThink>5)think('clue');else g.again='clue'
}
function leave(spec){const c=L.addClue(g.run,{...spec,at:g.clock});seen(c);return c}
// Runs fn after ms of real time, waiting out any pause, and only if the same run is still going.
function later(fn,ms){const owner=g;setTimeout(function tick(){if(g!==owner||mode!=='city')return;if(paused)return setTimeout(tick,400);fn()},ms)}
// Mum's brain. The AI sees only Mum's view; the local rules take over when it is slow, offline or out of calls.
const AI_LIMIT=30;
async function think(event){
 if(!g||mode!=='city'||act?.id==='train')return;
 // She typed while Ma was still working on a background message: that one is out of date, so drop it.
 if(g.thinking&&g.pendingReply&&g.asking&&g.asking.event!=='reply'){g.asking.ctrl.abort();g.asking=null;g.thinking=false}
 if(g.thinking||g.life<g.papaUntil){if(g.life>=g.papaUntil)g.again=g.again||event;return}
 // An unanswered message from her always makes this a reply, so its claims are read.
 event=g.pendingReply?'reply':event==='reply'?'idle':event;
 if(event==='reply')g.pendingReply=false;
 const owner=g;g.thinking=true;g.lastThink=g.life;g.nextThink=g.life+24+Math.random()*6;thread();
 g.askSpot=near()?.id||null;
 const asked=g.drafts.findLast(d=>!d.text&&DRAFT_FELT[d.trigger]&&g.life-d.at<30)||null;
 const view=L.mumView(g.run,{event,clock:g.clock,chat:g.messages,moment:asked?DRAFT_FELT[asked.trigger]:''}),started=performance.now();
 let out=null,source='local';
 // Every typed reply goes to the AI. Background messages wait 20 s between calls and leave room for replies.
 const gap=g.life-g.lastAI,me={event,ctrl:new AbortController()};
 if(location.protocol!=='file:'&&g.online&&g.calls<AI_LIMIT&&(event==='reply'||(gap>=20&&g.calls<AI_LIMIT-10))){
  g.calls++;g.lastAI=g.life;g.asking=me;
  try{
   const r=await fetch('./api/mum',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({view}),signal:AbortSignal.any?AbortSignal.any([me.ctrl.signal,AbortSignal.timeout(16000)]):me.ctrl.signal});
   if(r.ok){const data=await r.json(),v=L.validateMum(view,data);if(v.ok){out=v.out;source=data.provider||'ai';g.ai=true;g.provider=source;g.fails=0}}
   else if([404,503].includes(r.status))g.online=false;
  }catch{}
  if(me.ctrl.signal.aborted)return;
  if(g.asking===me)g.asking=null;
  if(!out&&++g.fails>=2)g.online=false;
 }
 if(g!==owner)return;
 if(!out)out=L.localMum(view);
 const pause=Math.max(0,(source==='local'?900+Math.random()*900:250)-(performance.now()-started));
 later(()=>{
  g.thinking=false;applyMum(out,view,{source,asked});thread();
  if(g.again){const e=g.again;g.again=null;later(()=>think(e),2500)}
 },pause);
 setTimeout(()=>{if(g===owner&&mode!=='city')g.thinking=false},pause+50)
}
function isLie(c){
 const at=g.replyAt||{};
 if(c.slot==='where'&&c.value)return at.spot!==c.value;
 if(c.denies&&c.secret==='meet')return !!at.friend;
 if(c.denies&&c.secret)return c.secret==='sunset'||g.run.done.includes(c.secret);
 return false
}
const boxName=key=>{const [s,k]=key.split('.');return L.SECRETS[s].short+' · '+k};
// Ma never sends the same line twice: a repeat becomes her local answer, or a plain question she has not asked yet.
const SPARE_ASK=['Where are you now?','Have you eaten?','Who is with you?','Is your phone charged?','When are you leaving for the station?','Are you near people?'];
function unrepeat(text,view,alts=[]){
 const said=new Set(g.messages.filter(m=>!m.me).map(m=>plain(m.text)));
 if(!said.has(plain(text)))return text;
 const pool=[view?L.localMum(view).message:'',...alts,...SPARE_ASK,...['warm','cold','low','mid','high'].flatMap(k=>L.LINES?.[k]||[])];
 return pool.find(t=>t&&!said.has(plain(t)))||''
}
function applyMum(out,view,meta={}){
 const r=g.run,mine=g.messages.filter(m=>m.me).at(-1),fresh=[],then=view.event==='reply'&&g.replyDoing||undefined;
 if(view.event==='reply'&&mine){
  // Typed lies become claims in her notebook. Specific, safe truths calm her most.
  for(const c of out.claims){
   const k={id:'k'+(++r.n.k),msg:mine.id,...c,at:g.clock,time:fmt(g.clock)};k.lie=isLie(k);r.claims.push(k);if(k.lie)fresh.push(moment('lie',then));
  }
  const truth=out.claims.some(c=>c.value||c.denies)&&out.claims.every(c=>!isLie(c));
  bump(5-out.comfort*.22-(truth?8:0));
  if(out.claims.length)g.nbNew=true
 }
 const wrongs=[];
 for(const t of out.theories){
  const res=L.judge(r,t);if(res.result==='rejected')continue;g.nbNew=true;
  if(res.result==='locked'){toast('🔒 Ma locked a box: '+boxName(res.key));tone(180,90,.5,.06,0,'sawtooth');if(res.busted)later(()=>toast('Busted! Ma has worked out '+L.SECRETS[res.busted].short.toLowerCase()+'.'),1500)}
  if(res.result==='wrong')wrongs.push({...t,card:res.card})
 }
 // An old clue cannot prove where she is now: unless the message denies a secret, a clue
 // from more than 30 minutes before the message does not make it a lie.
 if(out.contradiction){const ids=out.contradiction.ids,m=g.messages.find(x=>x.id===ids.find(i=>i[0]==='m')),c=r.clues.find(x=>x.id===ids.find(i=>i[0]==='c'));
  if(m&&c&&m.clock-c.at>30&&!L.extractClaims(m.text).some(k=>k.denies))out.contradiction=null}
 if(out.contradiction){
  // The same pair never counts twice, and a fresh lie against a clue already used costs less.
  const list=r.contradictions||=[],ids=out.contradiction.ids,key=[...ids].sort().join('+');
  if(!list.some(x=>[...x.ids].sort().join('+')===key)){
   const reused=list.some(x=>x.ids.some(i=>i[0]==='c'&&ids.includes(i)));
   list.push({...out.contradiction,time:fmt(g.clock)});g.nbNew=true;fresh.push(moment('contradiction',then));bump(reused?6:12)
  }
 }
 if(r.over)return finish(r.over);
 let move=out.move;
 if(L.MAJOR.includes(move)&&(g.life-g.lastMajor<20||g.call||act?.rush))move='text';
 if(L.MAJOR.includes(move))g.lastMajor=g.life;
 const line=unrepeat(placeGuard(out.message),view);if(line)person(line);g.mood=out.mood;g.moodUntil=g.life+12;
 if(move==='hint')later(giveHint,1300);
 if(move==='askPhoto'){g.wantPhoto=g.life+30;toast('Ma wants a photo. Send one from the camera.')}
 if(move==='call')later(()=>phoneCall(false),900);
 if(move==='liveLocation')later(askLocation,900);
 wrongs.forEach((w,i)=>later(()=>{person('Okay okay, not '+L.label(w.value)+'. Sorry beta, I panicked.');g.unread=Math.max(0,g.unread-1);dock();toast('Ma guessed wrong! Worry -10. You earned a '+L.CARDS[w.card]+' card.');happy();logDay()},1600+i*1400));
 if(meta.source&&meta.source!=='local')takeDraft(out.draft,out.dream,meta.asked,fresh);
 logDay();dock()
}
// Ma never states a place as fact unless it is her latest real word of where you were and you have not moved since.
// Places you named yourself she may quote back. Anything else is cut, and she asks instead.
const PLACE_WORDS={station:/jaipur junction|\bstation\b/i,chai:/chai stall/i,breakfast:/kachori stall/i,auto:/auto stand/i,market:/johari|bazaar/i,charge:/charging point/i,palace:/hawa mahal/i,mural:/peacock/i,books:/book ?shop|bookstore/i,stepwell:/stepwell|baori|baoli/i,roof:/rooftop|\broof\b/i,lake:/\blake|\bghat\b/i};
function placeGuard(text){
 const known=g.run.clues.filter(c=>c.visible&&c.place).at(-1)?.place,moved=(near()?.id||null)!==g.askSpot;
 const said=g.messages.filter(m=>m.me).slice(-3).map(m=>m.text).join(' '),visited=new Set(g.visits.map(v=>v.place));
 const ok=p=>Object.entries(PLACE_WORDS).every(([id,re])=>!re.test(p)||re.test(said)||(id===known&&visited.has(id)&&!moved));
 const out=(String(text).match(/[^.!?]+[.!?]*/g)||[String(text)]).filter(ok).join('').trim();
 return out||'Where are you now, beta?'
}
// Ma's secret wish. Three indirect hints arrive inside her nagging over the day.
const NAGS=['Drink warm water, beta, your throat.','Keep your bag in front in the crowds.','Cover your head, this sun is no joke.','Eat something proper, not just chips.','Do not talk to strangers in autos.'];
function giveHint(forced){
 const r=g.run,next=L.HINTS[r.gift].find(h=>!r.hintsGiven.includes(h));
 if(!next)return false;r.hintsGiven.push(next);
 person((forced?'Me? Nothing, beta. Okay fine. ':NAGS[r.hintsGiven.length%NAGS.length]+' Also, ')+next);g.nextHint=g.life+55;return true
}
function aiStatus(){
 if(location.protocol==='file:')return 'Offline story · Local Mum';
 if(!g.online)return 'Local Mum · AI unavailable';
 return g.ai?'Live AI · '+g.provider+' · '+g.calls+' of '+AI_LIMIT+' calls':'Local Mum until the AI answers'
}
function begin(kind){
 $('play').classList.remove('leaving');$('departure').hidden=true;
 kind=kind||g?.run?.mode||'daily';
 audio();paused=false;act=null;mode='intro';page('play');$('paused').hidden=true;$('activity').hidden=true;$('call').hidden=true;$('toast').textContent='';
 const run=L.newRun(kind==='daily'?L.istDate():L.freeSeed(),kind);
 $('modeTag').textContent=kind==='daily'?'Daily Case · '+run.seed:'Free Play';
 g={run,deck:pickDeck(),played:[],until:strideUntilNext(),rest:0,intro:0,life:0,clock:L.START,cash:300,battery:48,reached:false,exitTime:Infinity,since:0,unread:0,lastReply:-20,online:true,calls:0,lastAI:-99,waiting:false,fails:0,ai:false,thinking:false,again:null,lastThink:-99,nextThink:Infinity,lastMajor:-99,papaUntil:-1,nextHint:70,mood:'calm',moodUntil:0,silence:0,silentUntil:-1,
 x:269,y:917,dir:'down',stride:0,path:[],walk:false,ride:false,aim:'station',guide:[],clicks:[],draft:'',messages:[],drafts:[],puffs:[],boostUntil:0,boostText:0,visits:[{place:'station',name:'Jaipur Junction',time:fmt(L.START),at:0}],here:'station',done:new Set(),gift:'',saver:false,tab:'chat',goodUntil:-1,arrived:false,friend:null,call:null,shared:null,ate:false};
 logDay();openTab('chat');resize();beat=0;last=performance.now();
 tone(374,360,1.3,.045);tone(458,448,1.28,.035);
 for(let i=0;i<12;i++)tone(85,42,.22,.092-i*.005,i*.22,'triangle');
}
$('start').onclick=()=>begin('daily');$('free').onclick=()=>begin('free');
// Small saved records: best score, daily streak, and the one lie Ma remembers.
const store={get(k){try{return JSON.parse(localStorage.getItem('lastseen.'+k))}catch{return null}},set(k,v){try{localStorage.setItem('lastseen.'+k,JSON.stringify(v))}catch{}}};
// Every run starts fresh: a lie saved by an older version is deleted.
try{localStorage.removeItem('lastseen.lie')}catch{}
function homeRecords(){
 const best=store.get('best')||0,st=store.get('streak'),today=L.istDate(),alive=st&&(st.date===today||st.date===L.dayBefore(today))?st.count:0;
 $('dailyTag').textContent='Daily Case · '+today;
 $('records').innerHTML=best||alive?'<span>Best score <b>'+best+'</b></span><span>Daily streak <b>'+alive+'</b></span>':'<span>Same case for everyone today. Or try a random day.</span>'
}
homeRecords();
function leaveStation(){
 mode='city';aim(nextGoal());logDay();g.nextThink=g.life+8;g.lastGuide=null;
 mission();toast('Your secret plan is on the left. Walk with WASD or tap a place.');
}
function pause(){
 if(!['city','intro'].includes(mode))return;
 held.clear();paused=!paused;$('paused').hidden=!paused;last=performance.now();
 if(!paused)return;
 $('paused').innerHTML='<div class="card"><small>'+(g.run.mode==='daily'?'Daily Case · '+g.run.seed:'Free Play')+'</small><h2>A little breather</h2><p>Do all three secret plans and buy Ma a gift, then catch the 7:40. Every UPI alert, photo and call can give you away. Keep Ma calm and her notebook empty.</p><button class="wide" data-action="resume">Keep going</button><button class="wide" data-action="restart">Restart the day</button><button class="wide" data-action="home">Title screen</button><div class="status" id="aiStatus">'+aiStatus()+'</div></div>'
}
$('pause').onclick=pause;
const panel=$('activity');
function closeCard(){panel.hidden=true;act=null;held.clear();canvas.focus()}
function card(id,title,html,sub='Jaipur'){
 held.clear();g.path=[];act={id,t:0,pos:0};panel.hidden=false;panel.innerHTML='<div class="card"><div class="modalHead"><small>'+sub+'</small><button aria-label="Close" data-action="close">'+icon('x')+'</button></div><h2>'+title+'</h2>'+html+'<div class="feedback" role="status" id="feedback"></div></div>';
}
function fail(txt){if($('feedback'))$('feedback').textContent=txt;tone(200,103,.22,.04)}
function wide(action,txt,v=''){return '<button class="wide" data-action="'+action+'"'+(v?' data-v="'+v+'"':'')+'>'+txt+'</button>'}
function scene(n){return '<img class="scene" src="'+asset(n)+'" alt="">'}
function bar(a,b){return '<div class="balance"><i class="zone" style="left:'+a+'%;width:'+(b-a)+'%"></i><i class="needle"></i></div>'}
function interact(p){
 if(act||paused||g.ride||mode!=='city')return;
 p=p||near();if(!p){go(g.aim);return}
 const opts=actions(p.id);
 if(opts.length===1)return opts[0].fn();
 card('menu',p.name,'<div class="menu">'+opts.map((o,i)=>'<button class="wide'+(o.plan?' plan':'')+'" data-action="pick" data-v="'+i+'">'+icon(o.ico)+'<span>'+o.label+'</span></button>').join('')+'</div>',planHere(p.id)?'Part of your secret plan':'Jaipur');
 act.opts=opts
}
function actions(id){
 const r=g.run,out=[];
 for(const s of Object.keys(L.SECRETS))if(r.truth[s].where===id&&!r.done.includes(s))out.push({label:L.SECRETS[s].title+' with '+L.FRIENDS[r.truth[s].who],ico:'secret',plan:true,fn:()=>secretGame(s)});
 if(id==='market'&&!r.done.includes('gift'))out.push({label:'Pick a gift for Ma',ico:'gift',plan:true,fn:giftShop});
 if(id==='station')out.push({label:L.canBoard(r)?'Board the 7:40':'Train home · locked',ico:'train',plan:L.canBoard(r),fn:lastTrain});
 if(id==='chai')out.push({label:'Chai · ₹15',ico:'cup',fn:chaiGame});
 if(id==='breakfast'&&!g.ate)out.push({label:'Kachori breakfast · ₹35',ico:'food',fn:breakfastGame});
 if(id==='auto')out.push({label:'Take an auto · ₹60',ico:'auto',fn:autoGame});
 if(id==='charge')out.push({label:'Charge your phone',ico:'bolt',fn:()=>openGame('charge')});
 if(id!=='station'&&id!=='charge')out.push({label:'Take a photo for Ma',ico:'camera',fn:()=>photoGame(id)});
 return out
}
// Secret plans. Each one is done at its place and always leaves a soft clue.
function secretGame(s){
 const t=g.run.truth[s],who=L.FRIENDS[t.who],what=L.SECRETS[s].whats[t.what],sub='Secret plan &nbsp; / &nbsp; '+L.PLACES[t.where];
 if(s==='meet'){
  card('meet',who+' is here!',scene(sceneArt[t.where])+'<p>'+who+', '+esc(L.FRIEND_NOTES[t.who])+'. Ma must never know. <b>'+what+'.</b> Press E when the marker hits the green.</p>'+bar(36,62)+wide('hit','Now! &nbsp;[E]'),sub);act.secret=s
 }else if(s==='golgappa'){
  const price=t.what==='twelve'?60:40;
  pay({title:'Golgappas with '+who,html:scene('breakfast')+'<p>You have a cold. Ma said no street food. '+who+' already ordered: <b>'+what+'</b>.</p>',sub,price,coins:true,vendor:'Sharma Chaat Corner',item:t.what==='twelve'?'a full plate of golgappas':'golgappas',direct:true,
   supports:[...L.whereSupports(t.where),{secret:'golgappa',slot:'what',values:price===60?['twelve']:['spicy','icy']}],then:()=>completeSecret('golgappa','Sniff. Totally worth it.')})
 }else if(g.clock<L.SUNSET){
  card('wait','Sunset with '+who,scene(sceneArt[t.where])+'<p>'+who+' will meet you here at <b>'+fmt(L.SUNSET)+'</b>. Skip ahead without using battery or raising Ma’s worry.</p>'+wide('wait','Skip to sunset · '+fmt(L.SUNSET))+'<button class="quiet" data-action="close">Come back later</button>',sub)
 }else{
  card('sunset','Sunset with '+who,scene(sceneArt[t.where])+'<p><b>'+what+'.</b> Stay until the sun touches the roofs. Ma may text while you wait.</p><div class="balance"><i class="fill" id="sunFill"></i></div>'+wide('stay','Stay for sunset'),sub);act.secret=s
 }
}
function completeSecret(s,msg){
 L.complete(g.run,s);boost();
 g.friend={who:g.run.truth[s].who,secret:s,until:g.life+45};
 closeCard();happy();toast(msg);
 const c=L.secretClue(g.run,s,g.clock);
 setTimeout(()=>{if(g&&mode==='city')seen(c)},1600);
 aim(nextGoal());logDay();
 g.recent={text:planDoing(s),until:g.life+(s==='sunset'?4:25)};if(s!=='sunset')moment(s==='meet'?'friend':'ate',g.recent.text)
}
// Paying: cash keeps it quiet, UPI is instant but the family account pings Ma.
function pay(o){
 card('pay',o.title,(o.html||'')+'<p>'+esc(o.item[0].toUpperCase()+o.item.slice(1))+' · <b>₹'+o.price+'</b>. You have ₹'+g.cash+' in cash.</p>'+(g.cash>=o.price?wide('cash',o.coins?'Pay exact cash':'Pay ₹'+o.price+' cash'):'<button class="wide" disabled>Not enough cash</button>')+wide('upi','Pay by UPI · Ma gets the alert')+'<button class="quiet" data-action="close">Not now</button>',o.sub||'Jaipur');
 act.pay=o
}
function paid(o,method){
 closeCard();tone(672,812,.1);
 if(method==='upi')leave({source:'UPI alert',text:'Paid ₹'+o.price+' to '+o.vendor+' for '+o.item+'.',supports:o.supports,place:o.place,direct:o.direct});
 o.then(method)
}
function coins(o){
 card('coins',o.title,'<p>Pay exactly ₹'+o.price+' with the coins and notes below.</p><div class="plate" id="paid">₹0 / ₹'+o.price+'</div><div class="flex">'+[5,10,20,50].map(c=>'<button data-action="coin" data-v="'+c+'">₹'+c+'</button>').join('')+'</div><button class="quiet" data-action="resetCash">Start over</button>',o.sub||'Cash');
 Object.assign(act,{total:o.price,paid:0,pay:o});
 // 15 seconds to count it out, or the shopkeeper wants UPI, which leaves the normal payment alert.
 rush(15,'Exact change &nbsp; / &nbsp; UPI if time runs out',()=>{const pay=act.pay;paid(pay,'upi');toast('Too slow. The shopkeeper made you pay by UPI.')})
}
function chaiGame(){card('chai','Just the right pour',scene('chai')+'<p>Press E when the line hits green. Don’t spill. Ma notices stains.</p>'+bar(40,65)+wide('pour','Pour chai · ₹15 &nbsp; [E]'),'Chai stall')}
function breakfastGame(){
 pay({title:'Kachori breakfast',html:scene('breakfast'),price:35,coins:true,vendor:'Rawat Kachori',item:'2 pyaaz kachori and chai',sub:'Kachori stall',supports:L.whereSupports('breakfast'),
  then:()=>{g.ate=true;g.done.add('breakfast');g.recent={text:'You were eating hot kachori at the kachori stall.',until:g.life+20};moment('ate',g.recent.text);bump(-8);happy();toast('Hot kachori. Ma will be glad you ate.');logDay()}})
}
function autoGame(){
 let plate=L.shuffle(['4831','7623','1386','8249'],Math.random)[0],plates=L.shuffle([plate,plate[0]+plate[2]+plate[1]+plate[3],plate.slice(0,2)+plate[3]+plate[2]],Math.random);
 card('auto','Which one is yours?',scene('rickshaw')+'<p>Your booked auto is <b>RJ 14 · '+plate+'</b>. Check the plate before you get in.</p><div class="flex">'+plates.map(n=>'<button data-action="plate" data-v="'+n+'"><span class="plate">'+n+'</span></button>').join('')+'</div>','Auto stand · ₹60');act.plate=plate
}
function destinations(plate){
 card('dest','Where to, madam?','<div class="menu">'+Object.keys(stops).filter(k=>k!=='auto').map(k=>'<button class="choice" data-action="ride" data-v="'+k+'">'+stops[k].name+(planHere(k)?' ★':'')+'<b>›</b></button>').join('')+'</div>','Auto RJ 14 · '+plate);act.plate=plate
}
function giftShop(){
 card('gift','Something for Ma','<img class="scene" src="'+mapShot(stops.market.x,stops.market.y)+'" alt="">'+'<p>Pick one. Ma has been dropping hints all day, if you were listening.</p><div class="gifts">'+Object.entries(L.GIFTS).map(([k,n])=>'<button data-action="gift" data-v="'+k+'">'+n+'<small>₹'+giftPrices[k]+'</small></button>').join('')+'</div>','Johari Bazaar')
}
// Photos: every detail left in the frame becomes a clue for Mum.
function photoGame(id){
 if(g.battery<3){aim('charge');toast('Three per cent needed. Follow the trail to charge.');return}
 const p=id?stops[id]:closest(g,Object.values(stops)),pid=dist(g,p)<75?p.id:null,details=[];
 if(pid)details.push({k:'sign',label:'Sign: '+p.name,text:'A sign in the corner of your photo reads "'+p.name+'".',supports:L.whereSupports(pid)});
 if(g.clock>=L.SUNSET-30)details.push({k:'sky',label:'Orange sky',text:'An orange sky in your photo. The sun is going down.',supports:pid&&L.SECRETS.sunset.places.includes(pid)?[{secret:'sunset',slot:'where',values:[pid]}]:[],direct:!!(pid&&L.SECRETS.sunset.places.includes(pid))});
 else details.push({k:'sky',label:'Bright sky',text:'A bright daytime sky in your photo.',supports:[]});
 if(g.friend&&g.life<g.friend.until)details.push({k:'person',label:L.FRIENDS[g.friend.who]+'’s elbow',text:'A familiar elbow at the edge of your photo. That looks like '+L.FRIENDS[g.friend.who]+'.',supports:[{secret:g.friend.secret,slot:'who',values:[g.friend.who]}]});
 usePower(3);g.clock+=3;tone(900,1300,.08,.04);
 const img=shotOf(pid);
 card('photo','Crop before you send','<div class="crop"><img src="'+img+'" alt="Your photo">'+details.map((d,i)=>'<button class="detail '+d.k+'" data-action="crop" data-v="'+i+'">'+esc(d.label)+'</button>').join('')+'</div><p>Tap a detail to crop it out. Ma sees whatever stays. Crop too much and she gets suspicious.</p>'+wide('sendPhoto','Send to Ma')+'<button class="quiet" data-action="close">Don’t send</button>',pid?p.name:'Camera');
 Object.assign(act,{details,cropped:new Set(),img})
}
function sendPhoto(){
 const {details,cropped,img}=act,n=cropped.size,kept=details.filter((d,i)=>!cropped.has(i));
 closeCard();openTab('chat');person(n>=2?'Look, Ma! (Zoomed in, sorry)':'Look, Ma!',true,img);
 bump(-(n>=details.length?6:24-6*n));g.unread=0;g.lastReply=g.life;g.goodUntil=g.life+7;g.shared=img;usePower(1);dock();
 if(g.wantPhoto){g.wantPhoto=0;bump(-8)}
 kept.forEach((d,i)=>setTimeout(()=>{if(g&&mode==='city')leave({source:'Photo',text:d.text,supports:d.supports,direct:d.direct})},900+i*1300));
 moment('photo');tone(435,855,.2);later(()=>think('photo'),2600)
}
function lastTrain(){
 if(!L.canBoard(g.run)){const left=goals().filter(x=>!x.done&&x.id!=='train').map(x=>x.title);toast('Not yet. Still to do: '+left.join(', ')+'.');return}
 // One ticket, board and coach per run: a retry shows the same ones, with the right platform still marked.
 const T=g.ticket||=(()=>{const names=[['12956','Home Express'],['12015','Ajmer Shatabdi'],['19666','Udaipur City Express'],['14059','Jaisalmer Intercity']],pf=L.shuffle([1,2,3,4],Math.random);
  const rows=L.shuffle(names.map((t,i)=>({no:t[0],name:t[1],pf:pf[i]})),Math.random);return {rows,pf:rows.find(r=>r.no==='12956').pf,coach:'S'+(1+Math.floor(Math.random()*6)),gotPf:false}})();
 card('train','The last train home','<div class="ticketBig">'+icon('train')+'<span><small>Your ticket</small><b>12956 · Coach '+T.coach+'</b></span></div><div class="board">'+T.rows.map(r=>'<div><b>'+r.no+'</b><span>'+r.name+'</span><i>PF '+r.pf+'</i></div>').join('')+'</div><p>Find your platform, then your coach.</p><div class="flex">'+[1,2,3,4].map(n=>'<button data-action="pf" data-v="'+n+'"'+(T.gotPf&&n===T.pf?' class="chosen"':'')+'>PF '+n+'</button>').join('')+'</div><div class="flex">'+[1,2,3,4,5,6].map(n=>'<button data-action="coach" data-v="S'+n+'">S'+n+'</button>').join('')+'</div>','Jaipur Junction');
 Object.assign(act,{pf:T.pf,coach:T.coach,gotPf:T.gotPf});
 rush(25,'7:40 PM &nbsp; / &nbsp; Doors close soon',()=>{closeCard();g.clock+=3;toast('The doors shut in your face. Try again, +3 min.')})
}
function openGame(id){
 if(id==='charge'){
 const urgent=g.battery>0&&near()?.id!=='charge';
 card(id,urgent?'A power bank, quick!':'A little more battery','<div class="powerPlug">'+icon('bolt')+'<b>'+Math.ceil(g.battery)+'%</b></div><p>'+(urgent?'A student lends you her power bank.':'The shopkeeper has a spare cable.')+' Tap the letters in order. Get it wrong and the phone shorts out.</p><div id="sequence" class="plate"></div><div class="flex">'+['A','B','C'].map(c=>'<button data-action="wire" data-v="'+c+'">'+c+'</button>').join('')+'</div>','Charging point · Free');
 act.seq=L.shuffle(['A','B','C'],Math.random);act.idx=0;$('sequence').textContent=act.seq.join('  →  ');return
 }
 if(id==='group'){
  card(id,'Galti se Family Group','<p>Your golgappa selfie just went to <b>Family (42)</b>. Close the 4 pop-ups, then delete it for everyone. Keys 1 to 4, then E.</p><div class="fgWrap">'+scene('breakfast')+'<button class="wide fgDel" data-action="unsend">'+icon('x')+'Delete for everyone &nbsp;[E]</button>'+L.shuffle(POPUPS,Math.random).slice(0,4).map((t,i)=>'<button class="fgPop" data-action="popup" data-v="'+i+'" style="--i:'+i+'"><b>'+(i+1)+'</b>'+esc(t)+'<i>\u2715</i></button>').join('')+'</div>','Family group');
  act.open=4;return
 }
 if(id==='voice'){
  card(id,'Shh, Voice Note','<p>Ma wants a voice note. Tap each noise before it reaches the mic. Keys 1 to 5.</p><div class="vnLane">'+NOISES.map((n,i)=>'<button class="vnNoise" data-action="noise" data-v="'+i+'"><b>'+(i+1)+'</b>'+esc(n[1])+'</button>').join('')+'<span class="vnMic">'+icon('sound')+'</span></div><div class="balance"><i class="needle vnRec" style="left:0"></i></div>','Recording');
  act.order=L.shuffle([0,1,2,3,4],Math.random);act.gone=new Set();act.missed=null;
  act.start=Object.fromEntries(act.order.map((n,k)=>[n,.3+k*1.25]));return
 }
 if(id==='bangle'){
  card(id,'Bangle Maker','<p>The bangle maker shows a pattern of 4. Watch, then repeat it. Keys 1 to 4.</p><div class="bgShow plate" id="bgShow">Watch...</div><div class="flex">'+BANGLES.map((b,i)=>'<button class="bgPick '+b[0]+'" data-action="bangle" data-v="'+i+'" disabled><b>'+(i+1)+'</b> '+b[1]+' '+b[0]+'</button>').join('')+'</div>','Bangle stall');
  act.seq=Array.from({length:4},()=>Math.floor(Math.random()*4));act.idx=0;act.shown=-1;return
 }
 if(id==='scooter'){
 const side=Math.random()<.5?'left':'right';
 card(id,'Scooter coming!','<div class="scooterLane '+side+'"><img alt="Approaching scooter" src="'+asset('scooter')+'"></div><p>Quick, move to the clear side of the street.</p><div class="flex"><button data-action="dodge" data-v="left">← Left</button><button data-action="dodge" data-v="right">Right →</button></div>');
 act.safe=side==='left'?'right':'left';tone(275,308,.27,.09)
 }
}
// Phone overlays: the urgent call (first time worry hits 100), Ma's ordinary call, and "send live location NOW".
function overlay(kind,secs,html){
 g.call={kind,left:secs,limit:secs};const box=$('call');box.hidden=false;
 box.innerHTML='<div class="ring '+kind+'">'+html+'<em id="callLeft">'+secs+'</em></div>';buzz()
}
function urgentCall(){
 if(g.call)hideCall();
 overlay('urgent',8,'<span class="avatar" style="background-image:'+bg('angry').replaceAll('"',"'")+'"></span><small>Urgent call</small><b>Ma calling…</b><p>Answer and she calms down to 55. Ignore it and she calls Papa.</p><div class="flex"><button class="answer" data-action="answer">'+icon('phone')+'Answer</button><button data-action="decline">Decline</button></div>')
}
function phoneCall(){
 if(g.call||mode!=='city'||act?.id==='train')return;
 overlay('normal',8,'<span class="avatar" style="background-image:'+bg('worried').replaceAll('"',"'")+'"></span><small>Incoming call</small><b>Ma calling…</b><p>Answering calms her, but she will hear what is around you.</p><div class="flex"><button class="answer" data-action="answer">'+icon('phone')+'Answer</button><button data-action="decline">Decline</button></div>')
}
function askLocation(){
 if(g.call||mode!=='city'||act?.id==='train')return;
 overlay('location',10,'<span class="avatar" style="background-image:'+bg('angry').replaceAll('"',"'")+'"></span><small>Ma</small><b>Send live location NOW</b><p>Share it and she relaxes, but she sees exactly where you are. Stall and she worries more.</p><div class="flex"><button class="answer" data-action="share">'+icon('pin')+'Share</button><button data-action="stall">"Network is weak"</button></div>')
}
function hideCall(){g.call=null;$('call').hidden=true}
function noiseClue(){
 const p=near();
 if(p)later(()=>leave({source:'Call noise',text:'On the call Ma heard '+noises[p.id]+' behind you.',supports:L.whereSupports(p.id)}),1200)
}
function answer(){
 if(!g.call)return;const kind=g.call.kind;hideCall();
 openTab('chat');
 if(kind==='urgent'){L.answerCall(g.run);person('(Call, 0:42) Theek hai. I just needed to hear your voice. Go, but text me.');toast('Ma calmed down. Worry is back to 55.')}
 else{bump(-14);person('(Call, 0:25) Accha, okay. I heard you. Now I can make dinner.')}
 g.unread=0;dock();noiseClue();tone(520,700,.3)
}
function decline(){
 if(!g.call)return;const kind=g.call.kind;hideCall();
 if(kind==='urgent'){moment('missed');L.missCall(g.run);return finish('worry')}
 if(kind==='location'){moment('location');bump(12);person('Weak network? Since when does Jaipur have weak network? Hmm.');return}
 moment('missed');bump(10);person('You cut my call? Okay. Okay.')
}
function shareLocation(){
 if(!g.call)return;hideCall();
 const p=closest(g,Object.values(stops)),close=dist(g,p)<110;
 moment('location');person('📍 Live location shared',true);bump(-20);g.unread=0;usePower(1);
 later(()=>leave({source:'Live location',text:'Your live location shows you '+(close?'near '+p.name:'on a Jaipur street')+'.',supports:close?L.whereSupports(p.id):[],place:close?p.id:null}),900)
}
// Power cards. Papa quiets Ma for 20 seconds, Reverse dodges her and pulls a gift hint, Truth Bomb confesses one box.
const cardHelp={papa:'Ma goes quiet for 20 s',reverse:'Dodge her, get a gift hint',truth:'Confess one box, worry to 10'};
function renderCards(){
 const r=g.run;
 $('cards').innerHTML=Object.entries(L.CARDS).map(([k,n])=>'<button class="pcard '+k+'" data-action="card" data-v="'+k+'"'+(r.cards[k]?'':' disabled')+'><b>'+n+'</b><small>'+cardHelp[k]+'</small><em>×'+r.cards[k]+'</em></button>').join('')
}
function playCard(k){
 const r=g.run;if(!r.cards[k]||r.over)return;
 if(k==='truth')return confessCard();
 if(!L.useCard(r,k))return;
 if(g.call&&g.call.kind!=='urgent')hideCall();g.wantPhoto=0;
 if(k==='papa'){g.papaUntil=g.life+20;person('(Papa) Let her enjoy, ji. Come, temple first. Your phone stays in my pocket for a bit.');g.unread=0;toast('Papa card: Ma is busy for 20 seconds.')}
 if(k==='reverse'){person('Ma, first you tell me. What do YOU want from Jaipur?',true);g.unread=0;bump(-6);later(()=>{if(!giveHint(true))person('I told you already, beta! Think a little.')},1400);toast('Reverse card: question dodged.')}
 tone(520,780,.25,.05);renderCards();dock()
}
function confessText(key){const [s,k]=key.split('.'),v=L.label(g.run.truth[s][k]);return k==='who'?'I was with '+v+' today.':k==='where'?L.SECRETS[s].short+'? That was at '+v+'.':'The truth about '+L.SECRETS[s].short.toLowerCase()+': '+v+'.'}
function confessCard(){
 if(act||g.ride){toast('Finish what you are doing first.');return}
 const r=g.run,open=Object.keys(r.boxes).filter(k=>r.boxes[k].state!=='locked');
 const locked=s=>L.SLOTS.filter(k=>r.boxes[s+'.'+k].state==='locked').length,safe=open.filter(k=>locked(k.split('.')[0])<2);
 const ranked=(safe.length?safe:open).sort((a,b)=>(r.boxes[b].state==='suspected')-(r.boxes[a].state==='suspected')||(r.boxes[b].confidence||0)-(r.boxes[a].confidence||0));
 const pool=[];for(const k of ranked)if(!pool.some(x=>x.split('.')[0]===k.split('.')[0]))pool.push(k);for(const k of ranked)if(pool.length<3&&!pool.includes(k))pool.push(k);pool.length=Math.min(pool.length,3);
 if(!pool.length){toast('Nothing left to confess.');return}
 card('confess','Truth Bomb','<p>Tell Ma one true thing. That box locks, worry drops to 10, and she forgets one other clue.</p>'+pool.map(k=>wide('confess','“'+esc(confessText(k))+'”',k)).join(''),'Power card')
}
function confess(key){
 const text=confessText(key),res=L.truthBomb(g.run,key);closeCard();if(!res)return;
 if(g.call)hideCall();
 person('Okay Ma, truth: '+text,true);g.unread=0;g.nbNew=true;
 later(()=>person('Hmm. Thank you for telling me, beta. I feel lighter. Now come home safe.'),1300);
 toast('Box locked. Worry back to 10.'+(res.removed?' Ma forgot clue '+res.removed+'.':''));
 happy();logDay();dock();if(g.run.over)finish(g.run.over)
}
// Two random surprises a run, each a quick choice with a real cost either way.
const SURPRISE_AT=[700,935];
function surprise(id){
 g.surprised=(g.surprised||0)+1;
 if(id==='location')return askLocation();
 const p=closest(g,Object.values(stops)),place=dist(g,p)<120?p:null,f=L.FRIENDS[g.run.truth.meet.who];
 const S={
  aunty:{title:'Sharma Aunty spotted you!',text:'Ma\'s kitty party friend is waving at you'+(place?' near '+place.name:'')+'.',opts:[['wave','Namaste, Aunty! She will tell Ma where you are, but says you look happy.'],['hide','Duck behind a fruit cart. Lose 15 minutes.']],late:'wave'},
  tagged:{title:f+' tagged you in a story',text:'"Guess who is in Jaipur!" Ma follows '+f+'\'s cousin.',opts:[['delete','Beg '+f+' to delete it. Costs a ₹60 treat and 6 minutes.'],['keep','Let it be. Free, but Ma may see who you are with.']],late:'keep'},
  cow:{title:'A cow has your bag!',text:'She is chewing the strap and will not let go.',opts:[['tug','Tug it back. Your phone might fall out.'],['banana','Buy her a banana. ₹20 and 8 minutes.']],late:'tug'}
 }[id];
 card('surprise',S.title,'<p>'+S.text+'</p>'+S.opts.map(([k,t])=>wide('surprise',t,k)).join(''),'Surprise');
 Object.assign(act,{kind:id,place:place?.id});
 rush(7,'Surprise &nbsp; / &nbsp; choose fast',()=>resolveSurprise(S.late));
 tone(620,980,.16,.06);tone(820,1240,.14,.05,.12)
}
function resolveSurprise(choice){
 const {kind,place}=act,T=g.run.truth;closeCard();
 if(kind==='aunty'){
  if(choice==='wave'){bump(-10);later(()=>leave({source:'Sharma Aunty',text:'Sharma Aunty told Ma she saw you '+(place?'near '+stops[place].name:'in the Pink City')+', looking very happy.',supports:place?L.whereSupports(place):[]}),1500);toast('Aunty will tell Ma. At least you look happy.')}
  else{g.clock+=15;toast('Hidden. 15 minutes behind the bananas.')}
 }
 if(kind==='tagged'){
  if(choice==='delete'&&g.cash>=60){g.cash-=60;g.clock+=6;toast('Story deleted. That treat cost ₹60.')}
  else{later(()=>leave({source:'Tagged story',text:L.FRIENDS[T.meet.who]+' tagged you in a story from Jaipur.',supports:[{secret:'meet',slot:'who',values:[T.meet.who]}]}),1200);toast(choice==='delete'?'Not enough cash. The story stays up.':'The story stays up.')}
 }
 if(kind==='cow'){
  if(choice==='banana'&&g.cash>=20){g.cash-=20;g.clock+=8;toast('Bag back for one banana.')}
  else{g.battery=Math.max(0,g.battery-12);bump(8);toast('Got the bag! The phone hit the road. -12% battery.')}
 }
 logDay()
}
function action(a,v,btn){
 if(mode==='departure'){if(a==='departSkip')endDeparture();return}
 if(a==='resume')return pause();
 if(a==='home'){mode='home';paused=false;$('paused').hidden=true;page('home');homeRecords();return}
 if(a==='board')return board();
 if(a==='copy')return copyResult(btn);
 if(a==='restart')return begin();
 if(a==='rewind')return rewind();
 if(a==='skip')return skipDrafts();
 if(a==='hush'){if(hush&&hush.t>1)finishRewind();return}
 if(paused||mode!=='city')return;
 if(a==='answer')return answer();
 if(a==='decline'||a==='stall')return decline();
 if(a==='share')return shareLocation();
 if(a==='card')return playCard(v);
 if(g.ride)return;
 if(a==='close')return act?.rush?pause():closeCard();
 if(a==='snap'&&!act)return photoGame(null);
 if(!act)return;
 if(a==='confess')return confess(v);
 if(a==='surprise')return resolveSurprise(v);
 switch(a){
 case 'pick':{const fn=act.opts[+v].fn;closeCard();fn();break}
 case 'dodge':
 if(v!==act.safe){resolveEncounter(false);break}
 resolveEncounter(true,'Clear of the scooter!');break;
 case 'popup':btn.remove();act.open--;tone(520,700,.08,.04);break;
 case 'unsend':if(act.open>0){fail('Close the pop-ups first.');break}resolveEncounter(true,'Deleted for everyone. Nobody saw. Probably.');break;
 case 'noise':if(act.gone.has(+v))break;act.gone.add(+v);btn.style.visibility='hidden';tone(880,520,.08,.04);if(act.gone.size===5)resolveEncounter(true,'Clean voice note. Just birds and you.');break;
 case 'bangle':if(act.shown<4)break;if(+v!==act.seq[act.idx]){fail('Wrong bangle!');resolveEncounter(false);break}act.idx++;tone(700+v*90,700+v*90,.1,.04);$('bgShow').textContent=act.idx+' of 4';if(act.idx===4)resolveEncounter(true,'Perfect set. The bangle maker is impressed.');break;
 case 'pour':
 if(act.pos<40||act.pos>65){
  if(!g.stained){g.stained=true;leave({source:'Chai stain',text:'A brown chai stain on your sleeve. Ma will spot it on any video call.',supports:L.whereSupports('chai')});fail('Spilled! That will stain. Try again.')}
  else fail('Spilled a little! Try the green band.');break}
 if(g.cash<15){fail('Not enough cash for chai.');break}
 g.cash-=15;g.clock+=5;g.done.add('chai');bump(-5);closeCard();happy();boost();toast('Perfect chai. Good for a cold, na?');logDay();break;
 case 'hit':
 if(act.pos<36||act.pos>62){fail('Missed. Again!');g.clock+=2;break}
 completeSecret('meet',L.SECRETS.meet.whats[g.run.truth.meet.what]+'. Done. Ma must never know.');break;
 case 'wait':
 if(act.id!=='wait'||g.call||dist(g,stops[g.run.truth.sunset.where])>70)break;
 // Jump only the city clock. Unread time, battery and live calls use real gameplay seconds.
 g.clock=Math.max(g.clock,L.SUNSET);
 g.nextSurprise=g.life+12;
 closeCard();secretGame('sunset');
 action('stay',null,panel.querySelector('[data-action="stay"]'));break;
 case 'stay':act.staying=true;btn.disabled=true;btn.textContent='Watching the sun go down…';break;
 case 'cash':{const o=act.pay;if(g.cash<o.price)break;if(o.coins)return coins(o);g.cash-=o.price;paid(o,'cash');break}
 case 'upi':paid(act.pay,'upi');break;
 case 'coin':
 act.paid+=Number(v);tone(672,812,.1);
 if(act.paid>act.total){act.paid=0;fail('Too much. Start again.')}else $('feedback').textContent='';
 $('paid').textContent='₹'+act.paid+' / ₹'+act.total;
 if(act.paid===act.total){g.cash-=act.total;paid(act.pay,'cash');boost()}break;
 case 'resetCash':act.paid=0;$('paid').textContent='₹0 / ₹'+act.total;break;
 case 'plate':{
 if(v!==act.plate){fail('Different plate. Look closely at all four digits.');btn.disabled=true;btn.style.opacity='.4';break}
 const plate=act.plate;card('plateSend','RJ 14 · '+plate,scene('rickshaw')+'<p>Right auto. Send the number plate to Ma? She always asks.</p>'+wide('sendPlate','Send the plate to Ma')+wide('skipPlate','Just go'),'Auto stand');act.plate=plate;break}
 case 'sendPlate':{const plate=act.plate;person('Auto RJ 14 '+plate+'. Plate checked, Ma.',true);bump(-15);g.unread=0;g.lastReply=g.life;usePower(1);dock();destinations(plate);break}
 case 'skipPlate':destinations(act.plate);break;
 case 'ride':{
 const dest=v,plate=act.plate;
 pay({title:'Auto to '+stops[dest].name,item:'a trip to '+stops[dest].name,price:60,vendor:'auto RJ 14 '+plate,sub:'Fare',supports:[],
  then:()=>{moment('ride','You were in an auto to '+stops[dest].name+'.');g.ride=true;aim(dest);g.path=[...g.guide];g.clock+=4;tone(91,156,1.8,.045,0,'triangle');toast('Off to '+stops[dest].name+'.')}});break}
 case 'gift':{const k=v;pay({title:L.GIFTS[k],item:L.GIFTS[k].toLowerCase(),price:giftPrices[k],vendor:'a Johari Bazaar stall',sub:'Johari Bazaar',supports:[],place:'market',
  then:()=>{g.gift=k;L.complete(g.run,'gift');moment('gift','You were buying '+giftName(k)+' for her in Johari Bazaar.');happy();toast('Wrapped for Ma.');aim(nextGoal());logDay()}});break}
 case 'wire':
 if(act.seq[act.idx]!==v){if(act.encounter){resolveEncounter(false);break}closeCard();silence();break}
 btn.classList.add('chosen');tone(451+120*act.idx,490+120*act.idx,.18);act.idx++;$('feedback').textContent='';
 if(act.idx===3){g.battery=Math.min(100,g.battery+48);const m='Charged to '+Math.ceil(g.battery)+'%.';if(act.encounter)resolveEncounter(true,m);else{g.clock+=12;closeCard();toast(m)}openTab('chat')}break;
 case 'crop':{const i=+v;act.cropped.has(i)?act.cropped.delete(i):act.cropped.add(i);btn.classList.toggle('cropped',act.cropped.has(i));tone(300,240,.06,.03);break}
 case 'sendPhoto':sendPhoto();break;
 case 'pf':if(+v!==act.pf){fail('Wrong platform. Check the board.');break}act.gotPf=true;g.ticket.gotPf=true;all('[data-action="pf"]').forEach(b=>b.classList.toggle('chosen',b===btn));$('feedback').textContent='Right platform. Now your coach.';break;
 case 'coach':if(!act.gotPf){fail('Platform first.');break}if(v!==act.coach){fail('Not your coach. Look at the ticket.');break}closeCard();finish('won');break;
 }
}
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset;
 if(d.go&&!paused)go(d.go);
 if(d.tab)openTab(d.tab);if(d.key)key(d.key);if(d.action)action(d.action,d.v,t)
});
$('hint').onclick=()=>{
 if(mode==='intro')return reply();
 if(mode!=='city'||act||paused)return;
 if(L.canBoard(g.run)&&g.aim==='station'&&near()?.id!=='station'&&!g.path.length)return go('station');
 interact()
};
function key(k){
 if(mode==='departure'){if([' ','Escape','Enter'].includes(k))endDeparture();return}
 if(mode==='home'){if(k==='Enter')begin('daily');return}
 if(mode==='ending'){if(k===' '||k==='Enter'){if($('toBoard'))board();else if($('toDrafts'))rewind();else if(replay)skipDrafts();else if(hush&&hush.t>1)finishRewind()}return}
 if(k==='Escape'){if(act&&!act.rush&&!paused)closeCard();else pause();return}
 if(paused)return;
 if(k===' '){reply();return}
 if(act?.id==='scooter'&&['ArrowLeft','ArrowRight','a','d'].includes(k)){action('dodge',['ArrowLeft','a'].includes(k)?'left':'right');return}
 // Mini games take number keys before the phone tabs do.
 if(act&&['group','voice','bangle'].includes(act.id)&&/^[1-5]$/.test(k)){const b=panel.querySelector('[data-action="'+{group:'popup',voice:'noise',bangle:'bangle'}[act.id]+'"][data-v="'+(+k-1)+'"]');if(b&&!b.disabled)action(b.dataset.action,b.dataset.v,b);return}
 if(act?.id==='charge'&&['a','b','c'].includes(k)){const b=[...panel.querySelectorAll('[data-action="wire"]')].find(x=>x.dataset.v===k.toUpperCase());if(b)action('wire',b.dataset.v,b);return}
 if(['1','2','3','4'].includes(k)){openTab(['','chat','notes','map','camera'][+k]);return}
 if(k==='e'){if(act){if(act.id==='chai')action('pour');else if(act.id==='meet')action('hit');else if(act.id==='group')action('unsend')}else interact();return}
 if(!act&&!g.ride)held.add(k)
}
const normal=e=>e.key.length===1?e.key.toLowerCase():e.key;
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.target.tagName==='INPUT'){if(e.key==='Escape')e.target.blur();return}
 const k=normal(e);if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','e','b','c','1','2','3','4','5','Escape','Enter'].includes(k)){
 if(k==='Enter'&&e.target.tagName==='BUTTON')return;
 e.preventDefault();if(!e.repeat)key(k)
 }
});
window.addEventListener('keyup',e=>held.delete(normal(e)));
window.addEventListener('blur',()=>held.clear());document.addEventListener('visibilitychange',()=>{held.clear();last=performance.now();if(document.hidden&&!paused&&['intro','city'].includes(mode))pause()});

const endings={
 won:['On the way home','You made it.','You put your phone away.<br>Ma had been holding hers all day.'],
 busted:['Jaipur Junction','Ma worked it out.','Two secrets, fully mapped in her notebook.<br>The ride home will be very quiet.'],
 worry:['Jaipur Junction','Ma called Papa.','Her worry hit the ceiling twice.<br>Papa is already driving to Jaipur.'],
 train:['Jaipur Junction','The train pulled away.','The platform emptied.<br>One person would pick up on the first ring.']
};
function finish(result){
 if(mode==='ending'||mode==='departure')return;
 g.endDoing=doingNow();
 panel.hidden=true;act=null;if(g.call)hideCall();
 endDay(result)
}
function endDay(result){
 g.result=result;g.endDoing=g.endDoing||doingNow();if(result==='won'&&!g.drafts.some(d=>d.trigger==='home'))moment('home','You were walking onto platform '+(g.ticket?.pf||1)+' for the 7:40.');
 mode='ending';held.clear();act=null;g.missed=result==='train';replay=null;hush=null;clearTimeout(boardTimer);page('ending');$('ending').className='page';
 const sent=g.battery>=1,won=result==='won';
 g.lastWords=won?'On the train, Ma. ♥':result==='train'?'Ma, I missed it. Can we work out a way home?':'Ma, I can explain.';
 if(sent)g.messages.push({me:true,time:fmt(won?L.TRAIN:g.clock),text:g.lastWords});
 const late=g.unread?g.life-g.since:0;g.silence=Math.max(g.silence,late);
 g.sent=sent;
 // Save the run now, so records count even if the player skips the ending.
 const r=g.run;g.giftRight=!!g.gift&&g.gift===r.gift;g.runSeconds=Math.round(g.life);
 g.sc=L.score(r,{won,clock:g.clock,giftRight:g.giftRight,gift:!!g.gift});
 const best=store.get('best')||0;g.newBest=g.sc.total>best;if(g.newBest)store.set('best',g.sc.total);g.best=Math.max(best,g.sc.total);
 if(r.mode==='daily'){const prev=store.get('streak'),today=r.seed;g.streak=won?L.nextStreak(prev,today):prev?.date===today?prev:{date:today,count:0};store.set('streak',g.streak)}
 if(won&&g.ticket){
  // Spare minutes are scored at arrival. The journey home starts at departure time.
  g.caughtAt=g.clock;g.clock=L.TRAIN;
  return beginDeparture()
 }
 showEndCard()
}
function showEndCard(){
 const [where,title,line]=endings[g.result];
 $('ending').innerHTML='<div class="endbox"><div class="edition">'+icon('train')+where+'</div><h2>'+title+'</h2><p>'+line+'</p><button class="wide" id="toBoard" data-action="board">'+icon('eye')+'Go to Ma’s kitchen</button></div>';
 tone(329,328,1.8,.05);tone(440,435,1.8,.04,.38);tone(510,495,1.4,.028,.82)
}
// One handwritten notebook page in Ma's kitchen: at most four lines, each with one red pen line, then her phone.
function board(){
 replay=null;hush=null;$('ending').className='page';
 const list=figured(4),n=workedOut();
 $('ending').innerHTML='<div class="kitchen"><div class="edition">'+icon('book')+'Ma\u2019s kitchen &nbsp; \u00b7 &nbsp; later that night</div><div class="paper"><h2>What Ma figured out</h2>'+(list.length?'<ol class="figured">'+list.map((e,i)=>'<li style="--d:'+(.5+i*1.1)+'s"><span>'+esc(e.text)+'</span> <b class="'+(e.ok?'tick':'cross')+'">'+(e.ok?'\u2713':'\u2717')+'</b></li>').join('')+'</ol>':'<p class="none">She could not work anything out today.</p>')+'<p class="sum" style="--d:'+(.6+list.length*1.1)+'s">She worked out '+n+' of your 3 secrets.</p></div><button class="wide" id="toDrafts" data-action="rewind">'+icon('rewind')+'Her phone, that night \u203a</button></div>';
 list.forEach((e,i)=>{const owner=g;setTimeout(()=>{if(g===owner&&mode==='ending'&&$('toDrafts'))tone(e.ok?330:180,e.ok?300:90,.3,.04,0,'triangle')},500+i*1100)});
 // The notebook is the short part: on the first visit it moves on by itself.
 clearTimeout(boardTimer);if(!g.boardSeen){g.boardSeen=true;const owner=g;boardTimer=setTimeout(()=>{if(g===owner&&mode==='ending'&&$('toDrafts'))rewind()},Math.min(10000,5200+list.length*1100))}
}
function copyResult(btn){
 const text=L.resultText(g.run,{won:g.result==='won',score:g.sc,clock:g.caughtAt??g.clock,giftRight:g.giftRight});
 let ok=false;
 try{const t=document.createElement('textarea');t.value=text;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();ok=document.execCommand('copy');t.remove()}catch{}
 if(!ok)navigator.clipboard?.writeText(text).then(()=>{btn.textContent='Copied. No spoilers inside.'},()=>{});
 btn.textContent=ok?'Copied. No spoilers inside.':'Your result is below';
 if(!$('resultText'))btn.insertAdjacentHTML('afterend','<pre id="resultText" class="resultText">'+esc(text)+'</pre>')
}
// Ma's phone in the dark kitchen. Every draft types, waits, erases and leaves a trace above what she really sent.
function rewind(){
 clearTimeout(boardTimer);hush=null;
 const list=draftList(),n=list.length,last={trigger:'final',final:true,at:g.life,time:fmt(Math.min(g.clock,L.TRAIN)),words:lastDraft(),sent:'Khana garam hai. Come home.',doing:finalDoing()};
 // Slow at first, faster and faster through the day so the traces pile up, then the last one slowly.
 const m=Math.max(0,n-2),a=m?Math.min(3.2,13.6/(m*.75)):0;
 list.forEach((d,i)=>{d.dur=i<2?4.2:a*(1-.5*(i-2)/Math.max(1,m-1))});
 const seen=g.messages.filter(x=>x.me).at(-1)?.time||fmt(g.clock);
 replay={list:[...list,last],i:0,t:0,n:-1,beat:0};
 $('ending').className='page dark';
 $('ending').innerHTML='<div class="maWrap"><div class="edition">Ma’s kitchen &nbsp; · &nbsp; her phone</div><div class="maPhone"><div class="contact"><span class="avatar girl" id="smallGirl"></span><div><h3>Beta</h3><small>last seen today at '+esc(seen)+'</small></div></div><div class="maBody"><div class="dream" id="dream"></div><div class="maThread" id="maThread"><span class="daytag">Today · what she typed and deleted</span></div></div><div class="maCompose"><p id="draftWords"></p></div></div><button class="quiet skip" data-action="skip">Skip ›</button></div>';
 $('smallGirl').style.backgroundImage=bg('girl');
 tone(196,196,3.2,.018);tone(247,246,3.2,.012,.4);startDraft()
}
function startDraft(){
 const d=replay.list[replay.i],dream=$('dream');replay.t=0;replay.n=-1;
 if(dream){if(d.pic){dream.style.backgroundImage=bg(d.pic);dream.classList.add('on')}else dream.classList.remove('on')}
}
function traceRow(d){
 const th=$('maThread');if(!th)return;
 th.insertAdjacentHTML('beforeend','<div class="ghost'+(d.final?' last':'')+'"><span>'+esc(d.words)+'</span><small>Deleted · '+esc(d.time)+'</small></div>');
 th.scrollTop=th.scrollHeight;tone(220,196,.5,.016)
}
function sentRow(d){
 const th=$('maThread');if(!th)return;
 th.insertAdjacentHTML('beforeend','<div class="sentRow'+(d.final?' last':'')+'"><em>'+esc(d.time)+'. '+esc(d.doing)+'</em><div class="bubble me">'+esc(d.sent)+'<time>'+esc(d.time)+' ✓✓</time></div></div>');
 th.scrollTop=th.scrollHeight;tone(660,880,.12,.014)
}
function typeTime(dt){
 if(hush){hush.t+=dt;if(hush.t>=8.6)finishRewind();return}
 if(!replay)return;
 const R=replay,d=R.list[R.i],box=$('draftWords');if(!d||!box)return;
 R.t+=dt;const t=R.t,txt=Array.from(d.words);
 // A faint heartbeat while she waits through a silence.
 if(['silence','dead','missed'].includes(d.trigger)&&t>=R.beat){tone(62,42,.16,.032,0,'triangle');tone(56,38,.14,.022,.17,'triangle');R.beat=t+.9}
 let n,typeEnd,holdEnd,eraseEnd,end;
 if(d.final){typeEnd=clamp(txt.length*.048,2.4,4.2);holdEnd=typeEnd+3.2;eraseEnd=holdEnd+2;end=eraseEnd+.7+1.1+1.8}
 else{typeEnd=d.dur*.45;holdEnd=d.dur*.62;eraseEnd=d.dur*.76;end=d.dur}
 if(t<typeEnd)n=Math.ceil(txt.length*t/typeEnd);else if(t<holdEnd)n=txt.length;else n=Math.max(0,Math.floor(txt.length*(1-(t-holdEnd)/(eraseEnd-holdEnd))));
 let shown=txt.slice(0,n).join('');
 if(d.final&&t>=eraseEnd+.7){const s=Array.from(d.sent),k=Math.min(s.length,Math.ceil(s.length*(t-eraseEnd-.7)/1.1));shown=t>=eraseEnd+1.8?'':s.slice(0,k).join('')}
 if(shown!==R.shown){if(R.shown!==undefined&&shown.length%3===0)tone(t<holdEnd?1180:420,t<holdEnd?1140:330,.025,.006);box.textContent=shown;R.shown=shown}
 box.parentNode.classList.toggle('waiting',d.final&&t>=typeEnd&&t<holdEnd);
 if(t>=eraseEnd&&!R.traced){R.traced=true;traceRow(d);if(!d.final)sentRow(d)}
 if(d.final&&t>=eraseEnd+1.8&&!R.sent){R.sent=true;sentRow(d);tone(392,392,1.4,.03);tone(494,490,1.6,.024,.2)}
 if(t>=end){R.traced=R.sent=false;R.i++;if(R.i>=R.list.length)quietScreen();else startDraft()}
}
// Skip: the first press lays every trace down at once and goes to the last draft, the second goes on.
function skipDrafts(){
 const R=replay;if(!R)return;
 const fin=R.list.length-1;if(R.i>=fin)return quietScreen();
 for(let i=R.i;i<fin;i++){if(i>R.i||!R.traced){traceRow(R.list[i]);sentRow(R.list[i])}}
 R.traced=false;R.i=fin;startDraft()
}
// The quiet: only the kitchen, her last message, Ma's reply and the gift. No score.
function quietScreen(){
 replay=null;
 const r=g.run,mine=g.messages.filter(m=>m.me).at(-1),said=g.sent?g.lastWords:'(From a borrowed phone) Ma, it is me.',G=L.GIFTS;
 const gift=!g.gift?(g.result==='train'?'“Forget gifts. Just come home.”':'“You came home. That is my gift.”'):g.result==='train'?'“Bring the '+G[g.gift].replace(/^Box/,'box').toLowerCase()+' when you come. Bring yourself first.”':g.giftRight?'“'+G[g.gift]+'? How did you know?”':'“'+G[g.gift]+'? I wanted '+giftName(r.gift)+'. But you remembered me. Come, eat.”';
 $('ending').className='page hushed';
 $('ending').innerHTML='<button class="hush" data-action="hush" aria-label="Continue"><span class="hushMsg her">'+esc(said)+'<time>'+esc(mine?.time||fmt(g.clock))+'</time></span><span class="hushMsg ma">Khana garam hai. Come home.<time>'+esc(fmt(Math.min(g.clock,L.TRAIN)))+'</time></span><span class="giftSay">'+esc(gift)+'</span></button>';
 hush={t:0};tone(330,330,2.4,.016);tone(415,412,2.4,.012,1.4)
}
// Only now the numbers, on their own screen.
function finishRewind(){
 replay=null;hush=null;clearTimeout(boardTimer);$('ending').className='page';
 const sc=g.sc,r=g.run,gift=g.gift&&L.GIFTS[g.gift],title=endings[g.result][1];
 const giftLine=!gift?'No gift for Ma':g.giftRight?gift+' · the one she wanted · +400':gift+' · she wanted '+giftName(r.gift);
 const mins=Math.floor(g.runSeconds/60)+':'+String(g.runSeconds%60).padStart(2,'0');
 $('ending').innerHTML='<div class="endbox final"><div class="edition">'+(r.mode==='daily'?'Daily Case '+r.seed:'Free Play')+'</div><h2>'+title+'</h2><div class="scoreCard"><div><small>Score</small><b>'+sc.total+'</b></div><div><small>Rank</small><b>'+sc.rank+'</b></div><div><small>Best</small><b>'+g.best+(g.newBest?' ★':'')+'</b></div>'+(r.mode==='daily'?'<div><small>Daily streak</small><b>'+(g.streak?.count||0)+'</b></div>':'')+'</div><div class="giftLine'+(g.giftRight?' right':'')+'">'+icon('gift')+'<span>'+esc(giftLine)+'</span></div><small class="runMeta">Run time '+mins+' · '+L.lockedCount(r)+' of 9 boxes locked</small>'+wide('copy','Copy my result')+wide('restart','Play again')+'<button class="quiet" data-action="rewind">Read her drafts again</button><button class="quiet" data-action="board">Back to her notebook</button><button class="quiet" data-action="home">Back to the station</button></div>';
 tone(392,392,1.6,.04);tone(494,490,1.7,.03,.24);tone(587,587,2,.035,.52)
}
function live(dt){
 // The train screen holds the clock: its 25 seconds cost nothing, a missed train costs 3 minutes.
 g.life+=dt;if(act?.id!=='train')g.clock+=dt*CLOCK_RATE;
 if(L.checkTrain(g.run,g.clock)){g.clock=L.TRAIN;finish('train');return}
 const papa=g.life<g.papaUntil;
 if(g.battery>0){
 usePower((g.saver?.044:.09)*dt);
 if(!papa&&!g.thinking&&!g.call&&g.life>=g.nextThink)think('idle');
 if(!papa&&g.life>=g.nextHint&&g.run.hintsGiven.length<3&&!g.thinking&&act?.id!=='train')giveHint();
 }
 if(g.wantPhoto&&g.life>g.wantPhoto){g.wantPhoto=0;bump(10);const t=unrepeat('No photo? Hmm. Noted.',null,['Still no photo. Okay, beta.','No photo again? I am noting it.']);if(t)person(t)}
 // A long silence leaves a draft, and a longer one another, up to three.
 if(g.unread){const q=g.life-g.since,n=g.quiet?.since===g.since?g.quiet.n:0;if(n<3&&q>14+n*16){g.quiet={since:g.since,n:n+1};moment('silence')}}
 if(!papa&&act?.id!=='train'&&(g.unread||g.battery===0||g.life<g.silentUntil))bump(dt*(g.battery===0?1.6:.9+Math.min(g.unread,4)*.22));
 if(mode!=='city')return;
 if(g.call){
  g.call.left-=dt;const n=$('callLeft');if(n)n.textContent=Math.ceil(g.call.left);
  if(Math.floor(g.call.left*2)!==g.call.tick){g.call.tick=Math.floor(g.call.left*2);if(g.call.kind!=='location'){tone(880,870,.18,.05);tone(660,650,.18,.04,.2)}}
  if(g.call.left<=0)return decline()
 }
  if(!g.dusk&&g.clock>=L.SUNSET){g.dusk=true;moment('sunset')}
 if(!g.homeward&&L.canBoard(g.run)){g.homeward=true;moment('home','You were heading back to Jaipur Junction for the 7:40.')}
 const sn=g.surprised||0;
 if(!act&&!g.call&&!g.ride&&sn<g.run.surprises.length&&g.clock>=SURPRISE_AT[sn]&&g.life>=(g.nextSurprise||0)){
  g.nextSurprise=g.life+20;
  surprise(g.run.surprises[sn])
 }
 if(g.run.worry>29&&g.life>=beat){
 const v=.028+g.run.worry*.0012;tone(83,40,.24,v);tone(73,36,.23,v*.72,.19);beat=g.life+1.2-g.run.worry*.005
 }
 if(!act)step(dt);
 // The real visit log: every place she actually reached, with the time.
 if(!g.ride){const here=near()?.id||null;if(here!==g.here){g.here=here;if(here)g.visits.push({place:here,name:stops[here].name,time:fmt(g.clock),at:Math.round(g.life)})}}
 if(act&&act.rush){
  act.left-=dt;
  if(act.left<=0)act.onTimeout();
  else drawTimer()
 }
 if(act?.id==='voice'){act.t+=dt;const lane=panel.querySelector('.vnLane');
  panel.querySelector('.vnRec').style.left=clamp(act.t/events.voice.seconds,0,1)*100+'%';
  for(const n of act.order){const el=lane?.querySelector('[data-v="'+n+'"]');if(!el||act.gone.has(n))continue;
   const x=clamp((act.t-act.start[n])/2.6,0,1);el.style.left=(x*78)+'%';el.style.visibility=act.t>=act.start[n]?'visible':'hidden';
   if(x>=1){act.missed=n;resolveEncounter(false);break}}}
 if(act?.id==='bangle'&&act.shown<4){act.t+=dt;const k=Math.floor((act.t-.5)/.8),el=$('bgShow');
  if(k>=0&&k<4&&k!==act.shown){act.shown=k;const b=BANGLES[act.seq[k]];el.className='bgShow plate '+b[0];el.textContent=(k+1)+'. '+b[1]+' '+b[0];tone(700+act.seq[k]*90,700+act.seq[k]*90,.12,.04)}
  if(act.t-.5>=3.2){act.shown=4;el.className='bgShow plate';el.textContent='Your turn: 4 bangles';panel.querySelectorAll('.bgPick').forEach(b=>b.disabled=false)}}
 if(act&&['chai','meet'].includes(act.id)){
 act.t+=dt;act.pos=50+Math.sin(act.t*2.45-Math.PI/2)*47;
 const el=panel.querySelector('.needle');if(el)el.style.left=act.pos+'%'
 }
 if(act?.id==='sunset'&&act.staying){act.t+=dt;$('sunFill').style.width=clamp(act.t/5,0,1)*100+'%';if(act.t>=5)completeSecret('sunset','The sun dipped behind the Aravallis. Worth it.')}
 if(g.life>g.nextBird||!g.nextBird){tone(1480,1900,.135,.012);tone(1800,1430,.18,.017,.18);g.nextBird=g.life+6+Math.random()*5}
 if(g.life>g.nextHorn||!g.nextHorn){tone(320,318,.19,.022);tone(413,409,.22,.016,.1);g.nextHorn=g.life+13+Math.random()*8}
 if(g.tab==='camera')updateFinder()
}
function frame(now){
 const raw=(now-last)/1000;let dt=clamp(raw,0,.085);last=now;
 if(!paused&&!document.hidden){
 if(mode==='intro'||mode==='city'){
 resize();if(mode==='intro'){
 g.intro+=dt;station();
 if(!g.arrived&&g.intro>=4.82){g.arrived=true;moment('arrival');person('Reached?')}
 if(g.intro>g.exitTime+3.05)leaveStation()
 }else{live(dt);if(mode==='city')city()}
 if((mode==='city'||mode==='intro')&&(!g.hudAt||now-g.hudAt>85)){updateHud();g.hudAt=now}
 // The ending keeps real time even when frames are slow, so it lasts 30 to 40 seconds.
 }else if(mode==='departure'){resize();drawDeparture(clamp(raw,0,.15))}
 else if(mode==='ending')typeTime(clamp(raw,0,.5))
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame);

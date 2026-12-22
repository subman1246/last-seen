'use strict';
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
 rewind:'M12 6 3 12l9 6zm9 0-9 6 9 6z'
};
function icon(n){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'}
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const asset=n=>'assets/'+n+'.webp';
const art={};
const artList='cover girl platform train walk city evening calm worried angry relieved maze pigeon wrongtrain autos auto scooter uncle aunty books lake roof mural stepwell chai breakfast rickshaw palace'.split(' ');
for(const name of artList){const img=new Image();img.src=asset(name);art[name]=img}
const bg=n=>'url("'+asset(n)+'")';
$('home').style.backgroundImage=bg('cover');$('ending').style.backgroundImage=bg('evening');document.querySelector('.girl').style.backgroundImage=bg('girl');
const canvas=$('world'),ctx=canvas.getContext('2d'), clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function esc(s){return String(s).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';')}
function fmt(m){const t=Math.floor(m);return (Math.floor(t/60)%12||12)+':'+String(t%60).padStart(2,'0')+(t>=720?' PM':' AM')}
function read(k){try{return localStorage.getItem('reach.'+k)}catch{return null}}
function write(k,v){try{localStorage.setItem('reach.'+k,v)}catch{}}
let mode='home',g,paused=false,sound=true,act=null,held=new Set(),ac,beat=0,last=performance.now(),W,H,camera,toastTimer,replay=null;
function tone(from,to,len,volume=.05,delay=0,wave='sine'){
 if(!sound||!ac||paused||document.hidden)return;
 const t=ac.currentTime+delay,o=ac.createOscillator(),v=ac.createGain();
 o.type=wave;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+len);
 v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(volume,t+.025);v.gain.exponentialRampToValueAtTime(.0001,t+len);
 o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+len+.02);
}
function audio(){try{if(!ac)ac=new AudioContext();if(ac.state==='suspended')ac.resume()}catch{}}
function buzz(){tone(123,97,.21,.062,0,'triangle');tone(138,108,.23,.067,.25,'triangle');tone(819,815,.36,.037,.12);tone(1100,1050,.44,.04,.23);$('phone').animate([{translate:'0'},{translate:'-4px'},{translate:'3px'},{translate:'0'}],{duration:120,iterations:3})}
function happy(){[440,554,659].forEach((n,i)=>tone(n,n,.37,.053,i*.075))}
function toast(s){clearTimeout(toastTimer);$('toast').textContent=s;toastTimer=setTimeout(()=>$('toast').textContent='',2500)}
function page(id){for(const n of ['home','play','ending'])$(n).hidden=n!==id;held.clear()}
$('sound').onclick=()=>{audio();sound=!sound;$('sound').innerHTML=icon(sound?'sound':'mute');if(sound)tone(470,660,.23)};
const gems=['chai','mural','books','stepwell','roof','lake'];
const places={
 station:[269,917,'Jaipur Junction','train','Get off the train'],
 chai:[377,974,'Chai stall','cup','Pour a cup of chai'],
 breakfast:[537,1093,'Kachori stall','food','Get breakfast'],
 auto:[768,1074,'Auto stand','auto','Find your auto'],
 market:[969,722,'Johari Bazaar','market','Pick a gift for Ma'],
 charge:[811,551,'Charging point','bolt','Charge your phone'],
 palace:[628,614,'Hawa Mahal','palace','Frame Hawa Mahal'],
 mural:[1093,704,'Peacock lane','camera'],
 books:[927,345,'Bookshop','camera'],
 stepwell:[187,735,'Stepwell','camera'],
 roof:[336,302,'Rooftop','camera'],
 lake:[1074,323,'Lakeside ghat','camera']
};
const stops=Object.fromEntries(Object.entries(places).map(([id,[x,y,name,ico,label]])=>[id,{id,x,y,name,ico,label}]));
const tasks=['palace','station','charge','chai','breakfast','auto','market'];
// Road events are sampled independently of the route. Only completed ones enter the diary.
const events={
 chai:{name:'Chai on the go',done:'Poured the chai',miss:'Spilt chai',seconds:8,cost:10,ico:'cup'},
 breakfast:{name:'The last kachori',done:'Had breakfast',miss:'Missed breakfast',seconds:14,cost:15,ico:'food'},
 auto:{name:'Your auto is here',done:'Matched the plate',miss:'Auto drove off',seconds:9,cost:20,ico:'auto'},
 market:{name:'A passing vendor',done:'A gift for Ma',miss:'Missed the vendor',seconds:15,cost:15,ico:'market'},
 charge:{name:'Borrow a power bank',done:'Charged the phone',miss:'Lost the charger',seconds:9,cost:10,ico:'bolt'},
 scooter:{name:'Scooter coming!',done:'Avoided a scooter',miss:'Stuck in traffic',seconds:6,cost:10,ico:'auto'}
};
function planTrip(){
 const food=pick(['chai','breakfast']),road=pick(['auto','scooter']),other=pick(['market','charge']);
 const spare=pick(Object.keys(events).filter(id=>![food,road,other].includes(id)));
 const order=shuffle([food,road,other,spare]);
 // Don't open two consecutive days with precisely the same encounter.
 if(order[0]===read('firstEvent'))[order[0],order[1]]=[order[1],order[0]];
 write('firstEvent',order[0]);return order
}
function strideUntilNext(){return 95+Math.random()*29}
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
function startEncounter(id){
 const info=events[id],path=g.path,goal=g.aim;
 g.deck=g.deck.filter(k=>k!==id);
 g.until=strideUntilNext();g.walk=false;
 clearTimeout(toastTimer);$('toast').textContent='';
 if(document.activeElement===$('draft'))$('draft').blur();
 openGame(id);
 Object.assign(act,{rush:true,limit:info.seconds,left:info.seconds,path,goal});
 panel.querySelector('.modalHead').innerHTML='<small>On the way &nbsp; / &nbsp; +'+info.cost+' min if missed</small><b id="rushCount"></b>';
 panel.querySelector('.modalHead').insertAdjacentHTML('afterend','<div id="rush"><i id="rushFill"></i></div>');
 panel.querySelector('.card').classList.add('rushCard');
 logDay();drawTimer();tone(410,760,.18,.06);tone(590,940,.14,.05,.12);
}
function resolveEncounter(won,message){
 const {id,path,goal}=act,info=events[id];
 g.history.push({id,won});g.lastEncounter=id;
 if(!won){g.clock+=info.cost;g.missedStops.add(id);message=info.miss+' · +'+info.cost+' min';tone(340,135,.38,.055)}
 closeCard();logDay();aim(goal);g.path=path;g.rest=1.35;
 if(won&&id==='auto'){
  if(!g.path.length){aim('palace');g.path=[...g.guide]}
  g.ride=true;g.rideLeft=76;g.rest=.6;tone(91,156,1.8,.045,0,'triangle')
 }
 toast(message);
 if(g.tab==='chat')thread();
 if(!won){
  const memo=note('I put the phone down. Then I picked it up to see if you had called.',id==='auto'?'autos':'maze');
  if(g.life-g.lastAI>5)requestMum('delay',memo)
 }else if(['breakfast','market'].includes(id))talkEvent(id);
 if(g.history.length===2&&!g.unread&&g.battery&&g.life>g.nextText-12)ping()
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
function next(){return g.done.has('palace')?'station':'palace'}
function aim(id){g.aim=id;g.guide=route(g,stops[id]);g.lastGuide={x:g.x,y:g.y}}
function go(id){if(mode!=='city'||act||g.ride)return;aim(id);g.path=[...g.guide];toast('Walking to '+stops[id].name)}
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
 let v=Math.min(dt*(g.ride?135:72),g.path.length?len:1000);
 const p={x:g.x+dx/len*v,y:g.y+dy/len*v},r=nearestRoad(p),d=dist(p,r),limit=23;
 if(d>limit){p.x=r.x+(p.x-r.x)*limit/d;p.y=r.y+(p.y-r.y)*limit/d}
 const moved=dist(g,p);g.walk=moved>.04;g.x=p.x;g.y=p.y;
 if(g.ride)g.rideLeft-=moved;else g.until-=moved;
 g.dir=Math.abs(dx)>=Math.abs(dy)?(dx<0?'left':'right'):(dy>0?'down':'up');if(g.walk)g.stride+=v;
 }
 if(g.ride&&(!g.path.length||g.rideLeft<=0)){
  g.ride=false;toast('Back on foot. Follow the teal trail.');talkEvent('ride');
 }else if(!g.ride&&!g.done.has('palace')&&g.deck.length&&g.until<=0&&g.battery>0){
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
function city(){
 const t=g.life,z=Math.max(W/616,H/505),cw=W/z,ch=H/z,ox=clamp(g.x-cw*.5,0,1254-cw),oy=clamp(g.y-ch*.59,0,1254-ch);
 camera={ox,oy,z};ctx.save();ctx.scale(z,z);ctx.translate(-ox,-oy);
 picture('city',0,0,1254,1254);
 if(!g.ride&&dist(g,stops[g.aim])>56){
 ctx.save();ctx.strokeStyle='#0d6058eb';ctx.lineWidth=4;ctx.setLineDash([1,10]);ctx.lineDashOffset=-t*14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(g.x,g.y);
 g.guide.forEach(p=>ctx.lineTo(p.x,p.y));ctx.stroke();ctx.restore()
 }
 for(const a of traffic){const p=trail(a.points,t*a.v+a.off);object(a.n,p.x,p.y,a.size,p.flip)}
 if(!g.done.has('auto'))object('auto',767,1061,57,true);
 for(const [sx,sy] of [[375,960],[563,933],[405,970]]){
 for(let i=0;i<3;i++){let f=(t*.52+i/3)%1;ctx.strokeStyle='rgba(255,255,238,'+(1-f)*.85+')';ctx.lineWidth=2+f*3;ctx.beginPath();ctx.moveTo(sx+i*3,sy-40*f);ctx.quadraticCurveTo(sx-5+Math.sin(t*3)*6,sy-40*f-10,sx+4,sy-40*f-17);ctx.stroke()}
 }
 const nearby=near();g.clicks=[];
 for(const p of Object.values(stops)){
 if(p.x<ox-16||p.x>ox+cw+16||p.y<oy-16||p.y>oy+ch+56)continue;
 let hot=g.aim===p.id,close=nearby===p,done=g.done.has(p.id)||g.photos.has(p.id);
 let y=p.y-(close?88:50)+(hot?2*Math.sin(t*3):0),x=clamp(p.x,ox+61,ox+cw-61);
 y=Math.max(y,oy+43);
 ctx.save();ctx.beginPath();ctx.arc(p.x,p.y,hot?15+2*Math.sin(t*4):9,0,Math.PI*2);ctx.fillStyle=hot?'#ffb34480':'#ffebae8c';ctx.fill();ctx.strokeStyle=hot?'#98411b':'#584531a8';ctx.lineWidth=1.5;ctx.stroke();
 ctx.beginPath();ctx.moveTo(x,y+10);ctx.lineTo(p.x,p.y-8);ctx.strokeStyle='#4d281ba6';ctx.setLineDash([3,3]);ctx.stroke();ctx.restore();
 if(!done||hot||close||p.id==='charge'||p.id==='station'){
 label(x,y,(done?'✓ ':'')+p.name,hot||close,clamp(14/z,9.6,14.5));
 g.clicks.push({x,y,p});
 }
 }
 if(g.ride)object('auto',g.x,g.y,72,g.dir==='left');
 else{const ht=68;ctx.save();ctx.shadowColor='#36201677';ctx.shadowBlur=2;
 sprite(g.x,g.y,ht,g.walk?g.dir:'down',g.walk?Math.floor(g.stride/11)%4:0);ctx.restore()}
 ctx.restore();
 birds(t);
 if(g.clock>1005){ctx.fillStyle='rgba(220,92,20,'+clamp((g.clock-1005)/1200,0,.12)+')';ctx.fillRect(0,0,W,H)}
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
 const goal=next(),heading=goal==='palace'?'Reach Hawa Mahal':'Catch the train';
 const rows=g.history.slice(-4).map(({id,won})=>'<div class="quest '+(won?'done':'lost')+'"><i>'+icon(won?'check':'clock')+'</i><span>'+(won?events[id].done:events[id].miss)+'</span></div>').join('');
 const current=act?.rush?'<div class="quest now"><i>'+icon(events[act.id].ico)+'</i><span>'+events[act.id].name+'</span></div>':'';
 const prompt=mode==='intro'?'Your first solo trip.':goal==='palace'?'Follow the teal trail or tap the postcard to walk.':'The last train leaves at 7:40.';
 journal.innerHTML='<button class="postcard" data-go="'+goal+'"><img alt="" src="'+asset(goal==='palace'?'palace':'platform')+'"><span>'+icon('pin')+heading+'</span></button><div class="dayLog">'+current+(rows||(!current?'<p>'+prompt+'</p>':''))+'</div>';
 $('count').textContent=gems.filter(k=>g.photos.has(k)).length+' / 6';
 $('photos').innerHTML=gems.map(n=>'<span title="'+stops[n].name+'" style="'+(g.photos.has(n)?'background-image:'+bg(n).replaceAll('"',"'"):'')+'">'+(g.photos.has(n)?'':icon('camera'))+'</span>').join('');
}
function updateHud(){
 const low=g.battery<15,clock=fmt(g.clock),power=Math.ceil(g.battery)+'%',w=Math.floor(g.worry);
 $('clock').textContent=clock;$('wallet').textContent='₹'+g.cash;$('battery').textContent=power;
 $('power').classList.toggle('low',low);$('miniTime').textContent=clock;$('miniPower').textContent=power;
 $('worryNum').textContent=w+'%';$('meter').firstElementChild.style.width=w+'%';
 $('shade').style.opacity=clamp((w-20)/82,0,.89);
 const face=$('mface');if(face)face.style.backgroundImage=bg(w>=78?'angry':w>=37?'worried':g.goodUntil>g.life?'relieved':'calm');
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
 else if(p?.id==='station'&&!g.done.has('palace'))hint=icon('pin')+' Follow the trail to Hawa Mahal';
 else if(p){hint='<kbd>E</kbd> '+(p.id==='station'?'Train home':p.id==='palace'?'Hawa Mahal':p.name);active=true}
 else hint=icon('pin')+stops[g.aim].name+' · '+Math.ceil(dist(g,stops[g.aim])*.6)+' m'
 }
 if(g.hint!==hint){$('hint').innerHTML=hint;g.hint=hint;$('hint').className=!hint?'empty':active?'active':''}
}
function person(text,me=false,photo=null){
 g.messages.push({text,me,photo,time:fmt(g.clock),at:g.life});
 if(!me){if(!g.unread)g.since=g.life;g.unread++;buzz()}
 if(g.tab==='chat')thread();dock();
}
function thread(){
 const th=$('thread');if(!th)return;
 th.innerHTML='<span class="daytag">Today</span>'+g.messages.map(m=>'<div class="bubble '+(m.me?'me':'')+'">'+(m.photo?'<img src="'+asset(m.photo)+'" alt="Photo of '+stops[m.photo].name+'">':'')+esc(m.text)+'<time>'+m.time+(m.me?' ✓✓':'')+'</time></div>').join('');
 th.scrollTop=th.scrollHeight;
 $('quick').textContent=quickText();
 $('instruction').textContent=mode==='intro'&&!g.reached?'Press Space to send':g.unread?'Space · Quick reply':'';
}
function quickText(){
 if(!g.reached)return 'Reached, Ma! I’m safe.';
 if(g.ride)return 'In the auto. I checked the plate.';
 if(g.done.has('palace'))return 'Heading back now, Ma.';
 if(g.lastEncounter==='market'&&g.gift)return 'Got you a little something!';
 if(g.lastEncounter==='auto'&&g.done.has('auto'))return 'Got out of the auto safely.';
 if(g.lastEncounter==='breakfast'&&g.done.has('breakfast'))return 'I ate, Ma. Kachori!';
 if(g.lastEncounter==='chai'&&g.done.has('chai'))return 'Just stopped for chai.';
 if(g.lastEncounter==='charge'&&g.done.has('charge'))return 'Found a charger!';
 return 'All good, Ma. I’m exploring.';
}
function dock(){
 all('[data-tab]').forEach(btn=>{
 btn.classList.toggle('selected',btn.dataset.tab===g.tab);
 btn.classList.toggle('unread',btn.dataset.tab==='chat'&&g.unread>0);
 btn.classList.toggle('saving',btn.dataset.tab==='save'&&g.saver)
 })
}
function openTab(name){
 if(paused||!['city','intro'].includes(mode))return;
 if(mode==='intro'&&name!=='chat'){toast('Wait for Mum’s message first.');return}
 if(!g.battery&&name!=='map'){flat();return}
 g.tab=name;dock();
 if(name==='chat'){
 app.innerHTML='<div class="contact"><span id="mface" class="avatar"></span><div><h3>Mum</h3><small>At home</small></div></div><div id="thread" class="thread" aria-live="polite"></div><div class="reply"><div id="instruction" class="prompt"></div><button id="quick"></button><form id="compose"><input id="draft" aria-label="Type a message to Mum" placeholder="Message Mum…" maxlength="120" autocomplete="off"><button aria-label="Send message">'+icon('send')+'</button></form></div>';
 $('draft').value=g.draft||'';$('draft').oninput=e=>g.draft=e.target.value;
 $('compose').onsubmit=e=>{e.preventDefault();reply()};$('quick').onclick=()=>reply(quickText());thread()
 }else if(name==='map'){
 app.innerHTML='<div class="contact">'+icon('map')+'<h3>Jaipur</h3></div><div class="phonePanel"><div id="miniMap"><img src="'+asset('city')+'" alt="Jaipur map"><i id="dot"></i><i id="goal"></i></div><p>Blue is you. Tap a stop to walk there.</p>'+[...tasks,...gems.slice(1)].map(k=>'<button class="choice" data-go="'+k+'"><b>'+(g.done.has(k)||g.photos.has(k)?'✓':'›')+'</b>'+stops[k].name+'</button>').join('')+'</div>';
 $('miniMap').onclick=e=>{const [x,y]=canvasPoint(e,$('miniMap'));go(closest({x:x*1254,y:y*1254},Object.values(stops)).id)}
 }else if(name==='camera'){
 const p=photoSpot();
 app.innerHTML='<div class="contact">'+icon('camera')+'<h3>Camera</h3></div><div class="phonePanel" id="photoBody"><div id="finder"></div><button class="wide" data-action="snap">Take photo · 3%</button><button class="wide" data-action="album">My photos</button><p>Find six hidden views. Tap any place below to walk there.</p>'+gems.map(k=>'<button class="choice" data-go="'+k+'">'+stops[k].name+'<b>'+(g.photos.has(k)?'✓':'›')+'</b></button>').join('')+'</div>';updateFinder(true)
 }else{
 app.innerHTML='<div class="contact">'+icon('leaf')+'<h3>Battery</h3></div><div class="phonePanel"><h3>'+Math.ceil(g.battery)+'% left</h3><p>Battery saver halves background drain. Messages and photos still use power.</p><button class="wide" id="saver">'+(g.saver?'Turn saver off':'Turn saver on')+'</button><button class="wide" data-go="charge">Find a charger</button></div>';
 $('saver').onclick=()=>{g.saver=!g.saver;openTab('save');tone(435,655,.2)}
 }
 updateHud();
}
function flat(){g.tab='off';dock();app.innerHTML='<div class="phonePanel"><h3>Phone flat</h3><p>Mum can’t reach you. Follow the road to the charging point beside the palace.</p><button class="wide" data-go="charge">Walk to the charger</button></div>';if(mode==='city')aim('charge')}
function usePower(n){g.battery=Math.max(0,g.battery-n);if(!g.battery&&g.tab!=='off')flat()}
function photoSpot(){return closest(g,[...gems,'palace'].map(k=>stops[k]))}
function updateFinder(force=false){
 if(!$('finder'))return;const p=photoSpot(),id=dist(g,p)<62?p.id:'';
 if(!force&&g.finder===id)return;g.finder=id;
 $('finder').innerHTML=id?'<img alt="Viewfinder" src="'+asset(id)+'"><p>'+p.name+'</p>':'<p>Walk closer to a photo spot.</p>';
}
function reply(text){
 if(paused||!g||!['intro','city'].includes(mode))return;
 if(mode==='intro'&&(g.intro<4.82||g.reached))return;
 if(g.battery<=0){flat();return}
 if(g.tab!=='chat')openTab('chat');
 const content=text||g.draft.trim()||quickText();
 if(g.life-g.lastReply<1.2)return;
 const wait=g.unread?g.life-g.since:0;
 if(g.unread||g.messages.at(-1)?.text!==content){
 g.silence=Math.max(wait,g.silence);g.lastReply=g.life;g.draft='';$('draft').value='';$('draft').blur();
 g.worry=Math.max(3,g.worry-(g.unread?32:7));g.unread=0;g.goodUntil=g.life+6;
 g.reached=true;person(content,true);tone(510,820,.16);usePower(1);g.nextText=Math.max(g.nextText,g.life+13);
 if(mode==='intro'){g.exitTime=g.intro+.35;g.done.add('station');logDay();aim('palace');g.firstReply=content}
 else if(g.messages.length<36&&g.life-g.lastAI>11)requestMum('reply');
 }else toast('You just sent that. Give Ma a moment.')
}
function note(t,kind){
 const draft={time:fmt(g.clock),kind,text:t,unread:g.unread,worry:Math.round(g.worry),last:g.messages.filter(m=>m.me).at(-1)?.text||'',lastTime:g.messages.filter(m=>m.me).at(-1)?.time||'',lastFrom:g.messages.filter(m=>!m.me).at(-1)?.text||'',at:g.life};
 g.memories.push(draft);return draft
}
const fallbacks=[
 'How is Jaipur, beta?', 'Is it very hot there?', 'Send me one picture when you can?', 'Is it crowded there?', 'Have you checked your battery?', 'I saved some dinner for you.', 'Did you get a seat?', 'I’m keeping the light on.'
];
function ping(){
 const timeout=g.unread&&g.life-g.since>27;
 const line=timeout?['One dot is enough, beta.','Call when you can?','Just checking. You okay?'][g.pings%3]:
 g.pending||(!g.done.has('breakfast')&&g.pings===0?fallbacks[0]:fallbacks[(g.pings+2)%fallbacks.length]);
 g.pending='';person(line);g.pings++;g.nextText=g.life+22+Math.random()*8;
 if(timeout)note('I keep checking the clock. Did the station swallow you up?',g.done.has('auto')?'pigeon':'maze')
}
function talkEvent(event){
 const drafts={
 breakfast:['I was about to ask if you ate. Then I remembered you packed your own bag.','maze'],
 ride:['I almost asked for the driver’s number. You already know what to check.','autos'],
 market:['I saw a yellow kurta today. I still buy things in your size first.','pigeon'],
 palace:['I wanted to be there when you saw it for the first time.','wrongtrain']
 };
 const [line,kind]=drafts[event],memo=note(line,kind);
 if(g.unread)g.silence=Math.max(g.silence,g.life-g.since);
 const instant={breakfast:'Had something to eat, beta?',ride:'Got there okay?',market:'Did you find anything nice?',palace:'Are you heading back soon?'};
 if(!g.unread&&g.battery){
  if(g.ai&&g.online&&!g.offline&&g.calls<8){
   g.pending=instant[event];g.nextText=g.life+5
  }else{person(g.pending||instant[event]);g.pending='';g.nextText=g.life+22}
 }
 requestMum(event,memo)
}
async function requestMum(event,memo){
 if(!g.online||g.calls>=8||(g.calls>=4&&!memo)||location.protocol==='file:')return;
 const owner=g;g.calls++;g.lastAI=g.life;const index=g.calls;
 const payload={event,lastVisit:g.lastVisit,missed:[...g.missedStops],shared:g.shared,choices:[...g.done],photos:[...g.photos],worry:Math.round(g.worry),silentFor:Math.floor(g.unread?g.life-g.since:g.silence),battery:Math.ceil(g.battery),gift:g.gift,replies:g.messages.slice(-9).map(m=>[m.me?'daughter':'mum',m.text])};
 try{
 const r=await fetch('./api/mum',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:AbortSignal.timeout(9800)});
 if(g!==owner)return;if(!r.ok){if([404,503].includes(r.status))g.online=false;throw Error('Offline')}
 const data=await r.json();if(g!==owner||!data.message||!data.draft||!['maze','pigeon','autos','wrongtrain'].includes(data.dream))throw Error('Story shape');
 g.ai=true;g.provider=data.provider==='gemini'?'Gemini':'AI gateway';g.offline=false;
 if(index>=g.lastResponse){
 g.lastResponse=index;g.pending=data.message;
 if(!g.wish&&!g.done.has('palace')&&gems.includes(data.wish)&&!g.photos.has(data.wish))setWish(data.wish);
 if(!g.unread&&mode==='city')g.nextText=Math.min(g.nextText,g.life+(event==='arrival'?3:1.75))
 }
 if(memo){memo.text=data.draft;memo.kind=data.dream;memo.generated=true}
 }catch{if(g===owner&&index>=g.lastResponse)g.offline=true}
 finally{if(g===owner&&paused&&$('aiStatus'))$('aiStatus').textContent=aiStatus()}
}
function aiStatus(){
 if(location.protocol==='file:'||!g.online)return 'Offline story';
 if(g.offline)return 'Offline story · AI unavailable';
 return g.ai?'Live AI connected · '+g.provider:g.calls?'Waiting for AI':'AI starts after your first reply'
}
function setWish(id){
 g.wish=id;
 const btn=$('wish');btn.hidden=false;btn.dataset.go=id;btn.textContent='Ma would love a photo · '+stops[id].name+' ›'
}
function begin(){
 $('wish').hidden=true;$('wish').disabled=false;
 audio();paused=false;act=null;mode='intro';page('play');$('paused').hidden=true;$('activity').hidden=true;$('toast').textContent='';
 g={deck:planTrip(),until:strideUntilNext(),rest:0,history:[],missedStops:new Set(),intro:0,life:0,clock:540,cash:250,battery:41,worry:13,reached:false,exitTime:Infinity,since:0,unread:0,pings:0,nextText:20,lastReply:-20,lastAI:-30,online:true,calls:0,lastResponse:0,ai:false,silence:0,
 x:269,y:917,dir:'down',stride:0,path:[],walk:false,ride:false,aim:'station',guide:[],clicks:[],draft:'',messages:[],memories:[],photos:new Set(),done:new Set(),gift:'',saver:false,tab:'chat',goodUntil:-1,arrived:false};
 try{const prev=JSON.parse(read('lastDay'));if(prev)g.lastVisit=prev.gift||'A previous trip to Jaipur'}catch{}
 logDay();openTab('chat');resize();beat=0;last=performance.now();
 tone(374,360,1.3,.045);tone(458,448,1.28,.035);
 for(let i=0;i<12;i++)tone(85,42,.22,.092-i*.005,i*.22,'triangle');
}
$('start').onclick=begin;
function leaveStation(){
 mode='city';aim('palace');logDay();g.nextText=g.life+10;g.lastGuide=null;
 note('I nearly got on that train with you. Did you see me wave?','maze');
 requestMum('arrival',g.memories[0]);toast('Walk with WASD or tap a place. Follow the teal trail.');
}
function pause(){
 if(!['city','intro'].includes(mode))return;
 held.clear();paused=!paused;$('paused').hidden=!paused;last=performance.now();
 if(!paused)return;
 $('paused').innerHTML='<div class="card"><small>Level 01 · Jaipur</small><h2>A little breather</h2><p>Follow the teal trail or tap your destination to walk. Press E at a stop. Keep Mum updated and catch the 7:40 train.</p><button class="wide" data-action="resume">Keep exploring</button><button class="wide" data-action="restart">Restart the day</button><button class="wide" data-action="home">Title screen</button><h3>02 &nbsp; Bazaar at Dusk · Locked</h3><h3>03 &nbsp; Last Train · Night, bad network · Locked</h3><div class="status" id="aiStatus">'+aiStatus()+'</div></div>'
}
$('pause').onclick=pause;
const panel=$('activity');
function closeCard(){panel.hidden=true;act=null;held.clear();canvas.focus()}
function card(id,title,html,sub='First Yes · Jaipur'){
 held.clear();g.path=[];act={id,t:0,pos:0};panel.hidden=false;panel.innerHTML='<div class="card"><div class="modalHead"><small>'+sub+'</small><button aria-label="Close" data-action="close">'+icon('x')+'</button></div><h2>'+title+'</h2>'+html+'<div class="feedback" role="status" id="feedback"></div></div>';
}
function fail(txt){if($('feedback'))$('feedback').textContent=txt;tone(200,103,.22,.04)}
function wide(action,txt){return '<button class="wide" data-action="'+action+'">'+txt+'</button>'}
function scene(n){return '<img class="scene" src="'+asset(n)+'" alt="">'} 
function bar(a,b){return '<div class="balance"><i class="zone" style="left:'+a+'%;width:'+(b-a)+'%"></i><i class="needle"></i></div>'}
function finishTask(id,price,minutes,message){
 g.cash-=price;g.clock+=minutes;g.done.add(id);happy();
 if(act?.rush)return resolveEncounter(true,message);
 closeCard();logDay();aim(next());toast(message);if(g.tab==='chat')thread();
 if(id==='palace')talkEvent(id);
}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function interact(p){
 if(act||paused||g.ride||mode!=='city')return;
 p=p||near();if(!p){go(g.aim);return}
 const id=p.id;
 if(id==='station'){
 if(!g.done.has('palace')){go('palace');return}
 return headHome()
 }
 if(id==='charge'){g.deck=g.deck.filter(k=>k!=='charge');return openGame(id)}
 if(gems.includes(id)&&(id!=='chai'||g.done.has(id)||g.missedStops.has(id)))return cameraGame(id);
 if(id==='palace')return g.done.has(id)?headHome():cameraGame(id);
 if(g.done.has(id)||g.missedStops.has(id)){toast('Back on the road. Hawa Mahal is waiting.');aim(next());return}
 startEncounter(id)
}
function openGame(id){
 if(id==='charge'){
 const urgent=g.battery>0&&near()?.id!=='charge';
 card(id,urgent?'A power bank, quick!':'A little more battery','<div class="powerPlug">'+icon('bolt')+'<b>'+Math.ceil(g.battery)+'%</b></div><p>'+(urgent?'A student lends you her power bank.':'The shopkeeper has a spare cable.')+' Tap the letters in order to charge.</p><div id="sequence" class="plate"></div><div class="flex">'+['A','B','C'].map(c=>'<button data-action="wire" data-v="'+c+'">'+c+'</button>').join('')+'</div>','Charging point · Free');
 act.seq=shuffle(['A','B','C']);act.idx=0;$('sequence').textContent=act.seq.join('  →  ');return
 }
 if(id==='scooter'){
 const side=pick(['left','right']);
 card(id,'Scooter coming!','<div class="scooterLane '+side+'"><img alt="Approaching scooter" src="'+asset('scooter')+'"></div><p>Quick, move to the clear side of the street.</p><div class="flex"><button data-action="dodge" data-v="left">← Left</button><button data-action="dodge" data-v="right">Right →</button></div>');
 act.safe=side==='left'?'right':'left';tone(275,308,.27,.09);return
 }
 if(id==='chai'){
 card(id,'Just the right pour',scene('chai')+'<p>Press E when the line hits green. Don’t spill the chai!</p>'+bar(40,65)+wide('pour','Pour chai · ₹15 &nbsp; [E]'),'Chai stall · 5 min')
 }else if(id==='breakfast'){
 const total=pick([35,45,50,55]),choices=[5,10,20,50];
 card(id,'The last kachori!',scene('breakfast')+'<p>The queue is moving. Pay exactly ₹'+total+' with the coins and notes below.</p><div class="plate" id="paid">₹0 / ₹'+total+'</div><div class="flex">'+choices.map(c=>'<button data-action="coin" data-v="'+c+'">₹'+c+'</button>').join('')+'</div><button class="quiet" data-action="resetCash">Start over</button>','Breakfast counter · 8 min');act.total=total;act.paid=0;
 }else if(id==='auto'){
 let plate=pick(['4831','7623','1386','8249']),plates=shuffle([plate,plate[0]+plate[2]+plate[1]+plate[3],plate.slice(0,2)+plate[3]+plate[2]]);
 card(id,'Which one is yours?',scene('rickshaw')+'<p>Your ride is leaving. Match <b>RJ 14 · '+plate+'</b>. Check the plate before you get in.</p><div class="flex">'+plates.map(n=>'<button data-action="plate" data-v="'+n+'"><span class="plate">'+n+'</span></button>').join('')+'</div>','Auto stand · ₹60 / 10 min');act.plate=plate;
 }else if(id==='market'){
 const budget=pick([55,65,70]),goods=[['Bangles',30],['Scarf',40],['Marigolds',15],['Jhumkas',25]];
 card(id,'Something for Ma',scene('mural')+'<p>The vendor is packing up. Pick two gifts worth exactly ₹'+budget+'. </p><div class="flex">'+goods.map(([n,c],i)=>'<button data-action="buy" data-v="'+i+'">'+n+'<br>₹'+c+'</button>').join('')+'</div><div id="bill">₹0 / ₹'+budget+'</div>','Johari Bazaar · 8 min');act.goods=goods;act.cart=[];act.budget=budget
 }else if(id==='palace'){cameraGame(id)}
}
function cameraGame(id){
 if(!g.battery||g.battery<3){aim('charge');toast('Three per cent needed. Follow the trail to charge.');return}
 if(g.photos.has(id)){album(id);return}
 if(id==='chai'&&!g.done.has('chai')&&!g.missedStops.has('chai')){startEncounter('chai');return}
 card('photo',stops[id].name,'<p>Line up the white frame with the golden centre.</p><div class="frames"><img src="'+asset(id)+'"><div class="focus"></div><div class="lens"></div></div>'+wide('shutter','Take photo · 3% &nbsp; [E]'),id==='palace'?'The last stop':'Hidden gem');act.subject=id
}
function album(id){
 if(!g.photos.has(id)){
 card('album','Little things I saw','<p>Visit a hidden spot, then open the camera. Choose any photograph to share it with Mum.</p><div class="album">'+[...gems,...(g.photos.has('palace')?['palace']:[])].map(n=>'<button class="'+(g.photos.has(n)?'':'missing')+'" data-action="see" data-v="'+n+'"><img src="'+asset(n)+'">'+stops[n].name+'</button>').join('')+'</div>','My photos · '+g.photos.size+' collected');
 }else{
 card('see',stops[id].name,'<div class="frames"><img src="'+asset(id)+'"></div>'+wide('share','Send to Mum · 1%')+(id==='palace'?wide('return','Head home'):'')+'<button class="quiet" data-action="close">Keep exploring</button>','From my camera');act.subject=id
 }
}
function headHome(){
 const walk=near()?.id==='station'?0:25,when=g.clock+walk;
 card('home','The train home',scene('platform')+'<p>'+(walk?'The station is 25 minutes away.':'You’re at the station.')+' Your train leaves at 7:40 PM. '+(when<1180?'You can go now or explore a little longer.':'You may miss it. Mum will help you find a way home.')+'</p>'+wide('board','Head home · '+fmt(when))+'<button class="quiet" data-action="close">Keep exploring</button>','Jaipur Junction');act.minutes=walk
}
function share(){
 if(!g.battery){fail('Charge your phone first.');return}
 const id=act.subject;openTab('chat');person(id==='palace'?'Ma, look. I made it!':'Look what I found, Ma.',true,id);
 g.worry=Math.max(2,g.worry-27);g.unread=0;g.lastReply=g.life;g.goodUntil=g.life+7;g.shared=id;usePower(1);dock();
 if(id===g.wish&&!g.wishDone){
 g.wishDone=true;g.worry=0;$('wish').textContent='✓ Ma saved your photo';$('wish').disabled=true;
 person('This one is going on my lock screen. ♥');g.unread=0;dock();g.nextText=g.life+23
 }
 const memo=note('I zoomed in on your photo, hoping to see you in a reflection.',id==='palace'?'pigeon':'maze');
 requestMum('shared',memo);
 if(id==='palace')headHome();else closeCard();tone(435,855,.2);
}
function action(a,v,btn){
 if(a==='resume')return pause();
 if(a==='home'){mode='home';paused=false;$('paused').hidden=true;page('home');return}
 if(a==='restart')return begin();
 if(a==='rewind')return rewind();
 if(a==='skip')return finishRewind();
 if(a==='continue'){replay.t=12;return}
 if(paused||mode!=='city'||g.ride)return;
 if(a==='close')return act?.rush?pause():closeCard();
 if(a==='album'&&!act)return album();
 if(a==='snap'&&!act){let p=photoSpot();if(dist(g,p)<62)return cameraGame(p.id);return toast('Move closer to a photo spot.')}
 if(!act)return;
 switch(a){
 case 'dodge':
 if(v!==act.safe){resolveEncounter(false);break}
 finishTask('scooter',0,0,'Clear of the scooter!');break;
 case 'pour':
 if(act.pos<40||act.pos>65){fail('Spilled a little! Try the green band.');break}
 finishTask('chai',15,5,'Perfect chai! Enjoy it while it’s hot.');break;
 case 'coin':
 act.paid+=Number(v);tone(672,812,.1);
 if(act.paid>act.total){act.paid=0;fail('Too much. Start again.')}else $('feedback').textContent='';
 $('paid').textContent='₹'+act.paid+' / ₹'+act.total;
 if(act.paid===act.total)finishTask('breakfast',act.total,8,'Hot kachori, exact change!');break;
 case 'resetCash':act.paid=0;$('paid').textContent='₹0 / ₹'+act.total;break;
 case 'plate':
 if(v!==act.plate){fail('Different plate. Look closely at all four digits.');btn.disabled=true;btn.style.opacity='.4';break}
 finishTask('auto',60,10,'Correct plate. Off to the bazaar!');break;
 case 'buy':{
 const idx=Number(v);act.cart=act.cart.includes(idx)?act.cart.filter(n=>n!==idx):[...act.cart.slice(-1),idx];
 all('[data-action="buy"]').forEach(b=>b.classList.toggle('chosen',act.cart.includes(+b.dataset.v)));
 const total=act.cart.reduce((a,i)=>a+act.goods[i][1],0);$('bill').textContent='₹'+total+' / ₹'+act.budget;
 $('feedback').textContent='';
 if(act.cart.length===2&&total===act.budget){g.gift=act.cart.map(n=>act.goods[n][0]).join(' and ');finishTask('market',total,8,'Wrapped for Ma.')}
 else if(act.cart.length===2)fail('Pick another pair for exactly ₹'+act.budget+'.');break}
 case 'wire':
 if(act.seq[act.idx]!==v){act.idx=0;all('[data-action=wire]').forEach(b=>b.classList.remove('chosen'));fail('Try the sequence again.');break}
 btn.classList.add('chosen');tone(451+120*act.idx,490+120*act.idx,.18);act.idx++;$('feedback').textContent='';
 if(act.idx===3){g.battery=Math.min(100,g.battery+48);finishTask('charge',0,act.rush?5:20,'Charged to '+Math.ceil(g.battery)+'%.');openTab('chat')}break;
 case 'shutter':{
 if(Math.abs(act.pos-50)>7){fail('Almost. Wait until the white frame turns green.');break}
 if(g.battery<3){closeCard();toast('Time to recharge.');aim('charge');break}
 const k=act.subject;g.photos.add(k);usePower(3);g.clock+=5;
 if(k==='palace')finishTask(k,0,10,'You made it to Hawa Mahal.');else{logDay();happy()}
 panel.animate([{opacity:.25},{opacity:1}],{duration:260});album(k);break}
 case 'see': if(g.photos.has(v))album(v);else{closeCard();go(v)}break;
 case 'share':share();break;
 case 'return':headHome();break;
 case 'board':g.clock+=act.minutes;endDay(g.clock>=1180);break;
 }
}
$('collection').onclick=()=>action('album');$('photos').onclick=()=>action('album');
document.addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;
 const d=t.dataset;
 if(d.go&&!paused)go(d.go);
 if(d.tab)openTab(d.tab);if(d.key)key(d.key);if(d.action)action(d.action,d.v,t)
});
$('hint').onclick=()=>{if(mode==='intro')reply();else if(!act)interact()};
function key(k){
 if(mode==='home'){if(k==='Enter')begin();return}
 if(mode==='ending'){if(k===' '||k==='Enter'){if($('rewind'))rewind();else if(replay)replay.t=12}return}
 if(k==='Escape'){if(act&&!act.rush&&!paused)closeCard();else pause();return}
 if(paused)return;
 if(k===' '){reply();return}
 if(act?.id==='scooter'&&['ArrowLeft','ArrowRight','a','d'].includes(k)){action('dodge',['ArrowLeft','a'].includes(k)?'left':'right');return}
 if(['1','2','3'].includes(k)){openTab(['','chat','map','camera'][+k]);return}
 if(k==='e'){if(act){if(act.id==='chai')action('pour');if(act?.id==='photo')action('shutter')}else interact();return}
 if(!act&&!g.ride)held.add(k)
}
const normal=e=>e.key.length===1?e.key.toLowerCase():e.key;
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.target.tagName==='INPUT'){if(e.key==='Escape')e.target.blur();return}
 const k=normal(e);if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d','e','1','2','3','Escape','Enter'].includes(k)){
 if(k==='Enter'&&e.target.tagName==='BUTTON')return;
 e.preventDefault();if(!e.repeat)key(k)
 }
});
window.addEventListener('keyup',e=>held.delete(normal(e)));
window.addEventListener('blur',()=>held.clear());document.addEventListener('visibilitychange',()=>{held.clear();last=performance.now();if(document.hidden&&!paused&&['intro','city'].includes(mode))pause()});

function endDay(missed){
 mode='ending';held.clear();act=null;g.missed=missed;replay=null;page('ending');
 const sent=g.battery>=1;
 g.lastWords=missed?'Ma, I missed it. Can we work out a way home?':'On the train, Ma. ♥';
 if(sent)g.messages.push({me:true,time:fmt(g.clock),text:g.lastWords});
 const late=g.unread?g.life-g.since:0;g.silence=Math.max(g.silence,late);
 g.sent=sent;
 const prior=read('lastDay');
 write('lastDay',JSON.stringify({gift:g.gift,sent,missed,photos:g.photos.size}));
 $('ending').innerHTML='<div class="endbox"><div class="edition">'+icon('train')+(missed?'Jaipur Junction':'On the way home')+'</div><h2>'+(missed?'The train pulled away.':sent?'You made it.':'Your screen went dark.')+'</h2><p>'+(missed?'The platform emptied. One person would pick up on the first ring.':sent?'You put your phone away.<br>Ma had been holding hers all day.':'You knew you were safe.<br>She didn’t know that yet.')+'</p><button class="wide" id="rewind" data-action="rewind">'+icon('rewind')+'Open Mum’s phone</button></div>';
 tone(329,328,1.8,.05);tone(440,435,1.8,.04,.38);tone(510,495,1.4,.028,.82)
}
function rewind(){
 const m=g.memories,high=g.silence>25||g.worry>50;
 const first=m[0]||{kind:'maze',time:'9:02 AM',last:g.firstReply,lastTime:'9:02 AM',text:'I walked beside your window until the platform ran out.'};
 const inner=m.slice(1,-1);
 const middle=inner.find(v=>v.generated&&v.unread>0)||inner.find(v=>v.generated)||inner.find(v=>v.unread>0)||inner[Math.floor(inner.length/2)]||first;
 const late=m.at(-1)||first;
 const scenes=[{...first},{...middle},{...late}];
 if(!first.generated)scenes[0].text='I walked beside your window until the platform ran out.';
 if(!middle.generated||middle===first)scenes[1].text=high?'I know you’re busy. Just send me a dot.':middle!==first?middle.text:'I made two cups of tea again. Yours is still here.';
 if(g.missed||!late.generated||late===middle)scenes[2].text=g.missed?'My first trip alone, I missed mine too.':g.shared?'I zoomed in on your photo, hoping to see you in a reflection.':high?'I didn’t want my fear to be the reason you came home early.':'I used to hold your hand to cross the street. Today I let you go.';
 if(middle===first)scenes[1].kind='pigeon';if(late===middle)scenes[2].kind='wrongtrain';
 replay={i:0,t:0,scenes};showDraft()
}
function showDraft(){
 const r=replay.scenes[replay.i];
 $('ending').innerHTML='<div class="endbox"><div class="rewindPhone"><div class="contact"><span class="avatar girl" id="smallGirl"></span><div><h3>Mum’s phone</h3><small>Her side of today &nbsp; · &nbsp; '+(replay.i+1)+' / 3</small></div></div><div class="replayThread"><span class="daytag">'+r.time+' · What she imagined</span><img class="memory" src="'+asset(r.kind)+'" alt="One of Mum’s daydreams"><div class="bubble">'+esc(r.last||'Reached, Ma!')+'<time>'+esc(r.lastTime||r.time)+'</time></div><div class="draft"><small id="typedStatus">Typing…</small><p id="typed"></p></div></div><div class="line"><i id="progress"></i></div></div><button class="quiet" data-action="continue">Next memory ›</button></div>';
 $('smallGirl').style.backgroundImage=bg('girl');tone([329,294,261][replay.i],220,1.65,.044);tone(392,390,2.8,.028,.29)
}
function typeTime(dt){
 if(!replay)return;replay.t+=dt;
 const t=replay.t,r=replay.scenes[replay.i],txt=Array.from(r.text);
 const speed=Math.min(4.4,txt.length*.053),hold=speed+2.65,finish=hold+2.2;
 const n=Math.floor(txt.length*clamp(Math.min((t-.52)/speed,1-(t-hold)/1.46),0,1));
 if(replay.n!==n){if(n&&n%4===0)tone(t>hold?225:510,178,.047,.009);
 $('typed').textContent=txt.slice(0,n).join('');replay.n=n}
 $('typedStatus').textContent=t>hold+1.42?'Deleted · Never sent':t>hold?'Erasing…':t>speed+.52?'Unsent':'Typing…';
 $('progress').style.width=100*clamp(t/finish,0,1)+'%';
 if(t>=finish){replay.i++;replay.t=0;if(replay.i<3)showDraft();else finishRewind()}
}
function finishRewind(){
 replay=null;const count=gems.filter(n=>g.photos.has(n)).length;
 $('ending').innerHTML='<div class="endbox"><div class="edition">Home &nbsp; · &nbsp; '+(g.missed?'A little later':'7:40 PM')+'</div><h2>'+(g.sent?'“'+esc(g.lastWords)+'”':'A call from a borrowed phone.')+'</h2><p>'+(g.missed?'“Stay near the ticket counter, beta. We’ll figure it out together.”':g.sent?'“Good. I’ve kept your roti warm.”':'“Ma, it’s me. My battery died.”<br>“I know your voice, silly.”')+'</p><div class="quiet" style="text-decoration:none">'+count+' of 6 hidden gems &nbsp; · &nbsp; '+g.messages.filter(m=>m.me).length+' messages sent</div>'+wide('restart','Play First Yes again')+'<button class="quiet" data-action="rewind">Read her drafts again</button><button class="quiet" data-action="home">Back to the station</button></div>';
 tone(392,392,1.6,.045);tone(494,490,1.7,.035,.24);tone(587,587,2,.04,.52)
}
function live(dt){
 g.life+=dt;g.clock+=dt*1.57;
 if(g.life>18&&!g.done.has('palace')&&!g.wish)setWish(pick(['mural','stepwell','books','roof','lake'].filter(k=>!g.photos.has(k)))||'chai');
 if(g.clock>=1180){g.clock=1180;endDay(true);return}
 if(g.battery>0){
 usePower((g.saver?.044:.09)*dt);
 if(g.life>=g.nextText&&g.battery){
 if(g.lastVisit&&!g.pings&&!g.pending)g.pending='Remember your last Jaipur trip? Bring me a new story today.';
 ping()
 }
 }
 if(g.unread||g.battery===0)g.worry=clamp(g.worry+dt*(g.battery===0?1.6:1.03+Math.min(g.unread,4)*.24),0,100);
 if(g.worry>29&&g.life>=beat){
 const v=.028+g.worry*.0012;tone(83,40,.24,v);tone(73,36,.23,v*.72,.19);beat=g.life+1.2-g.worry*.005
 }
 if(!act)step(dt);
 else if(act.rush){
  act.left-=dt;
  if(act.left<=0)resolveEncounter(false);
  else drawTimer()
 }
 if(act&&['chai','photo'].includes(act.id)){
 act.t+=dt;act.pos=50+Math.sin(act.t*(act.id==='chai'?2.45:1.73)-Math.PI/2)*(act.id==='chai'?47:33);
 const el=panel.querySelector('.needle,.lens');el.style.left=act.pos+'%';if(act.id==='photo')el.style.borderColor=Math.abs(act.pos-50)<7?'#73ffad':'#fff'
 }
 if(g.life>g.nextBird||!g.nextBird){tone(1480,1900,.135,.012);tone(1800,1430,.18,.017,.18);g.nextBird=g.life+6+Math.random()*5}
 if(g.life>g.nextHorn||!g.nextHorn){tone(320,318,.19,.022);tone(413,409,.22,.016,.1);g.nextHorn=g.life+13+Math.random()*8}
 if(g.tab==='camera')updateFinder()
}
function frame(now){
 let dt=clamp((now-last)/1000,0,.085);last=now;
 if(!paused&&!document.hidden){
 if(mode==='intro'||mode==='city'){
 resize();if(mode==='intro'){
 g.intro+=dt;station();
 if(!g.arrived&&g.intro>=4.82){g.arrived=true;person('Reached?')}
 if(g.intro>g.exitTime+3.05)leaveStation()
 }else{live(dt);if(mode==='city')city()}
 if(!g.hudAt||now-g.hudAt>85){updateHud();g.hudAt=now}
 }else if(mode==='ending')typeTime(dt)
 }
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame);

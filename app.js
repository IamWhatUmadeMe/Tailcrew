'use strict';
// Fehler merken, damit der Selbsttest sie zeigen kann
(function(){function n(m,s){try{var l=JSON.parse(localStorage.getItem('nm_err')||'[]');m=String(m).slice(0,160);if(l[0]&&l[0].m===m)return;l.unshift({m:m,s:String(s||'').slice(0,120),v:VERSION,t:new Date().toISOString().slice(0,16)});localStorage.setItem('nm_err',JSON.stringify(l.slice(0,8)));}catch(e){}}window.addEventListener('error',function(e){if(e.message)n(e.message,(e.filename||'').split('/').pop()+':'+e.lineno+':'+e.colno);});window.addEventListener('unhandledrejection',function(e){n(e.reason&&e.reason.message||e.reason,'Promise');});})();
var VERSION='2.0.1',$=function(i){return document.getElementById(i);};
var Z=14,N=Math.pow(2,Z),EARTH=40075016.686,DEG=Math.PI/180;
var THEMES={
 amber:{n:_t('Cockpit'),sky:'#0a0d18',hor:'#6b3d18',bg:'#0c0a08',ink:'#fff0dd',dim:'#a8937d',acc:'#ff9a2e',panel:'#1b1612',line:'#30271f',land:'#14100d',water:'#12303c',green:'#1a2014',bld:'#231b15',bld3:'#3a2d22',edge:'#070504',big:'#ff9a2e',mid:'#f0cfa2',small:'#85705c',tiny:'#4a3d31',rail:'#463a30',goal:'#4fe0c0',zone:'#c79bff',trail:'#93d65c',fuel:'#a85a10'},
 neon:{n:_t('Neon'),sky:'#090926',hor:'#7a2468',bg:'#08081a',ink:'#f1f2ff',dim:'#9297c9',acc:'#ff4fa3',panel:'#15152f',line:'#282850',land:'#0e0e24',water:'#0f2a5c',green:'#102430',bld:'#1b1b3f',bld3:'#2e2e66',edge:'#04040c',big:'#ff4fa3',mid:'#5cdcff',small:'#5862b4',tiny:'#343a70',rail:'#33366a',goal:'#f7ff5c',zone:'#6dffb0',trail:'#b78bff',fuel:'#b0206a'},
 ice:{n:_t('Wei\u00df-Blau'),sky:'#0b1826',hor:'#3b6f92',bg:'#0b1015',ink:'#f3f8fc',dim:'#8ea3b2',acc:'#4bb6ff',panel:'#161f27',line:'#283641',land:'#121a21',water:'#0f4166',green:'#152a24',bld:'#1d2932',bld3:'#31424f',edge:'#05080b',big:'#4bb6ff',mid:'#eaf2f8',small:'#72889a',tiny:'#3d4e5c',rail:'#3c4c59',goal:'#ffd23d',zone:'#ff8fb1',trail:'#7fe08a',fuel:'#1f6fae'}};
var JAM='#ff4438',WORK='#ffb020',CLOSED='#d0244e';
var CLS={motorway:0,trunk:0,primary:1,secondary:1,tertiary:2,minor:2,busway:2,service:3,rail:4};
function load(k,d){try{var v=localStorage.getItem('nm_'+k);return v===null?d:JSON.parse(v);}catch(e){return d;}}
function store(k,v){try{localStorage.setItem('nm_'+k,JSON.stringify(v));}catch(e){}}
try{localStorage.removeItem('nm_tt');}catch(e){}
var S={bm:load('bm',load('bld',true)?'3':'0'),shg:load('shg',true),hab:load('hab',true),rd:load('rd','f'),sv:load('sv',false),st3:load('st3',true),rp:load('rp','fast'),cvd:load('cvd',2),tp:load('tp',false),theme:load('theme','amber'),anim:load('anim',true),car3:load('car3',true),camd:load('camd',false),eco:load('eco',false),dvo:load('dvo',true),dhf:load('dhf',false)&&load('dhfok',false),pip:load('pip','r'),sig:load('sig',true),rot:load('rot',true),auto:load('auto',true),zf:load('zf',1),goal:load('goal',null),shapeP:load('shapeP','full'),shapeL:load('shapeL','round'),
 names:load('names',true),bld:load('bld',true),poi:load('poi',true),lim:load('lim',true),jam:load('jam',true),work:load('work',true),shut:load('shut',true),d3:load('d3',true),trail:load('trail',true),games:load('games',true)};
if(!THEMES[S.theme])S.theme='amber';
if(S.goal&&(Array.isArray(S.goal)||!(Date.now()-S.goal.t<12*36e5)))S.goal=null;
var SHAPES={round:_t('Rund'),rect:_t('Eckig'),full:_t('Vollbild')};
function set(k,v){S[k]=v;store(k,v);}
function land(){return window.innerWidth>window.innerHeight;}
function shape(){var v=land()?S.shapeL:S.shapeP;return SHAPES[v]?v:'round';}
var T;
// Kyrillisch in lateinische Schrift (serbische Umschrift)
var CYR={'\u0430':'a','\u0431':'b','\u0432':'v','\u0433':'g','\u0434':'d','\u0452':'\u0111','\u0435':'e','\u0436':'\u017e','\u0437':'z','\u0438':'i','\u0458':'j','\u043a':'k','\u043b':'l','\u0459':'lj','\u043c':'m','\u043d':'n','\u045a':'nj','\u043e':'o','\u043f':'p','\u0440':'r','\u0441':'s','\u0442':'t','\u045b':'\u0107','\u0443':'u','\u0444':'f','\u0445':'h','\u0446':'c','\u0447':'\u010d','\u045f':'d\u017e','\u0448':'\u0161','\u0453':'gj','\u045c':'kj','\u0455':'dz','\u0439':'j','\u0449':'\u0161t','\u044a':'a','\u044c':'','\u044e':'ju','\u044f':'ja','\u044b':'y','\u044d':'e','\u0451':'jo'};
function latin(v){v=String(v||'');if(!/[\u0400-\u04ff]/.test(v))return v;return v.replace(/[\u0400-\u04ff]/g,function(c,i){var l=c.toLowerCase(),r=CYR[l];if(r===undefined)return c;if(c===l)return r;var n=v[i+1]||'',up=n&&n!==n.toLowerCase();return up?r.toUpperCase():r.charAt(0).toUpperCase()+r.slice(1);});}
function nameOf(p){return String((LANG==='sr'&&p['name:sr-Latn'])||p['name:latin']||latin(p.name));}
function inDE(){if(!car)return false;var a=latOf(car.y),o=lonOf(car.x);return a>47.2&&a<55.1&&o>5.8&&o<15.1;}
function lx(lon){return(lon+180)/360*N;}
function ly(lat){var s=Math.sin(lat*DEG);return(0.5-Math.log((1+s)/(1-s))/(4*Math.PI))*N;}
function latOf(y){return Math.atan(Math.sinh(Math.PI*(1-2*y/N)))/DEG;}
function mpt(y){return EARTH*Math.cos(latOf(y)*DEG)/N;} // Meter pro Kachel
function lonOf(x){return x/N*360-180;}
function dist(ax,ay,bx,by){return Math.hypot(ax-bx,ay-by)*mpt((ay+by)/2);}
function km(d){return d<950?Math.round(d/10)*10+' m':(d/1000).toFixed(d<9950?1:0).replace('.',',')+' km';}
function dur(s){var m=Math.max(1,Math.round(s/60));return m<60?m+' min':Math.floor(m/60)+' h '+m%60+' min';}
function clock(s){var a=new Date(Date.now()+s*1000);return('0'+a.getHours()).slice(-2)+':'+('0'+a.getMinutes()).slice(-2);}

// ---------- Kartendaten: Internet + Speicher auf dem Geraet ----------
var db=null,dbWait=[],dbDone=false;
(function(){var fin=function(d){db=d;dbDone=true;dbWait.forEach(function(f){f();});dbWait=[];};
 try{var q=indexedDB.open('neonmap',1);q.onupgradeneeded=function(){q.result.createObjectStore('t');};q.onsuccess=function(){fin(q.result);};q.onerror=function(){fin(null);};}catch(e){fin(null);}})();
function dbGet(k,cb){if(!dbDone){dbWait.push(function(){dbGet(k,cb);});return;}if(!db){cb(null);return;}
 try{var q=db.transaction('t').objectStore('t').get(k);q.onsuccess=function(){cb(q.result||null);};q.onerror=function(){cb(null);};}catch(e){cb(null);}}
function dbPut(k,b){if(!db)return;try{var tx=db.transaction('t','readwrite');tx.onabort=tx.onerror=function(e){if(e.preventDefault)e.preventDefault();};tx.objectStore('t').put({t:Date.now(),b:b},k);}catch(e){}}
var TJ=window.TEST_TILEJSON||'https://tiles.openfreemap.org/planet',tpl=load('tpl',null),tplP=null,netOk=true;
function timeout(p,ms){return new Promise(function(a,b){var t=setTimeout(function(){b(new Error('Zeit'));},ms);p.then(function(v){clearTimeout(t);a(v);},function(e){clearTimeout(t);b(e);});});}
function template(force){if(tpl&&!force)return Promise.resolve(tpl);if(tplP)return tplP;
 tplP=timeout(fetch(TJ),15000).then(function(r){if(!r.ok)throw new Error('HTTP');return r.json();}).then(function(j){tpl=j.tiles[0];store('tpl',tpl);tplP=null;return tpl;},function(e){tplP=null;throw e;});return tplP;}
template(true).catch(function(){});
function net(z,x,y,again){return template(false).then(function(t){return timeout(fetch(t.replace('{z}',z).replace('{x}',x).replace('{y}',y)),20000);}).then(function(r){
 if(r.status===204)return new ArrayBuffer(0);
 if(!r.ok){if(!again)return template(true).then(function(){return net(z,x,y,true);});throw new Error('HTTP '+r.status);}
 return r.arrayBuffer();});}
// Zaehler fuer geladene Kartendaten (nur dieses Handy)
var useD=load('use',{d:'',b:0}),useS=0;function useAdd(n){var d=new Date().toDateString();if(useD.d!==d)useD={d:d,b:0};useD.b+=n;if(Date.now()-useS>8000){useS=Date.now();store('use',useD);}}function useMB(){return useD.d===new Date().toDateString()?useD.b/1048576:0;}
var running=0,queue=[];
function pump(){while(running<8&&queue.length){running++;(function(j){var f=function(){running--;pump();};j().then(f,f);})(queue.shift());}}
function getTile(z,x,y,front){return new Promise(function(ok,no){var k=(z===14?'':z+'/')+x+'/'+y;dbGet(k,function(c){
 if(c&&Date.now()-c.t<30*864e5){ok({b:c.b,net:false});return;}
 var job=function(){return net(z,x,y).then(function(b){netOk=true;useAdd(b.byteLength);dbPut(k,b);ok({b:b,net:true});},function(e){netOk=false;if(c)ok({b:c.b,net:false});else no(e);});};
 if(front)queue.unshift(job);else queue.push(job);pump();});});}



// ---------- Tempolimits: OpenStreetMap ----------
// Unterwegs mit Route: Valhalla (FOSSGIS) fuer die ganze Strecke. Sonst: Overpass je Kartenfeld, sparsam und gespeichert.
var limits={},limNow=null,limBusy=false,limWait=0,HW=['motorway','trunk','primary','secondary','tertiary','unclassified','residential','living_street'];
var LAW={DE:[50,100,0,999],RS:[50,80,100,130],AT:[50,100,100,130],CH:[50,80,100,120],SI:[50,90,110,130],HU:[50,90,110,130],RO:[50,90,100,130],IT:[50,90,110,130]};
function parseLim(v){v=String(v||'').trim();if(v==='none')return 999;if(v==='walk'||v==='DE:living_street')return 7;if(v==='RS:living_street')return 10;var z=v.match(/^[A-Z]{2}:(?:zone:?)?(\d+)$/);if(z)return+z[1];z=v.match(/^([A-Z]{2}):(urban|rural|trunk|motorway)$/);if(z&&LAW[z[1]])return LAW[z[1]][{urban:0,rural:1,trunk:2,motorway:3}[z[2]]];return/^\d+$/.test(v)&&+v>0?+v:0;}
function hash(s){s=String(s);var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
// Aus den echten Strassen eines Feldes: Limits und die festen Zonen (fuer alle Spieler gleich)
function cellData(els,cx,cy){var l=[],z=[],gr=[],sg=[];els.forEach(function(w){var t=w.tags||{};if(t.barrier==='guard_rail'){if(w.geometry&&gr.length<400){var q=[];w.geometry.forEach(function(p){if(p)q.push(+(lx(p.lon)-cx*2).toFixed(5),+(ly(p.lat)-cy*2).toFixed(5));});if(q.length>3)gr.push(q);}return;}if(w.type==='node'&&/^(stop|give_way)$/.test(t.highway)&&sg.length<300)sg.push([+lx(w.lon).toFixed(5),+ly(w.lat).toFixed(5),t.highway==='stop'?1:0]);var v=parseLim(t.maxspeed),f=parseLim(t['maxspeed:forward']),b=parseLim(t['maxspeed:backward']);if(!w.geometry||!v&&!f&&!b)return;var g=[],len=0,px=0,py=0;w.geometry.forEach(function(p){if(!p)return;var x=lx(p.lon),y=ly(p.lat);if(g.length)len+=dist(px,py,x,y);px=x;py=y;g.push(+(x-cx*2).toFixed(5),+(y-cy*2).toFixed(5));});if(g.length<4)return;
  l.push(f||b?[v||0,g,f||v,b||v]:[v,g]);
  var mi=Math.floor(g.length/4)*2,mx=g[mi],my=g[mi+1];if(/^(primary|secondary|tertiary)$/.test(t.highway)&&v>=50&&v<=100&&!f&&!b&&!t['maxspeed:conditional']&&!/zone/.test(t.maxspeed+(t['zone:traffic']||''))&&!t.construction&&t.junction!=='roundabout'&&len>=500&&len<=5000&&mx>=0&&mx<2&&my>=0&&my<2)z.push({id:'w'+w.id,v:v,n:latin(t['name:sr-Latn']||t.name||t.ref||'').slice(0,40),r:latin(t.ref).slice(0,12),len:Math.round(len),one:t.oneway==='yes'?1:0,g:g});});
 z.sort(function(a,b){return hash(a.id)-hash(b.id)||(a.id<b.id?-1:1);});var g=[];els.forEach(function(n){if(n.type!=='node'||!n.lat||n.tags&&/^(stop|give_way)$/.test(n.tags.highway))return;var x=lx(n.lon),y=ly(n.lat);if(!g.some(function(q){return dist(q[0],q[1],x,y)<32;}))g.push([+x.toFixed(5),+y.toFixed(5)]);});return{l:l,z:z.slice(0,3),s:g,g:gr,w:sg};}
function limitCell(cx,cy,now){var k='m6/'+cx+'/'+cy;if(limits[k]!==undefined||limBusy||Date.now()<limWait)return;limBusy=true;dbGet(k,function(c){if(c&&Date.now()-c.t<60*864e5){try{limits[k]=JSON.parse(c.b);}catch(e){}limBusy=false;if(window.G)G.zonesNew();sigNew();return;}if(!now){limBusy=false;return;}
  var day=new Date().toDateString(),q=load('ovp',{d:'',n:0});if(q.d!==day)q={d:day,n:0};if(q.n>=60){limWait=Date.now()+36e5;limBusy=false;return;}q.n++;store('ovp',q);
  var e=.05,bb=[latOf((cy+1)*2+e),lonOf(cx*2-e),latOf(cy*2-e),lonOf((cx+1)*2+e)].map(function(v){return v.toFixed(5);}).join(',');
  timeout(fetch('https://overpass-api.de/api/interpreter',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent('[out:json][timeout:15];(way["highway"~"^('+HW.join('|')+')$"][~"^maxspeed(:forward|:backward)?$"~"."]('+bb+');node["highway"~"^(traffic_signals|stop|give_way)$"]('+bb+');way["barrier"="guard_rail"]('+bb+'););out tags geom qt;')}),25000).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){var o=cellData(j.elements||[],cx,cy);limits[k]=o;dbPut(k,JSON.stringify(o));limBusy=false;if(window.G)G.zonesNew();sigNew();},function(){limBusy=false;limWait=Date.now()+12e4;});});}
function cellAt(x,y){return limits['m6/'+Math.floor(x/2)+'/'+Math.floor(y/2)];}
function polyline(p){var s='',a=0,b=0;function e(v){v=v<0?~(v<<1):v<<1;while(v>=32){s+=String.fromCharCode((32|v&31)+63);v>>>=5;}s+=String.fromCharCode(v+63);}p.forEach(function(q){var y=Math.round(q[1]*1e6),x=Math.round(q[0]*1e6);e(y-a);e(x-b);a=y;b=x;});return s;}
function routeLimits(r){if(r.limAsk||demo&&!demo.onRoute&&0)return;r.limAsk=true;var a=r.pos,b=Math.min(r.len,a+15e4),c=part(r,a,b);if(c.length>15000)return;
 timeout(fetch('https://valhalla1.openstreetmap.de/trace_attributes',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({encoded_polyline:polyline(c),shape_match:'map_snap',costing:'auto',filters:{attributes:['edge.speed_limit','edge.length'],action:'include'}})}),30000).then(function(q){if(!q.ok)throw 0;return q.json();}).then(function(j){var E=j.edges||[],sum=0,at=0;E.forEach(function(e){sum+=+e.length||0;});if(!sum)return;var k=(b-a)/(sum*1000);if(k<.93||k>1.07)return;r.lim=E.map(function(e){at+=(+e.length||0)*1000*k;var v=e.speed_limit==='unlimited'?999:+e.speed_limit||0;return[a+at,v>=200?999:v];});r.limEnd=b;}).catch(function(){setTimeout(function(){r.limAsk=false;},6e4);});}
function updateLimit(){limNow=null;if(!S.lim&&!S.games&&!S.sig||!car)return;var cx2=Math.floor(car.x/2),cy2=Math.floor(car.y/2);limitCell(cx2,cy2,spd>2&&!(S.sv&&route&&!offSince));
 if(route&&!offSince&&route.off<30){routeLimits(route);if(route.lim){if(route.pos>route.limEnd-2e4&&route.limEnd<route.len-50){route.limAsk=false;route.limEnd=1e12;}var L=route.lim,i=0,j=L.length;while(i<j){var m=(i+j)>>1;if(L[m][0]<route.pos)i=m+1;else j=m;}if(L[i]&&L[i][1]){limNow=L[i][1];return;}}}
 var o=cellAt(car.x,car.y);if(!o)return;var X=car.x-cx2*2,Y=car.y-cy2*2,bd=16/mpt(car.y);o.l.forEach(function(w){var g=w[1];for(var i=0;i+3<g.length;i+=2){var dx=g[i+2]-g[i],dy=g[i+3]-g[i+1],q=dx*dx+dy*dy;if(!q)continue;var u=Math.max(0,Math.min(1,((X-g[i])*dx+(Y-g[i+1])*dy)/q)),d=Math.hypot(g[i]+u*dx-X,g[i+1]+u*dy-Y);if(d<bd){var a=Math.abs(angle(Math.atan2(dx,-dy)-hdT));if(a>.6&&a<Math.PI-.6)continue;bd=d;limNow=(w.length>2?(a<1.57?w[2]:w[3]):w[0])||null;}}});}

// ---------- Ampeln: Orte aus OpenStreetMap, Wartezeit selbst gemessen ----------
var sigs=[],sigKey='',sigNow=null,sigAt=0,sigWait=null,sigMem=load('sigs',{});
function sigNew(){if(!car)return;var l=[],cx=Math.floor(car.x/2),cy=Math.floor(car.y/2);Object.keys(limits).forEach(function(k){var p=k.split('/'),o=limits[k];if(o&&o.s&&Math.abs(p[1]-cx)<3&&Math.abs(p[2]-cy)<3)l=l.concat(o.s);});var key=l.length+'/'+(l[0]||'');if(key===sigKey)return;sigKey=key;sigs=l;drawSig();}
function drawSig(){put('sig',sigs.map(function(q){return point([lonOf(q[0]),latOf(q[1])]);}));}
function sigId(q){return Math.round(q[0]*40)+'_'+Math.round(q[1]*40);}
function nextSig(){if(!car||!S.sig)return null;var b=null,m=mpt(car.y);sigs.forEach(function(q){var dx=(q[0]-car.x)*m,dy=(q[1]-car.y)*m,d=Math.hypot(dx,dy);if(d>420)return;var f=-1;
  if(route&&route.off<35){for(var i=route.i;i<route.cum.length-1&&route.cum[i]<route.pos+420;i++){var ax=route.x[i+1]-route.x[i],ay=route.y[i+1]-route.y[i],z=ax*ax+ay*ay;if(!z)continue;var u=Math.max(0,Math.min(1,((q[0]-route.x[i])*ax+(q[1]-route.y[i])*ay)/z));if(Math.hypot(route.x[i]+u*ax-q[0],route.y[i]+u*ay-q[1])*m<20){var w=route.cum[i]+u*(route.cum[i+1]-route.cum[i])-route.pos;if(w>-8){f=Math.max(0,w);break;}}}}
  else{var v=dx*Math.sin(hdT)-dy*Math.cos(hdT),h=Math.abs(dx*Math.cos(hdT)+dy*Math.sin(hdT));if(v>-8&&v<260&&h<16)f=Math.max(0,v);}
  if(f>=0&&(!b||f<b.d))b={q:q,d:f};});return b;}
function sigTick(){var now=Date.now();if(now-sigAt>450){sigAt=now;sigNow=nextSig();}
 if(!demo){if(!sigWait&&spd<.6&&showSpd<1&&sigNow&&sigNow.d<75&&fix&&performance.now()-fix.t<4000)sigWait={id:sigId(sigNow.q),t:now};else if(sigWait&&spd>2){var w=(now-sigWait.t)/1000;if(w>4&&w<200){var o=sigMem[sigWait.id]||[0,0,0];o[0]++;o[1]+=Math.round(w);o[2]=Math.round(now/864e5);sigMem[sigWait.id]=o;var ks=Object.keys(sigMem);if(ks.length>600){ks.sort(function(a,b){return sigMem[a][2]-sigMem[b][2];}).slice(0,100).forEach(function(k){delete sigMem[k];});}store('sigs',sigMem);}sigWait=null;}}
 var e=$('sig');if(!sigNow&&!sigWait||plan){vis('sig',false);return;}var q=sigMem[sigWait?sigWait.id:sigId(sigNow.q)],a=q&&q[0]>1?Math.round(q[1]/q[0]):0,t=sigWait?_t('Du wartest')+' '+Math.round((now-sigWait.t)/1000)+' s':km(sigNow.d<15?0:sigNow.d),sub=a?_t('sonst ca.')+' '+a+' s':sigWait?'':_t('Ampel');
 if(!e.firstChild)e.innerHTML='<svg viewBox="0 0 20 34"><rect x="1" y="1" width="18" height="32" rx="6" fill="#050505" stroke="#666" stroke-width="1.5"/><circle cx="10" cy="8" r="3.4" fill="#ff4b3c"/><circle cx="10" cy="17" r="3.4" fill="#ffc22e"/><circle cx="10" cy="26" r="3.4" fill="#3fdc7a"/></svg><div><b></b><small></small></div>';
 var d=e.lastChild;if(d.firstChild.textContent!==t)d.firstChild.textContent=t;if(d.lastChild.textContent!==sub)d.lastChild.textContent=sub;vis('sig',true,'flex');}

// ---------- Wetter: Open-Meteo ----------
var wx=null,wxAt=0;
function weather(){if(!car||Date.now()-wxAt<9e5)return;wxAt=Date.now();timeout(fetch('https://api.open-meteo.com/v1/forecast?latitude='+latOf(car.y).toFixed(2)+'&longitude='+lonOf(car.x).toFixed(2)+'&current=temperature_2m,precipitation,snowfall,weather_code,wind_gusts_10m'),15000).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){var c=j.current,t=c.temperature_2m,k=c.weather_code,w='';if([56,57,66,67].indexOf(k)>=0||t<=2&&c.precipitation>0)w=_t('Gl\u00e4tte m\u00f6glich');else if(c.snowfall>0||k>=71&&k<=77||k===85||k===86)w=_t('Schnee');else if(k===45||k===48)w=_t('Nebel');else if(k>=95)w=_t('Gewitter');else if(c.wind_gusts_10m>=65)w=_t('Sturmb\u00f6en');else if(c.precipitation>=2)w=_t('Starker Regen');wx={t:Math.round(t),w:w};}).catch(function(){wxAt=Date.now()-6e5;});}


// ---------- Kartendaten rund ums Auto (Strassennamen, Probefahrt, Spiele) ----------
var tiles={},WANT={transportation:1,transportation_name:1,water:1,waterway:1,landcover:1,place:1,poi:1};
function build(b){var d=b.byteLength?decodeMVT(b,WANT):{},o={names:[],roads:[],bridge:[],tunnel:[],ramp:[],rail:[],water:[],river:[],wood:[],place:[],poi:[]};
 function each(n,f){var l=d[n];if(l)l.features.forEach(function(q){f(q,function(g){return g.map(function(v){return v/l.extent;});});});}
 each('transportation',function(q,r){if(q.type!==2)return;var c=CLS[q.p.class];q.g.forEach(function(g){var l=r(g);if(c<3&&!q.p.ramp)o.roads.push({c:c,l:l,one:q.p.oneway||0,br:q.p.brunnel?1:0});if(c<3&&q.p.ramp&&!q.p.brunnel)o.ramp.push(l);if(c<3&&q.p.brunnel==='bridge')o.bridge.push({l:l,c:c,ramp:q.p.ramp});if(c<3&&q.p.brunnel==='tunnel')o.tunnel.push({l:l,c:c,ramp:q.p.ramp});if(q.p.class==='rail'&&!q.p.brunnel)o.rail.push(l);});});
 each('transportation_name',function(q,r){if(q.type!==2||!(q.p.name||q.p.ref))return;var n=q.p.name?nameOf(q.p):'',f=q.p.ref?latin(q.p.ref):'',rn=q.p.name||'';if(f&&(!n||CLS[q.p.class]<2))n=n?f+'  '+n:f;q.g.forEach(function(g){o.names.push({n:n,ref:f,rn:rn,cl:q.p.class,l:r(g)});});});
 each('water',function(q,r){if(q.type===3)q.g.forEach(function(g){o.water.push(r(g));});});
 each('waterway',function(q,r){if(q.type===2&&!q.p.brunnel)q.g.forEach(function(g){o.river.push(r(g));});});
 each('landcover',function(q,r){if(q.type===3&&q.p.class==='wood')o.wood.push(q.g.map(r));});
 each('place',function(q,r){if(q.p.name&&/^(city|town|village|suburb|hamlet|quarter|borough)$/.test(q.p.class)&&q.g[0]){var p=r(q.g[0]);o.place.push({n:String(q.p['name:'+(LANG==='sr'?'sr-Latn':LANG)]||nameOf(q.p)),c:q.p.class,x:p[0],y:p[1]});}});
 each('poi',function(q,r){if(q.g[0]){var p=r(q.g[0]);o.poi.push({s:String(q.p.subclass||''),n:q.p.name?nameOf(q.p):'',x:p[0],y:p[1]});}});
 return o;}
function loadNear(){var X=Math.floor(car.x),Y=Math.floor(car.y),now=Date.now();for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++)(function(x,y){var k='14/'+x+'/'+y,t=tiles[k];if(t){t.u=now;if(t.s!==3||now-t.at<6000)return;}t=tiles[k]={s:1,u:now,at:now,x:x,y:y};getTile(14,x,y,!a&&!b).then(function(r){try{t.d=build(r.b);t.s=2;}catch(e){t.s=3;}},function(){t.s=3;t.at=Date.now();});})(X+a,Y+b);
 var ks=Object.keys(tiles);if(ks.length>30){ks.sort(function(p,q){return tiles[p].u-tiles[q].u;});ks.slice(0,15).forEach(function(k){if(tiles[k].s!==1)delete tiles[k];});}}
function around(f){var X=Math.floor(car.x),Y=Math.floor(car.y);for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){var t=tiles['14/'+(X+a)+'/'+(Y+b)];if(t&&t.s===2)f(t);}}

// ---------- Kartenstil ----------
var F5=['NM Medium'],F6=['NM Semibold'],F7=['NM Bold'],EMPTY={type:'FeatureCollection',features:[]};
var RW={motorway:[.7,1.5,3.2,7,19,56],main:[.4,1,2.2,5.5,16,48],minor:[0,.2,.6,3,12.5,40],service:[0,0,0,1.1,5.5,20],path:[0,0,0,.6,2,6]};
var RZ=[5,8,11,14,16,18.5];
// Breite der gezeichneten Strasse in Pixeln, damit Auto und Leitplanken dazu passen
function roadPx(c,z){var a=RW[/motorway|trunk/.test(c)?'motorway':/primary|secondary/.test(c)?'main':/service|raceway/.test(c)?'service':'minor'],i=0;while(i<4&&z>RZ[i+1])i++;var u=Math.max(0,Math.min(1,(Math.pow(1.4,z-RZ[i])-1)/(Math.pow(1.4,RZ[i+1]-RZ[i])-1)));return a[i]+u*(a[i+1]-a[i]);}
function rw(add,mul){var zs=[5,8,11,14,16,18.5],e=['interpolate',['exponential',1.4],['zoom']];zs.forEach(function(z,i){function v(k){return RW[k][i]*(mul||1)+(RW[k][i]?add*Math.min(1,.35+i*.16):0);}
 e.push(z,['*',['match',['get','class'],['motorway','trunk'],v('motorway'),['primary','secondary'],v('main'),['tertiary','minor','busway'],v('minor'),['service','raceway'],v('service'),v('path')],['case',['==',['get','ramp'],1],.62,1]]);});return e;}
var NAME=['coalesce'].concat((LANG==='de'?['name:de','name_de']:LANG==='sr'?['name:sr-Latn']:['name:en','name_en']).concat(['name:latin','name']).map(function(k){return['get',k];})),ROADN=['coalesce'].concat((LANG==='sr'?['name:sr-Latn']:[]).concat(['name:latin','name']).map(function(k){return['get',k];}));
function mkStyle(){var t=T,L=[],V3=S.d3,road=['match',['get','class'],['motorway','trunk','primary','secondary','tertiary','minor','busway','service','raceway'],true,false],
  key=['match',['get','class'],['motorway','trunk'],5,['primary','secondary'],4,['tertiary','minor','busway'],3,1],col=['match',['get','class'],['motorway','trunk'],t.big,['primary','secondary'],t.mid,['tertiary','minor','busway'],t.small,t.tiny];
 function add(o){L.push(o);}function v(on){return on?'visible':'none';}
 function om(id,type,layer,filter,layout,paint,min,max){var o={id:id,type:type,source:'omt','source-layer':layer,layout:layout||{},paint:paint||{}};if(filter)o.filter=filter;if(min)o.minzoom=min;if(max)o.maxzoom=max;add(o);}
 add({id:'bg',type:'background',paint:{'background-color':t.land}});
 om('ice','fill','landcover',['==',['get','class'],'ice'],{},{'fill-color':t.dim,'fill-opacity':.25});
 om('green','fill','landcover',['match',['get','class'],['wood','grass','wetland'],true,false],{},{'fill-color':t.green,'fill-opacity':['interpolate',['linear'],['zoom'],4,.5,9,1]});
 om('park','fill','park',null,{},{'fill-color':t.green,'fill-opacity':.6},7);
 om('built','fill','landuse',['match',['get','class'],['residential','suburb','neighbourhood'],true,false],{},{'fill-color':t.bld,'fill-opacity':['interpolate',['linear'],['zoom'],6,.7,13,.25,15,0]},6);
 om('work','fill','landuse',['match',['get','class'],['industrial','commercial','retail'],true,false],{},{'fill-color':t.bld,'fill-opacity':.55},9);
 om('water','fill','water',['!=',['get','brunnel'],'tunnel'],{},{'fill-color':t.water});
 om('river','line','waterway',['all',['!=',['get','brunnel'],'tunnel'],['match',['get','class'],['river','canal'],true,false]],{'line-cap':'round'},{'line-color':t.water,'line-width':['interpolate',['exponential',1.3],['zoom'],8,.6,14,3,18,14]});
 om('stream','line','waterway',['all',['!=',['get','brunnel'],'tunnel'],['match',['get','class'],['river','canal'],false,true]],{'line-cap':'round'},{'line-color':t.water,'line-width':['interpolate',['exponential',1.3],['zoom'],13,.6,18,4]},13);
 om('aero','line','aeroway',['match',['get','class'],['runway','taxiway'],true,false],{},{'line-color':t.tiny,'line-width':['interpolate',['exponential',1.6],['zoom'],10,['match',['get','class'],'runway',1.6,.5],16,['match',['get','class'],'runway',46,14]]},10);
 om('border2','line','boundary',['all',['==',['get','admin_level'],2],['!=',['get','maritime'],1]],{'line-join':'round'},{'line-color':t.dim,'line-width':['interpolate',['linear'],['zoom'],2,.7,8,2.2],'line-opacity':.8});
 om('border4','line','boundary',['all',['==',['get','admin_level'],4],['!=',['get','maritime'],1]],{'line-join':'round'},{'line-color':t.dim,'line-width':1,'line-opacity':.4,'line-dasharray':[4,3]},4);
 var flat=S.bm==='2'||S.bm==='3'&&!V3;om('bld2','fill','building',null,{visibility:v(flat)},{'fill-color':t.bld,'fill-opacity':.55},14);
 om('bldl','line','building',null,{visibility:v(flat),'line-join':'round'},{'line-color':t.dim,'line-width':['interpolate',['linear'],['zoom'],14,.4,16,1,18.5,1.8],'line-opacity':['interpolate',['linear'],['zoom'],14,.25,16,.7]},14);
 om('path','line','transportation',['all',['match',['get','class'],['path','track'],true,false],['!=',['get','brunnel'],'tunnel']],{'line-cap':'round'},{'line-color':t.tiny,'line-width':['interpolate',['exponential',1.4],['zoom'],14,.8,18,4],'line-dasharray':[2,2]},14);
 om('rail','line','transportation',['all',['==',['get','class'],'rail'],['!=',['get','brunnel'],'tunnel']],{},{'line-color':t.rail,'line-width':['interpolate',['exponential',1.4],['zoom'],9,.6,14,1.6,18,5]},9);
 om('ferry','line','transportation',['==',['get','class'],'ferry'],{},{'line-color':t.dim,'line-width':1,'line-opacity':.6,'line-dasharray':[4,4]},7);
 [['tun',['==',['get','brunnel'],'tunnel'],.4],['road',['!',['match',['get','brunnel'],['tunnel','bridge'],true,false]],1],['bri',['==',['get','brunnel'],'bridge'],1]].forEach(function(g){var f=['all',road,g[1]],lay={'line-join':'round','line-cap':g[0]==='road'?'round':'butt','line-sort-key':key};
  om(g[0]+'-c','line','transportation',f,lay,{'line-color':t.edge,'line-width':rw(g[0]==='bri'?4.5:3),'line-opacity':g[2]});
  om(g[0],'line','transportation',f,lay,{'line-color':col,'line-width':rw(0),'line-opacity':g[2]});});
 var MK=['all',['!=',['get','brunnel'],'tunnel'],['!=',['get','ramp'],1]],mw=['match',['get','class'],['motorway','trunk'],true,false];
 om('mk-m','line','transportation',MK.concat([['match',['get','class'],['primary','secondary','tertiary'],true,false],['!=',['get','oneway'],1],['!=',['get','oneway'],-1]]),{visibility:v(S.st3)},{'line-color':t.ink,'line-opacity':.5,'line-width':['interpolate',['linear'],['zoom'],15,.7,18.5,1.6],'line-dasharray':[9,11]},15);
 om('mk-a','line','transportation',MK.concat([mw]),{visibility:v(S.st3)},{'line-color':'#fff','line-opacity':.55,'line-width':['interpolate',['linear'],['zoom'],15,.8,18.5,1.9],'line-dasharray':[9,13]},15);
 om('mk-e','line','transportation',MK.concat([mw]),{visibility:v(S.st3)},{'line-color':'#fff','line-opacity':.7,'line-width':['interpolate',['linear'],['zoom'],15,.7,18.5,1.6],'line-gap-width':['interpolate',['exponential',1.4],['zoom'],14,5.6,16,16.4,18.5,48]},15);
 function geo(id,src,type,filter,layout,paint){var o={id:id,type:type,source:src,layout:layout,paint:paint};if(filter)o.filter=filter;add(o);}
 var J={'line-cap':'round','line-join':'round'};
 geo('trail','trail','line',null,Object.assign({visibility:v(S.trail)},J),{'line-color':t.trail,'line-width':['interpolate',['linear'],['zoom'],8,1.4,14,3,18,5],'line-opacity':.8});
 geo('zone','zones','line',['==',['geometry-type'],'LineString'],Object.assign({visibility:v(S.games)},J),{'line-color':t.zone,'line-width':['interpolate',['linear'],['zoom'],9,2,14,5,18,12],'line-opacity':.85});
 geo('inc','inc','line',['==',['geometry-type'],'LineString'],J,{'line-color':['match',['get','k'],'jam',JAM,'shut',CLOSED,WORK],'line-width':['interpolate',['linear'],['zoom'],6,2.4,14,6,18,14],'line-opacity':['match',['get','k'],'work',.75,1]});
 var W=function(a){return['interpolate',['linear'],['zoom'],5,4+a,14,8+a,18,17+a];};
 geo('alt','alt','line',null,J,{'line-color':t.dim,'line-width':W(-1)});
 geo('rt-g','rt','line',['==',['get','k'],'r'],J,{'line-color':t.goal,'line-width':W(16),'line-blur':['interpolate',['linear'],['zoom'],5,6,18,16],'line-opacity':.38});
 geo('rt-c','rt','line',null,J,{'line-color':t.edge,'line-width':W(5)});
 geo('rt','rt','line',['==',['get','k'],'r'],J,{'line-color':t.goal,'line-width':W(0)});
 geo('rt-h','rt','line',['==',['get','k'],'r'],J,{'line-color':'#fff','line-width':['interpolate',['linear'],['zoom'],10,0,14,1.4,18,3.6],'line-opacity':.42});
 geo('rt-j','rt','line',['==',['get','k'],'jam'],J,{'line-color':JAM,'line-width':W(0)});
 om('bld3','fill-extrusion','building',['!=',['get','hide_3d'],true],{visibility:v(S.bm==='3'&&V3)},{'fill-extrusion-color':['interpolate',['linear'],['coalesce',['get','render_height'],6],4,t.bld3,45,t.tiny],'fill-extrusion-height':['coalesce',['get','render_height'],6],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':.78},14.5);
 Road.layers(L);
 geo('sig','sig','symbol',null,{visibility:v(S.sig),'icon-image':'i-sig','icon-allow-overlap':true,'icon-size':['interpolate',['linear'],['zoom'],14,.55,17,1]},{});L[L.length-1].minzoom=14;
 // Beschriftung
 var halo={'text-color':t.ink,'text-halo-color':t.edge,'text-halo-width':1.6,'text-halo-blur':.4};
 om('n-water','symbol','water_name',null,{'text-field':NAME,'text-font':F5,'text-size':13,'text-max-width':7},{'text-color':t.dim,'text-halo-color':t.edge,'text-halo-width':1});
 om('n-road','symbol','transportation_name',['all',['has','name'],['match',['get','class'],['path','track','rail','ferry'],false,true]],{visibility:v(S.names),'symbol-placement':'line','symbol-spacing':280,'text-field':ROADN,'text-font':F5,'text-size':['interpolate',['linear'],['zoom'],13,12,17,16],'text-max-angle':35,'text-padding':6,'text-pitch-alignment':'viewport','symbol-sort-key':['match',['get','class'],['primary','secondary'],1,'tertiary',2,3]},halo,13);
 om('n-house','symbol','housenumber',null,{visibility:v(S.names),'text-field':['get','housenumber'],'text-font':F5,'text-size':12},{'text-color':t.dim,'text-halo-color':t.edge,'text-halo-width':1},17);
 [['A',['==',['slice',['get','ref'],0,2],'A '],'s-a','#fff',6],['B',['==',['slice',['get','ref'],0,2],'B '],'s-b','#111',9],['M',['all',['==',['get','class'],'motorway'],['!=',['slice',['get','ref'],0,2],'A ']],'s-m','#fff',6],['O',['all',['match',['get','class'],['trunk','primary'],true,false],['!=',['slice',['get','ref'],0,2],'B '],['!=',['slice',['get','ref'],0,2],'A ']],'s-o','#fff',9]].forEach(function(q){om('ref-'+q[0],'symbol','transportation_name',['all',['has','ref'],q[1],['<=',['length',['get','ref']],6]],{'symbol-placement':['step',['zoom'],'point',10,'line'],'symbol-spacing':420,'text-field':['get','ref'],'text-font':F7,'text-size':12.5,'icon-image':q[2],'icon-text-fit':'both','icon-text-fit-padding':[2,5,2,5],'text-rotation-alignment':'viewport','icon-rotation-alignment':'viewport','text-pitch-alignment':'viewport','icon-pitch-alignment':'viewport','text-padding':20},{'text-color':q[3]},q[4]);});
 om('poi','symbol','poi',['match',['get','subclass'],['fuel','charging_station','parking','hospital'],true,false],{visibility:v(S.poi),'icon-image':['match',['get','subclass'],'fuel','p-fuel','charging_station','p-charge','hospital','p-hosp','p-park'],'icon-size':1,'symbol-sort-key':['match',['get','subclass'],'fuel',1,'charging_station',2,'hospital',3,4],'text-field':['step',['zoom'],'',16,NAME],'text-font':F5,'text-size':12,'text-offset':[0,1.1],'text-anchor':'top','text-optional':true},halo,13.5);
 function pl(id,cls,min,max,size,font,op){om(id,'symbol','place',['match',['get','class'],cls,true,false],{'text-field':NAME,'text-font':font,'text-size':size,'text-max-width':8,'symbol-sort-key':['coalesce',['get','rank'],20]},Object.assign({},halo,op||{}),min,max);}
 pl('pl-small',['suburb','quarter','neighbourhood','hamlet','borough'],12.5,17,['interpolate',['linear'],['zoom'],12,12,16,15],F5,{'text-color':t.dim});
 pl('pl-vill',['village'],10,16,['interpolate',['linear'],['zoom'],10,12,15,18],F6);pl('pl-town',['town'],7,16,['interpolate',['linear'],['zoom'],7,12,14,22],F6);
 pl('pl-city',['city'],3.5,15,['interpolate',['linear'],['zoom'],4,12,8,17,13,28],F7);pl('pl-state',['state','province'],5,8,13,F5,{'text-color':t.dim});pl('pl-country',['country'],1.5,8,['interpolate',['linear'],['zoom'],2,12,6,20],F7);pl('pl-cont',['continent'],0,1.6,15,F7);
 geo('zone-p','zones','symbol',['==',['geometry-type'],'Point'],{visibility:v(S.games),'icon-image':'i-zone','icon-allow-overlap':true},{});
 geo('inc-p','inc','symbol',['==',['geometry-type'],'Point'],{'icon-image':['concat','i-',['get','k']],'icon-allow-overlap':['step',['zoom'],false,11,true],'symbol-sort-key':['get','p'],'text-field':['get','t'],'text-font':F7,'text-size':13,'text-offset':[0,1.25],'text-anchor':'top','text-optional':true,'icon-padding':1},{'text-color':'#ff8a7d','text-halo-color':t.edge,'text-halo-width':2});
 Road.signs(L);
 geo('fp','fp','symbol',null,{'icon-image':['match',['get','b'],1,'s-fb','s-f'],'icon-text-fit':'both','icon-text-fit-padding':[3,7,3,7],'text-field':['get','t'],'text-font':F7,'text-size':['match',['get','b'],1,16,14],'icon-allow-overlap':['step',['zoom'],false,13,true],'text-allow-overlap':['step',['zoom'],false,13,true],'symbol-sort-key':['get','o']},{'text-color':['match',['get','b'],1,'#06201a','#fff']});L[L.length-1].minzoom=9;
 geo('cam','cam','symbol',null,{'icon-image':'i-cam','icon-allow-overlap':true,'text-field':['get','t'],'text-font':F7,'text-size':13,'text-offset':[0,1.3],'text-anchor':'top','text-optional':true},{'text-color':'#fff','text-halo-color':t.edge,'text-halo-width':2});
 var src={omt:{type:'vector',tiles:['nm://t/{z}/{x}/{y}'],minzoom:0,maxzoom:14}};['trail','zones','inc','alt','rt','sig','cam','fp','r3','r3s'].forEach(function(k){src[k]={type:'geojson',data:EMPTY,tolerance:.3};});
 return{version:8,projection:{type:'globe'},sources:src,layers:L,sky:{'sky-color':t.sky,'horizon-color':t.hor,'fog-color':t.hor,'sky-horizon-blend':.75,'horizon-fog-blend':.6,'fog-ground-blend':.7,'atmosphere-blend':['interpolate',['linear'],['zoom'],0,.6,6,.3,8,0]},transition:{duration:0,delay:0}};}

// Symbole selbst zeichnen
function icon(w,hh,f){var c=document.createElement('canvas'),r=2;c.width=w*r;c.height=hh*r;var g=c.getContext('2d');g.scale(r,r);g.lineJoin='round';g.lineCap='round';f(g,w,hh);return g.getImageData(0,0,w*r,hh*r);}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function addIcons(){function put(id,w,h,f,o){if(map.hasImage(id))map.removeImage(id);map.addImage(id,icon(w,h,f),Object.assign({pixelRatio:2},o||{}));}
 function badge(col,f){return function(g){rr(g,2,2,22,22,7);g.strokeStyle=T.edge;g.lineWidth=3;g.stroke();g.fillStyle=col;g.fill();g.strokeStyle=g.fillStyle='#fff';f(g);};}
 function letter(s){return function(g){g.font='700 16px "NM Bold",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,13,14);};}
 Road.icons(put,rr);put('p-park',26,26,badge('#2b6cd4',letter('P')));put('p-hosp',26,26,badge('#d8343c',letter('H')));
 put('p-fuel',26,26,badge(T.fuel,function(g){g.lineWidth=1.9;g.beginPath();g.rect(7.500,7,7.500,12);g.moveTo(9.500,10.500);g.lineTo(13,10.500);g.moveTo(15,14);g.lineTo(17,14);g.lineTo(17,17);g.lineTo(19,17);g.lineTo(19,10);g.lineTo(17,8);g.stroke();}));
 put('p-charge',26,26,badge('#1f8f5f',function(g){g.beginPath();g.moveTo(14.500,5.500);g.lineTo(8.500,14);g.lineTo(13,14);g.lineTo(11.500,20.500);g.lineTo(17.500,12);g.lineTo(13,12);g.closePath();g.fill();}));
 function tri(f){return function(g){g.beginPath();g.moveTo(15,5);g.lineTo(27,25);g.lineTo(3,25);g.closePath();g.strokeStyle=T.edge;g.lineWidth=7;g.stroke();g.strokeStyle='#e0212f';g.lineWidth=4;g.stroke();g.fillStyle='#fff';g.fill();g.fillStyle='#111';f(g);};}
 put('i-jam',30,30,tri(function(g){g.fillRect(8.500,18,3.600,4.500);g.fillRect(13.200,18,3.600,4.500);g.fillRect(17.900,18,3.600,4.500);}));
 put('i-work',30,30,tri(function(g){g.beginPath();g.moveTo(9,22.500);g.lineTo(16,14);g.lineTo(21,22.500);g.closePath();g.fill();}));put('i-warn',30,30,tri(function(g){g.fillRect(13.600,11,2.800,7.500);g.fillRect(13.600,20,2.800,2.800);}));
 put('i-shut',30,30,function(g){g.beginPath();g.arc(15,15,12,0,7);g.strokeStyle=T.edge;g.lineWidth=3;g.stroke();g.fillStyle='#e0212f';g.fill();g.fillStyle='#fff';g.fillRect(7.500,12.700,15,4.600);});
 put('i-cam',28,28,function(g){rr(g,2,2,24,24,8);g.strokeStyle=T.edge;g.lineWidth=3;g.stroke();g.fillStyle='#fff';g.fill();g.fillStyle='#111';rr(g,6,9,16,11,2.5);g.fill();g.fillRect(10,7,6,3);g.fillStyle='#fff';g.beginPath();g.arc(14,14.5,3.6,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(14,14.5,1.8,0,7);g.fill();});
 put('i-sig',16,30,function(g){rr(g,1.5,1.5,13,27,5);g.fillStyle='#08090a';g.fill();g.strokeStyle='#8b8f94';g.lineWidth=1.4;g.stroke();[['#ff4b3c',7],['#ffc22e',15],['#3fdc7a',23]].forEach(function(q){g.beginPath();g.arc(8,q[1],2.8,0,7);g.fillStyle=q[0];g.fill();});});
 put('i-zone',28,28,function(g){g.beginPath();g.arc(14,14,11,0,7);g.strokeStyle=T.edge;g.lineWidth=3;g.stroke();g.fillStyle=T.zone;g.fill();g.strokeStyle='#111';g.lineWidth=2.200;g.beginPath();g.arc(14,15,6,Math.PI*1.05,Math.PI*1.95);g.moveTo(14,15);g.lineTo(17,11);g.stroke();});
 [['s-a','#1f5fc4','#fff'],['s-f',T.fuel,'#fff'],['s-fb',T.goal,'#fff'],['s-b','#f2c230','#111'],['s-m','#1b7a45','#fff'],['s-o','#2f3b46','#fff']].forEach(function(q){put(q[0],24,18,function(g){rr(g,1,1,22,16,4);g.fillStyle=q[1];g.fill();g.strokeStyle=q[2];g.lineWidth=1;g.stroke();},{stretchX:[[12,36]],stretchY:[[10,26]],content:[6,4,42,32]});});}

// ---------- Kamera ----------
var map=null,mapOk=false,mapErr='',V={x0:0,y0:0,x1:1,y1:1},W=0,H=0,Rr=100,ox=0,oy=0,up=1,free=false,touched=0,finger=false,range=260,pitchNow=0,lookNow=0,near1=0,clearB=false,pip=false,APP=/Tailcrew\//.test(navigator.userAgent)&&(+(navigator.userAgent.match(/Android (\d+)/)||[0,99])[1]>=8);
function size(){var L=land(),sh=pip?'full':shape();document.body.className=sh+(L&&!pip?' land':' port')+(plan?' planning':'')+(S.anim?'':' still')+(S.d3&&S.rot?' d3':'')+(S.tp&&S.d3&&S.rot?' tp':'')+(pip?' pip':'')+(APP?' app':'')+Ride.cls();var nv=$('nav'),host=L?$('hud'):$('app');if(nv.parentNode!==host)host.insertBefore(nv,host.firstChild);layout(true);}
function layout(force){var sh=pip?'full':shape(),b=$('mapbox'),bw=b.clientWidth,bh=b.clientHeight,m=$('mapv').style,D;if(!bw||!bh)return;
 if(sh==='round'){D=Math.max(120,Math.min(bw,bh)-22);W=H=D;m.left=(bw-D)/2+'px';m.top=(bh-D)/2+'px';}else{var g=sh==='rect'?3:0;W=bw-2*g;H=bh-2*g;m.left=m.top=g+'px';}
 if(m.width!==W+'px'||m.height!==H+'px'){m.width=W+'px';m.height=H+'px';force=true;}if(force&&map)map.resize();
 V={x0:0,y0:0,x1:W,y1:H};if(pip){V.y0=$('pt').offsetHeight;V.y1=H-26;}else if(sh==='full'){var h=$('hud').getBoundingClientRect(),n=$('nav').getBoundingClientRect();if(land())V.x1=h.left-6;else{V.y1=h.top-4;V.y0=n.height?n.bottom:(window.SAFE_T||0);}}
 var turn=S.rot&&!free;Rr=Math.min(V.x1-V.x0,V.y1-V.y0)/2;ox=(V.x0+V.x1)/2;oy=V.y0+(V.y1-V.y0)*(turn?(third()?(sh==='round'?.74:.8):sh==='round'?.68:.74):.5);up=oy-V.y0;
 var f=$('fab').style,a=$('attr').style,c=$('tl').style,ro=sh==='round',mx=(bw-W)/2,my=(bh-H)/2;f.right=(ro?0:bw-V.x1-mx+10)+'px';f.bottom=(ro?0:bh-V.y1-my+10)+'px';a.left=(ro?0:V.x0+mx+10)+'px';a.bottom=(ro?-4:bh-V.y1-my+4)+'px';c.left=(ro?0:V.x0+mx+10)+'px';c.top=(ro?0:V.y0+my+10)+'px';$('dmap').style.top=(ro?10:V.y0+my+10)+'px';$('dmap').style.right=(ro?0:bw-V.x1-mx)+76+'px';$('talk').style.top=(ro?10:V.y0+my+10)+'px';$('talk').style.right=(ro?0:bw-V.x1-mx)+76+'px';var w=$('wx').style;w.right=(ro?0:bw-V.x1-mx+10)+'px';var gc=$('gchip').style;gc.left=a.left;gc.bottom=(ro?26:bh-V.y1-my+30)+'px';w.top=(ro?0:V.y0+my+10)+'px';}
window.addEventListener('resize',size);
function padding(){return{left:Math.max(0,2*ox-W),right:Math.max(0,W-2*ox),top:Math.max(0,2*oy-H),bottom:Math.max(0,H-2*oy)};}
function third(){return!!(S.tp&&S.d3&&S.rot)&&!free&&!plan;}
function smooth(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);}
// 0 = freie Fahrt, 1 = direkt vor der Abbiegung
function approach(){if(!route||route.done||!S.auto||free)return 0;var q=nextStep(),d=q.at-route.pos,h=Math.max(210,Math.min(620,showSpd*20));if(d<-12||d>h)return 0;return smooth((h-d)/(h*.72));}
function targetRange(){var k=showSpd*3.6,a=S.auto?(k<30?210:k<60?210+(k-30)*6.6:k<140?410+(k-60)*10:1210):300;var tp=third();if(tp)a=S.auto?(k<30?92:k<60?92+(k-30)*2:k<140?152+(k-60)*2.4:344):120;near1=approach();if(near1){var d=Math.max(0,nextStep().at-route.pos);a+=(tp?Math.max(66,Math.min(a,d*.5+48)):Math.max(72,d*1.22+34))*near1-a*near1;}if(pip)a*=.8;return Math.max(60,Math.min(4000,a*S.zf));}
// Blick leicht in die Richtung drehen, in die es gleich geht
function lookTurn(){if(!near1||!S.rot)return 0;var q=nextStep(),m=q.m;if(m.type==='arrive'||m.bearing_after===undefined)return 0;var t=(m.bearing_after-m.bearing_before+540)%360-180;return Math.max(-15,Math.min(15,t*.17))*near1;}
function zoomFor(r){return Math.log(EARTH*Math.cos(latOf(car.y)*DEG)*(up/r)/512)/Math.LN2;}
function follow(){free=false;layout();if(map&&map.stop)map.stop();}
function goFree(){if(!free){free=true;layout();}touched=Date.now();}
function fitPad(){var s=shape()==='round'?W*.17:34;return{left:V.x0+s,right:W-V.x1+s,top:V.y0+s+(shape()==='round'?0:16),bottom:H-V.y1+s};}
function fit(x0,y0,x1,y1){if(!map)return;goFree();map.fitBounds([[lonOf(x0),latOf(y1)],[lonOf(x1),latOf(y0)]],{padding:0,bearing:0,pitch:0,duration:0,maxZoom:16});map.setPadding({left:0,right:0,top:0,bottom:0});map.fitBounds([[lonOf(x0),latOf(y1)],[lonOf(x1),latOf(y0)]],{padding:fitPad(),bearing:0,pitch:0,duration:0,maxZoom:16});}
function fitRoutes(l){var a=[1e9,1e9,-1e9,-1e9];l.forEach(function(r){for(var i=plan||r!==route?0:r.i;i<r.x.length;i++){a[0]=Math.min(a[0],r.x[i]);a[1]=Math.min(a[1],r.y[i]);a[2]=Math.max(a[2],r.x[i]);a[3]=Math.max(a[3],r.y[i]);}});fit(a[0],a[1],a[2],a[3]);}
function overview(){if(free&&!plan){follow();return;}if(plan&&plan.routes)fitRoutes(plan.routes);else if(route)fitRoutes([route]);else if(car){var d=5000/mpt(car.y);fit(car.x-d,car.y-d,car.x+d,car.y+d);}}
function zoom(f){if(!map)return;if(free){map.easeTo({zoom:map.getZoom()+(f>1?1:-1),duration:200});touched=Date.now();}else set('zf',Math.max(.3,Math.min(8,S.zf/f)));}

// ---------- Strassennamen: Auf der eigenen Strecke stehen sie fest im Feld unten, nicht auf der Karte ----------
var nfB={},nfK='';
// Auf welcher Strasse fahre ich? Querstrassen an Kreuzungen zaehlen nicht, die bisherige hat Vorrang
function myStreet(){var X=Math.floor(car.x),Y=Math.floor(car.y),m=mpt(car.y),mv=showSpd>2,b=null,bs=1e9,st=route&&!route.done&&route.off<25&&!offSince?route.st[curStep(route)]:null,old=nameFilter.cur;
 for(var a=-1;a<=1;a++)for(var c=-1;c<=1;c++){var t=tiles['14/'+(X+a)+'/'+(Y+c)];if(!t||t.s!==2)continue;var px=car.x-t.x,py=car.y-t.y,e=35/m;t.d.names.forEach(function(q){var l=q.l;for(var i=0;i+3<l.length;i+=2){var x1=l[i],y1=l[i+1],dx=l[i+2]-x1,dy=l[i+3]-y1;if(Math.min(x1,x1+dx)-e>px||Math.max(x1,x1+dx)+e<px||Math.min(y1,y1+dy)-e>py||Math.max(y1,y1+dy)+e<py)continue;var z=dx*dx+dy*dy;if(!z)continue;var u=Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/z)),d=Math.hypot(x1+u*dx-px,y1+u*dy-py)*m;if(d>35)continue;var s=d;if(mv){var h=Math.abs(angle(Math.atan2(dx,-dy)-hdT));if(h>.6&&h<2.54)s+=30;}if(old&&(q.rn||q.ref)===old)s-=7;if(st&&(st.name&&latin(q.rn)===st.name||q.ref&&q.ref===st.ref))s-=25;if(s<bs){bs=s;b={o:q};}}});}
 return b;}
function nameFilter(){if(!map||!mapOk)return;var n=[],r=[];if(!free&&!plan&&!pip){if(route&&!route.done){n=route.rn||[];r=route.rr||[];}else if(showSpd>3&&nameFilter.cur)n=[nameFilter.cur];}var k=n.join('|')+'#'+r.join('|');if(k===nfK)return;nfK=k;['n-road','ref-A','ref-B','ref-M','ref-O'].forEach(function(id){if(!map.getLayer(id))return;var b=nfB[id]||(nfB[id]=map.getFilter(id)),l=id==='n-road'?n:r;map.setFilter(id,l.length?['all',b,['!',['in',['get',id==='n-road'?'name':'ref'],['literal',l]]]]:b);});}

// ---------- Eigene Ebenen fuellen ----------
function put(id,fs){var s=map&&mapOk&&map.getSource(id);if(s)s.setData({type:'FeatureCollection',features:fs});}
function line(c,p){return{type:'Feature',properties:p||{},geometry:{type:'LineString',coordinates:c}};}
function point(c,p){return{type:'Feature',properties:p||{},geometry:{type:'Point',coordinates:c}};}
function coords(o,a,b){var c=[];for(var i=a;i<=b;i++)c.push([lonOf(o.x[i]),latOf(o.y[i])]);return c;}
function at(r,p){var i=0,j=r.cum.length-1;while(j-i>1){var m=(i+j)>>1;if(r.cum[m]<=p)i=m;else j=m;}var L=r.cum[j]-r.cum[i],u=L?Math.min(1,(p-r.cum[i])/L):0;return{i:i,c:[lonOf(r.x[i]+u*(r.x[j]-r.x[i])),latOf(r.y[i]+u*(r.y[j]-r.y[i]))]};}
window.routeAt0=at;
function part(r,a,b){var A=at(r,a),B=at(r,b);return[A.c].concat(coords(r,A.i+1,B.i),[B.c]);}
var incBy={};
function drawInc(){var f=[];incBy={};allInc().forEach(function(o){if(!on(o)||o.exit)return;incBy[o.id]=o;if(o.x.length>1)f.push(line(coords(o,0,o.x.length-1),{k:o.kind}));f.push(point([lonOf(o.x[0]),latOf(o.y[0])],{k:o.kind,id:o.id,t:o.delay?'+'+o.delay+' min':'',p:{jam:1,shut:2,warn:3,work:4}[o.kind]}));});put('inc',f);}
var rtKey='';
var growT=0;
function growRoute(r){if(!S.anim||!mapOk||!r)return;var t0=performance.now(),my=++growT;(function step(){if(my!==growT||!plan||!plan.routes||plan.routes[plan.sel]!==r){if(my===growT)growT=0;drawRoute(true);return;}var u=Math.min(1,(performance.now()-t0)/750),e=1-Math.pow(1-u,3);if(u>=1){growT=0;drawRoute(true);return;}put('rt',[line(part(r,0,Math.max(1,r.len*e)),{k:'r'})]);requestAnimationFrame(step);})();}
function drawRoute(force){if(!mapOk||growT)return;var r=plan&&plan.routes?plan.routes[plan.sel]:plan?null:route,key=r?(plan?'p'+plan.sel:Math.round(r.pos/6))+'/'+r.len+'/'+r.hits.length+'/'+r.off.toFixed(0):'';if(key===rtKey&&!force)return;rtKey=key;var qu=r&&!plan?.22:1;if(map.getLayer('zone')&&map.getPaintProperty('zone','line-opacity')!==.85*qu){map.setPaintProperty('zone','line-opacity',.85*qu);map.setPaintProperty('trail','line-opacity',.8*qu);}
 put('alt',plan&&plan.routes?plan.routes.filter(function(q){return q!==r;}).map(function(q){return line(coords(q,0,q.x.length-1));}):[]);
 if(!r){put('rt',[]);return;}var a=plan?0:r.pos,f=[];if(r.len-a>1)f.push(line(part(r,a,r.len),{k:'r'}));r.hits.forEach(function(h){if(h.q.kind==='jam'&&S.jam&&h.b>a+1)f.push(line(part(r,Math.max(a,h.a),h.b),{k:'jam'}));});put('rt',f);}
function redraw(){if(window.Fuel)Fuel.draw();clearB=false;camDraw();drawSig();drawInc();drawRoute(true);if(window.G){G.drawZones();G.drawTrail();}}
function restyle(){nfB={};nfK='';Road.reset();if(map){mapOk=false;map.setStyle(mkStyle(),{diff:false});}}
function applyTheme(){T=THEMES[S.theme];var r=document.documentElement.style;['bg','ink','dim','acc','panel','line','goal','zone','trail','sky','hor'].forEach(function(k){r.setProperty('--'+k,T[k]);});restyle();}
function startMap(){
 if(!window.maplibregl){mapErr=_t('Die Karte braucht ein neueres \u201eAndroid System WebView\u201c. Bitte im Play Store aktualisieren.');return;}
 maplibregl.addProtocol('nm',function(p){var q=p.url.split('/').slice(3).map(Number);return getTile(q[0],q[1],q[2],true).then(function(r){return{data:r.b.slice(0)};});});
 try{map=new maplibregl.Map({container:'mapv',style:mkStyle(),center:[10.4,51.2],zoom:4.8,attributionControl:false,fadeDuration:0,maxPitch:78,pixelRatio:Math.min(2,window.devicePixelRatio||1),dragRotate:true,localIdeographFontFamily:false,maxTileCacheSize:60});}
 catch(e){mapErr=window.NMWEB?_t('Dieser Browser kann die Karte nicht zeichnen (WebGL fehlt). Bitte iOS und Safari aktualisieren.'):_t('Dieses Ger\u00e4t kann die neue Karte nicht darstellen (WebGL fehlt). Bitte \u201eAndroid System WebView\u201c im Play Store aktualisieren.');map=null;return;}
 map.touchPitch&&map.touchPitch.enable();map.on('style.load',function(){mapOk=true;addIcons();redraw();});map.on('error',function(){});
 ['dragstart','zoomstart','rotatestart','pitchstart'].forEach(function(n){map.on(n,function(e){if(e.originalEvent)goFree();});});map.on('move',function(e){if(e.originalEvent)touched=Date.now();});
 var hold=null,start=null,held=false,m=$('mapv');
 m.addEventListener('pointerdown',function(e){finger=true;held=false;clearTimeout(hold);if(start&&e.isPrimary===false){start=null;return;}var b=m.getBoundingClientRect();start=[e.clientX-b.left,e.clientY-b.top];hold=setTimeout(function(){if(!start||!car||plan)return;held=true;var l=map.unproject(start);pointCard(l.lng,l.lat);},550);},true);
 m.addEventListener('pointermove',function(e){if(!start)return;var b=m.getBoundingClientRect();if(Math.hypot(e.clientX-b.left-start[0],e.clientY-b.top-start[1])>10)clearTimeout(hold);},true);
 ['pointerup','pointercancel'].forEach(function(n){window.addEventListener(n,function(){finger=false;clearTimeout(hold);start=null;},true);});
 map.on('click',function(e){if(held||!mapOk)return;if(Ride.driving()){Ride.bar();return;}var p=e.point,f=map.queryRenderedFeatures([[p.x-16,p.y-16],[p.x+16,p.y+16]],{layers:['fp','inc-p','zone-p','zone','poi'].filter(function(l){return map.getLayer(l);})})[0];
  if(!f){if(!plan)card(null);return;}if(f.layer.id==='fp'){if(!plan)Fuel.card(f.properties.i);}else if(f.layer.id==='inc-p'){var q=incBy[f.properties.id];if(q)incCard(q);}else if(/^zone/.test(f.layer.id))G.zoneCard(f.properties.id);else if(!plan){var c=f.geometry.coordinates,n=f.properties.name?nameOf(f.properties):{fuel:_t('Tankstelle'),parking:_t('Parkplatz'),hospital:_t('Klinik'),charging_station:_t('Ladepunkt')}[f.properties.subclass];card({t:n,s:car?km(dist(lx(c[0]),ly(c[1]),car.x,car.y))+_t(' entfernt'):'',n:n,a:'',lat:c[1],lon:c[0]});}});}
function pointCard(lon,lat){var x=lx(lon),y=ly(lat),n=streetAt(x,y,60)||_t('Punkt auf der Karte');card({t:n,s:car?km(dist(x,y,car.x,car.y))+_t(' entfernt'):'',n:n,a:'',lat:lat,lon:lon});}

// ---------- Bild fuer Bild ----------
function snap(X,Y){var r=route,b=null,bd=40/mpt(Y);for(var i=Math.max(0,r.i-3);i<r.cum.length-1&&r.cum[i]<r.pos+150;i++){var dx=r.x[i+1]-r.x[i],dy=r.y[i+1]-r.y[i],q=dx*dx+dy*dy;if(!q)continue;var u=Math.max(0,Math.min(1,((X-r.x[i])*dx+(Y-r.y[i])*dy)/q)),px=r.x[i]+u*dx,py=r.y[i]+u*dy,d=Math.hypot(px-X,py-Y);if(d<bd){bd=d;b=[px,py];}}return b;}
// ----- Ruhige Fahrt: GPS kommt nur einmal je Sekunde und springt. Das Auto faehrt mit geglaettetem Tempo weiter und holt Fehler sanft auf, nie rueckwaerts.
var gl={v:0,s:0,r:null,ft:0,q:null,tx:0,ty:0,ex:0,ey:0};
function snapS(r,X,Y){var b=null,m=mpt(Y),bd=45/m;for(var i=Math.max(0,r.i-6);i<r.cum.length-1&&r.cum[i]<r.pos+220;i++){var dx=r.x[i+1]-r.x[i],dy=r.y[i+1]-r.y[i],q=dx*dx+dy*dy;if(!q)continue;var u=Math.max(0,Math.min(1,((X-r.x[i])*dx+(Y-r.y[i])*dy)/q)),d=Math.hypot(r.x[i]+u*dx-X,r.y[i]+u*dy-Y);if(d<bd){bd=d;b=r.cum[i]+u*(r.cum[i+1]-r.cum[i]);}}return b;}
function xyAt(r,p){var i=0,j=r.cum.length-1;p=Math.max(0,Math.min(r.len,p));while(j-i>1){var m=(i+j)>>1;if(r.cum[m]<=p)i=m;else j=m;}var L=r.cum[j]-r.cum[i],u=L?Math.min(1,(p-r.cum[i])/L):0;return[r.x[i]+u*(r.x[j]-r.x[i]),r.y[i]+u*(r.y[j]-r.y[i])];}
function clampN(v,a,b){return v<a?a:v>b?b:v;}
function glide(dt,now){var age=(now-fix.t)/1000,m=mpt(fix.y),v=fix.v>1.2?fix.v:0;if(age>5){spd=0;v=0;}age=Math.min(2.2,age);gl.v+=(v-gl.v)*(1-Math.exp(-dt*3));if(!v&&gl.v<.5)gl.v=0;
 function pace(e){var w=gl.v;if(!w)return Math.abs(e)<7?0:clampN(e,-3,5);return Math.max(0,w+clampN(e*.55,-.5*w,Math.max(3,.3*w)));}
 if(route&&!route.done&&route.off<28){if(fix.t!==gl.ft||gl.r!==route){gl.ft=fix.t;gl.q=snapS(route,fix.x,fix.y);}
  if(gl.q!==null){var goal=Math.min(route.len,gl.q+v*age);if(gl.r!==route){var c=snapS(route,car.x,car.y);gl.s=c===null?goal:c;gl.r=route;var p0=xyAt(route,gl.s);gl.ex=car.x-p0[0];gl.ey=car.y-p0[1];}
   var e=goal-gl.s;if(Math.abs(e)>80)gl.s=goal;else gl.s=clampN(gl.s+pace(e)*dt,0,route.len);var k=Math.exp(-dt*2);gl.ex*=k;gl.ey*=k;var p=xyAt(route,gl.s),a=xyAt(route,gl.s-3),b=xyAt(route,gl.s+Math.max(6,gl.v*.55));car.x=p[0]+gl.ex;car.y=p[1]+gl.ey;return gl.v>.8&&Math.hypot(b[0]-a[0],b[1]-a[1])*m>3?Math.atan2(b[0]-a[0],-(b[1]-a[1])):null;}}
 gl.r=null;if(fix.t!==gl.ft){gl.ft=fix.t;gl.tx=fix.x;gl.ty=fix.y;if(v>2.5){var n=near(fix.x,fix.y,12,function(t2,f){t2.d.roads.forEach(function(r){f(r.l,r);});});if(n){var l=n.o.l,h=Math.atan2(l[n.i+2]-l[n.i],-(l[n.i+3]-l[n.i+1])),df=Math.abs(angle(h-hdT));if(df<.5||df>Math.PI-.5){gl.tx=n.t.x+l[n.i]+n.u*(l[n.i+2]-l[n.i]);gl.ty=n.t.y+l[n.i+1]+n.u*(l[n.i+3]-l[n.i+1]);}}}}
 var dx=(gl.tx-car.x)*m+Math.sin(hdT)*v*age,dy=(gl.ty-car.y)*m-Math.cos(hdT)*v*age;if(Math.hypot(dx,dy)>80){car.x+=dx/m;car.y+=dy/m;return null;}var sn=Math.sin(hd),cs=-Math.cos(hd),fw=pace(dx*sn+dy*cs),la=dx*-cs+dy*sn;la=!gl.v&&Math.abs(la)<7?0:clampN(la*1.1,-6,6);car.x+=(sn*fw-cs*la)*dt/m;car.y+=(cs*fw+sn*la)*dt/m;return null;}
function edge(px,py,ins){var ro=shape()==='round';if(ro){var a=px-W/2,b=py-H/2,L=Math.hypot(a,b),R=W/2-ins;return L<=R?[px,py,false]:[W/2+a*R/L,H/2+b*R/L,true];}var dx=px-ox,dy=py-oy,f=1;if(dx>0)f=Math.min(f,(V.x1-ins-ox)/dx);if(dx<0)f=Math.min(f,(V.x0+ins-ox)/dx);if(dy>0)f=Math.min(f,(V.y1-ins-oy)/dy);if(dy<0)f=Math.min(f,(V.y0+ins-oy)/dy);return[ox+dx*f,oy+dy*f,f<1];}
function flag(id,o){var e=$(id);if(!o||!map||!car){if(e.style.display!=='none')e.style.display='none';return;}var gx=lx(o.lon),gy=ly(o.lat),d=dist(gx,gy,car.x,car.y),ppm=512*Math.pow(2,map.getZoom())/(EARTH*Math.cos(latOf(car.y)*DEG)),p;
 if(free||d*ppm<H*1.2)p=map.project([o.lon,o.lat]);else{var a=Math.atan2(gx-car.x,-(gy-car.y))-map.getBearing()*DEG;p={x:ox+Math.sin(a)*9999,y:oy-Math.cos(a)*9999};}var q=edge(p.x,p.y,18);e.style.display='block';e.style.transform='translate('+q[0].toFixed(1)+'px,'+q[1].toFixed(1)+'px) rotate(45deg) scale('+(q[2]?.8:1)+')';}
// Autobreite richtet sich nach der gezeichneten Strasse, mit einer Mindestgroesse zum Erkennen
var bigNow=0,carCls='minor';
function carBig(dt){var z=map.getZoom(),mw=/motorway|trunk/.test(carCls),w=clampN(roadPx(carCls,z)*(mw?.42:.62),pip?9:13,44)/27.9;if(free)w=Math.min(w,.62);bigNow=bigNow?bigNow+(w-bigNow)*(1-Math.exp(-dt*3)):w;return bigNow;}
var batLow=false;try{navigator.getBattery&&navigator.getBattery().then(function(b){function f(){batLow=!b.charging&&b.level<=.2;}f();b.onlevelchange=b.onchargingchange=f;}).catch(function(){});}catch(e){}
function eco(){return S.eco||batLow;}
function frame(){requestAnimationFrame(frame);var now=performance.now(),dt=Math.min(.1,(now-(frame.l||now))/1000);if(document.hidden){frame.l=now;return;}if(eco()&&now-(frame.l||0)<31||!demo&&!spd&&!showSpd&&!finger&&!free&&now-(frame.l||0)<90&&!Object.keys(Live.friends()).length)return;frame.l=now;
 if(demo)stepDemo(dt);
 if(!car)return;
 var ht=fix&&!demo?glide(dt,now):null;
 hd=angle(hd+angle((ht===null?hdT:ht)-hd)*(1-Math.exp(-dt*5)));showSpd+=(spd-showSpd)*(1-Math.exp(-dt*3));if(showSpd<.2&&spd===0)showSpd=0;range+=(targetRange()-range)*(1-Math.exp(-dt*2));
 if(!frame.n||now-frame.n>500){frame.n=now;loadNear();}
 if(openW||!map)return;
 var tp3=third(),want=tp3?74-5*near1:S.d3&&S.rot?52+9*near1:0;lookNow+=(lookTurn()-lookNow)*(1-Math.exp(-dt*2.2));var cb=near1>.45&&S.d3;if(cb!==clearB&&mapOk&&map.getLayer('bld3')){clearB=cb;map.setPaintProperty('bld3','fill-extrusion-opacity-transition',{duration:500,delay:0});map.setPaintProperty('bld3','fill-extrusion-opacity',cb?.3:.78);}if(!free){pitchNow+=(want-pitchNow)*(1-Math.exp(-dt*4));var cm=[car.x,car.y,Math.min(19.4,zoomFor(range)),S.rot?hd/DEG+lookNow:0,pitchNow,ox,oy,W,H],ol=frame.cm,pxm=512*Math.pow(2,cm[2])/N;if(!finger&&(!ol||frame.mv||Math.hypot(cm[0]-ol[0],cm[1]-ol[1])*pxm>.12||Math.abs(cm[2]-ol[2])>.0008||Math.abs(cm[3]-ol[3])>.025||Math.abs(cm[4]-ol[4])>.02||cm[5]!==ol[5]||cm[6]!==ol[6]||cm[7]!==ol[7]||cm[8]!==ol[8])){frame.cm=cm;frame.mv=false;map.jumpTo({center:[lonOf(car.x),latOf(car.y)],zoom:Math.min(19.4,zoomFor(range)),bearing:S.rot?hd/DEG+lookNow:0,pitch:pitchNow,padding:padding()});}}else if(!plan&&!finger&&spd>3&&Date.now()-touched>20000)follow();
 var p=free||finger?map.project([lonOf(car.x),latOf(car.y)]):{x:ox,y:oy},c=$('car').style;c.display='block';c.transform='translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px)';var th=angle(hd-map.getBearing()*DEG),big=carBig(dt);
 if(Car.cfg().sym==='arrow')$('cararr').style.transform='perspective(400px) rotateX('+(map.getPitch()*.8).toFixed(1)+'deg) rotate('+(th/DEG).toFixed(1)+'deg) scale('+big.toFixed(2)+')';var yw=angle(hd-(frame.h===undefined?hd:frame.h))/Math.max(.008,dt);frame.h=hd;Car.step(dt,yw,th,map.getPitch(),big);
 $('needle').style.transform='rotate('+(-map.getBearing()).toFixed(1)+'deg)';flag('goalm',plan?plan.goal:S.goal);flag('pinm',pin);Live.frame(dt);Extra.frame();
 var sk=$('sky').style;if(tp3&&pitchNow>62){var hz=Math.round(oy-1.5*H*Math.tan((90-map.getPitch())*DEG));sk.display='block';if(frame.hz!==hz){frame.hz=hz;sk.setProperty('--hz',Math.max(-H,hz)+'px');}}else if(sk.display!=='none')sk.display='none';}

// ---------- Position ----------
var fix=null,car=null,hd=0,hdT=0,spd=0,showSpd=0,demo=null,lastGps=0;
// Wird von der Android-Huelle aufgerufen
window.onGps=function(lat,lon,v,b,acc,gps,alt,mock){if(demo)return;var now=Date.now();if(!gps&&now-lastGps<8000)return;if(gps)lastGps=now;
 var h=(b>=0&&v>1.2)?b*DEG:null;setFix(lx(lon),ly(lat),v>=0?v:0,h,acc);store('last',[lat,lon]);if(gps){Live.fix(!!mock);Crew.fix(fix.x,fix.y,fix.v,acc||99);}if(gps)Car.fix(fix.x,fix.y,fix.v,acc||99,!!mock);if(gps)G.fix(fix.x,fix.y,fix.v,h,acc||99,typeof alt==='number'&&alt>-900?alt:null,!!mock);};
function setFix(x,y,v,b,acc){fix={x:x,y:y,v:v,t:performance.now(),acc:acc||0};spd=v;if(b!==null)hdT=b;if(!car||Math.abs(car.x-x)+Math.abs(car.y-y)>.4)car={x:x,y:y};}
function angle(a){while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a;}
function near(x,y,max,f){var best=null,m=max/mpt(y),tx=Math.floor(x),ty=Math.floor(y);for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){var t=tiles['14/'+(tx+a)+'/'+(ty+b)];if(t&&t.s===2)f(t,function(l,o){
 for(var i=0;i+3<l.length;i+=2){var ax=l[i]+t.x,ay=l[i+1]+t.y,dx=l[i+2]-l[i],dy=l[i+3]-l[i+1],q=dx*dx+dy*dy;if(!q)continue;var u=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/q)),d=Math.hypot(ax+u*dx-x,ay+u*dy-y);if(d<m){m=d;best={o:o,t:t,i:i,u:u,d:d};}}});}return best;}
function streetAt(x,y,m){var n=near(x,y,m,function(t,f){t.d.names.forEach(function(q){f(q.l,q);});});return n?n.o.n:'';}

// ---------- Probefahrt ohne GPS ----------
function startDemo(){var p=load('last',(LANG==='sr'?[44.8125,20.4612]:[48.1386,11.5735]));if(route){route=null;routeAt=0;}demo={x:lx(p[1]),y:ly(p[0]),line:null,v:0};fix=null;G.stop();setFix(demo.x,demo.y,0,null);follow();hide();}
function stopDemo(){route=null;routeAt=0;demo=null;fix=null;spd=0;G.stop();hide();}
function wp(q,i){return[q.t.x+q.r.l[i],q.t.y+q.r.l[i+1]];}
function choices(x,y,from,old){var eps=6/mpt(y),out=[],tx=Math.floor(x),ty=Math.floor(y);for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){var t=tiles['14/'+(tx+a)+'/'+(ty+b)];if(!t||t.s!==2)continue;t.d.roads.forEach(function(r){var l=r.l;for(var i=0;i<l.length;i+=2){if(Math.abs(l[i]+t.x-x)>eps||Math.abs(l[i+1]+t.y-y)>eps)continue;
 [1,-1].forEach(function(dir){var j=i+2*dir;if(j<0||j>=l.length)return;if(r.one===1&&dir<0||r.one===-1&&dir>0)return;var h=Math.atan2(l[j]-l[i],-(l[j+1]-l[i+1])),dv=Math.abs(angle(h-from));if(dv<2.2)out.push({t:t,r:r,i:i,dir:dir,h:h,dv:dv});});}});}return out;}
function stepDemo(dt){var d=demo;if(route){demoRoute(d,dt);return;}if(d.onRoute){d.onRoute=false;d.line=null;}
 if(!d.line){var n=near(d.x,d.y,1500,function(t,f){t.d.roads.forEach(function(r){if(r.c>0)f(r.l,r);});});if(!n)return;d.line={t:n.t,r:n.o,i:n.i,dir:n.o.one===-1?-1:1};if(d.line.dir<0)d.line.i+=2;var s=wp(d.line,d.line.i);d.x=s[0];d.y=s[1];d.h=hdT;}
 var lim=[33,16,12][d.line.r.c],left=(d.v*dt)/mpt(d.y),j,guard=0;
 while(left>0&&guard++<60){j=d.line.i+2*d.line.dir;if(j<0||j>=d.line.r.l.length){turn(d);continue;}
  var q=wp(d.line,j),dx=q[0]-d.x,dy=q[1]-d.y,L=Math.hypot(dx,dy);if(L>1e-9)d.h=Math.atan2(dx,-dy);
  if(L>left){d.x+=dx/L*left;d.y+=dy/L*left;left=0;}else{d.x=q[0];d.y=q[1];left-=L;d.line.i=j;turn(d);}}
 var bend=Math.abs(angle(d.h-hd)),target=lim*(bend>.5?.45:1);d.v+=Math.max(-7*dt,Math.min(3.2*dt,target-d.v));place(d);}
function place(d){if(G)G.fix(d.x,d.y,d.v,null,5,null,false);fix={x:d.x,y:d.y,v:0,t:performance.now()};spd=d.v;if(d.h!==undefined)hdT=d.h;car={x:d.x,y:d.y};}
function turn(d){var c=choices(d.x,d.y,d.h),end=d.line.i+2*d.line.dir;end=end<0||end>=d.line.r.l.length;
 if(!c.length){if(end){d.line.dir*=-1;d.h=angle(d.h+Math.PI);}return;}
 c.sort(function(a,b){return a.dv-b.dv;});var pick=null,side=c.filter(function(q){return q.dv>.6&&q.dv<2;});
 if(side.length&&Math.random()<.12)pick=side[Math.floor(Math.random()*side.length)];else if(end||c[0].dv<.02)pick=c[0];if(pick)d.line=pick;}

// ---------- Route ----------
var route=null,plan=null,offer=null,routeBusy=false,routeAt=0,routeErr='',offSince=0,noBear=false;
var OSRM='https://routing.openstreetmap.de/routed-car/route/v1/driving/';
function askRoutes(goal,alts){routeAt=Date.now();if(goal.o&&!alts)return valh(goal,goal.o).then(function(l){return l.length?l:osrm(goal,false);},function(){return osrm(goal,false);});return osrm(goal,alts);}
function osrm(goal,alts){var via=!alts&&goal.via||[],bear=spd>3&&!noBear,P=[[lonOf(car.x),latOf(car.y)]].concat(via.map(function(q){return[q[1],q[0]];}),[[goal.lon,goal.lat]]);
 var u=OSRM+P.map(function(q){return q[0].toFixed(6)+','+q[1].toFixed(6);}).join(';')+'?overview=full&geometries=geojson&steps=true'+(alts?'&alternatives=3':'')+(via.length?'&waypoints=0;'+(P.length-1):'')+(bear?'&bearings='+((Math.round(hdT/DEG)%360+360)%360)+',60'+P.slice(1).map(function(){return';';}).join(''):'');
 return timeout(fetch(u),25000).then(function(r){return r.json();}).then(function(j){if(j.code!=='Ok'){if(via.length){goal.via=null;return osrm(goal,alts);}if(bear){noBear=true;return osrm(goal,alts);}var e=new Error('none');e.none=true;throw e;}noBear=false;return j.routes.map(makeRoute);});}
// Zweite Quelle: Valhalla (FOSSGIS) kann Autobahnen und Maut meiden. Antwortet im selben Format wie OSRM.
var VOPT={noh:{use_highways:0},not:{use_tolls:0},eco:{top_speed:100,use_highways:.4}};
function unline(s){var c=[],i=0,a=0,b=0;function n(){var r=0,k=0,q;do{q=s.charCodeAt(i++)-63;r|=(q&31)<<k;k+=5;}while(q>=32);return r&1?~(r>>1):r>>1;}while(i<s.length){a+=n();b+=n();c.push([b/1e6,a/1e6]);}return c;}
// Die beiden Dienste schaetzen Fahrzeiten verschieden. VK gleicht Valhalla an OSRM an, sonst waere der Vergleich unfair.
var VK=1;function valh(goal,o,base){var A={lat:+latOf(car.y).toFixed(6),lon:+lonOf(car.x).toFixed(6)};if(spd>3){A.heading=(Math.round(hdT/DEG)%360+360)%360;A.heading_tolerance=60;}
 return timeout(fetch('https://valhalla1.openstreetmap.de/route',{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({locations:[A,{lat:goal.lat,lon:goal.lon}],costing:'auto',costing_options:{auto:VOPT[o]||{}},alternates:o==='alt'?2:undefined,format:'osrm',shape_format:'geojson',units:'kilometers'})}),25000).then(function(r){return r.json();}).then(function(j){var l=(j.routes||[]).slice(0,o==='alt'?3:1);if(base&&l[0]&&l[0].duration>0&&l[0].distance>0)VK=clampN(base.sec/base.len/(l[0].duration/l[0].distance),.55,1.3);return l.map(function(r){r.duration*=VK;r.legs.forEach(function(q){q.steps.forEach(function(e){e.duration*=VK;});});if(typeof r.geometry==='string')r.geometry={coordinates:unline(r.geometry)};r.legs.forEach(function(l){l.steps.forEach(function(q){q.maneuver=q.maneuver||{type:'turn'};q.destinations=q.destinations||'';});});var m=makeRoute(r);m.o=o==='alt'?'':o;return m;});});}
// Fast dieselbe Strecke? Dann nicht doppelt anbieten
function sameWay(a,b){var n=0;for(var i=1;i<=20;i++){var p=xyAt(a,a.len*i/21),m=mpt(p[1]),ok=false;for(var k=0;k<b.x.length-1&&!ok;k++){var dx=b.x[k+1]-b.x[k],dy=b.y[k+1]-b.y[k];if(Math.abs(p[0]-b.x[k])*m>Math.abs(dx)*m+90||Math.abs(p[1]-b.y[k])*m>Math.abs(dy)*m+90)continue;var q=dx*dx+dy*dy,u=q?Math.max(0,Math.min(1,((p[0]-b.x[k])*dx+(p[1]-b.y[k])*dy)/q)):0;if(Math.hypot(b.x[k]+u*dx-p[0],b.y[k]+u*dy-p[1])*m<80)ok=true;}if(ok)n++;}return n>=18;}
function addRoutes(l,m){m.forEach(function(r){var s=l.filter(function(q){return sameWay(r,q);})[0];if(!s)l.push(r);else if(r.o&&!s.o&&r.o!=='eco')s.o=r.o;});return l;}
// Wofuer steht ein Vorschlag? Jede Route bekommt hoechstens zwei Gruende
function reasons(l){var f=l[best(l)],mn=function(k){return l.reduce(function(a,b){return b[k]<a[k]?b:a;});},E=mn('el'),K2=mn('len'),C=mn('nt'),mw=l.some(function(r){return r.mw>r.len*.12;});return l.map(function(r){var o=[];if(r===f&&l.length>1)o.push(_t('schnellste'));if(r===E&&l.length>1&&(r===f||E.el<f.el*.97))o.push(_t('sparsamste'));if(mw&&r.mw<r.len*.03)o.push(_t('ohne Autobahn'));if(r.o==='not')o.push(_t('ohne Maut'));if(!mw&&r.o==='noh'&&r!==f)o.push(_t('\u00fcber Land'));if(r===C&&l.length>1&&C.nt<=f.nt*.75&&r!==f)o.push(_t('entspannt'));if(!o.length&&r===K2&&l.length>1&&r.len<f.len*.98)o.push(_t('k\u00fcrzeste'));return o.slice(0,2);});}
function wish(l){var f=best(l),t0=secLeft(l[f]),k={eco:'el',calm:'nt',noh:'mw'}[S.rp];if(!k)return f;var b=f;l.forEach(function(r,i){if(secLeft(r)<=t0*(k==='mw'?2:1.4)&&!shutOn(r)&&r[k]<l[b][k]*.97)b=i;});return b;}
// Verbrauch haengt vom Tempo ab: Stop-and-go und Vollgas kosten mehr als ruhige Landstrasse (grobe Naeherung)
function thirst(d,s){var v=s>0?d/s*3.6:50;return v<20?1.45:v<35?1.2:v<55?1.02:v<80?.86:v<100?.9:v<115?1.03:v<130?1.2:1.35;}
function makeRoute(r){var c=r.geometry.coordinates,x=[],y=[],cum=[0],i;for(i=0;i<c.length;i++){x.push(lx(c[i][0]));y.push(ly(c[i][1]));if(i)cum.push(cum[i-1]+Math.hypot(x[i]-x[i-1],y[i]-y[i-1])*mpt(y[i]));}
 var st=[],at=0,left=r.duration,refs={},big={},rn={},rr={},el=0,mw=0,nt=0;r.legs.forEach(function(l){l.steps.forEach(function(q){if(q.name)rn[q.name]=1;String(q.ref||'').split(';').forEach(function(f){if(f.trim())rr[f.trim()]=1;});if(q.ref)rr[q.ref]=1;el+=q.distance*thirst(q.distance,q.duration);if(/^(A|E) ?\d/.test(q.ref||''))mw+=q.distance;st.push({at:at,m:q.maneuver,name:latin(q.name),ref:latin(q.ref),dest:latin(q.destinations),d:q.distance,t:q.duration,left:left});at+=q.distance;left-=q.duration;
   (String(q.ref||'').match(/\bA \d+\w?/g)||[]).forEach(function(f){refs[f.replace(' ','')]=1;});var n=latin((q.ref||'').split(';')[0]||q.name);if(n)big[n]=(big[n]||0)+q.distance;});});
 var len=cum[cum.length-1],k=at?len/at:1;st.forEach(function(q){q.at*=k;q.d*=k;});
 var lan=[],vi=0,si=0;r.legs.forEach(function(l){l.steps.forEach(function(q){var me=st[si++];(q.intersections||[]).forEach(function(g,n){if(!g.lanes||g.lanes.length<2||!g.location||!g.lanes.some(function(e){return!e.valid;}))return;if(!n){me.lanes=g.lanes;return;}for(var i=vi;i<c.length;i++)if(Math.abs(c[i][0]-g.location[0])<2e-5&&Math.abs(c[i][1]-g.location[1])<2e-5){vi=i;lan.push({at:cum[i],lanes:g.lanes});break;}});});});
 st.forEach(function(q){if(!plain(q)&&q.m.type!=='arrive')nt++;});return{rn:Object.keys(rn),rr:Object.keys(rr),el:el,mw:mw,nt:nt,x:x,y:y,cum:cum,len:len,st:st,sec:r.duration,refs:Object.keys(refs),via:Object.keys(big).sort(function(a,b){return big[b]-big[a];}).slice(0,2).join(', '),i:0,pos:0,off:0,px:x[0],py:y[0],first:true,hits:[],lan:lan};}
function delayOf(r){var s=0;r.hits.forEach(function(h){if(h.delay&&h.b>r.pos)s+=h.delay*Math.min(1,(h.b-r.pos)/Math.max(1,h.b-h.a));});return s*60;}
function secLeft(r){var c=r.st[curStep(r)];return Math.max(0,c.left-(c.d?Math.min(1,(r.pos-c.at)/c.d)*c.t:0))+delayOf(r);}
function shutOn(r){return r.hits.some(function(h){return h.q.kind==='shut'&&h.b>r.pos;});}
function best(l){var b=0;function c(r){return secLeft(r)+(shutOn(r)?3600:0);}l.forEach(function(r,i){if(c(r)<c(l[b]))b=i;});return b;}
// Ziel gewaehlt: Vorschlaege zeigen
function openPlan(lat,lon,name){card(null);if(!car){say(_t('Warte noch auf GPS'));return;}var g={lat:lat,lon:lon,name:name||'',t:Date.now()};plan={goal:g,routes:null,sel:0,err:''};planView();
 function live(){return plan&&plan.goal===g;}function rate(){return Promise.all([loadRoads(refsOf(plan.routes)),openTraffic().catch(function(){})]).then(function(){if(!live())return;plan.routes.forEach(matchTraffic);if(!plan.touched)plan.sel=wish(plan.routes);planView();});}
 function more2(q){if(!live())return;if(!q.length){plan.ready=true;planView();return;}var t1=Math.max(0,1150-(Date.now()-routeAt));setTimeout(function(){if(!live())return;routeAt=Date.now();valh(g,q[0],q[0]==='alt'?plan.routes[0]:null).catch(function(){return[];}).then(function(l){if(!live())return;var s=plan.routes[plan.sel],n=plan.routes.length;var bt=secLeft(plan.routes[best(plan.routes)]);addRoutes(plan.routes,l.filter(function(r){return r.sec<bt*(r.o==='noh'?2:1.5)+180;}));if(plan.routes.length>n){plan.routes=plan.routes.slice(0,5);plan.sel=Math.max(0,plan.routes.indexOf(s));if(!plan.touched)fitRoutes(plan.routes);}rate().then(function(){more2(plan&&plan.routes&&plan.routes.length>4?[]:q.slice(1));});});},t1);}
 var wait=Math.max(0,1100-(Date.now()-routeAt));setTimeout(function(){if(!live())return;askRoutes(g,true).then(function(l){if(!live())return;plan.routes=addRoutes([],l);plan.sel=wish(plan.routes);fitRoutes(plan.routes);planView();
   var mw=l.some(function(r){return r.mw>r.len*.12;}),q=[];if(l[0].len>2500){if(plan.routes.length<3)q.push('alt');q.push('noh');if(mw&&!inDE())q.push('not');if(l[0].len>12000||plan.routes.length<2)q.push('eco');}rate().then(function(){more2(q);});},
  function(e){if(live()){plan.err=e.none?_t('Dorthin gibt es keine Autoroute.'):_t('Die Route braucht Internet. Bitte pr\u00fcfen und nochmal versuchen.');planView();}});},wait);}
function refsOf(l){var o={};l.forEach(function(r){r.refs.forEach(function(k){o[k]=1;});});return Object.keys(o).slice(0,12);}
function startPlan(){camClear();var r=plan.routes[plan.sel],pg=plan.goal;if(Ride.propose(pg,r)){plan=null;planView();follow();return;}pg.o=r.o||(S.rp==='noh'&&r.mw<r.len*.03?'noh':'');set('goal',pg);Ride.learn(pg);plan=null;planView();route=r;routeErr='';offSince=0;offer=null;follow();track();}
function endRoute(){Ride.ended();set('goal',null);route=null;routeErr='';offSince=0;offer=null;if(plan){plan=null;planView();}follow();}
function reroute(){if(!S.goal||!car||routeBusy)return;var now=Date.now();if(now-routeAt<(routeAt&&(route||routeErr)?15000:1100))return;routeBusy=true;var goal=S.goal;
 askRoutes(goal,false).then(function(l){routeBusy=false;if(S.goal!==goal)return;route=l[0];routeErr='';offSince=0;offer=null;matchTraffic(route);track();trafficAt=0;},function(e){routeBusy=false;if(S.goal===goal)routeErr=route?'':e.none?_t('Keine Route gefunden'):_t('Route geht nur mit Internet');});}
function track(){var r=route;if(!r||!car)return;var X=fix?fix.x:car.x,Y=fix?fix.y:car.y,m=mpt(Y),bd=1e12,a=r.first?0:Math.max(0,r.i-8),b=r.cum.length-1;
 for(var i=a;i<b;i++){if(!r.first&&r.cum[i]>r.pos+1500)break;var dx=r.x[i+1]-r.x[i],dy=r.y[i+1]-r.y[i],q=dx*dx+dy*dy,u=q?Math.max(0,Math.min(1,((X-r.x[i])*dx+(Y-r.y[i])*dy)/q)):0,px=r.x[i]+u*dx,py=r.y[i]+u*dy,d=Math.hypot(px-X,py-Y)*m;if(d<bd){bd=d;r.i=i;r.px=px;r.py=py;r.pos=r.cum[i]+u*(r.cum[i+1]-r.cum[i]);}}
 r.off=bd;r.first=false;var now=Date.now();
 if(bd>45+Math.min(40,fix&&fix.acc||0)&&!demo){if(!offSince)offSince=now;if(now-offSince>4000&&spd>1.5)reroute();}else offSince=0;
 if(r.len-r.pos<30&&bd<50&&!r.done)r.done=now;
 if(r.done&&now-r.done>12000){endRoute();say(_t('Ziel erreicht'));}}
function curStep(r){var k=0;for(var i=0;i<r.st.length;i++)if(r.st[i].at<=r.pos+4)k=i;return k;}
function nextStep(){var r=route;for(var i=curStep(r)+1;i<r.st.length;i++)if(!plain(r.st[i]))return r.st[i];return r.st[r.st.length-1];}
function thenStep(q){var r=route,i=r.st.indexOf(q);for(i++;i<r.st.length;i++)if(!plain(r.st[i]))return r.st[i].at-q.at<190?r.st[i]:null;return null;}
function demoRoute(d,dt){var r=route;d.onRoute=true;var q=r.st[curStep(r)],n=nextStep(),v=q.t>0?Math.max(6,Math.min(36,q.d/q.t*1.1)):10,left=n.at-r.pos;if(left<90)v=Math.min(v,6+left/7);if(r.len-r.pos<2)v=0;
 d.v=Math.max(0,d.v+Math.max(-8*dt,Math.min(3.2*dt,v-d.v)));var p=Math.min(r.len,r.pos+d.v*dt),i=r.i;while(i<r.cum.length-2&&r.cum[i+1]<p)i++;var L=r.cum[i+1]-r.cum[i],u=L?(p-r.cum[i])/L:0;d.x=r.x[i]+u*(r.x[i+1]-r.x[i]);d.y=r.y[i]+u*(r.y[i+1]-r.y[i]);if(L>.5)d.h=Math.atan2(r.x[i+1]-r.x[i],-(r.y[i+1]-r.y[i]));
 r.i=i;r.pos=p;r.px=d.x;r.py=d.y;place(d);}
// Welche Spuren jetzt zeigen? Erst die vor der Abbiegung, sonst die an der naechsten Kreuzung
function lanesNow(){var q=nextStep(),d=q.at-route.pos,far=Math.max(260,Math.min(1100,showSpd*24));if(q.lanes&&d<far)return{l:q.lanes,w:q.m.modifier||'straight',f:q.m.type==='fork'||/ramp/.test(q.m.type)};for(var i=0;i<route.lan.length;i++){var o=route.lan[i],e=o.at-route.pos;if(e>-5&&e<Math.min(170,d-60))return{l:o.lanes,w:'straight'};if(e>200)break;}return null;}
var LA={straight:0,left:-90,right:90,'slight left':-42,'slight right':42,'sharp left':-135,'sharp right':135,uturn:180};
function laneSvg(n,want){var ind=(n.indications||[]).filter(function(k){return LA[k]!==undefined;});if(!ind.length)ind=['straight'];var pick=ind[0],w=LA[want]||0,bd=1e9;ind.forEach(function(k){var d=Math.abs(LA[k]-w);if(d<bd){bd=d;pick=k;}});ind.sort(function(a,b){return(a===pick)-(b===pick);});
 return'<svg viewBox="0 0 34 40" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round">'+ind.map(function(k){var A=LA[k],p,ex,ey,a=A*DEG,x=Math.sin(a),y=-Math.cos(a);if(k==='uturn'){p='M22 37V15a6 6 0 0 0-12 0v8';ex=10;ey=24;x=0;y=1;}else if(!A){p='M17 37V6';ex=17;ey=5;}else{ex=17+12.5*x;ey=18+12.5*y;p='M17 37V26Q17 18 '+ex.toFixed(1)+' '+ey.toFixed(1);}
  return'<path class="'+(k===pick?'go':'no')+'" d="'+p+'M'+(ex-6*x+5.5*y).toFixed(1)+' '+(ey-6*y-5.5*x).toFixed(1)+'L'+ex.toFixed(1)+' '+ey.toFixed(1)+'L'+(ex-6*x-5.5*y).toFixed(1)+' '+(ey-6*y+5.5*x).toFixed(1)+'"/>';}).join('')+'</svg>';}
function laneHtml(o){if(!o)return'';return o.l.slice(0,8).map(function(n){return'<i class="'+(n.valid?'ok':'')+'">'+laneSvg(n,o.w)+'</i>';}).join('');}
function plain(q){var t=q.m.type,o=q.m.modifier||'';return t==='depart'||t==='notification'||t==='exit roundabout'||t==='exit rotary'||((t==='new name'||t==='continue')&&(o===''||/straight|slight/.test(o)));}
function stepText(q){var t=q.m.type,o=q.m.modifier||'',l=/left/.test(o)?0:/right/.test(o)?1:2,w;function k(a){return a[l];}
 if(t==='arrive')return k([_t('Ziel liegt links'),_t('Ziel liegt rechts'),_t('Ziel')]);
 if(t==='roundabout'||t==='rotary')w=q.m.exit?_t('Im Kreisverkehr: Ausfahrt {0}').replace('{0}',q.m.exit):_t('Im Kreisverkehr');
 else if(t==='on ramp')w=k([_t('Auffahrt links nehmen'),_t('Auffahrt rechts nehmen'),_t('Auffahrt nehmen')]);else if(t==='off ramp')w=k([_t('Ausfahrt links nehmen'),_t('Ausfahrt rechts nehmen'),_t('Ausfahrt nehmen')]);
 else if(t==='merge')w=_t('Einf\u00e4deln');else if(o==='uturn')w=_t('Wenden');else if(l===2)w=_t('Geradeaus');
 else if(t==='fork'||/slight/.test(o))w=k([_t('Links halten'),_t('Rechts halten')]);else if(/sharp/.test(o))w=k([_t('Scharf links abbiegen'),_t('Scharf rechts abbiegen')]);else w=k([_t('Links abbiegen'),_t('Rechts abbiegen')]);
 var n=q.dest&&/ramp|fork/.test(t)?_t('Richtung ')+q.dest.split(': ').pop().split(',').slice(0,2).join(','):(q.name||q.ref);
 return n?w+'\n'+n:w;}
function stepIcon(q){var t=q.m.type,o=q.m.modifier||'',A={left:-90,right:90,'slight left':-40,'slight right':40,'sharp left':-135,'sharp right':135}[o]||0,s='<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">';
 if(t==='arrive')return s+'<path d="M24 6 42 24 24 42 6 24Z"/><circle cx="24" cy="24" r="4" fill="currentColor" stroke="none"/></svg>';
 if(o==='uturn')return s+'<path d="M34 42V20a10 10 0 0 0-20 0v14M6 27l8 8 8-8"/></svg>';
 if(t==='roundabout'||t==='rotary'){var a=((q.m.bearing_after-q.m.bearing_before+540)%360-180)*DEG,sx=Math.sin(a),sy=-Math.cos(a),X=24+21*sx,Y=24+21*sy;return s+'<circle cx="24" cy="24" r="7" stroke-width="5"/><path stroke-width="5" d="M24 46V31M'+(24+7*sx)+' '+(24+7*sy)+'L'+X+' '+Y+'M'+(X-5*sx+6*sy)+' '+(Y-5*sy-6*sx)+'L'+X+' '+Y+'L'+(X-5*sx-6*sy)+' '+(Y-5*sy+6*sx)+'"/></svg>';}
 var r=A*DEG,x=Math.sin(r),y=-Math.cos(r),bx=24-9*x,by=A?26:24,ex=bx+(A?21:18)*x,ey=by+(A?21:18)*y;
 return s+'<path d="M'+bx+' 44V'+by+'L'+ex+' '+ey+'M'+(ex-9*x+9*y)+' '+(ey-9*y-9*x)+'L'+ex+' '+ey+'L'+(ex-9*x-9*y)+' '+(ey-9*y+9*x)+'"/></svg>';}

// ---------- Verkehr: Autobahn GmbH (offiziell, kostenlos, ohne Konto) ----------
var AB='https://verkehr.autobahn.de/o/autobahn/',roads={},trafficAt=0,trafficBusy=false,trafficErr=false,openInc={},myRoads=[],extra=load('extra',[]),offerAt=0;
function getJ(u){return timeout(fetch(u),15000).then(function(r){if(r.status===404)return{};if(!r.ok)throw new Error('HTTP');return r.json();});}
function parse(kind,road,a){return(a||[]).filter(function(q){return!q.future&&String(q.future)!=='true';}).map(function(q){var g=q.geometry&&q.geometry.type==='LineString'?q.geometry.coordinates:[],c=q.coordinate||{},x=[],y=[];g.forEach(function(p){x.push(lx(+p[0]));y.push(ly(+p[1]));});if(!x.length&&c.lat){x=[lx(+c.long)];y=[ly(+c.lat)];}if(!x.length||isNaN(x[0]))return null;
  var d=parseInt(q.delayTimeValue,10)||0,tp=String(q.abnormalTrafficType||''),k=kind;if(kind==='jam'&&!d&&!tp)k='warn';if(kind==='work'&&String(q.isBlocked)==='true')k='shut';
  return{id:q.identifier||road+x[0],kind:k,road:road,title:String(q.title||road).replace(/^A\d+\w?\s*\|\s*/,''),dir:String(q.subtitle||'').trim().replace('->','\u2192'),delay:d,speed:parseInt(q.averageSpeed,10)||0,type:tp,exit:/ENTRY_EXIT/.test(q.display_type||''),x:x,y:y,desc:(q.description||[]).map(String)};}).filter(Boolean);}
function loadRoad(k){var r=roads[k]=roads[k]||{jam:[],work:[],shut:[],t:0,t2:0},now=Date.now(),l=[];
 if(now-r.t>2*6e4)l.push(getJ(AB+k+'/services/warning').then(function(j){r.jam=parse('jam',k,j.warning);r.t=now;}));
 if(now-r.t2>30*6e4)l.push(getJ(AB+k+'/services/roadworks').then(function(j){r.work=parse('work',k,j.roadworks);return getJ(AB+k+'/services/closure');}).then(function(j){r.shut=parse('shut',k,j.closure);r.t2=now;}));
 return Promise.all(l);}
function loadRoads(l){l=l.filter(function(k){return/^A\d+\w?$/.test(k);});var i=0,bad=0;function one(){if(i>=l.length)return Promise.resolve();return loadRoad(l[i++]).catch(function(){bad++;}).then(one);}
 return Promise.all([one(),one(),one()]).then(function(){trafficErr=bad>0&&bad===l.length;drawInc();drawRoute(true);});}
function active(){var o={};(route?route.refs:[]).concat(extra,myRoads).forEach(function(k){o[k]=1;});return Object.keys(o);}
function allInc(){var l=[];Object.keys(roads).forEach(function(k){var r=roads[k];l=l.concat(r.jam,r.work,r.shut);});Object.keys(openInc).forEach(function(k){l=l.concat(openInc[k]||[]);});return l;}
function on(q){return q.kind==='work'?S.work:q.kind==='shut'?S.shut:S.jam;}
// Welche Meldungen liegen auf der Route und in Fahrtrichtung?
function matchTraffic(r){var out=[],b=r.cum.length-1;function proj(X,Y,far){var bd=1e9,p=0,m=mpt(Y);for(var i=0;i<b;i++){var dx=r.x[i+1]-r.x[i],dy=r.y[i+1]-r.y[i],mx=(Math.abs(dx)+Math.abs(dy))*m;if(Math.abs(r.x[i]-X)*m>mx+80||Math.abs(r.y[i]-Y)*m>mx+80)continue;var q=dx*dx+dy*dy,u=q?Math.max(0,Math.min(1,((X-r.x[i])*dx+(Y-r.y[i])*dy)/q)):0,d=Math.hypot(r.x[i]+u*dx-X,r.y[i]+u*dy-Y)*m;if(d<bd){bd=d;p=r.cum[i]+u*(r.cum[i+1]-r.cum[i]);}}return bd<(far||60)?p:-1;}
 r.refs.forEach(function(k){var o=roads[k];if(!o)return;o.jam.concat(o.work,o.shut).forEach(function(q){if(q.exit)return;var n=q.x.length,ps=[];if(n<2)return;for(var s=0;s<=4;s++){var j=Math.round(s/4*(n-1)),p=proj(q.x[j],q.y[j]);if(p>=0)ps.push(p);}
   if(ps.length<2||ps[ps.length-1]<=ps[0])return;out.push({q:q,a:ps[0],b:ps[ps.length-1],delay:q.kind==='jam'?q.delay:0});});});
 var bx=[Math.min.apply(0,r.x),Math.min.apply(0,r.y),Math.max.apply(0,r.x),Math.max.apply(0,r.y)];Object.keys(openInc).forEach(function(k){(openInc[k]||[]).forEach(function(q){var n=q.x.length,m=mpt(q.y[0]),far=q.live?60:26,pd=.05;if(Math.max(q.x[0],q.x[n-1])<bx[0]-pd||Math.min(q.x[0],q.x[n-1])>bx[2]+pd||Math.max(q.y[0],q.y[n-1])<bx[1]-pd||Math.min(q.y[0],q.y[n-1])>bx[3]+pd)return;
   if(n<2){var p1=proj(q.x[0],q.y[0],20);if(p1>=0)out.push({q:q,a:p1,b:p1+40,delay:0});return;}var ps=[],L=0,s;for(s=1;s<n;s++)L+=Math.hypot(q.x[s]-q.x[s-1],q.y[s]-q.y[s-1])*m;for(s=0;s<=4;s++){var j=Math.round(s/4*(n-1)),p=proj(q.x[j],q.y[j],far);if(p>=0)ps.push(p);}if(ps.length<2)return;var a=ps[0],b=ps[ps.length-1];if(b<a){if(!q.both)return;var t=a;a=b;b=t;}if(b-a<Math.min(25,L*.4))return;out.push({q:q,a:a,b:b,delay:0});});});
 out.sort(function(a,c){return a.a-c.a;});var last=null;out.forEach(function(h){if(!h.delay)return;if(last&&h.a<last.b){if(h.delay>last.delay){last.delay=0;last=h;}else h.delay=0;}else last=h;});r.hits=out;}
function refreshTraffic(){if(trafficBusy||!car)return;trafficBusy=true;trafficAt=Date.now();openTraffic();findRoads().then(function(){return loadRoads(active().slice(0,14));}).then(function(){trafficBusy=false;if(route){matchTraffic(route);checkFaster();}if(openW==='traffic')trafficView();},function(){trafficBusy=false;});}
// Autobahnen in der Naehe aus der Karte lesen
function findRoads(){if(!inDE()){myRoads=[];return Promise.resolve();}var z=9,s=32,x=Math.floor(car.x/s),y=Math.floor(car.y/s);return getTile(z,x,y,true).then(function(r){if(!r.b.byteLength)return;var d=decodeMVT(r.b,{transportation_name:1}).transportation_name,o={};if(!d)return;d.features.forEach(function(q){var f=String(q.p.ref||'').match(/^A \d+\w?/);if(!f)return;var g=q.g[0]||[],bd=1e9;for(var i=0;i<g.length;i+=2)bd=Math.min(bd,Math.hypot((x+g[i]/d.extent)*s-car.x,(y+g[i+1]/d.extent)*s-car.y)*mpt(car.y));var k=f[0].replace(' ','');o[k]=Math.min(o[k]||1e9,bd);});
  myRoads=Object.keys(o).filter(function(k){return o[k]<35000;}).sort(function(a,b){return o[a]-o[b];}).slice(0,5);}).catch(function(){});}
// Bei viel Stau pruefen, ob es schneller geht
function checkFaster(){if(!route||S.goal&&S.goal.o||demo||offer||delayOf(route)<240||Date.now()-offerAt<5*6e4||routeBusy)return;offerAt=Date.now();var goal=S.goal;askRoutes(goal,true).then(function(l){return loadRoads(refsOf(l)).then(function(){if(S.goal!==goal||!route)return;l.forEach(matchTraffic);var r=l[best(l)],save=secLeft(route)-secLeft(r);if(save>180)offer={r:r,save:save,t:Date.now()};});}).catch(function(){});}



// ---------- Anzeige ----------
var t0=Date.now(),saveJob=null,navOld='',note='',noteT=0;
function say(s){note=s;noteT=Date.now()+5000;}
function txt(id,s){var e=$(id);if(e.textContent!==s)e.textContent=s;}
function esc(v){return String(v).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';';});}
function txt2(id,a,b){var e=$(id),k=a+'|'+b;if(e._k===k)return;e._k=k;e.textContent=a;e.appendChild(el('small','',b));}
function dial(v,l){var m=v>150?240:v>105||l>100?180:l>=70||v>65?130:80,k=Math.max(0,Math.min(1,v/m)),d=$('speed'),va=d.querySelector('.va'),o=(100-k*100).toFixed(1);if(dial.o!==o){dial.o=o;va.style.strokeDashoffset=o;va.style.opacity=k<.004?0:1;}var a=l?(-135+270*l/m).toFixed(0):'';if(dial.a!==a){dial.a=a;var e=$('dlim').style;e.display=l?'':'none';e.transform='rotate('+a+'deg)';}}
function vis(id,on,d){var v=on?(d||'block'):'none',e=$(id);if(e.style.display!==v)e.style.display=v;}
function incName(q){return(q.road?q.road+'  ':'')+kindName(q);}
function kindName(q){return q.kind==='jam'?(q.type==='STATIONARY_TRAFFIC'?_t('Stau'):q.type==='SLOW_TRAFFIC'?_t('Z\u00e4hfluss'):q.delay?_t('Stau'):_t('Meldung')):q.kind==='shut'?(q.exit?_t('Ein-/Ausfahrt gesperrt'):_t('Sperrung')):q.kind==='work'?_t('Baustelle'):_t('Achtung');}
var laneOld='',thenOld='',progOld='';
function tick(){updateLimit();weather();G.tick();sigTick();document.title=S.pip==='a'||S.pip!=='n'&&route&&!route.done?'Tailcrew +':'Tailcrew';var sl=S.lim&&limNow;txt('kmh',String(Math.round(showSpd*3.6)));vis('lim',!!sl,'flex');if(sl){txt('lim',limNow===999?'':String(limNow));$('lim').className=limNow===999?'nolim':'';}var over=!!(sl&&limNow<900&&showSpd*3.6>limNow+4);$('speed').className=over?'over':'';dial(showSpd*3.6,sl&&limNow<900?limNow:0);
 var sn0=car?myStreet():null,st=sn0?sn0.o.n:'';carCls=sn0?sn0.o.cl:'minor';nameFilter.cur=sn0?sn0.o.rn||sn0.o.ref:'';nameFilter();
 if(S.goal&&car&&!plan){if(route)track();else reroute();}
 if(car&&!demo||car&&route){if(Date.now()-trafficAt>4*6e4)refreshTraffic();}
 var i='',nv='',tr='',stat=null;if(route){var q=nextStep(),dd=Math.max(0,q.at-route.pos);if(route.done)i=_t('Ziel erreicht');else{var sec=secLeft(route),de=delayOf(route);stat=[clock(sec),dur(sec),km(route.len-route.pos)];
   var hh=route.hits.filter(function(o){return o.b>route.pos&&on(o.q);}),h=hh.filter(function(o){return o.delay;})[0]||hh.filter(function(o){return o.q.kind!=='work'||o.a-route.pos<8000;})[0];if(h){var rest=h.delay*Math.min(1,(h.b-route.pos)/Math.max(1,h.b-h.a)),jams=hh.filter(function(o){return o.delay;}).length;tr=(h.a>route.pos+50?kindName(h.q)+_t(' in ')+km(h.a-route.pos):kindName(h.q)+_t(' hier'))+(h.delay?': +'+Math.max(1,Math.round(rest))+' min':'')+(jams>1?_t(', gesamt +')+Math.round(de/60)+' min':'');}
   var tx=stepText(q).split('\n');nv=JSON.stringify([stepIcon(q),dd<15?_t('Jetzt'):km(dd),tx[0],tx[1]||'']);var ci=route.st.indexOf(q),pv=0;for(var pi=ci-1;pi>=0;pi--)if(!plain(route.st[pi])||!pi){pv=route.st[pi].at;break;}var span=Math.max(60,Math.min(q.at-pv,1200));$('nbar').firstChild.style.transform='scaleX('+Math.max(0,Math.min(1,1-dd/span)).toFixed(3)+')';$('nav').className=dd<55&&showSpd>1?'now':'';var la=laneHtml(lanesNow());if(la!==laneOld){laneOld=la;$('lanes').innerHTML=la;vis('lanes',!!la,'flex');}var tn=dd<700?thenStep(q):null,th2=tn?'<span>'+_t('dann')+'</span>'+stepIcon(tn):'';if(th2!==thenOld){thenOld=th2;$('nthen').innerHTML=th2;vis('nthen',!!th2,'flex');}if(offSince&&Date.now()-offSince>4000||routeBusy){i=_t('Route wird neu berechnet \u2026');stat=null;nv='';}}}
 else if(S.goal&&car)i=routeErr?routeErr+' ('+km(dist(lx(S.goal.lon),ly(S.goal.lat),car.x,car.y))+')':_t('Route wird berechnet \u2026');
 else if(demo)i=_t('Probefahrt');
 if(saveJob)i=_t('Karte speichern: ')+saveJob.done+_t(' von ')+saveJob.all;else if(note&&Date.now()<noteT)i=note;
 txt('street',st||(car?'':'Tailcrew'));vis('stat',!!stat&&!i,'flex');if(stat){txt('s_a',stat[0]);txt('s_d',stat[1]);txt('s_k',stat[2]);}txt('info',i);vis('info',!!i);txt('tr',tr);vis('tr',!!tr);
 var gm=G.hud(),zn=G.zone();txt('gm',gm);vis('gm',!!gm&&!plan);$('gm').className=zn&&zn.bad?'bad':'';
 var w=wx?wx.t+'\u00b0'+(wx.w?'  '+wx.w:''):'';txt('wx',w);vis('wx',!!wx);$('wx').className=wx&&wx.w?'warn':'';
 if(plan)nv='';if(nv!==navOld){navOld=nv;if(nv){var a=JSON.parse(nv);if(a[0]!==tick.ic){tick.ic=a[0];$('nicon').innerHTML=a[0];}txt('ndist',a[1]);txt('ntext',a[2]);txt('nname',a[3]);}vis('nav',!!nv,'flex');}

 var pg='';if(route&&!route.done&&!plan){pg=route.hits.filter(function(o){return o.q.kind==='jam'&&o.delay&&o.b>route.pos;}).map(function(o){return'<i class="jm" style="left:'+(o.a/route.len*100).toFixed(1)+'%;width:'+Math.max(1.5,(o.b-o.a)/route.len*100).toFixed(1)+'%"></i>';}).join('')+'<i class="dn"></i><i class="me"></i>';}vis('prog',!!pg);if(pg!==progOld){progOld=pg;$('prog').innerHTML=pg;}if(pg){var pf=route.pos/route.len,pe=$('prog');pe.lastChild.style.left=(pf*100).toFixed(2)+'%';pe.lastChild.previousSibling.style.transform='scaleX('+pf.toFixed(4)+')';}
 var fw=plan?'':Car.warn();vis('fuel',!!fw);if(fw){txt2('fuel',fw,Car.isE()?_t('Antippen zeigt Ladepunkte'):_t('Antippen zeigt Tankstellen'));}
 if(pip){var pq=nv||navOld?JSON.parse(nv||navOld):null,ph=pq?pq[0]+'<div><b>'+esc(pq[1])+'</b><span>'+esc(pq[3]||pq[2])+'</span></div>':'';if(ph!==tick.ph){tick.ph=ph;$('pt').innerHTML=ph;}vis('pt',!!ph,'flex');txt('pv',String(Math.round(showSpd*3.6)));$('pv').className=over?'over':'';txt('pe',stat?stat[0]:st||'');}
 if(offer&&Date.now()-offer.t>9e4)offer=null;vis('offer',!!offer&&!plan,'flex');if(offer)txt('otext',Math.round(offer.save/60)+_t(' min schneller \u00fcber ')+(offer.r.via||_t('andere Strecke')));
 var m=mapErr;if(!m){if(window.GPSERR===1&&!demo)m=_t('Der Standort ist gesperrt. Beim iPhone: Einstellungen, Datenschutz, Ortungsdienste, Safari-Websites, \u201eBeim Verwenden\u201c und \u201eGenauer Standort\u201c. Danach die Seite neu laden.');else if(!car)m=Date.now()-t0<20000?_t('Suche GPS \u2026'):_t('Noch kein GPS. Ist der Standort an und f\u00fcr Tailcrew der genaue Standort erlaubt? Drinnen klappt es oft nicht. Unter \u201eMehr\u201c kannst du eine Probefahrt starten.');
  else if(!Object.keys(tiles).some(function(k){return tiles[k].s===2;}))m=netOk?_t('Karte wird geladen \u2026'):_t('Karte l\u00e4dt nicht. Bitte Internet pr\u00fcfen.');else if(!demo&&fix&&performance.now()-fix.t>12000)m=_t('GPS-Signal verloren');else if(window.NMWEB&&!demo&&fix&&fix.acc>900)m=_t('Der Standort ist sehr ungenau. Beim iPhone \u201eGenauer Standort\u201c f\u00fcr Safari einschalten.');}
 txt('msg',m);vis('msg',!!m);vis('b_me',free&&!plan,'flex');vis('b_over',!free||!!plan,'flex');var nx=!S.d3?'3D':S.tp?'2D':'';if(tick.nx!==nx){tick.nx=nx;$('b_3d').innerHTML=nx||'<svg class="ic" viewBox="0 0 24 24"><path d="M4 4h16l-3 8H7ZM8 20v-3l1.5-3h5L16 17v3"/></svg>';}Live.tick();Room.tick();Crew.tick();Extra.tick();Ride.tick();Road.tick();camTick();camLive();drawRoute();layout();}
window.onPip=function(on){pip=!!on;if(pip){if(openW)hide();if(!plan)follow();}size();tick();};window.onPipFail=function(){say(_t('Dieses Ger\u00e4t kann die App nicht verkleinern'));};
$('b_min').onclick=function(){location.href='neonmap:pip';};$('fuel').onclick=function(){Car.hush();Car.station();};
$('o_yes').onclick=function(){if(offer){route=offer.r;route.first=true;offer=null;track();say(_t('Neue Route aktiv'));}};$('o_no').onclick=function(){offer=null;};

// Fenster: Zurueck-Taste schliesst sie
var openW=null;
function fresh(id){var e=$(id);e.classList.remove('fresh');void e.offsetWidth;e.classList.add('fresh');clearTimeout(e._f);e._f=setTimeout(function(){e.classList.remove('fresh');},1300);}
function show(id){card(null);if(openW)$(openW).style.display='none';else history.pushState({w:1},'');openW=id;var e=$(id);clearTimeout(e._o);e.classList.remove('out');e.style.display='block';e.scrollTop=0;fresh(id);}
function count(e,v){if(!S.anim||v<2||!$('games').classList.contains('fresh')){e.textContent=String(v);return;}var t0=performance.now();requestAnimationFrame(function f(){if(!e.isConnected)return;var u=Math.min(1,(performance.now()-t0)/750);e.textContent=String(Math.round(v*(1-Math.pow(1-u,3))));if(u<1)requestAnimationFrame(f);});}
function hide(){if(openW)history.back();}
window.addEventListener('popstate',function(){if(openW){if(openW==='auto')Car.close();if(openW==='live')Room.unread=0;var o=$(openW);openW=null;if(S.anim){o.classList.add('out');o._o=setTimeout(function(){o.style.display='none';o.classList.remove('out');},150);}else o.style.display='none';var a=document.activeElement;if(a&&a.blur)a.blur();}});
function el(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s!==undefined)e.textContent=s;return e;}
[].forEach.call(document.querySelectorAll('.close'),function(b){b.onclick=hide;});

// Routenvorschlaege
function planView(){size();var p=$('plan');if(!plan)return;txt('p_name',plan.goal.name||_t('Punkt auf der Karte'));var l=$('p_list');l.textContent='';if(plan.err)l.appendChild(el('p','',plan.err));else if(!plan.routes)l.appendChild(el('p','',_t('Suche Routen \u2026')));
 else{var why=reasons(plan.routes),ord=plan.routes.map(function(r,i){return i;}).sort(function(a,b){return secLeft(plan.routes[a])-secLeft(plan.routes[b]);});ord.forEach(function(i){var r=plan.routes[i],b=el('button','opt'+(i===plan.sel?' on':'')),de=delayOf(r),a=el('b','',dur(secLeft(r)));b.appendChild(a);var shut=r.hits.some(function(h){return h.q.kind==='shut';}),x=el('i',de>=60||shut?'bad':'',de>=60?'+'+Math.round(de/60)+_t(' min Stau'):shut?_t('Sperrung!'):!plan.ready&&plan.routes.length<2?_t('pr\u00fcfe Stau \u2026'):r.refs.length||openInc.bw&&openInc.bw.length?_t('kein Stau gemeldet'):'');b.appendChild(x);
   var s=el('span','',km(r.len)+(r.via?_t(' \u00fcber ')+r.via:'')+(r.nt?'  \u00b7  '+r.nt+' '+_t('Abbiegungen'):''));b.appendChild(s);b.appendChild(el('em','',Car.cost(r.el||r.len)));if(why[i].length){var g2=el('div','why');why[i].forEach(function(z){g2.appendChild(el('u','',z));});b.appendChild(g2);}b.onclick=function(){plan.sel=i;plan.touched=true;planView();growRoute(r);};l.appendChild(b);});if(!plan.ready)l.appendChild(el('p','wait more',_t('Suche weitere Vorschl\u00e4ge \u2026')));}
 $('p_go').disabled=!plan.routes;layout();if(plan.routes&&!plan.fit){plan.fit=true;fresh('plan');fitRoutes(plan.routes);growRoute(plan.routes[plan.sel]);}}
$('p_go').onclick=startPlan;$('p_no').onclick=function(){plan=null;planView();follow();};

// Karte (kleines Feld unten) fuer angetippte Punkte und Meldungen
var pin=null;
function card(o){pin=null;vis('card',!!o);if(!o)return;txt('c_t',o.t);txt('c_s',o.s||'');vis('c_s',!!o.s);vis('c_btn',o.lat!==undefined,'flex');if(o.lat!==undefined){pin=o;starBtn();vis('c_grp',Room.on()&&Room.free());txt('c_grp',_t('An Gruppe'));}}
function favs(){return load('fav',[]);}
function isFav(o){return favs().some(function(f){return Math.abs(f.lat-o.lat)<2e-5&&Math.abs(f.lon-o.lon)<2e-5;});}
function toggleFav(o){var l=favs();if(isFav(o))l=l.filter(function(f){return!(Math.abs(f.lat-o.lat)<2e-5&&Math.abs(f.lon-o.lon)<2e-5);});else l.unshift({n:o.n,a:o.a||'',lat:o.lat,lon:o.lon});store('fav',l.slice(0,20));}
function starBtn(){if(pin)txt('c_fav',isFav(pin)?_t('Gemerkt'):_t('Merken'));}
$('c_go').onclick=function(){if(pin)pick(pin);};$('c_fav').onclick=function(){if(pin){toggleFav(pin);starBtn();}};$('c_grp').onclick=function(){if(pin){Extra.share(pin);card(null);}};$('m_sos').onclick=function(){hide();setTimeout(Extra.sos,260);};$('c_x').onclick=function(){card(null);};
function pick(o){var r=load('recent',[]).filter(function(q){return q.lat!==o.lat||q.lon!==o.lon;});r.unshift({n:o.n,a:o.a||'',lat:o.lat,lon:o.lon});store('recent',r.slice(0,8));openPlan(o.lat,o.lon,o.n);}

// ---------- Verkehr ----------
function trafficView(){Extra.hazBox();var l=$('t_list');l.textContent='';var r=route&&route.hits.filter(function(h){return h.b>route.pos;}),de=route?delayOf(route):0;
 txt('t_sum',route?(de>=60?_t('Auf deiner Route: +')+Math.round(de/60)+' min':r.length?_t('Auf deiner Route: kein Stau, aber ')+r.length+(LANG!=='de'?'':r.length===1?_t(' Meldung'):_t(' Meldungen')):route.refs.length||openInc.bw&&openInc.bw.length?_t('Auf deiner Route ist kein Stau gemeldet'):inDE()?_t('Deine Route nutzt keine Autobahn'):_t('F\u00fcr diese Route gibt es keine Staudaten')):trafficBusy?_t('Wird geladen \u2026'):car&&!inDE()?_t('Hier gibt es keine offenen Staudaten'):_t('Meldungen in deiner N\u00e4he'));
 function rows(a,head){if(!a.length)return;l.appendChild(el('h2','',head));a.slice(0,40).forEach(function(o){var q=o.q,b=el('button','inc '+q.kind),t=el('b','',incName(q)+(q.delay?': +'+q.delay+' min':''));b.appendChild(t);b.appendChild(el('span','',q.title));b.appendChild(el('small','',[o.d>=0?_t('in ')+km(o.d):'',q.dir,q.speed?q.speed+_t(' km/h'):''].filter(Boolean).join('  \u00b7  ')));b.onclick=function(){hide();showInc(q);};l.appendChild(b);});}
 var used={};if(r&&r.length){rows(r.filter(function(h){return on(h.q);}).map(function(h){used[h.q.id]=1;return{q:h.q,d:Math.max(0,h.a-route.pos)};}),_t('Auf deiner Route'));}
 var names=active(),any=allInc().filter(function(q){return on(q)&&!used[q.id]&&(q.open||names.indexOf(q.road)>=0);}).map(function(q){var d=1e9;if(car)for(var i=0;i<q.x.length;i+=Math.max(1,q.x.length>>3))d=Math.min(d,dist(q.x[i],q.y[i],car.x,car.y));return{q:q,d:d};}).filter(function(o){return o.d<8e4||extra.indexOf(o.q.road)>=0;}).sort(function(a,b){return a.d-b.d;});
 rows(any.filter(function(o){return o.q.kind==='jam';}),_t('Stau'));rows(any.filter(function(o){return o.q.kind==='shut'||o.q.kind==='warn';}),_t('Sperrungen und Warnungen'));rows(any.filter(function(o){return o.q.kind==='work';}),_t('Baustellen'));
 if(!l.childNodes.length)l.appendChild(el('p','',trafficBusy?_t('Wird geladen \u2026'):trafficErr?_t('Verkehrsdaten laden gerade nicht. Bitte Internet pr\u00fcfen.'):!car?_t('Erst GPS oder Probefahrt n\u00f6tig.'):names.length?_t('Keine Meldungen auf ')+names.join(', ')+'.':!inDE()?_t('Verkehrsmeldungen gibt es bisher nur f\u00fcr Deutschland. Geht in der Gruppe live, dann seht ihr hier Staus, in denen jemand von euch steht.'):_t('Keine Autobahn in der N\u00e4he. Du kannst unten eine eintragen.')));
 txt('t_roads',names.length?_t('Beobachtet: ')+names.join(', '):'');['jam','work','shut'].forEach(function(k){$('t_'+k).className=S[k]?'on':'';});}
function showInc(q){var a=[1e9,1e9,-1e9,-1e9];q.x.forEach(function(x,i){a[0]=Math.min(a[0],x);a[1]=Math.min(a[1],q.y[i]);a[2]=Math.max(a[2],x);a[3]=Math.max(a[3],q.y[i]);});var pad=900/mpt(a[1]);fit(a[0]-pad,a[1]-pad,a[2]+pad,a[3]+pad);incCard(q);}
function incCard(q){card({t:incName(q)+(q.delay?': +'+q.delay+' min':''),s:[q.title,q.dir,q.speed?q.speed+_t(' km/h im Schnitt'):''].filter(Boolean).join('\n')});}
$('b_traffic').onclick=function(){show('traffic');trafficView();if(car&&Date.now()-trafficAt>6e4){refreshTraffic();trafficView();}};
['jam','work','shut'].forEach(function(k){$('t_'+k).onclick=function(){set(k,!S[k]);drawInc();drawRoute(true);trafficView();};});
$('t_form').onsubmit=function(e){e.preventDefault();var m=$('t_in').value.toUpperCase().match(/A?\s*(\d{1,3}[A-Z]?)/);if(!m)return;var k='A'+m[1];$('t_in').value='';$('t_in').blur();if(extra.indexOf(k)<0){extra.unshift(k);extra=extra.slice(0,5);store('extra',extra);}trafficBusy=true;trafficView();loadRoads([k]).then(function(){trafficBusy=false;if(openW==='traffic')trafficView();});};

// ---------- Mehr ----------
function seg(id,opts,cur,cb){var e=$(id);e.textContent='';opts.forEach(function(o){var b=el('button',o[0]===cur()?'on':'',o[1]);if(o[2]){var d=el('i','dot');d.style.background=o[2];b.insertBefore(d,b.firstChild);}b.onclick=function(){cb(o[0]);more();};e.appendChild(b);});}
function more(){var o=land()?'shapeL':'shapeP';txt('m_orient',land()?_t('Kartenform im Querformat'):_t('Kartenform im Hochformat'));
 seg('s_shape',Object.keys(SHAPES).map(function(k){return[k,SHAPES[k]];}),shape,function(v){set(o,v);size();});
 seg('s_theme',Object.keys(THEMES).map(function(k){return[k,THEMES[k].n,THEMES[k].acc];}),function(){return S.theme;},function(v){set('theme',v);applyTheme();});
 seg('s_role',[['f',_t('Ich fahre')],['m',_t('Beifahrer')]],function(){return Room.role();},function(v){Room.setRole(v);});vis('m_traf',Room.role()==='m','flex');
 seg('s_bm',[['3','3D'],['2',_t('2D mit Umriss')],['0',_t('Aus')]],function(){return S.bm;},function(v){set('bm',v);restyle();});
 seg('s_rp',[['fast',_t('Schnell')],['eco',_t('Sparsam')],['calm',_t('Entspannt')],['noh',_t('Ohne Autobahn')]],function(){return S.rp;},function(v){set('rp',v);});
 seg('s_cvd',[[0,_t('Nie')],[1,'1 km'],[2,'2 km'],[5,'5 km']],function(){return S.cvd;},function(v){set('cvd',v);});
 seg('s_rd',[['f',_t('Beim Fahren')],['a',_t('Immer')],['n',_t('Nie')]],function(){return S.rd;},function(v){set('rd',v);Room.hush();});txt('s_rdp',Room.canRead()?_t('Abbiegehinweise werden nie angesagt.'):_t('Dieses Ger\u00e4t hat keine Vorlesestimme. In Android l\u00e4sst sie sich unter Sprachausgabe einrichten.'));
 seg('s_snd',[['a',_t('Automatisch')],['1',_t('An')],['0',_t('Aus')]],Room.sndMode,function(v){Room.sndMode(v);});var mb=$('s_mic');mb.textContent='';Room.dvBox(mb,more);
 txt('m_use',_t('Kartendaten heute geladen:')+' '+(useMB()).toFixed(1).replace('.',LANG==='en'?'.':',')+' MB');
 seg('s_view',[['3','3D'],['t',_t('Third Person')],['2','2D'],['n',_t('Norden')]],function(){return!S.rot?'n':!S.d3?'2':S.tp?'t':'3';},function(v){setView(v);});
 seg('s_lang',[['de','Deutsch'],['en','English'],['sr','Srpski']],function(){return LANG;},function(v){store('lang',v);location.reload();});
 seg('s_pip',[['r',_t('Mit Route')],['a',_t('Immer')],['n',_t('Nie')]],function(){return S.pip;},function(v){set('pip',v);});['m_piph','s_pip','m_pipp'].forEach(function(k){vis(k,APP,k==='s_pip'?'flex':'block');});
 seg('s_auto',[[true,_t('Nach Tempo')],[false,_t('Fest')]],function(){return S.auto;},function(v){set('auto',v);});
 [['names',_t('Stra\u00dfennamen')],['st3',_t('Stra\u00dfe in 3D: Br\u00fccken, Leitplanken, Schilder')],['poi',_t('Tankstellen und Parken')],['lim',_t('Tempolimit')],['sig',_t('Ampeln')],['games',_t('Spiele und Zonen')],['trail',_t('Entdeckte Stra\u00dfen')],['anim',_t('Animationen')],['eco',_t('Akku sparen (30 Bilder)'),'s_sw2'],['sv',_t('Daten sparen'),'s_sw2'],['car3',_t('Detaillierte 3D-Autos'),'s_sw2'],['shg',_t('Fahrziel mit Mitfahrern teilen'),'s_sw3'],['hab',_t('H\u00e4ufige Ziele vorschlagen'),'s_sw3']].forEach(function(q){var b=$('sw_'+q[0]);if(!b){b=el('button','sw');b.id='sw_'+q[0];b.appendChild(el('span','',q[1]));b.appendChild(el('i'));b.onclick=function(){set(q[0],!S[q[0]]);if(q[0]==='hab'&&!S.hab)store('habit',[]);if(q[0]==='anim')size();else if(/^(names|poi|sig|games|trail|st3)$/.test(q[0]))restyle();more();};$(q[2]||'s_sw').appendChild(b);}b.className='sw'+(S[q[0]]?' on':'');b.setAttribute('role','switch');b.setAttribute('aria-checked',String(!!S[q[0]]));});
 camSwitch();Check.draw();$('m_demo').lastChild.textContent=(demo?_t('Probefahrt beenden'):_t('Probefahrt starten'));$('m_save').lastChild.textContent=(saveJob?_t('Speichern abbrechen (')+saveJob.done+_t(' von ')+saveJob.all+')':_t('Umgebung speichern'));}
function setView(v){var d=S.d3;set('rot',v!=='n');if(v!=='n'){set('d3',v!=='2');set('tp',v==='t');}follow();size();if(d!==S.d3)restyle();}
$('b_3d').onclick=function(){setView(!S.rot||!S.d3?'3':S.tp?'2':'t');};$('comp').onclick=function(){setView(S.rot?'n':!S.d3?'2':S.tp?'t':'3');};$('b_games').onclick=function(){G.open();};
$('b_auto').onclick=function(){Car.open();};$('m_auto').onclick=function(){hide();setTimeout(Car.open,260);};$('m_traf').onclick=function(){hide();setTimeout(function(){$('b_traffic').onclick();},260);};$('b_more').onclick=function(){more();show('menu');};$('b_over').onclick=function(){card(null);overview();};$('b_me').onclick=function(){card(null);follow();};
$('m_demo').onclick=function(){demo?stopDemo():startDemo();};$('zi').onclick=function(){zoom(1.4);};$('zo').onclick=function(){zoom(1/1.4);};
// Umgebung speichern: hoechstens 700 Kacheln und 45 MB, hoechstens 4 gleichzeitig (Regeln von OpenFreeMap)
$('m_save').onclick=function(){if(saveJob){saveJob.stop=true;saveJob=null;hide();say(_t('Speichern abgebrochen'));return;}if(!car||!db){hide();say(db?_t('Erst GPS oder Probefahrt n\u00f6tig'):_t('Speichern geht auf diesem Ger\u00e4t nicht'));return;}
 var r=15000/mpt(car.y),l=[],x,y;for(x=Math.floor(car.x-r);x<=car.x+r;x++)for(y=Math.floor(car.y-r);y<=car.y+r;y++){var d=Math.hypot(x+.5-car.x,y+.5-car.y);if(d<r)l.push([14,x,y,d]);}l.sort(function(a,b){return a[3]-b[3];});
 for(var z=12;z>=6;z-=2){var s=Math.pow(2,14-z);for(x=Math.floor((car.x-r)/s);x<=(car.x+r)/s;x++)for(y=Math.floor((car.y-r)/s);y<=(car.y+r)/s;y++)l.unshift([z,x,y,0]);}
 l=l.slice(0,700);var j=saveJob={done:0,all:l.length,bytes:0,bad:0,n:0},act=0;hide();
 (function go(){if(j.stop)return;if(j.done===j.all||j.bytes>45e6||j.bad>8){if(act)return;saveJob=null;say(j.bad>8?_t('Abgebrochen: Internet zu schlecht'):j.bytes>45e6?_t('Gespeichert (Limit erreicht)'):j.bad?_t('Gespeichert, ')+j.bad+_t(' Teile fehlen'):_t('Umgebung gespeichert'));return;}
  while(act<3&&j.n<l.length){act++;var q=l[j.n++];getTile(q[0],q[1],q[2],false).then(function(v){act--;j.done++;if(v.net)j.bytes+=v.b.byteLength;go();},function(){act--;j.done++;j.bad++;go();});}})();};



// ---------- Spiele: nur sauberes Fahren bringt Punkte, Tempo nie ----------
window.G=(function(){
 var G={},TOL=3; // GPS-Toleranz in km/h
 function week(d){d=new Date(d||Date.now());d.setHours(12,0,0,0);d.setDate(d.getDate()+3-(d.getDay()+6)%7);var j=new Date(d.getFullYear(),0,4,12);return d.getFullYear()+'-'+('0'+(1+Math.round(((d-j)/864e5-3+(j.getDay()+6)%7)/7))).slice(-2);}
 function fresh(){return{wk:week(),known:0,ok:0,streak:0,glass:[0,0],eco:[0,0,0,0],stops:[0,0,0],zones:{},cells:0,places:0,b32:0,wood:0,z30:0,climb:0,bingo:{},done:0,drive:0};}
 var W=load('week',null),A=load('all',{xp:0,places:[],zones:{},km:0}),trip=load('trip',null),seen=new Set(),trail=[],last=null,zone=null,hist=[],streak=load('streak',0),overT=0,msg='',msgT=0,standT=0,lowAlt=null,altF=null,saveT=0,rest=load('rest',0),zl=[],zlKey='',trailN=-1,ready=false,practice=null;
 if(!W||W.wk!==week()){if(W)store('lastweek',{wk:W.wk,p:0});W=fresh();}
 dbGet('seen',function(c){try{if(c){var o=JSON.parse(c.b);seen=new Set(o.s);trail=o.t;}}catch(e){}ready=true;G.drawTrail();});
 function save(){store('week',W);store('all',A);store('trip',trip);store('streak',Math.round(streak));store('rest',rest);}
 function saveSeen(){if(ready)dbPut('seen',JSON.stringify({s:Array.from(seen),t:trail}));}
 function note(s){msg=s;msgT=Date.now()+7000;}
 function roll(){if(W.wk!==week()){W=fresh();save();}}
 function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
 G.level=function(){return Math.floor(Math.sqrt(A.xp/60))+1;};
 function xp(n){A.xp+=Math.round(n);}

 // ----- Wertungen der Woche -----
 var M=G.modes=[
  {k:'g',n:_t('Wasserglas'),u:'%',d:_t('Auf dem Armaturenbrett steht ein volles Glas. Hartes Bremsen, Beschleunigen und schnelle Kurven versch\u00fctten Wasser.'),v:function(){var s=W.glass;return s[1]>=5?Math.round(clamp(100-s[0]/Math.max(1,s[1]/10),0,100)):null;},need:_t('ab 5 km')},
  {k:'c',n:_t('Saubere Weste'),u:'%',d:_t('Wie viel deiner Strecke du im erlaubten Tempo f\u00e4hrst. Dazu z\u00e4hlt die l\u00e4ngste Strecke ohne Ausrutscher.'),v:function(){return W.known>=5000?Math.floor(W.ok/W.known*1000)/10:null;},need:_t('ab 5 km mit bekanntem Limit')},
  {k:'z',n:_t('Gleichma\u00df-Zonen'),u:'',d:_t('Triff in echten Stra\u00dfenabschnitten den Ziel-Schnitt und halte ihn ruhig. Zu schnell: Die Zone z\u00e4hlt nicht.'),v:function(){var l=Object.keys(W.zones).map(function(i){return W.zones[i];}).sort(function(a,b){return b-a;}).slice(0,5);return l.length?Math.round(l.reduce(function(a,b){return a+b;},0)/5):null;},need:_t('Schnitt aus deinen 5 besten Zonen')},
  {k:'s',n:_t('Chauffeur-Stopp'),u:'',d:_t('Sanft anhalten, ohne dass die K\u00f6pfe nicken. Jeder Stopp bekommt bis zu 100 Punkte.'),v:function(){return W.stops[0]>=5?Math.round(W.stops[1]/W.stops[0]):null;},need:_t('ab 5 Stopps')},
  {k:'f',n:_t('Sparfuchs'),u:'%',d:_t('Vorausschauend rollen lassen und ruhig beschleunigen. Fair f\u00fcr jede Karosserieform. Bremsen geht immer vor und kostet im Notfall nichts.'),v:function(){var E=W.eco;return E&&W.glass[1]>=5&&E[0]>300?Math.round(60*clamp((E[1]/E[0]-.15)/.5,0,1)+40*(E[2]?E[3]/E[2]:1)):null;},need:_t('ab 5 km')},
  {k:'e',n:_t('Entdecker'),u:' km',d:_t('Stra\u00dfen, die du zum ersten Mal f\u00e4hrst. Sie leuchten danach auf deiner Karte.'),v:function(){return Math.round(W.cells)/10;},need:''},
  {k:'b',n:_t('Stra\u00dfen-Bingo'),u:' / 9',d:_t('Neun Aufgaben pro Woche, f\u00fcr alle in der Gruppe dieselben. Sie haken sich von selbst ab.'),v:function(){return bingoList().filter(function(b){return W.bingo[b.k];}).length;},need:''},
  {k:'d',n:_t('Duelle'),u:'',d:_t('Punkte aus Duellen gegen andere Autos, zum Beispiel f\u00fcr kreative Spr\u00fcche. Du findest sie in der Gruppe.'),v:function(){return W.duel||null;},need:_t('ab dem ersten Duell')}];
 G.duel=function(n){roll();W.duel=(W.duel||0)+n;xp(n/2);save();G.syncSoon=Date.now()+4000;};
 function val(k){return M.filter(function(m){return m.k===k;})[0].v();}
 function lines(){var b=bingoList().map(function(q){return!!W.bingo[q.k];}),n=0;[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].forEach(function(l){if(b[l[0]]&&b[l[1]]&&b[l[2]])n++;});return n;}
 G.points=function(){return Math.round((val('z')||0)+(val('g')||0)*5+(val('c')||0)*5+(val('s')||0)*3+(val('f')||0)*4+Math.min(500,val('e')*10)+val('b')*40+lines()*60+Math.min(500,W.duel||0));};

 // ----- Bingo -----
 function near2(l,ox2,oy2,x,y){var b=1e9,a=0;for(var i=0;i+3<l.length;i+=2){var ax=l[i]+ox2,ay=l[i+1]+oy2,dx=l[i+2]-l[i],dy=l[i+3]-l[i+1],q=dx*dx+dy*dy;if(!q)continue;var u=clamp(((x-ax)*dx+(y-ay)*dy)/q,0,1),d=Math.hypot(ax+u*dx-x,ay+u*dy-y);if(d<b){b=d;a=Math.atan2(dx,-dy);}}return[b*mpt(y),a];}
 function hit(key,m,cross){var r=false;around(function(t){if(!r)t.d[key].forEach(function(l){if(r)return;var q=near2(l,t.x,t.y,car.x,car.y);if(q[0]<m){if(cross){var a=Math.abs(angle(q[1]-hdT))%Math.PI;if(a<.5||a>Math.PI-.5)return;}r=true;}});});return r;}
 function poi(re,m){var r=false;around(function(t){t.d.poi.forEach(function(p){if(re.test(p.s)&&dist(p.x+t.x,p.y+t.y,car.x,car.y)<m)r=true;});});return r;}
 function inWood(){var r=false;around(function(t){var x=car.x-t.x,y=car.y-t.y;if(r||x<0||y<0||x>1||y>1)return;t.d.wood.forEach(function(f){var c=false;f.forEach(function(g){for(var i=0,j=g.length-2;i<g.length;j=i,i+=2)if((g[i+1]>y)!==(g[j+1]>y)&&x<(g[j]-g[i])*(y-g[i+1])/(g[j+1]-g[i+1])+g[i])c=!c;});if(c)r=true;});});return r;}
 var POOL=[
  {k:'fluss',n:_t('\u00dcber eine Flussbr\u00fccke fahren'),t:function(){return hit('bridge',9)&&(hit('river',30,true)||hit('water',30));}},
  {k:'bahn',n:_t('Einen Bahn\u00fcbergang queren'),t:function(){return!hit('bridge',12)&&!hit('tunnel',12)&&hit('rail',7,true);}},
  {k:'see',n:_t('Am Wasser entlang'),t:function(){return hit('water',90);}},
  {k:'burg',n:_t('An Burg oder Schloss vorbei'),t:function(){return poi(/^(castle|fort|ruins)$/,350);}},
  {k:'kirche',n:_t('An einer Kirche vorbei'),t:function(){return poi(/^(place_of_worship|church|christian)$/,120);}},
  {k:'stadion',n:_t('An einem Stadion vorbei'),t:function(){return poi(/^stadium$/,300);}},
  {k:'museum',n:_t('An einem Museum vorbei'),t:function(){return poi(/^museum$/,200);}},
  {k:'wald',n:_t('3 km durch den Wald'),t:function(){return W.wood>=3000;}},
  {k:'bstr',n:_t('10 km Bundes- oder Hauptstra\u00dfe'),t:function(){return W.b32>=10000;}},
  {k:'z30',n:_t('1 km sauber durch Tempo 30'),t:function(){return W.z30>=1000;}},
  {k:'orte',n:_t('3 neue Orte besuchen'),t:function(){return W.places>=3;}},
  {k:'neu',n:_t('5 km neue Stra\u00dfen'),t:function(){return W.cells>=50;}},
  {k:'weste',n:_t('20 km ohne Ausrutscher'),t:function(){return W.streak>=20000;}},
  {k:'stopps',n:_t('5 Stopps mit 85+ Punkten'),t:function(){return W.stops[2]>=5;}},
  {k:'zone',n:_t('Eine Zone mit 800+ Punkten'),t:function(){return Object.keys(W.zones).some(function(i){return W.zones[i]>=800;});}},
  {k:'glas',n:_t('Fahrt ab 5 km mit 90 % im Glas'),t:function(){return W.gl90;}},
  {k:'hoehe',n:_t('100 H\u00f6henmeter bergauf'),t:function(){return W.climb>=100;}},
  {k:'pause',n:_t('Pause: 15 min Stopp nach langer Fahrt'),t:function(){return W.pause;}}];
 function bingoList(){var l=POOL.slice();l.sort(function(a,b){return hash(W.wk+a.k)-hash(W.wk+b.k);});return l.slice(0,9);}
 function bingo(){bingoList().forEach(function(b){if(W.bingo[b.k])return;var y=false;try{y=b.t();}catch(e){}if(y){W.bingo[b.k]=1;xp(80);note(_t('Bingo: ')+b.n);}});}

 // ----- Zonen -----
 G.zonesNew=function(){if(!car)return;var l=[],cx=Math.floor(car.x/2),cy=Math.floor(car.y/2);Object.keys(limits).forEach(function(k){var p=k.split('/'),o=limits[k];if(!o||Math.abs(p[1]-cx)>5||Math.abs(p[2]-cy)>5)return;o.z.forEach(function(z){if(!z.x){z.x=[];z.y=[];z.cum=[0];for(var i=0;i<z.g.length;i+=2){z.x.push(z.g[i]+p[1]*2);z.y.push(z.g[i+1]+p[2]*2);if(i)z.cum.push(z.cum[i/2-1]+dist(z.x[i/2-1],z.y[i/2-1],z.x[i/2],z.y[i/2]));}z.goal=Math.round(z.v*.88/5)*5;z.n=z.n||_t('Landstra\u00dfe');}l.push(z);});});var key=l.map(function(z){return z.id;}).join();zl=l;if(key!==zlKey){zlKey=key;G.drawZones();}};
 G.drawZones=function(){var f=[];zl.forEach(function(z){var n=z.x.length-1;f.push(line(coords(z,0,n),{id:z.id}));f.push(point([lonOf(z.x[0]),latOf(z.y[0])],{id:z.id}));if(!z.one)f.push(point([lonOf(z.x[n]),latOf(z.y[n])],{id:z.id}));});put('zones',f);};
 G.drawTrail=function(){if(trailN===trail.length&&!G.force)return;trailN=trail.length;var f=[],c=[];trail.forEach(function(p){if(!p){if(c.length>1)f.push(line(c));c=[];}else c.push(p);});if(c.length>1)f.push(line(c));put('trail',f);};
 function proj(z,x,y){var b={d:1e9,p:0};for(var i=0;i+1<z.x.length;i++){var dx=z.x[i+1]-z.x[i],dy=z.y[i+1]-z.y[i],q=dx*dx+dy*dy;if(!q)continue;var u=clamp(((x-z.x[i])*dx+(y-z.y[i])*dy)/q,0,1),d=Math.hypot(z.x[i]+u*dx-x,z.y[i]+u*dy-y);if(d<b.d)b={d:d,p:z.cum[i]+u*(z.cum[i+1]-z.cum[i]),h:Math.atan2(dx,-dy)};}b.d*=mpt(y);return b;}
 G.score=function(avg,sd,goal){var a=(avg-goal)/(goal*.1),b=sd/(goal*.12);return Math.round(650*Math.exp(-a*a)+350*Math.exp(-b*b));};
 function zoneStep(x,y,v,t,dt,h){
  if(zone){var p=proj(zone.z,x,y),run=zone.dir>0?p.p-zone.p0:zone.p0-p.p,z=zone.z,L=z.cum[z.cum.length-1];
   if(p.d>35||run<zone.run-40||t-zone.t0>9e5){zone=null;return;}
   zone.vs.push([v*3.6,dt]);if(v*3.6>z.v+TOL){zone.over+=dt;if(zone.over>1.5)zone.bad=true;}else zone.over=0;
   var end=zone.dir>0?L-p.p:p.p;zone.left=end;zone.run=run;var sec=(t-zone.t0)/1000;zone.avg=sec>0?run/sec*3.6:0;
   if(end<20&&run>L*.8){var S2=0,T2=0;zone.vs.forEach(function(q){S2+=q[0]*q[1];T2+=q[1];});var m=S2/T2,sd=Math.sqrt(zone.vs.reduce(function(a,q){return a+(q[0]-m)*(q[0]-m)*q[1];},0)/T2),s=G.score(zone.avg,sd,z.goal);finish(z,zone.bad?0:s,zone.avg);zone=null;}return;}
  if(v<4)return;zl.some(function(z){if(z.done&&t-z.done<6e4)return false;var L=z.cum[z.cum.length-1],p=proj(z,x,y);if(p.d>22)return false;var a=Math.abs(angle(p.h-h)),dir=a<.7?1:a>Math.PI-.7?-1:0;if(!dir||dir<0&&z.one)return false;if(dir>0?p.p<45:L-p.p<45){zone={z:z,dir:dir,p0:p.p,run:0,t0:t,vs:[],over:0,bad:false,avg:v*3.6,left:L};return true;}return false;});}
 function finish(z,s,avg){z.done=Date.now();if(demo){note(s?_t('\u00dcbung: ')+s+_t(' Punkte (')+Math.round(avg)+_t(' km/h im Schnitt)'):_t('\u00dcbung: zu schnell'));return;}
  var day=new Date().toDateString(),r=A.zones[z.id]||{n:z.n,v:z.v,len:z.len,b:0,c:[lonOf(z.x[0]),latOf(z.y[0])]};if(r.day===day){note(_t('Zone heute schon gewertet'));return;}if(!s){note(_t('Zone: zu schnell, z\u00e4hlt nicht'));return;}
  r.day=day;var best=s>r.b;if(best)r.b=s;A.zones[z.id]=r;W.zones[z.id]=Math.max(W.zones[z.id]||0,s);xp(s/10);note(_t('Zone: ')+s+_t(' Punkte')+(best&&s>0?_t(', deine Bestleistung'):''));save();}

 // ----- Jede echte GPS-Messung -----
 G.fix=function(x,y,v,b,acc,alt,mock){var t=Date.now(),prac=!!demo;if(!S.games||mock||acc>25&&!prac||Room.role()==='m'){last=null;return;}roll();
  var h=b!==null?b:hdT,p=last;last={t:t,v:v,h:h,x:x,y:y};if(!p)return;var dt=(t-p.t)/1000;if(dt<.2||dt>4){if(dt>4){zone=null;if(trail.length&&trail[trail.length-1])trail.push(null);}else last=p;return;}
  if(prac){zoneStep(x,y,v,t,dt,h);return;}
  var d=v>1.2?(v+p.v)/2*dt:0;
  if(d){if(!trip||t-trip.end>24e4)startTrip(t);trip.end=t;trip.d+=d;A.km+=d/1000;W.drive+=dt;}
  // Tempo einhalten
  if(d&&limNow&&limNow<900&&S.lim!==null){W.known+=d;if(v*3.6<=limNow+TOL){W.ok+=d;streak+=d;overT=0;if(limNow===30)W.z30+=d;xp(d/500);}else{overT+=dt;if(overT>3&&v*3.6>limNow+TOL+2)streak=0;}W.streak=Math.max(W.streak,streak);}
  // Wasserglas
  if(v>2||p.v>2){var al=(v-p.v)/dt,w=v>4&&b!==null?angle(h-p.h)/dt:0,ac=clamp(v*w,-9,9);hist.push([t,v,al]);while(hist.length&&t-hist[0][0]>15000)hist.shift();var g=Math.hypot(al,ac);if(trip&&g<9){trip.gs=trip.gs===undefined?g:trip.gs*.45+g*.55;var sp=Math.max(0,trip.gs-1.9)*3.2*dt;trip.spill+=sp;W.glass[0]+=sp;}}
  if(d)W.glass[1]+=d/1000;
  // Sparfuchs: wie viel Schwung rollt aus statt in die Bremse zu gehen. Starkes Bremsen (Notfall) zaehlt nie negativ
  if(d){var fa=(v-p.v)/dt,vm=(v+p.v)/2,cb=Car.body(),E=W.eco=W.eco||[0,0,0,0];if(Math.abs(fa)<3){if(fa<-.12){var de=(p.v*p.v-v*v)/2;E[0]+=de;E[1]+=Math.min(de,(.3+.00024*cb.cw*1600/cb.kg*vm*vm)*vm*dt);}else if(fa>.25){var ac2=(v*v-p.v*p.v)/2;E[2]+=ac2;if(fa<=1.5&&!(limNow&&limNow<900&&v*3.6>limNow+TOL))E[3]+=ac2;}}}
  // Sanfter Stopp
  if(v<.6&&p.v>=.6&&hist.length>4){var top=0,peak=0,fin=0;hist.forEach(function(q){top=Math.max(top,q[1]);if(t-q[0]<9000)peak=Math.max(peak,-q[2]);if(t-q[0]<2600)fin=Math.max(fin,-q[2]);});if(top>8){var st=Math.round(clamp(100-28*Math.max(0,peak-1.7)-24*Math.max(0,fin-1.1),0,100));W.stops[0]++;W.stops[1]+=st;if(st>=85)W.stops[2]++;note(_t('Stopp: ')+st+_t(' von 100'));}hist=[];}
  // Entdecker
  if(ready&&v>2){var k=Math.floor(x*16)*262144+Math.floor(y*16);if(!seen.has(k)&&near(x,y,30,function(t2,f){t2.d.roads.forEach(function(r){f(r.l,r);});})){seen.add(k);W.cells++;A.cells=seen.size;xp(1);G.dirty=true;}
   if(!trail.length||!trail[trail.length-1]||dist(lx(trail[trail.length-1][0]),ly(trail[trail.length-1][1]),x,y)>45){if(G.dirty)trail.push([+lonOf(x).toFixed(5),+latOf(y).toFixed(5)]);else if(trail.length&&trail[trail.length-1])trail.push(null);G.dirty=false;if(trail.length>40000)trail.splice(0,5000);}}
  if(alt!==null){altF=altF===null?alt:altF*.9+alt*.1;if(lowAlt===null||altF<lowAlt)lowAlt=altF;W.climb=Math.max(W.climb,Math.round(altF-lowAlt));}
  if(d){var n=near(x,y,25,function(t2,f){t2.d.names.forEach(function(q){f(q.l,q);});});if(n&&/^(trunk|primary)$/.test(n.o.cl))W.b32+=d;}
  zoneStep(x,y,v,t,dt,h);
  if(t-(G.slow||0)>2000){G.slow=t;if(v>2){if(inWood())W.wood+=v*2;placeCheck();bingo();}}
  if(t-saveT>12000){saveT=t;save();if(t-(G.st||0)>6e4){G.st=t;saveSeen();G.drawTrail();}}};
 function placeCheck(){around(function(t){t.d.place.forEach(function(q){var d=dist(q.x+t.x,q.y+t.y,car.x,car.y),m={city:3000,town:1500,village:700}[q.c]||400;if(d>m||/suburb|quarter|borough/.test(q.c)&&d>400)return;var id=q.n+'|'+Math.round((q.x+t.x)*2)+'|'+Math.round((q.y+t.y)*2);if(A.places.indexOf(id)<0){A.places.push(id);W.places++;xp(25);note(_t('Neuer Ort: ')+q.n);}});});}
 function startTrip(t){if(trip)endTrip();trip={t0:t,end:t,d:0,spill:0};Extra.start(trip);if(rest&&t-rest>=9e5&&G.longBefore)W.pause=true;}
 function endTrip(){if(!trip)return;if(trip.d>1500){var g=Math.round(clamp(100-trip.spill/Math.max(1,trip.d/1e4),0,100));if(trip.d>=5000&&g>=90)W.gl90=true;Extra.trip(trip,g);store('lasttrip',{t:trip.end,d:trip.d,s:(trip.end-trip.t0)/1000,g:g});xp(g*Math.min(3,trip.d/1e4)/4);}G.longBefore=trip.end-trip.t0>36e5;rest=trip.end;trip=null;save();saveSeen();}
 G.tick=function(){if(G.syncSoon&&Date.now()>G.syncSoon){G.syncSoon=0;G.sync(true);}if(trip&&Date.now()-trip.end>24e4){endTrip();bingo();G.sync();}};
 G.stop=function(){zone=null;last=null;};
 // Zeile unter der Strasse
 G.hud=function(){if(!S.games)return Date.now()<msgT?msg:'';if(zone&&zone.run>15){return zone.bad?_t('Zone: zu schnell, z\u00e4hlt nicht'):_t('Zone: Ziel-Schnitt ')+zone.z.goal+_t(' \u00b7 du ')+Math.round(zone.avg)+_t(' \u00b7 noch ')+km(zone.left);}if(Date.now()<msgT)return msg;return'';};
 G.zone=function(){return zone;};

 // ----- Gruppe -----
 var grp=load('grp',null),sk=load('sk',null),nick=load('nick',''),board=load('board',[]),state='',busy=false,syncAt=0;
 function own(){var z={};Object.keys(W.zones).sort(function(a,b){return W.zones[b]-W.zones[a];}).slice(0,25).forEach(function(i){z[i]=W.zones[i];});return{n:nick,w:W.wk,p:G.points(),g:val('g'),c:val('c'),z:val('z'),s:val('s'),f:val('f'),a:Car.kind(),pr:Fuel.share(),e:val('e'),b:val('b'),d:W.duel||null,st:Math.round(W.streak/100)/10,zs:z,l:G.level()};}
 function num(v,max){v=+v;return isFinite(v)?clamp(v,0,max):null;}
 G.sync=function(force){if(!grp||!nick||busy||!force&&Date.now()-syncAt<12e4)return;busy=true;syncAt=Date.now();state=_t('Wird abgeglichen \u2026');view();var id=Social.me(sk);Social.sync(sk,grp,own()).then(function(r){busy=false;if(r.adm){var gg=grp;Adm.got(r.adm);if(grp!==gg||!grp)return;}if(!r.up){state=_t('Kein Server erreichbar. Bitte Internet pr\u00fcfen.');view();return;}
   var old={};board.forEach(function(b){old[b.id]=b;});r.list.forEach(function(q){var v=q.v;if(v.gone){delete old[q.id];return;}if(old[q.id]&&old[q.id].at>q.at)return;var zs={};Object.keys(v.zs||{}).slice(0,25).forEach(function(k){zs[String(k).slice(0,16)]=num(v.zs[k],1000);});old[q.id]={id:q.id,at:q.at,n:String(v.n||'?').slice(0,16),w:String(v.w||'').slice(0,7),p:num(v.p,1e4),g:v.g===null?null:num(v.g,100),c:v.c===null?null:num(v.c,100),z:v.z===null?null:num(v.z,1000),s:v.s===null?null:num(v.s,100),f:v.f===null?null:num(v.f,100),a:String(v.a||'').slice(0,8),pr:Fuel.clean(v.pr,String(v.n||'?').slice(0,16)),e:num(v.e,9999),b:num(v.b,9),d:v.d?num(v.d,99999):null,zs:zs,l:num(v.l,999)};});
   delete old[id];board=Object.keys(old).map(function(k){return old[k];}).filter(function(b){return Date.now()/1000-b.at<60*86400;}).slice(0,60);store('board',board);state=(r.saved?_t('Stand gesendet'):_t('Empfangen, Senden hat nicht geklappt'))+_t(' um ')+clock(0);view();},function(){busy=false;state=_t('Abgleich hat nicht geklappt.');view();});};
 function rows(){var o=own();o.id='me';o.me=true;return[o].concat(board.filter(function(b){return b.w===W.wk&&!Adm.banned(b.id);})).map(function(r){var id=r.me?Social.me(sk):r.id;if(Adm.zero(id,W.wk)){r=Object.assign({},r);['p','g','c','z','s','f','e','b','d'].forEach(function(k){r[k]=k==='p'?0:null;});}if(!r.me)r.n=Adm.nick(id,r.n);return r;});}
 G.moveTo=function(code){Live.stop();Room.stop(true);join(code);G.say(_t('Neuer Gruppencode \u00fcbernommen'));Room.redraw();};
 G.setNick=function(n){nick=n;store('nick',n);};
 G.kicked=function(t){Live.stop();Room.leave();grp=null;store('grp',null);board=[];store('board',[]);sk=null;store('sk',null);state=_t(t);store('adm',null);G.say(t);Room.bubble('Admin',_t(t),null,20000);if(openW==='live')Room.view(true);if(openW==='games')view();};
 G.week=week;
 function join(code){grp=code;store('grp',grp);if(!sk){sk=Social.newKey();store('sk',sk);}board=[];store('board',board);state='';G.sync(true);view();}

 // ----- Ansicht -----
 var tab=load('role','')==='m'?'auto':'woche',cat='p',GI={g:'<path d="M6 4h12l-1.6 16H7.6ZM7 11q2.5-1.6 5 0t5 0"/>',c:'<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6ZM9 12l2 2 4-4"/>',z:'<path d="M4 17a8 8 0 1 1 16 0M12 17l4-5"/>',s:'<path d="M4 20h16M6 16V9a3 3 0 0 1 6 0v7M12 12h4a3 3 0 0 1 3 3v1"/>',f:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-12 13M5 19c2-5 5-8 9-10"/>',d:'<path d="M4 5h11v8H9l-3 3v-3H4ZM17 9h3v8h-2v3l-3-3h-4v-2"/>',e:'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',b:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>'};
 G.play=function(){tab='auto';G.open();};
 G.open=function(){if(Room.role()==='m'&&!G.op){G.op=1;tab='auto';}G.zonesNew();view();show('games');view();if(grp)G.sync();};
 G.zoneCard=function(id){var z=zl.filter(function(q){return q.id===id;})[0];if(!z)return;var r=A.zones[id],b=rows().filter(function(q){return!q.me&&q.zs&&q.zs[id];}).sort(function(a,c){return c.zs[id]-a.zs[id];})[0];card({t:_t('Zone ')+z.n,s:_t('Erlaubt ')+z.v+_t(' km/h \u00b7 Ziel-Schnitt ')+z.goal+_t(' km/h \u00b7 ')+km(z.len)+'\n'+(r&&r.b?_t('Deine Bestleistung: ')+r.b:_t('Noch keine Wertung'))+(b?'\n'+b.n+_t(' diese Woche: ')+b.zs[id]:''),n:_t('Zone ')+z.n,a:'',lat:latOf(z.y[0]),lon:lonOf(z.x[0])});};
 function fmt(v,u){return v===null||v===undefined?'\u2013':String(v).replace('.',',')+(u||'');}
 function view(){var w=$('g_body');if(!w)return;var locked=showSpd>2.5&&!demo&&Room.role()==='f';vis('g_lock',locked);vis('g_all',!locked);if(locked)return;
  var GT=[['woche',_t('Woche')],['rang',_t('Rangliste')],['bingo',_t('Bingo')],['zonen',_t('Zonen')],['auto',_t('Im Auto')]];if(Room.role()==='m')GT=[['auto',_t('Spielen')],GT[1],GT[2],GT[0]];seg('g_tabs',GT,function(){return tab;},function(v){tab=v;fresh('games');view();});w.textContent='';
  if(!S.games&&tab!=='auto'){w.appendChild(el('p','lead',_t('Die Spiele sind ausgeschaltet. Unter \u201eMehr\u201c kannst du sie einschalten.')));return;}
  if(tab==='woche'){var top=el('div','score');var pb=el('b','','0');top.appendChild(pb);count(pb,G.points());top.appendChild(el('span','',_t('Punkte diese Woche')));var nx=60*Math.pow(G.level(),2),pr=60*Math.pow(G.level()-1,2),bar=el('div','bar'),i=el('i');i.style.width=clamp((A.xp-pr)/(nx-pr)*100,2,100)+'%';bar.appendChild(i);top.appendChild(el('em','',_t('Level ')+G.level()));top.appendChild(bar);w.appendChild(top);
   var lt=load('lasttrip',null);if(lt)w.appendChild(el('p','src',_t('Letzte Fahrt: ')+km(lt.d)+_t(' in ')+dur(lt.s)+', '+lt.g+_t(' % im Glas')));
   var gr=el('div','modes');M.forEach(function(m){var v=m.v(),o=el('div','mode'),gi=el('div','gi'),c=el('div'),h2=el('div','mh');gi.innerHTML='<svg class="ic" viewBox="0 0 24 24">'+GI[m.k]+'</svg>';o.appendChild(gi);o.appendChild(c);h2.appendChild(el('span','',m.n));h2.appendChild(el('b','',v===null?'\u2013':fmt(v,m.u)));c.appendChild(h2);c.appendChild(el('p','',m.d+(v===null&&m.need?_t(' Z\u00e4hlt ')+m.need+'.':'')));var mx={z:1000,b:9,e:50,d:500}[m.k]||100;if(v!==null){var b2=el('div','bar'),i2=el('i');i2.style.width=clamp(v/mx*100,1,100)+'%';b2.appendChild(i2);c.appendChild(b2);}gr.appendChild(o);});w.appendChild(gr);
   w.appendChild(el('p','src',_t('L\u00e4ngste saubere Strecke: ')+km(W.streak)+_t('. Besuchte Orte insgesamt: ')+A.places.length+_t('. Entdeckte Stra\u00dfen insgesamt: ')+km(seen.size*100)+'.'));}
  else if(tab==='auto'){if(Room.role()==='m'&&!Crew.now()){var hb=el('div','hub'),dc=Duel.chip(),b0=el('button','row0'+(dc?' on':'')),ig=el('span','gi'),tx0=el('span','',dc?dc.n:_t('Gegen ein anderes Auto'));ig.innerHTML='<svg class="ic" viewBox="0 0 24 24">'+GI.d+'</svg>';b0.id='g_duel';b0.appendChild(ig);tx0.appendChild(el('small','',dc?dc.s:_t('Wortgefecht, Safari, Kennzeichen, Daumenrennen')));b0.appendChild(tx0);b0.onclick=function(){hide();setTimeout(function(){Room.open('duell');},260);};hb.appendChild(b0);w.appendChild(hb);w.appendChild(el('h2','',_t('Nur unser Auto')));}if(Crew.now())Crew.view(w);else Crew.home(w);}
  else if(tab==='rang')rank(w);
  else if(tab==='bingo'){w.appendChild(el('p','lead',val('b')+_t(' von 9 geschafft')+(lines()?', '+lines()+(lines()===1?_t(' Reihe'):_t(' Reihen')):'')));var bg=el('div','bingo');bingoList().forEach(function(b){bg.appendChild(el('div',W.bingo[b.k]?'on':'',b.n));});w.appendChild(bg);w.appendChild(el('p','src',_t('Neue Karte jeden Montag. Die Aufgaben haken sich beim normalen Fahren ab, du musst nichts antippen.')));}
  else{var l=zl.map(function(z){return{z:z,d:car?Math.min(dist(z.x[0],z.y[0],car.x,car.y),dist(z.x[z.x.length-1],z.y[z.y.length-1],car.x,car.y)):0};}).sort(function(a,b){return a.d-b.d;}).slice(0,30);w.appendChild(el('p','lead',l.length?_t('Zonen in deiner N\u00e4he'):_t('Hier sind noch keine Zonen geladen.')));if(!l.length)w.appendChild(el('p','src',_t('Zonen erscheinen beim Fahren auf Landes-, Kreis- und Bundesstra\u00dfen mit bekanntem Tempolimit.')));
   l.forEach(function(q){var z=q.z,r=A.zones[z.id],b=el('button','inc zone');b.appendChild(el('b','',z.n+(z.r&&z.r!==z.n?'  '+z.r:'')));b.appendChild(el('span','',r&&r.b?_t('Bestleistung ')+r.b:_t('Noch keine Wertung')));b.appendChild(el('small','',_t('in ')+km(q.d)+'  \u00b7  '+km(z.len)+_t('  \u00b7  Ziel-Schnitt ')+z.goal+_t(' bei erlaubten ')+z.v));b.onclick=function(){hide();var a=[Math.min.apply(0,z.x),Math.min.apply(0,z.y),Math.max.apply(0,z.x),Math.max.apply(0,z.y)],p=400/mpt(z.y[0]);fit(a[0]-p,a[1]-p,a[2]+p,a[3]+p);G.zoneCard(z.id);};w.appendChild(b);});
   w.appendChild(el('p','src',_t('Pro Zone z\u00e4hlt nur ein Versuch am Tag. Der Ziel-Schnitt liegt immer unter dem Limit.')));}}
 G.reports=function(){var l=[];if(grp)board.forEach(function(b){l=l.concat(b.pr||[]);});return l.filter(function(r){return Date.now()-r.t<8*864e5;});};
 G.me=function(){return{nick:nick,grp:grp,sk:sk};};G.say=note;G.copy=copy;
 G.setup=function(w,cb){if(!nick){w.appendChild(el('p','lead',_t('Wie sollen dich deine Freunde sehen?')));w.appendChild(form(_t('Spitzname'),_t('Speichern'),function(v){v=v.trim().slice(0,16);if(v.length<2)return;nick=v;store('nick',nick);cb();}));w.appendChild(el('p','src',_t('Nimm einen Spitznamen, nicht deinen vollen Namen.')));return false;}
  if(!grp){w.appendChild(el('p','lead',_t('Hallo ')+nick+_t('. Mach eine Gruppe mit deinen Freunden:')));var b=el('button','wide prim',_t('Neue Gruppe erstellen'));b.onclick=function(){join(Social.newCode());cb();};w.appendChild(b);w.appendChild(el('h2','',_t('Oder Code eines Freundes eingeben')));w.appendChild(form('NM-XXXX-XXXX-XXXX',_t('Beitreten'),function(v){if(!Social.okCode(v)){state=_t('Der Code hat 12 Zeichen nach dem NM.');cb();return;}join(Social.norm(v));cb();}));if(state)w.appendChild(el('p','src',state));return false;}return true;};
 function rank(w){
  if(!G.setup(w,view)){if(!grp&&nick)info(w);return;}
  var cs=el('div','chips');[{k:'p',n:_t('Gesamt')}].concat(M).forEach(function(m){var c=el('button',cat===m.k?'on':'',m.n);c.onclick=function(){cat=m.k;view();};cs.appendChild(c);});w.appendChild(cs);
  var u=cat==='p'?'':M.filter(function(m){return m.k===cat;})[0].u,l=rows().sort(function(a,b){return(b[cat]==null?-1:b[cat])-(a[cat]==null?-1:a[cat]);}),max=Math.max.apply(0,l.map(function(r){return r[cat]||0;}))||1;
  l.forEach(function(r,i){var e=el('div','rk'+(r.me?' me':''));e.appendChild(el('b','pos',r[cat]==null?'\u2013':String(i+1)));var m=el('div','rm'),t=el('div','rt');var rn=el('span','',(r.me?nick+' '+_t('(du)'):r.n)+(Adm.isAdmin(r.me?Social.me(sk):r.id)?' \u2605':'')),rk=Car.kindName(r.me?Car.kind():r.a);if(rk)rn.appendChild(el('small','',rk));t.appendChild(rn);t.appendChild(el('b','',fmt(r[cat],u)));m.appendChild(t);var bar=el('div','bar'),f=el('i');f.style.width=clamp((r[cat]||0)/max*100,1,100)+'%';bar.appendChild(f);m.appendChild(bar);e.appendChild(m);w.appendChild(e);});
  if(l.length<2)w.appendChild(el('p','src',_t('Noch bist du allein. Schick deinen Freunden den Code.')));
  var c=el('div','code');c.appendChild(el('span','',_t('Gruppencode')));c.appendChild(el('b','',Social.show(grp)));var cp=el('button','',_t('Kopieren'));cp.onclick=function(){copy(_t('Fahr mit bei Tailcrew! Gruppencode: ')+Social.show(grp));cp.textContent=_t('Kopiert');};c.appendChild(cp);w.appendChild(c);
  var r=el('div','two'),a=el('button','',busy?_t('L\u00e4dt \u2026'):_t('Aktualisieren'));a.onclick=function(){G.sync(true);};r.appendChild(a);var x=el('button','',_t('Gruppe verlassen'));x.onclick=function(){if(x.textContent!==_t('Wirklich verlassen?')){x.textContent=_t('Wirklich verlassen?');return;}Live.stop();Room.leave();Social.sync(sk,grp,{gone:1});grp=null;store('grp',null);board=[];store('board',[]);sk=null;store('sk',null);state='';view();};r.appendChild(x);w.appendChild(r);if(state)w.appendChild(el('p','src',state));info(w);}
 function info(w){w.appendChild(el('p','src',_t('Geteilt werden nur Spitzname, Karosserieform, Punkte, die Nummern deiner Zonen und Spritpreise, die du eintr\u00e4gst, nie dein Tempo. Deinen Standort sieht die Gruppe nur, wenn du selbst live gehst. Funk und Duelle stellst du im Fenster Gruppe ein. Die Zonen verraten aber, in welcher Gegend du f\u00e4hrst. Alles ist mit dem Gruppencode verschl\u00fcsselt und liegt auf freien Nostr-Servern. Gib den Code nur Freunden.')));}
 function form(ph,bt,cb){var f=el('form'),i=el('input'),b=el('button','',bt);i.placeholder=ph;i.maxLength=24;i.autocomplete='off';b.type='submit';f.appendChild(i);f.appendChild(b);f.onsubmit=function(e){e.preventDefault();cb(i.value);};return f;}
 function copy(s){var t=el('textarea');t.value=s;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');}catch(e){}document.body.removeChild(t);}
 G.view=view;G.state=function(){return{W:W,A:A,trip:trip,seen:seen.size,trail:trail.length,zl:zl,board:board,grp:grp,state:state,streak:streak};};G.end=endTrip;G.bingoList=bingoList;
 return G;})();


// ---------- Mein Auto: Profil, Zeichnung in 3D, Verbrauch ----------
window.Car=(function(){
 var Car={},DEF={set:false,name:'',body:'limo',col:'#d9dee3',fuel:'b',use:0,own:false,tank:0,price:0,cur:LANG==='sr'?'RSD':'\u20ac',lvl:null,sym:'car',fill:null},C=Object.assign({},DEF,load('car',{})),K=load('carkm',null),saveT=0;
 // Karosserien: L Laenge, W Breite, H Hoehe, u Bodenfreiheit, h Haube, g Guertellinie, t Heck, Kabine: r0/r1 hinten unten/oben, f1/f0 vorne oben/unten (Anteil der Laenge), v Verbrauch, cw Luftwiderstand
 var B={
  klein:{n:_t('Kleinwagen'),L:3.9,W:1.75,H:1.5,u:.25,h:.86,g:.98,t:.95,r0:.01,r1:.11,f1:.56,f0:.76,v:6,tank:42,cw:1.05,kg:1150},
  limo:{n:_t('Limousine'),L:4.75,W:1.84,H:1.45,u:.25,h:.84,g:.94,t:.97,r0:.13,r1:.27,f1:.55,f0:.72,v:7.6,tank:62,cw:.95,kg:1600},
  kombi:{n:_t('Kombi'),L:4.8,W:1.84,H:1.48,u:.25,h:.84,g:.94,t:.95,r0:.01,r1:.08,f1:.55,f0:.72,v:7.9,tank:63,cw:1,kg:1650},
  coupe:{n:_t('Coup\u00e9'),L:4.6,W:1.84,H:1.36,u:.22,h:.8,g:.88,t:.92,r0:.1,r1:.32,f1:.51,f0:.7,v:8.3,tank:58,cw:.93,kg:1500},
  cabrio:{n:_t('Cabrio'),L:4.4,W:1.8,H:1.34,u:.22,h:.8,g:.88,t:.9,r0:.2,r1:.3,f1:.56,f0:.7,v:8,tank:52,cw:1.1,kg:1450,open:true},
  suv:{n:_t('SUV'),L:4.65,W:1.92,H:1.74,u:.36,h:1.06,g:1.16,t:1.14,r0:.01,r1:.1,f1:.56,f0:.74,v:8.6,tank:60,cw:1.3,kg:1850},
  bus:{n:_t('Bus / Van'),L:4.95,W:1.95,H:1.98,u:.3,h:1.08,g:1.2,t:1.2,r0:.005,r1:.03,f1:.74,f0:.9,v:9.4,tank:74,cw:1.5,kg:2150},
  pickup:{n:_t('Pick-up'),L:5.3,W:1.9,H:1.82,u:.42,h:1.1,g:1.16,t:1.08,r0:.36,r1:.4,f1:.6,f0:.74,v:10,tank:78,cw:1.5,kg:2100}};
 var FUEL={b:[_t('Benzin'),'l',1],d:[_t('Diesel'),'l',.8],g:[_t('Autogas'),'l',1.25],h:[_t('Hybrid'),'l',.72],e:[_t('Elektro'),'kWh',2.35]};
 var PAINT=['#d9dee3','#8f979e','#1d2126','#f4f4f0','#b3202a','#1f4fa8','#1d5a42','#e8b21e','#e2661b','#6b4a8f'];
 // Gaengige Modelle, nur um die Karosserieform vorzuschlagen
 var LIST='BMW 3er E46 Limousine|limo;BMW 3er E46 Touring|kombi;BMW 3er E90 Limousine|limo;BMW 3er E91 Touring|kombi;BMW 3er F30|limo;BMW 3er F31 Touring|kombi;BMW 3er G20|limo;BMW 5er E39 Limousine|limo;BMW 5er E39 Touring|kombi;BMW 5er E60 Limousine|limo;BMW 5er E61 Touring|kombi;BMW 5er F10|limo;BMW 5er F11 Touring|kombi;BMW 1er|klein;BMW 2er Coup\u00e9|coupe;BMW 4er Coup\u00e9|coupe;BMW 7er|limo;BMW X1|suv;BMW X3|suv;BMW X5|suv;BMW Z3|cabrio;BMW Z4|cabrio;BMW i3|klein;Audi A1|klein;Audi A3|klein;Audi A4 Limousine|limo;Audi A4 Avant|kombi;Audi A6 Limousine|limo;Audi A6 Avant|kombi;Audi TT|coupe;Audi Q3|suv;Audi Q5|suv;Mercedes A-Klasse|klein;Mercedes C-Klasse Limousine|limo;Mercedes C-Klasse T-Modell|kombi;Mercedes E-Klasse Limousine|limo;Mercedes E-Klasse T-Modell|kombi;Mercedes GLC|suv;Mercedes Vito|bus;Mercedes SLK|cabrio;VW Polo|klein;VW Golf|klein;VW Golf Variant|kombi;VW Passat Limousine|limo;VW Passat Variant|kombi;VW Tiguan|suv;VW Touran|bus;VW T4|bus;VW T5|bus;VW T6|bus;VW ID.3|klein;VW Up|klein;Opel Corsa|klein;Opel Astra|klein;Opel Astra Kombi|kombi;Opel Insignia|limo;Opel Zafira|bus;Ford Fiesta|klein;Ford Focus|klein;Ford Focus Turnier|kombi;Ford Mondeo Turnier|kombi;Ford Mustang|coupe;Ford Ranger|pickup;Ford Transit|bus;Skoda Fabia|klein;Skoda Octavia Limousine|limo;Skoda Octavia Combi|kombi;Skoda Superb Combi|kombi;Skoda Kodiaq|suv;Seat Ibiza|klein;Seat Leon|klein;Renault Clio|klein;Renault Megane|klein;Peugeot 206|klein;Peugeot 208|klein;Peugeot 308|klein;Citroen C3|klein;Fiat Punto|klein;Fiat 500|klein;Fiat Panda|klein;Zastava Yugo|klein;Zastava 101|klein;Dacia Sandero|klein;Dacia Duster|suv;Dacia Logan MCV|kombi;Toyota Yaris|klein;Toyota Corolla|klein;Toyota RAV4|suv;Toyota Hilux|pickup;Honda Civic|klein;Mazda 3|klein;Mazda MX-5|cabrio;Nissan Qashqai|suv;Nissan Navara|pickup;Hyundai i20|klein;Hyundai i30|klein;Hyundai Tucson|suv;Kia Ceed|klein;Kia Sportage|suv;Volvo V60|kombi;Volvo V70|kombi;Volvo XC60|suv;Mini Cooper|klein;Smart Fortwo|klein;Tesla Model 3|limo|e;Tesla Model Y|suv|e;Porsche 911|coupe;Porsche Cayenne|suv;Suzuki Swift|klein;Subaru Forester|suv;Alfa Romeo Giulia|limo;Lada Niva|suv'.split(';').map(function(q){return q.split('|');});
 if(!B[C.body])C.body='limo';if(!FUEL[C.fuel])C.fuel='b';
 function save(){store('car',C);store('carkm',K);}
 function n1(v,d){return(+v).toFixed(d===undefined?1:d).replace('.',LANG==='en'?'.':',');}
 function num(s){var v=parseFloat(String(s).replace(',','.'));return isFinite(v)&&v>=0?v:0;}
 function unit(){return FUEL[C.fuel][1];}
 function guess(){return Math.round(B[C.body].v*FUEL[C.fuel][2]*10)/10;}
 function use(){return C.use||guess();}
 function tank(){return C.tank||(C.fuel==='e'?60:B[C.body].tank);}
 Car.body=function(){return B[C.body];};Car.kind=function(){return C.set?C.body:'';};Car.kindName=function(k){return B[k]?_t(B[k].n):'';};Car.cfg=function(){return C;};Car.isE=function(){return C.fuel==='e';};
 Car.range=function(){return C.set&&C.lvl!==null?C.lvl/use()*100:null;};
 function money(v){return C.cur==='RSD'?Math.round(v/10)*10+' RSD':n1(v,2)+' '+C.cur;}
 Car.cost=function(m){return C.set&&C.price?money(m/1e5*use()*C.price):'';};
 Car.need=function(m){return n1(m/1e5*use())+' '+unit();};
 // Echte Kilometer (nur GPS, keine Probefahrt)
 var lf=null;
 Car.fix=function(x,y,v,acc,mock){var t=Date.now(),p=lf;if(mock||acc>40||Room.role()==='m'){lf=null;return;}lf={t:t,v:v};if(!p||!C.set)return;var dt=(t-p.t)/1000;if(dt>5||v<1.2)return;var d=(v+p.v)/2*dt,l=d/1e5*use();if(!K||K.wk!==G.week())K={wk:G.week(),d:0};K.d+=d;if(C.lvl!==null)C.lvl=Math.max(0,C.lvl-l);if(t-saveT>15000){saveT=t;save();}};
 // Hinweis, wenn der Tank knapp wird
 var hush=0;Car.hush=function(){hush=Date.now();};
 Car.warn=function(){var r=Car.range();if(r===null||Room.role()==='m'||Date.now()-hush<20*6e4)return'';if(route&&!route.done&&(route.len-route.pos)/1000>r-20)return(Car.isE()?_t('Akku reicht wohl nicht bis zum Ziel'):_t('Tank reicht wohl nicht bis zum Ziel'));if(r<70)return(Car.isE()?_t('Akku reicht noch f\u00fcr ca.'):_t('Tank reicht noch f\u00fcr ca.'))+' '+Math.max(0,Math.round(r/10)*10)+' km';return'';};

 // ----- 3D-Zeichnung ohne WebGL: wenige Flaechen, nach Tiefe sortiert -----
 function hex(c){return[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];}
 function shade(c,k){return'rgb('+c.map(function(v){return Math.round(k<1?v*k:v+(255-v)*Math.min(1,k-1));}).join(',')+')';}
 function mix(a,b,u){return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];}
 // o: s Pixel je Meter, th Richtung, p Kameraneigung (Grad 0 = von oben), brake, ind, on, dive, roll, wheel, dark
 Car.draw=function(g,cx,cy,o){var b=B[o.body||C.body],P=o.p*DEG,sp=Math.sin(P),cp=Math.cos(P),ct=Math.cos(o.th),st=Math.sin(o.th),L=b.L,hw=b.W/2,D=16,rgb=hex(o.col||C.col),dive=o.dive||0,roll=o.roll||0,s=o.s;
  function rot(q){return[q[0]*ct+q[1]*st,-q[0]*st+q[1]*ct,q[2]];}
  function sus(q){return[q[0],q[1],q[2]+q[1]*dive+q[0]*roll];}
  function scr(r){var w=1+(r[1]*sp-r[2]*cp)/D;return[cx+s*r[0]/w,cy-s*(r[1]*cp+r[2]*sp)/w];}
  function to(q,fix){return scr(rot(fix?q:sus(q)));}
  function path(l){g.beginPath();l.forEach(function(q,i){g[i?'lineTo':'moveTo'](q[0],q[1]);});g.closePath();}
  function glow(q,r,c,a){var z=to(q),h=g.createRadialGradient(z[0],z[1],0,z[0],z[1],r*s);h.addColorStop(0,c);h.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=h;g.beginPath();g.arc(z[0],z[1],r*s,0,7);g.fill();g.globalAlpha=1;}
  function Y(u){return-L/2+u*L;}
  function lights(){g.globalCompositeOperation='lighter';
  if(rot([0,-1,0])[1]*-sp>-.35&&o.brake){glow([-hw*.72,Y(0),b.t*.78],.62,'#ff2010',.85);glow([hw*.72,Y(0),b.t*.78],.62,'#ff2010',.85);}
  if(o.on&&o.ind)glow([o.ind*hw*.85,Y(0),b.t*.75],.5,'#ffa010',.9);
  g.globalCompositeOperation='source-over';}
  // Schatten und Scheinwerferlicht
  if(!o.flat){var sh=to([0,0,0],true),gr=g.createRadialGradient(0,0,0,0,0,1);gr.addColorStop(0,'rgba(0,0,0,.75)');gr.addColorStop(.6,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');g.save();g.translate(sh[0],sh[1]);g.scale(1,cp);g.rotate(o.th);g.scale(hw*1.55*s,L*.62*s);g.fillStyle=gr;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();}
  if(o.dark){[-1,1].forEach(function(k){var a=to([k*hw*.7,L/2-.1,0],true),e=to([k*hw*2.6,L/2+7,0],true),f=to([-k*hw*.4,L/2+7.5,0],true),lg=g.createLinearGradient(a[0],a[1],(e[0]+f[0])/2,(e[1]+f[1])/2);lg.addColorStop(0,'rgba(255,240,200,.38)');lg.addColorStop(.5,'rgba(255,240,200,.13)');lg.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=lg;path([a,e,f]);g.fill();});}
  // Echtes 3D-Modell, wenn das Geraet es kann. Sonst die einfache Zeichnung darunter
  if(S.car3&&!o.simple&&window.Car3D&&Car3D.has(o.body||C.body)){var q3=g.getTransform().a||1,o3={body:o.body||C.body,col:o.col||C.col,th:o.th,p:o.p,s:s*q3,dive:dive,roll:roll,wheel:o.wheel,fast:o.fast,brake:o.brake,on:o.on,ind:o.ind,dark:o.dark},im;if(o.live){var n3=Math.ceil(s*q3*7.6/2)*2;im=Car3D.live(o3,n3);}else im=Car3D.sprite(o3);
   if(im){var w3=im.width/q3;g.drawImage(im,cx-w3/2,cy-w3/2,w3,w3);lights();return;}}
  var F=[];// Flaechen: Punkte, Farbe, Nachbearbeitung
  function face(q,c,post,line){var r=q.map(function(v){return rot(sus(v));}),a=r[0],m=[0,0,0];r.forEach(function(v){m[0]+=v[0];m[1]+=v[1];m[2]+=v[2];});m=m.map(function(v){return v/r.length;});
   var u=[r[1][0]-a[0],r[1][1]-a[1],r[1][2]-a[2]],w=[r[2][0]-a[0],r[2][1]-a[1],r[2][2]-a[2]],n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(n[0],n[1],n[2])||1,cz=rot([0,0,b.g*.6]);
   if(n[0]*(m[0]-cz[0])+n[1]*(m[1]-cz[1])+n[2]*(m[2]-cz[2])<0)l=-l;n=n.map(function(v){return v/l;});var view=[-m[0]/D,-sp-m[1]/D,cp];if(n[0]*view[0]+n[1]*view[1]+n[2]*view[2]<=.01)return;
   var k=.42+.62*Math.max(0,n[0]*-.45+n[1]*-.35+n[2]*.82)+.12*Math.max(0,n[2]);F.push({r:r,m:m[1]*sp-m[2]*cp,c:typeof c==='string'?c:shade(c,k),post:post,q:q,line:line});}
  function flush(){F.sort(function(a,c){return c.m-a.m;});F.forEach(function(f){path(f.r.map(scr));g.fillStyle=f.c;g.fill();g.strokeStyle=f.line||f.c;g.lineWidth=.6;g.stroke();if(f.post)f.post(f);});F=[];}
  function inset(q,u0,v0,u1,v1){function at(u,v){return mix(mix(q[0],q[1],u),mix(q[3],q[2],u),v);}return[at(u0,v0),at(u1,v0),at(u1,v1),at(u0,v1)];}
  function patch(q,c){path(q.map(function(v){return to(v);}));g.fillStyle=c;g.fill();}
  // Raeder
  var R=b.H>1.6?.37:.33;function wheel(x,y,near){var side=x>0?1:-1,o1=[],o2=[];for(var i=0;i<14;i++){var a=i/14*2*Math.PI;o1.push(to([x,y+Math.cos(a)*R,R+Math.sin(a)*R],true));o2.push(to([x-side*.22,y+Math.cos(a)*R,R+Math.sin(a)*R],true));}
   g.fillStyle='#0b0c0e';if(near){var ar=[];for(i=0;i<=10;i++){a=i/10*Math.PI;ar.push(to([x,y+Math.cos(a)*R*1.17,R*.9+Math.sin(a)*R*1.2]));}path(ar);g.fill();}else{path(o2);g.fill();}path(o1);g.fill();var r=[];for(i=0;i<12;i++){a=i/12*2*Math.PI;r.push(to([x+side*.01,y+Math.cos(a)*R*.66,R+Math.sin(a)*R*.66],true));}g.fillStyle='#aab1b8';path(r);g.fill();
   g.strokeStyle='#33383d';g.lineWidth=Math.max(.5,s*.05);for(i=0;i<5;i++){a=(o.wheel||0)+i/5*2*Math.PI;var c0=to([x,y,R],true),c1=to([x,y+Math.cos(a)*R*.62,R+Math.sin(a)*R*.62],true);g.beginPath();g.moveTo(c0[0],c0[1]);g.lineTo(c1[0],c1[1]);g.stroke();}}
  var wy=[Y(.19),Y(.81)],wx=hw*.97;
  // sichtbare Seite: die, deren Normale zur Kamera zeigt
  function sideOn(k){var n=rot([k,0,0]);return n[1]*-sp>.0;}
  [-1,1].forEach(function(k){if(!sideOn(k))wy.forEach(function(y){wheel(k*wx,y);});});
  // Rumpf
  var T0=[[0,b.t-.22,.9],[.035,b.t,.95],[Math.max(b.r0,.05),b.C||Math.max(b.t,b.g-.01),1],[b.f0,b.g,1],[.95,b.h,.95],[1,b.h-.2,.86]],bed=b===B.pickup;
  for(var i=0;i<T0.length-1;i++){var a=T0[i],e=T0[i+1],ya=Y(a[0]),ye=Y(e[0]),wa=hw*a[2],we=hw*e[2];if(ye-ya<.01)continue;
   face([[-wa,ya,a[1]],[-we,ye,e[1]],[we,ye,e[1]],[wa,ya,a[1]]],bed&&i===1?[38,40,44]:rgb);
   [-1,1].forEach(function(k){face([[k*wa,ya,b.u],[k*we,ye,b.u],[k*we,ye,e[1]],[k*wa,ya,a[1]]],rgb,function(f){patch(inset(f.q,0,0,1,.13),'#17191c');patch(inset(f.q,0,.9,1,.97),'rgba(255,255,255,.13)');});});}
  face([[-hw*.9,Y(0),b.u],[hw*.9,Y(0),b.u],[hw*.9,Y(0),b.t-.22],[-hw*.9,Y(0),b.t-.22]],rgb,function(f){patch(inset(f.q,0,0,1,.22),'#17191c');var c=o.brake?'#ff2a1c':'#8d1410';patch(inset(f.q,.02,.55,.26,.96),c);patch(inset(f.q,.74,.55,.98,.96),c);if(o.on){if(o.ind<0)patch(inset(f.q,.02,.55,.13,.96),'#ffb020');if(o.ind>0)patch(inset(f.q,.87,.55,.98,.96),'#ffb020');}patch(inset(f.q,.36,.34,.64,.56),'#eef1f3');});
  face([[-hw*.86,Y(1),b.u],[hw*.86,Y(1),b.u],[hw*.86,Y(1),b.h-.2],[-hw*.86,Y(1),b.h-.2]],rgb,function(f){patch(inset(f.q,0,0,1,.22),'#17191c');patch(inset(f.q,.3,.3,.7,.8),'#17191c');patch(inset(f.q,.02,.5,.24,.95),'#fdf6e0');patch(inset(f.q,.76,.5,.98,.95),'#fdf6e0');if(o.on){if(o.ind<0)patch(inset(f.q,.02,.5,.1,.95),'#ffb020');if(o.ind>0)patch(inset(f.q,.9,.5,.98,.95),'#ffb020');}});
  flush();
  [-1,1].forEach(function(k){if(sideOn(k)){wy.forEach(function(y){wheel(k*hw*1.005,y,true);});if(o.on&&o.ind*k>0)glow([k*hw,Y(.7),b.h*.75],.35,'#ffb020',.9);}});
  // Kabine
  var cw=hw*.93,rw=hw*.72,zb=b.g-.02,zt=b.H,glass=o.dark?'#2b3642':'#1a222b',ga=o.dark?'#3b4854':'#2b3843';
  var R0=[Y(b.r0),zb],R1=[Y(b.r1),zt-.03],F1=[Y(b.f1),zt],F0=[Y(b.f0),zb];
  if(b.open){patch([[-cw*.9,R0[0],zb+.03],[cw*.9,R0[0],zb+.03],[cw*.9,F0[0]-.1,zb+.03],[-cw*.9,F0[0]-.1,zb+.03]],'#22181a');[-.42,.42].forEach(function(k){patch([[k-.22,Y(.42),zb],[k+.22,Y(.42),zb],[k+.2,Y(.39),zb+.32],[k-.2,Y(.39),zb+.32]],'#5a3a2c');});patch([[-cw,F0[0],zb],[cw,F0[0],zb],[rw,F1[0]+.12,zt],[-rw,F1[0]+.12,zt]],'rgba(150,185,210,.45)');}
  else{
   face([[-cw,R0[0],R0[1]],[cw,R0[0],R0[1]],[rw,R1[0],R1[1]],[-rw,R1[0],R1[1]]],rgb,function(f){patch(inset(f.q,.07,.14,.93,.9),glass);if(o.brake)patch(inset(f.q,.38,.88,.62,.97),'#ff2a1c');});
   face([[-cw,F0[0],F0[1]],[cw,F0[0],F0[1]],[rw,F1[0],F1[1]],[-rw,F1[0],F1[1]]],rgb,function(f){patch(inset(f.q,.05,.08,.95,.95),ga);});
   [-1,1].forEach(function(k){face([[k*cw,R0[0],R0[1]],[k*cw,F0[0],F0[1]],[k*rw,F1[0],F1[1]],[k*rw,R1[0],R1[1]]],rgb,function(f){var l=(o.body||C.body)==='kombi'||b===B.bus||b===B.suv?[[.08,.3],[.34,.6],[.64,.93]]:bed?[[.1,.48],[.54,.92]]:[[.1,.5],[.55,.93]];l.forEach(function(w){patch(inset(f.q,w[0],.12,w[1],.88),glass);});});});
   face([[-rw,R1[0],R1[1]],[rw,R1[0],R1[1]],[rw,F1[0],F1[1]],[-rw,F1[0],F1[1]]],rgb);flush();}
  lights();};

 // ----- Verhalten auf der Karte -----
 var M={dive:0,dv:0,roll:0,wheel:0,ph:0,brake:false,ind:0,old:0,key:'',a:0},cv=null,g2=null,dpr=1;
 function dark(){var d=new Date(),q=car?lonOf(car.x):10,la=car?latOf(car.y):48,n=(Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())-Date.UTC(d.getUTCFullYear(),0,0))/864e5,dec=-23.44*Math.cos(2*Math.PI*(n+10)/365)*DEG,h=(d.getUTCHours()+d.getUTCMinutes()/60+q/15-12)*15*DEG;return Math.sin(la*DEG)*Math.sin(dec)+Math.cos(la*DEG)*Math.cos(dec)*Math.cos(h)<.03;}
 var isDark=false,darkT=0;
 Car.motion=function(){return M;};
 Car.step=function(dt,yaw,th,pitch,scale){if(!cv){cv=$('carcv');dpr=Math.min(2,window.devicePixelRatio||1);cv.width=cv.height=240*dpr;g2=cv.getContext('2d');}
  var arrow=C.sym==='arrow';vis('carcv',!arrow);vis('cararr',arrow);var lk=Room.look()||{a:C.body,c:C.col};
  if(Date.now()-darkT>6e4){darkT=Date.now();isDark=dark();}
  var a=(spd-showSpd)*3;M.a+=(a-M.a)*(1-Math.exp(-dt*6));
  var stand=showSpd<.7&&spd<.6;M.brake=stand&&(M.was||M.brake)||M.a<-.7;M.was=stand;if(!stand&&M.a>.25)M.brake=false;
  // Federung: taucht beim Bremsen ein, hebt beim Losfahren die Nase
  var goalD=S.anim===false?0:Math.max(-.075,Math.min(.075,M.a*.022));M.dv+=((goalD-M.dive)*130-M.dv*9)*dt;M.dive+=M.dv*dt;if(!isFinite(M.dive)||Math.abs(M.dive)>.2)M.dive=M.dv=0;
  M.roll+=(Math.max(-.07,Math.min(.07,yaw*showSpd*.012))-M.roll)*(1-Math.exp(-dt*5));M.wheel-=showSpd*dt/.33;M.ph+=dt;
  M.ind=0;if(route&&!route.done){var q=nextStep(),d=q.at-route.pos,o=q.m.modifier||'';if(q.m.type!=='arrive'&&d<Math.max(45,showSpd*5)&&d>-5)M.ind=/left/.test(o)||o==='uturn'?-1:/right/.test(o)?1:0;}
  var tl=(M.brake&&(spd>.6||showSpd>.6)?'br ':'')+(M.ind<0?'il':M.ind>0?'ir':'');if(tl!==M.tl){M.tl=tl;$('tail').className=tl;}
  if(arrow)return;
  var on=M.ind!==0&&(M.ph%.72)<.4,key=[th.toFixed(2),pitch.toFixed(0),M.dive.toFixed(3),M.roll.toFixed(3),showSpd>7?9:spd||showSpd?M.wheel.toFixed(1):0,M.brake,on,scale.toFixed(2),isDark,lk.c,lk.a,S.car3&&!!window.Car3D].join();if(key===M.key)return;M.key=key;
  g2.setTransform(dpr,0,0,dpr,0,0);g2.clearRect(0,0,240,240);Car.draw(g2,120,130,{s:15.5*scale,th:th,p:pitch>65?Math.min(72,pitch):Math.min(62,pitch),brake:M.brake,ind:M.ind,on:on,dive:M.dive,roll:M.roll,wheel:M.wheel,fast:showSpd>7,dark:isDark,body:lk.a,col:lk.c});};

 // ----- Fenster "Mein Auto" -----
 var spin=2.5,spinV=.35,show3=null,edit=false,drag=null;
 function hero(){if(openW!=='auto'){show3=null;return;}requestAnimationFrame(hero);var c=$('a_cv'),w=c.clientWidth,h=c.clientHeight,r=Math.min(2,window.devicePixelRatio||1),now=performance.now(),dt=Math.min(.05,(now-show3)/1000);show3=now;if(!w)return;if(c.width!==Math.round(w*r)){c.width=Math.round(w*r);c.height=Math.round(h*r);}var g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h);
  if(drag===null){spin+=spinV*dt;spinV+=((S.anim===false?0:.35)-spinV)*dt*1.5;}
  var T1=now-(hero.t0||-1e9),br=false,di=0,wh=0;if(T1<4200){var u=T1/1000;if(u<1.5){di=.05*Math.sin(Math.min(1,u*2.5)*Math.PI/2)*(1-u/1.5);wh=-u*u*6;}else if(u<2.6){wh=-13.5-(u-1.5)*12;br=true;di=-.06*Math.min(1,(u-1.5)*4);}else{wh=-26.7;br=true;di=-.06*Math.exp(-(u-2.6)*3)*Math.cos((u-2.6)*13);}}
  var cx=w/2,cy=h*.57,s=Math.min(w/6.3,h/3.5);g.save();g.translate(cx,cy+s*.05);g.scale(1,.36);g.strokeStyle=T.acc;g.globalAlpha=.55;g.lineWidth=2.5;g.beginPath();g.arc(0,0,s*2.95,0,7);g.stroke();g.globalAlpha=.1;g.fillStyle=T.acc;g.fill();g.restore();g.globalAlpha=1;
  Car.draw(g,cx,cy,{s:s,th:spin,p:69,brake:br,dive:di,wheel:wh,ind:0,live:true});}
 function mini(b){var c=el('canvas'),r=Math.min(2,window.devicePixelRatio||1);c.width=84*r;c.height=44*r;c.style.width='84px';c.style.height='44px';var g=c.getContext('2d');g.scale(r,r);var o={s:14.2,th:Math.PI/2+.0001,p:82,body:b,flat:true,simple:true};Car.draw(g,42,31,o);if(S.car3&&window.Car3D)setTimeout(function(){if(!c.isConnected)return;var o2=Object.assign({},o,{simple:false,th:2.25,p:68,s:13});g.clearRect(0,0,84,44);Car.draw(g,42,26,o2);},380+90*mini.n++);return c;}
 mini.n=0;
 function field(id,label,val,un,ph){var l=el('label','fld');l.appendChild(el('span','',label));var i=el('input');i.id=id;i.inputMode='decimal';i.autocomplete='off';i.value=val?String(val).replace('.',LANG==='en'?'.':','):'';i.placeholder=ph||'';l.appendChild(i);l.appendChild(el('em','',un));return l;}
 function sec(w,t){w.appendChild(el('h2','',t));}
 Car.open=function(){edit=!C.set;show('auto');view();show3=performance.now();hero.t0=S.anim===false?-1e9:performance.now()+350;requestAnimationFrame(hero);};
 Car.edit=function(){return edit;};
 function view(){var w=$('a_body');w.textContent='';txt('a_name',C.name||(C.set?_t('Mein Auto'):_t('Welches Auto f\u00e4hrst du?')));
  txt('a_sub',C.set||C.name?[_t(B[C.body].n),_t(FUEL[C.fuel][0]),(C.use?'':_t('ca. '))+n1(use())+' '+unit()+'/100 km'].join('  \u00b7  '):_t('Dann rechnet Tailcrew Spritkosten und Reichweite aus und zeigt dein Auto auf der Karte.'));
  if(edit)form(w);else dash(w);}
 function dash(w){
  // Tank
  var t=el('div','tank'),r=Car.range(),top=el('div','th');top.appendChild(el('span','',Car.isE()?_t('Akku'):_t('Tank')));top.appendChild(el('b','',r===null?'\u2013':_t('ca. ')+Math.round(r/10)*10+' km'));t.appendChild(top);
  var bar=el('div','cells'),lv=C.lvl===null?0:C.lvl/tank(),i;for(i=0;i<12;i++){var c=el('i',i<Math.round(lv*12)?(lv<.17?'low':'on'):'');c.style.setProperty('--i',i);bar.appendChild(c);}t.appendChild(bar);
  var sl=el('input');sl.type='range';sl.min=0;sl.max=100;sl.value=Math.round(lv*100);sl.setAttribute('aria-label',_t('F\u00fcllstand'));sl.oninput=function(){C.lvl=sl.value/100*tank();var r2=Car.range(),v=sl.value/100;top.lastChild.textContent=_t('ca. ')+Math.round(r2/10)*10+' km';[].forEach.call(bar.children,function(e,j){e.className=j<Math.round(v*12)?(v<.17?'low':'on'):'';});};sl.onchange=function(){hush=0;save();};t.appendChild(sl);
  t.appendChild(el('p','src',C.lvl===null?_t('Schieb den Regler so, wie deine Tankanzeige steht.'):_t('Der Stand sinkt beim Fahren mit. Fahrten ohne Tailcrew fehlen, dann schieb kurz nach.')));w.appendChild(t);
  var two=el('div','two'),f=el('button','prim',Car.isE()?_t('Geladen'):_t('Getankt')),s=el('button','',Car.isE()?_t('Ladepunkt suchen'):_t('Tankstelle suchen'));f.onclick=function(){fill(w);};s.onclick=Car.station;two.appendChild(f);two.appendChild(s);w.appendChild(two);
  // Kosten
  var k=el('div','stats');function st(a,b){var e=el('div');e.appendChild(el('b','',a));e.appendChild(el('span','',b));k.appendChild(e);}
  st(C.price?money(use()*C.price):'\u2013',_t('pro 100 km'));var wk=K&&K.wk===G.week()?K.d:0;st(km(wk),_t('diese Woche'));st(C.price?Car.cost(wk):Car.need(wk),C.price?_t('Kosten diese Woche'):_t('verbraucht diese Woche'));if(route)st(Car.cost(route.len-route.pos)||Car.need(route.len-route.pos),_t('bis zum Ziel'));w.appendChild(k);
  if(!C.price)w.appendChild(el('p','src',_t('Trag unter \u201eAuto \u00e4ndern\u201c den Preis ein, dann siehst du bei jeder Route die Kosten.')));
  if(!C.use)w.appendChild(el('p','src',_t('Der Verbrauch ist nur ein grober Sch\u00e4tzwert f\u00fcr die Karosserieform. Trag deinen echten Wert ein oder lass ihn beim Tanken ausrechnen.')));
  Extra.tripBox(w);var e2=el('button','wide mid',_t('Auto \u00e4ndern'));e2.style.marginTop='10px';e2.onclick=function(){edit=true;view();$('auto').scrollTop=0;};w.appendChild(e2);}
 Car.station=function(){var run=function(){goalWin();if(Car.isE())nearby(CATS[0]);else Fuel.view();};if(openW){hide();setTimeout(run,260);}else run();};
 function fill(w){w.textContent='';sec(w,Car.isE()?_t('Geladen'):_t('Getankt'));w.appendChild(field('f_l',_t('Menge'),'',unit(),Car.isE()?'40':'45'));w.appendChild(field('f_p',_t('Preis pro ')+unit(),(!Car.isE()&&Fuel.near()&&Fuel.near().c===C.cur?Fuel.near().v:C.price)||'',C.cur,'0'));w.appendChild(field('f_o',_t('Kilometerstand (freiwillig)'),'','km',C.fill?String(C.fill.o):''));
  var full=el('button','sw on');full.appendChild(el('span','',Car.isE()?_t('Vollgeladen'):_t('Vollgetankt')));full.appendChild(el('i'));full.setAttribute('role','switch');full.setAttribute('aria-checked','true');full.onclick=function(){var n=!/ on/.test(full.className);full.className='sw'+(n?' on':'');full.setAttribute('aria-checked',String(n));};w.appendChild(full);
  w.appendChild(el('p','src',_t('Zweimal vollgetankt mit Kilometerstand, und Tailcrew rechnet deinen echten Verbrauch aus.')));
  var er=el('p','src bad');var two=el('div','two'),ok=el('button','prim',_t('Speichern')),no=el('button','',_t('Abbrechen'));no.onclick=view;ok.onclick=function(){var l=num($('f_l').value),p=num($('f_p').value),o=Math.round(num(String($('f_o').value).replace(/[.\s](?=\d{3}\b)/g,''))),fu=/ on/.test(full.className);if(!l){er.textContent=_t('Bitte die Menge eintragen.');return;}if(p)C.price=p;
   var msg='';if(C.fill&&o>C.fill.o&&o-C.fill.o>=80&&fu){var v=(l+(C.fill.x||0))/(o-C.fill.o)*100;if(v>2&&v<60){C.use=Math.round(v*10)/10;C.own=true;msg=_t('Dein echter Verbrauch:')+' '+n1(C.use)+' '+unit()+'/100 km';}}
   if(fu)C.fill=o?{o:o,x:0}:null;else if(C.fill)C.fill.x=(C.fill.x||0)+l;C.lvl=fu?tank():Math.min(tank(),(C.lvl||0)+l);hush=0;save();view();if(msg){var m=el('p','lead ok',msg);$('a_body').insertBefore(m,$('a_body').firstChild);}};two.appendChild(ok);two.appendChild(no);w.appendChild(er);w.appendChild(two);}
 function form(w){mini.n=0;sec(w,_t('Modell'));var i=el('input');i.id='c_name';i.placeholder=_t('zum Beispiel BMW 5er E39 Touring');i.maxLength=40;i.autocomplete='off';i.value=C.name;var sg=el('div','chips sug');
  function sug(){sg.textContent='';var q=i.value.trim().toLowerCase().split(/\s+/).filter(Boolean);if(!q.length)return;var hits=LIST.filter(function(m){var n=m[0].toLowerCase();return n!==i.value.trim().toLowerCase()&&q.every(function(p){return n.indexOf(p)>=0;});}).slice(0,6);hits.forEach(function(m){var b=el('button','',m[0]);b.onclick=function(){C.name=i.value=m[0];C.body=m[1];if(m[2])C.fuel=m[2];sug();keep();view();};sg.appendChild(b);});}
  i.oninput=function(){C.name=i.value.trim().slice(0,40);txt('a_name',C.name||_t('Mein Auto'));sug();};w.appendChild(i);w.appendChild(sg);
  sec(w,_t('Karosserie'));var g=el('div','bodies');Object.keys(B).forEach(function(k){var b=el('button',k===C.body?'on':'');b.appendChild(mini(k));b.appendChild(el('span','',B[k].n));b.onclick=function(){keep();C.body=k;view();};g.appendChild(b);});w.appendChild(g);
  sec(w,_t('Lackfarbe'));var p=el('div','paint');PAINT.forEach(function(c,n){var b=el('button',c===C.col?'on':'');b.style.background=c;b.setAttribute('aria-label',_t('Farbe')+' '+(n+1));b.onclick=function(){keep();C.col=c;view();};p.appendChild(b);});w.appendChild(p);
  sec(w,_t('Antrieb'));var f=el('div','seg');f.id='c_fuel';w.appendChild(f);pickSeg(f,Object.keys(FUEL).map(function(k){return[k,FUEL[k][0]];}),C.fuel,function(v){keep();if(v!==C.fuel){C.use=0;C.price=0;C.tank=0;C.lvl=null;C.fill=null;}C.fuel=v;view();});
  sec(w,_t('Verbrauch und Kosten'));w.appendChild(field('c_use',_t('Verbrauch'),C.use||'',unit()+'/100 km',n1(guess())));w.appendChild(field('c_tank',Car.isE()?_t('Akku'):_t('Tankgr\u00f6\u00dfe'),C.tank||'',unit(),String(tank())));w.appendChild(field('c_price',_t('Preis pro ')+unit(),C.price||'',C.cur,''));
  var cu=el('div','seg');w.appendChild(cu);pickSeg(cu,[['\u20ac',_t('Euro')],['RSD',_t('Dinar')],['CHF',_t('Franken')]],C.cur,function(v){keep();if(v!==C.cur)C.price=0;C.cur=v;view();});
  w.appendChild(el('p','src',_t('Leere Felder sch\u00e4tzt Tailcrew grob nach der Karosserieform. Im Fahrzeugschein und am Bordcomputer stehen genauere Werte.')));
  sec(w,_t('Auf der Karte'));var sy=el('div','seg');w.appendChild(sy);pickSeg(sy,[['car',_t('Mein Auto')],['arrow',_t('Pfeil')]],C.sym,function(v){keep();C.sym=v;save();view();});
  var ok=el('button','wide prim mid',_t('Fertig'));ok.id='c_ok';ok.onclick=function(){keep();C.set=true;edit=false;save();view();$('auto').scrollTop=0;hero.t0=performance.now();spinV=5;};w.appendChild(ok);}
 function keep(){if($('c_name'))C.name=$('c_name').value.trim().slice(0,40);if($('c_use'))C.use=Math.min(99,num($('c_use').value));if($('c_tank')){var t=Math.min(300,num($('c_tank').value));if(t!==C.tank&&C.lvl!==null)C.lvl=Math.min(C.lvl,t||tank());C.tank=t;}if($('c_price'))C.price=num($('c_price').value);if(C.set)save();}
 function pickSeg(e,opts,cur,cb){opts.forEach(function(o){var b=el('button',o[0]===cur?'on':'',o[1]);b.onclick=function(){cb(o[0]);};e.appendChild(b);});}
 var cv2=$('a_cv');cv2.addEventListener('pointerdown',function(e){drag=[e.clientX,spin,Date.now()];try{cv2.setPointerCapture(e.pointerId);}catch(x){}});cv2.addEventListener('pointermove',function(e){if(drag)spin=drag[1]-(e.clientX-drag[0])/70;});['pointerup','pointercancel'].forEach(function(n){cv2.addEventListener(n,function(e){if(drag&&Math.abs(e.clientX-drag[0])<6)hero.t0=performance.now();drag=null;});});
 Car.close=function(){if(edit&&C.set)keep();};
 return Car;})();
// ---------- Live-Gruppe: Standort freiwillig, auf Zeit, nur fuer Mitglieder ----------
window.Live=(function(){
 var L={},M2={},con=null,until=0,F={},sentAt=0,sx=0,sy=0,state='',hours=1,jamT=0,jamD=0,jamP=null,jamOn=null,box=null,upT=0,listKey='',lastFix=null;
 L.on=function(){return!!con;};L.friends=function(){return F;};
 function num(v,a,b){v=+v;return isFinite(v)&&v>=a&&v<=b?v:null;}
 function got(id,v){if(Adm.banned(id))return;if(v.m){if(M2[id]||Object.keys(M2).length<30)M2[id]={n:esc0(v.n),at:Date.now()};return;}if(v.off){delete M2[id];}if(v.off){drop(id);jams();return;}var la=num(v.la,-85,85),lo=num(v.lo,-180,180);if(la===null||lo===null)return;var o=F[id],x=lx(lo),y=ly(la);if(!o){if(Object.keys(F).length>=30)return;o=F[id]={x:x,y:y,h:0,el:null,key:''};G.say(esc0(v.n)+' '+_t('ist jetzt live'));}
  o.tx=x;o.ty=y;if(dist(o.x,o.y,x,y)>1500){o.x=x;o.y=y;}var h=num(v.h,0,360);if(h!==null)o.th=h*DEG;if(o.first===undefined){o.first=1;o.h=o.th||0;}o.n=Adm.nick(id,esc0(v.n));o.a=Car.kindName(String(v.a))?String(v.a):'limo';o.c=/^#[0-9a-f]{6}$/i.test(v.c)?v.c:'#d9dee3';o.at=Date.now();o.s=v.s?1:0;o.v=o.s?0:num(v.v,0,75)||0;o.rk=null;crumb(o.tr=o.tr||{l:[]},x,y,18);
  o.j=null;if(Array.isArray(v.j)&&v.j.length<=20&&v.j.length>1&&v.j.length%2===0&&v.j.every(function(q,i){return num(q,i%2?-180:-85,i%2?180:85)!==null;})){o.j=v.j.map(Number);}jams();}
 // Spur aus Wegpunkten: daraus ergibt sich der Abstand entlang der Strasse, auch ohne Route
 function crumb(tr,x,y,gap){var l=tr.l,e=l[l.length-1];if(e){var d=dist(e[0],e[1],x,y);if(d<gap)return;if(d>1500){l.length=0;e=null;}else{l.push([x,y,e[2]+d]);if(l.length>900)l.splice(0,150);return;}}l.push([x,y,0]);}
 function along(tr,x,y,h,far){var l=tr.l,b=null,bd=far||32,m=mpt(y);for(var i=l.length-2;i>=0;i--){var p=l[i],q=l[i+1],dx=q[0]-p[0],dy=q[1]-p[1],z=dx*dx+dy*dy;if(!z||Math.abs(p[0]-x)*m>Math.abs(dx)*m+60||Math.abs(p[1]-y)*m>Math.abs(dy)*m+60)continue;var u=Math.max(0,Math.min(1,((x-p[0])*dx+(y-p[1])*dy)/z)),d=Math.hypot(p[0]+u*dx-x,p[1]+u*dy-y)*m;if(d<bd&&(h===undefined||Math.abs(angle(Math.atan2(dx,-dy)-h))<1.1)){bd=d;b=p[2]+u*(q[2]-p[2]);}}return b;}
 var own={l:[]};
 function onRoute(o){if(!route||route.done)return null;if(o.rk===route)return o.rq;o.rk=route;o.rq=null;var r=route,m=mpt(o.ty),bd=40;for(var i=0;i<r.cum.length-1;i++){var dx=r.x[i+1]-r.x[i],dy=r.y[i+1]-r.y[i],q=dx*dx+dy*dy;if(!q||Math.abs(r.x[i]-o.tx)*m>Math.abs(dx)*m+60||Math.abs(r.y[i]-o.ty)*m>Math.abs(dy)*m+60)continue;var u=Math.max(0,Math.min(1,((o.tx-r.x[i])*dx+(o.ty-r.y[i])*dy)/q)),d=Math.hypot(r.x[i]+u*dx-o.tx,r.y[i]+u*dy-o.ty)*m;if(d<bd&&(!(o.v>2)||o.th===undefined||Math.abs(angle(Math.atan2(dx,-dy)-o.th))<1.1)){bd=d;o.rq=r.cum[i]+u*(r.cum[i+1]-r.cum[i]);}}return o.rq;}
 function lead(o){return o.v>1.5?o.v*Math.min(7,(Date.now()-o.at)/1000+.5):0;}
 // Abstand: plus = vor mir, minus = hinter mir, null = nur Luftlinie
 function gap(o){var q=onRoute(o),L1=lead(o);if(q!==null&&route.off<45)return q+L1-(gl.r===route?gl.s:route.pos);if(o.tr&&o.tr.l.length>1&&showSpd>1){var a=along(o.tr,car.x,car.y,hdT);if(a!==null)return o.tr.l[o.tr.l.length-1][2]-a+L1;}if(own.l.length>1){var b=along(own,o.tx,o.ty,o.v>2?o.th:undefined);if(b!==null)return-(own.l[own.l.length-1][2]-b-L1);}return null;}
 L.convoy=function(){if(!con||!car||demo||!fix)return[];var mine=Room.role()==='m'?Room.mine():'';return Object.keys(F).filter(function(k){return k!==mine&&Date.now()-F[k].at<9e4;}).map(function(k){var o=F[k],g=gap(o),air=dist(o.tx,o.ty,car.x,car.y),a=g===null?air:Math.abs(g),t0=a>400&&showSpd>4?'  \u00b7  '+dur(a/Math.max(8,showSpd)):'';o.gap=g===null?air:a;return{n:o.n,c:o.c,a:a,t:g===null?km(air)+' '+_t('entfernt'):a<100?_t(g>=0?_t('direkt vor dir'):_t('direkt hinter dir')):km(a)+' '+_t(g>0?_t('vor dir'):_t('hinter dir'))+t0,f:function(){cardFor(o);}};}).sort(function(a,b){return a.a-b.a;});};
 // Konvoi reisst ab: einmal melden, wenn jemand eben noch nah war
 function torn(now){if(!S.cvd||Room.role()==='m'||showSpd<3)return;Object.keys(F).forEach(function(k){var o=F[k],g=o.gap;if(g===undefined||now-o.at>6e4)return;if(g<700)o.close=now;if(o.told&&g<S.cvd*600)o.told=false;if(!o.told&&o.close&&now-o.close<25*6e4&&g>S.cvd*1000){o.told=true;Room.bubble(_t('Der Konvoi rei\u00dft ab'),o.n+' '+_t('ist jetzt')+' '+km(g)+' '+_t('entfernt'),null,9000);}});}
 function esc0(n){return String(n||'?').replace(/[\u0000-\u001f]/g,'').slice(0,16);}
 function drop(id){var o=F[id];if(o&&o.el)o.el.remove();delete F[id];}
 function jams(){var l=[];Object.keys(F).forEach(function(k){var o=F[k];if(!o.j)return;var X=[],Y=[];for(var i=0;i<o.j.length;i+=2){X.push(lx(o.j[i+1]));Y.push(ly(o.j[i]));}if(dist(X[0],Y[0],o.tx,o.ty)<40)return;X.push(o.tx);Y.push(o.ty);l.push({id:'live'+k.slice(0,8),kind:'jam',road:'',title:_t('Gemessen von')+' '+o.n,dir:'',delay:0,speed:0,type:'STATIONARY_TRAFFIC',exit:false,x:X,y:Y,desc:[],open:true,live:true});});var key=JSON.stringify(l);if(key!==jams.k){jams.k=key;openInc.live=l;if(route)matchTraffic(route);drawInc();drawRoute(true);}}
 // Steckt das eigene Auto im Stau? 90 s lang unter einem Drittel des Limits, aber in Bewegung
 function jam(now){if(!fix||demo)return null;var lim=limNow&&limNow<900?limNow:limNow===999?120:0;if(!lim||lim<50){jamP=null;jamOn=null;return null;}
  var lp=jamP&&jamP[jamP.length-1];if(!jamP||dist(lp[1],lp[2],fix.x,fix.y)>200){jamP=[];jamOn=null;}jamP.push([now,fix.x,fix.y]);while(jamP.length&&now-jamP[0][0]>9e4)jamP.shift();var a=jamP[0];if(now-a[0]<7e4)return jamOn;var way=0;for(var i=1;i<jamP.length;i++)way+=dist(jamP[i-1][1],jamP[i-1][2],jamP[i][1],jamP[i][2]);var v=way/((now-a[0])/1000)*3.6;
  if(!jamOn&&way>60&&v<lim*.32){jamOn=[];jamP.forEach(function(q){jamAdd(q[1],q[2]);});}else if(jamOn&&(v>lim*.55||way<8))jamOn=null;else if(jamOn)jamAdd(fix.x,fix.y);return jamOn;}
 // Spur des Staus: hoechstens 9 Punkte, aeltere werden ausgeduennt
 function jamAdd(x,y){var n=jamOn.length;if(n&&dist(jamOn[n-1][0],jamOn[n-1][1],x,y)<35)return;jamOn.push([x,y]);if(jamOn.length>9)jamOn=jamOn.filter(function(q,i,l){return!i||i%2===0||i===l.length-1;});}
 function send(force){var now=Date.now();if(con&&Room.role()==='m'&&Room.mine()!==Room.me()){if(now-sentAt>30000&&con.send({n:G.me().nick,m:1}))sentAt=now;return;}if(!con||!fix||demo||lastFix===null||now-lastFix>20000)return;var d=dist(fix.x,fix.y,sx,sy),nr=1e9;Object.keys(F).forEach(function(k){if(now-F[k].at<6e4)nr=Math.min(nr,dist(F[k].tx,F[k].ty,fix.x,fix.y));});var wait=d>8?nr<2000&&!S.sv?2600:nr>2e4||S.sv?9000:5500:25000;if(!force&&now-sentAt<wait)return;var g=G.me(),c=Car.cfg(),o={n:g.nick,la:+latOf(fix.y).toFixed(5),lo:+lonOf(fix.x).toFixed(5),h:Math.round((hdT/DEG%360+360)%360),a:Car.kind()||'limo',c:c.col,s:spd<.6?1:0,v:Math.round(spd)},j=jam(now);if(j&&j.length){o.j=[];j.forEach(function(q){o.j.push(+latOf(q[1]).toFixed(5),+lonOf(q[0]).toFixed(5));});}var n=con.send(o);if(n){sentAt=now;sx=fix.x;sy=fix.y;}}
 L.fix=function(mock){lastFix=mock?null:Date.now();};
 L.start=function(h){var g=G.me();if(!g.grp||!g.nick||con)return;until=Date.now()+h*36e5;state='';con=Social.live(g.sk,g.grp,got);sentAt=0;G.say(_t('Du bist jetzt live'));if(openW==='live')view();L.tick();};
 L.stop=function(why){if(!con)return;con.stop({off:1});con=null;Object.keys(F).forEach(drop);openInc.live=[];jams.k='';drawInc();if(route){matchTraffic(route);drawRoute(true);}jamP=jamOn=null;if(why)G.say(why);if(openW==='live')view();L.tick();};
 L.tick=function(){var now=Date.now();if(fix&&!demo&&spd>1)crumb(own,car.x,car.y,20);if(con)torn(now);if(con){if(now>until){L.stop(_t('Live-Zeit abgelaufen'));return;}send();Object.keys(M2).forEach(function(k){if(now-M2[k].at>12e4)delete M2[k];});Object.keys(F).forEach(function(k){if(now-F[k].at>10*6e4){drop(k);jams();}});}
  var b=$('b_live');b.className=con?'on':'';var n=Object.keys(F).length,t=con?_t('Live')+(n?' '+n:''):'';if(b.lastChild.textContent!==t)b.lastChild.textContent=t;
  if(openW==='live'&&con&&now-upT>2000){upT=now;list();}};
 function vis2(e,on){var v=on?'':'none';if(e.style.display!==v)e.style.display=v;}
 // Autos der anderen auf der Karte
 function mark(o){if(!box)box=$('friends');var e=el('button','fr'),c=el('canvas'),s=el('span','',o.n);c.width=c.height=110;e.appendChild(c);e.appendChild(s);e.onclick=function(ev){ev.stopPropagation();cardFor(o);};box.appendChild(e);o.el=e;o.cv=c;o.key='';}
 function cardFor(o){card({t:o.n,s:(car?km(dist(o.tx,o.ty,car.x,car.y))+' '+_t('entfernt'):'')+'  \u00b7  '+age(o),n:o.n,a:'',lat:latOf(o.ty),lon:lonOf(o.tx)});}
 function age(o){var s=Math.round((Date.now()-o.at)/1000);return s<40?_t('gerade eben'):s<90?_t('vor 1 min'):_t('vor')+' '+Math.round(s/60)+' min';}
 L.frame=function(dt){var ks=Object.keys(F);if(!ks.length)return;var pit=map.getPitch(),be=map.getBearing()*DEG;ks.forEach(function(k){var o=F[k];if(!o.el)mark(o);if(k===Room.mine()&&Room.role()==='m'){vis2(o.el,false);return;}vis2(o.el,true);var L1=lead(o),gx=o.tx,gy=o.ty;if(L1){var rq=onRoute(o);if(rq!==null){var pp=xyAt(route,rq+L1);gx=pp[0];gy=pp[1];}else if(o.th!==undefined){var mm=mpt(o.ty);gx+=Math.sin(o.th)*L1/mm;gy-=Math.cos(o.th)*L1/mm;}}var u=1-Math.exp(-dt*1.3);o.x+=(gx-o.x)*u;o.y+=(gy-o.y)*u;if(o.th!==undefined)o.h=angle(o.h+angle(o.th-o.h)*(1-Math.exp(-dt*2)));
   var d=dist(o.x,o.y,car.x,car.y),ppm=512*Math.pow(2,map.getZoom())/(EARTH*Math.cos(latOf(car.y)*DEG)),p;if(free||plan||d*ppm<H*1.1)p=map.project([lonOf(o.x),latOf(o.y)]);else{var a=Math.atan2(o.x-car.x,-(o.y-car.y))-be;p={x:ox+Math.sin(a)*9999,y:oy-Math.cos(a)*9999};}
   var q=edge(p.x,p.y,34),off=q[2];if(off&&shape()!=='round')q[1]=Math.max(q[1],V.y0+62);var old=Date.now()-o.at>9e4,cls='fr'+(off?' off':'')+(old?' old':'');if(o.cls!==cls){o.cls=cls;o.el.className=cls;}
   var nm=o.n+(off?'  '+km(d):'');if(o.el.lastChild.textContent!==nm)o.el.lastChild.textContent=nm;o.el.style.transform='translate('+q[0].toFixed(1)+'px,'+q[1].toFixed(1)+'px)';
   var th=off?Math.atan2(p.x-ox,oy-p.y):angle(o.h-be),fs=Math.min(11,Math.max(6.4,15.5*(bigNow||.7))),key=[th.toFixed(1),pit.toFixed(0),o.a,o.c,o.s,fs.toFixed(1),S.car3&&!!window.Car3D].join();if(key!==o.key){o.key=key;var g=o.cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,110,110);g.scale(2,2);Car.draw(g,27,30,{s:fs,th:th,p:Math.min(66,pit),body:o.a,col:o.c,brake:!!o.s,ind:0});}});};
 // Fenster
 L.open=function(){Room.open();};
 function view(){if(openW==='live')Room.view();}
 L.body=function(w){
  if(!con){w.appendChild(el('p','lead',_t('Zeig deiner Gruppe, wo du bist, und sieh die anderen auf der Karte.')));w.appendChild(el('h2','',_t('Wie lange?')));var s=el('div','seg');s.id='l_dur';w.appendChild(s);var fill=function(){s.textContent='';[[1,_t('1 Stunde')],[4,_t('4 Stunden')],[12,_t('12 Stunden')]].forEach(function(o){var b=el('button',o[0]===hours?'on':'',o[1]);b.onclick=function(){hours=o[0];fill();};s.appendChild(b);});};fill();
   var b=el('button','wide prim mid',_t('Live gehen'));b.id='l_go';b.style.marginTop='12px';b.onclick=function(){L.start(hours);};w.appendChild(b);if(Room.role()==='m'&&Room.mine()!==Room.me())w.appendChild(el('p','src',_t('Du f\u00e4hrst mit: Auf der Karte erscheint das Auto deines Fahrers, wenn er selbst live ist.')));w.appendChild(el('p','src',_t('Du siehst die anderen nur, solange du selbst live bist. So kann niemand heimlich mitschauen. Danach schaltet es sich von selbst aus.')));}
  else{var t=el('div','score livebox');t.appendChild(el('b','',_t('Live')));var sp=el('span','',_t('bis ')+clock((until-Date.now())/1000));t.appendChild(sp);var q=el('button','',_t('Beenden'));q.id='l_stop';q.onclick=function(){L.stop(_t('Du bist nicht mehr live'));};t.appendChild(q);w.appendChild(t);var l=el('div');l.id='l_list';w.appendChild(l);list();}
    w.appendChild(el('p','src',_t('Jeder mit diesem Code kann dich sehen, solange du live bist. Gib ihn nur Leuten, denen du vertraust. Hat ihn jemand Falsches, verlasst die Gruppe und erstellt eine neue.')));
  w.appendChild(el('p','src',_t('Geteilt werden Name, Ort, Richtung, Autoform und Farbe, und ob du im Stau stehst. Dein Tempo reist nur mit, um dein Auto zwischen zwei Meldungen weiterzubewegen. Angezeigt wird es niemandem. Alles ist verschl\u00fcsselt, l\u00e4uft \u00fcber freie Nostr-Server und wird von Tailcrew nicht aufgezeichnet. Ist die App zu, wird nichts gesendet.')));};
 function list(){var l=$('l_list');if(!l)return;var ks=Object.keys(F).sort(function(a,b){return car?dist(F[a].tx,F[a].ty,car.x,car.y)-dist(F[b].tx,F[b].ty,car.x,car.y):0;});l.textContent='';l.appendChild(el('h2','',ks.length?_t('Diese Leute sehen dich gerade'):_t('Noch ist niemand live')));if(!ks.length)l.appendChild(el('p','src',con.up()?_t('Sobald jemand aus der Gruppe live geht, erscheint das Auto auf deiner Karte.'):_t('Verbinde \u2026 Bitte Internet pr\u00fcfen.')));var ms=Object.keys(M2).map(function(k){return M2[k].n;});if(ms.length)l.appendChild(el('p','src',_t('Schaut als Beifahrer zu:')+' '+ms.join(', ')));
  ks.forEach(function(k){var o=F[k],b=el('button','inc live');b.style.setProperty('--fc',o.c);b.appendChild(el('b','',o.n));b.appendChild(el('span','',(car?km(dist(o.tx,o.ty,car.x,car.y))+' '+_t('entfernt'):'')+(o.j?'  \u00b7  '+_t('steckt im Stau'):'')));b.appendChild(el('small','',age(o)));b.onclick=function(){hide();var a=[Math.min(o.tx,car?car.x:o.tx),Math.min(o.ty,car?car.y:o.ty),Math.max(o.tx,car?car.x:o.tx),Math.max(o.ty,car?car.y:o.ty)],p=250/mpt(o.ty);fit(a[0]-p,a[1]-p,a[2]+p,a[3]+p);cardFor(o);};l.appendChild(b);});}
 return L;})();
$('b_live').onclick=function(){Live.open();};

// ---------- Offene Verkehrsdaten: Baden-Wuerttemberg (MobiData BW, ohne Schluessel) ----------
var BW='https://api.mobidata-bw.de/datasets/traffic/',bwAt=0,bwWork=null,bwWorkAt=0,bwBusy=false;
function inBW(x,y){var a=latOf(y),o=lonOf(x);return a>47.45&&a<49.85&&o>7.45&&o<10.55;}
function tag1(n,k){var l=n.getElementsByTagName(k);return l.length?String(l[0].textContent).trim():'';}
function lms(xml){var d=new DOMParser().parseFromString(xml,'text/xml'),out=[],S0=d.getElementsByTagName('situation'),now=Date.now();[].forEach.call(S0,function(s){var r=s.getElementsByTagName('situationRecord')[0];if(!r)return;var txt0='';[].forEach.call(r.getElementsByTagName('generalPublicComment'),function(c){if(!txt0||tag1(c,'commentType')==='description')txt0=tag1(c,'value')||txt0;});
  var t0=Date.parse(tag1(r,'overallStartTime')),t1=Date.parse(tag1(r,'endOfPeriod')||tag1(r,'overallEndTime'));if(t0>now||t1<now||!txt0||/aufgehoben|Meldung beendet/i.test(txt0)||/^\s*A\s?\d/.test(txt0))return;
  var c=r.getElementsByTagName('linearByCoordinates')[0],x=[],y=[];if(c)[].forEach.call(c.getElementsByTagName('latitude'),function(e){var o=e.parentNode.getElementsByTagName('longitude')[0];if(o){x.push(lx(+o.textContent));y.push(ly(+e.textContent));}});
  if(!x.length){var p=r.getElementsByTagName('locationForDisplay')[0];if(!p)return;x=[lx(+tag1(p,'longitude'))];y=[ly(+tag1(p,'latitude'))];}if(isNaN(x[0])||isNaN(y[0]))return;
  var jam=/\bstau\b|staus\b|stockend|z\u00e4hfl/i.test(txt0),lane=/Fahrstreifen|Standstreifen|Spur/i.test(txt0),shut=/Vollsperrung|voll gesperrt|(Stra\u00dfe|Fahrbahn|Richtungen|Strecke|Tunnel|Br\u00fccke)\s+gesperrt/i.test(txt0)&&!lane,m=txt0.match(/^\s*([BLK])\s?(\d{1,4})\b/);
  out.push({id:'lms'+hash(s.getAttribute('id')||txt0),kind:jam?'jam':shut?'shut':/Baustelle|Bauarbeiten/i.test(txt0)?'work':'warn',road:m?m[1]+' '+m[2]:'',title:txt0,dir:'',delay:0,speed:0,type:/stockend|z\u00e4hfl/i.test(txt0)?'SLOW_TRAFFIC':jam?'STATIONARY_TRAFFIC':'',exit:false,both:tag1(r,'bothDirections')==='true',x:x,y:y,desc:[],open:true});});return out;}
function bemas(j){return(j.features||[]).map(function(f){var p=f.properties||{},g=f.geometry||{},c=g.type==='LineString'?g.coordinates:g.type==='Point'?[g.coordinates]:null;if(!c||!c.length)return null;var s=String(p.street||''),m=s.match(/^([BLK])\s?(\d{1,4}[a-z]?)\b/);if(/^A\s?\d/.test(s))return null;
  return{id:'bw'+p.id,t0:Date.parse(p.starttime),t1:Date.parse(p.endtime),kind:p.type==='ROAD_CLOSED'?'shut':'work',road:m?m[1]+' '+m[2]:'',title:[s.replace(/^[BLK]\s?\d{1,4}[a-z]?\s*/,''),p.description].filter(Boolean).join(': '),dir:'',delay:0,speed:0,type:'',exit:false,both:p.direction==='BOTH_DIRECTIONS',x:c.map(function(q){return lx(q[0]);}),y:c.map(function(q){return ly(q[1]);}),desc:[],open:true};}).filter(Boolean);}
function nearPts(){var l=car?[[car.x,car.y]]:[],r=plan&&plan.routes?plan.routes[0]:route;if(r)for(var i=0;i<=6;i++){var k=Math.round(i/6*(r.x.length-1));l.push([r.x[k],r.y[k]]);}return l;}
function openTraffic(force){var P=nearPts();if(!P.some(function(p){return inBW(p[0],p[1]);})){if(openInc.bw&&openInc.bw.length){openInc.bw=[];drawInc();}return Promise.resolve(false);}var now=Date.now();if(bwBusy||!force&&now-bwAt<8*6e4){if(openTraffic.l||bwWork)bwFilter();return Promise.resolve(true);}bwBusy=true;bwAt=now;
 var w=bwWork&&now-bwWorkAt<6*36e5?Promise.resolve():timeout(fetch(BW+'roadworks/roadworks_geojson.json'),30000).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){bwWork=bemas(j);bwWorkAt=now;}).catch(function(){});
 var i=timeout(fetch(BW+'incidents/incidents_lmsbw.datex2.xml'),30000).then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(t){openTraffic.l=lms(t);openTraffic.ok=true;}).catch(function(){openTraffic.ok=false;});
 return Promise.all([w,i]).then(function(){bwBusy=false;bwFilter();if(route){matchTraffic(route);drawRoute(true);}if(openW==='traffic')trafficView();return true;});}
function bwFilter(){var P=nearPts(),now=Date.now();openInc.bw=(openTraffic.l||[]).concat((bwWork||[]).filter(function(q){return!(q.t0>now)&&!(q.t1<now);})).filter(function(q){var n=q.x.length-1;return P.some(function(p){return dist(q.x[0],q.y[0],p[0],p[1])<6e4||dist(q.x[n],q.y[n],p[0],p[1])<6e4;});}).slice(0,600);drawInc();}

// ---------- Feste Blitzer vor der Fahrt: nur Deutschland, nichts wird gespeichert ----------
var cams=null,camMsg='',camBusy=false,moved=Date.now()-6e4;
function camClear(){if(!cams&&!camMsg)return;cams=null;camMsg='';camDraw();}
function camPts(){var o={},l=[];(cams||[]).concat(S.camd?liveCams():[]).forEach(function(c){var k=c.lon.toFixed(5)+'/'+c.lat.toFixed(5);if(!o[k]){o[k]=1;l.push(point([c.lon,c.lat],{t:c.v&&c.v<900?String(c.v):''}));}});return l;}
function camDraw(){put('cam',camPts());}
function camOk(){return!!plan&&!!plan.routes&&!demo&&!pip&&inDE()&&showSpd<1&&Date.now()-moved>20000;}
function camTick(){if(spd>1.2)moved=Date.now();if((cams||camMsg)&&!camOk())camClear();var b=$('p_cam'),ok=camOk();vis('p_cam',ok&&!cams);b.disabled=camBusy;txt('p_cam',camBusy?_t('Wird geladen \u2026'):_t('Feste Blitzer auf der Strecke ansehen'));vis('p_camt',ok&&!!camMsg);txt('p_camt',camMsg);}
function camLoad(){if(!camOk()||camBusy)return;var p=plan,r=p.routes[p.sel],a=[1e9,1e9,-1e9,-1e9];for(var i=0;i<r.x.length;i++){a[0]=Math.min(a[0],r.x[i]);a[1]=Math.min(a[1],r.y[i]);a[2]=Math.max(a[2],r.x[i]);a[3]=Math.max(a[3],r.y[i]);}
 if(dist(a[0],a[1],a[2],a[3])>45e4){camMsg=_t('Die Strecke ist daf\u00fcr zu lang. Bitte in Etappen planen.');camTick();return;}var bb=[latOf(a[3])-.002,lonOf(a[0])-.002,latOf(a[1])+.002,lonOf(a[2])+.002].map(function(v){return v.toFixed(4);}).join(',');camBusy=true;camTick();
 timeout(fetch('https://overpass-api.de/api/interpreter',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent('[out:json][timeout:20];area["ISO3166-1"="DE"][admin_level=2]->.d;node["highway"="speed_camera"](area.d)('+bb+');out;')}),28000).then(function(q){if(!q.ok)throw 0;return q.json();}).then(function(j){camBusy=false;if(plan!==p||!camOk()){camTick();return;}
   var l=[];(j.elements||[]).forEach(function(n){var X=lx(n.lon),Y=ly(n.lat),m=mpt(Y),b=1e9,at0=0;for(var i=0;i+1<r.x.length;i++){if(Math.abs(r.x[i]-X)*m>3000&&Math.abs(r.x[i+1]-X)*m>3000)continue;var dx=r.x[i+1]-r.x[i],dy=r.y[i+1]-r.y[i],z=dx*dx+dy*dy,u=z?Math.max(0,Math.min(1,((X-r.x[i])*dx+(Y-r.y[i])*dy)/z)):0,d=Math.hypot(r.x[i]+u*dx-X,r.y[i]+u*dy-Y)*m;if(d<b){b=d;at0=r.cum[i];}}if(b<28)l.push({lon:n.lon,lat:n.lat,at:at0,v:parseLim(n.tags&&n.tags.maxspeed)});});
   l.sort(function(a,b){return a.at-b.at;});cams=l;camDraw();camMsg=l.length?_t('Feste Blitzer:')+' '+l.length+'  ('+l.slice(0,6).map(function(c){return _t('nach')+' '+km(c.at)+(c.v&&c.v<900?', '+c.v+_t(' km/h'):'');}).join(' \u00b7 ')+(l.length>6?' \u2026':'')+'). '+_t('Beim Losfahren verschwindet das. Mobile Blitzer fehlen.'):_t('Auf dieser Strecke ist kein fester Blitzer eingetragen. Mobile Blitzer fehlen.');camTick();layout();},function(){camBusy=false;camMsg=_t('Klappt gerade nicht. Bitte Internet pr\u00fcfen.');camTick();});}
$('p_cam').onclick=camLoad;

// ---------- Feste Blitzer waehrend der Fahrt: ab Werk aus, in Deutschland am Steuer verboten ----------
var cc={},ccBusy=false,ccWait=0,ccN='',camAhead=null,camAt=0;
function camCell(x,y){return Math.floor(x/16)+'/'+Math.floor(y/16);}
function liveCams(){if(!car)return[];var l=[],X=Math.floor(car.x/16),Y=Math.floor(car.y/16);for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++)l=l.concat(cc[(X+a)+'/'+(Y+b)]||[]);return l;}
function camFetch(k){if(cc[k]||ccBusy||Date.now()<ccWait)return;ccBusy=true;dbGet('cam/'+k,function(c){if(c&&Date.now()-c.t<14*864e5){try{cc[k]=JSON.parse(c.b);}catch(e){}if(cc[k]){ccBusy=false;camDraw();return;}}
 var p=k.split('/').map(Number),bb=[latOf((p[1]+1)*16),lonOf(p[0]*16),latOf(p[1]*16),lonOf((p[0]+1)*16)].map(function(v){return v.toFixed(5);}).join(',');
 timeout(fetch('https://overpass-api.de/api/interpreter',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent('[out:json][timeout:20];node["highway"="speed_camera"]('+bb+');out;')}),28000).then(function(q){if(!q.ok)throw 0;return q.json();}).then(function(j){cc[k]=(j.elements||[]).map(function(n){return{lon:n.lon,lat:n.lat,v:parseLim(n.tags&&n.tags.maxspeed)};});dbPut('cam/'+k,JSON.stringify(cc[k]));ccBusy=false;camDraw();},function(){ccBusy=false;ccWait=Date.now()+9e4;});});}
function camNext(){var b=null,m=mpt(car.y);liveCams().forEach(function(c){var x=lx(c.lon),y=ly(c.lat),dx=(x-car.x)*m,dy=(y-car.y)*m,d=Math.hypot(dx,dy),f=-1;if(d>1500)return;
  if(route&&route.off<35){for(var i=route.i;i<route.cum.length-1&&route.cum[i]<route.pos+1200;i++){var ax=route.x[i+1]-route.x[i],ay=route.y[i+1]-route.y[i],z=ax*ax+ay*ay;if(!z)continue;var u=Math.max(0,Math.min(1,((x-route.x[i])*ax+(y-route.y[i])*ay)/z));if(Math.hypot(route.x[i]+u*ax-x,route.y[i]+u*ay-y)*m<26){var w=route.cum[i]+u*(route.cum[i+1]-route.cum[i])-route.pos;if(w>-8){f=Math.max(0,w);break;}}}}
  else{var v=dx*Math.sin(hdT)-dy*Math.cos(hdT),h=Math.abs(dx*Math.cos(hdT)+dy*Math.sin(hdT));if(v>-8&&v<900&&h<20+v*.13)f=Math.max(0,v);}
  if(f>=0&&(!b||f<b.d))b={d:f,v:c.v};});return b;}
function camLive(){var on2=S.camd&&car&&!demo;if(!on2){vis('camw',false);return;}var now=Date.now();if(now-camAt>450){camAt=now;var k=camCell(car.x,car.y),m=9000/mpt(car.y);if(!cc[k])camFetch(k);else camFetch(camCell(car.x+Math.sin(hdT)*m,car.y-Math.cos(hdT)*m));if(k!==ccN){ccN=k;camDraw();}camAhead=camNext();}
 vis('camw',!!camAhead&&!plan,'flex');if(camAhead){var e=$('camw'),v=camAhead.v&&camAhead.v<900?camAhead.v:0;txt('camw_d',camAhead.d<20?_t('hier'):km(camAhead.d));txt('camw_v',v?String(v):'');vis('camw_v',!!v,'flex');e.className=v&&showSpd*3.6>v+3?'fast':'';}}
function camSwitch(){var w=$('s_cam');w.textContent='';var b=el('button','sw'+(S.camd?' on':''));b.id='sw_camd';b.appendChild(el('span','',_t('Feste Blitzer beim Fahren')));b.appendChild(el('i'));b.setAttribute('role','switch');b.setAttribute('aria-checked',String(!!S.camd));w.appendChild(b);var box2=el('div','warnbox');box2.style.display='none';w.appendChild(box2);
 b.onclick=function(){if(S.camd){set('camd',false);camAhead=null;camDraw();camSwitch();return;}box2.style.display='block';box2.textContent='';box2.appendChild(el('b','',_t('In Deutschland ist das am Steuer verboten')));box2.appendChild(el('p','',_t('Zeigt ein Ger\u00e4t beim Fahren Blitzer an, kostet das den Fahrer 75 Euro und einen Punkt, auch wenn ein Beifahrer es bedient. Im Ausland gelten eigene Regeln. In der Schweiz und in Frankreich drohen hohe Strafen, dort muss der Schalter aus bleiben.')));box2.appendChild(el('p','',_t('Gezeigt werden nur feste Blitzer aus OpenStreetMap. Einige fehlen, mobile immer.')));var t=el('div','two'),y=el('button','',_t('Trotzdem einschalten')),n=el('button','prim',_t('Aus lassen'));y.id='cam_yes';y.onclick=function(){set('camd',true);camDraw();camSwitch();};n.onclick=function(){box2.style.display='none';};t.appendChild(y);t.appendChild(n);box2.appendChild(t);};}
// ---------- Zielsuche: Vorschlaege beim Tippen (Strassen aus der Karte sofort, dann Photon) ----------
var CATS=[[_t('Laden'),/^charging_station$/],[_t('Parken'),/^parking$/],[_t('Essen'),/^(fast_food|restaurant|food_court)$/],[_t('Supermarkt'),/^supermarket$/],[_t('Werkstatt'),/^(car_repair|tyres|car_parts)$/],[_t('Toilette'),/^toilets$/],[_t('Klinik'),/^hospital$/]];
var IC={road:'<path d="M8 3 4 21M16 3l4 18M12 4v3M12 10.500v3M12 17v3"/>',house:'<path d="M4 11 12 4l8 7M6 9.500V20h12V9.500"/>',city:'<path d="M4 20V9l5-3v14M9 20V4h6v16M15 20v-9h5v9M3 20h18"/>',poi:'<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',time:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',star:'<path d="m12 4 2.500 5.200 5.700.8-4.100 4 1 5.700L12 17l-5.100 2.700 1-5.700-4.100-4 5.700-.8Z"/>',work:'<rect x="3.500" y="8" width="17" height="11" rx="2"/><path d="M9 8V5h6v3M3.500 13h17"/>',fuel:'<path d="M5 20V5a1.500 1.500 0 0 1 1.500-1.500h6A1.500 1.500 0 0 1 14 5v15M3.500 20h12M7.500 7h4v3.500h-4ZM14 12h2a1.500 1.500 0 0 1 1.500 1.500V16a1.300 1.300 0 0 0 2.600 0V9l-2.600-2.500"/>',laden:'<path d="M13 3 6 13.500h5L10 21l8-11h-5.500Z"/>',parken:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M10 17V8h3a2.700 2.700 0 0 1 0 5.400h-3"/>',essen:'<path d="M7 3v8M4.500 3v5a2.500 2.500 0 0 0 5 0V3M7 11v10M17 21v-7h-2.500V7c0-2.500 1-4 2.500-4Z"/>',supermarkt:'<path d="M3 4h2.500L8 15h9.500L20 7.500H6.500"/><circle cx="9.500" cy="19" r="1.500"/><circle cx="16" cy="19" r="1.500"/>',werkstatt:'<path d="M14.500 6.500a4 4 0 0 1 5-1L17 8l1 1.500 1.800.3 1.700-1.800a4 4 0 0 1-5.500 4.500L8.500 20A2 2 0 0 1 5 17l7.500-7a4 4 0 0 1 2-3.500Z"/>',toilette:'<circle cx="8" cy="5" r="1.800"/><circle cx="16" cy="5" r="1.800"/><path d="M6 21v-6H5V9h6v6h-1v6M14 21v-5h-1.500L14.500 9h3l2 7H18v5"/>',klinik:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/>',fill:'<path d="M17 17 7 7M7 14V7h7"/>'};
Object.keys(IC).forEach(function(k){IC[k]=IC[k].replace(/(\.\d)00/g,'$1');});
function ico(k,c){var s=el('i',c||'gi');s.innerHTML='<svg class="ic" viewBox="0 0 24 24">'+(IC[k]||IC.poi)+'</svg>';return s;}
var goalMode='home',setFor=null,sugT=0,sugRun=0,sugCache={},sugAt=0;
function norm(s){return latin(String(s||'')).toLowerCase().replace(/\u0111/g,'dj').replace(/\u00df/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/strasse/g,'str').replace(/str\./g,'str').replace(/[^a-z0-9]+/g,' ').trim();}
// Jedes Wort der Eingabe muss passen, am Wortanfang oder (ab 4 Zeichen) mitten im Wort
function fits(name,q){var n=norm(name),w=n.split(' '),sc=0;for(var i=0;i<q.length;i++){var t=q[i],a=w.some(function(x){return x.indexOf(t)===0;});if(a)sc+=2;else if(t.length>3&&n.indexOf(t)>=0)sc+=1;else return 0;}return sc+(n.indexOf(q.join(' '))===0?3:0);}
function townAt(x,y){var b='',bd=1e9;around(function(t){t.d.place.forEach(function(p){if(!/city|town|village/.test(p.c))return;var d=dist(p.x+t.x,p.y+t.y,x,y)/({city:4,town:2}[p.c]||1);if(d<bd){bd=d;b=p.n;}});});return b;}
function localStreets(q){var by={};if(!car)return[];around(function(t){t.d.names.forEach(function(s){if(/^(rail|ferry|path|track)$/.test(s.cl))return;var n=s.n.split('  ').pop(),k=norm(n),sc=by[k]===0?0:fits(n,q);if(!sc){by[k]=by[k]||0;return;}var m=Math.floor(s.l.length/4)*2,x=s.l[m]+t.x,y=s.l[m+1]+t.y,d=dist(x,y,car.x,car.y);if(!by[k]||d<by[k].d)by[k]={n:n,a:'',lat:latOf(y),lon:lonOf(x),d:d,sc:sc,k:'road',x:x,y:y};});});
 return Object.keys(by).map(function(k){return by[k];}).filter(Boolean).sort(function(a,b){return b.sc-a.sc||a.d-b.d;}).slice(0,5).map(function(o){o.a=townAt(o.x,o.y);return o;});}
function toCyr(s){var D={dj:'\u0452',lj:'\u0459',nj:'\u045a','d\u017e':'\u045f'},R={};Object.keys(CYR).forEach(function(c){if(CYR[c].length===1&&!R[CYR[c]])R[CYR[c]]=c;});return s.replace(/d\u017e|dj|lj|nj|[a-z\u0111\u017e\u0107\u010d\u0161]/gi,function(m){var l=m.toLowerCase(),r=D[l]||R[l]||l;return m[0]===l[0]?r:r.toUpperCase();});}
function inRS(){if(!car)return LANG==='sr';var a=latOf(car.y),o=lonOf(car.x);return a>41.8&&a<46.25&&o>18.8&&o<23.1;}
function photon(q){var k=q.toLowerCase()+(car?'@'+latOf(car.y).toFixed(1)+','+lonOf(car.x).toFixed(1):'');if(sugCache[k])return Promise.resolve(sugCache[k]);
 var u='https://photon.komoot.io/api/?limit=8'+(LANG==='sr'?'':'&lang='+LANG)+(car?'&lat='+latOf(car.y).toFixed(2)+'&lon='+lonOf(car.x).toFixed(2)+'&zoom=11&location_bias_scale=0.3':'')+'&q='+encodeURIComponent(q);
 return timeout(fetch(u),9000).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){var l=(j.features||[]).map(function(f){var p=f.properties||{},c=f.geometry&&f.geometry.coordinates;if(!c)return null;var st=p.street&&p.housenumber?p.street+' '+p.housenumber:p.street||'',n=p.name||st;if(!n)return null;
   var kind=p.osm_key==='highway'?'road':p.osm_key==='place'&&/^(city|town|village|hamlet|suburb|quarter|neighbourhood|borough|municipality)$/.test(p.osm_value)||p.osm_key==='boundary'?'city':!p.name?'house':p.osm_value==='fuel'?'fuel':'poi',town=p.city||p.town||p.village||p.district||p.county||'';
   var a=kind==='city'?[p.county&&p.county!==n?p.county:'',p.state,p.countrycode==='DE'&&inDE()?'':p.country]:[p.name&&kind!=='road'?st:'',[p.postcode,town].filter(Boolean).join(' '),p.countrycode==='DE'&&inDE()?'':p.country];
   return{n:latin(n),a:latin(a.filter(Boolean).join(', ')),t:latin(town),lat:c[1],lon:c[0],k:kind};}).filter(Boolean);var ks=Object.keys(sugCache);if(ks.length>80)delete sugCache[ks[0]];sugCache[k]=l;return l;});}
function online(q){var cyr=inRS()&&!/[\u0400-\u04ff]/.test(q)?toCyr(q):'';if(!cyr)return photon(q);return photon(cyr).catch(function(){return[];}).then(function(a){return a.length>2?a:photon(q).then(function(b){return a.concat(b);},function(e){if(a.length)return a;throw e;});});}
function same(a,b){return norm(a.n)===norm(b.n)&&dist(lx(a.lon),ly(a.lat),lx(b.lon),ly(b.lat))<(a.k==='road'||b.k==='road'?2500:60);}
function mergeSug(parts){var out=[];parts.forEach(function(l){l.forEach(function(o){if(!out.some(function(p){return same(p,o);}))out.push(o);});});return out.slice(0,10);}
function marked(n,q){var s=el('b'),ws=q.trim().split(/\s+/).filter(Boolean).map(function(w){return w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');});var re=ws.length?new RegExp('(^|[\\s\\-/.])('+ws.join('|')+')','gi'):null,i=0,m;if(re)while((m=re.exec(n))){var a=m.index+m[1].length;s.appendChild(document.createTextNode(n.slice(i,a)));s.appendChild(el('mark','',m[2]));i=a+m[2].length;if(re.lastIndex===m.index)re.lastIndex++;}s.appendChild(document.createTextNode(n.slice(i)));return s;}
function goRow(o,q){var w=el('div','row'),b=el('button','main'),t=el('span','tx');b.appendChild(ico(o.k));t.appendChild(marked(o.n,q||''));var d=car?km(dist(lx(o.lon),ly(o.lat),car.x,car.y)):'';t.appendChild(el('small','',[o.a,d].filter(Boolean).join('  \u00b7  ')));b.appendChild(t);b.onclick=function(){choose(o);};w.appendChild(b);
 if(q!==undefined&&(o.k==='road'||o.k==='city')&&!setFor){var f=el('button','star');f.appendChild(ico('fill','fi'));f.setAttribute('aria-label',_t('In die Suche \u00fcbernehmen'));f.onclick=function(){var i=$('g_in');i.value=o.n+' ';i.focus();typed();};w.appendChild(f);}
 else{var s=el('button','star'+(isFav(o)?' on':''),'\u2605');s.setAttribute('aria-label',_t('Merken'));s.onclick=function(){toggleFav(o);s.className='star'+(isFav(o)?' on':'');};w.appendChild(s);}return w;}
function choose(o){if(setFor){store(setFor,{n:o.n,a:o.a||'',lat:o.lat,lon:o.lon});setFor=null;$('g_in').value='';$('g_in').blur();goalHome();return;}hide();pick(o);}
function hist(){var l=favs().map(function(o){return Object.assign({k:'star'},o);}).concat(load('recent',[]).map(function(o){return Object.assign({k:'time'},o);}));return mergeSug([l]);}
function typed(now){var raw=$('g_in').value,q=raw.trim(),run=++sugRun;clearTimeout(sugT);vis('g_x',!!raw,'flex');if(q.length<2){if(goalMode!=='home'||setFor)goalHome();return;}goalMode='type';vis('g_src',true);var nq=norm(q).split(' ').filter(Boolean),h=hist().filter(function(o){return fits(o.n+' '+(o.a||''),nq);}).slice(0,3),loc=nq.length?localStreets(nq):[];
 show1(mergeSug([h,loc]),q,q.length>2?'load':'');if(q.length<3&&!now)return;
 // hoechstens eine Anfrage je Tipp-Pause
 sugT=setTimeout(function(){sugAt=Date.now();online(q).then(function(l){if(run!==sugRun||goalMode!=='type')return;var L=loc.map(function(o){var m=l.filter(function(p){return same(o,p);})[0];return m||o;});show1(mergeSug(/\d/.test(q)?[h,l,L]:[h,L.slice(0,3),l,L]),q,'');},function(){if(run===sugRun&&goalMode==='type')show1(mergeSug([h,loc]),q,'off');});},now?0:Math.max(320,900-(Date.now()-sugAt)));}
function show1(l,q,st){var w=$('g_list');w.textContent='';if(setFor)w.appendChild(el('p','lead',setFor==='home'?_t('Wo ist dein Zuhause?'):_t('Wo arbeitest du?')));l.forEach(function(o){w.appendChild(goRow(o,q));});
 if(st==='load')w.appendChild(el('p','src wait',l.length?_t('Suche weiter \u2026'):_t('Suche \u2026')));else if(st==='off')w.appendChild(el('p','src',_t('Die Online-Suche klappt gerade nicht. Du siehst nur Treffer aus der N\u00e4he.')));else if(!l.length&&q.length>2)w.appendChild(el('p','lead',_t('Nichts gefunden. Versuch es mit Stra\u00dfe, Hausnummer und Ort.')));}
function place2(k,t,ic){var o=load(k,null),b=el('button','hw');b.appendChild(ico(ic));var s=el('span','tx');s.appendChild(el('b','',t));s.appendChild(el('small','',o?(car?km(dist(lx(o.lon),ly(o.lat),car.x,car.y)):o.n):_t('Festlegen')));b.appendChild(s);b.onclick=function(){if(o){hide();pick({n:t,a:o.n,lat:o.lat,lon:o.lon});}else ask(k);};var hold=null;b.onpointerdown=function(){hold=setTimeout(function(){if(o){ask(k);hold=null;}},650);};b.onpointerup=b.onpointercancel=b.onpointerleave=function(){clearTimeout(hold);};b.oncontextmenu=function(e){e.preventDefault();};return b;}
function ask(k){setFor=k;goalMode='type';$('g_in').value='';show1([],'','');$('g_in').focus();}
function goalHome(){goalMode='home';vis('g_src',true);if(setFor&&!$('g_in').value)setFor=null;var w=$('g_list');w.textContent='';
 var hw=el('div','two hws');hw.appendChild(place2('home',_t('Zuhause'),'house'));hw.appendChild(place2('work',_t('Arbeit'),'work'));w.appendChild(hw);Extra.parkRow(w);var gs=Ride.guess();if(gs.length){w.appendChild(el('h2','',_t('Meistens um diese Zeit')));gs.forEach(function(o){var q=goRow(o);q.classList.add('gs');w.appendChild(q);});}
 var g=el('div','gcat');function c(t,i,f){var b=el('button','');b.appendChild(ico(i));b.appendChild(el('span','',t));b.onclick=f;g.appendChild(b);}c(_t('Tanken'),'fuel',function(){Fuel.view();});CATS.forEach(function(k){c(k[0],k[0].toLowerCase(),function(){nearby(k);});});w.appendChild(g);
 var f=favs(),r=load('recent',[]).filter(function(o){return!isFav(o);});if(f.length){w.appendChild(el('h2','',_t('Gemerkt')));f.slice(0,8).forEach(function(o){w.appendChild(goRow(Object.assign({},o,{k:'star'})));});}
 if(r.length){w.appendChild(el('h2','',_t('Letzte Ziele')));r.slice(0,5).forEach(function(o){w.appendChild(goRow(Object.assign({},o,{k:'time'})));});}
 if(load('home',null)||load('work',null))w.appendChild(el('p','src',_t('Zum \u00c4ndern lange auf Zuhause oder Arbeit dr\u00fccken.')));}
function goalWin(){setFor=null;$('g_in').value='';vis('g_x',false);vis('g_end',!!S.goal);goalHome();show('goal');}
function catHead(t){goalMode='cat';sugRun++;clearTimeout(sugT);$('g_in').value='';vis('g_x',false);vis('g_src',false);var w=$('g_list');w.textContent='';var h=el('div','chead');h.appendChild(el('h2','',t));var b=el('button','',_t('Schlie\u00dfen'));b.onclick=goalHome;h.appendChild(b);w.appendChild(h);$('goal').scrollTop=0;return w;}
// Orte in der Naehe direkt aus den Kartendaten, von innen nach aussen
function scan(re,maxRing,enough,cb){var X=car.x,Y=car.y,x0=Math.floor(X),y0=Math.floor(Y),ring=0,out=[],bad=0,all=0;(function next(){if(ring>maxRing||ring>1&&out.length>=enough){out.sort(function(a,b){return a.d-b.d;});cb(out,bad>all/2);return;}
  var l=[];for(var x=-ring;x<=ring;x++)for(var y=-ring;y<=ring;y++)if(Math.max(Math.abs(x),Math.abs(y))===ring)l.push([x0+x,y0+y]);ring++;all+=l.length;
  Promise.all(l.map(function(q){return getTile(14,q[0],q[1],true).then(function(r){if(!r.b.byteLength)return;var p=decodeMVT(r.b,{poi:1}).poi;if(p)p.features.forEach(function(f){var g=f.g[0];if(!g||!re.test(String(f.p.subclass)))return;var fx=g[0]/p.extent,fy=g[1]/p.extent;if(fx<0||fy<0||fx>=1||fy>=1)return;var wx=q[0]+fx,wy=q[1]+fy;out.push({n:f.p.name?nameOf(f.p):'',a:'',lat:latOf(wy),lon:lonOf(wx),d:dist(wx,wy,X,Y)});});},function(){bad++;});})).then(next);})();}
function nearby(c){var w=catHead(c[0]);if(!car){w.appendChild(el('p','lead',_t('Erst GPS oder Probefahrt n\u00f6tig.')));return;}var p=el('p','src wait',_t('Suche \u2026'));w.appendChild(p);var run=sugRun;scan(c[1],7,8,function(l,bad){if(run!==sugRun||goalMode!=='cat')return;p.remove();if(!l.length)w.appendChild(el('p','lead',bad?_t('Klappt gerade nicht. Bitte Internet pr\u00fcfen.'):_t('Im Umkreis von etwa 10 km ist nichts eingetragen.')));l.slice(0,12).forEach(function(o){o.n=o.n||_t(c[0]);o.k=c[0].toLowerCase();w.appendChild(goRow(o));});});}
$('b_goal').onclick=goalWin;$('g_end').onclick=function(){endRoute();hide();};$('g_in').oninput=function(){typed();};$('g_x').onclick=function(){$('g_in').value='';typed();$('g_in').focus();};
$('g_form').onsubmit=function(e){e.preventDefault();$('g_in').blur();if($('g_in').value.trim().length>1)typed(true);};

// ---------- Benzinpreise ----------
// Deutschland: Tankerkoenig (MTS-K, eigener Schluessel). Oesterreich: E-Control. Slowenien: goriva.si. Sonst: Preise, die du oder deine Gruppe eintragt.
window.Fuel=(function(){
 var F={},st=[],at=0,pos=null,busy=false,err='',kind=load('fkind',''),sort='p',onRoute=false,rep=load('fuelrep',[]),lastDE=0,cache={},src={};
 var K={e10:_t('E10'),e5:_t('Super'),d:_t('Diesel'),g:_t('Autogas')};
 function def(){var c=Car.cfg();return c.fuel==='d'?'d':c.fuel==='g'?'g':'e10';}
 function cur(){return K[kind]?kind:def();}
 function fresh2(){rep=rep.filter(function(r){return Date.now()-r.t<14*864e5;}).slice(-40);}
 function price(v,c){v=+v;if(c==='RSD')return Math.round(v)+' RSD';var s=v.toFixed(3),k=LANG==='en'?'.':',';return s.slice(0,1)+k+s.slice(2,4)+(s[4]==='0'?'':'\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079'[+s[4]])+(c==='CHF'?' CHF':' \u20ac');}
 F.fmt=price;
 // Preis einer Station: amtlich geht vor eingetragen. E10 faellt auf Super zurueck, wo es kein E10 gibt
 function pr(s,k){if(s.p[k])return s.p[k];if(k==='e10'&&s.src!=='de'&&s.p.e5)return s.p.e5;return 0;}
 F.key=function(){return load('tkey','');};
 function box(a,o,b){return a>b[0]&&a<b[1]&&o>b[2]&&o<b[3];}
 function de(la,lo,rad){var k=F.key();if(!k)return Promise.resolve([]);var id='de'+la.toFixed(2)+lo.toFixed(2)+rad,c=cache[id];if(c&&Date.now()-c.t<5*6e4)return Promise.resolve(c.l);if(Date.now()-lastDE<61000){if(c)return Promise.resolve(c.l);var e=new Error('rate');e.rate=Math.ceil((61000-Date.now()+lastDE)/1000);return Promise.reject(e);}lastDE=Date.now();
  return timeout(fetch('https://creativecommons.tankerkoenig.de/json/list.php?lat='+la.toFixed(3)+'&lng='+lo.toFixed(3)+'&rad='+rad+'&sort=dist&type=all&apikey='+encodeURIComponent(k)),15000).then(function(r){return r.json();}).then(function(j){if(!j.ok){var e=new Error('key');e.key=/key/i.test(String(j.message));throw e;}var l=(j.stations||[]).map(function(s){return{n:String(s.brand||s.name||'').trim()||String(s.name||''),a:[[s.street,s.houseNumber].filter(function(v){return String(v||'').trim();}).join(' '),s.place].filter(Boolean).join(', '),lat:+s.lat,lon:+s.lng,open:!!s.isOpen,p:{e5:+s.e5||0,e10:+s.e10||0,d:+s.diesel||0},c:'\u20ac',src:'de'};});cache[id]={t:Date.now(),l:l};src.de=1;return l;});}
 function at1(la,lo,ft){return timeout(fetch('https://api.e-control.at/sprit/1.0/search/gas-stations/by-address?latitude='+la.toFixed(4)+'&longitude='+lo.toFixed(4)+'&fuelType='+ft+'&includeClosed=false'),15000).then(function(r){if(!r.ok)throw 0;return r.json();});}
 function oe(la,lo){if(!box(la,lo,[46.3,49.1,9.5,17.2]))return Promise.resolve([]);return at1(la,lo,cur()==='d'?'DIE':'SUP').then(function(j){src.at=1;return(j||[]).map(function(s){var q=s.location||{},v=(s.prices||[])[0],p={};p[cur()==='d'?'d':'e5']=v?+v.amount||0:0;return{n:String(s.name||''),a:[q.address,q.city].filter(Boolean).join(', '),lat:+q.latitude,lon:+q.longitude,open:s.open!==false,p:p,c:'\u20ac',src:'at'};});});}
 function si(la,lo){if(!box(la,lo,[45.4,46.9,13.3,16.65]))return Promise.resolve([]);return timeout(fetch('https://goriva.si/api/v1/search/?position='+la.toFixed(4)+','+lo.toFixed(4)+'&radius=15000&format=json'),15000).then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(j){src.si=1;return(j.results||[]).map(function(s){var p=s.prices||{};return{n:String(s.name||''),a:String(s.address||''),lat:+s.lat,lon:+s.lng,open:true,p:{e5:+p['95']||0,d:+p.dizel||0,g:+p['avtoplin-lpg']||0},c:'\u20ac',src:'si'};});});}
 function mapSt(){return new Promise(function(ok){scan(/^fuel$/,6,10,function(l){ok(l.slice(0,25).map(function(o){return{n:o.n||_t('Tankstelle'),a:'',lat:o.lat,lon:o.lon,open:null,p:{},c:inRS()?'RSD':'\u20ac',src:'map'};}));});});}
 function away(a,b){return dist(lx(a.lon),ly(a.lat),lx(b.lon),ly(b.lat));}
 function addReps(){fresh2();var all=rep.map(function(r){return Object.assign({who:''},r);}).concat(G.reports());all.sort(function(a,b){return a.t-b.t;});st.forEach(function(s){delete s.rep;});all.forEach(function(r){var s=st.filter(function(q){return away(q,r)<90;}).sort(function(a,b){return away(a,r)-away(b,r);})[0];if(!s){if(car&&dist(lx(r.lon),ly(r.lat),car.x,car.y)<25000){s={n:r.n,a:'',lat:r.lat,lon:r.lon,open:null,p:{},c:r.c,src:'map'};st.push(s);}else return;}if(s.src==='map'){s.p[r.f]=r.p;s.c=r.c;s.rep=s.rep||{};s.rep[r.f]={who:r.who,t:r.t};}});}
 function offRoute(s){var r=route;if(!r)return 1e9;var X=lx(s.lon),Y=ly(s.lat),m=mpt(Y),b=1e9;for(var i=r.i;i+1<r.x.length;i++){if(Math.abs(r.x[i]-X)*m>6000&&Math.abs(r.x[i+1]-X)*m>6000)continue;var dx=r.x[i+1]-r.x[i],dy=r.y[i+1]-r.y[i],q=dx*dx+dy*dy,u=q?Math.max(0,Math.min(1,((X-r.x[i])*dx+(Y-r.y[i])*dy)/q)):0,d=Math.hypot(r.x[i]+u*dx-X,r.y[i]+u*dy-Y)*m;if(d<b){b=d;s.along=r.cum[i]+u*(r.cum[i+1]-r.cum[i])-r.pos;}}return b;}
 F.load=function(){if(busy||!car)return;busy=true;err='';src={};var la=latOf(car.y),lo=lonOf(car.x),rad=10,ps=[[la,lo]];if(onRoute&&route){rad=25;var mid=at0(Math.min(route.len,route.pos+22000));ps=[mid];if(route.len-route.pos>5000)[8000,45000].forEach(function(d){if(route.pos+d<route.len)ps.push(at0(route.pos+d));});}
  function at0(p){var c=at_(route,p);return[c[1],c[0]];}
  var c=ps[0],jobs=[];if(box(c[0],c[1],[47.2,55.1,5.8,15.1]))jobs.push(de(c[0],c[1],rad));ps.forEach(function(q){jobs.push(oe(q[0],q[1]));jobs.push(si(q[0],q[1]));});jobs.push(mapSt());
  Promise.all(jobs.map(function(j){return j.catch(function(e){if(e&&e.rate)err=_t('Tankerk\u00f6nig erlaubt eine Abfrage pro Minute. Noch')+' '+e.rate+' s.';else if(e&&e.key)err=_t('Der Tankerk\u00f6nig-Schl\u00fcssel stimmt nicht oder ist noch nicht freigeschaltet.');else err=err||_t('Nicht alle Preise konnten geladen werden.');return[];});})).then(function(r){var out=[];r.forEach(function(l){l.forEach(function(s){if(!s.lat||!s.lon||out.some(function(o){return away(o,s)<(s.src==='map'?110:15);}))return;out.push(s);});});
   st=out.filter(function(s){return(onRoute?1:dist(lx(s.lon),ly(s.lat),car.x,car.y)<30000);});if(err===_t('Nicht alle Preise konnten geladen werden.')&&st.some(function(s){return s.src!=='map'&&pr(s,cur());}))err='';pos=[car.x,car.y];at=Date.now();busy=false;addReps();F.draw();if(openW==='goal'&&goalMode==='fuel')F.view(true);});};
 function at_(r,p){return at_.f(r,p).c;}at_.f=window.routeAt0;
 function rows(){var k=cur(),l=st.map(function(s){s.d=dist(lx(s.lon),ly(s.lat),car.x,car.y);s.v=pr(s,k);return s;}).filter(function(s){return s.open!==false;});if(onRoute&&route)l=l.filter(function(s){s.off=offRoute(s);return s.off<3000&&(s.along>5||s.off<250);});
  // Umweg einrechnen: Volltanken plus Hin- und Rueckweg
  var c=Car.cfg(),b=Car.body(),use=c.use||8,need=c.lvl!==null&&c.tank?Math.max(15,c.tank-c.lvl):40,best=null;l.forEach(function(s){if(!s.v){s.tot=1e9;return;}var way=onRoute?s.off*2.6:s.d*2.6;s.tot=(need+way/1e5*use)*s.v;if(!best||s.tot<best.tot)best=s;});l.forEach(function(s){s.best=s===best;});
  var pc=l.filter(function(s){return s.v;}).length;l.sort(function(a,b){return sort==='d'||!pc?(onRoute?a.along-b.along:a.d-b.d):(a.v?0:1)-(b.v?0:1)||a.v-b.v||a.d-b.d;});return l;}
 F.stations=function(){return st;};
 F.draw=function(){if(!st.length||Date.now()-at>45*6e4){put('fp',[]);return;}var l=rows();put('fp',l.filter(function(s){return s.v;}).map(function(s){return point([s.lon,s.lat],{t:price(s.v,s.c).replace(/ .*/,''),b:s.best?1:0,i:st.indexOf(s),o:s.best?0:s.v});}));};
 function when(t){var m=Math.round((Date.now()-t)/6e4);return m<2?_t('gerade eben'):m<90?_t('vor')+' '+m+' min':m<1440?_t('vor')+' '+Math.round(m/60)+' h':_t('vor')+' '+Math.round(m/1440)+' '+_t('Tagen');}
 function sub(s){var r=s.rep&&(s.rep[cur()]||cur()==='e10'&&s.rep.e5);return[s.a,onRoute&&s.along!==undefined?_t('nach')+' '+km(Math.max(0,s.along)):km(s.d),r?(r.who?_t('eingetragen von')+' '+r.who:_t('eingetragen'))+' '+when(r.t):''].filter(Boolean).join('  \u00b7  ');}
 F.card=function(i){var s=st[i];if(!s)return;s.d=dist(lx(s.lon),ly(s.lat),car.x,car.y);var l=['e10','e5','d','g'].filter(function(k){return s.p[k];}).map(function(k){return _t(K[k])+' '+price(s.p[k],s.c);});card({t:s.n,s:(l.length?l.join('  \u00b7  '):_t('Kein Preis bekannt'))+'\n'+sub(s),n:s.n,a:s.a,lat:s.lat,lon:s.lon});};
 F.near=function(){if(!car)return 0;var b=null;st.forEach(function(s){var d=dist(lx(s.lon),ly(s.lat),car.x,car.y);if(d<150&&pr(s,cur())&&(!b||d<b.d))b={d:d,v:pr(s,cur()),c:s.c};});return b;};
 F.view=function(keep){var w=catHead(_t('Tanken'));goalMode='fuel';if(!car){w.appendChild(el('p','lead',_t('Erst GPS oder Probefahrt n\u00f6tig.')));return;}
  if(!keep){onRoute=!!route&&!route.done;if(!busy&&(Date.now()-at>4*6e4||!pos||dist(pos[0],pos[1],car.x,car.y)>3000||onRoute))F.load();}
  var s1=el('div','seg');s1.id='f_kind';w.appendChild(s1);Object.keys(K).forEach(function(k){var b=el('button',k===cur()?'on':'',K[k]);b.onclick=function(){kind=k;store('fkind',k);if(src.at){at=0;F.load();}F.draw();F.view(true);};s1.appendChild(b);});
  var s2=el('div','chips');[['p',_t('G\u00fcnstigste zuerst')],['d',_t('N\u00e4chste zuerst')]].forEach(function(o){var b=el('button',sort===o[0]?'on':'',o[1]);b.onclick=function(){sort=o[0];F.view(true);};s2.appendChild(b);});if(route&&!route.done){var rb=el('button',onRoute?'on':'',_t('Auf der Route'));rb.onclick=function(){onRoute=!onRoute;F.load();F.view(true);};s2.appendChild(rb);}w.appendChild(s2);
  if(busy){w.appendChild(el('p','src wait',_t('Preise werden geladen \u2026')));if(!st.length)return;}if(err)w.appendChild(el('p','src bad',err));
  var l=rows().slice(0,25);if(!l.length&&!busy)w.appendChild(el('p','lead',onRoute?_t('Auf den n\u00e4chsten Kilometern der Route ist keine Tankstelle eingetragen.'):_t('Hier ist keine Tankstelle eingetragen.')));
  l.forEach(function(s){var r=el('div','row fu'+(s.best?' best':'')),b=el('button','main'),p=el('span','pr',s.v?price(s.v,s.c):'\u2013'),t=el('span','tx');b.appendChild(p);t.appendChild(el('b','',s.n));t.appendChild(el('small','',sub(s)));if(s.best&&l.length>1)t.appendChild(el('em','',_t('Lohnt sich am meisten, Umweg eingerechnet')));b.appendChild(t);b.onclick=function(){hide();pick({n:s.n,a:s.a,lat:s.lat,lon:s.lon});};r.appendChild(b);
   if(s.src==='map'){var e=el('button','star');e.appendChild(el('span','pen','\u270e'));e.setAttribute('aria-label',_t('Preis eintragen'));e.onclick=function(){enter(s);};r.appendChild(e);}w.appendChild(r);});
  if(inDE()&&!F.key())keyBox(w);
  if(inRS())w.appendChild(el('p','src',_t('In Serbien gelten Preisgrenzen, die jeden Freitag neu festgelegt werden. Offene Daten je Tankstelle gibt es nicht. Tragt Preise mit dem Stift ein, dann sieht sie die ganze Gruppe.')));
  else if(l.some(function(s){return s.src==='map';}))w.appendChild(el('p','src',_t('Tankstellen ohne amtlichen Preis kannst du mit dem Stift selbst eintragen. Deine Gruppe sieht den Preis dann auch.')));
  var q=[];if(src.de)q.push('Tankerk\u00f6nig (tankerkoenig.de, MTS-K, CC BY 4.0)');if(src.at)q.push('E-Control');if(src.si)q.push('goriva.si');if(at&&q.length)w.appendChild(el('p','src',_t('Preise von')+' '+clock((at-Date.now())/1000)+': '+q.join(', ')+'. '+_t('Es gilt der Preis an der Zapfs\u00e4ule.')));
  if(inDE()&&F.key()){var off=el('button','wide',_t('Tankerk\u00f6nig-Schl\u00fcssel entfernen'));off.onclick=function(){store('tkey','');cache={};st=[];at=0;F.load();F.view(true);};w.appendChild(off);}};
 function keyBox(w){var b=el('div','tank kb');b.appendChild(el('b','',_t('Amtliche Preise f\u00fcr Deutschland freischalten')));b.appendChild(el('p','src',_t('Die Preise aller deutschen Tankstellen kommen kostenlos von Tankerk\u00f6nig. Daf\u00fcr braucht jeder einen eigenen Schl\u00fcssel. Anmelden mit Name und E-Mail, die Freischaltung kann ein paar Tage dauern.')));var a=el('button','wide mid',_t('Schl\u00fcssel holen'));a.onclick=function(){if(APP||/Tailcrew\//.test(navigator.userAgent))location.href='https://onboarding.tankerkoenig.de/';else window.open('https://onboarding.tankerkoenig.de');};b.appendChild(a);
  var f=el('form'),i=el('input'),o=el('button','',_t('Speichern')),e=el('p','src bad');i.id='f_key';i.placeholder=_t('Schl\u00fcssel einf\u00fcgen');i.autocomplete='off';i.autocapitalize='off';i.spellcheck=false;o.type='submit';f.appendChild(i);f.appendChild(o);f.onsubmit=function(ev){ev.preventDefault();var v=i.value.trim().toLowerCase();if(!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(v)){e.textContent=_t('Das sieht nicht wie ein Schl\u00fcssel aus. Er hat 36 Zeichen mit Bindestrichen.');return;}store('tkey',v);cache={};at=0;F.load();F.view(true);};b.appendChild(f);b.appendChild(e);b.appendChild(el('p','src',_t('Der Schl\u00fcssel bleibt auf diesem Handy. Gib ihn nicht weiter.')));w.appendChild(b);}
 function enter(s){var w=catHead(_t('Preis eintragen'));goalMode='fuel';w.appendChild(el('p','lead',s.n));var s1=el('div','seg'),k=cur();w.appendChild(s1);(function dr(){s1.textContent='';Object.keys(K).forEach(function(q){var b=el('button',q===k?'on':'',K[q]);b.onclick=function(){k=q;dr();};s1.appendChild(b);});})();var c=inRS()?'RSD':s.c,l=el('label','fld');l.style.marginTop='12px';l.appendChild(el('span','',_t('Preis pro Liter')));var i=el('input');i.id='f_new';i.inputMode='decimal';i.placeholder=c==='RSD'?'187':'1,859';l.appendChild(i);l.appendChild(el('em','',c));w.appendChild(l);var e=el('p','src bad');w.appendChild(e);
  var ok=el('button','wide prim mid',_t('Speichern'));ok.id='f_ok';ok.onclick=function(){var v=parseFloat(i.value.replace(',','.'));if(!(c==='RSD'?v>40&&v<600:v>.3&&v<5)){e.textContent=_t('Bitte einen Preis pro Liter eintragen.');return;}rep.push({la:0,lat:+s.lat.toFixed(5),lon:+s.lon.toFixed(5),n:s.n.slice(0,30),f:k,p:v,c:c,t:Date.now()});fresh2();store('fuelrep',rep);addReps();F.draw();G.sync(true);F.view(true);};w.appendChild(ok);}
 // Fuer die Gruppe: hoechstens 6 selbst eingetragene Preise der letzten 7 Tage (nie Daten von Tankerkoenig)
 F.share=function(){return rep.filter(function(r){return Date.now()-r.t<7*864e5;}).slice(-6).map(function(r){return[r.lat,r.lon,r.n,r.f,r.p,r.c,Math.round(r.t/6e4)];});};
 F.clean=function(l,who){if(!Array.isArray(l))return[];return l.slice(0,6).map(function(r){if(!Array.isArray(r))return null;var o={lat:+r[0],lon:+r[1],n:String(r[2]||'').slice(0,30),f:String(r[3]),p:+r[4],c:r[5]==='RSD'?'RSD':r[5]==='CHF'?'CHF':'\u20ac',t:+r[6]*6e4,who:who};return Math.abs(o.lat)<85&&Math.abs(o.lon)<=180&&K[o.f]&&(o.c==='RSD'?o.p>40&&o.p<600:o.p>.3&&o.p<5)&&o.t<Date.now()+6e5&&Date.now()-o.t<8*864e5?o:null;}).filter(Boolean);};
 return F;})();
// ---------- Admin: jede App befolgt die Befehle, geben kann sie nur die Admin-Version ----------
window.Adm=(function(){
 var X={},A=load('adm',null),K=window.ADMK&&Social.isAdm(window.ADMK)?window.ADMK:'',st='',sel='',what='a',log=load('admlog',[]),busy=0,CD=60;
 var DEF={v:1,mu:{},ban:[],cd:CD,quiet:0,say:null,del:[],dl:0,z:{},nk:{},end:'',me:'',ver:''};
 function grp(){return G.me().grp;}function now(){return Math.floor(Date.now()/1000);}
 function S0(){return A&&A.grp===grp()?A.s:null;}
 X.can=function(){return!!K;};X.state=S0;
 function obj(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{};}
 function clean(s){s=obj(s);var o={v:1,mu:obj(s.mu),ban:Array.isArray(s.ban)?s.ban.slice(0,100).map(String):[],cd:Math.max(15,Math.min(600,+s.cd||CD)),quiet:+s.quiet||0,say:s.say&&s.say.x?{x:String(s.say.x).slice(0,200),at:+s.say.at||0}:null,del:Array.isArray(s.del)?s.del.slice(0,60).map(String):[],dl:s.dl?1:0,z:obj(s.z),nk:obj(s.nk),end:String(s.end||''),me:String(s.me||''),ver:String(s.ver||'').slice(0,8),moved:s.moved?1:0,move:obj(s.move)};return o;}
 X.got=function(q){if(!grp()||A&&A.grp===grp()&&A.at>=q.at)return;var old=S0();A={grp:grp(),at:q.at,s:clean(q.s)};store('adm',A);apply(old);};
 function apply(old){var s=S0(),me=Room.me(),g=G.me();if(!s)return;
  if(!K||me!==s.me){if(s.ban.indexOf(me)>=0){G.kicked(_t('Der Admin hat dich aus der Gruppe entfernt'));return;}
   if(s.moved){var c=s.move[me]?Social.unbox(g.sk,s.move[me]):'';if(c&&Social.okCode(c)){G.moveTo(Social.norm(c));return;}if(!old||!old.moved)Room.bubble('Admin',_t('Die Gruppe hat einen neuen Code. Frag deinen Admin danach.'),null,15000);}}
  if(s.nk[me]&&s.nk[me]!==g.nick&&(!old||old.nk[me]!==s.nk[me]))G.setNick(String(s.nk[me]).slice(0,16));
  if(JSON.stringify(s.nk)!==JSON.stringify(old?old.nk:{}))Room.names();
  var m=s.mu[me],om=old&&old.mu[me];if(m&&X.muted(me,m[1])&&JSON.stringify(m)!==JSON.stringify(om))Room.bubble('Admin',_t('Du bist stummgeschaltet:')+' '+whatName(m[1])+', '+left(X.muted(me,m[1])),null,9000);
  if(s.say&&(!old||!old.say||old.say.at!==s.say.at)&&now()-s.say.at<86400)Room.bubble(_t('Ansage vom Admin'),s.say.x,function(){Room.open('funk');},15000);
  if(window.Duel&&(s.dl||s.end))Duel.kill(s.dl?'':s.end);Room.redraw();if(openW==='games')G.view();}
 // Restzeit in Sekunden, 0 = nicht stumm. w: r Funk, c Chat, s Spiele
 X.muted=function(id,w){var s=S0(),m=s&&s.mu[id];if(!m||id===s.me)return 0;if(m[1]!=='a'&&w!=='a'&&m[1]!==w)return 0;if(!m[0])return 1e9;return Math.max(0,m[0]-now());};
 X.drop=function(id,w,at){var s=S0();if(!s||id===s.me)return false;if(s.ban.indexOf(id)>=0)return true;var m=s.mu[id];if(m&&(m[1]==='a'||m[1]===w)&&at>=(m[2]||0)-3&&(!m[0]||at<m[0]))return true;return!!s.quiet&&w!=='s'&&at>=s.quiet-3;};
 X.banned=function(id){var s=S0();return!!s&&s.ban.indexOf(id)>=0;};
 X.gone=function(mid){var s=S0();return!!s&&s.del.indexOf(mid)>=0;};
 X.cd=function(){var s=S0();return s?s.cd:CD;};
 X.quiet=function(){var s=S0();return!!s&&!!s.quiet&&Room.me()!==s.me;};
 X.noDuel=function(){var s=S0();return!!s&&!!s.dl;};
 X.zero=function(id,wk){var s=S0();return!!s&&s.z[id]===wk;};
 X.isAdmin=function(id){var s=S0();return!!s&&s.me===id;};
 X.nick=function(id,n){var s=S0();return s&&s.nk[id]?String(s.nk[id]).slice(0,16):n;};
 function left(sec){return sec>1e8?_t('dauerhaft'):sec>5400?Math.ceil(sec/3600)+' h':sec>90?Math.ceil(sec/60)+' min':Math.ceil(sec)+' s';}
 X.why=function(w){var m=X.muted(Room.me(),w);if(m)return _t('Stumm')+', '+left(m);if(w!=='s'&&X.quiet())return _t('Ruhe: nur der Admin spricht');return'';};
 function whatName(w){return _t({a:_t('alles'),r:_t('Funk'),c:_t('Chat'),s:_t('Spiele')}[w]||_t('alles'));}
 function num(v){return String(v).split('.').map(Number).reduce(function(a,b){return a*1000+(b||0);},0);}
 X.newer=function(){var s=S0();return s&&s.ver&&num(s.ver)>num(VERSION)?s.ver:'';};

 // ----- Senden (nur Admin-Version) -----
 function copyS(){var s=clean(JSON.parse(JSON.stringify(S0()||DEF)));s.me=Room.me();s.ver=VERSION;Object.keys(s.mu).forEach(function(k){if(s.mu[k][0]&&s.mu[k][0]<now())delete s.mu[k];});return s;}
 function put2(s,txt0,code){if(!K)return Promise.resolve(0);var c=code||grp(),at=Math.max(now(),A&&A.grp===c?A.at+1:0),old=S0();if(!code){A={grp:c,at:at,s:s};store('adm',A);apply(old);}busy++;st=_t('Wird gesendet \u2026');Room.redraw();if(txt0){log.unshift({t:Date.now(),x:txt0});log=log.slice(0,30);store('admlog',log);}
  return Social.admPub(K,c,s,at).then(function(n){busy--;st=n?_t('Gilt f\u00fcr alle, best\u00e4tigt von')+' '+n+' '+_t('Servern'):_t('Nicht gesendet. Bitte Internet pr\u00fcfen und wiederholen.');Room.redraw();return n;});}
 function name(id){return X.nick(id,Room.name(id)||(people().filter(function(q){return q.id===id;})[0]||{}).n||'?');}
 X.act=function(f,t){var s=copyS();f(s);return put2(s,t);};
 X.remove=function(mid){X.act(function(s){s.del.unshift(mid);s.del=s.del.slice(0,60);},_t('Nachricht gel\u00f6scht'));};
 function people(){var o={},P=Room.peers(),me=Room.me();G.state().board.forEach(function(b){o[b.id]={id:b.id,n:b.n,on:false};});Object.keys(P).forEach(function(k){o[k]={id:k,n:P[k].n,on:true,r:P[k].r};});delete o[me];return Object.keys(o).map(function(k){return o[k];}).filter(function(p){return!X.banned(p.id);}).sort(function(a,b){return(b.on?1:0)-(a.on?1:0)||(a.n<b.n?-1:1);});}
 X.people=people;
 // Neuer Code: jedes verbliebene Mitglied bekommt ihn einzeln verschluesselt
 X.renew=function(out){var s=copyS(),c=Social.newCode(),L=people().filter(function(p){return p.id!==out;}),t=out?_t('Entfernt:')+' '+name(out):_t('Neuer Gruppencode');if(out&&s.ban.indexOf(out)<0)s.ban.unshift(out);var n=JSON.parse(JSON.stringify(s));s.moved=1;s.move={};L.slice(0,60).forEach(function(p){try{s.move[p.id]=Social.box(K,p.id,c);}catch(e){}});delete n.moved;delete n.move;
  return put2(n,'',c).then(function(k){if(!k)return 0;return put2(s,t).then(function(k2){if(!k2)return 0;setTimeout(function(){A={grp:c,at:now(),s:clean(n)};store('adm',A);G.moveTo(c);},700);return k2;});});};

 // ----- Ansicht -----
 X.banner=function(w){var s=S0(),v=X.newer();if(v)w.appendChild(el('p','src bad',_t('Es gibt eine neuere Version:')+' '+v+'. '+_t('Frag deinen Admin danach.')));if(!s)return;if(s.say&&now()-s.say.at<86400){var b=el('div','quote ann');b.appendChild(el('small','',_t('Ansage vom Admin')));b.appendChild(el('p','',s.say.x));w.appendChild(b);}
  var y=X.why('a')||X.why('r')||X.why('c')||X.why('s');if(y)w.appendChild(el('p','src bad',y));};
 X.info=function(w){var s=S0();if(!s||K)return;w.appendChild(el('p','src',_t('Admin dieser Gruppe:')+' '+(name(s.me)||'?')+'. '+_t('Er kann stummschalten, Nachrichten l\u00f6schen, Spitznamen \u00e4ndern, Punkte streichen, Duelle sperren und Mitglieder entfernen. Mehr \u00fcber dich sehen kann er nicht.')));};
 function sw(w,id,t,on,f){var b=el('button','sw'+(on?' on':''));b.id=id;b.appendChild(el('span','',t));b.appendChild(el('i'));b.setAttribute('role','switch');b.setAttribute('aria-checked',String(!!on));b.onclick=f;w.appendChild(b);}
 function pickS(w,id,l,cur,cb){var s=el('div','seg');s.id=id;l.forEach(function(o){var b=el('button',o[0]===cur?'on':'',o[1]);b.onclick=function(){cb(o[0]);};s.appendChild(b);});w.appendChild(s);}
 function sure(b,t,f){b.onclick=function(){if(b.dataset.s!=='1'){b.dataset.s='1';b.textContent=_t(t);setTimeout(function(){b.dataset.s='';},5000);return;}f();};}
 X.view=function(w){
  if(!Room.free()){w.appendChild(el('p','lead',_t('Verwalten geht f\u00fcr Fahrer nur im Stand.')));return;}var s=S0();
  if(!s||!s.me){w.appendChild(el('p','lead',_t('Du hast die Admin-Version.')));var b0=el('button','wide prim mid',_t('Diese Gruppe verwalten'));b0.id='ad_on';b0.onclick=function(){X.act(function(){},_t('Verwaltung eingeschaltet'));};w.appendChild(b0);w.appendChild(el('p','src',_t('Die Mitglieder sehen dann, wer Admin ist und was er darf.')));return;}
  if(st)w.appendChild(el('p','src'+(busy?' wait':''),st));
  w.appendChild(el('h2','',_t('Mitglieder')));var L=people();if(!L.length)w.appendChild(el('p','src',_t('Noch ist niemand da. Mitglieder erscheinen, sobald sie im Funk oder in der Rangliste sind.')));
  L.forEach(function(p){var m=X.muted(p.id,'a'),on=p.id===sel,b=el('button','row0 mem'+(on?' on':'')),t=el('span','',X.nick(p.id,p.n));t.appendChild(el('small','',(p.on?_t('im Funk'):_t('nicht im Funk'))+(m?'  \u00b7  '+_t('stumm')+' ('+whatName(s.mu[p.id][1])+', '+left(m)+')':'')));b.appendChild(el('i','led'+(p.on?' on':'')));b.appendChild(t);b.onclick=function(){sel=on?'':p.id;Room.redraw(true);};w.appendChild(b);if(!on)return;
   var d=el('div','sheet');w.appendChild(d);d.appendChild(el('h2','',_t('Stummschalten')));pickS(d,'ad_what',[['a',_t('Alles')],['r',_t('Funk')],['c',_t('Chat')],['s',_t('Spiele')]],what,function(v){what=v;Room.redraw(true);});
   var g=el('div','rate du4');g.id='ad_dur';[[600,'10 min'],[3600,'1 h'],[86400,'24 h'],[0,_t('Dauerhaft')]].forEach(function(q){var c=el('button','',q[1]);c.onclick=function(){X.act(function(z){z.mu[p.id]=[q[0]?now()+q[0]:0,what,now()];},_t('Stumm:')+' '+name(p.id)+', '+whatName(what)+', '+(q[0]?left(q[0]):_t('dauerhaft')));};g.appendChild(c);});d.appendChild(g);
   if(m){var u=el('button','wide prim mid',_t('Stummschaltung aufheben'));u.id='ad_un';u.onclick=function(){X.act(function(z){delete z.mu[p.id];},_t('Wieder frei:')+' '+name(p.id));};d.appendChild(u);}
   var f=el('form'),i=el('input'),bb=el('button','',_t('\u00c4ndern'));i.id='ad_nick';i.placeholder=_t('Neuer Spitzname');i.maxLength=16;i.autocomplete='off';bb.type='submit';f.appendChild(i);f.appendChild(bb);f.onsubmit=function(e){e.preventDefault();var v=i.value.trim().slice(0,16);if(v.length<2)return;var o=name(p.id);i.blur();X.act(function(z){z.nk[p.id]=v;},o+' \u2192 '+v);};d.appendChild(f);
   var two=el('div','two'),z1=el('button','',_t('Punkte der Woche streichen')),k=el('button','foul',_t('Aus Gruppe entfernen'));z1.id='ad_zero';k.id='ad_kick';if(X.zero(p.id,G.week()))z1.textContent=_t('Punkte zur\u00fcckgeben');z1.onclick=function(){var h2=X.zero(p.id,G.week());X.act(function(z){if(h2)delete z.z[p.id];else z.z[p.id]=G.week();},(h2?_t('Punkte zur\u00fcckgegeben:'):_t('Punkte gestrichen:'))+' '+name(p.id));};sure(k,_t('Wirklich entfernen?'),function(){sel='';X.renew(p.id);});two.appendChild(z1);two.appendChild(k);d.appendChild(two);d.appendChild(el('p','src',_t('Beim Entfernen bekommt die Gruppe automatisch einen neuen Code. Mit dem alten kommt niemand mehr mit.')));});
  w.appendChild(el('h2','',_t('Pause nach jeder Durchsage')));pickS(w,'ad_cd',[[30,'30 s'],[60,'1 min'],[120,'2 min'],[300,'5 min']],s.cd,function(v){X.act(function(z){z.cd=v;},_t('Sprechpause:')+' '+v+' s');});
  w.appendChild(el('h2','',_t('Regeln')));sw(w,'ad_quiet',_t('Ruhe: nur du sprichst und schreibst'),s.quiet,function(){var on=!!s.quiet;X.act(function(z){z.quiet=on?0:now();},on?_t('Ruhe beendet'):_t('Ruhe eingeschaltet'));});sw(w,'ad_dl',_t('Duelle sperren'),s.dl,function(){var on=!!s.dl;X.act(function(z){z.dl=on?0:1;},on?_t('Duelle erlaubt'):_t('Duelle gesperrt'));});
  if(window.Duel&&Duel.seen()){var e2=el('button','wide mid',_t('Laufendes Duell beenden'));e2.id='ad_end';e2.onclick=function(){var g=Duel.seen();X.act(function(z){z.end=g;},_t('Duell beendet'));};w.appendChild(e2);}
  w.appendChild(el('h2','',_t('Ansage an alle')));var fa=el('form'),ia=el('input'),ba=el('button','',_t('Senden'));ia.id='ad_say';ia.maxLength=200;ia.autocomplete='off';ia.placeholder=_t('zum Beispiel: Treffpunkt ge\u00e4ndert');ba.type='submit';fa.appendChild(ia);fa.appendChild(ba);fa.onsubmit=function(e){e.preventDefault();var v=ia.value.trim();if(!v)return;ia.blur();X.act(function(z){z.say={x:v,at:now()};},_t('Ansage:')+' '+v);};w.appendChild(fa);if(s.say){var ds=el('button','wide mid',_t('Ansage entfernen'));ds.onclick=function(){X.act(function(z){z.say=null;},_t('Ansage entfernt'));};w.appendChild(ds);}
  w.appendChild(el('h2','',_t('Gruppencode')));var r=el('button','wide mid',_t('Neuen Code verteilen'));r.id='ad_new';sure(r,_t('Wirklich neuer Code?'),function(){X.renew('');});w.appendChild(r);w.appendChild(el('p','src',_t('Sinnvoll, wenn der Code in falsche H\u00e4nde geraten ist. Alle Mitglieder oben wechseln von selbst.')));
  if(log.length){w.appendChild(el('h2','',_t('Protokoll')));log.slice(0,10).forEach(function(l){var h=new Date(l.t),q=el('p','src lg',('0'+h.getDate()).slice(-2)+'.'+('0'+(h.getMonth()+1)).slice(-2)+'. '+('0'+h.getHours()).slice(-2)+':'+('0'+h.getMinutes()).slice(-2)+'  '+l.x);w.appendChild(q);});}
  w.appendChild(el('p','src',_t('Einzelne Nachrichten l\u00f6schst du im Tab Funk mit dem Kreuz. Gib diese Version nie weiter: Wer sie hat, ist Admin.')));};
 return X;})();

// ---------- Selbsttest ----------
window.Check=(function(){var X={},R=[],run=false,talk='';
 function row(n,ok,t){var o=R.filter(function(r){return r.n===n;})[0];if(!o){o={n:n};R.push(o);}o.ok=ok;o.t=t;draw();}
 function draw(){var w=$('chk');if(!w)return;w.textContent='';var b=el('button','wide mid',run?_t('L\u00e4uft \u2026'):R.length?_t('Selbsttest wiederholen'):_t('Selbsttest starten'));b.id='chk_go';b.disabled=run;b.onclick=X.go;w.appendChild(b);var v=el('button','wide mid',talk||_t('Mikrofon und Spracherkennung testen'));v.id='chk_mic';v.disabled=!!talk||run;v.style.marginTop='8px';v.onclick=X.mic;w.appendChild(v);R.forEach(function(r){var d=el('div','ck '+(r.ok===null?'wait':r.ok?'ok':'no'));d.appendChild(el('b','',r.n));d.appendChild(el('span','',r.s||r.t));w.appendChild(d);});
  if(R.length&&!run){var c=el('button','wide prim mid',_t('Bericht kopieren'));c.id='chk_copy';c.onclick=function(){G.copy(X.text());c.textContent=_t('Kopiert');};w.appendChild(c);w.appendChild(el('p','src',_t('Der Bericht enth\u00e4lt keinen Ort, keinen Namen und keinen Gruppencode.')));}}
 X.draw=draw;X.text=function(){return'Tailcrew '+VERSION+(Adm.can()?' Admin':'')+'\n'+navigator.userAgent.replace(/.*?\((.*?)\).*?(Chrome\/[\d.]+).*/,'$1 | $2')+'\n'+R.map(function(r){return(r.ok?'OK   ':'FEHLT ')+r.n+': '+r.t;}).join('\n')+'\nFehler: '+JSON.stringify(load('err',[]));};
 // Erst Spracherkennung (Safari will dafuer die Beruehrung), dann Mikrofonpegel, dann Vorlesen. Der gesprochene Satz steht nicht im Bericht.
 X.mic=function(){if(talk||run)return;Room.hush();talk=_t('Sag jetzt einen Satz \u2026');row(_t('Spracherkennung'),null,'\u2026');Room.ear(function(x,e){var o;row(_t('Spracherkennung'),!!x,x?_t('verstanden')+', '+x.split(/\s+/).length:_t(e||_t('fehlt')));o=R.filter(function(r){return r.n==='Spracherkennung';})[0];o.s=x?'\u201e'+x+'\u201c':/allowed/.test(e)?_t('Gesperrt. Beim iPhone: Einstellungen, Allgemein, Tastatur, Diktierfunktion einschalten. Klappt es am Home-Bildschirm nicht, die Seite in Safari \u00f6ffnen. Durchsagen gehen immer.'):e==='stumm'?_t('H\u00f6rt gerade nichts. Warte zwei Minuten oder \u00f6ffne die Seite neu. Durchsagen gehen immer.'):'';talk=_t('Sprich weiter \u2026');row(_t('Mikrofon'),null,'\u2026');
  var md=navigator.mediaDevices,A=null;function end(ok,t){talk='';row(_t('Mikrofon'),ok,t);var r=Room.canRead();row(_t('Vorlesen'),r,r?_t('l\u00e4uft'):_t('fehlt'));if(r)Room.read(x||_t('Das Vorlesen klappt'));}if(!md){end(false,_t('fehlt'));return;}md.getUserMedia({audio:true}).then(function(s){if(window.onRec)onRec(true);A=new(window.AudioContext||window.webkitAudioContext)();if(A.resume)A.resume();var n=A.createAnalyser(),b=new Uint8Array(512),mx=0,k=0;n.fftSize=512;A.createMediaStreamSource(s).connect(n);var i=setInterval(function(){n.getByteTimeDomainData(b);for(var j=0;j<512;j++)mx=Math.max(mx,Math.abs(b[j]-128)/128);if(++k>30){clearInterval(i);s.getTracks().forEach(function(t){t.stop();});A.close();if(window.onRec)onRec(false);end(mx>.01,_t('Pegel')+' '+Math.round(mx*100)+' %');}},100);},function(er){end(false,er&&er.name==='NotAllowedError'?_t('Mikrofon nicht erlaubt'):_t('fehlt'));});});};
 X.go=function(){if(run||talk)return;run=true;R=[];var gl=false;try{gl=!!document.createElement('canvas').getContext('webgl2');}catch(e){}
  var kt=0;function krow(){row(_t('Karte (WebGL 2)'),gl?mapOk?true:kt<20?null:false:false,gl?mapOk?_t('l\u00e4uft'):kt<20?'\u2026':_t('Stil l\u00e4dt nicht'):_t('fehlt'));}krow();var kw=gl&&!mapOk?new Promise(function(ok){var i=setInterval(function(){kt++;if(mapOk||kt>=20){clearInterval(i);krow();ok();}},500);}):null;row(_t('3D-Autos'),!!(window.Car3D&&Car3D.ready()),window.Car3D&&Car3D.ready()?_t('l\u00e4uft'):_t('einfache Zeichnung'));
  row('GPS',!!fix&&!demo,fix&&!demo?'\u00b1 '+Math.round(fix.acc)+' m, '+_t('vor')+' '+Math.round((performance.now()-fix.t)/1000)+' s':_t('kein Signal'));row(window.NMWEB?'System':'Android',!window.NM||window.NMWEB||NM.sdk()>=33,window.NMWEB?'Webseite'+(window.NM?'':', ohne Spracherkennung'):window.NM?'API '+NM.sdk()+(NM.sdk()<33?', '+_t('Stimme oder Text, nicht beides'):''):'Browser');row(_t('Speicher'),!!db,db?_t('l\u00e4uft'):_t('fehlt'));var er=load('err',[]);row(_t('Abst\u00fcrze'),!er.length,er.length?er.length+': '+er[0].m:_t('keine'));
  var T=[[_t('Kartendaten'),'https://tiles.openfreemap.org/planet'],[_t('Route'),'https://routing.openstreetmap.de/routed-car/route/v1/driving/9.788,48.098;9.79,48.1?overview=false'],[_t('Suche'),'https://photon.komoot.io/api/?q=Ulm&limit=1'],[_t('Tempolimits'),'https://overpass-api.de/api/interpreter?data='+encodeURIComponent('[out:json][timeout:5];node(1);out ids;')],[_t('Verkehr Autobahn'),'https://verkehr.autobahn.de/o/autobahn/'],[_t('Wetter'),'https://api.open-meteo.com/v1/forecast?latitude=48&longitude=10&current=temperature_2m']];
  var jobs=T.map(function(q){row(q[0],null,'\u2026');var t=performance.now();return timeout(fetch(q[1],{cache:'no-store'}),12000).then(function(r){row(q[0],r.ok,r.ok?Math.round(performance.now()-t)+' ms':'HTTP '+r.status);},function(){row(q[0],false,_t('keine Antwort'));});});
  if(kw)jobs.push(kw);jobs.push(Social.probe(function(r){var ok=r.live&&r.big&&r.text;row(_t('Funk ')+r.u,!!ok,ok?r.live+' ms':!r.con?r.why||_t('keine Verbindung'):[r.live?'':_t('Funk fehlt'),r.big?'':_t('Stimme fehlt'),r.text?'':_t('Chat fehlt'),r.why].filter(Boolean).join(', '));}));
  Promise.all(jobs).then(function(){run=false;draw();});draw();};
 return X;})();
// ---------- Gruppe: Fahrer oder Beifahrer, Funkgeraet, Chat ----------
window.Room=(function(){
 var R={},con=null,P={},chat=[],unread=0,role=load('role',''),ride=load('ride',''),look=load('ridelook',null),tab='funk',rec=null,cool=Math.min(load('cool',0),Date.now()+6e5),lastP=0,wantOn=load('funk',false),snd=load('snd','a'),stt=load('sttm','voice'),roleOpen=false,bub=null,talkT={},shown='';
 var upTm=0,MAXS=8,coolD=0,MIC='<svg class="ic" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7"/></svg>';
 if(!role&&(load('nick','')||load('car',{}).set)){role='f';store('role',role);}
 function str(v,n){return String(v===undefined||v===null?'':v).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g,' ').trim().slice(0,n);}
 function me(){var g=G.me();return con?con.me:g.sk?Social.me(g.sk):'';}
 R.me=me;R.role=function(){return role||'f';};R.on=function(){return!!con;};R.peers=function(){return P;};
 R.mine=function(){return R.role()==='m'?ride:me();};
 // Beifahrer sehen das Auto, in dem sie sitzen
 R.look=function(){if(R.role()!=='m'||!ride||ride===me())return null;var p=P[ride];if(p&&p.r==='f'&&p.a){var l={a:p.a,c:p.col};if(!look||look.a!==l.a||look.c!==l.c){look=l;store('ridelook',look);}}return look;};
 // Darf dieses Handy gerade spielen und tippen? Beifahrer immer, Fahrer erst nach 45 s Stand (rote Ampel zaehlt nicht)
 R.free=function(){return R.role()==='m'||!!demo||Date.now()-moved>45000&&showSpd<1;};
 // Fahrer unterwegs spielen nur per Stimme mit
 R.voice=function(){return R.role()==='f'&&!R.free()&&S.dvo&&!!con&&!Adm.why('s');};
 R.name=function(id){return id===me()?G.me().nick:P[id]?P[id].n:'';};
 R.cars=function(){var o={};function add(c,id,p){if(!c)return;if(!o[c])o[c]={id:c,m:[],a:'limo',col:'#d9dee3',pl:0,vo:0};o[c].m.push({id:id,n:p.n,r:p.r,pl:p.pl,vo:p.vo});if(p.pl)o[c].pl++;if(p.vo)o[c].vo++;if(id===c){o[c].a=p.a||'limo';o[c].col=p.col;o[c].own=p.n;}}
  add(R.mine(),me(),{n:G.me().nick,r:R.role(),pl:R.free()?1:0,vo:R.voice()?1:0,a:(R.look()||{}).a||Car.cfg().body,col:(R.look()||{}).c||Car.cfg().col});Object.keys(P).forEach(function(k){add(P[k].c,k,P[k]);});return o;};
 R.carName=function(id){var c=R.cars()[id];return id===R.mine()?_t('Euer Auto'):c&&c.own?_t('Auto von')+' '+c.own:_t('Anderes Auto');};
 function hello(q){if(!con)return;lastP=Date.now();var c=Car.cfg();con.send({t:'p',n:G.me().nick,r:R.role(),c:R.mine(),a:c.body,col:c.col,pl:R.free()?1:0,vo:R.voice()?1:0,e:Extra.eta(),q:q?1:0});}
 R.hello=hello;R.names=function(){Object.keys(P).forEach(function(k){P[k].n=Adm.nick(k,P[k].n);});hello();};
 R.post=function(o,force){var x=str(o.x,240);if(!con||!force&&Adm.why('c'))return null;o.t='m';o.x=x;o.n=G.me().nick;o.l=LANG;var id=con.send(o);if(!id)return null;var e={id:id,by:me(),n:G.me().nick,x:x,at:Date.now(),own:true};Extra.msg(e,o);add(e);return id;};
 R.send=function(o,bin){return con?con.send(o,bin):null;};
 R.start=function(){var g=G.me();if(!g.grp||!g.nick||con)return;wantOn=true;store('funk',true);con=Social.room(g.sk,g.grp,got,function(){clearTimeout(upTm);upTm=setTimeout(function(){hello(true);},400);},Adm.got,S.sv);draw();};
 R.redraw=function(force){if(openW==='live'&&(force||!admTyping()))R.view(force);};
 function admTyping(){var e=document.activeElement;return!!e&&/^ad_(say|nick)$/.test(e.id)&&!!e.value;}
 R.stop=function(keep){if(!keep){wantOn=false;store('funk',false);}if(!con)return;if(rec)rec.stop(true);con.stop({t:'x'});con=null;P={};if(window.Duel)Duel.reset();draw();};
 R.leave=function(){R.stop();chat=[];Extra.reset();unread=0;ride='';store('ride','');look=null;store('ridelook',null);};

 function got(id,v,bin,mid,at,own){var p=P[id],now=Date.now();
  if(Adm.banned(id))return;if(v.t==='m'&&v.a){noteIn(id,v,bin,mid,at,own);return;}if(v.t==='m'){var x=str(v.x,240);if(!x||!v.s&&Adm.drop(id,'c',at)||Adm.gone(mid))return;var em={id:mid,by:id,n:own?G.me().nick:Adm.nick(id,str(v.n,16)||'?'),x:x,at:at*1000,own:own};Extra.msg(em,v);add(em);if(!own)tell(em,v);return;}
  if(own)return;if(v.t==='z'){Ride.got(id,v);return;}
  if(v.t==='x'){if(p){delete P[id];draw();}return;}
  if(v.t==='p'){var isNew=!p;if(isNew&&Object.keys(P).length>=30)return;p=P[id]=p||{};p.n=Adm.nick(id,str(v.n,16)||'?');p.r=v.r==='m'?'m':'f';p.c=/^[0-9a-f]{64}$/.test(v.c)?v.c:'';p.a=Car.kindName(String(v.a))?String(v.a):'limo';p.col=/^#[0-9a-f]{6}$/i.test(v.col)?v.col:'#d9dee3';p.pl=v.pl?1:0;p.vo=v.vo?1:0;Extra.setEta(id,p.n,v.e);p.at=now;if(v.q)setTimeout(function(){hello();},150+Math.random()*900);var k=JSON.stringify([p.n,p.r,p.c,p.a,p.col,p.pl,p.vo,v.e||0]);if(k!==p.k){p.k=k;draw();}return;}
  if(!p)return;p.at=now;
  if(v.t==='v'){if(Adm.drop(id,'r',at)||!Adm.isAdmin(id)&&now-(talkT[id]||0)<(v.g?8000:Math.max(8,Adm.cd()-6)*1000))return;talkT[id]=now;var e={id:mid,by:id,n:p.n,x:str(v.x,240),v:true,s:Math.min(12,Math.max(0,+v.s||0)),bin:bin&&bin.length>200&&bin.length<45000?bin:null,at:at*1000};add(e);if(window.Duel&&v.g)Duel.voice(v,id,mid,e.x);if(e.bin&&p.c!==R.mine()||e.bin&&!p.c)play(e);else if(!e.bin&&e.x)tell(e,v);return;}
  if(v.t==='vx'){chat.forEach(function(e){if(e.id===v.i&&e.by===id&&!e.x){e.x=str(v.x,240);if(bub&&bub.id===e.id)bubble(e);}});if(window.Duel)Duel.text(id,String(v.i),str(v.x,240));list();return;}
  if(v.t==='c'||v.t==='ci'){Crew.got(id,v);return;}if((v.t==='g'||v.t==='i')&&window.Duel&&!Adm.noDuel()&&!Adm.drop(id,'s',at))Duel.got(id,v);}
 function add(e){if(chat.some(function(q){return q.id===e.id;}))return;chat.push(e);chat.sort(function(a,b){return a.at-b.at;});if(chat.length>70)chat.shift();var n=0;for(var i=chat.length-1;i>=0;i--)if(chat[i].bin&&++n>16)chat[i].bin=null;
  if(!e.own&&Date.now()-e.at<60000){if(!(openW==='live'&&tab==='funk'))unread++;bubble(e);}list();}

 // ----- Einblendung ueber der Karte -----
 function bubble(e){if(!e.f&&!e.keep&&/^i/.test(e.id)===false&&!plan&&!pip&&con){return;}bub={id:e.id,t:Date.now()+(e.keep||7000),f:e.f};var b=$('talk');b.className=e.f?'call':'';b.textContent='';b.appendChild(el('b','',e.n));b.appendChild(el('span','',e.x||(e.v?'\u266a '+_t('spricht'):'')));vis('talk',!openW&&!plan);}
 R.bubble=function(t,s,f,ms){bubble({id:'i'+Date.now(),n:t,x:s,f:f,keep:ms});};R.unbubble=function(){bub=null;vis('talk',false);};
 $('talk').onclick=function(){var f=bub&&bub.f;R.unbubble();if(f)f();else if(R.free())R.open('funk');};

 // ----- Ton: im selben Auto spielt nur ein Handy, sonst hallt es -----
 // Safari kann manche Aufnahmen von Android nicht lesen, dann hilft der mitgelieferte Opus-Leser der Webseite
 function dec(bin,ok,no){var f=false;function bad(){if(f)return;f=true;if(window.OpusFix)OpusFix(bin,AC).then(ok,no);else no();}setTimeout(bad,4000);var p=AC.decodeAudioData(bin.slice().buffer,function(b){if(!f){f=true;ok(b);}},bad);if(p&&p.catch)p.catch(bad);}
 R.dec=dec;var AC=null,queue=[],busy=null;
 function ac(){if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}if(AC&&AC.state==='suspended')AC.resume();return AC;}
 ['pointerdown','touchend','click'].forEach(function(n){document.addEventListener(n,function(){if(con)ac();},true);});
 R.loud=function(){if(snd!=='a')return snd==='1';var c=R.cars()[R.mine()];if(!c)return true;var l=c.m.map(function(m){return m;}).sort(function(a,b){return(a.r==='f'?0:1)-(b.r==='f'?0:1)||(a.id<b.id?-1:1);});return l[0].id===me();};
 function play(e,force){if(!e.bin&&!e.say||!force&&!R.loud())return;if(queue.length>4)queue.shift();queue.push(e);if(!busy)next();}
 var cut=null;R.hush=function(){queue=[];if(cut)cut();};
 function next(){var e=queue.shift();if(!e||e.bin&&!ac()){busy=null;list();return;}busy=e;list();var t=setTimeout(function(){done();},e.say?6000+e.say.length*130:(e.s||8)*1000+7000),fin=false,iv=0;function done(){if(fin)return;fin=true;clearTimeout(t);clearInterval(iv);cut=null;busy=null;next();}
  if(e.say){var V1=voice();if(!V1||!V1.say(e.say,e.lang)){done();return;}var t0=Date.now();cut=function(){V1.hush();done();};iv=setInterval(function(){if(Date.now()-t0>900&&!V1.saying()){V1.hush();done();}},200);return;}
  dec(e.bin,function(b){if(fin)return;var s=AC.createBufferSource(),g=AC.createGain(),p0=Date.now();g.gain.value=1.5;s.buffer=b;s.connect(g);g.connect(AC.destination);s.onended=done;s.start();cut=function(){try{s.stop();}catch(x){}done();};iv=setInterval(function(){var q=document.querySelector('.bb.play .pb');if(q)q.style.setProperty('--p',Math.min(1,(Date.now()-p0)/1000/b.duration).toFixed(3));},150);},done);}

 // ----- Vorlesen: nur Nachrichten anderer Autos, nie Abbiegehinweise -----
 function voice(){var Q=window.NMV;if(Q)return{say:function(x,l){try{return Q.say(x,l)!==false;}catch(e){return false;}},saying:function(){try{return Q.saying();}catch(e){return false;}},hush:function(){try{Q.hush();}catch(e){}}};var s=window.speechSynthesis;if(!s||!window.SpeechSynthesisUtterance)return null;return{say:function(x,l){var u=new SpeechSynthesisUtterance(x);u.lang=l;voice.on=true;u.onend=u.onerror=function(){voice.on=false;};s.cancel();s.speak(u);return true;},saying:function(){return!!voice.on;},hush:function(){voice.on=false;s.cancel();}};}
 R.subs=function(){return con?con.subs():0;};
 R.canRead=function(){return!!voice()&&!(window.NMV&&!NMV.voice());};
 var LC={de:'de-DE',en:'en-US',sr:'sr-RS'};
 function tongue(x,l){if(/[\u010d\u0107\u017e\u0161\u0111\u0400-\u04ff]/i.test(x))return'sr';return LC[l]?l:LANG;}
 function tell(e,v){if(e.own||S.rd==='n'||S.rd==='f'&&!(showSpd>2.5||Ride.driving()||Date.now()-moved<20000&&!demo)||Date.now()-e.at>60000||e.at<BOOT-5000)return;var p=P[e.by];if(p&&p.c&&p.c===R.mine())return;var x=str(e.x,200).replace(/https?:\/\/\S+/g,'').replace(/[^\p{L}\p{N}\s.,!?:;'"()%+\-\/\u20ac]/gu,' ').trim();if(!x)return;var l=tongue(x,v&&v.l);play({say:e.n+': '+x,lang:LC[l],s:8});}
 R.sndMode=function(v){if(v!==undefined){snd=v;store('snd',v);}return snd;};
 R.last=function(n){return chat.filter(function(e){return!Adm.gone(e.id)&&!Adm.banned(e.by);}).slice(-n);};

 // ----- Sprachnachricht: bis 30 s, bleibt 24 h. Relays nehmen nur kleine Ereignisse, deshalb in Teilen -----
 var PART=20000,BOOT=Date.now(),bits={};
 function noteIn(id,v,bin,mid,at,own){var a=v.a;if(!a||typeof a.i!=='string'||a.i.length>10||!(a.n>=1&&a.n<=6)||!(a.k>=0&&a.k<a.n)||!bin||!bin.length||bin.length>PART+100||Adm.drop(id,'c',at)||Adm.drop(id,'r',at))return;var key=id+a.i,b=bits[key];if(b===1)return;if(!b){if(Object.keys(bits).length>200)bits={};b=bits[key]={g:[],c:0};}if(b.g[a.k])return;b.g[a.k]=bin;b.c++;if(a.k===0)b.id=mid;if(b.c<a.n)return;bits[key]=1;var len=b.g.reduce(function(s,q){return s+q.length;},0),u=new Uint8Array(len),o=0;b.g.forEach(function(q){u.set(q,o);o+=q.length;});if(Adm.gone(b.id))return;
  var e={id:b.id,by:id,n:own?G.me().nick:Adm.nick(id,str(v.n,16)||'?'),x:'',v:true,note:true,s:Math.max(1,Math.min(31,Math.round(+a.s)||1)),bin:u,at:at*1000,own:own};add(e);if(own||Date.now()-e.at>60000||e.at<BOOT-5000)return;var p=P[id];if(!(p&&p.c&&p.c===R.mine())&&S.rd!=='n')play(e);}
 function sendNote(bin,sec){if(Adm.why('c')){say2(Adm.why('c'));return;}var n=Math.ceil(bin.length/PART);if(n>6){say2(_t('Zu lang'));return;}var i=Math.random().toString(36).slice(2,10),id0=null,k=0;cool=Date.now()+Adm.cd()*1000;if(!Adm.isAdmin(me()))store('cool',cool);else cool=0;
  (function go(){if(!con)return;var id=con.send({t:'m',x:k?'':_t('Sprachnachricht')+', '+sec+' s',n:G.me().nick,l:LANG,a:{i:i,k:k,n:n,s:sec}},bin.slice(k*PART,(k+1)*PART));if(!id){say2(_t('Nicht gesendet. Keine Verbindung.'));return;}if(!k){id0=id;bits[me()+i]=1;var e={id:id,by:me(),n:G.me().nick,x:'',v:true,note:true,s:sec,bin:bin,at:Date.now(),own:true};add(e);hear(bin,function(t){if(t)R.setText(id0,t);});}if(++k<n)setTimeout(go,250);})();btns();}

 // ----- Sprechen -----
 var micWait=[];window.onMic=function(ok){micWait.splice(0).forEach(function(f){f(ok);});};
 function micOk(){if(!window.NM||NM.mic())return Promise.resolve(true);return new Promise(function(r){micWait.push(r);});}
 R.sdk=function(){return window.NM?NM.sdk():0;};
 function speakLang(){return LANG==='sr'?'sr-RS':LANG==='en'?'en-US':'de-DE';}
 function micText(){return!!window.NM&&NM.stt&&stt==='text'&&!window.SRBAD;}
 function say2(s){R.hint=s;R.hintT=Date.now()+4500;btns();}
 function blockT(){return window.Duel&&Duel.turn()?coolD:cool;}
 function start(hold,auto,note){if(!con||rec)return;if(cut)R.hush();if(Adm.why('r')||Date.now()<blockT())return;if(!con.up()){say2(_t('Keine Verbindung'));return;}ac();var my=rec={t0:Date.now(),hold:hold,auto:auto,note:!!note,lvl:0,state:'wait',stop:function(){my.dead=true;rec=null;btns();}},g=window.Duel&&!note?Duel.turn():null;my.max=note?30:g?10:MAXS;btns();
  micOk().then(function(ok){if(rec!==my)return;if(!ok){my.stop();say2(_t('Ohne Mikrofon-Erlaubnis geht das nicht'));return;}
   if(micText()&&!note){my.state='on';my.t0=Date.now();my.text=true;var id='t'+my.t0;wait[id]=function(x,err){if(rec===my)rec=null;if(x)sendVoice(null,0,x,g);else say2(err===7||err===6?_t('Nichts verstanden'):window.SRBAD?_t('Spracherkennung geht hier nicht. Noch einmal dr\u00fccken, dann wird deine Stimme gesendet.'):_t('Spracherkennung klappt gerade nicht'));btns();};my.stop=function(){if(NM.end)NM.end();setTimeout(function(){if(rec===my){rec=null;btns();}},2500);};NM.stt('',speakLang(),id);btns();return;}
   var md=navigator.mediaDevices;if(!md||!window.MediaRecorder){my.stop();say2(_t('Dieses Ger\u00e4t kann hier nicht aufnehmen'));return;}
   md.getUserMedia({audio:{echoCancellation:false,noiseSuppression:true,autoGainControl:true,channelCount:1}}).then(function(s){function off(){s.getTracks().forEach(function(t){t.stop();});if(window.onRec)onRec(false);}if(rec!==my||my.dead){off();return;}
    var o={audioBitsPerSecond:16000};if(MediaRecorder.isTypeSupported('audio/webm;codecs=opus'))o.mimeType='audio/webm;codecs=opus';else if(MediaRecorder.isTypeSupported('audio/mp4'))o.mimeType='audio/mp4';if(window.onRec)onRec(true);var m=new MediaRecorder(s,o),parts=[],an=null,src=null,quiet=0,spoke=false,amb=0,ambN=0,A=ac();if(A){src=A.createMediaStreamSource(s);an=A.createAnalyser();an.fftSize=512;src.connect(an);}
    var buf=new Uint8Array(512);my.t0=Date.now();my.state='on';m.ondataavailable=function(e){if(e.data.size)parts.push(e.data);};
    var iv=setInterval(function(){var t=Date.now()-my.t0;if(an){an.getByteTimeDomainData(buf);var q=0;for(var i=0;i<512;i++){var z=(buf[i]-128)/128;q+=z*z;}q=Math.sqrt(q/512);my.lvl=Math.min(1,q*6);if(t<400&&my.auto){amb=(amb*ambN+q)/++ambN;}var th=Math.max(.045,Math.min(.16,amb*1.7));if(q>th&&!(my.auto&&t<400)){spoke=true;quiet=0;}else quiet+=100;if(my.auto&&my.quit&&my.quit()){my.stop(true);return;}if(!my.hold&&spoke&&quiet>1500&&t>1200)my.stop();else if(my.auto&&!spoke&&t>6000){my.stop(true);return;}}if(t>=my.max*1000)my.stop();else btns();},100);
    my.stop=function(kill){if(my.dead)return;my.dead=true;my.kill=kill;clearInterval(iv);try{m.stop();}catch(e){}};
    m.onstop=function(){var sec=(Date.now()-my.t0)/1000;off();if(src)src.disconnect();if(rec===my)rec=null;btns();if(my.kill)return;if(sec<.6){say2(_t('Zu kurz'));return;}new Blob(parts).arrayBuffer().then(function(b){if(my.note)sendNote(new Uint8Array(b),Math.max(1,Math.round(sec)));else sendVoice(new Uint8Array(b),Math.round(sec),'',g);});};m.start();if(my.early){my.early=false;my.stop();}btns();},function(){if(rec===my)my.stop();say2(_t('Mikrofon nicht verf\u00fcgbar'));});});}
 R.start0=function(a,quit){start(false,a);if(rec&&a)rec.quit=quit;};R.abort=function(){if(rec)rec.stop(true);};R.busy=function(){return!!rec||!!busy||queue.length>0;};R.recording=function(){return!!rec;};
 // Kurz zuhoeren und nur den Text liefern (Zahl, Stadt, Ja oder Nein). Nichts davon wird gesendet.
 R.ear=function(cb){micOk().then(function(ok){if(!ok){cb('',_t('Mikrofon nicht erlaubt'));return;}if(!window.NM||!NM.stt){cb('',_t('fehlt'));return;}var id='p'+Date.now(),t=setTimeout(function(){if(wait[id]){delete wait[id];if(NM.end)NM.end();cb('',_t('keine Antwort'));}},11000);wait[id]=function(x,e){clearTimeout(t);cb(x,x?'':window.SRERR||(e===7||e===6?_t('Nichts verstanden'):'Fehler')+' '+e);};NM.stt('',speakLang(),id);});};R.read=function(x){play({say:x,lang:LC[LANG],s:5},true);};
 R.canHear=function(){return!window.SRBAD&&!!window.NM&&!!NM.stt||!window.NMWEB&&!!(window.SpeechRecognition||window.webkitSpeechRecognition);};
 R.listen=function(cb,quit){if(rec||!R.canHear()){cb('');return;}var my=rec={t0:Date.now(),lvl:0,state:'wait',text:true,ear:true,max:7,stop:function(){fin('');}},done=false;function fin(x){if(done)return;done=true;clearTimeout(t);if(rec===my)rec=null;btns();cb(str(x,120));}if(quit)var qi=setInterval(function(){if(done){clearInterval(qi);return;}if(quit()){clearInterval(qi);if(window.NM&&NM.end)NM.end();fin('');}},150);
  var t=setTimeout(function(){if(window.NM&&NM.end)NM.end();setTimeout(function(){fin('');},1500);},8000);btns();micOk().then(function(ok){if(done)return;if(!ok){fin('');return;}my.state='on';my.t0=Date.now();btns();
   if(window.NM&&NM.stt){var id='e'+my.t0;wait[id]=function(x){fin(x);};NM.stt('',speakLang(),id);return;}
   try{var SR=window.SpeechRecognition||window.webkitSpeechRecognition,q=new SR();q.lang=speakLang();q.onresult=function(e){fin(e.results[0][0].transcript);};q.onerror=q.onend=function(){fin('');};q.start();}catch(e){fin('');}});};
 // Kurzer Ton: Mikrofon geht gleich an
 R.beep=function(end){var A=ac();if(!A)return;[0,.13].forEach(function(d,i){var o=A.createOscillator(),g=A.createGain();o.frequency.value=(end?!i:i)?990:660;g.gain.setValueAtTime(.18,A.currentTime+d);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+d+.12);o.connect(g);g.connect(A.destination);o.start(A.currentTime+d);o.stop(A.currentTime+d+.13);});};
 var wait={};window.onStt=function(id,x,err){var f=wait[id];if(!f)return;delete wait[id];f(str(x,240),err);};
 function sendVoice(bin,sec,x,g){var o={t:'v',s:sec,x:x||''};if(g){o.g=g.g;o.tn=g.n;}var id=con&&con.send(o,bin);if(!id){say2(_t('Nicht gesendet. Keine Verbindung.'));return;}if(g)coolD=Date.now()+4000;else if(!Adm.isAdmin(me())){cool=Date.now()+Adm.cd()*1000;store('cool',cool);}var e={id:id,by:me(),n:G.me().nick,x:x||'',v:true,s:sec,bin:bin,at:Date.now(),own:true};add(e);if(g&&window.Duel)Duel.voice(o,me(),id,e.x);btns();if(!bin||x)return;
  hear(bin,function(t){if(!t){e.no=true;list();if(g&&window.Duel)Duel.noText(id);return;}R.setText(e.id,t);});}
 R.setText=function(id,t){t=str(t,240);if(!t)return;chat.forEach(function(e){if(e.id===id){e.x=t;e.no=false;}});if(con)con.send({t:'vx',i:id,x:t});if(window.Duel)Duel.text(me(),id,t);list();};
 // Aufnahme als 16-kHz-Ton an die Spracherkennung von Android geben (ab Android 13)
 function hear(bin,cb){if(!window.NM||NM.sdk()<33||!ac()){cb('');return;}dec(bin,function(b){var o=new OfflineAudioContext(1,Math.ceil(b.duration*16000)+8000,16000),s=o.createBufferSource();s.buffer=b;s.connect(o.destination);s.start();o.startRendering().then(function(r){var f=r.getChannelData(0),u=new Uint8Array(f.length*2),dv=new DataView(u.buffer);for(var i=0;i<f.length;i++)dv.setInt16(i*2,Math.max(-1,Math.min(1,f[i]))*32767,true);var q='',n=0;for(;n<u.length;n+=8192)q+=String.fromCharCode.apply(null,u.subarray(n,n+8192));var id='s'+Date.now(),t=setTimeout(function(){if(wait[id]){delete wait[id];cb('');}},15000);wait[id]=function(x){clearTimeout(t);cb(x);};NM.stt(btoa(q),speakLang(),id);});},function(){cb('');});}

 // ----- Sprechtasten (Karte, Chat, Duell sehen gleich aus) -----
 var all=[];
 R.ptt=function(cls){var b=el('button','ptt '+(cls||''));b.innerHTML='<i></i>'+MIC+'<span></span>';b.setAttribute('aria-label',_t('Sprechen'));var down=0;b.addEventListener('contextmenu',function(e){e.preventDefault();});
  b.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId);}catch(x){}if(rec){down=0;if(rec.state==='on')rec.stop();return;}down=Date.now();start(true);});
  function upF(){if(!down)return;var d=Date.now()-down;down=0;if(!rec)return;if(d<450)rec.hold=false;else if(rec.state==='on')rec.stop();else rec.early=true;}
  b.addEventListener('pointerup',upF);b.addEventListener('pointercancel',upF);b.onclick=function(e){e.stopPropagation();if(e.detail===0){if(rec)rec.stop();else start(false);}};all.push(b);if(all.length>8)all=all.filter(function(q){return q.isConnected||q===b;});paint(b);return b;};
 function paint(b){var on=rec&&rec.state==='on'&&!rec.note,c=Math.ceil((blockT()-Date.now())/1000),no=window.Room?Adm.why('r'):'',big=/big/.test(b.className),s=on?'on':rec?'wait':c>0||no?'cool':'';var cl='ptt'+(big?' big':'')+(/map/.test(b.className)?' map':'')+(s?' '+s:'');if(b.className!==cl)b.className=cl;b.firstChild.style.transform='scale('+(on?(1+.5*rec.lvl).toFixed(2):1)+')';
  var t=on?rec.text?_t('Sprich jetzt'):Math.max(0,Math.ceil(rec.max-(Date.now()-rec.t0)/1000))+' s':rec?'\u2026':no?big?no:'':c>0?big?_t('Pause')+' '+c+' s':c+' s':big?(R.hint&&Date.now()<R.hintT?_t(R.hint):_t('Halten und sprechen')):'';if(b.lastChild.textContent!==t)b.lastChild.textContent=t;}
 function noteRow(){var w=el('div','nrow'),b=el('button'),x=el('button','','\u00d7');b.id='r_note';b.innerHTML=MIC+'<span></span>';x.setAttribute('aria-label',_t('Verwerfen'));b.onclick=function(){if(rec&&rec.note){if(rec.state==='on')rec.stop();return;}start(true,false,true);};x.onclick=function(){if(rec&&rec.note)rec.stop(true);};w.appendChild(b);w.appendChild(x);notes=b;paintN();return w;}
 var notes=null;function paintN(){if(!notes||!notes.isConnected&&notes._s)return;var on=rec&&rec.note,c=Math.ceil((cool-Date.now())/1000),no=Adm.why('c')||Adm.why('r');notes._s=1;notes.className=on?'on':'';notes.disabled=!on&&(!!rec||c>0||!!no);notes.lastChild.textContent=on?rec.state==='on'?_t('Senden')+'  '+Math.floor((Date.now()-rec.t0)/1000)+' / 30 s':'\u2026':c>0?_t('Sprachnachricht')+'  '+c+' s':_t('Sprachnachricht');var x=notes.nextSibling;if(x)x.style.display=on?'':'none';}
 function btns(){paintN();all.forEach(function(b){if(b.isConnected)paint(b);});}
 var mapB=R.ptt('map');mapB.id='b_ptt';$('b_live').parentNode.insertBefore(mapB,$('sig'));

 // ----- Fenster -----
 R.open=function(t){if(t)tab=t;show('live');R.view();};R.tab=function(){return tab;};
 function draw(){if(openW==='live')R.view();}
 R.view=function(force){var w=$('l_body');var keep=$('r_in'),typed=keep?keep.value:'',foc=keep&&document.activeElement===keep,fc=$('live').contains(document.activeElement)&&document.activeElement.tagName==='INPUT'&&!foc;if(fc&&!force&&w.childNodes.length&&G.me().grp&&!typing()&&!(/^ad_/.test(document.activeElement.id)&&!admTyping()))return;w.textContent='';$('live').classList.toggle('chatting',false);if(!G.setup(w,R.view))return;
  var s=el('div','seg');s.id='l_tabs';[['funk',_t('Chat')],['duell',_t('Spiele')],['karte',_t('Karte')]].concat(Adm.can()?[['admin','Admin']]:[]).forEach(function(o){var b=el('button',tab===o[0]?'on':'',o[1]);b.onclick=function(){tab=o[0];roleOpen=false;$('live').scrollTop=0;R.view();};s.appendChild(b);});w.appendChild(s);if(tab!=='admin')Adm.banner(w);if(tab==='admin'){Adm.view(w);return;}
  if(tab==='karte'){roleRow(w);Live.body(w);code(w);return;}
  if(!con){roleRow(w);w.appendChild(el('p','lead',tab==='duell'?_t('Duelle laufen \u00fcber den Gruppenfunk. Schalte ihn ein.'):_t('Redet und schreibt miteinander, auch von Auto zu Auto.')));var b=el('button','wide prim mid',_t('Funk einschalten'));b.id='r_on';b.onclick=function(){R.start();};w.appendChild(b);
   w.appendChild(el('p','src',_t('Solange die App offen ist, sieht die Gruppe dann deinen Spitznamen und in welchem Auto du sitzt, aber nicht, wo du bist. Aufgenommen wird nur, solange du die Sprechtaste benutzt.')));code(w);return;}
  if(tab==='duell'){if(!Duel.now())roleRow(w);Duel.view(w);return;}
  unread=0;roleRow(w);Extra.meetBox(w);carsRow(w);var l=el('div','chat');l.id='r_list';w.appendChild(l);
  var f=el('div','say');f.appendChild(R.ptt('big'));if(R.free()){var fm=el('form'),i=el('input'),b2=el('button','',_t('Senden'));i.id='r_in';i.placeholder=_t('Nachricht');i.maxLength=240;i.autocomplete='off';i.value=typed;b2.type='submit';fm.appendChild(i);fm.appendChild(b2);fm.onsubmit=function(e){e.preventDefault();var x=str(i.value,240);if(!x)return;var no=Adm.why('c');if(no){say2(no);return;}if(Date.now()-(R.lastM||0)<1500)return;var id=con&&con.send({t:'m',x:x,n:G.me().nick,l:LANG});if(!id){say2(_t('Nicht gesendet. Keine Verbindung.'));return;}R.lastM=Date.now();i.value='';add({id:id,by:me(),n:G.me().nick,x:x,at:Date.now(),own:true});};f.appendChild(fm);}else f.appendChild(el('p','src',_t('Tippen geht f\u00fcr Fahrer nur im Stand.')));f.appendChild(noteRow());w.appendChild(f);
  list();if(foc&&$('r_in'))$('r_in').focus();
  var o=el('details','sec');o.id='r_more';o.open=!!R.moreO;o.ontoggle=function(){R.moreO=o.open;};o.appendChild(el('summary','',_t('Ton und Funk')));o.appendChild(el('h2','',_t('Nachrichten anderer Autos vorlesen')));var s4=el('div','seg');[['f',_t('Beim Fahren')],['a',_t('Immer')],['n',_t('Nie')]].forEach(function(q){var b=el('button',S.rd===q[0]?'on':'',q[1]);b.onclick=function(){set('rd',q[0]);R.view();};s4.appendChild(b);});o.appendChild(s4);o.appendChild(el('h2','',_t('Ton auf diesem Handy')));var sg=el('div','seg');[['a',_t('Automatisch')],['1',_t('An')],['0',_t('Aus')]].forEach(function(q){var b=el('button',snd===q[0]?'on':'',q[1]);b.onclick=function(){snd=q[0];store('snd',snd);R.view();};sg.appendChild(b);});o.appendChild(sg);o.appendChild(el('p','src',_t('Automatisch hei\u00dft: Sitzen mehrere Handys im selben Auto, spielt nur eines den Funk ab. So hallt es nicht.')));
  if(window.NM&&NM.sdk()<33){o.appendChild(el('h2','',_t('Sprechtaste sendet')));var s2=el('div','seg');[['voice',_t('Stimme')],['text',_t('Erkannten Text')]].forEach(function(q){var b=el('button',stt===q[0]?'on':'',q[1]);b.onclick=function(){stt=q[0];store('sttm',stt);R.view();};s2.appendChild(b);});o.appendChild(s2);o.appendChild(el('p','src',_t('Beides zugleich geht auf diesem Ger\u00e4t nicht.')));}
  o.appendChild(el('p','src',_t('Eine Durchsage dauert h\u00f6chstens 8 Sekunden und ist fl\u00fcchtig, eine Sprachnachricht bis 30 Sekunden bleibt einen Tag. Danach ist Sprechpause, damit alle drankommen. Den Text erkennt die Spracherkennung deines Handys. Je nach Ger\u00e4t geht die Aufnahme daf\u00fcr an deren Anbieter, meist Google. Alles ist mit dem Gruppencode verschl\u00fcsselt.')));
  var off=el('button','wide mid',_t('Funk ausschalten'));off.onclick=function(){R.stop();};o.appendChild(off);w.appendChild(o);code(w);Adm.info(w);};
 function typing(){var i=$('r_in');return!!i&&document.activeElement===i;}
 function list(){var l=$('r_list');if(!l)return;l.textContent='';if(!chat.length)l.appendChild(el('p','src',_t('Noch ist es still. Sag hallo.')));chat.filter(function(e){return!Adm.gone(e.id)&&!Adm.banned(e.by);}).slice(-30).forEach(function(e){var b=el(e.bin?'button':'div','bb'+(e.own?' own':'')+(busy===e?' play':''));var h=new Date(e.at);b.appendChild(el('small','',(e.own?'':e.n+'  ')+('0'+h.getHours()).slice(-2)+':'+('0'+h.getMinutes()).slice(-2)));var t=el('span','',e.x||(e.v?_t(e.note?_t('Sprachnachricht'):_t('Durchsage'))+(e.note?'':', '+e.s+' s'):''));b.appendChild(t);if(e.v)b.appendChild(el('i','',e.bin?(busy===e?'\u25a0 ':'\u25b6 ')+e.s+' s':_t('Durchsage')));if(e.note&&e.bin)b.appendChild(el('span','pb'));if(e.bin)b.onclick=function(){if(busy===e){R.hush();return;}if(!R.free()&&!e.bin)return;play(e,true);};if(e.z){var gz=el('em','',_t('Route dorthin'));gz.setAttribute('role','button');gz.onclick=function(ev){ev.stopPropagation();hide();setTimeout(function(){pick({n:e.z.n,a:'',lat:e.z.lat,lon:e.z.lon});},260);};b.appendChild(gz);if(e.sos)b.className+=' sosb';}if(Adm.can()&&Adm.state()){var dx=el('u','','\u00d7');dx.setAttribute('aria-label',_t('L\u00f6schen'));dx.onclick=function(ev){ev.stopPropagation();Adm.remove(e.id);};b.appendChild(dx);}l.appendChild(b);});l.scrollTop=l.scrollHeight;}
 R.mini=function(c,W2,H2,o){var cv=el('canvas'),r=Math.min(2,window.devicePixelRatio||1);cv.width=W2*r;cv.height=H2*r;cv.style.width=W2+'px';cv.style.height=H2+'px';var g=cv.getContext('2d');g.scale(r,r);Car.draw(g,W2/2,H2*.62,Object.assign({s:W2/6.2,th:2.25,p:68,body:c.a,col:c.col,flat:true},o||{}));return cv;};
 function carsRow(w){var o=R.cars(),mine=R.mine(),ks=Object.keys(o).sort(function(a,b){return(a===mine?0:1)-(b===mine?0:1)||(a<b?-1:1);}),d=el('div','crew');ks.forEach(function(k){var c=o[k],e=el('div','cc'+(k===mine?' me':''));e.appendChild(R.mini(c,76,40));var t=el('div');t.appendChild(el('b','',R.carName(k)));t.appendChild(el('span','',c.m.map(function(m){return m.n+(Adm.isAdmin(m.id)?' \u2605':'')+(m.r==='m'?'':' '+_t('(f\u00e4hrt)'));}).join(', ')));e.appendChild(t);d.appendChild(e);});w.appendChild(d);
  var lone=Object.keys(P).filter(function(k){return!P[k].c;});if(lone.length)w.appendChild(el('p','src',_t('Ohne Auto:')+' '+lone.map(function(k){return P[k].n;}).join(', ')));if(!Object.keys(P).length)w.appendChild(el('p','src',con&&con.up()?_t('Gerade ist sonst niemand im Funk.'):_t('Verbinde \u2026 Bitte Internet pr\u00fcfen.')));}
 function code(w){var c=el('div','code');c.appendChild(el('span','',_t('Gruppencode')));c.appendChild(el('b','',Social.show(G.me().grp)));var cp=el('button','',_t('Kopieren'));cp.onclick=function(){G.copy(_t('Fahr mit bei Tailcrew! Gruppencode: ')+Social.show(G.me().grp));cp.textContent=_t('Kopiert');};c.appendChild(cp);w.appendChild(c);}
 // Rolle
 R.setRole=function(v){if(v===R.role())return;setRole(v);size();};
 function setRole(v){role=v;Ride.fresh();store('role',v);if(v==='f'){ride='';store('ride','');}hello();}
 function setRide(id){ride=id;Ride.fresh();store('ride',id);look=null;R.look();roleOpen=false;hello();R.view();}
 function roleRow(w){var m=R.role()==='m',need=m&&!ride,b=el('button','inc role'+(need?' need':''));b.id='r_role';b.appendChild(el('b','',m?(ride?ride===me()?_t('Beifahrer im eigenen Auto'):_t('Beifahrer bei')+' '+(P[ride]?P[ride].n:_t('deinem Fahrer')):_t('Beifahrer, noch ohne Auto')):_t('Du f\u00e4hrst')));b.appendChild(el('small','',roleOpen||need?_t('Bei wem sitzt du?'):_t('Antippen zum \u00c4ndern')));if(!m)b.lastChild.textContent=_t('Antippen zum \u00c4ndern');b.onclick=function(){roleOpen=!roleOpen;R.view();};w.appendChild(b);if(!roleOpen&&!need)return;R.roleBox(w);}
 R.roleBox=function(w){var s=el('div','seg');s.id='r_seg';[['f',_t('Ich fahre')],['m',_t('Beifahrer')]].forEach(function(o){var b=el('button',R.role()===o[0]?'on':'',o[1]);b.onclick=function(){setRole(o[0]);roleOpen=o[0]==='m'&&!ride;R.view();};s.appendChild(b);});w.appendChild(s);var d=el('div','rides');
  if(R.role()==='m'){if(!con){d.appendChild(el('p','src',_t('Schalte den Funk ein, dann siehst du hier die Autos deiner Gruppe.')));}else{var o=R.cars();Object.keys(o).filter(function(k){return k!==me()&&(P[k]||k===ride);}).forEach(function(k){var c=o[k],b=el('button','row0'+(k===ride?' on':''));b.appendChild(R.mini(c,84,44));b.appendChild(el('span','',P[k]?_t('Auto von')+' '+P[k].n:R.carName(k)));b.onclick=function(){setRide(k);};d.appendChild(b);});
    var b2=el('button','row0'+(ride===me()?' on':''),_t('Mein Fahrer hat die App nicht'));b2.id='r_own';b2.onclick=function(){setRide(me());};d.appendChild(b2);if(!Object.keys(P).length)d.appendChild(el('p','src',_t('Dein Fahrer taucht hier auf, sobald er Tailcrew offen und den Funk an hat.')));}}
  else {d.appendChild(el('p','src',_t('Tippen geht f\u00fcr Fahrer nur im Stand. Funk geht immer, und Duelle spielst du beim Fahren mit der Stimme.')));R.dvBox(d);}w.appendChild(d);};
 R.dvBox=function(w,cb){function again(){hello();if(cb)cb();else R.view(true);}
  function sw(k,n,f){var b=el('button','sw'+(S[k]?' on':''));b.id='sw_'+k;b.appendChild(el('span','',n));b.appendChild(el('i'));b.setAttribute('role','switch');b.setAttribute('aria-checked',String(!!S[k]));b.onclick=f;w.appendChild(b);}
  sw('dvo',_t('Beim Fahren per Stimme mitspielen'),function(){set('dvo',!S.dvo);again();});if(!S.dvo)return;
  sw('dhf',_t('Mikrofon \u00f6ffnet sich von selbst'),function(){if(S.dhf){set('dhf',false);R.askMic=false;}else R.askMic=!R.askMic;again();});
  if(R.askMic&&!S.dhf){var q=el('div','quote ann');q.appendChild(el('small','',_t('Kurz best\u00e4tigen')));q.appendChild(el('p','',_t('Sind alle im Auto damit einverstanden, dass das Mikrofon in Spielen kurz angeht?')));q.appendChild(el('p','src',_t('Mitgeschickt wird, was in diesen Sekunden zu h\u00f6ren ist. Ohne Einverst\u00e4ndnis darf niemand aufgenommen werden.')));var tw=el('div','two'),y=el('button','prim',_t('Ja, alle')),n=el('button','',_t('Lieber nicht'));y.id='mic_yes';y.onclick=function(){R.askMic=false;store('dhfok',true);set('dhf',true);again();};n.onclick=function(){R.askMic=false;again();};tw.appendChild(y);tw.appendChild(n);q.appendChild(tw);w.appendChild(q);}
  w.appendChild(el('p','src',_t('Tailcrew entscheidet selbst, wann es passt: nur in einem angenommenen Spiel, nur wenn du dran bist, nicht vor Abbiegungen, nicht beim Bremsen und nicht, solange etwas abgespielt wird. Ein Ton sagt dir, wann es an und wieder aus ist.')));};
 // Erster Start: Wer bist du?
 R.first=function(){if(role)return;show('hello');};
 $('h_f').onclick=function(){setRole('f');hide();};$('h_m').onclick=function(){setRole('m');hide();setTimeout(function(){R.open('funk');},260);};

 R.tick=function(){var now=Date.now(),g=G.me();if(wantOn&&!con&&g.grp&&g.nick)R.start();if(con){if(!g.grp){R.stop();return;}var pl=R.free()?1:R.voice()?2:0;if(now-lastP>25000||pl!==R.pl){R.pl=pl;hello();if(openW==='live'&&!typing())R.view();}var ch=false;Object.keys(P).forEach(function(k){if(now-P[k].at>80000){delete P[k];ch=true;}});if(ch)draw();}
  vis('b_ptt',!!con&&!plan&&!pip,'flex');var bc=$('b_chat').lastElementChild,bt=_t(R.role()==='m'?_t('Chat'):_t('Gruppe'));if(bc.textContent!==bt)bc.textContent=bt;if(rec||now<cool+400||Adm.why('r')||R.hint&&now<R.hintT+400)btns();if(bub&&now>bub.t)R.unbubble();else if(bub)vis('talk',!openW&&!plan);
  var n=con?Object.keys(P).length:0,k=unread?'u'+unread:'';if(shown!==k){shown=k;$('b_live').classList.toggle('msg',!!unread);$('b_chat').classList.toggle('msg',!!unread);}if(window.Duel)Duel.tick();};
 document.addEventListener('visibilitychange',function(){if(!document.hidden&&con){con.wake();hello(true);}});
 return R;})();
// ---------- Duelle zwischen zwei Autos. Das Handy des Herausforderers leitet das Spiel. ----------
window.Duel=(function(){
 var X={},D=null,dl=0,rate={},votes={},taps={},host=false,ans=-1,sentAt=0,heardAt=0,myRate=null,myVote=null,myTap=0,tapSent=0,doneId='',hall=load('hall',[]),old=load('oldsay',[]),wr=load('duelrec',{w:0,l:0,d:0}),vKey='',askTo=null;
 var K={w:{n:_t('Wortgefecht'),d:_t('Abwechselnd einen kreativen Spruch ins Funkger\u00e4t. Das andere Auto vergibt 0 bis 3 Punkte.'),i:'<path d="M4 5h11v8H9l-3 3v-3H4ZM17 9h3v8h-2v3l-3-3h-4v-2"/>'},
  b:{n:_t('Stra\u00dfen-Safari'),d:_t('Beide Autos suchen dieselben neun Dinge. Wer zuerst eine Reihe hat, gewinnt.'),i:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>'},
  k:{n:_t('Kennzeichen-Quiz'),d:_t('Acht K\u00fcrzel, vier Antworten. Es z\u00e4hlt, was die Mehrheit im Auto sagt.'),i:'<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 7v10M10.5 12h7"/>'},
  d:{n:_t('Daumenrennen'),d:_t('Zw\u00f6lf Sekunden tippen, so schnell es geht. Es z\u00e4hlt der Schnitt pro Mitspieler.'),i:'<path d="M4 18h16M6 18V8l12 3-12 3"/>'}};
 var THEMA=[_t('Beleidigt ihr Auto'),_t('Beleidigt ihren Fahrstil'),_t('Beleidigt ihren Musikgeschmack'),_t('Nur mit Gem\u00fcse'),_t('Wie ein beleidigter K\u00f6nig'),_t('Als Ansage vom Navi'),_t('H\u00f6flich, aber vernichtend'),_t('Mit einem Tier'),_t('Als Wetterbericht'),_t('Als Werbespruch'),_t('Mit einem Werkzeug'),_t('Wie beim Elternabend'),_t('In genau f\u00fcnf W\u00f6rtern'),_t('Als Horoskop'),_t('Wie ein Sportkommentator'),_t('Als Restaurantkritik'),_t('Als M\u00e4rchenanfang'),_t('Wie eine entt\u00e4uschte Oma'),_t('Als Bedienungsanleitung'),_t('Es muss sich reimen'),_t('Wie ein Pirat'),_t('Ihr Auto als Haushaltsger\u00e4t'),_t('Beleidigt ihren Orientierungssinn'),_t('Wie ein T\u00dcV-Pr\u00fcfer')];
 var DING=[_t('Gelber Lkw'),_t('Traktor'),_t('Blaulicht'),_t('Wohnwagen'),_t('Motorrad'),_t('Cabrio'),_t('Hund im Auto'),_t('Windrad'),_t('Kuh oder Pferd'),_t('Kirchturm'),_t('Baukran'),_t('Oldtimer'),_t('Auto mit Dachbox'),_t('Fahrrad am Auto'),_t('Gr\u00fcnes Auto'),_t('Bus'),_t('Anh\u00e4nger'),_t('Kreisverkehr'),_t('Fahrschule'),_t('Taxi'),_t('Flugzeug'),_t('Br\u00fccke mit Fluss'),_t('Kennzeichen mit 77'),_t('Ausl\u00e4ndisches Kennzeichen')];
 var DE='B Berlin;M M\u00fcnchen;HH Hamburg;K K\u00f6ln;F Frankfurt am Main;S Stuttgart;D D\u00fcsseldorf;L Leipzig;DD Dresden;H Hannover;HB Bremen;N N\u00fcrnberg;UL Ulm;BC Biberach;RV Ravensburg;FN Friedrichshafen;FR Freiburg;KA Karlsruhe;MA Mannheim;HD Heidelberg;KN Konstanz;A Augsburg;MM Memmingen;KE Kempten;R Regensburg;W\u00dc W\u00fcrzburg;PA Passau;IN Ingolstadt;RO Rosenheim;BA Bamberg;E Essen;DO Dortmund;BO Bochum;DU Duisburg;W Wuppertal;BI Bielefeld;BN Bonn;MS M\u00fcnster;AC Aachen;MZ Mainz;KO Koblenz;TR Trier;WI Wiesbaden;KS Kassel;DA Darmstadt;SB Saarbr\u00fccken;EF Erfurt;J Jena;G Gera;MD Magdeburg;HAL Halle;C Chemnitz;Z Zwickau;P Potsdam;CB Cottbus;SN Schwerin;HRO Rostock;KI Kiel;HL L\u00fcbeck;FL Flensburg;BS Braunschweig;WOB Wolfsburg;G\u00d6 G\u00f6ttingen;OL Oldenburg;OS Osnabr\u00fcck;T\u00dc T\u00fcbingen;RT Reutlingen;HN Heilbronn;PF Pforzheim;AA Aalen',
  RS='BG Beograd;NS Novi Sad;NI Ni\u0161;KG Kragujevac;SU Subotica;ZR Zrenjanin;PA Pan\u010devo;\u010cA \u010ca\u010dak;KV Kraljevo;NP Novi Pazar;LE Leskovac;UE U\u017eice;VA Valjevo;KI Kikinda;SO Sombor;SM Sremska Mitrovica;\u0160A \u0160abac;VR Vranje;PI Pirot;ZA Zaje\u010dar;BO Bor;PO Po\u017earevac;SD Smederevo;JA Jagodina;KR Kru\u0161evac;AR Aran\u0111elovac;GM Gornji Milanovac;LO Loznica;RU Ruma;V\u0160 Vr\u0161ac';
 function ms(){return Math.max(0,(dl-Date.now())/1000);}
 function side(c){return!D||!c?-1:c===D.A?0:c===D.B?1:-1;}
 function my(){return side(Room.mine());}
 function carOf(id){if(id===Room.me())return Room.mine();var p=Room.peers()[id];return p?p.c:'';}
 function team(i){var c=Room.cars()[i?D.B:D.A];return c?c.m.filter(function(m){return m.pl||m.vo;}):[];}
 // Alle da? Fahrer unterwegs duerfen mitstimmen, aufgehalten wird das Spiel von ihnen nur, wenn sie allein im Auto sitzen
 function all(i,v){var t=team(i),h=t.filter(function(m){return m.pl;});return(h.length?h:t).every(function(m){return v[m.id]!==undefined;});}
 function hands(i){var c=Room.cars()[i?D.B:D.A];return c?c.m.filter(function(m){return m.pl;}).length:0;}
 function rnd(n){return Math.floor(Math.random()*n);}
 function mix(l,n){l=l.slice();var o=[];while(o.length<n&&l.length)o.push(l.splice(rnd(l.length),1)[0]);return o;}
 function push(){if(!host||!D)return;D.left=Math.round(ms()*10)/10;sentAt=Date.now();Room.send(Object.assign({t:'g'},D));keep();draw();}
 function phase(p,sec,q){D.ph=p;dl=Date.now()+sec*1000;if(q!==undefined)D.q=q;rate={};votes={};push();fresh2();}
 function fresh2(){var k=D?[D.g,D.ph,D.n].join():'';if(k!==vKey){vKey=k;if(!D||D.ph!=='e')myRate=myVote=null;if(D&&D.ph==='d'){myTap=0;tapSent=0;}if(D&&D.ph==='z')ended();}draw();}
 function draw(){if(openW==='live'&&Room.tab()==='duell')Room.view();}
 X.kill=function(g){if(D&&(!g||D.g===g)&&!(D.ph==='z')){D=null;host=false;vKey='';G.say(_t('Der Admin hat das Duell beendet'));draw();}};X.theme=function(i){return THEMA[i]||'';};X.reset=function(){D=null;host=false;vKey='';};X.now=function(){return D;};
 // Bin ich gerade mit einem Spruch dran?
 X.turn=function(){return D&&D.k==='w'&&D.ph==='t'&&my()===D.n%2&&(Room.free()||Room.voice())?D:null;};

 // Kurzfassung fuer die Plakette auf der Karte
 X.chip=function(){if(!D||D.ph==='z')return null;var i=my(),q=D.q||{},s='',hot=false;if(i<0)return null;if(D.ph==='ask'){hot=i===1;s=hot?D.by+' '+_t('fordert euch heraus'):_t('Wartet auf eine Antwort \u2026');}else if(D.k==='w'){var mine=i===D.n%2;hot=D.ph==='t'?mine:D.ph==='r'&&!mine;s=_t(D.ph==='t'?mine?_t('Ihr seid dran!'):_t('Das andere Auto denkt nach \u2026'):D.ph==='r'?mine?_t('Das andere Auto bewertet \u2026'):'Bewerte den Spruch':_t('Punkte'));}else if(D.k==='k'){hot=D.ph==='q'&&myVote===null;s=hot?_t('Welche Stadt?')+' '+(q.c||''):_t('Gleich geht es weiter');}else if(D.k==='b')s=bits((q.m||[0,0])[i]||0)+' : '+bits((q.m||[0,0])[1-i]||0);else{hot=true;s=_t('Tippen!');}
  if(D.k!=='b'&&D.ph!=='ask')s+='  \u00b7  '+D.s[i]+' : '+D.s[1-i];return{n:_t(K[D.k].n),s:s,hot:hot,i:K[D.k].i};};
 function keep(){store('duelh',host&&D&&D.ph!=='z'?{D:D,dl:dl,t:Date.now(),me:Room.me(),ans:ans}:null);}
 // App neu gestartet? Das leitende Handy macht weiter, wo es war
 var tried=false;function wake(){if(tried||!Room.on())return;tried=true;var o=load('duelh',null);if(!o||!o.D||D||Date.now()-o.t>120000||o.me!==Room.me())return;D=o.D;host=true;ans=o.ans;dl=Math.max(o.dl,Date.now()+6000);vKey='';push();}
 X.ask=function(car,k){if(D||Adm.noDuel()||Adm.why('s')||!Room.on())return;host=true;D={g:Math.random().toString(36).slice(2,10),k:k,A:Room.mine(),B:car,s:[0,0],n:0,by:G.me().nick};vKey='';ans=-1;taps={};phase('ask',40,{});};
 function begin(){if(D.k==='w')D.N=6;if(D.k==='k')D.N=8;if(D.k==='w'){D.th=mix(THEMA.map(function(t,i){return i;}),6);phase('t',35,{p:D.th[0]});}
  else if(D.k==='b')phase('b',900,{i:mix(DING.map(function(t,i){return i;}),9),m:[0,0]});else if(D.k==='k'){D.rs=(car?inDE():LANG!=='sr')?0:1;ask();}else phase('c',4,{});}
 function ask(){var l=(D.rs?RS:DE).split(';').map(function(q){var i=q.indexOf(' ');return[q.slice(0,i),q.slice(i+1)];}),o=mix(l,4);while(D.used&&D.used.indexOf(o[0][0])>=0)o=mix(l,4);D.used=(D.used||[]).concat(o[0][0]);var names=mix(o.map(function(q){return q[1];}),4);ans=names.indexOf(o[0][1]);phase('q',14,{c:o[0][0],o:names,l:D.rs});}
 function same(a,b){var A=words(a),B=words(b),n=0;if(!A.length||!B.length)return false;A.forEach(function(w){if(B.indexOf(w)>=0)n++;});return n/Math.max(A.length,B.length)>.75;}
 function words(s){return String(s).toLowerCase().replace(/[^\p{L}\p{N} ]/gu,'').split(/\s+/).filter(function(w){return w.length>2;});}
 function score(){var v=Object.keys(rate).map(function(k){return rate[k];}),foul=v.filter(function(x){return x<0;}).length,q=D.q;if(!v.length){q.pts=1;q.why='n';}else if(foul*2>v.length){q.pts=0;q.why='f';}else{var l=v.filter(function(x){return x>=0;});q.pts=Math.round(l.reduce(function(a,b){return a+b;},0)/l.length);}
  if(q.x&&q.why!=='f'){if(old.some(function(o){return same(o,q.x);})){if(q.pts>1)q.pts=1;q.why='o';}old.unshift(q.x);old=old.slice(0,200);store('oldsay',old);}D.s[D.n%2]+=q.pts;phase('e',5);}
 function win(){D.w=D.s[0]===D.s[1]?-1:D.s[0]>D.s[1]?0:1;phase('z',120);}
 function next(){D.n++;if(D.n>=D.N){win();return;}if(D.k==='w')phase('t',35,{p:D.th[D.n]});else ask();}
 function line3(m){return[7,56,448,73,146,292,273,84].some(function(l){return(m&l)===l;});}
 function bits(m){var n=0;while(m){n+=m&1;m>>=1;}return n;}
 function reveal(){[0,1].forEach(function(s){var c=[0,0,0,0],n=0;Object.keys(votes).forEach(function(k){if(side(carOf(k))===s){c[votes[k]]++;n++;}});if(n&&c[ans]>=Math.max.apply(0,c))D.s[s]++;});D.q.r=ans;phase('e',3.5);}
 // Eingaben kommen beim Leiter an
 function input(id,v){if(!host||!D||v.g!==D.g)return;var s=side(carOf(id));if(s<0)return;
  if(v.a==='ok'&&D.ph==='ask'&&s===1){begin();return;}if(v.a==='no'&&(D.ph==='ask'&&s===1||D.ph!=='z')){D.w=-1;D.q={off:1,n:Room.name(id)};phase('z',8);return;}
  if(v.a==='r'&&D.ph==='r'&&s!==D.n%2&&+v.n===D.n){rate[id]=Math.max(-1,Math.min(3,Math.round(+v.v||0)));D.q.c=Object.keys(rate).length;if(all(1-D.n%2,rate))score();else{dl=Math.min(dl,Date.now()+10000);push();}return;}
  if(v.a==='v'&&D.ph==='q'&&+v.n===D.n&&v.v>=0&&v.v<4){votes[id]=+v.v;if(all(0,votes)&&all(1,votes))reveal();return;}
  if(v.a==='c'&&D.ph==='b'&&v.v>=0&&v.v<9){D.q.m[s]^=1<<v.v;if(line3(D.q.m[s])){D.s=[bits(D.q.m[0]),bits(D.q.m[1])];D.w=s;phase('z',120);}else push();return;}
  if(v.a==='t'&&(D.ph==='d'||D.ph==='z')){taps[id]=Math.max(taps[id]||0,Math.min(260,+v.v||0));run();}}
 function run(){[0,1].forEach(function(s){var l=Object.keys(taps).filter(function(k){return side(carOf(k))===s;}),n=Math.max(1,hands(s),l.length);D.s[s]=Math.round(l.reduce(function(a,k){return a+taps[k];},0)/n*10)/10;});}
 function act(o){if(!D)return;o.g=D.g;o.n=D.n;if(host)input(Room.me(),o);else Room.send(Object.assign({t:'i'},o));}
 var sn='',snT=0;X.seen=function(){return D&&D.ph!=='z'?D.g:Date.now()-snT<12000?sn:'';};
 X.got=function(id,v){if(v.t==='i'){input(id,v);return;}if(typeof v.g==='string'&&v.g.length<12){if(v.ph==='z')snT=0;else{sn=v.g;snT=Date.now();}}var ad=Adm.state();if(ad&&ad.end===v.g)return;if(host&&D)return;var ok=typeof v.g==='string'&&v.g.length<12&&K[v.k]&&Array.isArray(v.s)&&v.q&&typeof v.q==='object'&&typeof v.ph==='string';if(!ok)return;if(D&&D.g!==v.g&&D.ph!=='z')return;
  var isNew=!D||D.g!==v.g;D={g:v.g,k:v.k,A:String(v.A),B:String(v.B),ph:v.ph.slice(0,4),s:[+v.s[0]||0,+v.s[1]||0],n:+v.n||0,N:+v.N||0,w:v.w===undefined?undefined:+v.w,by:String(v.by||'?').slice(0,16),q:v.q,h:id};if(my()<0){D=null;return;}dl=Date.now()+Math.min(900,+v.left||0)*1000;heardAt=Date.now();
  if(isNew&&D.ph==='ask'&&my()===1&&Room.free())Room.bubble(D.by+' '+_t('fordert euch heraus:'),_t(K[D.k].n),function(){Room.open('duell');},38000);fresh2();};
 // Spruch ist da (eigener oder fremder)
 X.voice=function(v,id,vid,x){if(!D||D.g!==v.g||D.k!=='w')return;if(host&&D.ph==='t'&&+v.tn===D.n&&side(carOf(id))===D.n%2)phase('r',28,{p:D.q.p,by:Room.name(id),id:id,vi:vid,x:x||'',c:0});};
 X.text=function(id,vid,x){if(host&&D&&D.q&&D.q.vi===vid&&D.q.id===id&&(D.ph==='r'||D.ph==='e')){D.q.x=x;push();}else if(D&&D.q&&D.q.vi===vid&&!D.q.x){D.q.x=x;draw();}};
 X.noText=function(vid){askTo=vid;draw();};
 function ended(){var i=my();if(i<0||doneId===D.g||D.q&&D.q.off)return;doneId=D.g;var w=D.w===-1?0:D.w===i?1:-1;wr[w>0?'w':w<0?'l':'d']++;store('duelrec',wr);G.duel((D.k==='w'?D.s[i]*10:0)+(w>0?50:w<0?10:25));}
 X.tick=function(){wake();drive();if(!D)return;var t=ms(),now=Date.now();
  if(host){if(D.ph==='d'&&now-sentAt>950){run();push();}else if(now-sentAt>4000)push();
   if(t<=0){if(D.ph==='ask'){D.w=-1;D.q={off:2};phase('z',8);}else if(D.ph==='t'){D.q={p:D.q.p,x:'',by:'',pts:0,why:'s'};phase('e',4);}else if(D.ph==='r')score();else if(D.ph==='e')next();else if(D.ph==='q')reveal();else if(D.ph==='b'){D.s=[bits(D.q.m[0]),bits(D.q.m[1])];win();}else if(D.ph==='c')phase('d',12,{});else if(D.ph==='d'){if(!D.end){D.end=1;dl=now+1300;}else{run();win();}}else if(D.ph==='z'){D=null;host=false;vKey='';draw();return;}}}
  else if(now-heardAt>16000||D.ph==='z'&&t<=0){var lost=D.ph!=='z';D=null;vKey='';if(lost)G.say(_t('Verbindung zum Duell verloren'));draw();return;}
  if(D.ph==='d'&&myTap>tapSent&&now-(X.ts||0)>900){X.ts=now;tapSent=myTap;act({a:'t',v:myTap});}
  if(D.ph==='e'&&D.k==='w'&&D.q.x&&D.q.pts>=2&&X.hk!==D.g+D.n){X.hk=D.g+D.n;hall.unshift({x:String(D.q.x).slice(0,240),n:String(D.q.by||'').slice(0,16),p:D.q.pts,t:now});hall.sort(function(a,b){return b.p-a.p||b.t-a.t;});hall=hall.slice(0,12);store('hall',hall);}
  var c=$('du_t');if(c&&openW==='live'){var s=t>90?Math.ceil(t/60)+' min':Math.ceil(t)+' s';if(c.textContent!==s)c.textContent=s;}
  if(Room.free()&&X.turn()&&openW!=='live'&&X.tk!==D.g+D.n){X.tk=D.g+D.n;Room.bubble(_t('Ihr seid dran!'),_t(THEMA[D.q.p]||''),function(){Room.open('duell');},20000);}if(D.ph==='d'||D.ph==='z'&&D.k==='d')race();};

 // ----- Fahrer unterwegs: kurze Karte ueber der Strasse, Antwort nur per Stimme -----
 var dk='',dkT=0,tries=0,said='';
 function plain2(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\u0111/g,'dj').replace(/\u00df/g,'ss').replace(/[^a-z0-9 ]/g,' ').replace(/\b(lastwagen|laster|lkws)\b/g,'lkw').replace(/\s+/g,' ').trim();}
 function lev(a,b){var p=[],i,j;for(j=0;j<=b.length;j++)p[j]=j;for(i=1;i<=a.length;i++){var d=p[0];p[0]=i;for(j=1;j<=b.length;j++){var t=p[j];p[j]=Math.min(p[j]+1,p[j-1]+1,d+(a[i-1]===b[j-1]?0:1));d=t;}}return p[b.length];}
 X.hear={num:function(x){x=plain2(x);if(/zu weit|too far|previse|preterano/.test(x))return-1;var W2=[/\b(0|null|zero|nula)\b/,/\b(1|ein|eins|eine|one|jedan|jedna)\b/,/\b(2|zwei|zwo|two|too|to|dva|dve)\b/,/\b(3|drei|three|tri)\b/];for(var i=3;i>=0;i--)if(W2[i].test(x))return i;return null;},
  yes:function(x){x=plain2(x);return/\b(nein|ne|nee|no|nope)\b/.test(x)?false:/\b(ja|jo|klar|okay|ok|yes|yeah|da|naravno|vazi)\b/.test(x)?true:null;},
  city:function(x,l){x=plain2(x);if(!x)return-1;var b=-1,bd=3;l.forEach(function(n,i){n=plain2(n);if((' '+x+' ').indexOf(' '+n+' ')>=0||n.length>5&&x.length>4&&n.indexOf(x)===0){b=i;bd=-1;}else{var d=lev(x,n);if(d<bd&&d<=n.length/3){bd=d;b=i;}}});return b;},
  thing:function(x,l){x=' '+plain2(x)+' ';var G2=/^(auto|autos|mit|im|am|in|a|car|with|on|over|u|na|sa|autu|preko|things)$/;for(var i=0;i<l.length;i++){var ok=plain2(l[i]).split(/ (?:oder|or|ili) /).some(function(p){var w=p.split(' ').filter(function(q){return q&&!G2.test(q);});return w.length&&w.every(function(q){return x.indexOf(' '+q)>=0;});});if(ok)return i;}return-1;}};
 function dcard(a,b,cls){var e=$('dmap');if(e.dataset.k!==a+'|'+b+cls){e.dataset.k=a+'|'+b+cls;e.className=cls||'';e.textContent='';e.appendChild(el('small','',a));e.appendChild(el('b','',b));}vis('dmap',true);}
 // Was wird gerade gebraucht? [Ueberschrift, Text, Aktion, von selbst]
 function need(){var i=my(),q=D.q||{};if(i<0)return null;if(D.ph==='ask'&&i===1)return[D.by+' '+_t('fordert euch heraus:')+' '+_t(K[D.k].n),_t('Antippen zum Annehmen'),'ok'];
  if(D.k==='w'){if(D.ph==='t'&&i===D.n%2)return[_t('Du bist dran, sprich frei:'),_t(THEMA[q.p]||''),'rec'];if(D.ph==='r'&&i!==D.n%2)return[q.by?_t('Bewerte')+' '+q.by:_t('Bewerte'),_t('Sag eine Zahl von 0 bis 3'),function(x){var v=X.hear.num(x);if(v===null)return false;act({a:'r',v:v});return true;}];if(D.ph==='e')return[_t('Punkte'),'+'+(q.pts||0),null];}
  if(D.k==='k'){if(D.ph==='q')return[_t('Welche Stadt?'),String(q.c||''),function(x){var v=X.hear.city(x,q.o||[]);if(v<0)return false;act({a:'v',v:v});return true;}];if(D.ph==='e')return[String(q.c||''),String((q.o||[])[q.r]||''),null];}
  if(D.k==='b'&&D.ph==='b')return[_t('Safari')+'  '+bits(q.m[i]||0)+' : '+bits(q.m[1-i]||0),_t('Antippen und sagen, was du siehst'),function(x){if(!x)return false;var l=(q.i||[]).map(function(d){return _t(DING[d]||'');}),j=X.hear.thing(x,l);if(j<0){said=_t('Steht nicht auf der Liste');return true;}if((q.m[i]||0)>>j&1)said=_t('Schon abgehakt');else{act({a:'c',v:j});said='\u2713 '+l[j];}return true;},true];
  if(D.ph==='z'&&!q.off&&t2()<8)return[_t(K[D.k].n),_t(D.w===-1?_t('Unentschieden'):D.w===i?_t('Gewonnen!'):_t('Verloren')),null];return null;}
 function t2(){return(Date.now()-dkT)/1000;}
 function run2(n,auto){if(Room.recording())return;if(n[2]==='ok'){act({a:'ok'});return;}if(n[2]==='rec'){Room.start0(auto,auto?stopNow:null);return;}if(!n[2])return;var k=dk;Room.listen(function(x){if(k!==dk||!D)return;if(n[2](x))X.dn=n[3]?'':dk;else said=x?_t('Nicht erkannt:')+' '+x:_t('Nichts verstanden');X.saidT=Date.now()+2500;if(auto)Room.beep(true);},auto?stopNow:null);}
 // Darf das Mikrofon jetzt von selbst aufgehen? Erst Zusage, dann Lage auf der Strasse, dann Ruhe im Auto
 var calmT=0;
 function busyRoad(){var a=Car.motion().a;if(near1>.2||Math.abs(a)>1.5)return true;if(route&&!route.done&&route.off<40){var d=nextStep().at-route.pos;if(d>-15&&d<Math.max(90,showSpd*9))return true;}return $('camw').style.display==='flex';}
 function stopNow(){return near1>.3||Car.motion().a<-2.2||!D;}
 X.micOk=function(){if(!S.dhf||!D||D.ph==='ask'||hands(my())||Room.busy())return false;if(busyRoad()){calmT=0;return false;}calmT=calmT||Date.now();return Date.now()-calmT>900;};
 function drive(){if(!D||Room.free()||!Room.voice()||openW||plan||pip||near1>.25){if(!D)dk='';vis('dmap',false);return;}var k=D.g+D.ph+D.n;if(k!==dk){dk=k;dkT=Date.now();tries=0;said='';X.saidT=0;}
  var n=need();if(!n||X.dn===dk&&n[2]){vis('dmap',false);return;}var s=Room.recording()?_t('H\u00f6re zu \u2026'):said&&Date.now()<X.saidT?said:'';dcard(n[0],s||n[1],(Room.recording()?'rec':'')+(D.k==='k'&&D.ph==='q'&&!s?' big':''));$('dmap').onclick=function(ev){ev.stopPropagation();run2(n,false);};
  // Freisprechen: nur allein im Auto, erst nach dem Abspielen, hoechstens zwei Versuche
  if(n[2]&&n[2]!=='ok'&&!n[3]&&t2()>1.6&&tries<3&&Date.now()>(X.nextT||0)&&X.micOk()){tries++;X.nextT=Date.now()+3500;Room.beep();setTimeout(function(){if(dk===k&&near1<=.25)run2(n,true);},420);}}

 // ----- Ansicht -----
 function big(t,c){return el('p','du_big '+(c||''),t);}
 function head(w){var o=Room.cars(),i=my(),h=el('div','vs');[i<0?0:i,i<0?1:1-i].forEach(function(s,k){var id=s?D.B:D.A,c=o[id]||{a:'limo',col:'#d9dee3'},e=el('div',k?'r':'');e.appendChild(Room.mini(c,104,54,{th:k?-2.25:2.25}));e.appendChild(el('b','',D.k==='b'&&D.ph==='b'?String(bits(D.q.m[s]||0)):String(D.s[s]).replace('.',LANG==='en'?'.':',')));e.appendChild(el('span','',Room.carName(id)));h.appendChild(e);if(!k){var m=el('div','mid2');m.appendChild(el('i','',D.N?Math.min(D.N,D.n+1)+'/'+D.N:'vs'));var t=el('small');t.id='du_t';m.appendChild(t);h.appendChild(m);}});w.appendChild(h);}
 X.view=function(w){
  if(Crew.now()){Crew.view(w);return;}if(!D){home(w);return;}var i=my(),q=D.q||{};w.appendChild(el('h2','du_h',K[D.k].n));if(!Room.free()){w.appendChild(el('p','lead',Room.voice()?_t('Du spielst per Stimme mit. Schlie\u00df das Fenster, dann siehst du auf der Karte, wann du dran bist.'):_t('Als Fahrer kannst du erst im Stand mitspielen.')));return;}head(w);var o=el('div','duel');w.appendChild(o);
  function quit(t){var b=el('button','wide mid',t||_t('Duell abbrechen'));b.onclick=function(){if(!t&&b.dataset.s!=='1'){b.dataset.s='1';b.textContent=_t('Wirklich abbrechen?');return;}act({a:'no'});};w.appendChild(b);}
  if(D.ph==='ask'){if(i===1){o.appendChild(big(D.by+' '+_t('fordert euch heraus')));o.appendChild(el('p','src',K[D.k].d));var t=el('div','two'),a=el('button','prim',_t('Annehmen')),n=el('button','',_t('Lieber nicht'));a.id='du_ok';a.onclick=function(){act({a:'ok'});};n.onclick=function(){act({a:'no'});};t.appendChild(a);t.appendChild(n);o.appendChild(t);}else{o.appendChild(big(_t('Wartet auf eine Antwort \u2026')));quit();}return;}
  if(D.k==='w'){var mine=i===D.n%2;if(D.ph!=='z')o.appendChild(el('div','theme',THEMA[q.p]||''));
   if(D.ph==='t'){if(mine){o.appendChild(big(_t('Ihr seid dran')));o.appendChild(Room.ptt('big'));o.appendChild(el('p','src',_t('Einer spricht, h\u00f6chstens 10 Sekunden. Kreativ statt gemein: nichts \u00fcber Herkunft, Glauben, Geschlecht, Aussehen oder Krankheit.')));}else o.appendChild(big(_t('Das andere Auto denkt nach \u2026')));}
   if(D.ph==='r'||D.ph==='e'){o.appendChild(quote(q));}
   if(D.ph==='r'){if(!mine){o.appendChild(el('p','ask2',_t('Wie viel war das wert?')));var r=el('div','rate');[[0,_t('Lahm')],[1,_t('Naja')],[2,_t('Gut')],[3,_t('Autsch!')]].forEach(function(z){var b=el('button',myRate===z[0]?'on':'');b.appendChild(el('b','',String(z[0])));b.appendChild(el('span','',z[1]));b.disabled=myRate!==null&&myRate!==z[0];b.onclick=function(){if(myRate!==null)return;myRate=z[0];act({a:'r',v:z[0]});draw();};r.appendChild(b);});o.appendChild(r);var f=el('button','wide mid foul',_t('Zu weit, das ist nicht lustig'));f.disabled=myRate!==null;f.onclick=function(){if(myRate!==null)return;myRate=-1;act({a:'r',v:-1});draw();};o.appendChild(f);}
    else{o.appendChild(el('p','ask2',_t('Das andere Auto bewertet \u2026')));if(askTo&&askTo===q.vi&&!q.x){var fm=el('form'),inp=el('input'),b3=el('button','',_t('Fertig'));inp.id='du_x';inp.placeholder=_t('Spruch kurz eintippen (freiwillig)');inp.maxLength=200;inp.autocomplete='off';b3.type='submit';fm.appendChild(inp);fm.appendChild(b3);fm.onsubmit=function(e){e.preventDefault();var v=inp.value;askTo=null;inp.blur();Room.setText(q.vi,v);};o.appendChild(fm);}}}
   if(D.ph==='e'){o.appendChild(big('+'+(q.pts||0),q.pts?'pt':''));var y={s:_t('Sprachlos'),f:_t('Zu weit. Keine Punkte.'),o:_t('Aufgew\u00e4rmt! Den gab es schon.'),n:_t('Niemand hat bewertet')}[q.why];if(y)o.appendChild(el('p','ask2',y));}}
  if(D.k==='b'&&D.ph==='b'){var g=el('div','bingo');(q.i||[]).slice(0,9).forEach(function(d,j){var on=(q.m[i]||0)>>j&1,b=el('div',on?'on':'',DING[d]||'?');b.setAttribute('role','button');b.onclick=function(){act({a:'c',v:j});};g.appendChild(b);});o.appendChild(g);o.appendChild(el('p','src',_t('Nur antippen, was ihr wirklich gesehen habt. Drei in einer Reihe gewinnen. Ihr k\u00f6nnt das Fenster schlie\u00dfen, das Spiel l\u00e4uft weiter.')));}
  if(D.k==='k'&&(D.ph==='q'||D.ph==='e')){var pl=el('div','plate');pl.appendChild(el('i','',q.l?'SRB':'D'));pl.appendChild(el('b','',String(q.c||'').slice(0,4)));o.appendChild(pl);var op=el('div','opts');(q.o||[]).slice(0,4).forEach(function(n,j){var c=D.ph==='e'?j===q.r?'ok':j===myVote?'no':'':j===myVote?'on':'',b=el('button',c,String(n).slice(0,30));b.disabled=D.ph==='e'||myVote!==null;b.onclick=function(){if(myVote!==null)return;myVote=j;act({a:'v',v:j});draw();};op.appendChild(b);});o.appendChild(op);}
  if(D.k==='d'&&D.ph!=='z'){var tr=el('div','track');tr.id='du_tr';o.appendChild(tr);race();if(D.ph==='c')o.appendChild(big(_t('Gleich geht es los \u2026')));else{var b4=el('button','tapb',_t('Tippen!'));b4.addEventListener('pointerdown',function(e){e.preventDefault();if(D&&D.ph==='d'&&ms()>0){myTap++;b4.classList.toggle('x');}});o.appendChild(b4);}}
  if(D.ph==='z'){if(q.off){o.appendChild(big(q.off===2?_t('Keine Antwort'):_t('Abgebrochen')+(q.n?': '+q.n:'')));}else{o.appendChild(big(D.w===-1?_t('Unentschieden'):D.w===i?_t('Gewonnen!'):_t('Verloren'),D.w===i?'pt':''));}
   var z=el('button','wide prim mid',_t('Weiter'));z.onclick=function(){if(host){D.left=0;Room.send(Object.assign({t:'g'},D,{left:1}));}D=null;host=false;vKey='';draw();};o.appendChild(z);return;}
  quit();};
 function quote(q){var c=el('div','quote');c.appendChild(el('p','',q.x?'\u201e'+String(q.x).slice(0,240)+'\u201c':q.by?_t('Durchsage von')+' '+q.by:'\u2026'));if(q.x&&q.by)c.appendChild(el('small','',q.by));return c;}
 function race(){var t=$('du_tr');if(!t||!D)return;var o=Room.cars(),W3=t.clientWidth||300;if(!t.childNodes.length)[0,1].forEach(function(s){var l=el('div','lane'),c=o[s?D.B:D.A]||{a:'limo',col:'#d9dee3'};var m=Room.mini(c,86,46,{th:Math.PI/2+.0001,p:80,s:14.5});l.appendChild(m);t.appendChild(l);});
  var mx=Math.max(70,D.s[0],D.s[1]);[0,1].forEach(function(s){var v=D.s[s],l=t.childNodes[s];if(s===my()&&D.ph==='d')v=Math.max(v,myTap*.6);l.firstChild.style.transform='translateX('+(v/mx*(W3-92)).toFixed(0)+'px)';});}
 function home(w){var tb=el('div','seg');tb.id='du_seg';[['a',_t('Gegen ein anderes Auto')],['c',_t('Nur unser Auto')]].forEach(function(o){var b=el('button',(X.in||'a')===o[0]?'on':'',o[1]);b.onclick=function(){X.in=o[0];draw();};tb.appendChild(b);});w.appendChild(tb);if(X.in==='c'){Crew.home(w);return;}if(Adm.noDuel()||Adm.why('s')){w.appendChild(el('p','lead',Adm.why('s')||_t('Der Admin hat Duelle gesperrt.')));return;}if(!Room.free()){w.appendChild(el('p','lead',Room.voice()?_t('Starten kannst du ein Duell nur im Stand. Fordert euch jemand heraus, spielst du per Stimme mit.'):_t('Als Fahrer kannst du erst im Stand mitspielen. Deine Beifahrer k\u00f6nnen es jederzeit.')));return;}
  var o=Room.cars(),mine=Room.mine(),l=Object.keys(o).filter(function(k){return k!==mine&&o[k].m.length;});
  if(!mine){w.appendChild(el('p','lead',_t('Such dir zuerst oben ein Auto aus.')));return;}
  if(!l.length){w.appendChild(el('p','lead',_t('F\u00fcr ein Duell braucht ihr ein zweites Auto im Funk.')));w.appendChild(el('p','src',_t('In jedem Auto k\u00f6nnen mehrere Handys mitspielen. Jedes braucht Tailcrew, den Gruppencode und die Rolle Beifahrer.')));}
  if(l.length&&l.indexOf(X.sel)<0)X.sel=l[0];if(l.length){w.appendChild(el('h2','',_t('Gegen wen?')));var d=el('div','rides');l.forEach(function(k){var b=el('button','row0'+(k===X.sel?' on':''));b.appendChild(Room.mini(o[k],84,44));var s=el('span','',Room.carName(k));s.appendChild(el('small','',o[k].pl?o[k].m.map(function(m){return m.n;}).join(', '):o[k].vo?_t('Fahrer spielt per Stimme mit'):_t('Der Fahrer f\u00e4hrt gerade und kein Beifahrer ist dabei')));b.appendChild(s);b.onclick=function(){X.sel=k;draw();};d.appendChild(b);});w.appendChild(d);}
  w.appendChild(el('h2','',_t('Welches Spiel?')));var g=el('div','modes');Object.keys(K).forEach(function(k){var b=el('button','mode dm'),gi=el('div','gi'),c=el('div');gi.innerHTML='<svg class="ic" viewBox="0 0 24 24">'+K[k].i+'</svg>';b.id='du_'+k;b.appendChild(gi);c.appendChild(el('div','mh',K[k].n));c.appendChild(el('p','',K[k].d));b.appendChild(c);b.disabled=!l.length||!o[X.sel].pl&&(k==='d'||!o[X.sel].vo);b.onclick=function(){X.ask(X.sel,k);};g.appendChild(b);});w.appendChild(g);
  if(Room.role()==='f'){w.appendChild(el('h2','',_t('Wenn du f\u00e4hrst')));Room.dvBox(w);}
  w.appendChild(el('p','src',_t('Eure Bilanz:')+' '+wr.w+' '+_t('gewonnen')+', '+wr.l+' '+_t('verloren')+', '+wr.d+' '+_t('unentschieden')));
  if(hall.length){w.appendChild(el('h2','',_t('Ruhmeshalle')));hall.slice(0,8).forEach(function(h){var c=quote({x:h.x,by:h.n+'  \u00b7  '+h.p+' '+_t('Punkte')});w.appendChild(c);});w.appendChild(el('p','src',_t('Die besten Spr\u00fcche bleiben nur auf diesem Handy.')));}}
 return X;})();
// ---------- Spiele nur im eigenen Auto: mehrere Handys oder eins zum Herumgeben, auch ohne Gruppe und Internet ----------
window.Crew=(function(){
 var X={},C=null,dl=0,host=false,sent=0,heard=0,mine0=null,vote={},km0=null,vk='',done='',names=load('crewn',[]),used=[];
 var K={r:{n:_t('Roast-Runde'),d:_t('Reihum ein Spruch zu einem Thema, die anderen geben 0 bis 3 Punkte.'),min:2,i:'<path d="M12 21c-4 0-7-2.700-7-6.500C5 11 8 9 8.500 5c2.500 1 4 3 4 5 1-.5 1.500-1.500 1.500-2.500 3 2 5 4.500 5 7C19 18.300 16 21 12 21Z"/>'},
  e:{n:_t('Erkl\u00e4r\u2019s!'),d:_t('Eine Minute Begriffe erkl\u00e4ren, ohne die verbotenen W\u00f6rter. Auch der Fahrer r\u00e4t mit.'),min:2,i:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900V15h7v-1.100A6 6 0 0 0 12 3Z"/>'},
  w:{n:_t('Wer w\u00fcrde eher?'),d:_t('Acht Fragen, jeder zeigt auf einen Mitfahrer.'),min:3,i:'<circle cx="8" cy="8" r="3"/><circle cx="16.500" cy="9" r="2.500"/><path d="M2.500 19a5.500 5.500 0 0 1 11 0M15 14.500a4.500 4.500 0 0 1 6.500 4"/>'},
  m:{n:_t('Kilometer-Gef\u00fchl'),d:_t('Handy weg und sch\u00e4tzen: Wann ist genau ein Kilometer vorbei? Das GPS misst nach.'),min:1,i:'<path d="M4 17a8 8 0 1 1 16 0M12 17l4-5"/>'}};
 Object.keys(K).forEach(function(k){K[k].i=K[k].i.replace(/(\.\d)00/g,'$1');});
 var EHER=[_t('im Kreisverkehr drei Runden drehen'),_t('an der Tankstelle mit f\u00fcnf Snacks rauskommen'),_t('das Handy auf dem Autodach vergessen'),_t('bei einem Hupkonzert mitsingen'),_t('in den falschen Zug steigen'),_t('im Horrorfilm als Erster nachsehen'),_t('eine Woche ohne Handy schaffen'),_t('mit einem Navi streiten'),_t('eine Ente \u00fcber die Stra\u00dfe begleiten'),_t('im Stau Freunde finden'),_t('beim Camping im Auto schlafen'),_t('den eigenen Geburtstag vergessen'),_t('einen Oldtimer ohne Motor kaufen'),_t('im Restaurant das Essen der anderen aufessen'),_t('bei einer Quizshow gewinnen'),_t('in jedem Lied den Text falsch singen'),_t('den Autoschl\u00fcssel im K\u00fchlschrank finden'),_t('eine Rede auf einer Hochzeit retten')];
 var W={de:'Kreisverkehr:rund,Auto,fahren|Navi:Weg,GPS,Karte|Stau:Autobahn,stehen,warten|Tankstelle:Benzin,Auto,Diesel|Blinker:abbiegen,Licht,Auto|Anhalter:Daumen,mitnehmen,Stra\u00dfe|Parkscheibe:Uhr,parken,blau|Hupe:laut,Auto,Lenkrad|Fahrrad:Rad,treten,Helm|Zebra:Pferd,Streifen,Tier|Pizza:Italien,K\u00e4se,Teig|Regenschirm:nass,Wetter,aufspannen|Zahnarzt:Mund,bohren,Praxis|Kaugummi:kauen,Blase,Mund|Vulkan:Lava,Berg,hei\u00df|Toaster:Brot,K\u00fcche,hei\u00df|Schneemann:Winter,Karotte,bauen|Achterbahn:Freizeitpark,schnell,Looping|Wecker:morgens,klingeln,schlafen|Pinguin:Eis,Vogel,schwarz|Selfie:Handy,Foto,selbst|Sauna:schwitzen,hei\u00df,nackt|Flohmarkt:kaufen,alt,Stand|Dinosaurier:ausgestorben,gro\u00df,Tier|Kaffee:trinken,Tasse,wach|Leuchtturm:Meer,Licht,Schiff|Fu\u00dfball:Tor,Ball,Spiel|Zelt:Camping,schlafen,drau\u00dfen|Spinat:gr\u00fcn,Popeye,Gem\u00fcse|Astronaut:Weltall,Rakete,Mond|Karaoke:singen,Lied,Mikrofon|Rolltreppe:hoch,Kaufhaus,Stufen|Br\u00fccke:Fluss,\u00fcber,bauen|Nudeln:kochen,Italien,Wasser|Friseur:Haare,schneiden,Schere|Taschenlampe:dunkel,Licht,Batterie',
  en:'Roundabout:circle,car,drive|Sat nav:route,GPS,map|Traffic jam:motorway,wait,cars|Petrol station:fuel,car,diesel|Indicator:turn,light,car|Hitchhiker:thumb,lift,road|Horn:loud,car,wheel|Bicycle:wheel,pedal,helmet|Zebra:horse,stripes,animal|Pizza:Italy,cheese,dough|Umbrella:wet,rain,open|Dentist:teeth,drill,mouth|Chewing gum:chew,bubble,mouth|Volcano:lava,mountain,hot|Toaster:bread,kitchen,hot|Snowman:winter,carrot,build|Roller coaster:theme park,fast,loop|Alarm clock:morning,ring,sleep|Penguin:ice,bird,black|Selfie:phone,photo,yourself|Sauna:sweat,hot,naked|Flea market:buy,old,stall|Dinosaur:extinct,big,animal|Coffee:drink,cup,awake|Lighthouse:sea,light,ship|Football:goal,ball,game|Tent:camping,sleep,outside|Spinach:green,Popeye,vegetable|Astronaut:space,rocket,moon|Karaoke:sing,song,microphone|Escalator:up,shop,stairs|Bridge:river,over,build|Pasta:cook,Italy,water|Hairdresser:hair,cut,scissors|Torch:dark,light,battery',
  sr:'Kru\u017eni tok:krug,auto,voziti|Navigacija:put,GPS,mapa|Gu\u017eva:auto-put,stajati,\u010dekati|Pumpa:gorivo,auto,dizel|\u017dmigavac:skretanje,svetlo,auto|Autostoper:palac,povesti,put|Sirena:glasno,auto,volan|Bicikl:to\u010dak,pedala,kaciga|Zebra:konj,pruge,\u017eivotinja|Pica:Italija,sir,testo|Ki\u0161obran:mokro,ki\u0161a,otvoriti|Zubar:zubi,bu\u0161ilica,usta|\u017dvaka:\u017evakati,balon,usta|Vulkan:lava,planina,vru\u0107e|Toster:hleb,kuhinja,vru\u0107e|Sne\u0161ko:zima,\u0161argarepa,praviti|Rolerkoster:park,brzo,petlja|Budilnik:jutro,zvoniti,spavati|Pingvin:led,ptica,crno|Selfi:telefon,slika,sam|Sauna:znoj,vru\u0107e,golo|Buvljak:kupiti,staro,tezga|Dinosaurus:izumro,veliko,\u017eivotinja|Kafa:piti,\u0161olja,budan|Svetionik:more,svetlo,brod|Fudbal:gol,lopta,utakmica|\u0160ator:kampovanje,spavati,napolju|Spana\u0107:zeleno,Popaj,povr\u0107e|Astronaut:svemir,raketa,mesec|Karaoke:pevati,pesma,mikrofon|Pokretne stepenice:gore,tr\u017eni centar,stepenik|Most:reka,preko,graditi|\u0106evapi:meso,ro\u0161tilj,luk|Frizer:kosa,\u0161i\u0161anje,makaze|Baterijska lampa:mrak,svetlo,baterija'};
 function me(){return Room.me()||'ich';}function ms(){return Math.max(0,(dl-Date.now())/1000);}function rnd(n){return Math.floor(Math.random()*n);}
 function car(){return Room.on()&&Room.mine()?(Room.cars()[Room.mine()]||{m:[]}).m:[];}
 function single(){return car().filter(function(m){return m.pl;}).length<2;}
 X.now=function(){return C;};
 X.chip=function(){if(!C||C.ph==='z')return null;var q=C.q||{},p=q.p?nm(q.p):'',me1=C.one||q.p===me();return{n:_t(K[C.k].n),s:C.ph==='t'?p+' '+_t('ist dran'):C.ph==='r'||C.ph==='v'?_t(mine0===null?_t('Deine Stimme fehlt noch'):_t('Wartet auf die anderen')):C.ph==='w'||C.ph==='x'?p+' '+_t('erkl\u00e4rt'):C.ph==='go'?_t('Die Messung l\u00e4uft'):_t('L\u00e4uft'),hot:!C.one&&(C.ph==='r'&&!me1||C.ph==='v')&&mine0===null,i:K[C.k].i};};
 function keep(){store('crewh',host&&C&&C.ph!=='z'?{C:C,dl:dl,t:Date.now(),me:me()}:null);}
 var tried=false;function wake(){if(tried||C||!window.G)return;var o=load('crewh',null);if(!o||!o.C){tried=true;return;}if(!o.C.one&&!Room.on())return;tried=true;if(Date.now()-o.t>(o.C.one?3*36e5:15e4)||!o.C.one&&o.me!==me())return;C=o.C;host=true;dl=Math.max(o.dl,Date.now()+8000);vk='';fresh2();redraw();}
 function redraw(){if(openW==='games')G.view();else Room.redraw(true);}
 function push(){if(!C)return;if(!C.one){C.left=Math.round(ms()*10)/10;sent=Date.now();Room.send(Object.assign({t:'c',car:Room.mine()},C));}keep();fresh2();redraw();}
 function fresh2(){var k=C?C.g+C.ph+C.i:'';if(k!==vk){vk=k;mine0=null;if(C&&C.ph==='go')km0=null;if(C&&C.ph==='z'&&done!==C.g){done=C.g;if(!C.one&&window.G){var b=best(),i=C.s[me()];if(i!==undefined)G.duel(b.indexOf(me())>=0?30:10);}}}}
 function ph(p,sec,q){C.ph=p;dl=Date.now()+sec*1000;if(q)C.q=q;vote={};push();}
 function best(){var m=-1,o=[];C.pl.forEach(function(p){var v=C.s[p.id]||0;if(v>m){m=v;o=[p.id];}else if(v===m)o.push(p.id);});return o;}
 function nm(id){var p=C.pl.filter(function(q){return q.id===id;})[0];return p?p.n:'?';}
 function start(k){var one=single(),pl=one?names.map(function(n,i){return{id:'p'+i,n:n};}):car().map(function(m){return{id:m.id,n:m.n,d:m.pl?0:1};});if(k==='m'&&one)pl=[{id:me(),n:_t('Ihr')}];if(k==='m')pl=pl.filter(function(p){return!p.d;});if(pl.length<K[k].min)return;host=true;C={g:Math.random().toString(36).slice(2,9),k:k,one:one?1:0,pl:pl,i:0,s:{},q:{},N:k==='r'?pl.length*2:k==='e'?pl.filter(function(p){return!p.d;}).length:k==='w'?8:1};pl.forEach(function(p){C.s[p.id]=0;});if(k==='e'){C.or=pl.filter(function(p){return!p.d;}).map(function(p){return p.id;});}turn();}
 function turn(){if(C.i>=C.N){ph('z',3600);return;}if(C.k==='r')ph('t',3600,{p:C.pl[C.i%C.pl.length].id,x:rnd(24)});else if(C.k==='e')ph('w',3600,{p:C.or[C.i],n:0});else if(C.k==='w'){var f;do{f=rnd(EHER.length);}while(used.indexOf(f)>=0&&used.length<EHER.length);used.push(f);if(used.length>=EHER.length)used=[];ph('v',C.one?3600:25,{x:f});}else ph('go',3600,{});}
 function word(){var l=(W[LANG]||W.en).split('|'),i;C.uw=C.uw||[];if(C.uw.length>=l.length)C.uw=[];do{i=rnd(l.length);}while(C.uw.indexOf(i)>=0);C.uw.push(i);return i;}
 function raters(){return C.one?1:Math.max(1,C.pl.filter(function(p){return p.id!==C.q.p&&!p.d;}).length);}
 function input(id,v){if(!host||!C||v.g!==C.g)return;if(v.a==='quit'){ph('z',3600);C.off=1;push();return;}
  if(v.i!==C.i)return;var n=Object.keys(vote).length;
  if(v.a==='said'&&C.ph==='t')ph('r',C.one?3600:25);
  else if(v.a==='rate'&&C.ph==='r'){vote[id]=Math.max(0,Math.min(3,+v.v||0));if(Object.keys(vote).length>=raters())rated();}
  else if(v.a==='begin'&&C.ph==='w')ph('x',60,{p:C.q.p,n:0,w:word()});
  else if((v.a==='ok'||v.a==='skip')&&C.ph==='x'&&v.w===C.q.w){if(v.a==='ok'){C.q.n++;C.s[C.q.p]++;}C.q.w=word();push();}
  else if(v.a==='who'&&C.ph==='v'&&C.pl.some(function(p){return p.id===v.v;})){vote[id]=v.v;var need=C.one?1:C.pl.filter(function(p){return!p.d;}).length;if(Object.keys(vote).length>=need)who();}
  else if(v.a==='km'&&C.ph==='go'){var d=Math.max(0,Math.min(99999,+v.v||0));C.q.r=C.q.r||{};if(C.q.r[id]===undefined){C.q.r[id]=Math.round(d);C.s[id]=Math.max(0,Math.round(100-Math.abs(d-1000)/10));if(Object.keys(C.q.r).length>=C.pl.length){C.i++;ph('z',3600);}else push();}}
  else if(v.a==='next'&&C.ph==='e'){C.i++;turn();}}
 function rated(){var l=Object.keys(vote).map(function(k){return vote[k];}),p=l.length?Math.round(l.reduce(function(a,b){return a+b;},0)/l.length):0;C.s[C.q.p]+=p;ph('e',4,Object.assign({},C.q,{pts:p}));}
 function who(){var c={};Object.keys(vote).forEach(function(k){c[vote[k]]=(c[vote[k]]||0)+1;});var m=0,o=[];Object.keys(c).forEach(function(k){if(c[k]>m){m=c[k];o=[k];}else if(c[k]===m)o.push(k);});o.forEach(function(k){C.s[k]++;});ph('e',4,Object.assign({},C.q,{who:o}));}
 function act(o){if(!C)return;o.g=C.g;o.i=C.i;if(host)input(me(),o);else Room.send(Object.assign({t:'ci',car:Room.mine()},o));}
 X.got=function(id,v){if(v.car!==Room.mine()||!Room.mine())return;if(v.t==='ci'){input(id,v);return;}if(host&&C&&C.ph!=='z')return;if(typeof v.g!=='string'||v.g.length>10||!K[v.k]||!Array.isArray(v.pl)||v.pl.length>9||!v.s||!v.q)return;var isNew=!C||C.g!==v.g;host=false;C={g:v.g,k:v.k,ph:String(v.ph).slice(0,3),i:+v.i||0,N:+v.N||1,s:v.s,q:v.q,off:v.off,pl:v.pl.map(function(p){return{id:String(p.id),n:String(p.n).slice(0,16),d:p.d};})};dl=Date.now()+Math.min(3600,+v.left||0)*1000;heard=Date.now();if(isNew&&C.ph!=='z'&&Room.free()&&!openW)Room.bubble(_t('Im Auto geht es los:'),_t(K[C.k].n),function(){Room.open('duell');},15000);fresh2();redraw();};
 // Strecke fuer das Kilometer-Gefuehl misst jedes Handy selbst
 X.fix=function(x,y,v,acc){if(!C||C.ph!=='go'||C.k!=='m'||acc>30)return;var t=Date.now();if(!km0){km0={d:0,x:x,y:y,t:t};return;}var d=dist(km0.x,km0.y,x,y);if(t-km0.t>15000||d>400){km0={d:-1,x:x,y:y,t:t};return;}if(km0.d<0)return;if(v>1){km0.d+=d;km0.x=x;km0.y=y;}km0.t=t;};
 X.tick=function(){wake();if(!C)return;var now=Date.now();if(host){if(!C.one&&now-sent>4000&&C.ph!=='z')push2();if(ms()<=0){if(C.ph==='r')rated();else if(C.ph==='e'){C.i++;turn();}else if(C.ph==='x'){C.i++;ph('p',4,C.q);}else if(C.ph==='p')turn();else if(C.ph==='v')who();else if(C.ph==='t'||C.ph==='w'||C.ph==='go')ph('z',3600);}}
  else if(C.ph!=='z'&&now-heard>16000){C=null;redraw();return;}
  var e=$('cr_t');if(e){var s=ms()<900?Math.ceil(ms())+' s':'';if(e.textContent!==s)e.textContent=s;}};
 function push2(){C.left=Math.round(ms()*10)/10;sent=Date.now();Room.send(Object.assign({t:'c',car:Room.mine()},C));}

 // ----- Ansicht -----
 function big(t,c){return el('p','du_big '+(c||''),t);}
 function btn(w,t,c,f){var b=el('button',c||'wide mid',t);b.onclick=f;w.appendChild(b);return b;}
 X.home=function(w){var one=single();if(!Room.free()){w.appendChild(el('p','lead',_t('Beim Fahren spielst du einfach mit der Stimme mit. Starten muss ein Beifahrer.')));return;}
  if(one){w.appendChild(el('h2','',_t('Wer spielt mit?')));var ch=el('div','chips crn');names.forEach(function(n,i){var b=el('button','on',n+'  \u00d7');b.onclick=function(){names.splice(i,1);store('crewn',names);redraw();};ch.appendChild(b);});if(names.length)w.appendChild(ch);var f=el('form'),i=el('input'),b2=el('button','',_t('Dazu'));i.id='cr_n';i.placeholder=_t('Name');i.maxLength=12;i.autocomplete='off';b2.type='submit';f.appendChild(i);f.appendChild(b2);f.onsubmit=function(e){e.preventDefault();var v=i.value.trim().slice(0,12);if(v&&names.length<8&&names.indexOf(v)<0){names.push(v);store('crewn',names);}i.blur();redraw();};w.appendChild(f);w.appendChild(el('p','src',_t('Ein Handy reicht, ihr gebt es herum. Sind mehrere Handys eures Autos im Funk, spielt jeder auf seinem eigenen.')));}
  else w.appendChild(el('p','lead',_t('Es spielen mit:')+' '+car().map(function(m){return m.n;}).join(', ')));
  var g=el('div','modes'),n=one?names.length:car().length;Object.keys(K).forEach(function(k){var b=el('button','mode dm'),gi=el('div','gi'),c=el('div');gi.innerHTML='<svg class="ic" viewBox="0 0 24 24">'+K[k].i+'</svg>';b.id='cr_'+k;b.appendChild(gi);c.appendChild(el('div','mh',K[k].n));c.appendChild(el('p','',K[k].d));if(n<K[k].min)c.appendChild(el('p','warnp',_t('Ab Mitspielern:')+' '+K[k].min));b.appendChild(c);b.disabled=n<K[k].min;b.onclick=function(){start(k);};g.appendChild(b);});w.appendChild(g);w.appendChild(el('p','src',_t('Der Fahrer schaut nie auf das Handy, er redet nur mit.')));};
 function board(w){var d=el('div','crs');C.pl.slice().sort(function(a,b){return(C.s[b.id]||0)-(C.s[a.id]||0);}).forEach(function(p){var e=el('div');e.appendChild(el('span','',p.n));e.appendChild(el('b','',String(C.s[p.id]||0)));d.appendChild(e);});w.appendChild(d);}
 X.view=function(w){var q=C.q||{},one=C.one,isP=one||q.p===me();var h=el('h2','du_h',K[C.k].n+(C.N>1&&C.ph!=='z'?'  '+Math.min(C.N,C.i+1)+'/'+C.N:''));var t=el('em');t.id='cr_t';h.appendChild(t);w.appendChild(h);var o=el('div','duel');w.appendChild(o);
  if(!Room.free()){o.appendChild(el('p','lead',_t('Beim Fahren spielst du einfach mit der Stimme mit.')));return;}
  if(C.ph==='t'){o.appendChild(big(nm(q.p)+' '+_t('ist dran')));o.appendChild(el('div','theme',window.Duel?Duel.theme(q.x):''));o.appendChild(el('p','ask2',_t('Laut sagen, das Handy wird nicht gebraucht.')));btn(o,_t('Spruch ist raus'),'wide prim mid',function(){act({a:'said'});}).id='cr_said';}
  if(C.ph==='r'){if(!one&&q.p===me())o.appendChild(big(_t('Die anderen bewerten \u2026')));else{o.appendChild(big(_t('Wie gut war')+' '+nm(q.p)+'?'));var r=el('div','rate');[_t('Lahm'),_t('Naja'),_t('Gut'),_t('Autsch!')].forEach(function(z,i){var b=el('button',mine0===i?'on':'');b.appendChild(el('b','',String(i)));b.appendChild(el('span','',z));b.disabled=mine0!==null&&mine0!==i;b.onclick=function(){if(mine0!==null)return;mine0=i;act({a:'rate',v:i});redraw();};r.appendChild(b);});o.appendChild(r);}}
  if(C.ph==='w'){o.appendChild(big(one?_t('Gib das Handy an')+' '+nm(q.p):isP?_t('Du erkl\u00e4rst'):nm(q.p)+' '+_t('erkl\u00e4rt gleich, ratet laut mit')));if(isP)btn(o,_t('Los'),'wide prim mid',function(){act({a:'begin'});}).id='cr_go';}
  if(C.ph==='x'){if(isP){var l=(W[LANG]||W.en).split('|')[q.w]||'?:',a=l.split(':'),c=el('div','taboo');c.appendChild(el('b','',a[0]));(a[1]||'').split(',').forEach(function(x){c.appendChild(el('span','',x));});o.appendChild(c);var two=el('div','two'),s1=el('button','',_t('Weiter')),ok=el('button','prim',_t('Erraten'));ok.id='cr_ok';ok.onclick=function(){act({a:'ok',w:q.w});};s1.onclick=function(){act({a:'skip',w:q.w});};two.appendChild(s1);two.appendChild(ok);o.appendChild(two);}else o.appendChild(big(nm(q.p)+' '+_t('erkl\u00e4rt, ratet laut!')));o.appendChild(big(String(q.n||0),'pt'));}
  if(C.ph==='p')o.appendChild(big(nm(q.p)+': '+(q.n||0)+' '+_t('erraten'),'pt'));
  if(C.ph==='v'){o.appendChild(el('div','theme',_t('Wer w\u00fcrde eher')+' '+_t(EHER[q.x]||'')+'?'));o.appendChild(el('p','ask2',one?_t('Auf drei zeigen alle. Wer bekam die meisten Finger?'):_t('Tippt auf eine Person')));var op=el('div','opts');C.pl.forEach(function(p){var b=el('button',mine0===p.id?'on':'',p.n);b.disabled=mine0!==null;b.onclick=function(){if(mine0!==null)return;mine0=p.id;act({a:'who',v:p.id});redraw();};op.appendChild(b);});o.appendChild(op);}
  if(C.ph==='e'){if(C.k==='r')o.appendChild(big(nm(q.p)+'  +'+q.pts,'pt'));else o.appendChild(big((q.who||[]).map(nm).join(', '),'pt'));btn(o,_t('Weiter'),'wide mid',function(){act({a:'next'});}).id='cr_next';}
  if(C.ph==='go'){var mk=(q.r||{})[me()];if(mk===undefined){o.appendChild(big(_t('Die Messung l\u00e4uft. Kein Blick auf den Tacho!')));o.appendChild(el('p','ask2',car0()));var b3=btn(o,_t('Jetzt ist es ein Kilometer!'),'tapb kmb',function(){if(!km0||km0.d<150){G.say(_t('Erst losfahren, dann sch\u00e4tzen'));b3.textContent=_t('Noch zu fr\u00fch');return;}act({a:'km',v:km0.d});});b3.id='cr_km';}else o.appendChild(big(_t('Es waren')+' '+mk+' m','pt'));}
  if(C.ph==='z'){if(C.off)o.appendChild(big(_t('Abgebrochen')));else if(C.k==='m')C.pl.forEach(function(p){o.appendChild(big((C.one?'':p.n+': ')+((q.r||{})[p.id]||0)+' m','pt'));});else o.appendChild(big(best().map(nm).join(', ')+' '+_t(best().length>1?_t('gewinnen!'):_t('gewinnt!')),'pt'));if(C.k!=='m')board(o);var tw=el('div','two'),n1=el('button','prim',_t('Nochmal')),n2=el('button','',_t('Fertig'));var k=C.k;n1.onclick=function(){C=null;start(k);};n2.onclick=function(){C=null;host=false;redraw();};n2.id='cr_end';tw.appendChild(n1);tw.appendChild(n2);o.appendChild(tw);return;}
  if(C.k!=='m'&&C.k!=='w')board(w);var qb=btn(w,_t('Spiel abbrechen'),'wide mid',function(){if(qb.dataset.s!=='1'){qb.dataset.s='1';qb.textContent=_t('Wirklich abbrechen?');return;}act({a:'quit'});});qb.id='cr_quit';};
 function car0(){return window.car===undefined&&!fix?_t('Daf\u00fcr braucht dieses Handy GPS.'):'';}
 return X;})();
// ---------- Praktisches: Treffpunkt, Gefahren, Notfall, Parkplatz, Pause, Fahrtenbuch ----------
window.Extra=(function(){
 var X={},H=[],M=null,E={},parkAt=0,cont=load('cont',null),pauseT=0,box=null,warned={};
 var HZ={stau:[_t('Stau'),'#ff4438'],unfall:[_t('Unfall'),'#ff4438'],panne:[_t('Panne'),'#ffb020'],glatt:[_t('Gl\u00e4tte'),'#7cc8ff'],tier:[_t('Tiere'),'#ffb020'],ding:[_t('Hindernis'),'#ffb020']};
 function n5(v){return+(+v).toFixed(5);}
 function okPos(a,o){return typeof a==='number'&&typeof o==='number'&&Math.abs(a)<85&&Math.abs(o)<=180;}
 function txt1(v,n){return String(v||'').replace(/[\u0000-\u001f]/g,' ').trim().slice(0,n);}
 // Nachrichten mit Ort: z Treffpunkt, h Gefahr, s Notruf an die Gruppe
 X.msg=function(e,v){var age=Date.now()-e.at,p=v.z||v.h||v.s;if(!Array.isArray(p))return;if(v.z&&okPos(p[0],p[1])){e.z={lat:p[0],lon:p[1],n:txt1(p[2],60)||_t('Treffpunkt')};if(age<12*36e5&&(!M||e.at>=M.at))M={lat:p[0],lon:p[1],n:e.z.n,by:e.n,at:e.at,id:e.id};}
  else if(v.s&&okPos(p[0],p[1])){e.z={lat:p[0],lon:p[1],n:_t('Hilfe f\u00fcr')+' '+e.n};e.sos=true;}
  else if(v.h&&okPos(p[1],p[2])&&HZ[p[0]]&&age<45*6e4&&!H.some(function(q){return q.id===e.id;})){H.push({id:e.id,k:p[0],x:lx(p[2]),y:ly(p[1]),at:e.at,n:e.n,own:e.own});}};
 X.meet=function(){return M&&Date.now()-M.at<12*36e5&&!Adm.gone(M.id)?M:null;};
 // Ankunft am Treffpunkt teilt nur, wer dorthin unterwegs ist
 X.eta=function(){var m=X.meet();if(!m||!route||route.done||!S.goal||demo||dist(lx(m.lon),ly(m.lat),lx(S.goal.lon),ly(S.goal.lat))>150)return 0;return Math.round((Date.now()/1000+secLeft(route))/60);};
 X.setEta=function(id,n,v){v=+v||0;if(v>Date.now()/6e4-5&&v<Date.now()/6e4+3000)E[id]={n:n,m:v};else delete E[id];};
 X.share=function(o){var id=Room.post({x:_t('Treffpunkt:')+' '+o.n,z:[n5(o.lat),n5(o.lon),o.n]});G.say(id?_t('Treffpunkt an die Gruppe gesendet'):_t('Nicht gesendet. Keine Verbindung.'));};
 X.hazard=function(k){if(!fix||demo||!HZ[k])return_t('Erst GPS n\u00f6tig');if(Date.now()-(X.hT||0)<20000)return_t('Bitte kurz warten');var st=streetAt(fix.x,fix.y,60),id=Room.post({x:_t(HZ[k][0])+(st?', '+st:''),h:[k,n5(latOf(fix.y)),n5(lonOf(fix.x))]});if(!id)return_t('Nicht gesendet. Keine Verbindung.');X.hT=Date.now();return'';};
 X.meetBox=function(w){var m=X.meet();if(!m)return;var b=el('div','quote ann');b.appendChild(el('small','',_t('Treffpunkt von')+' '+m.by));b.appendChild(el('p','',m.n));var l=Object.keys(E).map(function(k){return E[k];}),own=X.eta();if(own)l.push({n:G.me().nick,m:own});l.sort(function(a,c){return a.m-c.m;});l.forEach(function(q){var d=new Date(q.m*6e4),r=el('div','etar');r.appendChild(el('span','',q.n));r.appendChild(el('b','',('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)));b.appendChild(r);});var g=el('button','wide prim mid',_t('Route dorthin'));g.id='x_meet';g.style.margin='12px 0 0';g.onclick=function(){hide();setTimeout(function(){pick({n:m.n,a:'',lat:m.lat,lon:m.lon});},260);};b.appendChild(g);w.appendChild(b);};
 // Fenster "Verkehr": Gefahr melden
 X.hazBox=function(){var w=$('t_haz');w.textContent='';if(!Room.on())return;w.appendChild(el('h2','',_t('Der Gruppe eine Gefahr melden')));var g=el('div','hz');Object.keys(HZ).forEach(function(k){var b=el('button','',HZ[k][0]);b.style.setProperty('--hc',HZ[k][1]);b.onclick=function(){var e=X.hazard(k);b.textContent=_t(e||_t('Gemeldet'));if(!e)setTimeout(hide,500);else setTimeout(X.hazBox,2500);};g.appendChild(b);});w.appendChild(g);w.appendChild(el('p','src',_t('Gemeldet wird die Stelle, an der du gerade bist. Nach 45 Minuten verschwindet sie.')));};
 // Punkte auf der Karte
 function pin2(id,cls,t){if(!box)box=$('pts');var e=$('x_'+id);if(!e){e=el('button','xp '+cls);e.id='x_'+id;e.appendChild(el('i'));e.appendChild(el('span','',t));box.appendChild(e);}return e;}
 X.frame=function(){var now=Date.now(),L=[],m=X.meet();H=H.filter(function(h){return now-h.at<45*6e4&&!Adm.gone(h.id);});if(m)L.push({id:'meet',cls:'mt',t:m.n,x:lx(m.lon),y:ly(m.lat),c:'#4fe0c0',f:function(){card({t:m.n,s:_t('Treffpunkt von')+' '+m.by,n:m.n,a:'',lat:m.lat,lon:m.lon});}});H.forEach(function(h){L.push({id:h.id.slice(0,12),cls:'hz1',t:_t(HZ[h.k][0]),x:h.x,y:h.y,c:HZ[h.k][1],f:function(){card({t:_t(HZ[h.k][0]),s:_t('Gemeldet von')+' '+h.n+', '+_t('vor')+' '+Math.max(1,Math.round((Date.now()-h.at)/6e4))+' min'});}});});
  if(!L.length&&!box)return;var keep={};L.forEach(function(q){var e=pin2(q.id,q.cls,q.t);keep['x_'+q.id]=1;e.onclick=function(ev){ev.stopPropagation();q.f();};e.style.setProperty('--hc',q.c);var d=dist(q.x,q.y,car.x,car.y),p=free||plan||d<9000?map.project([lonOf(q.x),latOf(q.y)]):{x:-99,y:-99},on=p.x>-20&&p.y>-20&&p.x<W+20&&p.y<H0()+20&&(free||plan||d<9000);var v=on?'':'none';if(e.style.display!==v)e.style.display=v;if(on)e.style.transform='translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px)';});[].slice.call(box.children).forEach(function(e){if(!keep[e.id])e.remove();});};
 function H0(){return $('mapv').clientHeight;}
 // Eigenes Auto wiederfinden: letzte Stelle, an der gefahren wurde
 X.park=function(){return load('park',null);};
 X.tick=function(){var now=Date.now();if(Room.role()==='f'&&fix&&!demo&&performance.now()-fix.t<4000){if(spd>3){if(now-parkAt>12000){parkAt=now;store('park',{lat:n5(latOf(fix.y)),lon:n5(lonOf(fix.x)),t:now,n:streetAt(fix.x,fix.y,60)||''});}
    if(!cont||now-cont.last>15*6e4)cont={t0:now,last:now};cont.last=now;if(now-(X.cs||0)>3e4){X.cs=now;store('cont',cont);}
    if(cont.last-cont.t0>2*36e5&&now-pauseT>30*6e4){pauseT=now;Room.bubble(_t('Zeit f\u00fcr eine Pause'),_t('Du f\u00e4hrst seit \u00fcber zwei Stunden. Antippen zeigt Parkpl\u00e4tze.'),function(){goalWin();nearby(CATS[1]);},15000);}
    H.forEach(function(h){if(h.own||warned[h.id])return;var d=dist(h.x,h.y,fix.x,fix.y);if(d>900||d<30)return;var a=Math.abs(angle(Math.atan2(h.x-fix.x,-(h.y-fix.y))-hdT));if(a<.6){warned[h.id]=1;Room.bubble(_t(HZ[h.k][0])+' '+_t('in')+' '+km(d),_t('Gemeldet von')+' '+h.n,null,8000);}});}
   else if(parkAt&&spd<.6&&now-parkAt>20000&&now-parkAt<40000){parkAt=0;store('park',{lat:n5(latOf(fix.y)),lon:n5(lonOf(fix.x)),t:now,n:streetAt(fix.x,fix.y,60)||''});}}};
 X.parkRow=function(w){var p=X.park();if(!p||Room.role()!=='f'||spd>3||Date.now()-p.t<18e4&&car&&dist(lx(p.lon),ly(p.lat),car.x,car.y)<60)return;var b=el('button','hw');b.id='x_park';b.style.width='100%';b.style.marginTop='10px';b.appendChild(ico('parken'));var s=el('span','tx');s.appendChild(el('b','',_t('Mein geparktes Auto')));var h=Math.round((Date.now()-p.t)/6e4);s.appendChild(el('small','',[p.n,car?km(dist(lx(p.lon),ly(p.lat),car.x,car.y)):'',_t('seit')+' '+(h<90?h+' min':Math.round(h/60)+' h')].filter(Boolean).join('  \u00b7  ')));b.appendChild(s);b.onclick=function(){hide();setTimeout(function(){fit(Math.min(lx(p.lon),car.x)-150/mpt(car.y),Math.min(ly(p.lat),car.y)-150/mpt(car.y),Math.max(lx(p.lon),car.x)+150/mpt(car.y),Math.max(ly(p.lat),car.y)+150/mpt(car.y));card({t:_t('Mein geparktes Auto'),s:p.n,n:_t('Mein geparktes Auto'),a:'',lat:p.lat,lon:p.lon});},260);};w.appendChild(b);};
 // Notfall
 X.sos=function(){show('sos');sosV('');};
 function sosV(msg){var w=$('sos_b');w.textContent='';var rs=inRS(),L=rs?[['194',_t('Rettungsdienst')],['193',_t('Feuerwehr')],['192',_t('Polizei')]]:[['112',_t('Notruf 112')]];var pos=car&&fix?[streetAt(car.x,car.y,80),townAt(car.x,car.y)].filter(Boolean).join(', '):'';w.appendChild(el('p','lead',pos?_t('Du bist hier:')+' '+pos:_t('Dein Standort ist noch nicht bekannt.')));if(fix){var c=el('div','code');c.appendChild(el('span','',_t('Koordinaten')));var v=latOf(fix.y).toFixed(5)+', '+lonOf(fix.x).toFixed(5);c.appendChild(el('b','',v));var cp=el('button','',_t('Kopieren'));cp.onclick=function(){G.copy(v);cp.textContent=_t('Kopiert');};c.appendChild(cp);c.style.margin='0 0 14px';w.appendChild(c);}
  L.forEach(function(l){var a=el('a','wide call',_t(l[1])+(rs?'  '+l[0]:'')+' '+_t('anrufen'));a.href='tel:'+l[0];w.appendChild(a);});
  if(Room.on()&&fix&&!demo){var b=el('button','wide mid',_t('Gruppe um Hilfe bitten, mit Standort'));b.id='x_help';b.onclick=function(){if(b.dataset.s!=='1'){b.dataset.s='1';b.textContent=_t('Standort jetzt wirklich senden?');return;}var id=Room.post({x:_t('Ich brauche Hilfe!')+(pos?' '+pos:''),s:[n5(latOf(fix.y)),n5(lonOf(fix.x))]},true);sosV(id?_t('Gesendet. Deine Gruppe sieht, wo du bist.'):_t('Nicht gesendet. Keine Verbindung.'));};w.appendChild(b);}if(msg)w.appendChild(el('p','lead ok',msg));
  w.appendChild(el('h2','',_t('Panne oder Unfall')));[_t('Warnblinker an und Warnweste anziehen'),_t('Aussteigen auf der Seite ohne Verkehr, hinter die Leitplanke'),_t('Warndreieck aufstellen, auf der Autobahn etwa 150 Meter davor'),_t('Notruf: Wo, was, wie viele Verletzte. Auf R\u00fcckfragen warten')].forEach(function(t,i){w.appendChild(el('p','stepp',(i+1)+'.  '+_t(t)));});}
 // Fahrtenbuch
 X.trip=function(t,g){var l=load('trips',[]),A=t.p0,o={a:t.t0,b:t.end,d:Math.round(t.d),g:g,f:A?A.n:'',z:car?[townAt(car.x,car.y)].join(''):''};l.unshift(o);store('trips',l.slice(0,300));};
 X.start=function(t){t.p0=car?{n:townAt(car.x,car.y)}:null;};
 X.tripBox=function(w){var l=load('trips',[]);if(!l.length)return;w.appendChild(el('h2','',_t('Fahrtenbuch')));l.slice(0,5).forEach(function(t){var a=new Date(t.a),r=el('div','trp');r.appendChild(el('b','',[t.f,t.z].filter(Boolean).filter(function(x,i,q){return q.indexOf(x)===i;}).join(' \u2192 ')||_t('Fahrt')));r.appendChild(el('span','',a.getDate()+'.'+(a.getMonth()+1)+'.  \u00b7  '+km(t.d)+'  \u00b7  '+dur((t.b-t.a)/1000)+(Car.cost(t.d)?'  \u00b7  '+Car.cost(t.d):'')));w.appendChild(r);});
  var b=el('button','wide mid',_t('Als Tabelle kopieren'));b.id='x_csv';b.onclick=function(){G.copy(X.csv());b.textContent=_t('Kopiert');};w.appendChild(b);w.appendChild(el('p','src',_t('Bleibt nur auf diesem Handy. Die Tabelle kannst du in Excel oder Google Tabellen einf\u00fcgen. F\u00fcr das Finanzamt reicht sie nicht.')));};
 X.csv=function(){return[_t('Datum'),_t('Start'),_t('Ende'),_t('Von'),_t('Nach'),'km',_t('Kosten')].map(function(t){return _t(t);}).join('\t')+'\n'+load('trips',[]).map(function(t){var a=new Date(t.a),b=new Date(t.b),h=function(d){return('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);};return[('0'+a.getDate()).slice(-2)+'.'+('0'+(a.getMonth()+1)).slice(-2)+'.'+a.getFullYear(),h(a),h(b),t.f,t.z,(t.d/1000).toFixed(1).replace('.',LANG==='en'?'.':','),Car.cost(t.d)].join('\t');}).join('\n');};
 X.reset=function(){H=[];M=null;E={};};X.data=function(){return{H:H,M:M,E:E};};
 return X;})();
// ---------- Fahrer und Beifahrer: Leiste, Fahransicht, geteiltes Fahrziel, Chatband, Spielplakette, Konvoi ----------
window.Ride=(function(){
 var R={},drv=false,goT=0,stopT=0,barT=0,lastCls='',sentK='',sentT=0,hushG='',pend=null,bandK='',chipK='',convK='',upd=0;
 R.role=function(){return Room.role();};
 // Fahransicht: nur fuer Fahrer, sobald das Auto rollt. An der Ampel bleibt sie noch 12 s.
 R.cls=function(){return(Room.role()==='m'?' rm':' rf')+(drv&&!plan&&!pip?' drv':'')+(barT>Date.now()?' bar':'');};
 R.driving=function(){return drv;};
 function mode(){var now=Date.now(),mv=showSpd>2.5&&!plan&&Room.role()==='f';if(mv){stopT=0;if(!drv){goT=goT||now;if(now-goT>1500){drv=true;barT=0;}}}else{goT=0;if(drv){stopT=stopT||now;if(now-stopT>12000||plan||Room.role()!=='f'){drv=false;}}}var c=R.cls();if(c!==lastCls){lastCls=c;host();size();}}
 // Sprechtaste liegt beim Fahren unten neben dem Chat
 function host(){var b=$('b_ptt'),h=document.body&&drv&&!plan&&!pip?$('cbar'):$('tl');if(b&&b.parentNode!==h){if(h.id==='cbar')h.appendChild(b);else h.insertBefore(b,$('sig'));}}
 R.bar=function(){if(!drv)return;barT=barT>Date.now()?0:Date.now()+8000;};$('hud').onclick=function(e){if(!e.target.closest('button'))R.bar();};

 // ----- Fahrziel: vom Fahrer zu den Handys im selben Auto, einzeln verschluesselt -----
 function n5(v){return+(+v).toFixed(5);}
 function mates(){var P=Room.peers(),m=Room.me();return Object.keys(P).filter(function(k){return P[k].r==='m'&&P[k].c===m;}).slice(0,6);}
 function pack(to,o){var g=G.me(),b={};to.forEach(function(k){try{b[k]=Social.box(g.sk,k,JSON.stringify(o));}catch(e){}});return Room.send({t:'z',to:b});}
 function vias(r){if(!r||r.done||r.len-r.pos<4000)return[];return[.3,.6,.85].map(function(u){var p=xyAt(r,r.pos+(r.len-r.pos)*u);return[+latOf(p[1]).toFixed(6),+lonOf(p[0]).toFixed(6)];});}
 function goalMsg(q){var s=S.goal;return s?{g:[n5(s.lat),n5(s.lon),String(s.name||'').slice(0,60),s.t],w:q?[]:vias(route),q:q?1:0}:{g:0};}
 function share(){if(Room.role()!=='f'||!Room.on()||!S.shg||demo)return;var m=mates();if(!m.length){sentK='';return;}var s=S.goal,k=(s?s.lat+'/'+s.lon+'/'+(route?Math.round(route.len/200):'-'):'0')+'|'+m.join(),now=Date.now();if(s&&!route)return;if(k===sentK&&now-sentT<9e4||now-sentT<2500)return;if(pack(m,goalMsg())){sentK=k;sentT=now;}}
 function ok(v){return Array.isArray(v)&&typeof v[0]==='number'&&typeof v[1]==='number'&&Math.abs(v[0])<85&&Math.abs(v[1])<=180;}
 R.got=function(id,v){var g=G.me(),b=v.to&&v.to[Room.me()];if(typeof b!=='string'||b.length>4000)return;var o;try{o=JSON.parse(Social.openBox(g.sk,id,b));}catch(e){return;}if(!o||typeof o!=='object')return;var n=Room.name(id)||'?';
  if(o.q){if(Room.role()!=='f'||mates().indexOf(id)<0||!ok(o.g))return;pend={lat:o.g[0],lon:o.g[1],name:String(o.g[2]||'').slice(0,60),t:Date.now()};Room.bubble(n+' '+_t('schl\u00e4gt ein Ziel vor:'),(pend.name||_t('Punkt auf der Karte'))+'. '+_t('Antippen zum \u00dcbernehmen'),function(){if(!pend)return;set('goal',pend);pend=null;route=null;routeAt=0;follow();say(_t('Neues Ziel'));},20000);return;}
  if(Room.role()!=='m'||Room.mine()!==id)return;
  if(!o.g){if(S.goal&&S.goal.byid===id){set('goal',null);route=null;say(n+' '+_t('hat die Route beendet'));}hushG='';return;}
  if(!ok(o.g))return;var key=o.g[0]+'/'+o.g[1];if(hushG===key)return;var c=S.goal,same=c&&c.byid===id&&c.lat===o.g[0]&&c.lon===o.g[1],w=(Array.isArray(o.w)?o.w:[]).filter(ok).slice(0,3);
  if(same&&route&&JSON.stringify(c.via||[])===JSON.stringify(w))return;set('goal',{lat:o.g[0],lon:o.g[1],name:String(o.g[2]||'').slice(0,60),t:Date.now(),by:n,byid:id,via:w.length?w:null});
  // Kleine Abweichungen auf derselben Strecke loesen keine neue Berechnung aus
  if(!same||!route||w.length&&w.some(function(q){return!nearRoute(lx(q[1]),ly(q[0]));})){route=null;routeAt=Math.min(routeAt,Date.now()-2000);}};
 function nearRoute(x,y){var r=route,m=mpt(y);for(var i=0;i<r.x.length-1;i++){var dx=r.x[i+1]-r.x[i],dy=r.y[i+1]-r.y[i],q=dx*dx+dy*dy;if(!q)continue;var u=Math.max(0,Math.min(1,((x-r.x[i])*dx+(y-r.y[i])*dy)/q));if(Math.hypot(r.x[i]+u*dx-x,r.y[i]+u*dy-y)*m<40)return true;}return false;}
 // Beifahrer waehlt eine Route: als Vorschlag an den Fahrer
 R.propose=function(g){if(Room.role()!=='m'||!Room.on())return false;var d=Room.mine();if(!d||d===Room.me()||!Room.peers()[d])return false;if(Room.send({t:'z',to:function(){var b={};b[d]=Social.box(G.me().sk,d,JSON.stringify({q:1,g:[n5(g.lat),n5(g.lon),String(g.name||'').slice(0,60),Date.now()]}));return b;}()})){say(_t('Vorschlag gesendet an')+' '+Room.name(d));return true;}return false;};
 R.ended=function(){if(S.goal&&S.goal.byid)hushG=S.goal.lat+'/'+S.goal.lon;};
 R.fresh=function(){hushG='';sentK='';};

 // ----- Gelernte Ziele: Wohin geht es meistens um diese Zeit? Bleibt auf diesem Handy -----
 R.learn=function(g){if(!S.hab||!car||demo||g.byid)return;var d=new Date(),l=load('habit',[]);l.unshift({n:String(g.name||'').slice(0,60),la:n5(g.lat),lo:n5(g.lon),w:d.getDay(),h:+(d.getHours()+d.getMinutes()/60).toFixed(1),s:[+car.x.toFixed(3),+car.y.toFixed(3)]});store('habit',l.slice(0,90));};
 R.guess=function(){if(!S.hab||!car)return[];var d=new Date(),h=d.getHours()+d.getMinutes()/60,w=d.getDay(),we=function(v){return v===0||v===6;},m={};load('habit',[]).forEach(function(q){var dh=Math.abs(q.h-h);dh=Math.min(dh,24-dh);if(dh>2)return;var k=q.la.toFixed(3)+'/'+q.lo.toFixed(3),p=(1-dh/3)*(q.w===w?1.3:we(q.w)===we(w)?1:.25)*(dist(q.s[0],q.s[1],car.x,car.y)<2000?1.3:.4),o=m[k]=m[k]||{n:q.n,a:'',lat:q.la,lon:q.lo,k:'time',p:0,c:0};o.p+=p;o.c++;});return Object.keys(m).map(function(k){return m[k];}).filter(function(o){return o.n&&o.c>1&&o.p>1.4&&dist(lx(o.lon),ly(o.lat),car.x,car.y)>400;}).sort(function(a,b){return b.p-a.p;}).slice(0,2);};
 // Im WLAN die Karte entlang der Route vorladen: spart unterwegs mobile Daten
 var wifiR=null;function ahead(){if(!route||route===wifiR||demo||!navigator.connection||navigator.connection.type!=='wifi'||showSpd>3||S.goal&&S.goal.byid)return;wifiR=route;var r=route,seen={},l=[];for(var p=0;p<r.len&&l.length<180;p+=350){var q=xyAt(r,p);[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35]].forEach(function(o){var x=Math.floor(q[0]+o[0]),y=Math.floor(q[1]+o[1]),k=x+'/'+y;if(!seen[k]){seen[k]=1;l.push([x,y]);}});}(function go(){if(!l.length||route!==r||navigator.connection.type!=='wifi')return;var t=l.shift();getTile(14,t[0],t[1],false).then(function(){setTimeout(go,60);},function(){setTimeout(go,900);});})();}

 // ----- Chat unter der Karte -----
 R.band=function(){return bandK!=='';};
 function band(){var on=Room.on()&&!plan&&!pip,l=on?Room.last(2).filter(function(e){return Date.now()-e.at<(drv?15:8)*6e4;}):[];on=on&&(drv||l.length>0);vis('cbar',on,'flex');var c=$('cbar_l'),k=on?JSON.stringify([drv,l.map(function(e){return[e.id,e.x,e.gone];})]):'';$('cbar').classList.toggle('dimm',near1>.45);if(k===bandK)return;bandK=k;c.textContent='';if(!on)return;if(!l.length)c.appendChild(el('p','q',_t('Funk ist an. Noch ist es still.')));l.forEach(function(e,i){var p=el('p',i===l.length-1?'':'old');p.appendChild(el('b','',e.own?_t('Du'):e.n));p.appendChild(document.createTextNode(' '+(e.x||(e.note?_t('Sprachnachricht'):_t('Durchsage'))+', '+e.s+' s')));c.appendChild(p);});c.scrollTop=9999;}
 $('cbar_l').onclick=function(e){if(Room.free()&&!drv)Room.open('funk');};

 // ----- Laufendes Spiel: immer mit einem Tipp wieder da -----
 function chip(){var a=!plan&&!pip&&(Duel.chip()||Crew.chip()),d=a&&$('dmap').style.display==='block',on=!!a&&!d;vis('gchip',on,'flex');if(!on){chipK='';return;}var k=JSON.stringify(a);if(k===chipK)return;chipK=k;var e=$('gchip');e.className=a.hot?'hot':'';e.innerHTML='<svg class="ic" viewBox="0 0 24 24">'+a.i+'</svg><div><b></b><small></small></div>';e.querySelector('b').textContent=a.n;e.querySelector('small').textContent=a.s;}
 $('gchip').onclick=function(ev){ev.stopPropagation();if(!Room.free()){say(_t('Beim Fahren spielst du mit der Stimme mit'));return;}if(!Duel.chip()&&Crew.chip()&&!Room.on())G.play();else Room.open('duell');};

 // ----- Konvoi: Abstand entlang der Strecke. Kein Messer fuer den Sicherheitsabstand. -----
 function conv(){var l=!plan&&!pip?Live.convoy().slice(0,drv?2:3):[],k=JSON.stringify(l.map(function(q){return[q.n,q.t,q.c];}));vis('conv',l.length>0,'flex');if(k===convK)return;convK=k;var w=$('conv');w.textContent='';l.forEach(function(q){var b=el('button','cv');b.style.setProperty('--fc',q.c);b.appendChild(el('b','',q.n));b.appendChild(el('span','',q.t));b.onclick=function(ev){ev.stopPropagation();if(!drv)q.f();};w.appendChild(b);});}
 R.tick=function(){mode();share();band();chip();var now=Date.now();if(now-upd>900){upd=now;conv();ahead();}var s=S.goal&&S.goal.by&&!plan?_t('Ziel von')+' '+S.goal.by+(S.goal.name?': '+S.goal.name:''):'';txt('shr',s);vis('shr',!!s);host();};
 return R;})();
$('b_chat').onclick=function(){Room.open('funk');};
// ---------- Strasse in Halb-3D: Bruecken, Tunnelportale, Leitplanken, Schilder, Wegweiser ----------
// Alles entsteht auf dem Handy aus den Kartendaten, die ohnehin da sind. Nur rund ums Auto, nur bei geneigter Karte.
window.Road=(function(){
 var X={},last={x:0,y:0,z:0,t:0,n:-1,r:null},shown=false,CN=['motorway','primary','minor'],FAR=340;X.ms=0;X.n=0;
 function on(){return S.st3&&S.d3&&!pip&&!plan&&!free&&mapOk&&map.getZoom()>=15.2&&map.getPitch()>28;}
 // Linie in Metern um das Auto
 function local(l,ox0,oy0,cx,cy,m){var o=[];for(var i=0;i<l.length;i+=2)o.push([(l[i]+ox0-cx)*m,(l[i+1]+oy0-cy)*m]);return o;}
 // Ausschnitt innerhalb des Umkreises, Punkte dicht genug fuer Kurven
 function clip(p,R){var out=[],c=null;for(var i=0;i+1<p.length;i++){var a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!L)continue;var n=Math.max(1,Math.ceil(L/60));for(var k=0;k<n;k++){var q=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],e=[a[0]+(b[0]-a[0])*(k+1)/n,a[1]+(b[1]-a[1])*(k+1)/n];if(Math.hypot((q[0]+e[0])/2,(q[1]+e[1])/2)<R){if(!c)out.push(c=[q]);c.push(e);}else c=null;}}return out;}
 function norm(p,i){var a=p[Math.max(0,i-1)],b=p[Math.min(p.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return[-dy/L,dx/L];}
 // Streifen zwischen zwei Abstaenden neben der Linie (minus = links in Fahrtrichtung)
 function strip(p,d1,d2){var a=[],b=[];for(var i=0;i<p.length;i++){var n=norm(p,i);a.push([p[i][0]+n[0]*d1,p[i][1]+n[1]*d1]);b.unshift([p[i][0]+n[0]*d2,p[i][1]+n[1]*d2]);}return a.concat(b);}
 function len(p){for(var s=0,i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s;}
 function at(p,d){for(var i=1;i<p.length;i++){var L=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=L||i===p.length-1){var u=L?Math.min(1,d/L):0;return{x:p[i-1][0]+u*(p[i][0]-p[i-1][0]),y:p[i-1][1]+u*(p[i][1]-p[i-1][1]),a:Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0])};}d-=L;}return null;}
 function cut(p,a,b){var L=len(p),o=[],s=0;b=Math.min(b,L);var q=at(p,a);o.push([q.x,q.y]);for(var i=1;i<p.length;i++){s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(s>a+.5&&s<b-.5)o.push(p[i]);}q=at(p,b);o.push([q.x,q.y]);return o;}
 // Rechteck quer zur Fahrtrichtung: Mitte, Richtung, Laenge laengs und quer
 function box(x,y,a,l,w,off){var c=Math.cos(a),s=Math.sin(a),cx=x-s*off,cy=y+c*off;return[[-l,-w],[l,-w],[l,w],[-l,w]].map(function(q){return[cx+(q[0]*c-q[1]*s)/2,cy+(q[0]*s+q[1]*c)/2];});}
 function hit(a,b,c,d){var x1=b[0]-a[0],y1=b[1]-a[1],x2=d[0]-c[0],y2=d[1]-c[1],D=x1*y2-y1*x2;if(!D)return false;var t=((c[0]-a[0])*y2-(c[1]-a[1])*x2)/D,u=((c[0]-a[0])*y1-(c[1]-a[1])*x1)/D;return t>0&&t<1&&u>0&&u<1;}
 function cross(p,q){for(var i=0;i+1<p.length;i++)for(var j=0;j+1<q.length;j++)if(hit(p[i],p[i+1],q[j],q[j+1]))return true;return false;}
 function off(p,x,y){var b=1e9,h=0;for(var i=0;i+1<p.length;i++){var dx=p[i+1][0]-p[i][0],dy=p[i+1][1]-p[i][1],z=dx*dx+dy*dy;if(!z)continue;var u=Math.max(0,Math.min(1,((x-p[i][0])*dx+(y-p[i][1])*dy)/z)),d=Math.hypot(p[i][0]+u*dx-x,p[i][1]+u*dy-y);if(d<b){b=d;h=Math.atan2(dy,dx);}}return[b,h];}
 // Liegt diese Bruecke auf meinem Weg? Dann bleibt sie flach und bekommt nur ein Gelaender.
 function mine(p,way){var L=len(p),q=at(p,L/2);if(!q)return false;if(way){var o=off(way,q.x,q.y),d=Math.abs(angle(o[1]-q.a));if(o[0]<9&&(d<.5||d>2.64))return true;}var e=off(p,0,0),h=Math.atan2(-Math.cos(hdT),Math.sin(hdT)),d=Math.abs(angle(e[1]-h));return e[0]<9&&(d<.6||d>2.54);}
 function make(cx,cy,z){var m=mpt(cy),F=[],P=[],ppm=512*Math.pow(2,z)/(EARTH*Math.cos(latOf(cy)*DEG)),hw=CN.map(function(c){return roadPx(c,z)/ppm/2;}),col={wall:'#c9ced3',pier:'#8b8d90',rail:'#d5dadf'},top=[T.big,T.mid,T.small],road=[],decks=0,rails=0;
  function ll(q){return[lonOf(cx+q[0]/m),latOf(cy+q[1]/m)];}
  function ex(ring,b,h,c){var r=ring.map(ll);r.push(r[0]);F.push({type:'Feature',properties:{b:b,h:h,c:c},geometry:{type:'Polygon',coordinates:[r]}});}
  function sign(x,y,i,t,o){P.push({type:'Feature',properties:{i:i,t:t||'',o:o||0},geometry:{type:'Point',coordinates:ll([x,y])}});}
  var way=null;if(route&&!route.done&&route.off<60){way=[];for(var i=Math.max(0,route.i-6);i<route.cum.length&&route.cum[i]<route.pos+FAR*2;i++)way.push([(route.x[i]-cx)*m,(route.y[i]-cy)*m]);if(way.length<2)way=null;}
  var ways=[],ramps=[];around(function(t){t.d.roads.forEach(function(r){clip(local(r.l,t.x,t.y,cx,cy,m),FAR).forEach(function(p){ways.push({p:p,c:r.c,one:r.one,br:r.br});});});t.d.ramp.forEach(function(l){clip(local(l,t.x,t.y,cx,cy,m),FAR).forEach(function(p){ramps.push(p);});});});
  // Bruecken
  var seen={};around(function(t){t.d.bridge.forEach(function(b){clip(local(b.l,t.x,t.y,cx,cy,m),FAR).forEach(function(p){var L=len(p),c=at(p,L/2);if(!c||L<7||decks>24)return;var k=Math.round(c.x/6)+'/'+Math.round(c.y/6);if(seen[k])return;seen[k]=1;var w=hw[b.c]*(b.ramp?.62:1),mi=mine(p,way),over=!mi&&(way&&cross(p,way)||ways.some(function(q){return!q.br&&q.c<=2&&cross(p,q.p);}));decks++;
    if(!over){ex(strip(p,w+.1,w+.8),0,1.5,col.wall);ex(strip(p,-w-.8,-w-.1),0,1.5,col.wall);return;}
    ex(strip(p,-w-.8,w+.8),4.7,5.6,top[b.c]);ex(strip(p,w+.1,w+.8),5.6,7,col.wall);ex(strip(p,-w-.8,-w-.1),5.6,7,col.wall);[[0,1.2],[L-.01,1.2]].forEach(function(q){var e=at(p,Math.max(.6,Math.min(L-.6,q[0])));if(e)ex(box(e.x,e.y,e.a,q[1],2*w,0),0,4.7,col.pier);});
    for(var d=18;d<L-12;d+=22){var e=at(p,d),free1=ways.every(function(q){return q.br||off(q.p,e.x,e.y)[0]>hw[q.c]+1.5;});if(e&&free1)ex(box(e.x,e.y,e.a,1.1,1.1,0),0,4.7,col.pier);}});});
   // Tunnelportale, aber nicht dort, wo nur das Kartenfeld endet
   t.d.tunnel.forEach(function(b){var l=b.l,p=local(l,t.x,t.y,cx,cy,m),n=p.length,w=hw[b.c]*(b.ramp?.62:1);if(len(p)<25)return;[[0,1],[n-1,n-2]].forEach(function(q){var ux=l[q[0]*2],uy=l[q[0]*2+1];if(ux<.004||ux>.996||uy<.004||uy>.996)return;var a=p[q[0]],e=p[q[1]];if(Math.hypot(a[0],a[1])>FAR)return;var h=Math.atan2(e[1]-a[1],e[0]-a[0]);ex(box(a[0],a[1],h,1.6,2.2,w+1.3),0,6.6,col.pier);ex(box(a[0],a[1],h,1.6,2.2,-w-1.3),0,6.6,col.pier);ex(box(a[0],a[1],h,1.6,2*w+4.8,0),5,6.8,col.wall);});});});
  // Leitplanken: Autobahnen und Schnellstrassen immer, sonst wo OpenStreetMap eine kennt
  function rail(p,d){var L=len(p);if(L<8||rails>60)return;rails++;ex(strip(p,d-.3,d+.3),.55,1.25,col.rail);for(var s=2;s<L;s+=Math.max(6,L/14)){var e=at(p,s);if(e&&Math.hypot(e.x,e.y)<150)ex(box(e.x,e.y,e.a,.35,.35,d),0,.6,col.pier);}}
  ways.forEach(function(q){if(q.c!==0||q.br)return;var L=len(q.p),w=hw[0]+.9;[w,-w].forEach(function(d){var s=null;for(var x=0;x<=L;x+=9){var e=at(q.p,x),px=e.x-Math.sin(e.a)*d,py=e.y+Math.cos(e.a)*d,ok=x+9<=L&&!ramps.some(function(r){return off(r,px,py)[0]<hw[0]*.62+2.2;})&&!ways.some(function(r){return r!==q&&off(r.p,px,py)[0]<hw[r.c]+.7&&!r.br;});if(ok){if(s===null)s=x;}if(!ok||x+9>L){if(s!==null&&x-s>14)rail(cut(q.p,s,x),d);s=null;}}});});
  var o=cellAt(cx,cy),X0=Math.floor(cx/2)*2,Y0=Math.floor(cy/2)*2;if(o&&o.g)o.g.forEach(function(g){clip(local(g,X0,Y0,cx,cy,m),220).forEach(function(p){var c=at(p,len(p)/2);if(!c)return;
    // Gezeichnete Strassen sind breiter als echte: Leitplanke an den gezeichneten Rand schieben
    var d=0;ways.some(function(q){if(q.c===0)return false;var z=off(q.p,c.x,c.y),w=hw[q.c]+.8;if(z[0]<w){var n=[-Math.sin(c.a),Math.cos(c.a)],t0=off(q.p,c.x+n[0],c.y+n[1])[0]>z[0]?1:-1;d=t0*(w-z[0]);return true;}return false;});if(!ways.some(function(q){return q.c===0&&off(q.p,c.x,c.y)[0]<hw[0]+3;}))rail(p,d);});});
  // Schilder: Tempo wechselt, Vorfahrt, Halt, Wegweiser an der Autobahn
  function side(pos,extra){var a=xyAt(route,pos),b=xyAt(route,pos+3),x=(a[0]-cx)*m,y=(a[1]-cy)*m,h=Math.atan2((b[1]-a[1]),(b[0]-a[0])),w=extra;return[x-Math.sin(h)*w,y+Math.cos(h)*w,h];}
  if(way){var hwc=hw[/motorway|trunk/.test(carCls)?0:/primary|secondary/.test(carCls)?1:2];if(route.lim&&S.lim){var pv=null;route.lim.some(function(q,i){var a=i?route.lim[i-1][0]:0,v=q[1];if(a>route.pos+FAR)return true;if(pv!==null&&v!==pv&&v&&a>route.pos-25){var s=side(a,hwc+1.7);sign(s[0],s[1],v>200?'sg-end':'sg-lim',v>200?'':String(v),1);}if(v)pv=v;return false;});}
   route.st.forEach(function(q){if(!q.dest||q.at<route.pos||q.at>route.pos+FAR+300)return;var a=Math.max(route.pos+(q.gs||0),q.at-250);if(!/motorway|trunk/.test(carCls)||plain(q)&&!q.dest||q.at-250<route.pos-20)return;a=q.at-250;if(a>route.pos+FAR)return;var s=side(a,hwc+1.4),e=side(a,-hwc-1.4),c=side(a,0);ex(box(s[0],s[1],s[2],.9,.9,0),0,7.2,col.pier);ex(box(e[0],e[1],e[2],.9,.9,0),0,7.2,col.pier);ex(box(c[0],c[1],c[2],.9,2*hwc+3.6,0),6.4,7.4,col.wall);sign(c[0],c[1],'sg-way',board(q.dest),2);});}
  if(o&&o.w)o.w.forEach(function(q){var x=(q[0]-cx)*m,y=(q[1]-cy)*m;if(Math.hypot(x,y)>230)return;var bw=null;ways.forEach(function(r){var z=off(r.p,x,y);if(z[0]<12&&(!bw||z[0]<bw[0]))bw=[z[0],z[1],hw[r.c]];});if(!bw)return;
    // rechts aus Sicht des Autos, das auf die Kreuzung zufaehrt
    var h=bw[1];if(Math.cos(h)*x+Math.sin(h)*y<0)h+=Math.PI;sign(x-Math.sin(h)*(bw[2]+1.5),y+Math.cos(h)*(bw[2]+1.5),q[2]?'sg-stop':'sg-give','',1);});
  X.n=F.length;put('r3',F);put('r3s',P);}
 function board(s){var l=String(s).split(':'),r=l.length>1?l[0].trim():'',t=(l[1]||l[0]).split(',').slice(0,2).map(function(x){return x.trim().slice(0,20);}).join('\n');return(r?r.split(',').slice(0,2).join('  ')+'\n':'')+t;}
 X.board=board;
 X.tick=function(){if(!car||!map)return;if(!on()){if(shown&&mapOk){shown=false;last.n=-1;put('r3',[]);put('r3s',[]);}return;}var now=performance.now(),z=map.getZoom(),d=dist(car.x,car.y,last.x,last.y),n=0;around(function(){n++;});var o=cellAt(car.x,car.y),k=n+(o?10:0)+(route&&route.lim?100:0)+(route&&route.done?0:1000);if(now-last.t<900)return;if(d<70&&Math.abs(z-last.z)<.22&&k===last.n&&last.r===route&&shown)return;if(batLow&&d<70&&k===last.n)return;last={x:car.x,y:car.y,z:z,t:now,n:k,r:route};shown=true;make(car.x,car.y,z);X.ms=Math.max(X.ms*.8,performance.now()-now);};
 X.reset=function(){last.n=-1;shown=false;};
 // Kartenebenen
 X.layers=function(L){L.push({id:'r3',type:'fill-extrusion',source:'r3',minzoom:15,layout:{},paint:{'fill-extrusion-color':['get','c'],'fill-extrusion-base':['get','b'],'fill-extrusion-height':['get','h'],'fill-extrusion-opacity':.9,'fill-extrusion-vertical-gradient':true}});};
 X.signs=function(L){var up=['interpolate',['exponential',2],['zoom'],15.5,.62,17,.95,18.5,1.5];
  L.push({id:'r3s',type:'symbol',source:'r3s',minzoom:15.5,filter:['==',['get','o'],1],layout:{'icon-image':['get','i'],'icon-anchor':'bottom','icon-allow-overlap':true,'icon-ignore-placement':true,'icon-size':up,'text-field':['get','t'],'text-font':F7,'text-size':['interpolate',['exponential',2],['zoom'],15.5,9,17,13.8,18.5,21.7],'text-offset':[0,-3.52],'text-anchor':'center','text-allow-overlap':true,'text-ignore-placement':true},paint:{'text-color':'#111'}});
  L.push({id:'r3w',type:'symbol',source:'r3s',minzoom:15,filter:['==',['get','o'],2],layout:{'icon-image':'sg-way','icon-text-fit':'both','icon-text-fit-padding':[4,8,4,8],'icon-allow-overlap':true,'icon-ignore-placement':true,'text-field':['get','t'],'text-font':F7,'text-size':['interpolate',['linear'],['zoom'],15,11,17,14.5],'text-line-height':1.12,'text-anchor':'bottom','text-offset':[0,-2.2],'text-allow-overlap':true,'text-ignore-placement':true},paint:{'text-color':'#fff'}});};
 X.icons=function(put,rr){function pole(g){g.fillStyle='#9aa0a6';g.fillRect(17.200,30,1.600,38);}
  function disc(g){g.beginPath();g.arc(18,17,15.500,0,7);g.fillStyle='#fff';g.fill();}
  put('sg-lim',36,68,function(g){pole(g);disc(g);g.beginPath();g.arc(18,17,13.200,0,7);g.strokeStyle='#d8242f';g.lineWidth=4;g.stroke();});
  put('sg-end',36,68,function(g){pole(g);disc(g);g.beginPath();g.arc(18,17,14.800,0,7);g.strokeStyle='#222';g.lineWidth=1;g.stroke();g.lineWidth=1.400;for(var i=-3;i<=3;i++){g.beginPath();g.moveTo(9+i*1.900,26+i*1.300);g.lineTo(27+i*1.900-2,8+i*1.300);g.stroke();}});
  put('sg-stop',36,68,function(g){pole(g);g.beginPath();for(var i=0;i<8;i++){var a=Math.PI/8+i*Math.PI/4;g.lineTo(18+16*Math.cos(a),17+16*Math.sin(a));}g.closePath();g.fillStyle='#d8242f';g.fill();g.strokeStyle='#fff';g.lineWidth=1.600;g.stroke();g.fillStyle='#fff';g.font='700 10.5px "NM Bold",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('STOP',18,17.800);});
  put('sg-give',36,68,function(g){pole(g);g.beginPath();g.moveTo(3,4);g.lineTo(33,4);g.lineTo(18,31);g.closePath();g.lineJoin='round';g.fillStyle='#fff';g.fill();g.strokeStyle='#d8242f';g.lineWidth=4.500;g.stroke();});
  put('sg-way',24,18,function(g){rr(g,1,1,22,16,3);g.fillStyle='#1a55b5';g.fill();g.strokeStyle='#fff';g.lineWidth=1.200;g.stroke();},{stretchX:[[10,38]],stretchY:[[8,28]],content:[5,4,43,32]});};
 return X;})();

applyTheme();size();requestAnimationFrame(frame);setTimeout(function(){var e=$('splash');e.style.opacity=0;setTimeout(function(){e.style.display='none';},450);Room.first();},S.anim?1100:0);setInterval(tick,250);
(document.fonts&&document.fonts.load?Promise.all(['500 20px "NM Medium"','600 20px "NM Semibold"','700 20px "NM Bold"'].map(function(f){return document.fonts.load(f,'A\u00e4');})):Promise.resolve()).then(startMap,startMap).then(function(){size();setInterval(function(){if(!document.hidden)G.sync();},9e5);});

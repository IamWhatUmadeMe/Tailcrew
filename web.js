// Tailcrew als Webseite (iPhone): GPS, Mikrofon, Ton und Bildschirm ueber den Browser statt ueber die Android-Huelle
(function(){
 var IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,ALONE=navigator.standalone===true||window.matchMedia&&matchMedia('(display-mode: standalone)').matches;
 window.NMWEB=true;
 // Notch: Abstand oben fuer die Karte
 function safe(){var d=document.createElement('div');d.style.cssText='position:fixed;top:0;height:env(safe-area-inset-top);width:0;visibility:hidden';document.body.appendChild(d);window.SAFE_T=Math.max(0,d.offsetHeight-8);d.remove();}
 safe();window.addEventListener('resize',safe);
 // Spracherkennung des Browsers unter demselben Namen wie in der Android-App
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition,cur=null,deaf=0;window.SRBAD='';window.SRERR='';
 if(SR)window.NM={web:true,sdk:function(){return 30;},mic:function(){return true;},end:function(){try{cur&&cur.stop();}catch(e){}},stt:function(b,lang,id){var q=cur=new SR(),done=false,last='';heard=false,wd=setTimeout(function(){try{q.abort();}catch(e){}bad('stumm');},9000);function fin(x,e){if(done)return;done=true;clearTimeout(wd);if(cur===q)cur=null;if(x){deaf=0;window.SRBAD='';}window.onStt&&onStt(id,x,e);}
  // iPhone: Erkennung gesperrt (Diktieren aus, Home-Bildschirm-App) oder taub geworden: dann uebernimmt die Tonaufnahme
  function bad(w){window.SRERR=w;if(/allowed|language/.test(w))window.SRBAD=w;else if(/stumm|network/.test(w)&&++deaf>1){window.SRBAD=w;setTimeout(function(){if(window.SRBAD===w){window.SRBAD='';deaf=0;}},90000);}fin(last,last?0:9);}
  q.onspeechstart=function(){heard=true;};q.lang=lang;q.interimResults=true;q.maxAlternatives=1;q.onresult=function(e){heard=true;var r=e.results[e.results.length-1];last=[].map.call(e.results,function(x){return x[0].transcript;}).join(' ');if(r.isFinal)fin(last,0);};q.onerror=function(e){if(e.error==='no-speech'||e.error==='aborted'){window.SRERR=e.error;fin(last,last?0:7);}else bad(String(e.error||'fehler'));};q.onend=function(){fin(last,last?0:7);};try{q.start();}catch(x){fin('',9);}}};
 // Ton auch bei Stummschalter, Aufnahme nur waehrend des Sprechens
 function mode(m){try{if(navigator.audioSession)navigator.audioSession.type=m;}catch(e){}}
 mode('playback');window.onRec=function(on){mode(on?'play-and-record':'playback');};
 // Vorlesen: Safari erlaubt es erst nach einer Beruehrung
 var sy=window.speechSynthesis;if(sy&&window.SpeechSynthesisUtterance)document.addEventListener('touchend',function p(){document.removeEventListener('touchend',p,true);try{var u=new SpeechSynthesisUtterance(' ');u.volume=0;sy.speak(u);}catch(e){}},true);
 // GPS
 var last=null,watch=null,seen=Date.now();
 function pos(p){window.GPSERR=0;seen=Date.now();var c=p.coords,t=p.timestamp||Date.now(),v=c.speed,h=c.heading;if(last&&(v===null||v===undefined||isNaN(v)||v<0)){var dt=(t-last.t)/1000,k=111320,dx=(c.longitude-last.lo)*k*Math.cos(c.latitude*Math.PI/180),dy=(c.latitude-last.la)*k,d=Math.hypot(dx,dy);if(dt>.4&&dt<8){v=d>Math.max(3,c.accuracy*.4)?d/dt:0;if(v>1.5)h=(Math.atan2(dx,dy)*180/Math.PI+360)%360;}}
  last={t:t,la:c.latitude,lo:c.longitude};if(window.onGps)onGps(c.latitude,c.longitude,v>=0?v:-1,h>=0?h:-1,c.accuracy||30,true,typeof c.altitude==='number'?c.altitude:-9999,false);}
 function gps(){if(!navigator.geolocation)return;if(watch!==null)navigator.geolocation.clearWatch(watch);watch=navigator.geolocation.watchPosition(pos,function(e){window.GPSERR=e.code;},{enableHighAccuracy:true,maximumAge:0,timeout:20000});}
 window.addEventListener('load',function(){setTimeout(gps,300);});
 // Safari laesst die Ortung manchmal einschlafen: nach 20 s Stille neu anstossen
 setInterval(function(){if(!document.hidden&&window.GPSERR!==1&&Date.now()-seen>20000){seen=Date.now();gps();}},5000);document.addEventListener('touchend',function(){if(window.GPSERR===1&&Date.now()-seen>4000){seen=Date.now();gps();}},true);
 // Bildschirm anlassen
 var lock=null;function wake(){if(document.hidden||!navigator.wakeLock)return;navigator.wakeLock.request('screen').then(function(l){lock=l;l.addEventListener('release',function(){lock=null;});},function(){});}
 document.addEventListener('visibilitychange',function(){if(!document.hidden){wake();gps();}});['touchend','click'].forEach(function(n){document.addEventListener(n,function(){if(!lock)wake();},true);});
 // Safari zoomt sonst bei Doppeltipp und zwei Fingern auf den Knoepfen
 document.addEventListener('gesturestart',function(e){if(!e.target.closest||!e.target.closest('#mapv'))e.preventDefault();});
 // Notfalls Opus selbst entpacken: aeltere Safari-Versionen lesen die Aufnahmen der Android-App nicht
 function webm(u){var o=[],i=0;function vint(keep){var b=u[i],l=1,m=128;while(l<9&&!(b&m)){l++;m>>=1;}var v=keep?b:b&(m-1),all=(b&(m-1))===m-1;for(var k=1;k<l;k++){v=v*256+u[i+k];if(u[i+k]!==255)all=false;}i+=l;return all&&!keep?-1:v;}
  while(i<u.length-2){var id=vint(true),n=vint(false),e=n<0?u.length:Math.min(u.length,i+n);if(id===0x18538067||id===0x1F43B675||id===0xA0)continue;if(id===0xA3||id===0xA1){var s=i;vint(false);o.push(u.slice(i+3,e));i=e;continue;}i=e;}return o;}
 var lib=null;window.OpusFix=function(bin,AC){if(bin[0]!==0x1A||bin[1]!==0x45)return Promise.reject();if(!lib)lib=new Promise(function(ok,no){var s=document.createElement('script');s.src='lib/opus.js';s.onload=ok;s.onerror=function(){lib=null;no();};document.head.appendChild(s);});
  return lib.then(function(){var M=window['opus-decoder'],d=new M.OpusDecoder({channels:1,sampleRate:48000});return d.ready.then(function(){var r=d.decodeFrames(webm(bin));d.free();if(!r.samplesDecoded)throw 0;var b=AC.createBuffer(1,r.samplesDecoded,r.sampleRate);b.getChannelData(0).set(r.channelData[0].subarray(0,r.samplesDecoded));return b;});});};
 // Hinweis: auf den Home-Bildschirm legen
 window.addEventListener('load',function(){if(ALONE||!IOS)return;try{if(localStorage.getItem('nm_tip'))return;}catch(e){}var d=document.createElement('div');d.id='a2h';d.innerHTML='<b></b><span></span><button></button>';d.children[0].textContent=_t('Tailcrew als App');d.children[1].textContent=_t('In Safari auf Teilen tippen, dann auf „Zum Home-Bildschirm“.');d.children[2].textContent=_t('Verstanden');d.children[2].onclick=function(){d.remove();try{localStorage.setItem('nm_tip','1');}catch(e){}};setTimeout(function(){document.body.appendChild(d);},2600);});
 if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(function(){});
})();

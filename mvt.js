// Kleiner Decoder fuer Mapbox Vector Tiles (nur was die Minimap braucht)
(function(g){
'use strict';
function R(b){this.b=b;this.p=0;this.e=b.length;}
R.prototype.v=function(){var r=0,m=1,c;do{c=this.b[this.p++];r+=(c&127)*m;m*=128;}while(c>127);return r;};
R.prototype.skip=function(t){if(t===0)this.v();else if(t===1)this.p+=8;else if(t===2){var n=this.v();this.p+=n;}else if(t===5)this.p+=4;else throw new Error('Kartendaten defekt');};
R.prototype.sub=function(){var n=this.v(),r=new R(this.b);r.p=this.p;r.e=this.p+n;this.p=r.e;return r;};
function utf(b,s,e){return new TextDecoder().decode(b.subarray(s,e));}
function value(r){var o=null,k,f,w;while(r.p<r.e){k=r.v();f=k>>3;w=k&7;
 if(f===1){var n=r.v();o=utf(r.b,r.p,r.p+n);r.p+=n;}
 else if(f===4||f===5)o=r.v();else if(f===6){var z=r.v();o=z%2?-(z+1)/2:z/2;}else if(f===7)o=!!r.v();else r.skip(w);}return o;}
function packed(r){var s=r.sub(),a=[];while(s.p<s.e)a.push(s.v());return a;}
function geom(a){var i=0,x=0,y=0,out=[],cur=null;while(i<a.length){var c=a[i++],id=c&7,n=c>>3;
 if(id===7){if(cur&&cur.length)cur.push(cur[0],cur[1]);continue;}
 while(n--){var u=a[i++],w=a[i++];x+=(u>>>1)^-(u&1);y+=(w>>>1)^-(w&1);if(id===1){cur=[];out.push(cur);}cur.push(x,y);}}return out;}
g.decodeMVT=function(buf,want){var r=new R(new Uint8Array(buf)),res={},k,f,w;
 while(r.p<r.e){k=r.v();f=k>>3;w=k&7;if(f!==3){r.skip(w);continue;}
  var l=r.sub(),name='',ext=4096,keys=[],vals=[],fe=[];
  while(l.p<l.e){k=l.v();f=k>>3;w=k&7;
   if(f===1){var n=l.v();name=utf(l.b,l.p,l.p+n);l.p+=n;if(!want[name])break;}
   else if(f===2)fe.push(l.sub());else if(f===3){var m=l.v();keys.push(utf(l.b,l.p,l.p+m));l.p+=m;}
   else if(f===4)vals.push(value(l.sub()));else if(f===5)ext=l.v();else l.skip(w);}
  if(!want[name])continue;
  res[name]={extent:ext,features:fe.map(function(s){var t=[],ge=[],ty=0,kk;while(s.p<s.e){kk=s.v();if(kk===18)t=packed(s);else if(kk===24)ty=s.v();else if(kk===34)ge=packed(s);else s.skip(kk&7);}
   var pr={};for(var i=0;i<t.length;i+=2)pr[keys[t[i]]]=vals[t[i+1]];return{type:ty,p:pr,g:geom(ge)};})};}
 return res;};
})(typeof window!=='undefined'?window:globalThis);

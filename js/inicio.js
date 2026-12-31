
(function(){
'use strict';
var caja=document.getElementById('cine'),bt=document.getElementById('fPausa'),nom=document.getElementById('nomv');
var B=[].slice.call(document.querySelectorAll('#tomas button')),V=[].slice.call(caja.querySelectorAll('video'));
var cel=matchMedia('(max-width: 760px)'),CRUCE=.45;
var act=0,bloq=false,cur=null,sig=null,pide=-1,vis=true,raf=0,cruzando=false,plazo=0;
var pausa=false,intentos=0;
V.forEach(function(v){v.muted=true;v.defaultMuted=true;v.playsInline=true});
function ruta(n){return 'video/t/'+B[n].dataset.v+(cel.matches?'-m':'-d')+'.mp4'}
function puede(){return !pausa&&vis&&!document.hidden}
function corre(v){if(!v)return;var p=v.play();if(p&&p.catch)p.catch(function(){estado()})}
function lista(v){if(!v||!v.getAttribute('src')||v.readyState<3||!v.duration)return false;if(v._ent)return true;if(v._ok&&(!cur||pide>=0||cur._rep))return true;var b=v.buffered;return b.length>0&&b.end(b.length-1)>=v.duration-.15}
function despierta(v){if(v!==sig||cruzando||!puede())return;var p=v.play();if(p&&p.then)p.then(function(){if(v===sig&&!cruzando)v.pause()},function(){})}
var guarda={},turno=0,entero=!!(window.fetch&&window.URL&&URL.createObjectURL);
function baja(u){if(!guarda[u]){guarda[u]=fetch(u,{priority:'high'}).then(function(x){if(!x.ok)throw 0;return x.blob()}).then(function(b){return URL.createObjectURL(b)});guarda[u].catch(function(){delete guarda[u]})}return guarda[u]}
function carga(v,n){var k=v._k=++turno,u=ruta(n);v._n=n;v._ok=false;v._ent=false;v._rep=0;v._t=0;v._c=Date.now();v.loop=false;v.classList.remove('ve','va');v.preload='auto';
 if(v.getAttribute('src')){v.removeAttribute('src');v.load()}
 function pon(src,ent){if(v._k!==k)return;v._ent=ent;v.src=src;v.load();
  
  if(cur)setTimeout(function(){if(v._k===k&&v===sig&&v.readyState<3)despierta(v)},900);
  else{clearTimeout(plazo);plazo=setTimeout(function(){if(!cur&&v===sig&&v._k===k&&!cruzando)entra()},ent?900:2500)}}
 if(entero&&cur)baja(u).then(function(o){pon(o,true)},function(){pon(u,false)});else pon(u,false)}
function marca(n){act=n;B.forEach(function(b,i){if(i===n)b.setAttribute('aria-current','true');else{b.removeAttribute('aria-current')}b.lastChild.style.transform='';b.classList.toggle('esp',i===n&&!!cur&&n!==cur._n)});nom.textContent=B[n].firstChild.textContent}
function estado(){bt.classList.toggle('sin',!cur);bt.classList.toggle('off',pausa);bt.setAttribute('aria-label',pausa?'Reproducir video':'Pausar video')}
function otra(v){return v===V[0]?V[1]:V[0]}
function primera(v){if(cur||v!==sig||cruzando)return;var b=v.buffered,h=b.length?b.end(b.length-1):0,t=Date.now()-v._c;
 if(v.readyState>2&&(h>=v.duration-.15||(h>1.5&&t>600)||t>2000)){clearTimeout(plazo);entra()}else setTimeout(function(){primera(v)},120)}
function falta(v){if(v._ent||v._rep)return false;var b=v.buffered;return !b.length||b.end(b.length-1)<v.duration-.15}
function prepara(){if(!cur||sig)return;if(pide<0&&falta(cur)){setTimeout(prepara,250);return}sig=otra(cur);carga(sig,pide>=0?pide:(cur._n+1)%B.length)}
function entra(){ 
 if(cruzando||!sig||(bloq&&!cur))return;cruzando=true;var viejo=cur,nuevo=sig,hecho=false;
 function ya(){if(hecho)return;hecho=true;nuevo.removeEventListener('timeupdate',ya);
  if(viejo)viejo.classList.add('va');if(viejo)viejo.classList.remove('ve');nuevo.classList.add('ve');cur=nuevo;sig=null;bloq=false;estado();if(!raf&&puede())raf=requestAnimationFrame(paso);if(pide<0||pide===nuevo._n){pide=-1;marca(nuevo._n)}
  setTimeout(function(){if(viejo){viejo.pause();viejo.classList.remove('va')}cruzando=false;prepara()},viejo?CRUCE*1000+60:0)}
 if(!puede()){ya();return}
 function no(){if(hecho)return;nuevo.removeEventListener('timeupdate',ya);hecho=true;cruzando=false;if(cur&&cur.ended)repite();if(!cur){bloq=true;pausa=true;estado();if(intentos++<4)setTimeout(insiste,1500)}}
 nuevo.addEventListener('timeupdate',ya);var pr=nuevo.play();if(pr&&pr.catch)pr.catch(function(e){if(!cur&&e&&e.name==='NotAllowedError')no()});
 
 setTimeout(function(){if(!hecho&&nuevo.currentTime===0)no()},cur?1500:4000)}
function insiste(){if(bloq&&!cur&&vis&&!document.hidden)inicia()}
function repite(){cur._rep++;cur.currentTime=0;corre(cur)}
function paso(){raf=0;if(!cur)return;
 var d=cur.duration||0,q=d-cur.currentTime;
 if(d&&act===cur._n)B[act].lastChild.style.transform='scaleX('+Math.min(1,cur.currentTime/(d-(sig&&lista(sig)?CRUCE:0)))+')';
 if(cur.currentTime<cur._t-1)cur._rep++;cur._t=cur.currentTime;
 if(d&&q<.6)cur.loop=!cruzando&&!(sig&&lista(sig));
 if(!cruzando&&sig&&lista(sig)&&(pide>=0||(d&&q<=CRUCE+.05)))entra();
 if(puede())raf=requestAnimationFrame(paso)}
function anda(){if(!puede())return;if(cur)corre(cur);if(!raf)raf=requestAnimationFrame(paso)}
function inicia(){bloq=false;pausa=false;estado();cruzando=false;entra();if(!raf)raf=requestAnimationFrame(paso)}
function para(){V.forEach(function(v){v.pause()})}
function ir(n){if(!cur){if(!sig)arranca();pide=n;marca(n);if(sig._n!==n)carga(sig,n);if(bloq||pausa)inicia();return}
 pausa=false;if(n===cur._n&&!cruzando){pide=-1;marca(n);estado();anda();return}
 estado();pide=n;marca(n);if(!cruzando){if(sig&&sig._n!==n||!sig){sig=otra(cur);carga(sig,n)}}anda()}
V.forEach(function(v){
 v.addEventListener('canplay',function(){primera(v)});
 v.addEventListener('canplaythrough',function(){v._ok=true;if(!cur&&v===sig){clearTimeout(plazo);entra()}else if(v===sig&&pide>=0&&pausa)entra()});
 v.addEventListener('progress',function(){if(!cur&&v===sig&&lista(v))entra()});
 v.addEventListener('ended',function(){if(v===cur&&!cruzando&&puede())repite()});
 v.addEventListener('error',function(){if(v===sig&&v.getAttribute('src')){if(v._ent){entero=false;carga(v,v._n);return}var n=v._n;sig=null;pide=-1;if(cur)marca(cur._n);setTimeout(function(){if(!sig){sig=cur?otra(cur):v;carga(sig,(n+1)%B.length)}},1500)}});
});
bt.onclick=function(){if(!cur&&sig){inicia();return}pausa=!pausa;estado();if(pausa)para();else{vis=true;if(cur)anda();else arranca()}};
B.forEach(function(b,n){b.onclick=function(){ir(n)}});
function arranca(){if(cur||sig)return;sig=V[0];carga(sig,act);
 if(!raf)raf=requestAnimationFrame(paso)}
if('IntersectionObserver' in window)new IntersectionObserver(function(e){vis=e[e.length-1].isIntersecting;if(vis)anda();else para()},{threshold:.05}).observe(caja);
document.addEventListener('visibilitychange',function(){if(document.hidden)para();else{insiste();anda()}});addEventListener('pageshow',function(){insiste();anda()});
['scroll','touchstart','pointerdown','wheel'].forEach(function(n){addEventListener(n,insiste,{passive:true})});
['touchend','click','keydown'].forEach(function(n){addEventListener(n,function(e){if(bloq&&!(e.target.closest&&e.target.closest('.tira')))inicia();else if(cur&&cur.paused&&!cur.ended)anda()},{passive:true})});
function gira(){if(!cur)return;var n=pide>=0?pide:cur._n;if(cruzando){setTimeout(gira,600);return}sig=otra(cur);pide=n;carga(sig,n);anda()}
if(cel.addEventListener)cel.addEventListener('change',gira);else cel.addListener(gira);
marca(0);estado();arranca();
})();

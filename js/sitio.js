(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
var WA='50242141321',MAIL='renta@construrentgg.com',MAILV='ventas@construrentgg.com',RENTA=50,VENTA=789,MIN=10,CLAVE='construrent-pedido-2';
var PRE=window.PRECIOS||null;
var PER={semana:['semana','semanas'],quincena:['quincena','quincenas'],mes:['mes','meses']},IX={semana:0,quincena:1,mes:2};
var EQ=Object.create(null);$$('.m').forEach(function(m){EQ[m.dataset.id]={n:$('.nom',m).textContent,img:$('img',m).getAttribute('src')}});
var ini=function(){return{v:2,items:{},op:{},per:'semana',num:1,and:{modo:'rentar',n:MIN,meses:1,en:false},lugar:''}};
var st=ini();
function limpia(o){var s=ini();if(!o||o.v!==2)return s;
 Object.keys(o.items||{}).forEach(function(k){var q=+o.items[k];if(EQ[k]&&q>0)s.items[k]=Math.min(20,Math.round(q))});
 if(s.items.rotomartillo&&o.op&&/^(8|16) kg$/.test(o.op.rotomartillo))s.op.rotomartillo=o.op.rotomartillo;
 if(PER[o.per])s.per=o.per;s.num=lim(o.num,1,24);
 var a=o.and||{};s.and.modo=a.modo==='comprar'?'comprar':'rentar';s.and.n=lim(a.n,s.and.modo==='rentar'?MIN:1,5000);s.and.meses=lim(a.meses,1,24);s.and.en=!!a.en;
 s.lugar=String(o.lugar||'').slice(0,120);return s}
function lim(x,a,b){x=Math.round(+x);return isFinite(x)?Math.max(a,Math.min(b,x)):a}
var Q=function(n){return 'Q'+n.toLocaleString('en-US')};
var pl=function(n,p){return n+' '+p[n===1?0:1]};
function totAnd(){var a=st.and;return a.modo==='rentar'?a.n*RENTA*a.meses:a.n*VENTA}
function fraseAnd(){var a=st.and;return a.modo==='rentar'?'Rentar '+pl(a.n,['módulo','módulos'])+' por '+pl(a.meses,PER.mes):'Comprar '+pl(a.n,['módulo','módulos'])}
function texto(soloAnd){
 var l=['Hola, Construrent.'],ids=Object.keys(st.items);
 if(ids.length){l.push('Quiero rentar por '+pl(st.num,PER[st.per])+':');ids.forEach(function(k){l.push('• '+nombre(k)+': '+st.items[k])})}
 if(soloAnd||st.and.en){l.push((ids.length?'Y andamios: ':'Andamios: ')+fraseAnd().toLowerCase()+' ('+Q(totAnd())+' con IVA, sin flete).')}
 if(st.lugar)l.push('Lugar de la obra: '+st.lugar);
 l.push('¿Me confirman '+(ids.length?'precio, ':'')+'disponibilidad y flete?');return l.join('\n')}
var nombre=function(k){return st.op[k]?'Rotomartillo de '+st.op[k]:EQ[k].n};
var wa=function(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t)};
function guarda(){try{var j=JSON.stringify(st);if(localStorage.getItem(CLAVE)!==j)localStorage.setItem(CLAVE,j)}catch(e){}}
function pinta(){
 var ids=Object.keys(st.items),nm=ids.reduce(function(s,k){return s+st.items[k]},0),a=st.and;
 $$('.m').forEach(function(m){var k=m.dataset.id,q=st.items[k]||0;m.classList.toggle('si',q>0);
  $('.toca',m).setAttribute('aria-pressed',q>0);$('.cant output',m).textContent=q||1;
  $$('[data-op]',m).forEach(function(b){b.setAttribute('aria-pressed',st.op[k]===b.dataset.op)});
  var e=$('.q',m);if(PRE){e.hidden=false;e.textContent=PRE[k]?Q(PRE[k][IX[st.per]]):'A cotizar'}});
 $$('input[data-per]').forEach(function(i){i.checked=i.value===st.per});
 $$('input[name=modo]').forEach(function(i){i.checked=i.value===a.modo});
 var r=a.modo==='rentar';
 $('#aPrecio').textContent=Q(r?RENTA:VENTA);$('#aUnidad').textContent=r?'por módulo al mes':'por módulo';
 $('#aMin').textContent=r?'Mínimo '+MIN:'Desde 1';if($('#aMin').classList.contains('mal')&&+$('#aN').value>5000)$('#aMin').textContent='Máximo 5,000';$('#aMeses').hidden=!r;
 var inp=$('#aN');if(document.activeElement!==inp)inp.value=a.n;
 $('#aMenos').disabled=a.n<=(r?MIN:1);$('#aMesN').textContent=a.meses;$('#aMesMenos').disabled=a.meses<=1;
 $$('.rap button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.n===a.n)});
 $('#aTotal').textContent=Q(totAnd());$('#aWa').href=wa(texto(true));$('#aWaT').textContent=(r?'Rentar':'Comprar')+' por WhatsApp';
 $('#aMas').textContent=a.en?'Quitar de mi pedido':'Agregar a mi pedido';$('#aMas').setAttribute('aria-pressed',a.en);
 var hay=nm>0||a.en;document.body.classList.toggle('con',hay);
 $('#bN').textContent=nm+(a.en?1:0);
 $('#bR').textContent=[nm?pl(nm,['máquina','máquinas'])+', '+pl(st.num,PER[st.per]):'',a.en?(nm?'andamios':'Andamios, '+pl(a.n,['módulo','módulos'])):''].filter(Boolean).join(' y ');
 var h=wa(texto());$('#bWa').href=h;$('#pWa').href=h;
 $('#pMail').href='mailto:'+(!Object.keys(st.items).length&&st.and.en&&st.and.modo==='comprar'?MAILV:MAIL)+'?subject='+encodeURIComponent('Cotización Construrent')+'&body='+encodeURIComponent(texto());
 var L=$('#lista'),foco=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.f;L.textContent='';
 ids.forEach(function(k){var d=document.createElement('div');d.className='it';
  d.innerHTML='<img alt="" src="'+EQ[k].img+'"><div><b></b><small></small></div><div class="cant"><button type="button" data-f="-'+k+'">−</button><output></output><button type="button" data-f="+'+k+'">+</button></div>';
  $('b',d).textContent=nombre(k);$$('button',d).forEach(function(b){b.setAttribute('aria-label',(b.dataset.f[0]==='-'?'Quitar: ':'Agregar: ')+nombre(k))});$('small',d).textContent=PRE?(PRE[k]?Q(PRE[k][IX[st.per]]*st.items[k]*st.num):'Precio a cotizar'):'';$('output',d).textContent=st.items[k];if(k==='rotomartillo'){var o=document.createElement('div');o.className='op2';['8 kg','16 kg'].forEach(function(p){var b=document.createElement('button');b.type='button';b.dataset.f='='+p;b.textContent=p;b.setAttribute('aria-pressed',st.op[k]===p);o.appendChild(b)});d.appendChild(o)}L.appendChild(d)});
 if(a.en){var d=document.createElement('div');d.className='it';
  d.innerHTML='<img alt="" src="img/andamio-mini.webp"><div><b>Andamios</b><small></small></div><button type="button" class="quita" data-f="and">Quitar</button>';
  $('small',d).textContent=fraseAnd()+', '+Q(totAnd());L.appendChild(d)}
 if(foco){var f=$('[data-f="'+foco+'"]',L)||$('button',L)||$('#cerrar');f.focus({preventScroll:true})}
 $('#pTiempo').hidden=!nm;$('#pCuantas').textContent={semana:'¿Cuántas semanas?',quincena:'¿Cuántas quincenas?',mes:'¿Cuántos meses?'}[st.per];
 $('#pNum').textContent=st.num;$('#pNumMenos').disabled=st.num<=1;
 var lu=$('#lugar');if(document.activeElement!==lu)lu.value=st.lugar;
 $('#pNota').textContent=nm&&!PRE?'Le confirmamos el precio de las máquinas y el flete por WhatsApp.':'El flete se cotiza aparte según el lugar de la obra.';
 if(!hay&&dlg.open){dlg.close();$('#muro .toca').focus({preventScroll:true})}
 guarda()}
var dlg=$('#pedido');
function pon(k,q){if(q>0)st.items[k]=Math.min(20,q);else{delete st.items[k];delete st.op[k]}pinta()}
$('#muro').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var m=b.closest('.m'),k=m.dataset.id,q=st.items[k]||0;
 if(b.dataset.op){st.op[k]=st.op[k]===b.dataset.op?undefined:b.dataset.op;if(!st.op[k])delete st.op[k];pinta();return}
 if(b.classList.contains('toca'))pon(k,q?0:1);else{pon(k,q+(+b.dataset.d));if(!st.items[k])$('.toca',m).focus()}});
document.addEventListener('change',function(e){var t=e.target;if(t.dataset.per!==undefined){st.per=t.value;pinta()}else if(t.name==='modo'){st.and.modo=t.value;if(t.value==='rentar')st.and.n=Math.max(MIN,st.and.n);pinta()}});
function modulos(n,esc){st.and.n=lim(n,st.and.modo==='rentar'?MIN:1,5000);pinta();if(!esc)$('#aN').value=st.and.n}
$('#aMenos').onclick=function(){modulos(st.and.n-1)};$('#aMasN').onclick=function(){modulos(st.and.n+1)};
$('#aN').addEventListener('input',function(){var v=Math.round(+this.value),m=st.and.modo==='rentar'?MIN:1,mal=!(v>=m&&v<=5000);$('#aMin').classList.toggle('mal',mal);if(mal)$('#aMin').textContent=v>5000?'Máximo 5,000':(st.and.modo==='rentar'?'Mínimo '+MIN:'Desde 1');else modulos(v,1);if(mal)$('#aTotal').textContent='–'});
$('#aN').addEventListener('blur',function(){$('#aMin').classList.remove('mal');modulos(this.value)});
$('#aN').addEventListener('keydown',function(e){if(e.key==='Enter')this.blur()});
$$('.rap button').forEach(function(b){b.onclick=function(){modulos(+b.dataset.n)}});
$('#aMesMenos').onclick=function(){st.and.meses=lim(st.and.meses-1,1,24);pinta()};$('#aMesMas').onclick=function(){st.and.meses=lim(st.and.meses+1,1,24);pinta()};
$('#aMas').onclick=function(){st.and.en=!st.and.en;pinta()};
$('#ver').onclick=function(){dlg.showModal()};$('#cerrar').onclick=function(){dlg.close()};
var fuera=false;dlg.addEventListener('pointerdown',function(e){fuera=e.target===dlg});dlg.addEventListener('click',function(e){if(e.target===dlg&&fuera)dlg.close()});
$('#lista').addEventListener('click',function(e){var b=e.target.closest('[data-f]');if(!b)return;var f=b.dataset.f;if(f==='and'){st.and.en=false;pinta();return}
 if(f[0]==='='){var p=f.slice(1);if(st.op.rotomartillo===p)delete st.op.rotomartillo;else st.op.rotomartillo=p;pinta();return}
 var k=f.slice(1);pon(k,(st.items[k]||0)+(f[0]==='+'?1:-1))});
$('#pNumMenos').onclick=function(){st.num=lim(st.num-1,1,24);pinta()};$('#pNumMas').onclick=function(){st.num=lim(st.num+1,1,24);pinta()};
$('#lugar').addEventListener('input',function(){st.lugar=this.value.trim();pinta()});
$('#copiar').onclick=function(){var t=texto(),av=$('#aviso'),ok=function(){av.textContent='Pedido copiado.'},no=function(){
  var a=document.createElement('textarea');a.value=t;dlg.appendChild(a);a.select();var r=false;try{r=document.execCommand('copy')}catch(e){}a.remove();$('#copiar').focus();av.textContent=r?'Pedido copiado.':'No se pudo copiar. Escríbanos por WhatsApp.'};
 if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,no);else no();setTimeout(function(){av.textContent=''},4000)};
addEventListener('storage',function(e){if(e.key===CLAVE&&e.newValue)try{st=limpia(JSON.parse(e.newValue));pinta()}catch(x){}});
var tocado=false;['touchstart','wheel','keydown','pointerdown'].forEach(function(e){addEventListener(e,function(){tocado=true},{passive:true,once:true})});
function abre(g){if(g)st=limpia(g);else try{st=limpia(JSON.parse(localStorage.getItem(CLAVE)))}catch(e){}
 var q=/[?&#]agregar[=-]([a-z-]+)/.exec(location.search+location.hash);if(q&&EQ[q[1]]){if(!st.items[q[1]])st.items[q[1]]=1;try{history.replaceState(null,'',location.pathname+'#maquinaria')}catch(e){}}
 var co=location.hash==='#comprar-andamios',re=location.hash==='#rentar-andamios';if(co||re){st.and.modo=co?'comprar':'rentar';if(re)st.and.n=Math.max(MIN,st.and.n);try{history.replaceState(null,'','#andamios')}catch(e){}}
 if(PRE)$('#conf').hidden=true;pinta();
 if(co||re)$('#andamios').scrollIntoView({behavior:'instant'});
 if(q&&EQ[q[1]])[60,500,1100].forEach(function(t){setTimeout(function(){if(!tocado)$('.m[data-id="'+q[1]+'"]').scrollIntoView({block:'center',behavior:'instant'})},t)})}
abre();
})();

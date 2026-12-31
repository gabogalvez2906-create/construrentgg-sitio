
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},L=$('kL'),A=$('kA'),G=$('kG'),U=$('kU');if(!L||!U)return;
var M={2000:[351,579,579,232],3000:[425,580,580,212],4000:[532,527,527,234]};
function v(c,u){var s=c.value.trim();return (u?/^(\d+([.,]\d*)?|[.,]\d+)\s*(cm)?$/i:/^(\d+([.,]\d*)?|[.,]\d+)\s*m?$/i).test(s)?parseFloat(s.replace(',','.')):0}
function sube(x,d){var p=Math.pow(10,d);return Math.ceil(Math.round(x*p*1e6)/1e6)/p}
function calc(){
 var l=v(L),a=v(A),g=v(G,1),u=M[U.value],ok=l>0&&a>0&&g>0,gr=ok&&l*a*g/100>100,fino=ok&&!gr&&g<3,poco=ok&&!fino&&l*a*g/100<.01,s=ok&&!gr&&!fino&&!poco,m=s?l*a*g/100*1.05:0,k=s?sube(m*u[0]/42.5,0):0;
 var t=function(i,x){$(i).textContent=s?x:'–'},n=function(x){return x.toLocaleString('en-US')},d=function(x){return x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' m³'};
 t('kV',d(m));t('kS',n(k));t('kR',d(sube(m*u[1]/1000,2)));t('kP',d(sube(m*u[2]/1000,2)));t('kW',n(Math.floor(Math.round(m*u[3]*1e6)/1e6))+' litros');t('kC',U.value==='4000'?'–':n(Math.ceil(k/2)));
 $('kNota').textContent=!ok?[L,A,G].some(function(c){return !c.value.trim()})?'Ponga el largo, el ancho y el grueso.':'Escriba solo números, mayores que cero.':fino?'El grueso va en centímetros: 10 cm, no 0.10.':poco?'Revise las medidas: el largo y el ancho van en metros.':gr?'Para esa medida, escríbanos y lo vemos con usted.':'Incluye 5% más por lo que se pierde al fundir. '+(U.value==='4000'?'Es solo para presupuestar: para 4,000 psi pida concreto premezclado o, si lo hace en obra, un diseño de mezcla por peso y cilindros de prueba.':U.value==='2000'?'Solo para piso o banqueta donde camina gente.':'Es para comprar material; la mezcla la aprueba quien dirige la obra.');
 $('kWa').href='https://wa.me/50242141321?text='+encodeURIComponent('Hola, Construrent. '+(s?'Voy a fundir '+l+' × '+a+' m y '+g+' cm de grueso, unos '+d(m)+' de concreto de '+n(+U.value)+' psi'+(U.value==='4000'?', con diseño de mezcla':'')+'. ':'')+'Quiero rentar una concretera de 2 sacos. ¿Me confirman precio y disponibilidad?');
}
[L,A,G].forEach(function(c){c.addEventListener('input',calc)});U.addEventListener('change',calc);calc();
})();

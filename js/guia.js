
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},L=$('cL'),A=$('cA');if(!L||!A)return;
var q=function(n){return 'Q'+String(n).replace(/\B(?=(\d{3})+$)/g,',')},r=function(v){return Math.round(v*1e6)/1e6};
function v(c){var s=c.value.trim();return /^(\d+([.,]\d*)?|[.,]\d+)\s*m?$/i.test(s)?parseFloat(s.replace(',','.')):0}
function calc(){
 var l=v(L),a=v(A),ok=l>0&&a>0,gr=ok&&(l>500||a>20),s=ok&&!gr,n=s?Math.ceil(r(l/1.83))*Math.ceil(r(a/1.52)):0;
 $('cN').textContent=s?n.toLocaleString('en-US'):'–';$('cR').textContent=s?q(Math.max(n,10)*50):'–';$('cC').textContent=s?q(n*789):'–';
 $('cNota').textContent=!ok?'Ponga el largo y el alto del muro, en metros.':gr?'Para esa medida, escríbanos y lo vemos con usted.':n<10?'La renta se cobra desde 10 módulos. Con IVA. El flete se cotiza aparte.':'Con IVA. El flete se cotiza aparte.';
 $('cWa').href='https://wa.me/50242141321?text='+encodeURIComponent(ok?'Hola, Construrent. Mi muro mide '+l+' m de largo por '+a+' m de alto.'+(s?' La calculadora me dio hasta '+n+(n===1?' módulo.':' módulos.'):'')+' ¿Me confirman cuántos módulos de andamio necesito?':'Hola, Construrent. Quiero saber cuántos módulos de andamio necesito.');
}
L.addEventListener('input',calc);A.addEventListener('input',calc);calc();
})();

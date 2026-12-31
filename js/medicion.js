(function(){
'use strict';
if(location.hostname!=='construrentgg.com')return;
var ID='G-G2BT65619B';
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments)}
gtag('js',new Date());
gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(ID);document.head.appendChild(s);
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
 var h=a.getAttribute('href'),ev=h.indexOf('https://wa.me/')===0?'contacto_whatsapp':h.indexOf('mailto:')===0?'contacto_correo':'';if(!ev)return;
 var z=a.closest('dialog,aside,footer,header,section');
 gtag('event',ev,{pagina:location.pathname,bloque:z?(z.id||z.className||z.tagName.toLowerCase()).split(' ')[0]:'pagina'});
},true);
})();

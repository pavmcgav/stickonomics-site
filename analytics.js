(function(){
var me=document.currentScript,id=me&&me.getAttribute('data-id'),priv=(me&&me.getAttribute('data-privacy'))||'privacy.html';
if(!id)return;
var KEY='sk-consent';
function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
function put(v){try{localStorage.setItem(KEY,v)}catch(e){}}
var loaded=false;
function load(){
if(navigator.globalPrivacyControl===true){stop();return;}
if(loaded)return;loaded=true;
window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());
gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
var t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);
document.head.appendChild(t);
}
function stop(){
window['ga-disable-'+id]=true;
var h='';try{h=location.hostname||''}catch(e){}
var ds=[''],p=h.split('.');
for(var i=0;i<p.length-1;i++){var d=p.slice(i).join('.');ds.push(d,'.'+d);}
var x=';expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();
if(n==='_ga'||n==='_gid'||n.indexOf('_ga_')===0||n.indexOf('_gat')===0)ds.forEach(function(d){document.cookie=n+'='+x+(d?';domain='+d:'');});});
}
function refocus(){
var t=document.querySelector('[data-consent-open]')||document.querySelector('main');
if(t){if(!t.hasAttribute('tabindex')&&t.tagName!=='BUTTON')t.setAttribute('tabindex','-1');try{t.focus()}catch(e){}}
}
function banner(){
if(document.querySelector('.consent'))return;
var d=document.createElement('div');d.className='consent';d.setAttribute('role','region');d.setAttribute('aria-label','Analytics choice');
var p=document.createElement('p');
p.textContent='May we count visits with Google Analytics? It sets cookies and tells Google about your visit. ';
var a=document.createElement('a');a.href=priv;a.textContent='Privacy details';p.appendChild(a);
var box=document.createElement('div');
[['granted','Accept'],['denied','Reject']].forEach(function(o){
var b=document.createElement('button');b.type='button';b.textContent=o[1];
b.addEventListener('click',function(){put(o[0]);d.remove();document.body.style.paddingBottom='';refocus();if(o[0]==='granted')load();else stop();});
box.appendChild(b);});
d.appendChild(p);d.appendChild(box);document.body.appendChild(d);document.body.style.paddingBottom=(d.offsetHeight||120)+'px';
}
var c=get();
if(navigator.globalPrivacyControl===true)stop();
else if(c==='granted')load();
else if(c==='denied')stop();
else banner();
document.addEventListener('click',function(e){
if(e.target&&e.target.hasAttribute&&e.target.hasAttribute('data-consent-open'))banner();});
})();

/* Millennial Corporate: customer account (sign in, favourites, saved details).
   Front-end only: accounts live in this browser (localStorage). Guests can still order without signing in. */
(function(){
var UK='mc_users_v1',SK='mc_session_v1',FK='mc_fav_v1';
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function W(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function norm(s){s=String(s||'').trim().toLowerCase();return s.indexOf('@')>-1?s:s.replace(/[\s-]/g,'').replace(/^\+?88/,'')}
function hash(p,salt){var t=salt+':'+p;
 if(window.crypto&&crypto.subtle&&window.TextEncoder)return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)).then(function(h){return [].map.call(new Uint8Array(h),function(x){return('0'+x.toString(16)).slice(-2)}).join('')});
 var h=5381;for(var i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return Promise.resolve('d'+h)}
var A=window.MCAcct={norm:norm,
 user:function(){var id=localStorage.getItem(SK);return id?(J(UK,{})[id]||null):null},
 save:function(u){var a=J(UK,{});a[u.id]=u;W(UK,a)},
 logout:function(){try{localStorage.removeItem(SK)}catch(e){}mark();paint();document.dispatchEvent(new Event('mcauth'))},
 favs:function(){var u=A.user();return u?(J(FK,{})[u.id]||[]):[]},
 fav:function(s){var u=A.user();if(!u)return;var a=J(FK,{}),l=a[u.id]||[],i=l.indexOf(s);if(i<0)l.push(s);else l.splice(i,1);a[u.id]=l;W(FK,a);paint();document.dispatchEvent(new Event('mcauth'));return i<0},
 open:open};

function slugOf(b){var pc=b.closest('.pc'),a=pc&&pc.querySelector('a.pimg'),m=a&&/[?&]p=([^&]+)/.exec(a.getAttribute('href')||'');
 if(m)return decodeURIComponent(m[1]);return new URLSearchParams(location.search).get('p')}
function paint(){var f=A.favs();[].forEach.call(document.querySelectorAll('.wish'),function(b){var s=slugOf(b);if(s)b.setAttribute('aria-pressed',f.indexOf(s)>-1?'true':'false')})}
function letter(u){var n=String(u&&(u.name||(u.profile&&u.profile.name))||'').trim();return n?Array.from(n)[0].toUpperCase():'?'}
A.letter=letter;
function mark(){var u=A.user();[].forEach.call(document.querySelectorAll('a[aria-label="Account"]'),function(a){a.classList.toggle('mcin',!!u);if(u)a.setAttribute('data-l',letter(u));else a.removeAttribute('data-l');a.setAttribute('role','button');a.setAttribute('tabindex','0');a.title=u?'My account':'Sign in'})}

var css='a[aria-label="Account"]{position:relative;cursor:pointer}a[aria-label="Account"].mcin::after{content:"";position:absolute;top:5px;right:5px;width:8px;height:8px;border-radius:50%;background:#35d07f;border:2px solid #071120}'+
'.mca-ov{position:fixed;inset:0;z-index:400;display:grid;place-items:center;padding:16px;background:rgba(3,8,16,.6);opacity:0;visibility:hidden;transition:.25s}.mca-ov.open{opacity:1;visibility:visible}'+
'.mca{position:relative;width:min(380px,100%);background:#0a1626;color:#e6edf7;border:1px solid rgba(150,195,240,.16);border-radius:16px;padding:22px;font-family:Inter,system-ui,sans-serif}'+
'.mca-x{position:absolute;top:10px;right:12px;border:0;background:none;color:#9db0c7;font-size:24px;cursor:pointer;line-height:1}'+
'.mca-t{display:flex;gap:18px;margin-bottom:16px;border-bottom:1px solid rgba(150,195,240,.14)}.mca-t button{border:0;background:none;color:#9db0c7;font:inherit;font-size:14px;padding:6px 0 10px;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px}.mca-t .on{color:#fff;border-color:#2d95d6}'+
'.mca form{display:grid;gap:10px}.mca input{width:100%;height:42px;border-radius:8px;border:1px solid rgba(150,195,240,.18);background:transparent;color:inherit;padding:0 12px;font:inherit;font-size:16px;outline:0}.mca input:focus{border-color:#2d95d6}'+
'.mca-e{color:#ff9a9a;font-size:12px;min-height:0}.mca-e:empty{display:none}.mca-b{height:44px;border:0;border-radius:999px;background:#fff;color:#071120;font-weight:700;font-size:12px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}.mca-b:hover{background:#2d95d6;color:#fff}'+
'.mca-s{margin:14px 0 0;font-size:12px;color:#9db0c7;text-align:center}.mca-s a{text-decoration:underline}'+
'.mca{max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto}.mca[hidden],.mca [hidden]{display:none!important}.mca-r{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
'.mca-g{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:44px;border-radius:999px;border:1px solid rgba(150,195,240,.28);background:transparent;color:#fff;font:inherit;font-size:14px;cursor:pointer}.mca-g:hover{background:rgba(255,255,255,.08)}.mca-g svg{width:18px;height:18px;flex:none}'+
'.mca-or{display:flex;align-items:center;gap:12px;margin:14px 0;color:#9db0c7;font-size:12px}.mca-or::before,.mca-or::after{content:"";flex:1;height:1px;background:rgba(150,195,240,.14)}'+
'.mca-ck{display:flex;align-items:center;gap:10px;font-size:14px;cursor:pointer}.mca-ck input{-webkit-appearance:none;appearance:none;flex:none;width:20px;height:20px;padding:0;margin:0;border:1.5px solid rgba(150,195,240,.4);border-radius:5px;display:grid;place-items:center;cursor:pointer}.mca-ck input:checked{background:#fff;border-color:#fff}.mca-ck input:checked::after{content:"";width:9px;height:5px;border:solid #071120;border-width:0 0 2px 2px;transform:rotate(-45deg) translate(1px,-1px)}'+
'a[aria-label="Account"].mcin[data-l] svg{display:none}a[aria-label="Account"].mcin[data-l]::before{content:attr(data-l);font-family:Outfit,Inter,system-ui,sans-serif;font-size:17px;font-weight:500;color:#fff;line-height:1}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* Google sign-in: paste your Google OAuth "Web client ID" here to switch it on (Google Cloud Console > Credentials). It only works on a real https:// site, not from a local file. */
var GOOGLE_CLIENT_ID='';
var GSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-4.9 3.4-8.4z"/><path fill="#34A853" d="M12 24c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.3 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.6 14.7a7.2 7.2 0 0 1 0-4.6v-3H1.8a12 12 0 0 0 0 10.7z"/><path fill="#EA4335" d="M12 4.8c1.7 0 3.2.6 4.4 1.7l3.3-3.3A12 12 0 0 0 1.8 7.1l3.8 3C6.5 6.8 9 4.8 12 4.8z"/></svg>';
var ov,mode='in',after=null;
function build(){if(ov)return;ov=document.createElement('div');ov.className='mca-ov';
 ov.innerHTML='<div class="mca" role="dialog" aria-modal="true" aria-label="Account"><button type="button" class="mca-x" aria-label="Close">&times;</button>'+
 '<div class="mca-t"><button type="button" data-m="in" class="on">Sign in</button><button type="button" data-m="up">Create account</button></div>'+
 '<div id="mca-gw"><button type="button" class="mca-g" id="mca-g">'+GSVG+'Sign in with Google</button><div class="mca-or"><span>or</span></div></div>'+
 '<form novalidate>'+
 '<div class="mca-r" id="mca-nm" hidden><input id="mca-fn" placeholder="First name *" autocomplete="given-name"><input id="mca-ln" placeholder="Last name" autocomplete="family-name"></div>'+
 '<input id="mca-id" type="text" placeholder="Gmail or mobile number" autocomplete="username" inputmode="email">'+
 '<input id="mca-ph" type="tel" placeholder="Contact no" autocomplete="tel" inputmode="tel" hidden>'+
 '<input id="mca-pw" type="password" placeholder="Password" autocomplete="current-password">'+
 '<input id="mca-pw2" type="password" placeholder="Re-write password" autocomplete="new-password" hidden>'+
 '<label class="mca-ck" id="mca-hw" hidden><input type="checkbox" id="mca-hu">I am a human</label>'+
 '<div class="mca-e" role="alert"></div><button class="mca-b" type="submit">Sign in</button></form>'+
 '<p class="mca-s">No account needed to order: <a href="checkout.html">check out as a guest</a> anytime.</p></div>';
 document.body.appendChild(ov);
 ov.onclick=function(e){if(e.target===ov||e.target.closest('.mca-x'))close();var t=e.target.closest('[data-m]');if(t)setMode(t.dataset.m);if(e.target.closest('#mca-g'))google()};
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('open'))close()});
 ov.querySelector('form').onsubmit=submit}
function q(i){return ov.querySelector('#mca-'+i)}
function setMode(m){mode=m;var up=m==='up';
 q('nm').hidden=!up;q('ph').hidden=!up;q('pw2').hidden=!up;q('hw').hidden=!up;q('gw').hidden=up;
 q('id').placeholder=up?'Gmail *':'Gmail or mobile number';q('id').autocomplete=up?'email':'username';
 ov.querySelector('.mca-b').textContent=up?'Create account':'Sign in';
 q('pw').placeholder=up?'Password (6+ characters)':'Password';q('pw').autocomplete=up?'new-password':'current-password';
 [].forEach.call(ov.querySelectorAll('[data-m]'),function(b){b.classList.toggle('on',b.dataset.m===m)});err('')}
function open(cb,m){build();after=typeof cb==='function'?cb:null;setMode(m||'in');ov.classList.add('open');setTimeout(function(){q(m==='up'?'fn':'id').focus()},60)}
function close(){if(ov)ov.classList.remove('open')}
function err(t){if(ov)ov.querySelector('.mca-e').textContent=t}
function done(u){try{localStorage.setItem(SK,u.id)}catch(e){}close();mark();paint();document.dispatchEvent(new Event('mcauth'));if(after){var f=after;after=null;f()}}
var MAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,TEL=/^01[3-9]\d{8}$/;
function submit(e){e.preventDefault();
 var all=J(UK,{}),id=norm(q('id').value),pw=q('pw').value;
 if(mode==='up'){
  var fn=q('fn').value.trim(),ln=q('ln').value.trim(),ph=norm(q('ph').value);
  if(!fn)return err('Please enter your first name');
  if(!MAIL.test(id))return err('Enter a valid Gmail address');
  if(ph&&!TEL.test(ph))return err('Enter a valid contact number (01XXXXXXXXX)');
  if(pw.length<6)return err('Password must be at least 6 characters');
  if(pw!==q('pw2').value)return err('Passwords do not match');
  if(!q('hu').checked)return err('Please confirm that you are a human');
  if(all[id])return err('An account already exists with this Gmail. Please sign in.');
  var salt=Math.random().toString(36).slice(2),nm=(fn+' '+ln).trim();
  hash(pw,salt).then(function(h){var u={id:id,name:nm,salt:salt,hash:h,profile:{first:fn,last:ln,name:nm,phone:ph,email:id}};A.save(u);done(u)})
 }else{
  if(!MAIL.test(id)&&!TEL.test(id))return err('Enter your Gmail or mobile number (01XXXXXXXXX)');
  if(!pw)return err('Enter your password');
  var u=all[id];
  if(!u&&TEL.test(id))for(var k in all){if(norm(all[k].profile&&all[k].profile.phone)===id){u=all[k];break}}
  if(!u)return err('No account found. Create one first.');
  if(!u.hash)return err('This account uses Google. Please use Sign in with Google.');
  hash(pw,u.salt).then(function(h){h===u.hash?done(u):err('Wrong password')})
 }}
/* Google: popup flow with Google Identity Services; creates/opens the local account for that Gmail */
function gUser(info){var id=norm(info.email||'');if(!MAIL.test(id))return err('Google did not return an email address');
 var all=J(UK,{}),u=all[id];
 if(!u){var fn=info.given_name||String(info.name||'').split(' ')[0]||'',ln=info.family_name||'',nm=(fn+' '+ln).trim()||id;
  u={id:id,name:nm,salt:'',hash:'',provider:'google',profile:{first:fn,last:ln,name:nm,phone:'',email:id}};A.save(u)}
 done(u)}
function google(){
 if(!GOOGLE_CLIENT_ID)return err('Google sign-in is not connected yet. Add the Google Client ID in account.js to turn it on.');
 function go(){try{google_tc=google_tc||window.google.accounts.oauth2.initTokenClient({client_id:GOOGLE_CLIENT_ID,scope:'openid email profile',callback:function(r){
   if(!r||!r.access_token)return err('Google sign-in was cancelled');
   fetch('https://www.googleapis.com/oauth2/v3/userinfo',{headers:{Authorization:'Bearer '+r.access_token}}).then(function(x){return x.json()}).then(gUser).catch(function(){err('Could not reach Google. Try again.')})}});
  google_tc.requestAccessToken()}catch(x){err('Google sign-in could not start')}}
 if(window.google&&window.google.accounts&&window.google.accounts.oauth2)return go();
 var sc=document.createElement('script');sc.src='https://accounts.google.com/gsi/client';sc.async=true;sc.onload=go;sc.onerror=function(){err('Could not load Google sign-in. Check your connection.')};document.head.appendChild(sc)}
var google_tc=null;

document.addEventListener('click',function(e){
 var t=e.target.closest?e.target:e.target.parentElement;if(!t)return;
 if(t.closest('a[aria-label="Account"]')){e.preventDefault();e.stopPropagation();A.user()?location.href='account.html':open();return}
 var w=t.closest('.wish');
 if(w){var s=slugOf(w);if(!s)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  if(!A.user()){open(function(){A.fav(s)});return}A.fav(s)}
},true);
document.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.matches&&e.target.matches('a[aria-label="Account"]'))e.target.click()});
var raf;new MutationObserver(function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)}).observe(document.documentElement,{childList:true,subtree:true});
function init(){mark();paint()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.addEventListener('pageshow',init);
})();

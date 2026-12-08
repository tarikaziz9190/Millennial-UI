(function(){
  if(document.getElementById('mw-chat'))return;
  var num='8801317201109';
  var css='#mw-chat{position:fixed;right:20px;bottom:20px;z-index:9999;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:inherit}'
  +'#mw-chat .mw-opt{display:flex;align-items:center;gap:10px;text-decoration:none;opacity:0;transform:translateY(10px) scale(.9);pointer-events:none;transition:.22s}'
  +'#mw-chat.open .mw-opt{opacity:1;transform:none;pointer-events:auto}'
  +'#mw-chat .mw-opt span{background:#fff;color:#071120;font-size:13px;font-weight:600;padding:6px 12px;border-radius:20px;box-shadow:0 4px 14px rgba(0,0,0,.18);white-space:nowrap}'
  +'#mw-chat .mw-ic{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.25)}'
  +'#mw-chat .mw-ic svg{width:26px;height:26px;fill:#fff}'
  +'#mw-chat .mw-live .mw-ic{background:#071120}#mw-chat .mw-wa .mw-ic{background:#25D366}#mw-chat .mw-sms .mw-ic{background:#0a84ff}'
  +'#mw-chat button{width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,.3);position:relative;transition:transform .2s}'
  +'#mw-chat button:hover{transform:scale(1.06)}'
  +'#mw-chat button svg{width:32px;height:32px;fill:#fff;position:absolute;transition:.2s}'
  +'#mw-chat button .mw-x{opacity:0;transform:rotate(-90deg)}'
  +'#mw-chat.open button .mw-x{opacity:1;transform:none}#mw-chat.open button .mw-c{opacity:0;transform:rotate(90deg)}'
  +'#mw-chat button:not(.x)::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25D366;animation:mwp 2s infinite}'
  +'#mw-chat.open button::before{display:none}'
  +'@keyframes mwp{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.5);opacity:0}}'
  +'@media(max-width:600px){#mw-chat{right:14px;bottom:14px}}'
  +'#mw-panel{position:fixed;right:20px;bottom:96px;width:350px;max-width:calc(100vw - 28px);height:480px;max-height:calc(100vh - 120px);background:#fff;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:10000;display:none;flex-direction:column;overflow:hidden;font:14px/1.4 system-ui,sans-serif;color:#071120}'
  +'#mw-panel.show{display:flex}'
  +'#mw-panel header{background:#071120;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}#mw-panel header b{display:block;font-size:15px}#mw-panel header small{opacity:.7;font-size:12px}'
  +'#mw-panel header i{cursor:pointer;font-style:normal;font-size:22px;padding:0 4px}'
  +'#mw-msgs{flex:1;overflow:auto;padding:14px;background:#f3f5f9;display:flex;flex-direction:column;gap:8px}'
  +'#mw-msgs div{max-width:80%;padding:8px 12px;border-radius:14px;word-wrap:break-word;white-space:pre-wrap}'
  +'#mw-msgs .me{align-self:flex-end;background:#0a4fd6;color:#fff;border-bottom-right-radius:4px}#mw-msgs .them{align-self:flex-start;background:#fff;border-bottom-left-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.1)}'
  +'#mw-panel form{display:flex;gap:8px;padding:10px;border-top:1px solid #e3e7ee;background:#fff}'
  +'#mw-panel input{background:#fff!important;color:#071120!important;box-shadow:none!important;outline:0;flex:1;border:1px solid #d5dae3;border-radius:20px;padding:9px 14px;font:inherit;min-width:0}'
  +'#mw-panel form button{all:unset;cursor:pointer;background:#0a4fd6;color:#fff;border-radius:20px;padding:9px 16px;font-weight:600}'
  +'#mw-pre{padding:18px;display:flex;flex-direction:column;gap:10px;flex:1;background:#f3f5f9}#mw-pre p{margin:0 0 4px}'
  +'#mw-pre input{border-radius:10px}#mw-pre button{all:unset;cursor:pointer;text-align:center;background:#0a4fd6;color:#fff;border-radius:10px;padding:11px;font-weight:600}'
  +'#mw-chat .mw-dot{position:absolute;top:2px;right:2px;width:14px;height:14px;background:#e5232d;border-radius:50%;border:2px solid #fff;display:none}'
  +'@media(max-width:600px){#mw-panel{right:7px;bottom:86px}}';
  var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  var wa='<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2z"/></svg>';
  var sms='<svg viewBox="0 0 24 24"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zM7 9h10v2H7zm0-3h10v2H7zm0 6h7v2H7z"/></svg>';
  var d=document.createElement('div');d.id='mw-chat';
  d.innerHTML='<a class="mw-opt mw-live" href="#" id="mw-live"><span>Support</span><div class="mw-ic">'+sms+'</div></a><a class="mw-opt mw-wa" href="https://wa.me/'+num+'?text=Hello%2C%20I%20would%20like%20to%20ask%20about%20your%20products." target="_blank" rel="noopener"><span>WhatsApp</span><div class="mw-ic">'+wa+'</div></a>'
  +'<button type="button" aria-label="Chat with us" aria-expanded="false">'
  +wa.replace('<svg','<svg class="mw-c"')+'<svg class="mw-x" viewBox="0 0 24 24"><path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12z"/></svg></button>';
  document.body.appendChild(d);
  var b=d.querySelector('button');
  b.addEventListener('click',function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  document.addEventListener('click',function(e){if(!d.contains(e.target)){d.classList.remove('open');b.setAttribute('aria-expanded','false')}});

  /* ---- live chat panel ---- */
  var panel=document.createElement('div');panel.id='mw-panel';
  panel.innerHTML='<header><div><b>Millennial Support</b><small>We usually reply within minutes</small></div><i id="mw-close" aria-label="Close">&times;</i></header>'
  +'<div id="mw-pre"><p>Hi! 👋 Please tell us who you are to start chatting.</p><input id="mw-name" placeholder="Your name" maxlength="60"><input id="mw-phone" placeholder="Phone (optional)" maxlength="25"><button type="button" id="mw-start">Start chat</button></div>'
  +'<div id="mw-msgs" style="display:none"></div><form id="mw-form" style="display:none"><input id="mw-text" placeholder="Type a message..." autocomplete="off" maxlength="1000"><button type="submit">Send</button></form>';
  document.body.appendChild(panel);
  var dot=document.createElement('span');dot.className='mw-dot';b.appendChild(dot);
  var lastAdmin=0,cust=null,unlisten=null,loaded=false,seenKey='mc_seen';
  try{cust=JSON.parse(localStorage.getItem('mc_cust'))}catch(e){}
  function $(i){return document.getElementById(i)}
  function loadBackend(){
    if(loaded)return Promise.resolve();loaded=true;
    function ld(src){return new Promise(function(r,j){var x=document.createElement('script');x.src=src;x.onload=r;x.onerror=j;document.head.appendChild(x)})}
    return ld('chat-config.js').then(function(){return ld('chat-backend.js')}).then(function(){return MC.ready()});
  }
  function render(list){
    var box=$('mw-msgs');box.innerHTML='';
    var g=document.createElement('div');g.className='them';g.textContent='Hello! How can we help you today?';box.appendChild(g);
    list.forEach(function(m){var e=document.createElement('div');e.className=m.from==='customer'?'me':'them';e.textContent=m.text;box.appendChild(e)});
    box.scrollTop=box.scrollHeight;
    var admin=lastAdmin=list.filter(function(m){return m.from==='admin'}).length;
    if(panel.classList.contains('show')){try{localStorage.setItem(seenKey,admin)}catch(e){}dot.style.display='none'}
    else{var seen=0;try{seen=+localStorage.getItem(seenKey)||0}catch(e){}dot.style.display=admin>seen?'block':'none'}
  }
  function enter(){
    $('mw-pre').style.display='none';$('mw-msgs').style.display='flex';$('mw-form').style.display='flex';
    if(!unlisten)unlisten=MC.customer.listen(cust.id,render);
    setTimeout(function(){$('mw-text').focus()},50);
  }
  function openPanel(){
    panel.classList.add('show');d.classList.remove('open');
    loadBackend().then(function(){if(cust)enter();dot.style.display='none';try{localStorage.setItem(seenKey,lastAdmin)}catch(e){}}).catch(function(){panel.querySelector('small').textContent='Chat unavailable right now - use WhatsApp'});
  }
  $('mw-live').addEventListener('click',function(e){e.preventDefault();openPanel()});
  $('mw-close').addEventListener('click',function(){panel.classList.remove('show')});
  $('mw-start').addEventListener('click',function(){
    var n=$('mw-name').value.trim();if(!n){$('mw-name').focus();return}
    cust={id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,8),name:n,phone:$('mw-phone').value.trim()};
    try{localStorage.setItem('mc_cust',JSON.stringify(cust))}catch(e){}
    enter();
  });
  $('mw-form').addEventListener('submit',function(e){
    e.preventDefault();var t=$('mw-text').value.trim();if(!t||!cust)return;$('mw-text').value='';
    MC.customer.send(cust.id,{name:cust.name,phone:cust.phone,page:location.pathname.split('/').pop()||'index.html'},t);
  });
  /* background check for new replies if customer already chatted */
  if(cust){loadBackend().then(function(){if(!unlisten)unlisten=MC.customer.listen(cust.id,render)}).catch(function(){})}
})();

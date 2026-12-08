/* Millennial Corporate: shared cart (all pages).
   - Cart is saved in the browser (localStorage), so it follows the visitor from page to page.
   - Add to Cart  : MCCart.add(product, {color,size,qty})  -> badge goes up + side panel opens with Check Out
   - Buy Now      : MCCart.buyNow(product, {color,size,qty}) -> straight to checkout.html with only that item
   - product = an entry of MC.PRODUCTS (products.js) or the product name / slug as text */
(function(){
var KEY='mc_cart_v1',BUYKEY='mc_buynow_v1',CHECKOUT='checkout.html';

function mk(key,store){
 return {
  get:function(){try{var a=JSON.parse(store.getItem(key));return Array.isArray(a)?a:[]}catch(e){return[]}},
  set:function(a){try{store.setItem(key,JSON.stringify(a))}catch(e){}}
 };
}
var cart=mk(KEY,localStorage),buy=mk(BUYKEY,sessionStorage);

function money(n){return '\u09f3'+Number(n||0).toLocaleString('en-US')}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function keyOf(it){return it.id+'|'+(it.color||'')+'|'+(it.size||'')}
function prod(p){
 if(p&&typeof p==='object')return p;
 return window.MC&&MC.get?MC.get(p):null;
}
function make(p,o){
 o=o||{};
 var img=(p.images&&p.images[0])||'';if(img.indexOf('data:')===0||img.length>400)img='';
 var sizes=(p.sizes||[]).filter(function(s){return (p.soldOut||[]).indexOf(s)<0});
 var it={id:window.MC&&MC.slug?MC.slug(p.name):p.name,name:p.name,code:p.code||'',price:p.price||0,old:p.old||0,img:img,
  colors:p.colors||[],sizes:sizes,
  color:o.color!=null?o.color:(p.colors&&p.colors.length===1?p.colors[0]:''),
  size:o.size!=null?o.size:(sizes.length===1?sizes[0]:''),
  qty:Math.max(1,Math.min(10,o.qty||1))};
 it.k=keyOf(it);return it;
}
function isSel(i){return i.sel!==false}
function total(list){return list.reduce(function(s,i){return s+i.price*i.qty},0)}
function count(list){return list.reduce(function(s,i){return s+i.qty},0)}

/* ---------- badge ---------- */
function badge(bump){
 var n=count(cart.get());
 [].forEach.call(document.querySelectorAll('a[aria-label="Cart"] .badge'),function(b){
  b.textContent=n;b.style.display=n?'':'none';
  if(bump){b.classList.remove('mcbump');void b.offsetWidth;b.classList.add('mcbump')}
 });
}

/* ---------- editable lines (used by the side panel and checkout) ---------- */
function lineHTML(it,idx,opt){
 var th=it.img?'<img src="'+esc(it.img)+'" alt="">':'<span class="mcph"><svg viewBox="0 0 24 24"><path d="M8 3L3 6l2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 2-2 3-4 3S8.5 5 8 3z"/></svg></span>';
 var sel='';
 if(it.colors&&it.colors.length>1)sel+='<select data-f="color" aria-label="Colour"'+(opt&&opt.needSize&&!it.color?' class="bad"':'')+'><option value="">Colour</option>'+it.colors.map(function(c){return '<option'+(c===it.color?' selected':'')+'>'+esc(c)+'</option>'}).join('')+'</select>';
 else if(it.color)sel+='<span class="mcv">'+esc(it.color)+'</span>';
 if(it.sizes&&it.sizes.length>1)sel+='<select data-f="size" aria-label="Size"'+(opt&&opt.needSize&&!it.size?' class="bad"':'')+'><option value="">Size</option>'+it.sizes.map(function(c){return '<option'+(c===it.size?' selected':'')+'>'+esc(c)+'</option>'}).join('')+'</select>';
 else if(it.size)sel+='<span class="mcv">'+esc(it.size)+'</span>';
 return '<li class="mcl" data-i="'+idx+'">'+(opt&&opt.sel?'<input type="checkbox" class="mck" data-a="s" aria-label="Select item"'+(it.sel===false?'':' checked')+'>':'')+'<a class="mct" href="product.html?p='+esc(it.id)+'">'+th+'</a><div class="mcb"><a class="mcn" href="product.html?p='+esc(it.id)+'">'+esc(it.name)+'</a>'+
  '<div class="mcs">'+sel+'</div><div class="mcr"><div class="mcq"><button type="button" data-a="m" aria-label="Decrease quantity">&minus;</button><output>'+it.qty+'</output><button type="button" data-a="p" aria-label="Increase quantity">+</button></div><b>'+money(it.price*it.qty)+'</b></div></div>'+
  '<button type="button" class="mcx" data-a="x" aria-label="Remove '+esc(it.name)+'">&times;</button></li>';
}
/* mount(el, store, onChange, opt): draws the list into el and keeps the chosen store updated */
function mount(el,store,onChange,opt){
 function draw(){
  var l=store.get();
  el.innerHTML=l.map(function(it,i){return lineHTML(it,i,opt)}).join('');
 }
 el.onclick=function(e){
  var b=e.target.closest('button[data-a]');if(!b)return;
  var li=b.closest('.mcl'),i=+li.dataset.i,l=store.get(),it=l[i];if(!it)return;
  var a=b.dataset.a;
  if(a==='x')l.splice(i,1);
  else if(a==='p')it.qty=Math.min(10,it.qty+1);
  else if(a==='m'){if(it.qty>1)it.qty--;else l.splice(i,1)}
  store.set(l);draw();onChange&&onChange();
 };
 el.onchange=function(e){
  var ck=e.target.closest('input[data-a="s"]');
  if(ck){var l0=store.get(),i0=+ck.closest('.mcl').dataset.i;if(l0[i0]){l0[i0].sel=ck.checked;store.set(l0)}onChange&&onChange();return}
  var s=e.target.closest('select[data-f]');if(!s)return;
  var i=+s.closest('.mcl').dataset.i,l=store.get(),it=l[i];if(!it)return;
  it[s.dataset.f]=s.value;it.k=keyOf(it);
  /* merge if the same product/colour/size already exists */
  var j=l.findIndex(function(x,n){return n!==i&&x.k===it.k});
  if(j>-1){l[j].qty=Math.min(10,l[j].qty+it.qty);l.splice(i,1)}
  store.set(l);draw();onChange&&onChange();
 };
 draw();
 return draw;
}

/* ---------- side panel ---------- */
var css='.mcp [hidden]{display:none!important}.mcov{position:fixed;inset:0;z-index:300;background:rgba(3,8,16,.5);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}.mcov.open{opacity:1;visibility:visible}'+
'.mcp{position:fixed;top:0;right:0;bottom:0;z-index:310;width:min(420px,100vw);display:flex;flex-direction:column;background:#0a1626;color:#e6edf7;border-left:1px solid rgba(150,195,240,.18);box-shadow:-20px 0 60px rgba(0,0,0,.5);transform:translateX(104%);transition:transform .4s cubic-bezier(.2,.8,.2,1);padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);font-family:Inter,system-ui,sans-serif}.mcp.open{transform:none}'+
'.mch{display:flex;align-items:center;justify-content:space-between;padding:18px 20px;border-bottom:1px solid rgba(150,195,240,.14)}.mch h3{margin:0;font-size:18px;font-weight:500;letter-spacing:.02em}.mch h3 span{color:#9db0c7;font-weight:400;margin-left:6px;font-size:14px}'+
'.mcc{width:38px;height:38px;border-radius:50%;border:1px solid rgba(150,195,240,.18);background:rgba(120,180,240,.06);color:#fff;display:grid;place-items:center;cursor:pointer}.mcc svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round}'+
'.mcls{list-style:none;margin:0;padding:6px 20px;flex:1;overflow:auto}.mcl{position:relative;display:flex;gap:12px;padding:14px 0;border-bottom:1px solid rgba(150,195,240,.1)}'+
'.mct{flex:none;width:68px;height:68px;border-radius:10px;overflow:hidden;background:#0f2038;display:block}.mct img{width:100%;height:100%;object-fit:cover;display:block}.mcph{display:grid;place-items:center;width:100%;height:100%;color:#3d5a80}.mcph svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}'+
'.mcb{flex:1;min-width:0;padding-right:22px}.mcn{display:block;font-size:14px;font-weight:500;line-height:1.3;color:#e6edf7;text-decoration:none}.mcs{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}'+
'.mcs select{height:30px;border-radius:8px;border:1px solid rgba(150,195,240,.2);background:#0f2038;color:#e6edf7;font:inherit;font-size:12px;padding:0 6px}.mcs select.bad{border-color:#ff7a7a}.mcv{font-size:12px;color:#9db0c7;padding:5px 9px;border-radius:8px;background:rgba(120,180,240,.08)}'+
'.mcr{display:flex;align-items:center;justify-content:space-between;margin-top:8px}.mcr b{font-size:14px;font-weight:600}'+
'.mcq{display:inline-flex;align-items:center;border:1px solid rgba(150,195,240,.2);border-radius:999px;overflow:hidden}.mcq button{width:30px;height:30px;border:0;background:transparent;color:#fff;font-size:16px;cursor:pointer}.mcq button:hover{background:rgba(255,255,255,.1)}.mcq output{min-width:24px;text-align:center;font-size:13px}'+
'.mcx{position:absolute;top:10px;right:0;width:26px;height:26px;border:0;border-radius:50%;background:transparent;color:#9db0c7;font-size:20px;line-height:1;cursor:pointer}.mcx:hover{color:#fff;background:rgba(255,255,255,.1)}'+
'.mcf{padding:16px 20px 20px;border-top:1px solid rgba(150,195,240,.14);background:#08111f}.mcsub{display:flex;justify-content:space-between;align-items:baseline;font-size:15px}.mcsub b{font-size:20px;font-weight:600}.mcnote{margin:4px 0 14px;font-size:12px;color:#9db0c7}'+
'.mcgo{display:flex;align-items:center;justify-content:center;gap:8px;height:50px;border-radius:999px;background:#fff;color:#071120;font-weight:700;font-size:14px;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;transition:.2s}.mcgo:hover{background:#2d95d6;color:#fff}.mcgo svg{width:16px;height:16px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}'+
'.mccs{display:block;width:100%;margin-top:10px;height:42px;border-radius:999px;border:1px solid rgba(150,195,240,.2);background:transparent;color:#e6edf7;font:inherit;font-size:13px;cursor:pointer}.mccs:hover{background:rgba(255,255,255,.08)}'+
'.mcem{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:#9db0c7;padding:30px;text-align:center}.mcem a{color:#fff;border:1px solid rgba(150,195,240,.25);border-radius:999px;padding:11px 22px;text-decoration:none;font-size:13px}'+
'a[aria-label="Cart"] .badge{transition:transform .2s}.badge.mcbump{animation:mcb .5s}@keyframes mcb{40%{transform:scale(1.55)}}'+
'@media (prefers-reduced-motion:reduce){.mcp,.mcov{transition:none}.badge.mcbump{animation:none}}'+
'.mcp{width:min(400px,100vw);background:#071120;box-shadow:none;border-left:1px solid rgba(150,195,240,.1)}.mcp .mch{border:0;padding:20px 20px 10px}.mcp .mch h3{font-size:13px;font-weight:500;letter-spacing:.18em;text-transform:uppercase}.mcp .mcc{border:0;background:transparent}'+
'.mctb{display:flex;justify-content:space-between;align-items:center;padding:8px 20px;font-size:12px;color:#9db0c7;border-bottom:1px solid rgba(150,195,240,.1)}.mcal{display:flex;align-items:center;gap:10px;cursor:pointer}.mctb button{border:0;background:none;color:#9db0c7;font:inherit;font-size:12px;cursor:pointer;padding:4px 0 4px 16px}.mctb button:hover{color:#ff9a9a}.mctb button:disabled{opacity:.35;pointer-events:none}'+
'.mck{-webkit-appearance:none;appearance:none;flex:none;width:18px;height:18px;margin:0;border:1.5px solid rgba(150,195,240,.4);border-radius:5px;background:transparent;cursor:pointer;display:grid;place-items:center}.mck:checked{background:#fff;border-color:#fff}.mck:checked::after{content:"";width:8px;height:4px;border:solid #071120;border-width:0 0 2px 2px;transform:rotate(-45deg) translate(1px,-1px)}'+
'.mcp .mcl{align-items:center;border-bottom:1px solid rgba(150,195,240,.07)}.mcp .mct{width:56px;height:56px;border-radius:8px}.mcp .mcs select{background:transparent;border-color:transparent;padding:0;height:24px;color:#9db0c7}.mcp .mcv{background:none;padding:0}.mcp .mcq{border-color:transparent}.mcp .mcx{top:50%;margin-top:-13px}'+
'.mcp .mcf{background:transparent}.mcgo{height:46px;font-size:12px;letter-spacing:.12em}.mcgo[aria-disabled=true]{opacity:.35;pointer-events:none}.mcgo em{font-style:normal;opacity:.6}.mcp .mccs{border:0;height:34px;color:#9db0c7}';
var st=document.createElement('style');st.textContent=css+'@media (max-width:640px){.mcp{width:70vw;min-width:260px}}';document.head.appendChild(st);

var ov,pn,list,sub,foot,empty,hcount,prevFocus,draw;
function build(){
 if(pn)return;
 ov=document.createElement('div');ov.className='mcov';
 pn=document.createElement('aside');pn.className='mcp';pn.setAttribute('role','dialog');pn.setAttribute('aria-modal','true');pn.setAttribute('aria-label','Shopping cart');pn.setAttribute('aria-hidden','true');
 pn.innerHTML='<div class="mch"><h3>Your Cart<span id="mchc"></span></h3><button type="button" class="mcc" aria-label="Close cart"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>'+
  '<div class="mctb" id="mctb"><label class="mcal"><input type="checkbox" class="mck" id="mcall">Select all</label><span><button type="button" id="mcdel">Delete</button><button type="button" id="mcclr">Clear all</button></span></div><ul class="mcls" id="mcls"></ul>'+
  '<div class="mcem" id="mcem" hidden><svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11h10.2L20 8H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></svg><span>Your cart is empty</span><a href="shop.html">Start shopping</a></div>'+
  '<div class="mcf" id="mcf"><div class="mcsub"><span>Total</span><b id="mcsub"></b></div><p class="mcnote">Delivery charge is confirmed at checkout.</p><a class="mcgo" id="mcgo" href="'+CHECKOUT+'">Check Out <em id="mcn"></em> <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a><button type="button" class="mccs">Continue Shopping</button></div>';
 document.body.appendChild(ov);document.body.appendChild(pn);
 list=pn.querySelector('#mcls');sub=pn.querySelector('#mcsub');foot=pn.querySelector('#mcf');empty=pn.querySelector('#mcem');hcount=pn.querySelector('#mchc');
 draw=mount(list,cart,refresh,{sel:true});
 pn.querySelector('#mcall').onchange=function(){var l=cart.get(),v=this.checked;l.forEach(function(i){i.sel=v});cart.set(l);draw();refresh()};
 pn.querySelector('#mcdel').onclick=function(){cart.set(cart.get().filter(function(i){return i.sel===false}));draw();refresh()};
 pn.querySelector('#mcclr').onclick=function(){if(cart.get().length&&confirm('Remove all items from your cart?')){cart.set([]);draw();refresh()}};
 pn.querySelector('#mcgo').onclick=function(e){e.preventDefault();var s=cart.get().filter(isSel);if(!s.length)return;buy.set(s);try{sessionStorage.setItem('mc_buynow_src',JSON.stringify(s.map(function(i){return i.k})))}catch(x){}location.href=CHECKOUT+'?buy=1'};
 ov.onclick=close;pn.querySelector('.mcc').onclick=close;pn.querySelector('.mccs').onclick=close;
 document.addEventListener('keydown',function(e){
  if(!pn.classList.contains('open'))return;
  if(e.key==='Escape')close();
  if(e.key==='Tab'){
   var f=[].filter.call(pn.querySelectorAll('button,a[href],select'),function(x){return x.offsetParent!==null});if(!f.length)return;
   var a=document.activeElement,i=f.indexOf(a);
   if(e.shiftKey&&(i<=0)){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&(i===f.length-1||i<0)){e.preventDefault();f[0].focus()}
  }
 });
}
function refresh(){
 var l=cart.get(),n=count(l),sl=l.filter(isSel),sn=count(sl);
 list.hidden=!n;empty.hidden=!!n;foot.hidden=!n;pn.querySelector('#mctb').hidden=!n;
 sub.textContent=money(total(sl));hcount.textContent=n?'('+n+')':'';
 var all=pn.querySelector('#mcall');all.checked=n>0&&sl.length===l.length;
 pn.querySelector('#mcdel').disabled=!sl.length;
 var go=pn.querySelector('#mcgo');go.setAttribute('aria-disabled',sn?'false':'true');pn.querySelector('#mcn').textContent=sn?'('+sn+')':'';
 badge();
}
function open(){
 build();draw();refresh();
 prevFocus=document.activeElement;
 ov.classList.add('open');pn.classList.add('open');pn.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
 setTimeout(function(){var c=pn.querySelector('.mcgo');(c&&!foot.hidden?c:pn.querySelector('.mcc')).focus({preventScroll:true})},50);
}
function close(){
 if(!pn)return;
 ov.classList.remove('open');pn.classList.remove('open');pn.setAttribute('aria-hidden','true');
 var dr=document.getElementById('dr');if(!(dr&&dr.classList.contains('open')))document.body.style.overflow='';
 if(prevFocus&&prevFocus.focus)prevFocus.focus({preventScroll:true});
}

/* ---------- public API ---------- */
var API={
 items:function(){return cart.get()},
 add:function(p,o){
  p=prod(p);if(!p)return;o=o||{};
  var it=make(p,o),l=cart.get(),j=l.findIndex(function(x){return x.k===it.k});
  if(j>-1)l[j].qty=Math.min(10,l[j].qty+it.qty);else l.push(it);
  cart.set(l);badge(true);
  if(o.open!==false)open();
 },
 buyNow:function(p,o){
  p=prod(p);if(!p)return;
  buy.set([make(p,o)]);try{sessionStorage.removeItem('mc_buynow_src')}catch(x){}location.href=CHECKOUT+'?buy=1';
 },
 open:open,close:close,
 /* used by checkout.html */
 store:function(mode){return mode==='buy'?buy:cart},
 mount:mount,money:money,total:total,count:count,esc:esc,checkout:CHECKOUT
};
window.MCCart=API;

/* header cart icon opens the panel on every page */
document.addEventListener('click',function(e){
 var a=e.target.closest('a[aria-label="Cart"]');
 if(!a)return;e.preventDefault();open();
});
window.addEventListener('storage',function(e){if(e.key===KEY){badge();if(pn&&pn.classList.contains('open')){draw();refresh()}}});
window.addEventListener('pageshow',function(){badge()});
badge();
})();

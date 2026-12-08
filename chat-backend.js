/* Chat backend: Firebase Realtime Database (real) or localStorage (demo). */
(function(){
  var C=window.MC_CONFIG||{}, MC=window.MC={};
  function sort(a){return a.sort(function(x,y){return x.ts-y.ts})}
  if(C.firebase){
    MC.mode='firebase';
    var base='https://www.gstatic.com/firebasejs/10.12.2/';
    var ready=null;
    function load(src){return new Promise(function(res,rej){var s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
    MC.ready=function(){return ready||(ready=load(base+'firebase-app-compat.js').then(function(){return Promise.all([load(base+'firebase-database-compat.js'),load(base+'firebase-auth-compat.js')])}).then(function(){firebase.initializeApp(C.firebase);return true}))};
    function db(){return firebase.database()}
    MC.customer={
      send:function(id,info,text){var ts=Date.now();
        db().ref('chats/'+id).update({name:info.name,phone:info.phone||'',page:info.page||'',lastMsg:text,lastTs:ts,status:'open'});
        db().ref('chats/'+id+'/unread').transaction(function(n){return (n||0)+1});
        return db().ref('messages/'+id).push({from:'customer',text:text,ts:ts})},
      listen:function(id,cb){var r=db().ref('messages/'+id).orderByChild('ts');r.on('value',function(s){var a=[];s.forEach(function(c){a.push(c.val())});cb(a)});return function(){r.off()}}
    };
    MC.admin={
      onAuth:function(cb){firebase.auth().onAuthStateChanged(function(u){cb(u&&u.email)})},
      login:function(e,p){return firebase.auth().signInWithEmailAndPassword(e,p)},
      logout:function(){return firebase.auth().signOut()},
      listChats:function(cb){var r=db().ref('chats');r.on('value',function(s){var a=[];s.forEach(function(c){var v=c.val();v.id=c.key;a.push(v)});cb(a.sort(function(x,y){return y.lastTs-x.lastTs}))});return function(){r.off()}},
      listen:function(id,cb){return MC.customer.listen(id,cb)},
      send:function(id,text){var ts=Date.now();db().ref('chats/'+id).update({lastMsg:'You: '+text,lastTs:ts});return db().ref('messages/'+id).push({from:'admin',text:text,ts:ts})},
      markRead:function(id){return db().ref('chats/'+id+'/unread').set(0)},
      setStatus:function(id,st){return db().ref('chats/'+id+'/status').set(st)}
    };
  } else {
    MC.mode='demo';
    var K='mc_demo_db',subs=[];
    function get(){try{return JSON.parse(localStorage.getItem(K))||{chats:{},messages:{}}}catch(e){return {chats:{},messages:{}}}}
    function put(d){try{localStorage.setItem(K,JSON.stringify(d))}catch(e){}notify()}
    function notify(){subs.forEach(function(f){f()})}
    window.addEventListener('storage',function(e){if(e.key===K)notify()});
    function sub(f){subs.push(f);f();return function(){subs=subs.filter(function(x){return x!==f})}}
    MC.ready=function(){return Promise.resolve(true)};
    MC.customer={
      send:function(id,info,text){var d=get(),ts=Date.now(),c=d.chats[id]||{};
        d.chats[id]={name:info.name,phone:info.phone||'',page:info.page||'',lastMsg:text,lastTs:ts,status:'open',unread:(c.unread||0)+1};
        (d.messages[id]=d.messages[id]||[]).push({from:'customer',text:text,ts:ts});put(d);return Promise.resolve()},
      listen:function(id,cb){return sub(function(){cb(sort((get().messages[id]||[]).slice()))})}
    };
    var user=null,authCbs=[];
    try{user=sessionStorage.getItem('mc_demo_admin')}catch(e){}
    MC.admin={
      onAuth:function(cb){authCbs.push(cb);cb(user)},
      login:function(e,p){if(p===C.demoPassword){user=e||'demo';try{sessionStorage.setItem('mc_demo_admin',user)}catch(x){}authCbs.forEach(function(f){f(user)});return Promise.resolve()}return Promise.reject({message:'Wrong password (demo mode: '+C.demoPassword+')'})},
      logout:function(){user=null;try{sessionStorage.removeItem('mc_demo_admin')}catch(x){}authCbs.forEach(function(f){f(null)});return Promise.resolve()},
      listChats:function(cb){return sub(function(){var d=get(),a=Object.keys(d.chats).map(function(k){var v=d.chats[k];v.id=k;return v});cb(a.sort(function(x,y){return y.lastTs-x.lastTs}))})},
      listen:function(id,cb){return MC.customer.listen(id,cb)},
      send:function(id,text){var d=get(),ts=Date.now();(d.messages[id]=d.messages[id]||[]).push({from:'admin',text:text,ts:ts});if(d.chats[id]){d.chats[id].lastMsg='You: '+text;d.chats[id].lastTs=ts}put(d);return Promise.resolve()},
      markRead:function(id){var d=get();if(d.chats[id]&&d.chats[id].unread){d.chats[id].unread=0;put(d)}return Promise.resolve()},
      setStatus:function(id,st){var d=get();if(d.chats[id]){d.chats[id].status=st;put(d)}return Promise.resolve()}
    };
  }
})();

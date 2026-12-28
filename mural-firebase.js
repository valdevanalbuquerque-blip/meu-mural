/* Meu mural — versão independente: guarda as notas no Firebase (Firestore) da sua conta Google */
(function(){
  const cfg=window.MURAL_FIREBASE_CONFIG;
  if(!cfg||!cfg.apiKey||!window.firebase){window.claude={use:async()=>null};window.mmAuth=s=>s();return}
  firebase.initializeApp(cfg);
  const fdb=firebase.firestore();
  try{fdb.enablePersistence({synchronizeTabs:true}).catch(()=>{})}catch(_){}
  let me=null,started=false;
  const path=p=>{const m=String(p).match(/^data\/users\/[^/]+\/lists\/(.+)$/);return m?'users/'+me.uid+'/'+m[1]:p};
  const clean=d=>JSON.parse(JSON.stringify(d));
  const DB={collection:p=>{const c=fdb.collection(path(p));return{
    onSnapshot:(cb,er)=>{let got=false;return c.onSnapshot({includeMetadataChanges:true},sn=>{ /* não trata como vazio antes de ouvir o servidor; ignora avisos só de metadados */
      if(sn.metadata.fromCache&&sn.empty&&navigator.onLine)return;if(got&&!sn.docChanges().length)return;got=true;cb(sn)},er)},
    doc:id=>({set:d=>c.doc(id).set(clean(d)),delete:()=>c.doc(id).delete()})}}};
  window.claude={use:async k=>k==='db'?DB:k==='user'?{id:async()=>me.uid}:null};
  let box=null;
  function gate(msg){
    if(!box){box=document.createElement('div');box.id='mmlogin';
      box.innerHTML='<div class="mmc"><div class="mmi"></div><h1>Meu mural</h1><p class="mmm"></p><button type="button" class="mmb">Entrar com Google</button><p class="mme"></p></div>';
      const st=document.createElement('style');st.textContent='#mmlogin[hidden]{display:none!important}#mmlogin{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#c9a27a;font-family:Nunito,system-ui,sans-serif;padding:20px}#mmlogin .mmc{background:#fffdf5;border-radius:18px;padding:28px 24px;max-width:360px;width:100%;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}#mmlogin h1{margin:8px 0 6px;font:800 30px Nunito,sans-serif;color:#2b2118}#mmlogin .mmm{color:#5a4a3a;margin:0 0 18px}#mmlogin .mmb{border:0;border-radius:999px;background:#2b2118;color:#fff;font:800 17px Nunito,sans-serif;padding:14px 22px;cursor:pointer;width:100%}#mmlogin .mme{color:#b3261e;min-height:1.2em;margin:12px 0 0;font-size:14px}#mmlogin .mmi{width:64px;height:64px;margin:0 auto;background:url(icon-192.png) center/contain no-repeat}';
      document.head.append(st);document.body.append(box);
      box.querySelector('.mmb').onclick=async()=>{const e=box.querySelector('.mme');e.textContent='';const pr=new firebase.auth.GoogleAuthProvider();
        try{await firebase.auth().signInWithPopup(pr)}catch(x){const c=x&&x.code||'';
          if(/popup-blocked|operation-not-supported|cancelled-popup/.test(c)){try{await firebase.auth().signInWithRedirect(pr);return}catch(y){x=y}}
          if(!/popup-closed-by-user/.test(c))e.textContent='Não consegui entrar: '+(x&&x.message||x)}}}
    box.querySelector('.mmm').textContent=msg;box.hidden=false}
  window.mmAuth=start=>{
    const go=()=>firebase.auth().onAuthStateChanged(u=>{
      if(u){me=u;if(box)box.hidden=true;if(!started){started=true;start()}}
      else{if(started){location.reload();return}gate('Entre com a sua conta Google para ver suas notas.')}});
    if(document.body)go();else addEventListener('DOMContentLoaded',go)};
  window.mmSignOut=()=>firebase.auth().signOut();
})();

/* The parts every party game shares: name, room, lobby, rounds, sounds. Needs room.js and games.js first.
   Party({game,title,min,max,inks,text:{en,tr},deal,fresh,look,screen,step,key,onStep,live,loop})
   deal(ps,S,G)  what a new round adds to its start document {rd,by,lang,ps:[[id,name,ink]],...}
   fresh()       extra fields of a player's own record for the round, r:{rd,by,skip:[],...}
   look(S,c)     works out the state of play from everyone's records; every phone gets the same answer
   lobbyExtra()  something more to show in the lobby; lobbyWho(ps) replaces the list of players there
   screen(G)     what to show; it is rebuilt only when step(G)+key(G) changes */
'use strict';
const $=id=>document.getElementById(id), HERE=location.origin+location.pathname;
const BASE={
 en:{name:'Your name',make:'Make a room',join:'Join the room',back:'Back to my room',more:'More games',lang:'Türkçe',lobby:'Who’s playing?',need:n=>n===1?'You need 1 more player':`You need ${n} more players`,share:'Invite friends',msg:'Come play with us!',start:'Start',wait:n=>`Waiting for ${n} to start`,you:'you',copied:'Link copied. Paste it to your friends.',nocopy:'Couldn’t copy. Copy the address from your browser.',conn:'Connecting…',watch:'You’re in from the next game.',leave:'Leave',sure:'Leave the room?',stay:'Stay',moved:'This room is now open in another tab.',here:'Use it here',again:'Play again'},
 tr:{name:'Adın',make:'Oda kur',join:'Odaya gir',back:'Odama dön',more:'Diğer oyunlar',lang:'English',lobby:'Kimler oynuyor?',need:n=>`${n} kişi daha lazım`,share:'Arkadaşlarını çağır',msg:'Gel birlikte oynayalım!',start:'Başla',wait:n=>`${n} başlatınca oyun açılacak`,you:'sen',copied:'Link kopyalandı. Arkadaşlarına yapıştır.',nocopy:'Kopyalanamadı. Adresi tarayıcıdan kopyala.',conn:'Bağlanıyor…',watch:'Sonraki oyunda sen de varsın.',leave:'Çık',sure:'Odadan çıkılsın mı?',stay:'Kal',moved:'Bu oda başka bir sekmede açıldı.',here:'Burada aç',again:'Tekrar oyna'}};
let P=null, lang='en', L=null, net=null, me=null, mine=null, stepAt=0, stepKey='', kicked=false, drawn='', asking=false;
const store={get(k){ try{ return JSON.parse(localStorage.getItem(P.game+'.'+k)); }catch(e){ return null; } },set(k,v){ try{ localStorage.setItem(P.game+'.'+k,JSON.stringify(v)); }catch(e){} }};
const setLang=l=>{ lang=l; L=Object.assign({},BASE[l],GT[l],P.text[l]); };
const rand=n=>crypto.getRandomValues(new Uint32Array(1))[0]%n;
const seeded=t=>{ let a=2166136261; for(const c of t) a=Math.imul(a^c.charCodeAt(0),16777619); return n=>{ a=a+0x6D2B79F5|0; let z=Math.imul(a^a>>>15,1|a); z=z+Math.imul(z^z>>>7,61|z)^z; return ((z^z>>>14)>>>0)%n; }; };
const mix=(a,r)=>{ a=a.slice(); for(let i=a.length;i-->1;){ const j=r(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
/* ---- The state of play ---- */
const roster=()=>[...net.docs.values()].filter(d=>d.n&&!d.left&&(d.id===me||net.here(d.id))).sort((a,b)=>a.j-b.j||(a.id<b.id?-1:1)).slice(0,P.max);
const boss=()=>roster()[0];
function newest(){ let S=null; for(const d of net.docs.values()){ const s=d.start; if(s&&s.ps&&(!S||s.rd>S.rd||s.rd===S.rd&&s.by<S.by)) S=s; } return S; }
function look(){
  const S=newest(); if(!S) return {ph:'lobby'}; const own=d=>d&&d.r&&d.r.rd===S.rd&&d.r.by===S.by?d.r:{}, skip=new Set(); for(const d of net.docs.values()) for(const k of own(d).skip||[]) skip.add(k);
  const who=id=>S.ps.find(p=>p[0]===id)||[id,'?',0], c={S,ids:S.ps.map(p=>p[0]),R:id=>own(net.docs.get(id)),skip,nm:id=>who(id)[1],ink:id=>P.inks[who(id)[2]]}; return Object.assign(c,P.look(S,c));
}
const save=()=>store.set('room',{room:net.room,id:me,doc:mine}), push=()=>{ net.push(); save(); };
const freshR=S=>Object.assign({rd:S.rd,by:S.by,skip:[]},P.fresh());
function changed(){ if(!net) return; const S=newest(); if(S&&(!mine.r||mine.r.rd!==S.rd||mine.r.by!==S.by)){ mine.start=S; mine.r=freshR(S); if(S.lang!==lang) setLang(S.lang); setTimeout(()=>net&&push(),0); } render(); }
function begin(){
  const G=look(),S=G.S,ps=roster(); const tint={}; if(S) for(const p of S.ps) tint[p[0]]=p[2]; const free=P.inks.map((_,i)=>i).filter(i=>!ps.some(d=>tint[d.id]===i)); for(const d of ps) if(!(d.id in tint)) tint[d.id]=free.shift()??0;
  const s=Object.assign({rd:S?S.rd+1:1,by:me,lang:S?S.lang:lang,ps:ps.map(d=>[d.id,d.n,tint[d.id]])}); const x=P.deal(s.ps,S,G); if(!x) return; mine.start=Object.assign(s,x); mine.r=freshR(mine.start); push();
}
/* ---- Room ---- */
const setHash=h=>{ try{ history.replaceState(null,'',location.pathname+location.search+h); }catch(e){} }, hashRoom=()=>(/play=([a-z0-9]{8,16})/.exec(location.hash)||[])[1];
function enter(room){
  const old=store.get('room'), same=old&&old.room===room, n=(store.get('name')||myName.get()).trim(); me=same?old.id:token(10); mine=same?old.doc:{j:Date.now(),r:null,start:null}; mine.n=n; delete mine.left; delete mine.go; kicked=false; drawn=stepKey='';
  if(net) net.close(); setHash('#play='+room); net=openRoom({game:P.game+'1',room,id:me,doc:mine,change:changed,live:(id,o)=>P.live&&P.live(id,o),moved:()=>{ kicked=true; net.close(); render(); }}); save(); push(); wakeLock();
}
function switchTo(g){ mine.left=true; mine.go={g,t:Date.now()}; push(); setTimeout(()=>goTo(g,net.room),350); }
function leave(){ mine.left=true; net.push(); net.close(); net=null; store.set('room',null); setHash(''); render(); }
async function wakeLock(){ try{ if(net&&!document.hidden) await navigator.wakeLock.request('screen'); }catch(e){} }
/* ---- Sound ---- */
let ac=null; function audio(){ try{ ac=ac||new (window.AudioContext||webkitAudioContext)(); if(ac.state==='suspended') ac.resume(); }catch(e){} return ac; }
function tone(f,t0=0,len=.2,vol=.16,type='triangle',to){ if(!audio()) return; const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+t0; o.type=type; o.frequency.setValueAtTime(f,t); if(to) o.frequency.exponentialRampToValueAtTime(to,t+len); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+.008); g.gain.exponentialRampToValueAtTime(.001,t+len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t+len+.03); }
const beep=(...f)=>f.forEach((h,i)=>tone(h,i*.11)), buzz=p=>{ try{ navigator.vibrate(p); }catch(e){} };
addEventListener('pointerdown',audio,{capture:true});
/* ---- Screens ---- */
let toastT=0; function toast(t){ $('toast').textContent=t; $('toast').classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>$('toast').classList.remove('on'),2600); }
function el(tag,props,...kids){ const e=document.createElement(tag); for(const k in props||{}) if(k==='class') e.className=props[k]; else if(k==='style') e.style.cssText=props[k]; else if(k==='html') e.innerHTML=props[k]; else if(k.startsWith('on')) e[k]=props[k]; else if(props[k]!==undefined&&props[k]!==false) e.setAttribute(k,props[k]===true?'':props[k]); e.append(...kids.flat().filter(x=>x!==null&&x!==undefined&&x!==false)); return e; }
const btn=(t,f,c,off)=>el('button',{class:c||'',onclick:()=>{ beep(520); f(); },disabled:!!off},t), dot=c=>el('i',{class:'dot',style:'background:'+c});
const invite=()=>shareLink(L.msg,HERE+'#play='+net.room,ok=>toast(ok?L.copied:L.nocopy));
const topbar=(mid,slim)=>el('div',{class:'top'},el('button',{onclick:()=>{ asking=true; render(); }},L.gMenu),el('span',{},!net.up?L.conn:mid||''),slim?el('span'):el('button',{onclick:invite},L.share));
function home(){
  const room=hashRoom(), old=store.get('room'), inp=el('input',{maxlength:'12',placeholder:L.name,'aria-label':L.name,autocomplete:'nickname',enterkeyhint:'go'}); inp.value=store.get('name')||myName.get();
  const go=()=>{ const n=inp.value.trim(); if(!n){ inp.focus(); return; } store.set('name',n); myName.set(n); beep(440,660); enter(room||token(10)); }; inp.onkeydown=e=>{ if(e.key==='Enter') go(); };
  return [el('div',{class:'top'},el('a',{href:'../'},L.more),el('button',{onclick:()=>{ setLang(lang==='tr'?'en':'tr'); store.set('lang',lang); render(); }},L.lang)),
    el('div',{class:'mid'},P.art?P.art():null,el('div',{},el('h1',{lang:'en'},P.title),el('h3',{style:'margin-top:8px'},L.pitch)),el('ol',{class:'how'},L.how.map(t=>el('li',{},t))),el('div',{class:'col'},inp,el('button',{class:'go',onclick:go},room?L.join:L.make),!room&&old?btn(L.back,()=>{ if(inp.value.trim()) store.set('name',inp.value.trim()); enter(old.room); }):null))];
}
const startOr=(label=L.start)=>{ const ps=roster(),n=P.min-ps.length; return n>0?el('p',{class:'say'},L.need(n)):ps[0].id===me?btn(label,begin,'go'):el('p',{class:'say'},L.wait(ps[0].n)); };
function lobby(){ const ps=roster(); return [topbar('',true),el('div',{class:'mid'},el('h2',{},L.lobby),P.lobbyWho?P.lobbyWho(ps):el('ul',{class:'who'},ps.map((d,i)=>el('li',{},dot(P.inks[i]),el('span',{class:'name'},d.n),d.id===me?el('em',{},L.you):null))),P.lobbyExtra?P.lobbyExtra():null,el('div',{class:'col'},btn(L.share,invite,ps.length<P.min?'go':''),startOr()))]; }
function render(){
  let parts,key,G=null;
  if(kicked){ key='kicked'; parts=()=>[el('div',{class:'mid'},el('h2',{},L.moved),btn(L.here,()=>enter(net.room),'go'))]; }
  else if(!net){ key='home'+lang+location.hash; parts=home; }
  else { G=look(); const step=G.ph==='lobby'?'lobby':G.S.rd+G.S.by+P.step(G); if(step!==stepKey){ stepKey=step; stepAt=Date.now(); if(G.S) P.onStep(G); }
    if(asking){ key='ask'; parts=()=>[el('div',{class:'mid'},btn(L.gOn,()=>{ asking=false; render(); },'go'),el('h3',{style:'margin-top:6px'},L.gOther),otherGames(lang,switchTo),el('div',{class:'top'},el('a',{href:'../'},L.gAll),btn(L.leave,()=>{ asking=false; leave(); },'link')))]; }
    else if(G.ph==='lobby'){ key='lobby|'+[roster().map(d=>d.id+d.n+(d.tm??'')+(d.pk?JSON.stringify(d.pk):'')).join(),net.up,lang]; parts=lobby; }
    else { key=step+'|'+P.key(G); parts=()=>P.screen(G); } }
  callCard(kicked?null:net,me,lang);
  if(key!==drawn){ const y=scrollY,same=drawn.split('|')[0]===key.split('|')[0]; drawn=key; document.documentElement.lang=lang; document.body.className=(G&&!asking?G.ph:'')+(G&&G.on===me&&!asking?' mine':''); $('app').replaceChildren(...parts().flat().filter(Boolean)); scrollTo(0,same?y:0); }
}
function Party(p){
  P=p; setLang(store.get('lang')||(/^tr/i.test(navigator.language)?'tr':'en')); document.addEventListener('visibilitychange',wakeLock);
  const go=()=>{ const r=hashRoom(),old=store.get('room'); if(r&&(store.get('name')||myName.get())&&(old&&old.room===r||/&auto/.test(location.hash))) enter(r); else render(); };
  addEventListener('hashchange',()=>{ const r=hashRoom(); if(r&&(!net||net.room!==r)){ if(net){ net.close(); net=null; } go(); } });
  setInterval(()=>{ if(net&&!kicked){ if(P.loop){ const G=look(); if(G.S) P.loop(G); } render(); } },P.every||1000); go();
}

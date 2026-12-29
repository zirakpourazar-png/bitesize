/* Online rooms for the games on this site.
   There is no server of our own: messages go through three free public MQTT servers at once, so some may fail or be
   blocked (the last one uses the ordinary web port). They don't store anything reliably, so every player keeps one
   document and sends it again whenever somebody asks with "hi". Every phone works out the same game from the same documents.
   Nothing personal is sent apart from the name a player types. */
'use strict';
const token=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),v=>'abcdefghijkmnpqrstuvwxyz23456789'[v&31]).join('');
const RELAYS=[['wss://broker.emqx.io:8084/mqtt'],['wss://broker.hivemq.com:8884/mqtt'],['wss://public.cloud.shiftr.io','public']];
// Just enough of MQTT 3.1.1 to publish and listen
function wire([url,user],topic,onMessage,onOpen){
  const enc=new TextEncoder(),dec=new TextDecoder(), text=t=>{ const b=enc.encode(t); return [b.length>>8,b.length&255,...b]; };
  const frame=(head,body)=>{ const len=[]; let n=body.length; do{ let d=n&127; n>>=7; if(n) d|=128; len.push(d); }while(n); return Uint8Array.from([head,...len,...body]); };
  let ws=null,up=false,closed=false,tries=0,again=0,beat=0,buf=new Uint8Array(0);
  const put=(head,body)=>{ try{ ws.send(frame(head,body)); }catch(e){} };
  function open(){
    clearTimeout(again); clearInterval(beat); up=false; buf=new Uint8Array(0); const old=ws; ws=null; if(old) try{ old.close(); }catch(e){}
    if(closed) return; let me; try{ me=ws=new WebSocket(url,'mqtt'); }catch(e){ return; } me.binaryType='arraybuffer';
    let alive=Date.now(); beat=setInterval(()=>{ if(me!==ws) return; if(Date.now()-alive>(up?45000:12000)) open(); else if(up) put(0xC0,[]); },15000);
    me.onopen=()=>{ if(me===ws) put(0x10,[...text('MQTT'),4,user?0xC2:2,0,60,...text('bs'+token(16)),...(user?[...text(user),...text(user)]:[])]); };
    me.onmessage=e=>{ if(me!==ws) return; alive=Date.now(); const got=new Uint8Array(e.data),all=new Uint8Array(buf.length+got.length); all.set(buf); all.set(got,buf.length); buf=all;
      for(;;){ let i=1,n=0,m=1,b; do{ if(i>=buf.length) return; b=buf[i++]; n+=(b&127)*m; m*=128; }while(b&128); if(buf.length<i+n) return;
        const head=buf[0],body=buf.slice(i,i+n); buf=buf.slice(i+n); const type=head>>4;
        if(type===2){ if(body[1]) me.close(); else put(0x82,[0,1,...text(topic+'/#'),0]); }
        else if(type===9){ up=true; tries=0; onOpen(); }
        else if(type===3){ const t=(body[0]<<8)+body[1],skip=2+t+(head&6?2:0); let o=null; try{ o=JSON.parse(dec.decode(body.subarray(skip))); }catch(e){} if(o) onMessage(dec.decode(body.subarray(2,2+t)).slice(topic.length+1),o,!!(head&1)); } } };
    me.onclose=()=>{ if(me!==ws) return; up=false; clearInterval(beat); if(!closed) again=setTimeout(open,Math.min(8000,700*2**tries++)); };
  }
  open();
  return {get up(){ return up; },send:(sub,o,keep)=>{ if(up) put(keep?0x31:0x30,[...text(topic+'/'+sub),...enc.encode(JSON.stringify(o))]); },retry:open,close(){ closed=true; open(); }};
}
/* openRoom({game,room,id,doc,change,live,moved}) keeps everyone's documents in `docs` (your own included).
   change(): something new arrived. live(id,o): a message that is not kept, such as a line being drawn.
   moved(): the same player opened the room somewhere else. */
function openRoom({game,room,id,doc,change,live,moved}){
  const tab=token(8), docs=new Map([[id,doc]]), seen=new Map(), since=Date.now(); let asked=0,off=false,known='';
  doc.id=id; doc.s=doc.s||0; doc.c=(doc.c||0)+1; doc.tab=tab;
  const all=(sub,o,keep)=>{ for(const w of wires) w.send(sub,o,keep); };
  const ask=()=>{ asked=Date.now(); all(id+'/hi',{hi:1}); };
  const R={docs,room,
    push(){ doc.s++; all(id,doc,true); change(); },
    say(o){ all(id+'/l',Object.assign({s:doc.s},o)); },
    get up(){ return wires.some(w=>w.up); },
    here:p=>p===id||Date.now()-(seen.get(p)||0)<13000,
    close(){ off=true; clearInterval(beat); for(const w of wires) w.close(); document.removeEventListener('visibilitychange',wake); removeEventListener('online',retry); }};
  function hear(sub,o,kept){
    if(off) return; const [who,extra]=sub.split('/');
    if(who===id){ if(!extra&&o.tab!==tab&&(o.c||0)>=doc.c){ if(kept){ doc.c=o.c+1; R.push(); } else moved(); } return; }
    if(!kept) seen.set(who,Date.now());
    if(extra==='hi'){ if(!kept) all(id,doc,true); return; }
    const old=docs.get(who);
    if(extra==='l'){ if(kept) return; if((!old||o.s>old.s)&&Date.now()-asked>1200) ask(); live(who,o); return; }
    if(extra||typeof o.s!=='number'||old&&(o.c||0)===(old.c||0)&&o.s<=old.s||old&&(o.c||0)<(old.c||0)) return;
    docs.set(who,o); change();
  }
  const wires=RELAYS.map(u=>wire(u,'bitesize/'+game+'/'+room,hear,()=>{ ask(); all(id,doc,true); change(); }));
  const beat=setInterval(()=>{ R.say({}); const k=[...docs.keys()].filter(R.here).join()+R.up; if(k!==known){ known=k; change(); } },3000);
  const retry=()=>{ for(const w of wires) w.retry(); }, wake=()=>{ if(!document.hidden) retry(); }; // phones drop connections in the background
  document.addEventListener('visibilitychange',wake); addEventListener('online',retry);
  return R;
}
// The phone's share sheet when there is one, otherwise the clipboard. done(copied)
function shareLink(text,url,done){
  const copy=()=>{ try{ navigator.clipboard.writeText(url).then(()=>done(true),()=>done(false)); }catch(e){ done(false); } };
  if(navigator.share&&matchMedia('(pointer:coarse)').matches) navigator.share({text:text+' '+url}).catch(e=>{ if(e.name!=='AbortError') copy(); }); else copy();
}

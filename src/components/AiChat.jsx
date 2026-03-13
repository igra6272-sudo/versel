import { useState, useRef, useEffect } from 'react';
import { DATA, SHOP_NAME, SHOP_WHATSAPP, CATS, ICONS } from '../data/constants';
import { formatPrice } from '../utils/helpers';

// ─── АКЫСЫЗ ЛОКАЛДЫК AI ЛОГИКА (API ключ керек эмес!) ────────────────────────
function smartReply(text, currency = "KGS") {
  const q = text.toLowerCase().trim();

  if (/салам|привет|сал|hi|hello|ассалоому|здравств/.test(q))
    return `Салам! 👋 ${SHOP_NAME} дүкөнүнө кош келдиңиз!\nМен сизге товар тандоого, баа билүүгө жана заказ берүүгө жардамдашам. Эмне кызыктырат? 😊`;

  if (/рахмат|спасибо|thanks|thank/.test(q))
    return `Кош болуңуз! 😊 Дагы суроо болсо кайрылыңыз. Жакшы сатып алуу! 🛍`;

  if (/жеткир|доставк|deliver|кача|сколько дн/.test(q))
    return `🚚 Жеткирүү:\n• Бишкек: 1-2 күн\n• Башка шаарлар: 3-5 күн\n• Акысы: 150-300 сом`;

  if (/убакт|часы|время|иштей|работа|открыт/.test(q))
    return `⏰ Иш убактысы:\nДүйшөмбү — Жекшемби: 9:00 — 21:00\nДем алыш күндөрү да иштейбиз! 😊`;

  if (/whatsapp|ватсап|телефон|байланыш|контакт|звон/.test(q))
    return `📞 Байланыш:\n• WhatsApp: ${SHOP_WHATSAPP}\n• Email: info@versel.kg\n• Дарег: Бишкек, Чүй 115`;

  if (/заказ|сатып ал|купить|order|кантип кош|оформ/.test(q))
    return `📦 Заказ берүү:\n1️⃣ Товарды тандаңыз\n2️⃣ "Корзинага кош" басыңыз\n3️⃣ Корзинадан "Заказ берүү" басыңыз\n4️⃣ WhatsApp аркылуу тастыкталат ✅`;

  if (/акци|скидк|арзан|дешев|sale|хит|жаңы|новинк/.test(q)) {
    const sale = DATA.filter(p => p.badge && p.stock > 0).slice(0, 3);
    return `🔥 Учурдагы акциялар:\n${sale.map(p=>`• ${p.title} — ${formatPrice(p.price,currency)} [${p.badge}]`).join('\n')}\n\nДагы → Products бетине өтүңүз!`;
  }

  if (/телефон|смартфон|iphone|samsung|xiaomi|phone/.test(q)) {
    const phones = DATA.filter(p => p.cat==="Телефондор" && p.stock>0).slice(0,3);
    return `📱 Телефондор:\n${phones.map(p=>`• ${p.title} — ${formatPrice(p.price,currency)}`).join('\n')}\n\n→ Products → Телефондор`;
  }

  if (/кийим|одежд|платье|джинс|худи|жейде|костюм/.test(q)) {
    const cl = DATA.filter(p=>p.cat.includes("кийим")&&p.stock>0).slice(0,3);
    return `👗 Кийимдер:\n${cl.map(p=>`• ${p.title} — ${formatPrice(p.price,currency)}`).join('\n')}\n\n→ Products бетинде тандаңыз!`;
  }

  if (/электроник|ноутбук|laptop|планшет|наушник|колонк|watch/.test(q)) {
    const el = DATA.filter(p=>p.cat==="Электроника"&&p.stock>0).slice(0,3);
    return `💻 Электроника:\n${el.map(p=>`• ${p.title} — ${formatPrice(p.price,currency)}`).join('\n')}\n\n→ Products бетинде дагы бар!`;
  }

  if (/оюнчук|игрушк|балдар|детск|lego|лего/.test(q)) {
    const toys = DATA.filter(p=>(p.cat==="Оюнчуктар"||p.cat==="Балдар кийим")&&p.stock>0).slice(0,3);
    return `🧸 Балдар үчүн:\n${toys.map(p=>`• ${p.title} — ${formatPrice(p.price,currency)}`).join('\n')}\n\n→ Products бетинде дагы!`;
  }

  if (/канча|сколько|баасы|цена|price/.test(q)) {
    const cheap = DATA.filter(p=>p.stock>0).sort((a,b)=>a.price-b.price).slice(0,2);
    const exp   = DATA.filter(p=>p.stock>0).sort((a,b)=>b.price-a.price).slice(0,2);
    return `💰 Баалар:\n🟢 Арзандар:\n${cheap.map(p=>`• ${p.title} — ${formatPrice(p.price,currency)}`).join('\n')}\n\n🔴 Премиум:\n${exp.map(p=>`• ${p.title} — ${formatPrice(p.price,currency)}`).join('\n')}`;
  }

  if (/категори|бөлүм|эмне бар|что есть/.test(q)) {
    const cats = CATS.filter(c=>c!=="Баары");
    return `🏪 Бизде ${DATA.length} товар, ${cats.length} категория:\n${cats.map(c=>`${ICONS[c]} ${c}`).join('\n')}`;
  }

  // Конкреттүү товар издөө
  const found = DATA.filter(p =>
    q.split(' ').some(w => w.length > 2 && p.title.toLowerCase().includes(w))
  ).slice(0,3);
  if (found.length > 0)
    return `🔍 Табылды:\n${found.map(p=>`• ${p.title}\n  ${formatPrice(p.price,currency)} | ${p.stock>0?`✅ ${p.stock} бар`:'❌ жок'}`).join('\n')}`;

  const randoms = DATA.filter(p=>p.stock>0&&p.badge).slice(0,3);
  return `🤔 Жардамдаша алам:\n💬 "телефон", "кийим", "баасы", "заказ" деп жазыңыз\n📞 Же: ${SHOP_WHATSAPP}\n\n🔥 Сунуш: ${randoms.map(p=>p.title).join(', ')}`;
}

const QUICK = ["📱 Телефон сунушта","💰 Арзан товарлар","🔥 Акциялар бар?","🚚 Жеткирүү канча?","📦 Заказ кантип?","📞 Байланыш"];

export default function AiChat({ currency = "KGS" }) {
  const [open, setOpen]       = useState(false);
  const [msgs, setMsgs]       = useState([{ role:"assistant", text:`Салам! 👋 Мен **${SHOP_NAME}** дүкөнүнүн AI ассистентимин.\nТовар тандоого жана заказ берүүгө жардамдашам! 😊` }]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const [unread, setUnread]   = useState(0);
  const endRef                = useRef(null);
  const inputRef              = useRef(null);

  useEffect(()=>{ if(open){ endRef.current?.scrollIntoView({behavior:"smooth"}); setUnread(0); } },[msgs,open]);
  useEffect(()=>{ if(open){ inputRef.current?.focus(); setUnread(0); } },[open]);

  function send(text) {
    const txt = (text||input).trim();
    if(!txt||loading) return;
    setInput("");
    setMsgs(prev=>[...prev,{role:"user",text:txt}]);
    setLoading(true);
    setTimeout(()=>{
      const reply = smartReply(txt, currency);
      setMsgs(prev=>[...prev,{role:"assistant",text:reply}]);
      setLoading(false);
      if(!open) setUnread(n=>n+1);
    }, 500 + Math.random()*400);
  }

  function fmt(text) {
    return text.split('\n').map((line,i,arr)=>(
      <span key={i}>
        {line.split(/(\*\*[^*]+\*\*)/).map((p,j)=>p.startsWith('**')?<b key={j}>{p.slice(2,-2)}</b>:p)}
        {i<arr.length-1&&<br/>}
      </span>
    ));
  }

  return (
    <>
      {open && (
        <div style={{position:"fixed",bottom:88,right:24,width:340,maxWidth:"calc(100vw - 40px)",height:500,background:"#fffaf8",borderRadius:20,boxShadow:"0 16px 56px rgba(0,0,0,0.18)",border:"1px solid #fae8e6",display:"flex",flexDirection:"column",zIndex:300,animation:"chatIn 0.25s ease"}}>
          
          {/* Header */}
          <div style={{background:"linear-gradient(135deg,#c0392b,#e74c3c)",borderRadius:"20px 20px 0 0",padding:"14px 18px",display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:38,height:38,borderRadius:"50%",background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.3rem",flexShrink:0}}>🤖</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:800,color:"#fff",fontSize:"0.92rem"}}>Versel AI Ассистент</div>
              <div style={{fontSize:"0.68rem",color:"rgba(255,255,255,0.8)",display:"flex",alignItems:"center",gap:5}}>
                <span style={{width:6,height:6,borderRadius:"50%",background:"#4ade80",display:"inline-block"}}></span>
                Онлайн • Бекер иштейт ✨
              </div>
            </div>
            <button onClick={()=>setOpen(false)} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:8,width:28,height:28,cursor:"pointer",color:"#fff",fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
          </div>

          {/* Билдирүүлөр */}
          <div style={{flex:1,overflowY:"auto",padding:"12px 14px",display:"flex",flexDirection:"column",gap:10}}>
            {msgs.map((m,i)=>(
              <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",alignItems:"flex-end",gap:7}}>
                {m.role==="assistant"&&<div style={{width:26,height:26,borderRadius:"50%",background:"linear-gradient(135deg,#c0392b,#e74c3c)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.8rem",flexShrink:0,marginBottom:2}}>🤖</div>}
                <div style={{maxWidth:"78%",padding:"10px 13px",borderRadius:m.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px",background:m.role==="user"?"linear-gradient(135deg,#c0392b,#e74c3c)":"#fff",color:m.role==="user"?"#fff":"#374151",fontSize:"0.84rem",lineHeight:1.65,boxShadow:"0 2px 8px rgba(0,0,0,0.07)",border:m.role==="assistant"?"1px solid #fae8e6":"none"}}>
                  {fmt(m.text)}
                </div>
              </div>
            ))}
            {loading&&(
              <div style={{display:"flex",alignItems:"flex-end",gap:7}}>
                <div style={{width:26,height:26,borderRadius:"50%",background:"linear-gradient(135deg,#c0392b,#e74c3c)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.8rem",flexShrink:0}}>🤖</div>
                <div style={{background:"#fff",border:"1px solid #fae8e6",borderRadius:"16px 16px 16px 4px",padding:"12px 16px",display:"flex",gap:5,alignItems:"center"}}>
                  {[0,1,2].map(d=><span key={d} style={{width:7,height:7,borderRadius:"50%",background:"#c0392b",display:"inline-block",animation:`bounce 1.2s ${d*0.2}s infinite ease-in-out`}}></span>)}
                </div>
              </div>
            )}
            <div ref={endRef}/>
          </div>

          {/* Тез суроолор */}
          {msgs.length<=2&&(
            <div style={{padding:"4px 12px 8px",display:"flex",gap:6,flexWrap:"wrap"}}>
              {QUICK.map(q=><button key={q} onClick={()=>send(q)} style={{fontSize:"0.71rem",padding:"5px 10px",borderRadius:20,border:"1px solid #fae8e6",background:"#fff2f0",cursor:"pointer",color:"#c0392b",fontWeight:600,whiteSpace:"nowrap"}}>{q}</button>)}
            </div>
          )}

          {/* Input */}
          <div style={{padding:"10px 12px",borderTop:"1px solid #f1f5f9",display:"flex",gap:8,alignItems:"center"}}>
            <input ref={inputRef} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}} placeholder="Суроо жазыңыз..." disabled={loading} style={{flex:1,border:"1.5px solid #f5d5d0",borderRadius:10,padding:"9px 12px",fontSize:"0.85rem",outline:"none",background:"#fdf6f0"}}/>
            <button onClick={()=>send()} disabled={!input.trim()||loading} style={{width:38,height:38,borderRadius:10,border:"none",flexShrink:0,background:input.trim()&&!loading?"linear-gradient(135deg,#c0392b,#e74c3c)":"#f1f5f9",cursor:input.trim()&&!loading?"pointer":"not-allowed",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span style={{color:input.trim()&&!loading?"#fff":"#cbd5e1",fontSize:"1.1rem"}}>➤</span>
            </button>
          </div>
        </div>
      )}

      {/* Баскыч */}
      <button onClick={()=>setOpen(o=>!o)} style={{position:"fixed",bottom:24,right:24,width:58,height:58,borderRadius:"50%",background:"linear-gradient(135deg,#c0392b,#e74c3c)",border:"none",cursor:"pointer",boxShadow:"0 6px 24px rgba(192,57,43,0.5)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.5rem",zIndex:300,transition:"transform 0.2s",transform:open?"scale(0.9)":"scale(1)"}}>
        {open?"✕":"💬"}
        {!open&&unread>0&&<span style={{position:"absolute",top:-4,right:-4,background:"#ef4444",color:"#fff",borderRadius:"50%",width:18,height:18,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.62rem",fontWeight:900}}>{unread}</span>}
      </button>

      <style>{`@keyframes chatIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}} @keyframes bounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-7px)}}`}</style>
    </>
  );
}

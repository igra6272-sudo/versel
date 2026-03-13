import axios from 'axios';
import { useState } from 'react';
import { API } from '../data/constants';
import Logo from './Logo';

export default function AuthModal({ mode, onClose, onLogin }) {
  const [tab, setTab] = useState(mode);
  const [f, setF] = useState({ name: "", email: "", password: "", phone: "", avatar: "" });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const up = e => setF({ ...f, [e.target.name]: e.target.value });

  async function go() {
    setErr(""); setLoading(true);
    try {
      if (tab === "login") {
        const res = await axios.get(API);
        const found = res.data.find(u => u.email === f.email && u.password === f.password);
        if (found) {
          const safeUser = { id: found.id, name: found.name, email: found.email, phone: found.phone, avatar: found.avatar };
          onLogin(safeUser); onClose();
        } else { setErr("Email же сырсөз туура эмес!"); }
      } else {
        if (!f.name || !f.email || !f.password) { setErr("Аты, email жана сырсөз керек!"); setLoading(false); return; }
        if (f.password.length < 6) { setErr("Сырсөз кеминде 6 символ!"); setLoading(false); return; }
        const checkRes = await axios.get(API);
        if (checkRes.data.find(u => u.email === f.email)) { setErr("Бул email буга чейин катталган!"); setLoading(false); return; }
        const response = await axios.post(API, {
          name: f.name, password: f.password, email: f.email, phone: f.phone,
          avatar: f.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(f.name)}`,
        });
        if (response.status === 201) {
          const safeUser = { id: response.data.id, name: response.data.name, email: response.data.email, phone: response.data.phone, avatar: response.data.avatar };
          onLogin(safeUser); onClose();
        }
      }
    } catch (e) { setErr("Тармак катасы. Кайра аракет кылыңыз."); }
    finally { setLoading(false); }
  }

  return (
    <div style={{position:"fixed",inset:0,background:"rgba(15,23,42,0.6)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(4px)"}} onClick={onClose}>
      <div style={{background:"#fffaf8",borderRadius:20,padding:"34px 30px",width:380,maxWidth:"95vw",boxShadow:"0 24px 64px rgba(0,0,0,0.2)",position:"relative",maxHeight:"95vh",overflowY:"auto"}} onClick={e=>e.stopPropagation()}>
        <button onClick={onClose} style={{position:"absolute",top:14,right:16,background:"none",border:"none",fontSize:"1.1rem",cursor:"pointer",color:"#94a3b8"}}>✕</button>
        <div style={{textAlign:"center",marginBottom:22}}>
          <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:10,marginBottom:8}}>
            <Logo size={40}/><div style={{fontWeight:900,fontSize:"1.4rem",color:"#0f172a",letterSpacing:"-0.03em"}}>Versel</div>
          </div>
          <div style={{fontSize:"0.78rem",color:"#94a3b8",marginTop:2}}>Кош келдиңиз!</div>
        </div>
        <div style={{display:"flex",background:"#f1f5f9",borderRadius:10,padding:3,marginBottom:18,gap:3}}>
          {[["login","→ Кирүү"],["signup","+ Катталуу"]].map(([k,l])=>(
            <button key={k} onClick={()=>{setTab(k);setErr("");}}
              style={{flex:1,padding:"8px",border:"none",borderRadius:7,cursor:"pointer",fontWeight:700,fontSize:"0.88rem",
                background:tab===k?"#fff":"transparent",color:tab===k?"#c0392b":"#94a3b8",
                boxShadow:tab===k?"0 1px 6px rgba(0,0,0,0.1)":"none"}}>{l}</button>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {tab==="signup" && <>
            <div style={{display:"flex",alignItems:"center",gap:9,background:"#fdf6f0",border:"1.5px solid #f5d5d0",borderRadius:10,padding:"10px 13px"}}>
              <span>👤</span><input style={{flex:1,border:"none",outline:"none",background:"transparent",fontSize:"0.9rem"}} name="name" placeholder="Атыңыз *" value={f.name} onChange={up}/>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:9,background:"#fdf6f0",border:"1.5px solid #f5d5d0",borderRadius:10,padding:"10px 13px"}}>
              <span>📞</span><input style={{flex:1,border:"none",outline:"none",background:"transparent",fontSize:"0.9rem"}} name="phone" placeholder="Телефон (милдеттүү эмес)" value={f.phone} onChange={up}/>
            </div>
          </>}
          <div style={{display:"flex",alignItems:"center",gap:9,background:"#fdf6f0",border:"1.5px solid #f5d5d0",borderRadius:10,padding:"10px 13px"}}>
            <span>✉️</span><input style={{flex:1,border:"none",outline:"none",background:"transparent",fontSize:"0.9rem"}} name="email" type="email" placeholder="Email *" value={f.email} onChange={up}/>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:9,background:"#fdf6f0",border:"1.5px solid #f5d5d0",borderRadius:10,padding:"10px 13px"}}>
            <span>🔒</span>
            <input style={{flex:1,border:"none",outline:"none",background:"transparent",fontSize:"0.9rem"}} name="password" type={show?"text":"password"} placeholder="Сырсөз *" value={f.password} onChange={up}/>
            <button style={{background:"none",border:"none",cursor:"pointer",color:"#94a3b8"}} onClick={()=>setShow(!show)}>{show?"🙈":"👁️"}</button>
          </div>
          {err && <div style={{background:"#fef2f2",color:"#dc2626",fontSize:"0.82rem",padding:"8px 12px",borderRadius:8,fontWeight:600}}>⚠️ {err}</div>}
          <button onClick={go} disabled={loading}
            style={{background:loading?"#f1948a":"linear-gradient(135deg,#c0392b,#e74c3c)",color:"#fff",border:"none",borderRadius:10,padding:"12px",fontWeight:700,fontSize:"0.95rem",cursor:loading?"not-allowed":"pointer",marginTop:4,display:"flex",alignItems:"center",justifyContent:"center",gap:8}}>
            {loading?<><span style={{width:14,height:14,border:"2px solid #fff",borderTopColor:"transparent",borderRadius:"50%",display:"inline-block",animation:"spin 0.7s linear infinite"}}></span>Жүктөлүүдө...</>:tab==="login"?"Кирүү →":"Катталуу →"}
          </button>
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

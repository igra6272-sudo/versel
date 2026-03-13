import { useState } from 'react';
import { formatPrice } from '../utils/helpers';
import { SHOP_WHATSAPP, SHOP_NAME } from '../data/constants';

const PAY_METHODS = [
  { val:'cash',  icon:'💵', label:'Наличка',  hint:'Жеткирүүдө төлөйсүз' },
  { val:'card',  icon:'💳', label:'Карта',    hint:'Visa / MasterCard / Мбанк' },
  { val:'mbank', icon:'📱', label:'Мбанк',    hint:'Которуу аркылуу' },
  { val:'elsom', icon:'🟣', label:'Элсом',    hint:'Которуу аркылуу' },
];
const PAY_LABELS = { cash:'💵 Наличка', card:'💳 Карта (Visa/MC)', mbank:'📱 Мбанк которуу', elsom:'🟣 Элсом которуу' };

export default function CartModal({ cart, user, currency, onClose, onRemove, onQty, onOrder }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const [step, setStep]   = useState(1);
  const [done, setDone]   = useState(false);
  const [form, setForm]   = useState({ name:'', phone:'', address:'', note:'', payment:'' });
  const [err, setErr]     = useState('');

  function upd(k, v) { setForm(f => ({...f, [k]:v})); }

  function submitOrder() {
    if (!form.name || !form.phone || !form.address || !form.payment) {
      setErr('Бардык милдеттүү талааларды толтуруңуз!'); return;
    }
    setErr('');
    const date = new Date().toLocaleString('ru-RU');
    let msg = `🛒 *ЖАҢЫ ЗАКАЗ — ${SHOP_NAME}*\n📅 ${date}\n\n`;
    msg += `👤 *Кардар:* ${form.name}\n`;
    msg += `📞 *Телефон:* ${form.phone}\n`;
    msg += `📍 *Дарек:* ${form.address}\n`;
    msg += `💳 *Төлөм:* ${PAY_LABELS[form.payment]}\n`;
    if (form.note) msg += `💬 *Кошумча:* ${form.note}\n`;
    if (user) msg += `✉️ *Email:* ${user.email}\n`;
    msg += `\n📦 *Заказдалган товарлар:*\n`;
    cart.forEach((item, i) => {
      msg += `${i+1}. ${item.title}`;
      if (item.size) msg += ` (${item.size})`;
      msg += ` × ${item.qty} шт. = ${formatPrice(item.price * item.qty, currency)}\n`;
    });
    msg += `\n💰 *ИТОГО: ${formatPrice(total, currency)}*`;
    msg += `\n\n✅ Заказ кабыл алуу үчүн кардар менен байланышыңыз!`;
    window.open(`https://wa.me/${SHOP_WHATSAPP.replace(/[^0-9]/g,'')}?text=${encodeURIComponent(msg)}`, '_blank');
    onOrder();
    setDone(true);
  }

  const inputStyle = (hasErr) => ({
    width:'100%', border:`1.5px solid ${hasErr?'#ef4444':'#e2e8f0'}`,
    borderRadius:10, padding:'11px 13px', fontSize:'0.9rem',
    outline:'none', background:'#fff', boxSizing:'border-box', fontFamily:'inherit',
  });

  // ── Done screen ─────────────────────────────────────────────────────────────
  if (done) return (
    <div style={{position:'fixed',inset:0,background:'rgba(15,23,42,0.6)',zIndex:100,backdropFilter:'blur(4px)',display:'flex',justifyContent:'flex-end'}} onClick={onClose}>
      <div style={{width:420,maxWidth:'100vw',height:'100vh',background:'#fffaf8',display:'flex',alignItems:'center',justifyContent:'center'}} onClick={e=>e.stopPropagation()}>
        <div style={{textAlign:'center',padding:40}}>
          <div style={{fontSize:'5rem',marginBottom:14}}>🎉</div>
          <div style={{fontWeight:900,fontSize:'1.5rem',color:'#16a34a',marginBottom:8}}>Заказ кабыл алынды!</div>
          <div style={{color:'#64748b',fontSize:'0.9rem',marginBottom:24}}>WhatsApp'ка билдирүү жиберилди ✅</div>
          <button onClick={onClose} style={{background:'linear-gradient(135deg,#c0392b,#e74c3c)',color:'#fff',border:'none',borderRadius:12,padding:'12px 32px',fontWeight:700,cursor:'pointer',fontSize:'1rem'}}>Жабуу</button>
        </div>
      </div>
    </div>
  );

  // ── Step 2: Order form ───────────────────────────────────────────────────────
  if (step === 2) return (
    <div style={{position:'fixed',inset:0,background:'rgba(15,23,42,0.6)',zIndex:100,backdropFilter:'blur(4px)',display:'flex',justifyContent:'flex-end',animation:'fadeIn 0.2s'}} onClick={()=>{onClose();setStep(1);}}>
      <div style={{width:420,maxWidth:'100vw',height:'100vh',background:'#fffaf8',display:'flex',flexDirection:'column',boxShadow:'-8px 0 40px rgba(0,0,0,0.15)'}} onClick={e=>e.stopPropagation()}>

        {/* Header */}
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 20px',borderBottom:'1px solid #f1f5f9',background:'linear-gradient(135deg,#fff2f0,#f8fafc)'}}>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <button onClick={()=>setStep(1)} style={{background:'none',border:'none',cursor:'pointer',color:'#64748b',fontSize:'1.2rem',lineHeight:1}}>←</button>
            <span style={{fontWeight:900,fontSize:'1rem',color:'#0f172a'}}>📋 Заказ маалыматы</span>
          </div>
          <button onClick={()=>{onClose();setStep(1);}} style={{background:'none',border:'none',fontSize:'1.2rem',cursor:'pointer',color:'#94a3b8'}}>✕</button>
        </div>

        {/* Form body */}
        <div style={{flex:1,overflowY:'auto',padding:20}}>
          {/* Mini cart summary */}
          <div style={{background:'#fdf6f0',borderRadius:12,padding:14,marginBottom:20,border:'1px solid #fae8e6'}}>
            <div style={{fontWeight:700,fontSize:'0.75rem',color:'#94a3b8',marginBottom:10,textTransform:'uppercase',letterSpacing:'0.05em'}}>Товарлар ({cart.reduce((s,i)=>s+i.qty,0)})</div>
            {cart.map(item=>(
              <div key={item.id} style={{display:'flex',alignItems:'center',gap:10,marginBottom:8}}>
                <img src={item.img} alt="" style={{width:40,height:40,borderRadius:8,objectFit:'cover',flexShrink:0}}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:'0.82rem',fontWeight:700,color:'#0f172a',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{item.title}</div>
                  <div style={{fontSize:'0.72rem',color:'#94a3b8'}}>{item.qty} шт{item.size?` • ${item.size}`:''}</div>
                </div>
                <div style={{fontWeight:800,color:'#ef4444',fontSize:'0.85rem',flexShrink:0}}>{formatPrice(item.price*item.qty, currency)}</div>
              </div>
            ))}
            <div style={{borderTop:'1px solid #fae8e6',paddingTop:10,marginTop:4,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <span style={{fontWeight:700,color:'#374151'}}>Итого:</span>
              <span style={{fontWeight:900,fontSize:'1.1rem',color:'#ef4444'}}>{formatPrice(total, currency)}</span>
            </div>
          </div>

          {/* Fields */}
          <div style={{display:'flex',flexDirection:'column',gap:13}}>
            <div>
              <label style={{fontSize:'0.75rem',fontWeight:700,color:'#64748b',display:'block',marginBottom:5}}>👤 АТЫҢЫЗ *</label>
              <input value={form.name} onChange={e=>upd('name',e.target.value)} placeholder="Аты-жөнүңүз" style={inputStyle(err&&!form.name)}/>
            </div>
            <div>
              <label style={{fontSize:'0.75rem',fontWeight:700,color:'#64748b',display:'block',marginBottom:5}}>📞 ТЕЛЕФОН *</label>
              <input value={form.phone} onChange={e=>upd('phone',e.target.value)} placeholder="+996 700 000 000" style={inputStyle(err&&!form.phone)}/>
            </div>
            <div>
              <label style={{fontSize:'0.75rem',fontWeight:700,color:'#64748b',display:'block',marginBottom:5}}>📍 ДАРЕК *</label>
              <input value={form.address} onChange={e=>upd('address',e.target.value)} placeholder="Шаар, көчө, үй номери" style={inputStyle(err&&!form.address)}/>
            </div>

            {/* Payment */}
            <div>
              <label style={{fontSize:'0.75rem',fontWeight:700,color:'#64748b',display:'block',marginBottom:8}}>💳 ТӨЛӨМ ЫКМАСЫ *</label>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
                {PAY_METHODS.map(({val,icon,label,hint})=>(
                  <div key={val} onClick={()=>upd('payment',val)}
                    style={{border:`2px solid ${form.payment===val?'#e74c3c':'#e2e8f0'}`,borderRadius:12,padding:'11px 10px',cursor:'pointer',
                      background:form.payment===val?'#fff2f0':'#fff',transition:'all 0.15s',display:'flex',alignItems:'center',gap:9}}>
                    <div style={{width:34,height:34,borderRadius:9,background:form.payment===val?'linear-gradient(135deg,#c0392b,#e74c3c)':'#f1f5f9',
                      display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',flexShrink:0,transition:'all 0.15s'}}>{icon}</div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:700,fontSize:'0.83rem',color:form.payment===val?'#c0392b':'#0f172a'}}>{label}</div>
                      <div style={{fontSize:'0.66rem',color:'#94a3b8',marginTop:1}}>{hint}</div>
                    </div>
                    {form.payment===val&&<div style={{width:16,height:16,borderRadius:'50%',background:'linear-gradient(135deg,#c0392b,#e74c3c)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                      <span style={{color:'#fff',fontSize:'0.6rem',fontWeight:900}}>✓</span></div>}
                  </div>
                ))}
              </div>
              {err&&!form.payment&&<div style={{color:'#ef4444',fontSize:'0.78rem',marginTop:5,fontWeight:600}}>⚠ Төлөм ыкмасын тандаңыз</div>}
            </div>

            <div>
              <label style={{fontSize:'0.75rem',fontWeight:700,color:'#64748b',display:'block',marginBottom:5}}>💬 КОШУМЧА <span style={{fontWeight:400,color:'#94a3b8'}}>(милдеттүү эмес)</span></label>
              <textarea value={form.note} onChange={e=>upd('note',e.target.value)} placeholder="Жеткирүү убактысы, подъезд, ж.б." rows={2}
                style={{width:'100%',border:'1.5px solid #e2e8f0',borderRadius:10,padding:'11px 13px',fontSize:'0.9rem',outline:'none',resize:'none',background:'#fff',boxSizing:'border-box',fontFamily:'inherit'}}/>
            </div>

            {err&&(form.name&&form.phone&&form.address&&form.payment)&&(
              <div style={{background:'#fef2f2',color:'#dc2626',padding:'10px 12px',borderRadius:8,fontSize:'0.85rem',fontWeight:600}}>⚠️ {err}</div>
            )}
            {err&&!(form.name&&form.phone&&form.address)&&(
              <div style={{background:'#fef2f2',color:'#dc2626',padding:'10px 12px',borderRadius:8,fontSize:'0.85rem',fontWeight:600}}>⚠️ {err}</div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div style={{padding:'16px 20px',borderTop:'1px solid #f1f5f9',background:'#fdf6f0'}}>
          <button onClick={submitOrder} style={{width:'100%',padding:14,background:'linear-gradient(135deg,#25d366,#128c7e)',color:'#fff',border:'none',borderRadius:12,fontWeight:800,fontSize:'1rem',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
            <span style={{fontSize:'1.2rem'}}>💬</span> WhatsApp'ка жөнөт
          </button>
        </div>
      </div>
    </div>
  );

  // ── Step 1: Cart list ────────────────────────────────────────────────────────
  return (
    <div style={{position:'fixed',inset:0,background:'rgba(15,23,42,0.6)',zIndex:100,backdropFilter:'blur(4px)',display:'flex',justifyContent:'flex-end',animation:'fadeIn 0.2s'}} onClick={onClose}>
      <div style={{width:420,maxWidth:'100vw',height:'100vh',background:'#fffaf8',display:'flex',flexDirection:'column',boxShadow:'-8px 0 40px rgba(0,0,0,0.15)'}} onClick={e=>e.stopPropagation()}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'18px 22px',borderBottom:'1px solid #f1f5f9',background:'linear-gradient(135deg,#fff2f0,#f8fafc)'}}>
          <div style={{fontWeight:900,fontSize:'1.05rem',color:'#0f172a'}}>🛒 Корзина <span style={{color:'#e74c3c'}}>({cart.reduce((s,i)=>s+i.qty,0)})</span></div>
          <button onClick={onClose} style={{background:'none',border:'none',fontSize:'1.2rem',cursor:'pointer',color:'#94a3b8'}}>✕</button>
        </div>

        <div style={{flex:1,overflowY:'auto',padding:14,display:'flex',flexDirection:'column',gap:10}}>
          {cart.length===0
            ? <div style={{textAlign:'center',padding:'60px 0',color:'#cbd5e1'}}><div style={{fontSize:'3.5rem'}}>🛒</div><div style={{marginTop:10,fontWeight:600,fontSize:'0.95rem'}}>Корзина бош</div></div>
            : cart.map(item=>(
              <div key={item.id} style={{display:'flex',gap:10,alignItems:'center',background:'#fdf6f0',borderRadius:12,padding:12,border:'1px solid #fae8e6'}}>
                <img src={item.img} alt="" style={{width:56,height:56,objectFit:'cover',borderRadius:8,flexShrink:0}}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:700,fontSize:'0.84rem',color:'#0f172a',marginBottom:2,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{item.title}</div>
                  {item.size&&<div style={{fontSize:'0.72rem',color:'#94a3b8',marginBottom:3}}>Размер: <b style={{color:'#374151'}}>{item.size}</b></div>}
                  <div style={{color:'#ef4444',fontWeight:800,fontSize:'0.9rem',marginBottom:6}}>{formatPrice(item.price*item.qty, currency)}</div>
                  <div style={{display:'flex',alignItems:'center',gap:6}}>
                    <button onClick={()=>onQty(item.id,-1)} style={{width:26,height:26,border:'1.5px solid #f5d5d0',borderRadius:6,background:'#fffaf8',cursor:'pointer',fontWeight:800,fontSize:'0.95rem',display:'flex',alignItems:'center',justifyContent:'center'}}>−</button>
                    <span style={{fontWeight:800,minWidth:22,textAlign:'center'}}>{item.qty}</span>
                    <button onClick={()=>onQty(item.id,+1)} style={{width:26,height:26,border:'1.5px solid #f5d5d0',borderRadius:6,background:'#fffaf8',cursor:'pointer',fontWeight:800,fontSize:'0.95rem',display:'flex',alignItems:'center',justifyContent:'center'}}>+</button>
                  </div>
                </div>
                <button onClick={()=>onRemove(item.id)} style={{background:'none',border:'none',cursor:'pointer',color:'#cbd5e1',fontSize:'1.1rem',padding:4,flexShrink:0}}>🗑</button>
              </div>
            ))
          }
        </div>

        {cart.length>0&&(
          <div style={{padding:'14px 20px',borderTop:'1px solid #f1f5f9',background:'#fdf6f0'}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:16}}>
              <b style={{fontSize:'1rem',color:'#0f172a'}}>Итого:</b>
              <b style={{fontSize:'1.3rem',color:'#ef4444'}}>{formatPrice(total, currency)}</b>
            </div>
            <button onClick={()=>setStep(2)} style={{width:'100%',padding:13,background:'linear-gradient(135deg,#25d366,#128c7e)',color:'#fff',border:'none',borderRadius:12,fontWeight:800,fontSize:'0.95rem',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
              <span style={{fontSize:'1.1rem'}}>💬</span> Заказ берүү (WhatsApp)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

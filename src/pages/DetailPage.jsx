import { useState } from 'react';
import { ICONS, BC, SZ, EXTRA_IMGS } from '../data/constants';
import { formatPrice } from '../utils/helpers';
import StockTag from '../components/StockTag';

async function generateAIDesc(product) {
  const apiKey = process.env.REACT_APP_CLAUDE_KEY;
  if (!apiKey) throw new Error('REACT_APP_CLAUDE_KEY .env файлда жок!');
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: 'claude-opus-4-5', max_tokens: 300, messages: [{ role: 'user', content: `Кыргызча жарнамалык сүрөттөмө жаз (3-4 сүйлөм, эмодзи, сатуу): ${product.title}, ${product.cat}, ${product.desc}, ${product.price} сом` }] }),
  });
  if (!res.ok) { const e = await res.json(); throw new Error(e.error?.message || 'API ката'); }
  return (await res.json()).content[0].text;
}

export default function DetailPage({ product, cart, onAdd, onBack, currency }) {
  const [selSize, setSelSize] = useState(null);
  const [sizeErr, setSizeErr] = useState(false);
  const [selImg, setSelImg]   = useState(0);
  const [aiDesc, setAiDesc]   = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiErr, setAiErr]     = useState('');
  const [aiDone, setAiDone]   = useState(false);

  const inCart = cart.some(c => c.id === product.id);
  const sizes  = SZ[product.cat] || null;
  const bc     = product.badge ? BC[product.badge] : null;
  const imgs   = EXTRA_IMGS[product.id] || [product.img, product.img, product.img];

  function handleAdd() {
    if (sizes && !selSize) { setSizeErr(true); return; }
    setSizeErr(false);
    onAdd({ ...product, size: selSize });
  }

  async function handleAI() {
    setAiLoading(true); setAiErr(''); setAiDone(false); setAiDesc('');
    try { setAiDesc(await generateAIDesc(product)); setAiDone(true); }
    catch (e) { setAiErr(e.message); }
    finally { setAiLoading(false); }
  }

  return (
    <div className="page-wrap">
      <button onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fffaf8', border: '1.5px solid #f5d5d0', borderRadius: 9, padding: '8px 16px', cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem', color: '#64748b', marginBottom: 16 }}>← Артка</button>

      <div style={{ display: 'flex', gap: 'clamp(16px,3vw,28px)', background: '#fffaf8', borderRadius: 20, padding: 'clamp(16px,3vw,28px)', boxShadow: '0 4px 32px rgba(0,0,0,0.07)', flexWrap: 'wrap', border: '1px solid #fae8e6' }}>
        {/* Images */}
        <div style={{ display: 'flex', gap: 10, flexShrink: 0, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {imgs.map((src, i) => (
              <div key={i} onClick={() => setSelImg(i)} style={{ width: 'clamp(52px,10vw,70px)', height: 'clamp(52px,10vw,70px)', borderRadius: 10, overflow: 'hidden', cursor: 'pointer', border: selImg===i ? '2.5px solid #e74c3c' : '2px solid #e2e8f0' }}>
                <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
          <div style={{ position: 'relative', width: 'clamp(200px,40vw,300px)', height: 'clamp(220px,45vw,340px)', borderRadius: 16, overflow: 'hidden', background: '#fdf6f0', flexShrink: 0 }}>
            <img src={imgs[selImg]} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {bc && <div style={{ position: 'absolute', top: 12, left: 12, background: bc.bg, color: bc.c, fontSize: '0.72rem', fontWeight: 800, padding: '4px 12px', borderRadius: 20 }}>{product.badge}</div>}
          </div>
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 'min(100%, 260px)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
            <span style={{ fontSize: '1rem' }}>{ICONS[product.cat]}</span>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>{product.cat}</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.1rem,3vw,1.5rem)', fontWeight: 900, color: '#0f172a', marginBottom: 10, lineHeight: 1.3 }}>{product.title}</h1>
          <div style={{ marginBottom: 12 }}><StockTag n={product.stock} /></div>

          {/* Description + AI */}
          <div style={{ marginBottom: 18 }}>
            <p style={{ color: '#64748b', lineHeight: 1.85, fontSize: '0.88rem', margin: '0 0 10px' }}>
              {aiDone ? aiDesc : product.desc}
            </p>
            {!aiDone && (
              <button onClick={handleAI} disabled={aiLoading}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '7px 14px', borderRadius: 10, border: '1.5px solid #c0392b', background: 'linear-gradient(135deg,#fff2f0,#ffe4e1)', cursor: aiLoading ? 'not-allowed' : 'pointer', fontWeight: 700, fontSize: '0.8rem', color: '#c0392b' }}>
                {aiLoading ? <><span className="spinner" style={{ borderColor: '#c0392b', borderTopColor: 'transparent' }}></span> AI жазып жатат...</> : <>✨ AI менен сүрөттөмө жаздыр</>}
              </button>
            )}
            {aiDone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                <span style={{ fontSize: '0.72rem', color: '#16a34a', fontWeight: 700, background: '#f0fdf4', padding: '3px 10px', borderRadius: 20, border: '1px solid #bbf7d0' }}>✓ AI жазды</span>
                <button onClick={() => { setAiDone(false); setAiDesc(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.72rem', color: '#94a3b8', textDecoration: 'underline' }}>Башкасын жаздыр</button>
              </div>
            )}
            {aiErr && <div style={{ marginTop: 8, background: '#fef2f2', color: '#dc2626', fontSize: '0.78rem', padding: '8px 12px', borderRadius: 8, fontWeight: 600 }}>⚠️ {aiErr}</div>}
          </div>

          {/* Sizes */}
          {sizes && (
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 8, color: '#374151', display: 'flex', alignItems: 'center', gap: 8 }}>
                Размер: {sizeErr && <span style={{ color: '#ef4444', fontSize: '0.75rem' }}>⚠ Тандаңыз!</span>}
              </div>
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                {sizes.map(sz => (
                  <button key={sz} onClick={() => { setSelSize(sz); setSizeErr(false); }}
                    style={{ padding: '7px 14px', border: selSize===sz ? '2px solid #e74c3c' : '1.5px solid #e2e8f0', borderRadius: 9, cursor: 'pointer', fontWeight: 600, fontSize: '0.82rem', background: selSize===sz ? '#fff2f0' : '#fff', color: selSize===sz ? '#c0392b' : '#64748b' }}>
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price + Add */}
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginTop: 'auto', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: 2 }}>Баасы</div>
              <div style={{ fontSize: 'clamp(1.4rem,4vw,2rem)', fontWeight: 900, color: '#ef4444' }}>{formatPrice(product.price, currency)}</div>
            </div>
            <button disabled={product.stock === 0} onClick={handleAdd}
              style={{ padding: 'clamp(10px,2vw,13px) clamp(18px,4vw,28px)', border: 'none', borderRadius: 12, fontWeight: 800, fontSize: 'clamp(0.85rem,2vw,0.95rem)', cursor: product.stock===0 ? 'not-allowed' : 'pointer', background: product.stock===0 ? '#e2e8f0' : inCart ? 'linear-gradient(135deg,#15803d,#16a34a)' : 'linear-gradient(135deg,#c0392b,#e74c3c)', color: product.stock===0 ? '#94a3b8' : '#fff' }}>
              {product.stock===0 ? '✕ Жок' : inCart ? '✓ Корзинада' : 'Корзинага кош'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

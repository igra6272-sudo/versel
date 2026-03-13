import { useState } from 'react';
import axios from 'axios';
import { API, CATS, ICONS } from '../data/constants';

const BADGE_OPTS = [null, 'Жаңы', 'Хит', 'Акция', 'Арзан'];
const CATS_LIST  = CATS.filter(c => c !== 'Баары');
const EMPTY      = { title: '', cat: 'Телефондор', price: '', stock: '10', desc: '', img: '', badge: null };

function autoImg(title, cat) {
  const t = title.toLowerCase();
  if (t.includes('iphone'))   return 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80';
  if (t.includes('samsung'))  return 'https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=600&q=80';
  if (t.includes('xiaomi'))   return 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&q=80';
  if (t.includes('macbook') || t.includes('ноутбук')) return 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80';
  if (t.includes('ipad') || t.includes('планшет'))    return 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80';
  if (t.includes('watch') || t.includes('часы'))      return 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80';
  if (t.includes('наушник') || t.includes('airpod'))  return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80';
  if (t.includes('lego') || t.includes('лего'))       return 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&q=80';
  if (cat === 'Телефондор')   return 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=80';
  if (cat === 'Электроника')  return 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80';
  if (cat === 'Эркек кийим')  return 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80';
  if (cat === 'Аял кийим')    return 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80';
  if (cat === 'Балдар кийим') return 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80';
  if (cat === 'Оюнчуктар')    return 'https://images.unsplash.com/photo-1559715541-5daf8a0296d0?w=600&q=80';
  return 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80';
}

function autoDesc(title, cat) {
  if (cat === 'Телефондор')   return `${title} — заманбап смартфон, тез процессор, жакшы камера.`;
  if (cat === 'Электроника')  return `${title} — сапаттуу электроника, заманбап технология.`;
  if (cat === 'Эркек кийим')  return `${title} — стилдүү эркек кийим, сапаттуу материал.`;
  if (cat === 'Аял кийим')    return `${title} — сулуу аял кийим, заманбап дизайн.`;
  if (cat === 'Балдар кийим') return `${title} — балдар үчүн ыңгайлуу жана берк кийим.`;
  if (cat === 'Оюнчуктар')    return `${title} — кызыктуу оюнчук, балдарды өнүктүрөт.`;
  return `${title} — сапаттуу товар, тез жеткирүү.`;
}

// ── Input ──────────────────────────────────────────────────────────────────
function Field({ label, hint, children }) {
  return (
    <div>
      <label style={{ fontSize: '0.72rem', fontWeight: 700, color: '#64748b', display: 'block', marginBottom: 5 }}>
        {label} {hint && <span style={{ fontWeight: 400, color: '#94a3b8' }}>{hint}</span>}
      </label>
      {children}
    </div>
  );
}

const inp = { width: '100%', border: '1.5px solid #e2e8f0', borderRadius: 10, padding: '10px 12px', fontSize: '0.88rem', outline: 'none', boxSizing: 'border-box', background: '#fff' };

export default function AdminPage({ products, onAddProduct }) {
  const [form, setForm]     = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [err, setErr]       = useState('');
  const [success, setSuccess] = useState('');
  const [tab, setTab]       = useState('add');

  function up(field, val) {
    const updated = { ...form, [field]: val };
    if ((field === 'title' || field === 'cat') && !form.img)
      updated.img = autoImg(updated.title, updated.cat);
    if (field === 'title' && val.length > 2 && !form.desc)
      updated.desc = autoDesc(val, updated.cat);
    setForm(updated);
  }

  async function handleSave() {
    if (!form.title || !form.price || !form.stock) { setErr('Аты, баасы жана запасы толтурулсун!'); return; }
    setSaving(true); setErr(''); setSuccess('');
    try {
      const newId  = Math.max(...products.map(p => p.id), 100) + 1;
      const imgUrl = form.img || autoImg(form.title, form.cat);
      const desc   = form.desc || autoDesc(form.title, form.cat);
      const newP   = { ...form, id: newId, price: Number(form.price), stock: Number(form.stock), img: imgUrl, desc };
      await axios.post(API, newP);
      onAddProduct(newP);
      setSuccess(`✅ "${newP.title}" ийгиликтүү кошулду!`);
      setForm(EMPTY);
    } catch (e) {
      setErr('Ката: ' + e.message);
    } finally {
      setSaving(false);
    }
  }

  // Stats
  const stats = [
    ['📦', 'Жалпы',  products.length],
    ['✅', 'Бар',    products.filter(p => p.stock > 0).length],
    ['❌', 'Жок',    products.filter(p => p.stock === 0).length],
    ['🔥', 'Акция',  products.filter(p => p.badge).length],
  ];

  return (
    <div className="page-wrap" style={{ maxWidth: 860 }}>
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 'clamp(1.1rem,3vw,1.5rem)', fontWeight: 900, color: '#0f172a', marginBottom: 4 }}>🛠 Admin панели</h1>
        <p style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Жаңы товар кошуу жана дүкөндү башкаруу</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 4, background: '#f1f5f9', borderRadius: 12, padding: 4, marginBottom: 20, width: 'fit-content', flexWrap: 'wrap' }}>
        {[['add', '➕ Товар кош'], ['list', '📦 Бардык товарлар']].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)}
            style={{ padding: '8px clamp(10px,3vw,18px)', border: 'none', borderRadius: 9, cursor: 'pointer', fontWeight: 700, fontSize: '0.82rem', background: tab===k ? '#fff' : 'transparent', color: tab===k ? '#c0392b' : '#64748b', boxShadow: tab===k ? '0 1px 6px rgba(0,0,0,0.08)' : 'none', whiteSpace: 'nowrap' }}>{l}
          </button>
        ))}
      </div>

      {/* ── ADD TAB ── */}
      {tab === 'add' && (
        <div style={{ background: '#fffaf8', borderRadius: 20, padding: 'clamp(16px,4vw,24px)', border: '1px solid #fae8e6', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 12 }}>
            <Field label="ТОВАР АТЫ *">
              <input value={form.title} onChange={e => up('title', e.target.value)} placeholder='Мис: "Samsung Galaxy S25"' style={inp} />
            </Field>
            <Field label="КАТЕГОРИЯ *">
              <select value={form.cat} onChange={e => up('cat', e.target.value)} style={inp}>
                {CATS_LIST.map(c => <option key={c} value={c}>{ICONS[c]} {c}</option>)}
              </select>
            </Field>
            <Field label="БЕЛГИ">
              <select value={form.badge || ''} onChange={e => up('badge', e.target.value || null)} style={inp}>
                {BADGE_OPTS.map(b => <option key={b || 'none'} value={b || ''}>{b || '— жок —'}</option>)}
              </select>
            </Field>
            <Field label="БААСЫ (СОМ) *">
              <input type="number" value={form.price} onChange={e => up('price', e.target.value)} placeholder="29999" style={inp} />
            </Field>
            <Field label="ЗАПАС *">
              <input type="number" value={form.stock} onChange={e => up('stock', e.target.value)} placeholder="10" style={inp} />
            </Field>
            <Field label="СҮРӨТ URL" hint="(бош = автоматтык)">
              <input value={form.img} onChange={e => up('img', e.target.value)} placeholder="https://..." style={{ ...inp, gridColumn: '1/-1' }} />
            </Field>
            <Field label="СҮРӨТТӨМӨ" hint="(бош = автоматтык)">
              <textarea value={form.desc} onChange={e => up('desc', e.target.value)} rows={3} placeholder="Товар жөнүндө кыскача..."
                style={{ ...inp, resize: 'vertical', gridColumn: '1/-1' }} />
            </Field>
          </div>

          {/* Preview */}
          {form.title && (
            <div style={{ background: '#fdf6f0', borderRadius: 12, padding: 12, marginBottom: 14, display: 'flex', gap: 12, alignItems: 'center', border: '1px solid #fae8e6', flexWrap: 'wrap' }}>
              <img src={form.img || autoImg(form.title, form.cat)} alt="" style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }}
                onError={e => { e.target.src = 'https://via.placeholder.com/60'; }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>{form.title}</div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8', margin: '3px 0' }}>{form.cat}{form.badge ? ` • ${form.badge}` : ''}</div>
                <div style={{ fontWeight: 900, color: '#ef4444', fontSize: '0.9rem' }}>{form.price ? Number(form.price).toLocaleString() + ' с' : '—'}</div>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8', background: '#f1f5f9', padding: '4px 10px', borderRadius: 20, flexShrink: 0 }}>Preview</div>
            </div>
          )}

          {err     && <div style={{ background: '#fef2f2', color: '#dc2626', padding: '10px 14px', borderRadius: 10, marginBottom: 12, fontWeight: 600, fontSize: '0.85rem' }}>⚠️ {err}</div>}
          {success && <div style={{ background: '#f0fdf4', color: '#16a34a', padding: '10px 14px', borderRadius: 10, marginBottom: 12, fontWeight: 700, fontSize: '0.85rem' }}>{success}</div>}

          <button onClick={handleSave} disabled={saving}
            style={{ width: '100%', padding: '12px', border: 'none', borderRadius: 12, fontWeight: 800, fontSize: '0.92rem', cursor: saving ? 'not-allowed' : 'pointer', background: saving ? '#f1f5f9' : 'linear-gradient(135deg,#c0392b,#e74c3c)', color: saving ? '#94a3b8' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            {saving ? <><span className="spinner"></span>Сакталып жатат...</> : '✓ Товарды кошуу'}
          </button>
        </div>
      )}

      {/* ── LIST TAB ── */}
      {tab === 'list' && (
        <div>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px,1fr))', gap: 10, marginBottom: 16 }}>
            {stats.map(([icon, label, count]) => (
              <div key={label} style={{ background: '#fffaf8', border: '1px solid #fae8e6', borderRadius: 12, padding: '12px', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '1.1rem' }}>{icon}</span>
                <div>
                  <div style={{ fontWeight: 900, fontSize: '1rem', color: '#c0392b' }}>{count}</div>
                  <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>{label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 480, overflowY: 'auto' }}>
            {products.slice().reverse().map(p => (
              <div key={p.id} style={{ background: '#fffaf8', border: '1px solid #fae8e6', borderRadius: 12, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 12 }}>
                <img src={p.img} alt="" style={{ width: 42, height: 42, objectFit: 'cover', borderRadius: 8, flexShrink: 0 }}
                  onError={e => { e.target.src = 'https://via.placeholder.com/42'; }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.83rem', color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title}</div>
                  <div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{p.cat}{p.badge ? ` • ${p.badge}` : ''}</div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontWeight: 800, color: '#ef4444', fontSize: '0.88rem' }}>{p.price.toLocaleString()} с</div>
                  <div style={{ fontSize: '0.7rem', color: p.stock > 0 ? '#16a34a' : '#ef4444', fontWeight: 600 }}>{p.stock > 0 ? `✅ ${p.stock}` : '❌ жок'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

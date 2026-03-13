import { useState } from 'react';
import { CATS, ICONS, BC } from '../data/constants';
import { formatPrice } from '../utils/helpers';
import StockTag from '../components/StockTag';

export default function ProductsPage({ products, cart, onAdd, onDetail, currency }) {
  const [search, setSearch]   = useState('');
  const [cat, setCat]         = useState('Баары');
  const [sort, setSort]       = useState('default');
  const [maxP, setMaxP]       = useState(300000);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  let list = products.filter(p => {
    if (cat !== 'Баары' && p.cat !== cat) return false;
    if (p.price > maxP) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });
  if (sort === 'asc')  list = [...list].sort((a,b) => a.price - b.price);
  if (sort === 'desc') list = [...list].sort((a,b) => b.price - a.price);
  if (sort === 'name') list = [...list].sort((a,b) => a.title.localeCompare(b.title));

  return (
    <div className="page-wrap">
      {/* Search + Sort + Filter toggle */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fffaf8', border: '1.5px solid #f5d5d0', borderRadius: 12, padding: '8px 12px', flex: 1, minWidth: 140 }}>
          <span style={{ color: '#94a3b8', flexShrink: 0 }}>🔍</span>
          <input style={{ border: 'none', outline: 'none', fontSize: '0.88rem', width: '100%', background: 'transparent' }}
            placeholder="Товар издөө..." value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#cbd5e1', flexShrink: 0 }} onClick={() => setSearch('')}>✕</button>}
        </div>
        <select style={{ border: '1.5px solid #f5d5d0', borderRadius: 10, padding: '8px 10px', fontSize: '0.83rem', background: '#fffaf8', outline: 'none', cursor: 'pointer', color: '#374151' }}
          value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Иргөө: демейки</option>
          <option value="asc">Баасы ↑</option>
          <option value="desc">Баасы ↓</option>
          <option value="name">Аты А-Я</option>
        </select>
        {/* Mobile filter toggle */}
        <button className="filter-toggle" onClick={() => setSidebarOpen(v => !v)}
          style={{ padding: '8px 14px', background: sidebarOpen ? '#fff2f0' : '#fffaf8', border: '1.5px solid #f5d5d0', borderRadius: 10, cursor: 'pointer', fontWeight: 700, color: '#c0392b', fontSize: '0.83rem', alignItems: 'center', gap: 6 }}>
          🔧 Фильтр
        </button>
      </div>

      <div className="products-layout">
        {/* Sidebar */}
        <aside className={`products-sidebar${sidebarOpen ? ' open' : ''}`}
          style={{ background: '#fffaf8', borderRadius: 14, padding: 14, boxShadow: '0 2px 12px rgba(0,0,0,0.05)', border: '1px solid #fae8e6' }}>
          <div style={{ fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: '#94a3b8', marginBottom: 10 }}>Категориялар</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {CATS.map(c => (
              <button key={c} onClick={() => setCat(c)}
                style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 10px', background: cat===c ? '#fff2f0' : 'transparent', border: cat===c ? '1.5px solid #e74c3c' : '1.5px solid #fae8e6', cursor: 'pointer', fontSize: '0.78rem', color: cat===c ? '#c0392b' : '#64748b', fontWeight: cat===c ? 700 : 500, borderRadius: 8, whiteSpace: 'nowrap' }}>
                {ICONS[c]} {c}
              </button>
            ))}
          </div>
          <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #f1f5f9' }}>
            <div style={{ fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: '#94a3b8', marginBottom: 6 }}>Баасы</div>
            <div style={{ fontSize: '0.77rem', color: '#64748b', fontWeight: 600, marginBottom: 5 }}>{formatPrice(maxP, currency)} чейин</div>
            <input type="range" min={0} max={300000} step={1000} value={maxP}
              style={{ width: '100%', accentColor: '#e74c3c' }} onChange={e => setMaxP(+e.target.value)} />
          </div>
        </aside>

        {/* Grid */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ marginBottom: 10, fontSize: '0.82rem', color: '#94a3b8' }}>
            Табылды: <b style={{ color: '#c0392b' }}>{list.length}</b> товар
          </div>
          <div className="products-grid">
            {list.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '40px 0', color: '#cbd5e1' }}>
                <div style={{ fontSize: '2.5rem' }}>🔍</div>
                <div style={{ marginTop: 8, fontWeight: 600 }}>Эч нерсе табылган жок</div>
              </div>
            )}
            {list.map(p => {
              const inCart = cart.some(c => c.id === p.id);
              const bc = p.badge ? BC[p.badge] : null;
              return (
                <div key={p.id} onClick={() => onDetail(p.id)}
                  style={{ background: '#fffaf8', borderRadius: 14, boxShadow: '0 2px 10px rgba(0,0,0,0.05)', overflow: 'hidden', cursor: 'pointer', border: '1px solid #fae8e6' }}>
                  <div style={{ position: 'relative' }}>
                    <img src={p.img} alt="" className="card-img"
                      onError={e => { e.target.src = 'https://via.placeholder.com/300x160/fae8e6/c0392b?text=Сүрөт+жок'; }} />
                    {bc && <div style={{ position: 'absolute', top: 8, left: 8, background: bc.bg, color: bc.c, fontSize: '0.6rem', fontWeight: 800, padding: '2px 8px', borderRadius: 20 }}>{p.badge}</div>}
                    {inCart && <div style={{ position: 'absolute', top: 8, right: 8, background: '#16a34a', color: '#fff', fontSize: '0.6rem', fontWeight: 700, padding: '2px 7px', borderRadius: 20 }}>✓</div>}
                  </div>
                  <div style={{ padding: '10px 10px 12px' }}>
                    <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#e74c3c', background: '#fff2f0', padding: '2px 7px', borderRadius: 20, display: 'inline-block', marginBottom: 5 }}>{ICONS[p.cat]} {p.cat}</div>
                    <div className="card-title">{p.title}</div>
                    <div className="card-desc">{p.desc.slice(0, 50)}...</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, gap: 4, flexWrap: 'wrap' }}>
                      <span className="card-price">{formatPrice(p.price, currency)}</span>
                      <StockTag n={p.stock} sm />
                    </div>
                    <button className="card-btn" disabled={p.stock === 0}
                      onClick={e => { e.stopPropagation(); if (p.stock > 0) onAdd(p); }}
                      style={{ background: p.stock===0 ? '#f1f5f9' : inCart ? 'linear-gradient(135deg,#15803d,#16a34a)' : 'linear-gradient(135deg,#c0392b,#e74c3c)', color: p.stock===0 ? '#94a3b8' : '#fff', cursor: p.stock===0 ? 'not-allowed' : 'pointer' }}>
                      {p.stock===0 ? '✕ Жок' : inCart ? '✓ Корзинада' : '+ Корзинага'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

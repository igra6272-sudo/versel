import AuthorBadge from '../components/AuthorBadge';
import { CATS, ICONS } from '../data/constants';

export default function HomePage({ goProducts, goLogin }) {
  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#1a0a08 0%,#3d1410 60%,#2d0d0d 100%)', padding: 'clamp(28px,5vw,60px) 16px', overflow: 'hidden' }}>
        <div className="hero-layout" style={{ maxWidth: 1060, margin: '0 auto' }}>
          {/* Left */}
          <div style={{ flex: 1, minWidth: 0, background: 'linear-gradient(135deg,#1a0a08,#3d1410)', borderRadius: 20, padding: 'clamp(20px,4vw,32px)', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(192,57,43,0.2)', color: '#f1948a', fontWeight: 700, fontSize: '0.78rem', padding: '6px 16px', borderRadius: 20, border: '1px solid rgba(192,57,43,0.3)', alignSelf: 'flex-start' }}>🔥 Мегараспродажа жүрүп жатат!</div>
            <h1 style={{ fontSize: 'clamp(1.5rem,4.5vw,3rem)', fontWeight: 900, lineHeight: 1.15, color: '#fff', margin: 0 }}>
              Эң мыкты<br />
              <span style={{ background: 'linear-gradient(90deg,#e74c3c,#fadbd8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>товарлар</span><br />
              бир жерде
            </h1>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.8, margin: 0 }}>Телефондор, кийимдер, оюнчуктар — 100 миңден ашук товар, тез жеткирүү</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button onClick={goProducts} style={{ background: 'linear-gradient(135deg,#c0392b,#e74c3c)', color: '#fff', border: 'none', borderRadius: 12, padding: '12px 24px', fontWeight: 700, fontSize: '0.92rem', cursor: 'pointer' }}>Товарларды көрүү →</button>
              <button onClick={goLogin} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,200,190,0.3)', borderRadius: 12, padding: '12px 20px', fontWeight: 700, fontSize: '0.88rem', color: '#fff', cursor: 'pointer' }}>Кирүү</button>
            </div>
            <div><AuthorBadge /></div>
          </div>
          {/* Right */}
          <div style={{ flex: 1, minWidth: 0, borderRadius: 20, boxShadow: '0 24px 60px rgba(0,0,0,0.4)', background: 'linear-gradient(135deg,#2d0d0d,#5a1a15)', padding: 'clamp(20px,4vw,32px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, border: '1px solid rgba(192,57,43,0.3)', minHeight: 220 }}>
            <div style={{ fontSize: 'clamp(2.5rem,6vw,4rem)' }}>🛍️</div>
            <div style={{ color: '#fff', fontWeight: 900, fontSize: 'clamp(1rem,3vw,1.4rem)', textAlign: 'center', lineHeight: 1.3 }}>100+ Товар<br />бир жерде</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
              {['📱 Телефон','👗 Кийим','🧸 Оюнчук','💻 Электр.'].map(t => (
                <span key={t} style={{ background: 'rgba(192,57,43,0.25)', color: '#f1948a', fontSize: '0.75rem', fontWeight: 700, padding: '4px 10px', borderRadius: 20, border: '1px solid rgba(192,57,43,0.3)' }}>{t}</span>
              ))}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.78rem' }}>🚚 Бишкек боюнча 1-2 күндө</div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ background: '#fffaf8', borderBottom: '1px solid #f1f5f9', overflowX: 'auto' }}>
        <div style={{ maxWidth: 1060, margin: '0 auto', padding: '0 16px', display: 'flex', minWidth: 360 }}>
          {[['📦','50 000+','Товар'],['😊','200 000+','Кардар'],['⭐','4.9/5','Рейтинг'],['🚚','1-3 күн','Жеткирүү'],['🔒','100%','Гарантия']].map(([icon,val,label],i,arr) => (
            <div key={label} style={{ flex: 1, textAlign: 'center', padding: 'clamp(10px,2vw,16px) 8px', borderRight: i < arr.length-1 ? '1px solid #f1f5f9' : 'none' }}>
              <div style={{ fontSize: 'clamp(1rem,3vw,1.4rem)' }}>{icon}</div>
              <div style={{ fontWeight: 900, fontSize: 'clamp(0.8rem,2vw,1rem)', color: '#c0392b' }}>{val}</div>
              <div style={{ fontSize: '0.68rem', color: '#94a3b8' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="page-wrap">
        <h2 style={{ fontWeight: 900, fontSize: 'clamp(1rem,3vw,1.25rem)', marginBottom: 16, color: '#0f172a' }}>🏪 Категориялар</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(clamp(80px,15vw,120px),1fr))', gap: 10 }}>
          {CATS.filter(c => c !== 'Баары').map(cat => (
            <button key={cat} onClick={goProducts} style={{ background: '#fffaf8', border: '1px solid #f5d5d0', borderRadius: 14, padding: 'clamp(12px,3vw,20px) 8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 'clamp(1.4rem,4vw,2.2rem)' }}>{ICONS[cat]}</span>
              <span style={{ fontWeight: 700, fontSize: 'clamp(0.68rem,2vw,0.82rem)', color: '#374151' }}>{cat}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

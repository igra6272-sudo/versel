import AuthorBadge from '../components/AuthorBadge';

export default function AboutPage() {
  return (
    <div className="page-wrap" style={{ maxWidth: 800 }}>
      <h2 style={{ fontWeight: 900, fontSize: 'clamp(1.2rem,3vw,1.6rem)', marginBottom: 24, color: '#0f172a' }}>ℹ️ Жөнүндө</h2>

      <div style={{ background: '#fffaf8', borderRadius: 20, padding: 'clamp(20px,4vw,32px)', border: '1px solid #fae8e6', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, flexWrap: 'wrap' }}>
          <div style={{ width: 'clamp(50px,12vw,72px)', height: 'clamp(50px,12vw,72px)', borderRadius: '50%', background: 'linear-gradient(135deg,#c0392b,#e74c3c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 'clamp(1.5rem,4vw,2.2rem)', flexShrink: 0 }}>🛍️</div>
          <div>
            <h3 style={{ fontWeight: 900, fontSize: 'clamp(1rem,3vw,1.3rem)', color: '#0f172a', margin: 0 }}>Versel Online Shop</h3>
            <p style={{ color: '#64748b', fontSize: '0.85rem', margin: '4px 0 0' }}>Кыргызстандын ишенимдүү онлайн дүкөнү</p>
          </div>
        </div>
        <p style={{ color: '#64748b', lineHeight: 1.8, fontSize: '0.9rem', marginBottom: 16 }}>
          Versel — 2018-жылдан бери иштеп келе жаткан онлайн дүкөн. Биз телефондор, кийимдер, оюнчуктар жана электроника боюнча эң жакшы баада сапаттуу товарларды сунуштайбыз.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px,1fr))', gap: 12 }}>
          {[['📦','50 000+','Товар'],['😊','200 000+','Кардар'],['⭐','4.9/5','Рейтинг'],['🚚','1-3 күн','Жеткирүү']].map(([icon,val,label]) => (
            <div key={label} style={{ background: '#fdf6f0', borderRadius: 12, padding: '14px 12px', textAlign: 'center', border: '1px solid #fae8e6' }}>
              <div style={{ fontSize: '1.6rem' }}>{icon}</div>
              <div style={{ fontWeight: 900, color: '#c0392b', fontSize: '1rem' }}>{val}</div>
              <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: '#fffaf8', borderRadius: 20, padding: 'clamp(20px,4vw,28px)', border: '1px solid #fae8e6' }}>
        <h4 style={{ fontWeight: 800, marginBottom: 16, color: '#0f172a' }}>👨‍💻 Иштеген адам</h4>
        <AuthorBadge />
        <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
          {['React','JavaScript','Vite','REST API'].map(tag => (
            <span key={tag} style={{ fontSize: '0.72rem', fontWeight: 700, color: '#c0392b', background: 'rgba(192,57,43,0.08)', border: '1px solid rgba(192,57,43,0.2)', padding: '4px 12px', borderRadius: 20 }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

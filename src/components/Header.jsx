import { useState } from 'react';
import Logo from './Logo';
import { CURRENCIES } from '../data/constants';

export default function Header({ page, goTo, currency, setCurrency, totalQty, setCartOpen, user, menuOpen, setMenuOpen, setAuthMode, logout }) {
  const [mobOpen, setMobOpen] = useState(false);

  function nav(pg) { goTo(pg); setMobOpen(false); setMenuOpen(false); }

  const NAV = [['home','🏠 Башкы бет'],['products','🛍 Товарлар'],['about','ℹ️ Жөнүндө'],['admin','🛠 Башкаруу']];

  return (
    <>
      <style>{`
        .hdr{display:flex;align-items:center;padding:0 clamp(10px,3vw,20px);height:clamp(50px,8vw,58px);background:#fffaf8;border-bottom:1px solid #f5d5d0;position:sticky;top:0;z-index:50;gap:8px;}
        .hdr-nav{display:flex;gap:2px;flex:1;justify-content:center;}
        .hdr-curr{display:flex;gap:2px;background:#f1f5f9;border-radius:8px;padding:2px;flex-shrink:0;}
        .hdr-author{display:flex;align-items:center;gap:5px;background:rgba(192,57,43,0.06);border:1px solid rgba(192,57,43,0.15);border-radius:20px;padding:4px 10px 4px 5px;flex-shrink:0;}
        .hdr-auth{display:flex;gap:6px;align-items:center;flex-shrink:0;}
        .hdr-ham{display:none;}
        /* ── tablet: скрываем автора ── */
        @media(max-width:900px){.hdr-author{display:none;}}
        /* ── mobile: только лого + корзина + бургер ── */
        @media(max-width:640px){
          .hdr-nav,.hdr-curr,.hdr-auth{display:none!important;}
          .hdr-ham{display:flex!important;}
        }
        /* ── мобил меню ── */
        .mob-drop{position:fixed;top:clamp(50px,8vw,58px);left:0;right:0;background:#fffaf8;border-bottom:2px solid #f5d5d0;z-index:49;padding:10px clamp(10px,3vw,16px);display:flex;flex-direction:column;gap:8px;box-shadow:0 6px 24px rgba(0,0,0,0.1);animation:mobIn 0.18s ease;}
        .mob-nav-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;}
        .mob-nb{text-align:left;padding:10px 12px;border-radius:10px;cursor:pointer;font-weight:600;font-size:0.85rem;border:1px solid #f1f5f9;background:transparent;color:#374151;}
        .mob-nb.act{background:#fff2f0;color:#c0392b;border-color:#fae8e6;font-weight:700;}
        .mob-curr{display:flex;gap:6px;}
        .mob-curr button{flex:1;padding:8px 4px;border:1.5px solid #f5d5d0;border-radius:9px;cursor:pointer;font-weight:700;font-size:0.8rem;background:#fff;color:#64748b;}
        .mob-curr button.act{background:#fff2f0;color:#c0392b;border-color:#e74c3c;}
        .mob-auth{display:flex;gap:8px;}
        .mob-auth button{flex:1;padding:10px;border-radius:10px;cursor:pointer;font-weight:700;font-size:0.85rem;border:none;}
        .icon-btn{background:#fff2f0;border:1.5px solid #fadbd8;border-radius:9px;padding:7px 11px;cursor:pointer;font-size:1rem;display:flex;align-items:center;position:relative;flex-shrink:0;}
        @media(max-width:480px){.icon-btn{padding:6px 9px;font-size:0.9rem;}}
      `}</style>

      {/* ── HEADER ── */}
      <header className="hdr">
        {/* Logo */}
        <div onClick={() => nav('home')} style={{ fontWeight: 800, fontSize: 'clamp(0.95rem,2.5vw,1.1rem)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          <Logo size={26} />
          <span style={{ background: 'linear-gradient(135deg,#8b1a1a,#c0392b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Versel</span>
        </div>

        {/* Desktop nav */}
        <nav className="hdr-nav">
          {NAV.map(([k,l]) => (
            <button key={k} onClick={() => goTo(k)}
              style={{ background: page===k ? '#fff0ee' : 'transparent', border: 'none', padding: '7px clamp(6px,1.5vw,11px)', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 'clamp(0.72rem,1.5vw,0.82rem)', color: page===k ? '#c0392b' : '#64748b', whiteSpace: 'nowrap' }}>{l}
            </button>
          ))}
        </nav>

        {/* Author — only > 900px (CSS hides it) */}
        <div className="hdr-author">
          <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'linear-gradient(135deg,#c0392b,#e74c3c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.55rem', fontWeight: 900, color: '#fff' }}>ЖЭ</div>
          <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#c0392b', whiteSpace: 'nowrap' }}>Жусупов Элдос</span>
        </div>

        {/* Currency */}
        <div className="hdr-curr">
          {Object.entries(CURRENCIES).map(([key, val]) => (
            <button key={key} onClick={() => setCurrency(key)}
              style={{ padding: '4px clamp(4px,1vw,8px)', border: 'none', borderRadius: 6, cursor: 'pointer', fontWeight: 700, fontSize: 'clamp(0.62rem,1.2vw,0.72rem)', background: currency===key ? '#fff' : 'transparent', color: currency===key ? '#c0392b' : '#64748b', boxShadow: currency===key ? '0 1px 4px rgba(0,0,0,0.1)' : 'none', whiteSpace: 'nowrap' }}>
              {val.flag} {key}
            </button>
          ))}
        </div>

        {/* Right group */}
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexShrink: 0 }}>
          {/* Cart */}
          <button className="icon-btn" onClick={() => setCartOpen(true)}>
            🛒
            {totalQty > 0 && <span style={{ position: 'absolute', top: -5, right: -5, background: '#ef4444', color: '#fff', borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.58rem', fontWeight: 900 }}>{totalQty}</span>}
          </button>

          {/* Desktop auth */}
          <div className="hdr-auth">
            {user ? (
              <div style={{ position: 'relative' }}>
                <button onClick={() => setMenuOpen(!menuOpen)}
                  style={{ background: '#fff2f0', border: '1.5px solid #fadbd8', borderRadius: 9, padding: '7px 11px', cursor: 'pointer', fontWeight: 700, fontSize: '0.8rem', color: '#c0392b', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {user.avatar ? <img src={user.avatar} alt="" style={{ width: 20, height: 20, borderRadius: '50%', objectFit: 'cover' }} /> : '👤'}
                  {user.name?.split(' ')[0]} ▾
                </button>
                {menuOpen && (
                  <div style={{ position: 'absolute', top: 'calc(100% + 6px)', right: 0, background: '#fffaf8', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.1)', border: '1px solid #f5d5d0', minWidth: 190, zIndex: 60, overflow: 'hidden' }}>
                    <div style={{ padding: '10px 12px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', gap: 8 }}>
                      {user.avatar
                        ? <img src={user.avatar} alt="" style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
                        : <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#fff2f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👤</div>}
                      <div><div style={{ fontWeight: 700, fontSize: '0.83rem' }}>{user.name}</div><div style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{user.email}</div></div>
                    </div>
                    <button style={{ display: 'block', width: '100%', textAlign: 'left', padding: '9px 12px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.83rem', fontWeight: 600 }} onClick={() => nav('about')}>ℹ️ Жөнүндө</button>
                    <button style={{ display: 'block', width: '100%', textAlign: 'left', padding: '9px 12px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.83rem', fontWeight: 600, color: '#ef4444' }} onClick={logout}>🚪 Чыгуу</button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button onClick={() => setAuthMode('login')} style={{ background: 'transparent', border: '1.5px solid #c0392b', borderRadius: 8, padding: '6px clamp(6px,1.5vw,12px)', cursor: 'pointer', fontWeight: 700, fontSize: 'clamp(0.7rem,1.3vw,0.8rem)', color: '#c0392b', whiteSpace: 'nowrap' }}>→ Кирүү</button>
                <button onClick={() => setAuthMode('signup')} style={{ background: 'linear-gradient(135deg,#c0392b,#e74c3c)', color: '#fff', border: 'none', borderRadius: 8, padding: '7px clamp(6px,1.5vw,12px)', cursor: 'pointer', fontWeight: 700, fontSize: 'clamp(0.7rem,1.3vw,0.8rem)', whiteSpace: 'nowrap' }}>+ Катталуу</button>
              </>
            )}
          </div>

          {/* Hamburger — mobile only */}
          <button className="icon-btn hdr-ham" onClick={() => setMobOpen(v => !v)} style={{ fontSize: '1.1rem', padding: '7px 10px' }}>
            {mobOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {/* ── MOBILE DROPDOWN ── */}
      {mobOpen && (
        <div className="mob-drop">
          <div className="mob-nav-grid">
            {NAV.map(([k,l]) => (
              <button key={k} className={`mob-nb${page===k?' act':''}`} onClick={() => nav(k)}>{l}</button>
            ))}
          </div>
          <div className="mob-curr">
            {Object.entries(CURRENCIES).map(([key, val]) => (
              <button key={key} className={currency===key ? 'act' : ''} onClick={() => setCurrency(key)}>{val.flag} {key}</button>
            ))}
          </div>
          <div className="mob-auth">
            {user ? (
              <>
                <button onClick={() => nav('about')} style={{ background: '#f1f5f9', color: '#374151' }}>ℹ️ {user.name?.split(' ')[0]}</button>
                <button onClick={() => { logout(); setMobOpen(false); }} style={{ background: '#fef2f2', color: '#ef4444' }}>🚪 Чыгуу</button>
              </>
            ) : (
              <>
                <button onClick={() => { setAuthMode('login'); setMobOpen(false); }} style={{ background: '#fff2f0', color: '#c0392b', border: '1.5px solid #f5d5d0' }}>→ Кирүү</button>
                <button onClick={() => { setAuthMode('signup'); setMobOpen(false); }} style={{ background: 'linear-gradient(135deg,#c0392b,#e74c3c)', color: '#fff' }}>+ Катталуу</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

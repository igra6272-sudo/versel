import { useState, useEffect } from 'react';
import { DATA, API } from './data/constants';
import { _e, _d } from './utils/helpers';

import Header    from './components/Header';
import Footer    from './components/Footer';
import AuthModal from './components/AuthModal';
import CartModal from './components/CartModal';
import AiChat    from './components/AiChat';

import HomePage    from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import DetailPage  from './pages/DetailPage';
import AboutPage   from './pages/AboutPage';
import AdminPage   from './pages/AdminPage';

// Hash-based navigation — refresh кылганда ошол бетте калат
const PAGES = ['home','products','about','admin'];
function getPage() {
  const h = window.location.hash.slice(1).split('?')[0];
  return PAGES.includes(h) ? h : 'home';
}
function pushPage(pg) { window.location.hash = pg; }

export default function App() {
  const [page, setPage]         = useState(getPage);
  const [detailId, setDetailId] = useState(null);
  const [products, setProducts] = useState(DATA);
  const [cart, setCart]         = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currency, setCurrency] = useState('KGS');

  const [user, setUser] = useState(() => {
    try { const s = sessionStorage.getItem('vs'); return s ? _d(s) : null; } catch { return null; }
  });

  // Browser back/forward
  useEffect(() => {
    const onHash = () => { setPage(getPage()); setDetailId(null); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    localStorage.removeItem('user');
    localStorage.removeItem('vrs_session');
  }, []);

  function goTo(pg) {
    setPage(pg);
    setDetailId(null);
    setMenuOpen(false);
    pushPage(pg);
  }

  function handleLogin(u) {
    setUser(u);
    try { sessionStorage.setItem('vs', _e(u)); } catch {}
  }

  function logout() {
    setUser(null); setMenuOpen(false);
    try { sessionStorage.removeItem('vs'); } catch {}
  }

  // MockAPI дан өчүрүлгөндө автоматтык чыгуу
  useEffect(() => {
    if (!user) return;
    async function checkUser() {
      try {
        const res = await fetch(`${API}/${user.id}`);
        if (!res.ok) {
          setUser(null);
          setMenuOpen(false);
          try { sessionStorage.removeItem('vs'); } catch {}
        }
      } catch { /* тармак катасы — чыгарбайбыз */ }
    }
    checkUser();
    const interval = setInterval(checkUser, 30000);
    return () => clearInterval(interval);
  }, [user?.id]); // eslint-disable-line

  function addToCart(product) {
    const prod = products.find(p => p.id === product.id);
    if (!prod || prod.stock === 0) return;
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, stock: p.stock - 1 } : p));
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    const item = cart.find(i => i.id === id);
    if (item) setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: p.stock + item.qty } : p));
    setCart(prev => prev.filter(i => i.id !== id));
  }

  function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    const prod = products.find(p => p.id === id);
    if (!item) return;
    if (delta > 0 && prod.stock === 0) return;
    if (delta < 0 && item.qty === 1) return;
    setProducts(prev => prev.map(p => p.id === id ? { ...p, stock: p.stock - delta } : p));
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i));
  }

  const totalQty   = cart.reduce((s, i) => s + i.qty, 0);
  const detailProd = products.find(p => p.id === detailId);

  // Shared props passed to pages
  const pageProps = { goTo, currency, user };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: '#fdf6f0' }}>
      <Header
        page={page} goTo={goTo}
        currency={currency} setCurrency={setCurrency}
        totalQty={totalQty} setCartOpen={setCartOpen}
        user={user} menuOpen={menuOpen}
        setMenuOpen={setMenuOpen} setAuthMode={setAuthMode}
        logout={logout}
      />

      <main style={{ flex: 1 }}>
        {page === 'home' &&
          <HomePage goProducts={() => goTo('products')} goLogin={() => setAuthMode('login')} />}

        {page === 'products' && !detailId &&
          <ProductsPage
            products={products} cart={cart}
            onAdd={addToCart} onDetail={setDetailId}
            currency={currency}
          />}

        {page === 'products' && detailId && detailProd &&
          <DetailPage
            product={detailProd} cart={cart}
            onAdd={addToCart} onBack={() => setDetailId(null)}
            currency={currency}
          />}

        {page === 'about' && <AboutPage />}

        {page === 'admin' &&
          <AdminPage
            products={products}
            onAddProduct={p => setProducts(prev => [...prev, p])}
          />}
      </main>

      <Footer />
      <AiChat onGoProducts={() => goTo('products')} />

      {cartOpen &&
        <CartModal
          cart={cart} user={user} currency={currency}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onQty={changeQty}
          onOrder={() => setCart([])}
        />}

      {authMode &&
        <AuthModal
          mode={authMode}
          onClose={() => setAuthMode(null)}
          onLogin={handleLogin}
        />}
    </div>
  );
}

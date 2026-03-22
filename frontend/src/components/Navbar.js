import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(10,10,15,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.3s ease',
      padding: '0 24px',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 70 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, background: 'var(--accent)', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 800, color: '#0a0a0f', fontSize: '1.1rem'
          }}>D</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>
            Drive<span style={{ color: 'var(--accent)' }}>Lux</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 32 }} className="desktop-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/cars">Browse Cars</NavLink>
          {user && <NavLink to="/orders">My Orders</NavLink>}
        </div>

        {/* Auth buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <>
              <Link to="/profile" style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 999, padding: '6px 16px 6px 6px',
                fontSize: '0.875rem', fontWeight: 500,
                transition: 'var(--transition)',
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: '50%',
                  background: 'var(--accent)', color: '#0a0a0f',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: '0.875rem', fontFamily: 'var(--font-display)',
                }}>{user.name?.[0]?.toUpperCase()}</div>
                {user.name?.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost" style={{ padding: '8px 20px', fontSize: '0.875rem' }}>Login</Link>
              <Link to="/signup" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.875rem' }}>Sign Up</Link>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

function NavLink({ to, children }) {
  const location = useLocation();
  const active = location.pathname === to;
  return (
    <Link to={to} style={{
      fontSize: '0.9rem', fontWeight: 500,
      color: active ? 'var(--accent)' : 'var(--text2)',
      transition: 'color 0.2s',
      letterSpacing: '0.01em',
    }}
    onMouseEnter={e => e.target.style.color = 'var(--text)'}
    onMouseLeave={e => e.target.style.color = active ? 'var(--accent)' : 'var(--text2)'}
    >{children}</Link>
  );
}

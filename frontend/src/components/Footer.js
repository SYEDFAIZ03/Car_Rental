import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', padding: '60px 24px 32px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, background: 'var(--accent)', borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)', fontWeight: 800, color: '#0a0a0f',
              }}>D</div>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.1rem' }}>
                Drive<span style={{ color: 'var(--accent)' }}>Lux</span>
              </span>
            </div>
            <p style={{ color: 'var(--text2)', fontSize: '0.875rem', lineHeight: 1.7 }}>
              Premium car rental experience across India. Drive your dream car today.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text2)' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[['/', 'Home'], ['/cars', 'Browse Cars'], ['/login', 'Login'], ['/signup', 'Sign Up']].map(([to, label]) => (
                <Link key={to} to={to} style={{ color: 'var(--text2)', fontSize: '0.875rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text2)'}>{label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 16, fontSize: '0.9rem', letterSpacing: '0.05em', textTransform: 'uppercase', color: 'var(--text2)' }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>📍 Bangalore, Karnataka, India</p>
              <p style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>📞 +91 91136 58543</p>
              <p style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>✉️ syedfaiz.rahaman@gmail.com</p>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: 'var(--text2)', fontSize: '0.8rem' }}>© 2026 DriveLux. All rights reserved.</p>
          <p style={{ color: 'var(--text2)', fontSize: '0.8rem' }}>Built with ❤️ in Bangalore</p>
        </div>
      </div>
    </footer>
  );
}

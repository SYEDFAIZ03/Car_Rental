import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import CarCard from '../components/CarCard';

export default function HomePage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/cars').then(r => { setCars(r.data.slice(0, 6)); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'radial-gradient(ellipse at 60% 50%, rgba(232,197,71,0.08) 0%, transparent 60%), var(--bg)',
        position: 'relative', overflow: 'hidden', padding: '100px 24px 60px',
      }}>
        {/* Decorative grid */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.03,
          backgroundImage: 'linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 700 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(232,197,71,0.1)', border: '1px solid rgba(232,197,71,0.3)',
              padding: '8px 20px', borderRadius: 999, marginBottom: 32,
              fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 500,
            }}>
              🚗 Premium Car Rental · Karnataka & Beyond
            </div>

            <h1 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 8vw, 5.5rem)',
              fontWeight: 800, lineHeight: 1.05, marginBottom: 28, letterSpacing: '-0.03em',
            }}>
              Drive Your<br />
              <span style={{
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundImage: 'linear-gradient(135deg, var(--accent), #fff 60%)',
                backgroundClip: 'text',
              }}>Dream Car</span><br />
              Today.
            </h1>

            <p style={{ color: 'var(--text2)', fontSize: '1.15rem', lineHeight: 1.8, marginBottom: 40, maxWidth: 520 }}>
              Choose from our fleet of premium, economy, and electric vehicles. Flexible rentals with no hidden charges.
            </p>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Link to="/cars" className="btn btn-primary" style={{ fontSize: '1rem', padding: '14px 36px' }}>
                Browse Cars →
              </Link>
              <Link to="/signup" className="btn btn-outline" style={{ fontSize: '1rem', padding: '14px 36px' }}>
                Get Started
              </Link>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', gap: 48, marginTop: 64, flexWrap: 'wrap' }}>
              {[['8+', 'Cars Available'], ['1000+', 'Happy Customers'], ['4.8★', 'Average Rating']].map(([val, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--accent)' }}>{val}</div>
                  <div style={{ color: 'var(--text2)', fontSize: '0.875rem', marginTop: 4 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Large decorative text */}
        <div style={{
          position: 'absolute', right: -40, bottom: 60,
          fontFamily: 'var(--font-display)', fontWeight: 900,
          fontSize: 'clamp(100px, 18vw, 260px)',
          color: 'rgba(232,197,71,0.04)', lineHeight: 1,
          userSelect: 'none', letterSpacing: '-0.05em',
          pointerEvents: 'none',
        }}>DRIVE</div>
      </section>

      {/* How it works */}
      <section style={{ padding: '100px 24px', background: 'var(--bg2)', borderTop: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Simple Process</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800 }}>How It Works</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32 }}>
            {[
              { step: '01', icon: '🔍', title: 'Browse Cars', desc: 'Explore our wide selection of vehicles filtered by type, budget, and features.' },
              { step: '02', icon: '📋', title: 'Book Instantly', desc: 'Fill in your pickup details and confirm your booking in under 2 minutes.' },
              { step: '03', icon: '🔑', title: 'Pick Up & Drive', desc: 'Collect your car at the chosen location and hit the road.' },
              { step: '04', icon: '✅', title: 'Return & Review', desc: 'Return the car and share your experience with the community.' },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} style={{
                background: 'var(--bg3)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-lg)', padding: 32, position: 'relative',
              }}>
                <div style={{
                  position: 'absolute', top: 20, right: 24,
                  fontFamily: 'var(--font-display)', fontWeight: 900,
                  fontSize: '3rem', color: 'rgba(232,197,71,0.06)', lineHeight: 1,
                }}>{step}</div>
                <div style={{ fontSize: '2.5rem', marginBottom: 16 }}>{icon}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: 10 }}>{title}</h3>
                <p style={{ color: 'var(--text2)', fontSize: '0.875rem', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Our Fleet</p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800 }}>Featured Cars</h2>
            </div>
            <Link to="/cars" className="btn btn-outline">View All Cars →</Link>
          </div>

          {loading ? (
            <div className="loading-spinner"><div className="spinner" /></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 28 }}>
              {cars.map(car => <CarCard key={car._id} car={car} />)}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '100px 24px', margin: '0 24px 60px',
        background: 'linear-gradient(135deg, rgba(232,197,71,0.12), rgba(232,197,71,0.04))',
        border: '1px solid rgba(232,197,71,0.2)', borderRadius: 'var(--radius-lg)',
        textAlign: 'center',
      }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 20 }}>
          Ready to Hit the Road?
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: '1.1rem', marginBottom: 36, maxWidth: 500, margin: '0 auto 36px' }}>
          Create your account and book your first car in minutes. No hidden fees, ever.
        </p>
        <Link to="/signup" className="btn btn-primary" style={{ fontSize: '1rem', padding: '16px 48px' }}>
          Get Started Free →
        </Link>
      </section>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function CarDetailPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get(`/cars/${id}`).then(r => { setCar(r.data); setLoading(false); }).catch(() => { setLoading(false); navigate('/cars'); });
  }, [id, navigate]);

  if (loading) return <div className="loading-spinner" style={{ minHeight: '100vh' }}><div className="spinner" /></div>;
  if (!car) return null;

  return (
    <div className="page">
      <div className="container">
        {/* Back */}
        <Link to="/cars" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text2)', fontSize: '0.875rem', marginBottom: 32 }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}>
          ← Back to Cars
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 40, alignItems: 'start' }}>
          {/* Left */}
          <div>
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: 32, position: 'relative' }}>
              <img src={car.image} alt={car.name} style={{ width: '100%', height: 420, objectFit: 'cover' }} />
              <div style={{
                position: 'absolute', top: 16, left: 16,
                background: car.available ? 'rgba(34,197,94,0.9)' : 'rgba(239,68,68,0.9)',
                color: '#fff', padding: '6px 16px', borderRadius: 999,
                fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em',
              }}>{car.available ? '✓ Available' : '✗ Not Available'}</div>
            </div>

            {/* Features */}
            <div className="card">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: 20 }}>Features & Amenities</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {car.features?.map(f => (
                  <span key={f} style={{
                    background: 'var(--bg3)', border: '1px solid var(--border)',
                    padding: '8px 16px', borderRadius: 999, fontSize: '0.85rem', color: 'var(--text2)',
                  }}>✓ {f}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right */}
          <div>
            <div style={{ position: 'sticky', top: 90 }}>
              <div style={{ marginBottom: 8 }}>
                <span style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>{car.brand} • {car.year}</span>
              </div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800, marginBottom: 8 }}>{car.name}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <span style={{ color: 'var(--accent)', fontWeight: 600 }}>⭐ {car.rating}</span>
                <span style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>• {car.location}</span>
              </div>

              <p style={{ color: 'var(--text2)', lineHeight: 1.8, marginBottom: 28 }}>{car.description}</p>

              {/* Specs */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 28 }}>
                {[
                  { icon: '⚙️', label: 'Transmission', val: car.transmission },
                  { icon: '⛽', label: 'Fuel Type', val: car.fuel },
                  { icon: '👥', label: 'Seats', val: `${car.seats} People` },
                  { icon: '🚗', label: 'Type', val: car.type },
                ].map(({ icon, label, val }) => (
                  <div key={label} style={{
                    background: 'var(--bg3)', border: '1px solid var(--border)',
                    borderRadius: 'var(--radius)', padding: '14px 16px',
                  }}>
                    <div style={{ fontSize: '1.2rem', marginBottom: 4 }}>{icon}</div>
                    <div style={{ color: 'var(--text2)', fontSize: '0.75rem', marginBottom: 2 }}>{label}</div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{val}</div>
                  </div>
                ))}
              </div>

              {/* Price & CTA */}
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ marginBottom: 4, color: 'var(--text2)', fontSize: '0.875rem' }}>Rental Price</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 900, color: 'var(--accent)', lineHeight: 1 }}>
                  ₹{car.pricePerDay.toLocaleString()}
                </div>
                <div style={{ color: 'var(--text2)', fontSize: '0.875rem', marginBottom: 24 }}>per day</div>

                {car.available ? (
                  user ? (
                    <Link to={`/book/${car._id}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem' }}>
                      Book This Car →
                    </Link>
                  ) : (
                    <Link to="/login" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem' }}>
                      Login to Book →
                    </Link>
                  )
                ) : (
                  <button className="btn" style={{ width: '100%', justifyContent: 'center', background: 'var(--bg3)', color: 'var(--text2)', cursor: 'not-allowed' }} disabled>
                    Currently Unavailable
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .container > div > div:last-child { grid-column: 1; }
          .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

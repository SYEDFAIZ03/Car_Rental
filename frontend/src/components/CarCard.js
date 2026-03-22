import React from 'react';
import { Link } from 'react-router-dom';

export default function CarCard({ car }) {
  return (
    <div style={{
      background: 'var(--bg2)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)', overflow: 'hidden',
      transition: 'var(--transition)', cursor: 'pointer',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(232,197,71,0.1)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}
    >
      <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
        <img src={car.image} alt={car.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        <div style={{
          position: 'absolute', top: 12, left: 12,
          background: car.available ? 'rgba(34,197,94,0.9)' : 'rgba(239,68,68,0.9)',
          color: '#fff', padding: '4px 10px', borderRadius: 999,
          fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase',
        }}>{car.available ? 'Available' : 'Booked'}</div>
        <div style={{
          position: 'absolute', top: 12, right: 12,
          background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)',
          color: 'var(--accent)', padding: '4px 10px', borderRadius: 999,
          fontSize: '0.75rem', fontWeight: 600,
        }}>⭐ {car.rating}</div>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700 }}>{car.name}</h3>
            <p style={{ color: 'var(--text2)', fontSize: '0.8rem', marginTop: 2 }}>{car.year} • {car.type}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.2rem', color: 'var(--accent)' }}>
              ₹{car.pricePerDay.toLocaleString()}
            </div>
            <div style={{ color: 'var(--text2)', fontSize: '0.75rem' }}>/day</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
          {[
            { icon: '⚙️', label: car.transmission },
            { icon: '⛽', label: car.fuel },
            { icon: '👥', label: `${car.seats} Seats` },
          ].map(({ icon, label }) => (
            <span key={label} style={{
              background: 'var(--bg3)', border: '1px solid var(--border)',
              padding: '4px 10px', borderRadius: 999,
              fontSize: '0.75rem', color: 'var(--text2)',
            }}>{icon} {label}</span>
          ))}
        </div>

        <Link to={`/cars/${car._id}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 4 }}>
          View Details
        </Link>
      </div>
    </div>
  );
}

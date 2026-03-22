import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import CarCard from '../components/CarCard';

const TYPES = ['All', 'Sedan', 'SUV', 'Hatchback', 'Luxury', 'Electric', 'Convertible'];
const FUELS = ['All', 'Petrol', 'Diesel', 'Electric', 'Hybrid'];
const TRANSMISSIONS = ['All', 'Automatic', 'Manual'];

export default function CarsPage() {
  const [cars, setCars] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ type: 'All', fuel: 'All', transmission: 'All', maxPrice: '' });

  useEffect(() => {
    api.get('/cars').then(r => { setCars(r.data); setFiltered(r.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let res = [...cars];
    if (search) res = res.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.brand.toLowerCase().includes(search.toLowerCase()));
    if (filters.type !== 'All') res = res.filter(c => c.type === filters.type);
    if (filters.fuel !== 'All') res = res.filter(c => c.fuel === filters.fuel);
    if (filters.transmission !== 'All') res = res.filter(c => c.transmission === filters.transmission);
    if (filters.maxPrice) res = res.filter(c => c.pricePerDay <= Number(filters.maxPrice));
    setFiltered(res);
  }, [search, filters, cars]);

  const setFilter = (key, val) => setFilters(p => ({ ...p, [key]: val }));

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 48 }}>
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Our Fleet</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 12 }}>
            Browse All Cars
          </h1>
          <p style={{ color: 'var(--text2)' }}>{filtered.length} cars available for rent</p>
        </div>

        {/* Search */}
        <div style={{ marginBottom: 28 }}>
          <input
            placeholder="🔍  Search by name or brand..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ maxWidth: 480, fontSize: '0.95rem' }}
          />
        </div>

        {/* Filters */}
        <div style={{
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)', padding: '20px 24px',
          display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-end', marginBottom: 40,
        }}>
          <FilterGroup label="Type" options={TYPES} value={filters.type} onChange={v => setFilter('type', v)} />
          <FilterGroup label="Fuel" options={FUELS} value={filters.fuel} onChange={v => setFilter('fuel', v)} />
          <FilterGroup label="Transmission" options={TRANSMISSIONS} value={filters.transmission} onChange={v => setFilter('transmission', v)} />
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text2)', marginBottom: 8, fontWeight: 500 }}>Max Price / Day</label>
            <input
              type="number" placeholder="e.g. 5000"
              value={filters.maxPrice} onChange={e => setFilter('maxPrice', e.target.value)}
              style={{ width: 140 }}
            />
          </div>
          <button className="btn btn-ghost" style={{ padding: '10px 20px', fontSize: '0.85rem' }}
            onClick={() => { setFilters({ type: 'All', fuel: 'All', transmission: 'All', maxPrice: '' }); setSearch(''); }}>
            Clear Filters
          </button>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="loading-spinner"><div className="spinner" /><p style={{ color: 'var(--text2)' }}>Loading cars...</p></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '4rem' }}>🚗</div>
            <h3>No cars found</h3>
            <p>Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 28 }}>
            {filtered.map(car => <CarCard key={car._id} car={car} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function FilterGroup({ label, options, value, onChange }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text2)', marginBottom: 8, fontWeight: 500 }}>{label}</label>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {options.map(opt => (
          <button key={opt} onClick={() => onChange(opt)} style={{
            padding: '6px 14px', borderRadius: 999, fontSize: '0.8rem', fontWeight: 500,
            border: `1px solid ${value === opt ? 'var(--accent)' : 'var(--border)'}`,
            background: value === opt ? 'var(--accent)' : 'transparent',
            color: value === opt ? '#0a0a0f' : 'var(--text2)',
            cursor: 'pointer', transition: 'var(--transition)',
          }}>{opt}</button>
        ))}
      </div>
    </div>
  );
}

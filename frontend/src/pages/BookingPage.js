import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    pickupDate: '', returnDate: '',
    pickupLocation: '', dropLocation: '', notes: '',
  });

  useEffect(() => {
    api.get(`/cars/${id}`).then(r => { setCar(r.data); setLoading(false); }).catch(() => navigate('/cars'));
  }, [id, navigate]);

  const handle = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const totalDays = form.pickupDate && form.returnDate
    ? Math.max(0, Math.ceil((new Date(form.returnDate) - new Date(form.pickupDate)) / (1000 * 60 * 60 * 24)))
    : 0;
  const totalPrice = totalDays * (car?.pricePerDay || 0);

  const submit = async (e) => {
    e.preventDefault();
    if (totalDays < 1) return toast.error('Return date must be after pickup date');
    setSubmitting(true);
    try {
      await api.post('/bookings', { carId: id, ...form });
      toast.success('Booking confirmed! 🎉');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading-spinner" style={{ minHeight: '100vh' }}><div className="spinner" /></div>;

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="page">
      <div className="container">
        <div style={{ marginBottom: 40 }}>
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Reservation</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800 }}>Book Your Car</h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40, alignItems: 'start' }}>
          {/* Form */}
          <div className="card">
            <form onSubmit={submit}>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, marginBottom: 24 }}>Booking Details</h2>

              <div className="form-row">
                <div className="form-group">
                  <label>Pickup Date</label>
                  <input type="date" name="pickupDate" min={today} value={form.pickupDate} onChange={handle} required />
                </div>
                <div className="form-group">
                  <label>Return Date</label>
                  <input type="date" name="returnDate" min={form.pickupDate || today} value={form.returnDate} onChange={handle} required />
                </div>
              </div>

              <div className="form-group">
                <label>Pickup Location</label>
                <input name="pickupLocation" placeholder="e.g. Mysuru Railway Station" value={form.pickupLocation} onChange={handle} required />
              </div>

              <div className="form-group">
                <label>Drop-off Location</label>
                <input name="dropLocation" placeholder="e.g. Bangalore Airport" value={form.dropLocation} onChange={handle} required />
              </div>

              <div className="form-group">
                <label>Special Requests (optional)</label>
                <textarea name="notes" rows={3} placeholder="Any special requirements or notes..." value={form.notes} onChange={handle}
                  style={{ resize: 'vertical' }} />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', marginTop: 8 }} disabled={submitting}>
                {submitting ? 'Confirming...' : 'Confirm Booking →'}
              </button>
            </form>
          </div>

          {/* Summary */}
          <div style={{ position: 'sticky', top: 90 }}>
            <div className="card" style={{ marginBottom: 16 }}>
              <img src={car.image} alt={car.name} style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 'var(--radius)', marginBottom: 16 }} />
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700 }}>{car.name}</h3>
              <p style={{ color: 'var(--text2)', fontSize: '0.875rem', marginBottom: 16 }}>{car.year} • {car.type} • {car.transmission}</p>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                <Row label="Price per day" value={`₹${car.pricePerDay.toLocaleString()}`} />
                <Row label="Number of days" value={totalDays || '—'} />
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, marginTop: 12 }}>
                  <Row label="Total Price" value={totalDays ? `₹${totalPrice.toLocaleString()}` : '—'} highlight />
                </div>
              </div>
            </div>

            <div style={{
              background: 'rgba(232,197,71,0.06)', border: '1px solid rgba(232,197,71,0.2)',
              borderRadius: 'var(--radius)', padding: 16, fontSize: '0.8rem', color: 'var(--text2)',
            }}>
              <p style={{ marginBottom: 6 }}>✅ Free cancellation within 24 hours</p>
              <p style={{ marginBottom: 6 }}>✅ No hidden charges</p>
              <p>✅ 24/7 roadside assistance</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .container > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

function Row({ label, value, highlight }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
      <span style={{ color: 'var(--text2)', fontSize: '0.875rem' }}>{label}</span>
      <span style={{ fontWeight: highlight ? 800 : 600, color: highlight ? 'var(--accent)' : 'var(--text)', fontFamily: highlight ? 'var(--font-display)' : 'inherit', fontSize: highlight ? '1.2rem' : '0.95rem' }}>{value}</span>
    </div>
  );
}

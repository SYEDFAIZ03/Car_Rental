import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../utils/api';

const STATUS_COLORS = { pending: 'yellow', confirmed: 'blue', completed: 'green', cancelled: 'red' };

export default function OrdersPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = () => {
    api.get('/bookings/my').then(r => { setBookings(r.data); setLoading(false); }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchBookings(); }, []);

  const cancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.put(`/bookings/${id}/status`, { status: 'cancelled' });
      toast.success('Booking cancelled');
      fetchBookings();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this booking record?')) return;
    try {
      await api.delete(`/bookings/${id}`);
      toast.success('Booking deleted');
      fetchBookings();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div style={{ marginBottom: 48 }}>
          <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>My Account</p>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', fontWeight: 800 }}>My Orders</h1>
          <p style={{ color: 'var(--text2)', marginTop: 8 }}>{bookings.length} booking{bookings.length !== 1 ? 's' : ''} found</p>
        </div>

        {loading ? (
          <div className="loading-spinner"><div className="spinner" /></div>
        ) : bookings.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '4rem' }}>📋</div>
            <h3>No bookings yet</h3>
            <p>Your rental history will appear here.</p>
            <Link to="/cars" className="btn btn-primary" style={{ marginTop: 8 }}>Browse Cars</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {bookings.map(booking => (
              <BookingCard key={booking._id} booking={booking} onCancel={cancel} onDelete={remove} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BookingCard({ booking, onCancel, onDelete }) {
  const car = booking.car;
  const pickup = new Date(booking.pickupDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const ret = new Date(booking.returnDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const booked = new Date(booking.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <div className="card" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 24, padding: 24 }}>
      <img src={car?.image} alt={car?.name} style={{ width: 120, height: 90, objectFit: 'cover', borderRadius: 'var(--radius)' }} />
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700 }}>{car?.name}</h3>
            <p style={{ color: 'var(--text2)', fontSize: '0.8rem', marginTop: 2 }}>Booked on {booked}</p>
          </div>
          <span className={`badge badge-${STATUS_COLORS[booking.status] || 'gray'}`}>{booking.status}</span>
        </div>

        <div style={{ display: 'flex', gap: 24, margin: '16px 0', flexWrap: 'wrap' }}>
          <Detail icon="📅" label="Pickup" val={pickup} />
          <Detail icon="📅" label="Return" val={ret} />
          <Detail icon="📍" label="From" val={booking.pickupLocation} />
          <Detail icon="📍" label="To" val={booking.dropLocation} />
          <Detail icon="🌙" label="Days" val={`${booking.totalDays} day${booking.totalDays !== 1 ? 's' : ''}`} />
          <Detail icon="💰" label="Total" val={`₹${booking.totalPrice.toLocaleString()}`} highlight />
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to={`/cars/${car?._id}`} className="btn btn-ghost" style={{ padding: '8px 18px', fontSize: '0.8rem' }}>
            View Car
          </Link>
          {booking.status === 'pending' && (
            <button onClick={() => onCancel(booking._id)} className="btn btn-danger" style={{ padding: '8px 18px', fontSize: '0.8rem' }}>
              Cancel
            </button>
          )}
          {(booking.status === 'cancelled' || booking.status === 'completed') && (
            <button onClick={() => onDelete(booking._id)} className="btn btn-ghost" style={{ padding: '8px 18px', fontSize: '0.8rem', color: 'var(--red)', borderColor: 'var(--red)' }}>
              Delete
            </button>
          )}
        </div>
      </div>

      <style>{`@media (max-width: 600px) { .card { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function Detail({ icon, label, val, highlight }) {
  return (
    <div>
      <div style={{ color: 'var(--text2)', fontSize: '0.72rem', marginBottom: 2 }}>{icon} {label}</div>
      <div style={{ fontWeight: 600, fontSize: '0.875rem', color: highlight ? 'var(--accent)' : 'var(--text)' }}>{val}</div>
    </div>
  );
}

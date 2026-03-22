import axios from 'axios';

const api = axios.create({
  baseURL: 'https://car-rental-pearl-eta.vercel.app/api',
  headers: { 'Content-Type': 'application/json' },
});

// Auto-attach token if stored
const stored = localStorage.getItem('carRentalUser');
if (stored) {
  const { token } = JSON.parse(stored);
  api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

export default api;

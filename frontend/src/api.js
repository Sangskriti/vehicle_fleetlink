
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export async function addVehicle(payload) {
  const res = await fetch(`${API_BASE}/vehicles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await res.json();
  if (!res.ok) throw body;
  return body;
}

export async function searchAvailable(params) {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${API_BASE}/vehicles/available?${qs}`);
  const body = await res.json();
  if (!res.ok) throw body;
  return body;
}

export async function createBooking(payload) {
  const res = await fetch(`${API_BASE}/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await res.json();
  if (!res.ok) throw { status: res.status, body };
  return body;
}

export async function getBookingsByCustomer(customerId) {
  const res = await fetch(`${API_BASE}/bookings/${customerId}`);
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function cancelBooking(bookingId) {
  const res = await fetch(`${API_BASE}/bookings/${bookingId}`, { method: 'DELETE' });
  if (!res.ok) throw await res.json();
  return res.json();
}

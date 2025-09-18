import React, { useEffect, useState } from "react";
import { getBookingsByCustomer, cancelBooking } from "../api.js";

export default function MyBookings({ customerId }) {
  const [bookings, setBookings] = useState([]);
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async () => {
    setLoading(true);
    setMsg(null);
    try {
      const data = await getBookingsByCustomer(customerId);
      setBookings(data.bookings || []);
    } catch (err) {
      setMsg({ type: "error", text: err?.error || "Failed to fetch bookings" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    setMsg(null);
    try {
      await cancelBooking(bookingId);
      setMsg({ type: "success", text: "Booking cancelled" });
      setBookings((prev) => prev.filter((b) => b._id !== bookingId));
    } catch (err) {
      setMsg({ type: "error", text: err?.error || "Failed to cancel booking" });
    }
  };

  return (
    <div>
      <h3>My Bookings</h3>
      {loading && <div>Loading...</div>}
      {msg && <div className={msg.type}>{msg.text}</div>}
      {bookings.length === 0 && <div>No bookings found</div>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {bookings.map((b) => (
          <li key={b._id} style={{ border: "1px solid #ccc", marginBottom: "10px", padding: "10px" }}>
            <div><b>Vehicle:</b> {b.vehicle?.name || "Vehicle"}</div>
            <div><b>From:</b> {b.fromPincode}</div>
            <div><b>To:</b> {b.toPincode}</div>
            <div><b>Start:</b> {new Date(b.startTime).toLocaleString()}</div>
            <button onClick={() => handleCancel(b._id)} style={{ marginTop: "5px" }}>Cancel Booking</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

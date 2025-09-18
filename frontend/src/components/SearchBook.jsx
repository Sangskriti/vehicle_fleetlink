import React, { useState } from "react";
import { searchAvailable, createBooking } from "../api.js";

export default function SearchBook() {
  const [capacityRequired, setCapacityRequired] = useState("");
  const [fromPincode, setFromPincode] = useState("");
  const [toPincode, setToPincode] = useState("");
  const [startTime, setStartTime] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(null);

  const handleSearch = async (e) => {
    e && e.preventDefault();
    setMsg(null);
    setBookingConfirmed(null);
    setLoading(true);
    try {
      const isoStart = new Date(startTime).toISOString();
      const data = await searchAvailable({
        capacityRequired: Number(capacityRequired),
        fromPincode,
        toPincode,
        startTime: isoStart,
      });
      setResults(data?.available || []);
    } catch (err) {
      setMsg({ type: "error", text: err?.error || "Search failed" });
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (vehicleId) => {
    setMsg(null);
    try {
      const isoStart = new Date(startTime).toISOString();
      const payload = { vehicleId, fromPincode, toPincode, startTime: isoStart, customerId: "demo-customer-1" };
      const booking = await createBooking(payload);

      setResults((prev) => prev.filter((r) => r._id !== vehicleId));

      setBookingConfirmed({
        bookingId: booking._id,
        vehicleName: booking.vehicleName || "Vehicle",
        fromPincode,
        toPincode,
        startTime,
      });
    } catch (err) {
      if (err.status === 409) setMsg({ type: "error", text: "Vehicle became unavailable (conflict)" });
      else setMsg({ type: "error", text: err?.body?.error || "Booking failed" });
    }
  };

  return (
    <div>
      <h3>Search & Book</h3>

      <form onSubmit={handleSearch}>
        <div style={{ marginBottom: "12px" }}>
          <label>Capacity Required (Kg)</label>
          <input type="number" value={capacityRequired} onChange={(e) => setCapacityRequired(e.target.value)} required />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>From Pincode</label>
          <input value={fromPincode} onChange={(e) => setFromPincode(e.target.value)} required />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>To Pincode</label>
          <input value={toPincode} onChange={(e) => setToPincode(e.target.value)} required />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Start Date & Time</label>
          <input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
        </div>

        <button type="submit">Search Availability</button>
      </form>

      {loading && <div style={{ marginTop: "10px" }}>Loading...</div>}
      {msg && <div className={msg.type}>{msg.text}</div>}

      <div className="results" style={{ marginTop: "20px" }}>
        <h4>Results</h4>
        {results.length === 0 && <div>No vehicles found</div>}
        <ul style={{ listStyle: "none", padding: 0 }}>
          {results.map((r) => (
            <li key={r._id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
              <div><b>{r.name}</b></div>
              <div>Capacity: {r.capacityKg} Kg</div>
              <div>Tyres: {r.tyres}</div>
              <div>Estimated Ride Duration: {r.estimatedRideDurationHours} hours</div>
              <button onClick={() => handleBook(r._id)}>Book Now</button>
            </li>
          ))}
        </ul>
      </div>

      {bookingConfirmed && (
        <div style={{ marginTop: "20px", padding: "15px", border: "2px solid green", backgroundColor: "#e0ffe0" }}>
          <h4>Booking Confirmed!</h4>
          <div>Booking ID: {bookingConfirmed.bookingId}</div>
          <div>Vehicle: {bookingConfirmed.vehicleName}</div>
          <div>From: {bookingConfirmed.fromPincode}</div>
          <div>To: {bookingConfirmed.toPincode}</div>
          <div>Start Time: {new Date(bookingConfirmed.startTime).toLocaleString()}</div>
        </div>
      )}
    </div>
  );
}

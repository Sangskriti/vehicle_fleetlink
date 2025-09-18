import React from "react";
import AddVehicle from "./components/AddVehicle.jsx";
import SearchBook from "./components/SearchBook.jsx";
import MyBookings from "./components/MyBooking.jsx";
import "./index.css";

export default function App() {
  const customerId = "demo-customer-1"; // Pass your demo customer ID

  return (
    <div className="container" style={{ padding: "20px" }}>
      <h1>🚚 FleetLink — Demo</h1>
      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "flex-start",
          marginTop: "20px",
          flexWrap: "wrap"
        }}
      >
        {/* Add Vehicle */}
        <div style={{ width: "300px", minWidth: "250px" }}>
          <AddVehicle />
        </div>

        {/* Search & Book */}
        <div style={{ flex: 1, minWidth: "300px" }}>
          <SearchBook />
        </div>

        {/* My Bookings */}
        <div style={{ width: "300px", minWidth: "250px" }}>
          <MyBookings customerId={customerId} />
        </div>
      </div>
    </div>
  );
}

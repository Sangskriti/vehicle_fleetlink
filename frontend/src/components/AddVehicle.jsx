import React, { useState } from "react";
import { addVehicle } from "../api.js";

export default function AddVehicle() {
  const [name, setName] = useState("");
  const [capacityKg, setCapacityKg] = useState("");
  const [tyres, setTyres] = useState("");
  const [msg, setMsg] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      const data = await addVehicle({ name, capacityKg: Number(capacityKg), tyres: Number(tyres) });
      setMsg({ type: "success", text: `Vehicle created: ${data.name}` });
      setName(""); setCapacityKg(""); setTyres("");
    } catch (err) {
      setMsg({ type: "error", text: err?.error || err?.message || "Failed" });
    }
  };

  return (
    <div>
      <h3>Add Vehicle</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "12px" }}>
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div style={{ marginBottom: "12px" }}>
          <label>Capacity (Kg)</label>
          <input type="number" value={capacityKg} onChange={(e) => setCapacityKg(e.target.value)} required />
        </div>
        <div style={{ marginBottom: "12px" }}>
          <label>Tyres</label>
          <input type="number" value={tyres} onChange={(e) => setTyres(e.target.value)} required />
        </div>
        <button type="submit">Add Vehicle</button>
      </form>
      {msg && <div className={msg.type}>{msg.text}</div>}
    </div>
  );
}

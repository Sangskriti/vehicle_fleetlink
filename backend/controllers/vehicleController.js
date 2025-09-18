
const Vehicle = require('../models/Vehicle');
const Booking = require('../models/Booking');
const { estimatedRideDurationHours } = require('../utils/duration');

async function createVehicle(req, res) {
  const { name, capacityKg, tyres } = req.body;
  if (!name || typeof capacityKg !== 'number' || typeof tyres !== 'number') {
    return res.status(400).json({ error: 'Invalid input: name (string), capacityKg (number), tyres (number) required' });
  }
  try {
    const vehicle = await Vehicle.create({ name, capacityKg, tyres });
    return res.status(201).json(vehicle);
  } catch (err) {
    console.error('createVehicle error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}

async function getAvailableVehicles(req, res) {
  const capacityRequired = Number(req.query.capacityRequired || 0);
  const { fromPincode, toPincode, startTime } = req.query;

  if (!fromPincode || !toPincode || !startTime) {
    return res.status(400).json({ error: 'fromPincode, toPincode, and startTime are required' });
  }

  const durationHours = estimatedRideDurationHours(fromPincode, toPincode);
  const start = new Date(startTime);
  if (Number.isNaN(start.getTime())) return res.status(400).json({ error: 'Invalid startTime' });
  const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);

  try {
    const candidates = await Vehicle.find({ capacityKg: { $gte: capacityRequired } });
    const candidateIds = candidates.map(v => v._id);

    const overlappingBookings = await Booking.find({
      vehicle: { $in: candidateIds },
      startTime: { $lt: end },
      endTime: { $gt: start }
    }).select('vehicle');

    const busySet = new Set(overlappingBookings.map(b => b.vehicle.toString()));

    const available = candidates
      .filter(v => !busySet.has(v._id.toString()))
      .map(v => ({
        _id: v._id.toString(),
        name: v.name,
        capacityKg: v.capacityKg,
        tyres: v.tyres,
        estimatedRideDurationHours: durationHours
      }));

    return res.json({ available });
  } catch (err) {
    console.error('getAvailableVehicles error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { createVehicle, getAvailableVehicles };

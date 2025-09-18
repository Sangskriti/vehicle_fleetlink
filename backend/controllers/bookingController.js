// controllers/bookingController.js
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const { estimatedRideDurationHours } = require('../utils/duration');

async function createBooking(req, res) {
  const { vehicleId, fromPincode, toPincode, startTime, customerId } = req.body;
  if (!vehicleId || !fromPincode || !toPincode || !startTime || !customerId) {
    return res.status(400).json({ error: 'vehicleId, fromPincode, toPincode, startTime, customerId required' });
  }

  try {
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

    const durationHours = estimatedRideDurationHours(fromPincode, toPincode);
    const start = new Date(startTime);
    const end = new Date(start.getTime() + durationHours * 60 * 60 * 1000);

    
    const conflict = await Booking.findOne({
      vehicle: vehicle._id,
      startTime: { $lt: end },
      endTime: { $gt: start }
    });

    if (conflict) return res.status(409).json({ error: 'Vehicle is already booked for the requested time window' });

    const booking = await Booking.create({
      vehicle: vehicle._id,
      fromPincode,
      toPincode,
      startTime: start,
      endTime: end,
      customerId
    });

    return res.status(201).json(booking);
  } catch (err) {
    console.error('createBooking error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}

async function getBookingsByCustomer(req, res) {
  const { customerId } = req.params;
  try {
    const bookings = await Booking.find({ customerId }).populate('vehicle');
    return res.json({ bookings });
  } catch (err) {
    console.error('getBookingsByCustomer error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}

async function cancelBooking(req, res) {
  const { id } = req.params;
  try {
    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    await booking.deleteOne();
    return res.json({ message: 'Booking cancelled successfully', _id: id });
  } catch (err) {
    console.error('cancelBooking error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { createBooking, getBookingsByCustomer, cancelBooking };

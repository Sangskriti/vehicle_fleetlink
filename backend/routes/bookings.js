// routes/bookings.js
const express = require('express');
const router = express.Router();
const { createBooking, getBookingsByCustomer, cancelBooking } = require('../controllers/bookingController');

router.post('/', createBooking);
router.get('/:customerId', getBookingsByCustomer);
router.delete('/:id', cancelBooking);

module.exports = router;

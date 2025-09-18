// routes/vehicles.js
const express = require('express');
const router = express.Router();
const vehicleController = require('../controllers/vehicleController');

// POST /api/vehicles
router.post('/', vehicleController.createVehicle);

// GET /api/vehicles/available
router.get('/available', vehicleController.getAvailableVehicles);

module.exports = router;

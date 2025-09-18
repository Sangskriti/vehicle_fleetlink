// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');

const vehiclesRouter = require('./routes/vehicles');
const bookingsRouter = require('./routes/bookings');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/vehicles', vehiclesRouter);
app.use('/api/bookings', bookingsRouter);

// Export app for tests
module.exports = app;

// If run directly, connect to Mongo and start server
if (require.main === module) {
  const PORT = process.env.PORT || 4000;
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/fleetlink';

  mongoose.connect(MONGO_URI)
    .then(() => {
      console.log('✅ MongoDB connected');
      app.listen(PORT, () => {
        console.log(`🚀 API listening on port ${PORT}`);
        console.log('✅ Server connected'); // 👈 added message
      });
    })
    .catch(err => {
      console.error('❌ Failed to connect to MongoDB:', err);
      process.exit(1);
    });
}

const mongoose = require('mongoose');

const vehicleEntrySchema = new mongoose.Schema({
  vehicleNumber: {
    type: String,
    required: true,
    trim: true,
    uppercase: true
  },
  vehicleType: {
    type: String,
    required: true,
    enum: ['CAR', 'JEEP', 'BUS', 'BIKE', 'TRACTOR', 'OTHER']
  },
  totalPilgrims: {
    type: Number,
    required: true,
    min: 1
  },
  driverName: {
    type: String,
    trim: true,
    default: ''
  },
  mobileNumber: {
    type: String,
    trim: true,
    match: [/^[0-9]{10}$/, 'कृपया मान्य 10 अंकों का मोबाइल नंबर दर्ज करें'],
    default: ''
  },
  entryTime: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('user_Entry', vehicleEntrySchema);

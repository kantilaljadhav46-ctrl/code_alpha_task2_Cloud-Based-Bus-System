const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide bus name'],
    trim: true
  },
  route: {
    from: {
      type: String,
      required: [true, 'Please provide origin location']
    },
    to: {
      type: String,
      required: [true, 'Please provide destination location']
    }
  },
  price: {
    type: Number,
    required: [true, 'Please provide ticket price'],
    min: 0
  },
  timing: {
    departure: {
      type: String,
      required: [true, 'Please provide departure time']
    },
    arrival: {
      type: String,
      required: [true, 'Please provide arrival time']
    }
  },
  duration: {
    type: String,
    required: true
  },
  seatsAvailable: {
    type: Number,
    required: true,
    default: 40,
    min: 0
  },
  totalSeats: {
    type: Number,
    required: true,
    default: 40
  },
  busType: {
    type: String,
    enum: ['AC', 'Non-AC', 'Sleeper', 'Seater'],
    default: 'Seater'
  },
  amenities: [{
    type: String
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Bus', busSchema);

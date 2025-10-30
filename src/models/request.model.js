const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  professional: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  professionalProfile: {
    type: mongoose.Schema.ObjectId,
    ref: 'ProfessionalProfile',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected', 'completed', 'cancelled'],
    default: 'pending'
  },
  description: {
    type: String,
    required: [true, 'Please provide a description of the service needed']
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: [true, 'Please provide the service location coordinates']
    }
  },
  scheduledDate: {
    type: Date,
    required: [true, 'Please provide a scheduled date for the service']
  },
  estimatedDuration: {
    value: {
      type: Number,
      required: true
    },
    unit: {
      type: String,
      enum: ['hour', 'day'],
      required: true
    }
  },
  estimatedCost: {
    type: Number,
    required: true
  },
  rating: {
    score: {
      type: Number,
      min: 1,
      max: 5
    },
    review: String,
    createdAt: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create geospatial index for location-based queries
requestSchema.index({ location: '2dsphere' });

const Request = mongoose.model('Request', requestSchema);
module.exports = Request;
const mongoose = require('mongoose');

const professionalProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  profilePicture: {
    type: String,
    default: 'default.jpg'
  },
  description: {
    type: String,
    required: [true, 'Please provide a description of your services']
  },
  profession: {
    type: mongoose.Schema.ObjectId,
    ref: 'Profession',
    required: [true, 'Please select your main profession']
  },
  subProfessions: [{
    type: mongoose.Schema.ObjectId,
    ref: 'SubProfession'
  }],
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number],
      required: [true, 'Please provide your location coordinates']
    }
  },
  serviceCharges: {
    amount: {
      type: Number,
      required: [true, 'Please provide your service charge rate']
    },
    unit: {
      type: String,
      enum: ['hour', 'day', 'project'],
      required: true
    }
  },
  rating: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
});

// Create geospatial index for location-based queries
professionalProfileSchema.index({ location: '2dsphere' });

const ProfessionalProfile = mongoose.model('ProfessionalProfile', professionalProfileSchema);
module.exports = ProfessionalProfile;
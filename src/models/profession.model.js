const mongoose = require('mongoose');

const professionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Profession name is required'],
    unique: true,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description for this profession']
  },
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const subProfessionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Sub-profession name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide a description for this sub-profession']
  },
  profession: {
    type: mongoose.Schema.ObjectId,
    ref: 'Profession',
    required: true
  },
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Profession = mongoose.model('Profession', professionSchema);
const SubProfession = mongoose.model('SubProfession', subProfessionSchema);

module.exports = { Profession, SubProfession };
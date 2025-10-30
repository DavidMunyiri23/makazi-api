const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const ProfessionalProfile = require('../models/professionalProfile.model');

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, phoneNumber, role } = req.body;

    // Check if role is valid
    if (role === 'admin') {
      return res.status(400).json({
        status: 'error',
        message: 'Cannot register as admin through this endpoint'
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      phoneNumber,
      role
    });

    // If registering as professional, create empty profile
    if (role === 'professional') {
      await ProfessionalProfile.create({
        user: user._id,
        location: {
          coordinates: [0, 0] // Default coordinates, to be updated later
        },
        serviceCharges: {
          amount: 0,
          unit: 'hour'
        }
      });
    }

    // Generate token
    const token = signToken(user._id);

    // Remove password from output
    user.password = undefined;

    res.status(201).json({
      status: 'success',
      token,
      data: {
        user
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password exist
    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Please provide email and password'
      });
    }

    // Check if user exists && password is correct
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        status: 'error',
        message: 'Incorrect email or password'
      });
    }

    // Generate token
    const token = signToken(user._id);

    // Remove password from output
    user.password = undefined;

    res.status(200).json({
      status: 'success',
      token,
      data: {
        user
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.createAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Create admin user
    const admin = await User.create({
      name,
      email,
      password,
      role: 'admin',
      phoneNumber: 'N/A' // Admin doesn't need a phone number
    });

    // Generate token
    const token = signToken(admin._id);

    // Remove password from output
    admin.password = undefined;

    res.status(201).json({
      status: 'success',
      token,
      data: {
        user: admin
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};
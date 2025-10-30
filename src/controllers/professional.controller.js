const ProfessionalProfile = require('../models/professionalProfile.model');
const User = require('../models/user.model');

exports.updateProfile = async (req, res) => {
  try {
    const {
      description,
      profession,
      subProfessions,
      location,
      serviceCharges
    } = req.body;

    const profile = await ProfessionalProfile.findOneAndUpdate(
      { user: req.user._id },
      {
        description,
        profession,
        subProfessions,
        location,
        serviceCharges
      },
      {
        new: true,
        runValidators: true
      }
    ).populate('profession subProfessions');

    if (!profile) {
      return res.status(404).json({
        status: 'error',
        message: 'Profile not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        profile
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const profile = await ProfessionalProfile.findOne({ user: req.params.id })
      .populate('user', 'name email phoneNumber rating')
      .populate('profession')
      .populate('subProfessions');

    if (!profile) {
      return res.status(404).json({
        status: 'error',
        message: 'Profile not found'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        profile
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getNearbyProfessionals = async (req, res) => {
  try {
    const { longitude, latitude, maxDistance = 10000, profession } = req.query; // maxDistance in meters

    let query = {
      location: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: parseInt(maxDistance)
        }
      }
    };

    if (profession) {
      query.profession = profession;
    }

    const professionals = await ProfessionalProfile.find(query)
      .populate('user', 'name email phoneNumber rating')
      .populate('profession')
      .populate('subProfessions');

    res.status(200).json({
      status: 'success',
      results: professionals.length,
      data: {
        professionals
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};
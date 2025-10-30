const Request = require('../models/request.model');

exports.createRequest = async (req, res) => {
  try {
    const {
      professionalId,
      professionalProfileId,
      description,
      location,
      scheduledDate,
      estimatedDuration,
      estimatedCost
    } = req.body;

    const request = await Request.create({
      user: req.user._id,
      professional: professionalId,
      professionalProfile: professionalProfileId,
      description,
      location,
      scheduledDate,
      estimatedDuration,
      estimatedCost
    });

    res.status(201).json({
      status: 'success',
      data: {
        request
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { requestId } = req.params;

    const request = await Request.findById(requestId);

    if (!request) {
      return res.status(404).json({
        status: 'error',
        message: 'Request not found'
      });
    }

    // Only the professional can accept/reject, and only the user can cancel
    if (
      (status === 'accepted' || status === 'rejected') && 
      request.professional.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        status: 'error',
        message: 'You are not authorized to perform this action'
      });
    }

    if (
      status === 'cancelled' && 
      request.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        status: 'error',
        message: 'Only the requester can cancel the request'
      });
    }

    request.status = status;
    await request.save();

    res.status(200).json({
      status: 'success',
      data: {
        request
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.addRating = async (req, res) => {
  try {
    const { score, review } = req.body;
    const { requestId } = req.params;

    const request = await Request.findById(requestId);

    if (!request) {
      return res.status(404).json({
        status: 'error',
        message: 'Request not found'
      });
    }

    if (request.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Only the requester can add a rating'
      });
    }

    if (request.status !== 'completed') {
      return res.status(400).json({
        status: 'error',
        message: 'Can only rate completed requests'
      });
    }

    request.rating = {
      score,
      review,
      createdAt: Date.now()
    };

    await request.save();

    // Update professional's rating
    const professionalRequests = await Request.find({
      professional: request.professional,
      'rating.score': { $exists: true }
    });

    const totalScore = professionalRequests.reduce((acc, curr) => acc + curr.rating.score, 0);
    const averageRating = totalScore / professionalRequests.length;

    await User.findByIdAndUpdate(request.professional, {
      rating: averageRating
    });

    res.status(200).json({
      status: 'success',
      data: {
        request
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getUserRequests = async (req, res) => {
  try {
    const requests = await Request.find({ user: req.user._id })
      .populate('professional', 'name email phoneNumber rating')
      .populate('professionalProfile');

    res.status(200).json({
      status: 'success',
      results: requests.length,
      data: {
        requests
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};

exports.getProfessionalRequests = async (req, res) => {
  try {
    const requests = await Request.find({ professional: req.user._id })
      .populate('user', 'name email phoneNumber rating')
      .populate('professionalProfile');

    res.status(200).json({
      status: 'success',
      results: requests.length,
      data: {
        requests
      }
    });
  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};
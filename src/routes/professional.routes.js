const express = require('express');
const professionalController = require('../controllers/professional.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect); // All routes require authentication

router.patch('/profile', restrictTo('professional'), professionalController.updateProfile);
router.get('/profile/:id', professionalController.getProfile);
router.get('/nearby', professionalController.getNearbyProfessionals);

module.exports = router;
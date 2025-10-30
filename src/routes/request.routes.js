const express = require('express');
const requestController = require('../controllers/request.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.use(protect); // All routes require authentication

router.post('/', requestController.createRequest);
router.patch('/:requestId/status', requestController.updateRequestStatus);
router.post('/:requestId/rating', requestController.addRating);
router.get('/user', requestController.getUserRequests);
router.get('/professional', requestController.getProfessionalRequests);

module.exports = router;
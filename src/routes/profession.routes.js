const express = require('express');
const professionController = require('../controllers/profession.controller');
const { protect, restrictTo } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/', professionController.getAllProfessions);
router.get('/:professionId/sub-professions', professionController.getSubProfessions);

// Protected routes that require admin access
router.use(protect, restrictTo('admin'));
router.post('/', professionController.createProfession);
router.post('/sub-profession', professionController.addSubProfession);

module.exports = router;
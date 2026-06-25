const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, resultController.submitResult);
router.get('/', protect, resultController.getResults);

module.exports = router;
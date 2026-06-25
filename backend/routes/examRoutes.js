const express = require('express');
const router = express.Router();
const examController = require('../controllers/examController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, examController.createExam);
router.get('/', protect, examController.getExams);

module.exports = router;
const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, questionController.addQuestion);
router.get('/:examId', protect, questionController.getQuestions);

module.exports = router;
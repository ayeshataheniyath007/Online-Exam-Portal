const Exam = require('../models/Exam');

const createExam = async (req, res) => {
  try {
    const exam = await Exam.create({ 
      ...req.body, 
      createdBy: req.user.id 
    });
    res.status(201).json(exam);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getExams = async (req, res) => {
  try {
    const exams = await Exam.find();
    res.json(exams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createExam, getExams };
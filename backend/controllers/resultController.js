const Result = require('../models/Result');

const submitResult = async (req, res) => {
  try {
    const result = await Result.create({ ...req.body, userId: req.user.id });
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getResults = async (req, res) => {
  try {
    const results = await Result.find({ userId: req.user.id });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitResult, getResults };
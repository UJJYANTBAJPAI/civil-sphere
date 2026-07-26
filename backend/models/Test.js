const mongoose = require("mongoose");

const QuestionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: [String],
  correctAnswer: { type: Number, required: true },
  explanation: String
});

const TestSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  subject: String,
  time: String,
  durationSeconds: { type: Number, default: 600 },
  questions: [QuestionSchema]
});

module.exports = mongoose.model("Test", TestSchema);

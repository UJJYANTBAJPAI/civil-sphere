const mongoose = require("mongoose");

const ChapterSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: String,
  syllabus: [String],
  content: String
});

const SubjectSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: String,
  chapters: [ChapterSchema]
});

module.exports = mongoose.model("Subject", SubjectSchema);

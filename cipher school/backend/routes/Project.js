const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema({
  path: String,
  content: String,
});

const ProjectSchema = new mongoose.Schema({
  title: String,
  files: [FileSchema],
  entry: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Project", ProjectSchema);

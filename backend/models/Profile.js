const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetGoal: String,
  skillLevel: String,
  weeklyHours: Number,
  preferredStyle: String,
  existingSkills: String,
  preferredTech: String,
  projectType: String
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
const express = require('express');
const router = express.Router();
const Profile = require('../models/Profile');
const { protect } = require('../middleware/auth');

router.post('/complete', protect, async (req, res) => {
  try {
    // Ensure we are pulling the ID correctly from req.user
    const userId = req.user._id || req.user; 

    const profileFields = {
      user: userId,
      targetGoal: req.body.targetGoal,
      skillLevel: req.body.skillLevel,
      weeklyHours: req.body.weeklyHours,
      preferredStyle: req.body.preferredStyle,
      existingSkills: req.body.existingSkills,
      preferredTech: req.body.preferredTech,
      projectType: req.body.projectType
    };

    const profile = new Profile(profileFields);
    await profile.save();

    res.status(200).json({ 
      message: "Profile completed successfully!",
      profile 
    });
  } catch (error) {
    console.error('Profile save error:', error);
    res.status(500).json({ message: 'Server error saving profile' });
  }
});

module.exports = router;
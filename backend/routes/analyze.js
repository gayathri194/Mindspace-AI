const express = require('express');
const router = express.Router();
const { analyzeThought } = require('../config/claude');

router.post('/analyze-thought', async (req, res) => {
  try {
    const { thought } = req.body;

    if (!thought || typeof thought !== 'string' || thought.trim().length === 0) {
      return res.status(400).json({ error: 'Thought text is required' });
    }

    if (thought.length > 2000) {
      return res.status(400).json({ error: 'Thought text must be under 2000 characters' });
    }

    const analysis = await analyzeThought(thought.trim());
    res.json({ success: true, data: analysis });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze thought. Please try again.' });
  }
});

module.exports = router;

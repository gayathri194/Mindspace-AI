const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

router.post('/save-thought', async (req, res) => {
  try {
    const { user_id, thought_text, emotion, analysis, overthinking, reframe, actions, mood } = req.body;

    if (!thought_text) {
      return res.status(400).json({ error: 'Thought text is required' });
    }

    const { data, error } = await supabase
      .from('thoughts')
      .insert([
        {
          user_id: user_id || null,
          thought_text,
          emotion,
          analysis,
          overthinking: JSON.stringify(overthinking),
          reframe,
          actions: JSON.stringify(actions),
          mood,
        },
      ])
      .select();

    if (error) throw error;

    res.json({ success: true, data: data[0] });
  } catch (error) {
    console.error('Save error:', error);
    res.status(500).json({ error: 'Failed to save thought' });
  }
});

router.get('/history', async (req, res) => {
  try {
    const { user_id } = req.query;

    let query = supabase
      .from('thoughts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);

    if (user_id) {
      query = query.eq('user_id', user_id);
    }

    const { data, error } = await query;

    if (error) throw error;

    const parsed = data.map((item) => ({
      ...item,
      overthinking: typeof item.overthinking === 'string' ? JSON.parse(item.overthinking) : item.overthinking,
      actions: typeof item.actions === 'string' ? JSON.parse(item.actions) : item.actions,
    }));

    res.json({ success: true, data: parsed });
  } catch (error) {
    console.error('History error:', error);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

module.exports = router;

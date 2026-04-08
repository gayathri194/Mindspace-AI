import { createClient } from '@supabase/supabase-js';

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  try {
    const supabase = createClient(
      process.env.VITE_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_KEY
    );

    const { user_id, thought_text, emotion, analysis, overthinking, reframe, actions, mood } = await req.json();

    if (!thought_text) {
      return new Response(JSON.stringify({ error: 'Thought text is required' }), { status: 400 });
    }

    const { data, error } = await supabase
      .from('thoughts')
      .insert([{
        user_id: user_id || null,
        thought_text,
        emotion,
        analysis,
        overthinking: JSON.stringify(overthinking),
        reframe,
        actions: JSON.stringify(actions),
        mood,
      }])
      .select();

    if (error) throw error;

    return new Response(JSON.stringify({ success: true, data: data[0] }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Save error:', error);
    return new Response(JSON.stringify({ error: 'Failed to save thought' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const config = { path: '/api/save-thought' };

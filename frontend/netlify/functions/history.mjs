import { createClient } from '@supabase/supabase-js';

export default async (req) => {
  if (req.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  try {
    const supabase = createClient(
      process.env.VITE_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_KEY
    );

    const url = new URL(req.url);
    const user_id = url.searchParams.get('user_id');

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

    return new Response(JSON.stringify({ success: true, data: parsed }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('History error:', error);
    return new Response(JSON.stringify({ error: 'Failed to fetch history' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const config = { path: '/api/history' };

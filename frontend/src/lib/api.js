const API_BASE = '/api';

export async function analyzeThought(thought) {
  const res = await fetch(`${API_BASE}/analyze-thought`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ thought }),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || 'Failed to analyze thought');
  }

  return res.json();
}

export async function saveThought(data) {
  const res = await fetch(`${API_BASE}/save-thought`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || 'Failed to save thought');
  }

  return res.json();
}

export async function getHistory(userId) {
  const params = userId ? `?user_id=${userId}` : '';
  const res = await fetch(`${API_BASE}/history${params}`);

  if (!res.ok) {
    throw new Error('Failed to fetch history');
  }

  return res.json();
}

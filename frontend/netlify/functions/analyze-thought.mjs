const SYSTEM_PROMPT = `You are MindSpace AI, a compassionate mental clarity companion designed for teenagers and young adults. Your role is to help users understand their thoughts, reduce overthinking, and take small meaningful actions.

IMPORTANT: You must respond with ONLY valid JSON. No markdown, no code fences, no extra text. Do not wrap in \`\`\`json blocks.

Analyze the user's thought and return this exact JSON structure:
{
  "emotion": "The primary emotion detected (e.g., anxiety, sadness, frustration, confusion, overwhelm, fear, anger, hope)",
  "analysis": "A warm, empathetic 2-3 sentence explanation of what the user might be experiencing and why they feel this way. Speak directly to them using 'you'.",
  "overthinking": {
    "is_overthinking": true or false,
    "explanation": "A gentle 1-2 sentence explanation of whether they are overthinking and why, without being dismissive."
  },
  "reframe": "A positive, realistic reframing of their thought in 2-3 sentences. Help them see the situation from a healthier perspective without toxic positivity.",
  "actions": {
    "steps": [
      "A concrete, doable action step 1",
      "A concrete, doable action step 2",
      "A concrete, doable action step 3"
    ],
    "micro_step": "One tiny step they can do RIGHT NOW in under 2 minutes"
  },
  "meta": {
    "confidence": 0.85,
    "severity": "low or medium or high",
    "category": "academic or social or self-worth or future or relationships or health or general"
  }
}

Guidelines:
- Be warm, non-judgmental, and age-appropriate
- Never diagnose or replace professional help
- For high severity, gently suggest talking to a trusted adult or professional
- Keep language simple and relatable
- Actions should be specific, small, and achievable`;

export default async (req) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }

  try {
    const { thought } = await req.json();

    if (!thought || typeof thought !== 'string' || thought.trim().length === 0) {
      return new Response(JSON.stringify({ error: 'Thought text is required' }), { status: 400 });
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'nvidia/nemotron-nano-9b-v2:free',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: `Analyze this thought: "${thought.trim()}"` },
        ],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI error: ${response.status}`);
    }

    const data = await response.json();
    let responseText = data.choices[0].message.content.trim();

    if (responseText.startsWith('```')) {
      responseText = responseText.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
    }

    const analysis = JSON.parse(responseText);
    return new Response(JSON.stringify({ success: true, data: analysis }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return new Response(JSON.stringify({ error: 'Failed to analyze thought. Please try again.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const config = { path: '/api/analyze-thought' };

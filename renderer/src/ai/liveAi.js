import { buildLocalPrototype } from './architect.js';

/**
 * Optional Live AI integration (Gemini / OpenAI).
 * Requests a tailored layman JSON blueprint via Electron main-process proxy
 * (or browser fallback), then safely enriches the local 3D geometry & sourcing
 * so the 3D scene is always crisp, non-overlapping, and inspectable.
 */
const SYSTEM_PROMPT = `You are ProtoDesk's friendly hardware designer helping non-engineers build real physical devices.
Given a user's Device, Idea, and Functions, output ONLY valid JSON with:
{
  "title": "Short product name",
  "screenPrimary": "Short 1-2 word readout for device screen (e.g. '72% OK', 'AQI 34')",
  "screenSub": "Friendly short status line (<=32 chars)",
  "partNotes": {
    "any matching keyword like brain/display/battery/sensor/shell": {
      "why": "One plain-English sentence explaining why THIS specific device needs it.",
      "simple": "Optional friendly everyday analogy."
    }
  },
  "extraTips": ["2-3 super practical beginner tips tailored specifically to this idea"],
  "customSteps": [
    { "title": "Short step title", "desc": "Simple instruction for a beginner" }
  ]
}
Write at a friendly everyday reading level with zero unnecessary jargon.`;

export async function generatePrototype({ device, idea, functions }, config = {}) {
  // Always build the rock-solid parametric 3D assembly first as the geometric spine
  const base = buildLocalPrototype({ device, idea, functions });

  const provider = config.provider || 'local';
  const hasKey = (provider === 'gemini' && config.hasGeminiKey) || (provider === 'openai' && config.hasOpenaiKey);
  if (provider === 'local' || !hasKey) {
    return { prototype: base, usedLiveAI: false };
  }

  try {
    const userPrompt = `Device: ${device}\nIdea: ${idea}\nFunctions: ${functions}\nSelected hardware parts: ${base.parts.map((p) => `${p.name} (${p.category})`).join(', ')}`;
    let rawText = '';

    if (window.protodesk?.generateAI) {
      const res = await window.protodesk.generateAI({ systemPrompt: SYSTEM_PROMPT, userPrompt });
      if (!res.ok) throw new Error(res.error || 'AI request failed');
      rawText = res.text;
    } else {
      // Browser preview fallback using session-stored key
      rawText = await callBrowserAI(provider, config, userPrompt);
    }

    const parsed = safeParseJson(rawText);
    if (!parsed) return { prototype: base, usedLiveAI: false, note: 'Live AI returned unexpected text — used Smart Local Architect.' };

    // Merge rich AI personalization into our validated 3D assembly
    if (parsed.title) base.title = String(parsed.title).slice(0, 48);
    if (parsed.screenPrimary) base.screenPrimary = String(parsed.screenPrimary).slice(0, 12);
    if (parsed.screenSub) base.screenSub = String(parsed.screenSub).slice(0, 36);

    if (parsed.partNotes && typeof parsed.partNotes === 'object') {
      base.parts.forEach((p) => {
        const hay = `${p.id} ${p.name} ${p.category}`.toLowerCase();
        for (const [k, note] of Object.entries(parsed.partNotes)) {
          if (hay.includes(k.toLowerCase()) && note && typeof note === 'object') {
            if (note.why) p.why = String(note.why);
            if (note.simple) p.simple = String(note.simple);
            break;
          }
        }
      });
    }

    if (Array.isArray(parsed.extraTips) && parsed.extraTips.length) {
      base.summary.safety = [
        ...parsed.extraTips.slice(0, 3).map(String),
        ...base.summary.safety
      ].slice(0, 6);
    }

    if (Array.isArray(parsed.customSteps) && parsed.customSteps.length) {
      base.steps.forEach((s, idx) => {
        const cs = parsed.customSteps[idx];
        if (cs?.title) s.title = String(cs.title).slice(0, 42);
        if (cs?.desc) s.desc = String(cs.desc);
      });
    }

    base.engineLabel = provider === 'gemini' ? 'Gemini AI' : 'OpenAI';
    return { prototype: base, usedLiveAI: true };
  } catch (err) {
    return {
      prototype: base,
      usedLiveAI: false,
      note: `Could not reach ${provider === 'gemini' ? 'Gemini' : 'OpenAI'} (${err.message}). Showing Smart Local prototype.`
    };
  }
}

async function callBrowserAI(provider, config, userPrompt) {
  if (provider === 'gemini') {
    const key = sessionStorage.getItem('pd_gemini_key') || '';
    if (!key) throw new Error('No key set');
    const model = encodeURIComponent(config.geminiModel || 'gemini-2.5-flash');
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: { temperature: 0.4, responseMimeType: 'application/json' }
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  const key = sessionStorage.getItem('pd_openai_key') || '';
  if (!key) throw new Error('No key set');
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: config.openaiModel || 'gpt-4o-mini',
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ]
    })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content || '';
}

function safeParseJson(text) {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) return null;
    try { return JSON.parse(m[0]); } catch { return null; }
  }
}

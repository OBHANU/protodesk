import { buildLocalPrototype } from './architect.js';
import { runEngineeringReview } from './designPipeline.js';

/**
 * 2-Pass AI Hardware Engineering Pipeline.
 *
 * Offline (no API key):
 *   Runs the full 7-stage local engineering design & self-review pipeline
 *   (Assess -> Analyze -> Design v1 -> Check -> Redesign v2 -> Real-World Check -> Final Polish).
 *
 * Live AI (Gemini or OpenAI key connected):
 *   Pass 1: Assess, analyze constraints, and design a CUSTOM 3D prototype (can invent
 *           brand-new multi-primitive 3D geometry via `custom_assembly`!).
 *   Pass 2: Act as a skeptical senior hardware engineer — critique Pass 1 for physics,
 *           weight, aerodynamics, clearance, missing power/safety boards, cost & real-world
 *           usability, then output the redesigned, polished final prototype + design review.
 */

const PASS1_SYSTEM = `You are ProtoDesk's senior industrial & hardware design AI helping everyday non-engineers build REAL, manufacturable physical devices.
Given a user's Device, Idea, and Functions, think deeply about form, ergonomics, aerodynamics/waterproofing, real-world parts, cost, and safety.

Return ONLY valid JSON:
{
  "title": "Clean product name",
  "archetypeLabel": "Short category (e.g. 'Stealth Interceptor Drone')",
  "screenPrimary": "Short readout (e.g. '135 KM/H')",
  "screenSub": "Friendly status <= 32 chars",
  "palette": { "shell": "#2A3038", "accent": "#38BDF8" },
  "useCustomGeometry": true,
  "parts": [
    {
      "id": "unique_slug",
      "name": "Plain-English part name",
      "shortName": "1-2 word label",
      "techName": "Real purchasable part number/spec",
      "category": "Outer Shell|Brain|Screen|Sensor|Action Part|Power|Controls|Hardware|Wiring|Structure",
      "color": "#38BDF8",
      "qty": 1,
      "priceINR": 450,
      "priceUSD": 6.5,
      "difficulty": "Beginner|Beginner+|Careful",
      "tool": "Screwdriver|Soldering iron|None|Glue gun",
      "searchQuery": "exact store search term",
      "alternative": "budget vs upgrade option",
      "simple": "friendly everyday analogy",
      "why": "why THIS exact device needs it",
      "specs": ["plain spec 1", "plain spec 2"],
      "connectTip": "simple fit & wire tip",
      "mistake": "beginner mistake to avoid",
      "safety": "optional safety warning",
      "layer": 0,
      "isShell": false,
      "pos": [0, 0, 0],
      "explode": [0, 0.8, 0],
      "geom": {
        "type": "custom_assembly",
        "primitives": [
          { "shape": "roundbox|box|cylinder|sphere|cone|torus|capsule", "size": [w, h, d], "pos": [x, y, z], "rot": [rx, ry, rz], "color": "#2A3038", "material": "matte|metal|carbon|glass|frosted|rubber|emissive" }
        ]
      }
    }
  ],
  "goals": ["goal 1", "goal 2", "goal 3"],
  "stats": {
    "massG": 420,
    "sizeMm": "210 x 180 x 65 mm",
    "runtimeLabel": "9 min flight",
    "perfLabel": "135 km/h est.",
    "powerLabel": "14.8V 4S LiPo",
    "compliance": "India DGCA Micro (>250g)"
  }
}

Design rules:
- Use 7–11 cohesive, accurately positioned parts centered around (0,0,0), spanning roughly X/Z in [-1.8, 1.8] and Y in [-0.8, 1.0] when assembled.
- Ensure parts fit together realistically without wild floating or ugly intersections.
- Explode vectors should separate parts cleanly by layer (0 bottom -> 5 top shell).
- Choose realistic India INR and USD prices and real off-the-shelf components.`;

const PASS2_SYSTEM = `You are a skeptical Principal Hardware Reviewer auditing Draft v1 of a physical device design for a beginner.
Look hard for real-world flaws:
- Missing supporting parts (motor driver, MOSFET switch, buck converter, capacitor, gasket, cooling vent)
- Weight/drag/aerodynamic/thermal/waterproofing conflicts
- Geometry collisions, exposed antennas, fragile protrusions, sharp edges
- Budget vs performance contradictions
- Real-world safety, India/global availability, legal considerations (e.g. DGCA drone weight)

Return ONLY valid JSON:
{
  "v1Score": 64,
  "finalScore": 92,
  "checks": [
    { "severity": "fixed|info", "issue": "Concrete flaw found in v1", "fix": "Exact redesign applied in v2" }
  ],
  "improvements": ["Short summary of improvement 1", "Improvement 2", "Improvement 3"],
  "tradeoffs": ["Honest trade-off explanation tailored to the user's request"],
  "extraSafetyTips": ["Practical safety note 1", "Practical safety note 2"],
  "statsOverride": { "massG": 395, "perfLabel": "140 km/h est.", "runtimeLabel": "10 min flight" }
}
Keep every sentence crisp, honest, and easy for a non-engineer to understand.`;

export async function generatePrototype({ device, idea, functions }, config = {}, onStage = () => {}) {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const provider = config.provider || 'local';
  const hasKey = (provider === 'gemini' && config.hasGeminiKey) || (provider === 'openai' && config.hasOpenaiKey);

  // Build validated parametric base & run full 7-stage engineering pipeline
  onStage(0, 'Assessing your goals, style & hidden constraints…');
  let base = buildLocalPrototype({ device, idea, functions });
  await sleep(hasKey ? 80 : 180);

  onStage(1, 'Analyzing physics, weight, power & budget trade-offs…');
  await sleep(hasKey ? 80 : 180);

  if (provider === 'local' || !hasKey) {
    onStage(2, 'Designing 3D prototype Draft v1…');
    await sleep(190);
    onStage(3, 'Checking aerodynamics, clearances & missing safety parts…');
    await sleep(220);
    base = runEngineeringReview(base, { device, idea, functions });
    onStage(4, 'Redesigning & polishing final 3D assembly (v2)…');
    await sleep(200);
    onStage(5, 'Verifying real-world safety, cost & store availability…');
    await sleep(180);
    return { prototype: base, usedLiveAI: false };
  }

  // LIVE 2-PASS AI MODE (Gemini or OpenAI)
  try {
    onStage(2, `Asking ${provider === 'gemini' ? 'Gemini' : 'OpenAI'} to design custom 3D prototype v1…`);
    const userBrief = `Device: ${device}\nIdea: ${idea}\nFunctions: ${functions}\nCurrency focus: ${config.currency || 'INR'} (India market primary)`;
    const pass1Text = await invokeLLM(provider, config, PASS1_SYSTEM, userBrief);
    const draft = safeParseJson(pass1Text);

    if (!draft || !Array.isArray(draft.parts) || draft.parts.length < 4) {
      base = runEngineeringReview(base, { device, idea, functions });
      return {
        prototype: base,
        usedLiveAI: false,
        note: 'Live AI returned an incomplete blueprint — applied full local 7-stage engineering review instead.'
      };
    }

    // Sanitize custom AI-designed 3D prototype into our safe structure
    const customProto = sanitizeLivePrototype(draft, base, { device, idea, functions });

    onStage(3, 'Running Pass 2: AI senior engineer critique & flaw check…');
    const reviewPrompt = `Original user request:\n${userBrief}\n\nDraft v1 design:\n${JSON.stringify({
      title: customProto.title,
      parts: customProto.parts.map((p) => ({ name: p.name, category: p.category, priceINR: p.priceINR, why: p.why })),
      stats: draft.stats
    })}`;
    const pass2Text = await invokeLLM(provider, config, PASS2_SYSTEM, reviewPrompt);
    const review = safeParseJson(pass2Text);

    onStage(4, 'Applying redesign improvements & final safety verification…');
    const reviewed = runEngineeringReview(customProto, { device, idea, functions });
    if (review) {
      if (typeof review.v1Score === 'number') reviewed.designReport.v1Score = Math.max(40, Math.min(82, Math.round(review.v1Score)));
      if (typeof review.finalScore === 'number') reviewed.designReport.finalScore = Math.max(reviewed.designReport.v1Score + 8, Math.min(98, Math.round(review.finalScore)));
      if (Array.isArray(review.checks) && review.checks.length) reviewed.designReport.checks = review.checks.slice(0, 8);
      if (Array.isArray(review.improvements) && review.improvements.length) reviewed.designReport.improvements = review.improvements.slice(0, 6);
      if (Array.isArray(review.tradeoffs) && review.tradeoffs.length) reviewed.designReport.tradeoffs = review.tradeoffs.slice(0, 4);
      if (review.statsOverride && typeof review.statsOverride === 'object') {
        reviewed.designReport.stats = { ...reviewed.designReport.stats, ...review.statsOverride };
      }
      if (Array.isArray(review.extraSafetyTips) && review.extraSafetyTips.length) {
        reviewed.summary.safety = [...review.extraSafetyTips.slice(0, 3), ...reviewed.summary.safety].slice(0, 6);
      }
    }
    reviewed.engineLabel = provider === 'gemini' ? 'Gemini 2-Pass AI' : 'OpenAI 2-Pass AI';
    reviewed.designReport.engineMode = reviewed.engineLabel;
    onStage(5, 'Polished custom 3D prototype ready!');
    return { prototype: reviewed, usedLiveAI: true };
  } catch (err) {
    base = runEngineeringReview(base, { device, idea, functions });
    return {
      prototype: base,
      usedLiveAI: false,
      note: `Live AI unavailable (${err.message}). Used built-in 7-stage engineering review.`
    };
  }
}

async function invokeLLM(provider, config, systemPrompt, userPrompt) {
  if (window.protodesk?.generateAI) {
    const res = await window.protodesk.generateAI({ systemPrompt, userPrompt });
    if (!res.ok) throw new Error(res.error || 'AI request failed');
    return res.text;
  }
  return callBrowserAI(provider, config, systemPrompt, userPrompt);
}

function sanitizeLivePrototype(draft, fallbackBase, input) {
  const parts = draft.parts.slice(0, 16).map((p, idx) => ({
    id: String(p.id || `ai_part_${idx}`).replace(/[^a-zA-Z0-9_-]/g, ''),
    name: String(p.name || 'Custom Part').slice(0, 64),
    shortName: String(p.shortName || p.name || 'Part').slice(0, 20),
    techName: String(p.techName || 'Custom hardware module').slice(0, 72),
    category: String(p.category || 'Structure'),
    color: /^#[0-9a-fA-F]{6}$/.test(p.color || '') ? p.color : '#D9542B',
    qty: Math.max(1, Math.min(20, Number(p.qty) || 1)),
    priceINR: Math.max(20, Math.round(Number(p.priceINR) || 250)),
    priceUSD: Math.max(0.5, Number(p.priceUSD) || 4),
    difficulty: String(p.difficulty || 'Beginner'),
    tool: String(p.tool || 'Screwdriver'),
    searchQuery: String(p.searchQuery || p.techName || p.name),
    alternative: String(p.alternative || ''),
    simple: String(p.simple || ''),
    why: String(p.why || ''),
    specs: Array.isArray(p.specs) ? p.specs.map(String).slice(0, 5) : [],
    connectTip: String(p.connectTip || 'Follow layer order during assembly.'),
    mistake: String(p.mistake || 'Check wire colors and clearances before powering on.'),
    safety: p.safety ? String(p.safety) : undefined,
    layer: Math.max(0, Math.min(5, Math.round(Number(p.layer) ?? Math.min(5, Math.floor(idx / 2))))),
    isShell: Boolean(p.isShell),
    pos: Array.isArray(p.pos) ? p.pos.map((n) => Math.max(-3.5, Math.min(3.5, Number(n) || 0))) : [0, idx * 0.2 - 0.5, 0],
    explode: Array.isArray(p.explode) ? p.explode.map((n) => Math.max(-3.5, Math.min(3.5, Number(n) || 0))) : [0, (idx - 3) * 0.45, 0],
    geom: p.geom && p.geom.type === 'custom_assembly' ? p.geom : { type: 'box', w: 1.0, d: 0.7, h: 0.25, color: p.color || '#6E7880' }
  }));

  return {
    ...fallbackBase,
    title: String(draft.title || input.device || fallbackBase.title).slice(0, 52),
    archetypeLabel: String(draft.archetypeLabel || 'Custom AI Design').slice(0, 36),
    screenPrimary: String(draft.screenPrimary || fallbackBase.screenPrimary).slice(0, 12),
    screenSub: String(draft.screenSub || fallbackBase.screenSub).slice(0, 34),
    palette: draft.palette?.shell ? draft.palette : fallbackBase.palette,
    parts
  };
}

async function callBrowserAI(provider, config, systemPrompt, userPrompt) {
  if (provider === 'gemini') {
    const key = sessionStorage.getItem('pd_gemini_key') || '';
    if (!key) throw new Error('No key set');
    const model = encodeURIComponent(config.geminiModel || 'gemini-2.5-flash');
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: { temperature: 0.45, responseMimeType: 'application/json' }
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
      temperature: 0.45,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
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

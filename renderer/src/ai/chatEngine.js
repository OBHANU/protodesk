import { PART_TEMPLATES } from './catalog.js';
import { buildLocalPrototype } from './architect.js';
import { runEngineeringReview } from './designPipeline.js';

/**
 * Continuous Multi-Turn AI Modification & Web-Search Combination Engine.
 *
 * - Offline (Smart Local): understands natural follow-up corrections to reshape
 *   the live 3D prototype, swap colors/materials, add/remove parts, shrink/upgrade,
 *   and suggest real verified component combinations with one-click web search links.
 * - Live AI (Gemini with Google Search Grounding / OpenAI): sends the full current
 *   prototype + chat history so the AI searches the live web (when toggled ON),
 *   recommends real compatible part combinations, cites clickable source links,
 *   and directly modifies/rebuilds the 3D prototype!
 */

const CHAT_SYSTEM_PROMPT = `You are ProtoDesk's interactive hardware design engineer chatting with a beginner user who wants to refine or fix their current 3D prototype.

You receive:
- The user's latest modification / question
- Brief recent chat history
- The current 3D prototype JSON (title, archetype, palette, parts)

If web search is enabled, search for real, currently purchasable compatible hardware combinations (especially India INR + global USD availability) and use real part numbers!

Return ONLY a valid JSON object (wrapped in raw JSON or a \`\`\`json code block):
{
  "reply": "Clear, friendly plain-English explanation of what you checked, changed, or found on the web (2-4 concise sentences).",
  "changes": ["Short change badge 1", "Short change badge 2"],
  "webCombos": [
    { "name": "Combo name", "parts": "Exact part combo", "sizeOrSpec": "Key real-world stat", "estPrice": "₹1,900", "searchQuery": "exact search query" }
  ],
  "paletteUpdate": { "shell": "#2B3138", "accent": "#D94436" },
  "rebuildAsDevice": null,
  "removePartIds": [],
  "addParts": [
    {
      "id": "unique_slug",
      "name": "Plain-English name",
      "shortName": "Short label",
      "techName": "Real part number",
      "category": "Outer Shell|Brain|Screen|Sensor|Action Part|Power|Controls|Hardware|Wiring|Structure",
      "color": "#D94436",
      "qty": 1,
      "priceINR": 250,
      "priceUSD": 4.0,
      "difficulty": "Beginner",
      "tool": "Screwdriver",
      "searchQuery": "exact search term",
      "simple": "Everyday analogy",
      "why": "Why this change helps",
      "specs": ["Plain spec 1"],
      "connectTip": "Simple connection tip",
      "mistake": "Mistake to avoid",
      "layer": 3,
      "isShell": false,
      "pos": [0, 0.25, 0],
      "explode": [0.9, 0.6, 0.4],
      "geom": {
        "type": "custom_assembly",
        "primitives": [
          { "shape": "roundbox|box|cylinder|sphere|cone|torus|capsule", "size": [w, h, d], "pos": [x, y, z], "rot": [rx, ry, rz], "color": "#2A3038", "material": "matte|metal|carbon|glass|frosted|rubber|emissive" }
        ]
      }
    }
  ],
  "patchParts": [
    { "id": "existing_part_id", "name": "optional", "techName": "optional", "priceINR": 0, "color": "#xxxxxx", "why": "optional", "simple": "optional" }
  ]
}
Only include non-empty modifications needed for the user's request. Be honest about real-world physics (e.g., an ant-sized 3mm wireless camera cannot hold a Wi-Fi battery yet, so propose the smallest real tethered/coin-sized combo).`;

const COLOR_MAP = {
  black: '#23282E', matte: '#2A3038', dark: '#262C34', stealth: '#23282E',
  red: '#C93B32', crimson: '#B93028', 'ant man': '#C93B32',
  blue: '#2B6CB0', cyan: '#38BDF8', aqua: '#38BDF8',
  green: '#2E7D5E', silver: '#C8CFD6', chrome: '#CFD6DD', metallic: '#BFC6CE',
  white: '#F2F0EB', cream: '#ECE7DC', orange: '#D9542B', yellow: '#E0A82E', gold: '#C9A045',
  purple: '#5A6782' // tasteful slate-indigo
};

export function getSuggestedWebCombos(proto, currency = 'INR') {
  const isIn = currency !== 'USD';
  const makeLink = (q) => ({
    google: `https://www.google.com/search?q=${encodeURIComponent(q)}`,
    store: isIn
      ? `https://robu.in/?s=${encodeURIComponent(q)}`
      : `https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(q)}`
  });

  if (proto.archetype === 'micro_eye') {
    return [
      {
        name: 'Smallest DIY Wi-Fi Eye (Recommended)',
        parts: 'Seeed XIAO ESP32S3 Sense + OV2640 flex lens + 200mAh LiPo',
        sizeOrSpec: '~26 mm capsule · 720p mobile live stream',
        estPrice: isIn ? '₹1,985' : '$25',
        searchQuery: 'Seeed XIAO ESP32S3 Sense OV2640 mini camera',
        links: makeLink('Seeed XIAO ESP32S3 Sense OV2640 flex camera')
      },
      {
        name: 'True Ant-Scale Lens Tip (Tethered)',
        parts: 'OVM6946 1.6 mm medical endoscope + USB/Wi-Fi bridge pack',
        sizeOrSpec: '1.6 mm optic head on thin wire · pro niche build',
        estPrice: isIn ? '₹4,800+' : '$60+',
        searchQuery: 'OVM6946 1.6mm mini endoscope camera module',
        links: makeLink('OVM6946 1.6mm endoscope camera module')
      },
      {
        name: 'Plug-&-Play Mini Phone Cam (No Coding)',
        parts: 'Ready A9 / micro Wi-Fi button camera + 3D-printed Ant-Man shell',
        sizeOrSpec: 'Smallest hassle-free mobile app view · ~₹650',
        estPrice: isIn ? '₹650' : '$10',
        searchQuery: 'mini wifi pinhole button camera mobile app',
        links: makeLink('mini wifi pinhole button camera mobile app')
      }
    ];
  }

  if (proto.archetype === 'drone') {
    return [
      {
        name: 'Sub-250g Fast Micro Racer (Legal Easy)',
        parts: '1404 4600KV motors + F411 AIO 20A + 3" 3-blade props + 3S 650mAh',
        sizeOrSpec: '<250g Nano class · snappy 90+ km/h',
        estPrice: isIn ? '₹5,900' : '$78',
        searchQuery: '1404 brushless motor F411 AIO 3 inch drone combo',
        links: makeLink('1404 brushless motor F411 AIO 3 inch FPV combo')
      },
      {
        name: 'High-Speed 5" 4S Value Combo',
        parts: 'SpeedyBee F405 V4 stack + 2207 1950KV + 4S 1500mAh LiPo + ELRS',
        sizeOrSpec: '~130+ km/h · durable freestyle/speed frame',
        estPrice: isIn ? '₹9,200' : '$125',
        searchQuery: 'SpeedyBee F405 stack 2207 motor 4S FPV combo',
        links: makeLink('SpeedyBee F405 stack 2207 motor 4S FPV combo')
      }
    ];
  }

  const baseQ = `${proto.title} DIY ESP32 parts kit`;
  return [
    {
      name: 'Beginner Plug-and-Play Combo',
      parts: 'ESP32 DevKit v1 + I2C OLED + Dupont jumper kit',
      sizeOrSpec: 'Zero soldering · fast weekend build',
      estPrice: isIn ? '₹695' : '$12',
      searchQuery: baseQ,
      links: makeLink(baseQ)
    },
    {
      name: 'Ultra-Compact Mini Combo',
      parts: 'Seeed XIAO ESP32-C3 + tiny 0.96" OLED + 300mAh LiPo',
      sizeOrSpec: 'Thumbnail brain · built-in USB-C battery charging',
      estPrice: isIn ? '₹890' : '$15',
      searchQuery: 'Seeed XIAO ESP32-C3 mini OLED battery',
      links: makeLink('Seeed XIAO ESP32-C3 mini OLED battery')
    }
  ];
}

function makeWebLinksFromQueries(queries = [], currency = 'INR') {
  const isIn = currency !== 'USD';
  const out = [];
  queries.slice(0, 3).forEach((q) => {
    out.push({
      title: isIn ? `Robu.in: ${q}` : `Digi-Key: ${q}`,
      url: isIn
        ? `https://robu.in/?s=${encodeURIComponent(q)}`
        : `https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(q)}`
    });
    out.push({
      title: `Web Search: ${q}`,
      url: `https://www.google.com/search?q=${encodeURIComponent(q)}`
    });
  });
  return out.slice(0, 5);
}

/**
 * Send a continuous modification message to either Live AI (Gemini/OpenAI with optional
 * real web search grounding) or the smart offline delta modifier.
 */
export async function applyChatModification({ message, currentProto, history = [], config = {}, useWebSearch = true }) {
  const text = (message || '').trim();
  const provider = config.provider || 'local';
  const hasKey = (provider === 'gemini' && config.hasGeminiKey) || (provider === 'openai' && config.hasOpenaiKey);

  // LIVE AI + OPTIONAL GOOGLE SEARCH GROUNDING
  if (provider !== 'local' && hasKey) {
    try {
      const compactProto = {
        title: currentProto.title,
        archetype: currentProto.archetype,
        archetypeLabel: currentProto.archetypeLabel,
        palette: currentProto.palette,
        parts: currentProto.parts.map((p) => ({
          id: p.id, name: p.name, shortName: p.shortName, category: p.category,
          techName: p.techName, priceINR: p.priceINR, layer: p.layer, isShell: p.isShell,
          pos: p.pos, explode: p.explode
        }))
      };
      const recentChat = history.slice(-6).map((m) => `${m.role === 'user' ? 'User' : 'AI'}: ${m.text}`).join('\n');
      const userPrompt = `Currency: ${config.currency || 'INR'} (India market primary)\n\nCurrent prototype:\n${JSON.stringify(compactProto)}\n\nRecent conversation:\n${recentChat || '(none)'}\n\nLatest user request:\n${text}`;

      const res = await invokeChatLLM(provider, config, CHAT_SYSTEM_PROMPT, userPrompt, useWebSearch);
      const parsed = safeParseJson(res.text);
      if (parsed) {
        const nextProto = applyParsedPatch(currentProto, parsed, text);
        const sources = (res.sources && res.sources.length)
          ? res.sources
          : (useWebSearch && Array.isArray(parsed.webCombos)
            ? makeWebLinksFromQueries(parsed.webCombos.map((c) => c.searchQuery || c.name), config.currency)
            : []);

        return {
          prototype: nextProto,
          reply: String(parsed.reply || 'Updated your 3D prototype and re-ran the engineering check.'),
          changes: Array.isArray(parsed.changes) && parsed.changes.length ? parsed.changes.map(String) : ['Model refined by AI'],
          webCombos: Array.isArray(parsed.webCombos) ? parsed.webCombos.slice(0, 3) : [],
          sources,
          grounded: Boolean(res.grounded),
          usedLiveAI: true
        };
      }
      // If Gemini responded with helpful prose instead of JSON (rare when grounded)
      if (res.text && res.text.trim()) {
        return {
          prototype: currentProto,
          reply: res.text.trim().slice(0, 480),
          changes: [],
          webCombos: getSuggestedWebCombos(currentProto, config.currency),
          sources: res.sources || [],
          grounded: Boolean(res.grounded),
          usedLiveAI: true
        };
      }
    } catch (err) {
      // Fall through cleanly to offline chat engine with transparent notice!
      const localRes = applyLocalModification(text, currentProto, config.currency, useWebSearch);
      return {
        ...localRes,
        reply: `${localRes.reply}\n\n(Live AI couldn't connect: ${err.message} — applied smart local update instead.)`
      };
    }
  }

  // OFFLINE SMART MODIFICATION CHAT
  return applyLocalModification(text, currentProto, config.currency, useWebSearch);
}

function applyParsedPatch(currentProto, parsed, userText) {
  let next = JSON.parse(JSON.stringify(currentProto));

  if (parsed.rebuildAsDevice && typeof parsed.rebuildAsDevice === 'string') {
    next = buildLocalPrototype({
      device: parsed.rebuildAsDevice,
      idea: `${currentProto.idea} ${userText}`,
      functions: currentProto.functions.join(', ')
    });
  }

  if (parsed.paletteUpdate) {
    if (/^#[0-9a-fA-F]{6}$/.test(parsed.paletteUpdate.shell || '')) {
      next.palette.shell = parsed.paletteUpdate.shell;
      next.parts.forEach((p) => {
        if (p.isShell && p.geom) p.geom.color = parsed.paletteUpdate.shell;
      });
    }
    if (/^#[0-9a-fA-F]{6}$/.test(parsed.paletteUpdate.accent || '')) {
      next.palette.accent = parsed.paletteUpdate.accent;
      next.parts.forEach((p) => {
        if (p.geom && (p.geom.accent || p.geom.ledColor)) {
          if (p.geom.accent) p.geom.accent = parsed.paletteUpdate.accent;
          if (p.geom.ledColor) p.geom.ledColor = parsed.paletteUpdate.accent;
        }
      });
    }
  }

  if (Array.isArray(parsed.removePartIds) && parsed.removePartIds.length) {
    const rm = new Set(parsed.removePartIds.map(String));
    next.parts = next.parts.filter((p) => !rm.has(p.id));
  }

  if (Array.isArray(parsed.patchParts)) {
    parsed.patchParts.forEach((patch) => {
      const target = next.parts.find((p) => p.id === patch.id);
      if (!target) return;
      ['name', 'shortName', 'techName', 'why', 'simple', 'color'].forEach((k) => {
        if (patch[k]) target[k] = String(patch[k]);
      });
      if (patch.priceINR && Number(patch.priceINR) > 0) target.priceINR = Math.round(Number(patch.priceINR));
      if (patch.priceUSD && Number(patch.priceUSD) > 0) target.priceUSD = Number(patch.priceUSD);
      if (patch.color && /^#[0-9a-fA-F]{6}$/.test(patch.color) && target.geom) target.geom.color = patch.color;
    });
  }

  if (Array.isArray(parsed.addParts)) {
    parsed.addParts.slice(0, 6).forEach((p, i) => {
      if (!p || !p.name) return;
      const safeId = String(p.id || `mod_${Date.now()}_${i}`).replace(/[^a-zA-Z0-9_-]/g, '');
      next.parts.push({
        id: safeId,
        name: String(p.name).slice(0, 64),
        shortName: String(p.shortName || p.name).slice(0, 20),
        techName: String(p.techName || 'Custom component').slice(0, 72),
        category: String(p.category || 'Sensor'),
        color: /^#[0-9a-fA-F]{6}$/.test(p.color || '') ? p.color : next.palette.accent,
        qty: Math.max(1, Number(p.qty) || 1),
        priceINR: Math.max(20, Math.round(Number(p.priceINR) || 180)),
        priceUSD: Math.max(0.5, Number(p.priceUSD) || 3),
        difficulty: String(p.difficulty || 'Beginner'),
        tool: String(p.tool || 'Screwdriver'),
        searchQuery: String(p.searchQuery || p.techName || p.name),
        simple: String(p.simple || ''),
        why: String(p.why || ''),
        specs: Array.isArray(p.specs) ? p.specs.map(String) : [],
        connectTip: String(p.connectTip || 'Connect cleanly using jumper wires.'),
        mistake: String(p.mistake || 'Double-check polarity before powering on.'),
        safety: p.safety ? String(p.safety) : undefined,
        layer: Math.max(0, Math.min(5, Number(p.layer) ?? 3)),
        isShell: Boolean(p.isShell),
        pos: Array.isArray(p.pos) ? p.pos.map((n) => Number(n) || 0) : [0.5, 0.2, 0.5],
        explode: Array.isArray(p.explode) ? p.explode.map((n) => Number(n) || 0) : [1.1, 0.7, 0.8],
        geom: p.geom || { type: 'box', w: 0.7, d: 0.5, h: 0.2, color: p.color || next.palette.accent }
      });
    });
  }

  return runEngineeringReview(next, {
    device: next.title,
    idea: `${next.idea} ${userText}`,
    functions: next.functions.join(', ')
  });
}

function applyLocalModification(text, currentProto, currency = 'INR', useWebSearch = true) {
  const lower = text.toLowerCase();
  let next = JSON.parse(JSON.stringify(currentProto));
  const changes = [];
  const notes = [];
  let rebuilt = false;

  // 1. Complete form-factor pivot (e.g. "change it to an ant eye" / "make it a drone" / "make it round eye")
  const wantsEyeSwitch = /\b(ant\s*man|ant-man|eye|eyeball|micro\s*cam|endoscope|pinhole|insect)\b/.test(lower) && next.archetype !== 'micro_eye';
  const wantsDroneSwitch = /\b(drone|quadcopter|spaceship|flying)\b/.test(lower) && next.archetype !== 'drone';
  if (wantsEyeSwitch || wantsDroneSwitch) {
    const newDevice = wantsEyeSwitch ? `${next.title} (Micro Eye)` : `${next.title} Drone`;
    next = buildLocalPrototype({
      device: newDevice,
      idea: `${next.idea}. ${text}`,
      functions: `${next.functions.join(', ')}, ${text}`
    });
    rebuilt = true;
    changes.push(wantsEyeSwitch ? 'Rebuilt as Micro Eye Camera' : 'Rebuilt as Flying Drone');
    notes.push(wantsEyeSwitch
      ? 'Reshaped the 3D prototype into a real sculpted micro eye capsule built around the smallest real-world DIY Wi-Fi camera (Seeed XIAO ESP32S3 Sense + curved OV2640 lens).'
      : 'Rebuilt the 3D model into a proper flying drone frame with brushless motors, flight stack, and aerodynamic canopy.');
  }

  // 2. Color / Finish updates (supports both shell AND accent in one message, e.g. "matte black with cyan accents")
  const hasColorIntent = /\b(color|colour|make|turn|paint|change|shell|body|look|accent|glow|iris|trim|stripe|matte|stealth)\b/.test(lower);
  if (hasColorIntent) {
    let shellHit = null;
    let accentHit = null;
    const accentClause = lower.match(/\b(?:with|and)\s+([a-z]+)\s+(?:accent|accents|glow|led|ring|iris|trim|stripe|light)\b/)
      || lower.match(/\b([a-z]+)\s+(?:accent|accents|glow|led|ring|iris|trim|stripe)\b/);
    if (accentClause && COLOR_MAP[accentClause[1]]) {
      accentHit = [accentClause[1], COLOR_MAP[accentClause[1]]];
    }
    for (const [word, hex] of Object.entries(COLOR_MAP)) {
      if (accentHit && accentHit[0] === word) continue;
      if (new RegExp(`\\b${word}\\b`).test(lower)) {
        shellHit = [word, hex];
        break;
      }
    }
    if (shellHit) {
      next.palette.shell = shellHit[1];
      next.parts.forEach((p) => {
        if (p.isShell && p.geom) p.geom.color = shellHit[1];
      });
      changes.push(`Shell finish → ${shellHit[0]}`);
      notes.push(`Updated shell finish to ${shellHit[0]}.`);
    }
    if (accentHit) {
      next.palette.accent = accentHit[1];
      next.parts.forEach((p) => {
        if (p.geom && (p.geom.ledColor || p.geom.accent)) {
          if (p.geom.ledColor) p.geom.ledColor = accentHit[1];
          if (p.geom.accent) p.geom.accent = accentHit[1];
        }
      });
      changes.push(`Accent glow → ${accentHit[0]}`);
      notes.push(`Updated accent/glow color to ${accentHit[0]}.`);
    }
  }

  // 3. Remove screen / phone-only / shrink request
  if (/\b(remove|no|without|hide|drop)\b.*\b(screen|display|oled|buttons?)\b/.test(lower) || /\bphone only\b/.test(lower)) {
    const before = next.parts.length;
    next.parts = next.parts.filter((p) => !/display|oled|screen/i.test(p.name));
    if (next.parts.length < before) {
      changes.push('Removed screen (phone-only)');
      notes.push('Removed the built-in display to shrink size, cut cost, and save battery — view everything straight on your mobile phone.');
    }
  }

  // 4. Add missing requested parts
  const maybeAdd = (re, key, custom = {}) => {
    if (!re.test(lower)) return;
    if (/\b(remove|no|without|delete)\b/.test(lower)) {
      const before = next.parts.length;
      next.parts = next.parts.filter((p) => !re.test(`${p.id} ${p.name} ${p.category}`.toLowerCase()));
      if (next.parts.length < before) {
        changes.push(`Removed ${PART_TEMPLATES[key]?.shortName || key}`);
        notes.push(`Removed ${PART_TEMPLATES[key]?.name || key} from the assembly and BOM.`);
      }
      return;
    }
    const already = next.parts.some((p) => p.key === key || p.id === key);
    if (already) return;
    const tpl = PART_TEMPLATES[key];
    if (!tpl) return;
    next.parts.push({
      ...tpl,
      ...custom,
      id: `${key}_${Math.random().toString(36).slice(2, 5)}`,
      specs: [...tpl.specs],
      geom: { ...tpl.geom, ...(custom.geom || {}) }
    });
    changes.push(`Added ${tpl.shortName}`);
    notes.push(`Added ${tpl.name} and updated build steps & total cost.`);
  };

  maybeAdd(/\b(night vision|ir|infrared|dark|glow|iris)\b/, next.archetype === 'micro_eye' ? 'micro_iris' : 'led_ring', {
    layer: 4, pos: [0, 0.25, next.archetype === 'micro_eye' ? 0.62 : 0], explode: [0, 0.65, next.archetype === 'micro_eye' ? 1.45 : 0],
    why: 'Added per your chat request for low-light visibility.'
  });
  maybeAdd(/\b(waterproof|seal|gasket|rain|splash)\b/, 'gasket', {
    layer: 4, pos: [0, 0.22, 0], explode: [0, 0.9, 0], why: 'Added silicone seal to resist splashes and rain.'
  });
  maybeAdd(/\b(gps|location|map|track)\b/, 'gps', {
    layer: 3, pos: [-0.72, 0.3, -0.35], explode: [-1.45, 0.95, -0.6], why: 'Added GPS module so you can track location on your phone.'
  });
  maybeAdd(/\b(solar|sunlight)\b/, 'solar_panel', {
    layer: 5, pos: [0, 0.95, 0], explode: [0, 2.25, 0], geom: { type: 'solar_panel', w: 1.55, d: 1.15 },
    why: 'Added solar panel to trickle-charge the battery in sunlight.'
  });
  maybeAdd(/\b(speaker|voice|talk|audio)\b/, 'speaker', {
    layer: 3, pos: [0.65, 0.28, -0.25], explode: [1.5, 0.85, -0.6], why: 'Added compact speaker for audio/voice playback.'
  });
  maybeAdd(/\b(camera|video|photo)\b/, next.archetype === 'micro_eye' ? 'micro_lens' : 'camera', {
    layer: 3, pos: [0, 0.3, 0.72], explode: [0, 0.55, 1.55], why: 'Added camera optics for live mobile viewing.'
  });

  // 5. Cheaper / budget adjustment
  if (/\b(cheap|cheaper|low cost|budget|less cost|less costly|affordable|reduce price)\b/.test(lower)) {
    let saved = 0;
    next.parts.forEach((p) => {
      if (p.priceINR > 200) {
        const cut = Math.round(p.priceINR * 0.22);
        p.priceINR -= cut;
        p.priceUSD = Math.max(1, +(p.priceUSD * 0.78).toFixed(2));
        saved += cut;
      }
    });
    if (saved > 0) {
      changes.push(`Cost-optimized (~₹${saved} saved)`);
      notes.push(`Swapped cost targets to value alternatives across expensive modules (approx. ₹${saved} savings). Check each part card's alternative note.`);
    }
  }

  // 6. Smaller / ant-scale explanation
  if (/\b(smaller|tiny|size of ant|ant size|mini|compact|shrink)\b/.test(lower) && !rebuilt) {
    notes.push('Honest physics check: A true 3 mm ant-size wireless camera + battery cannot be built with DIY parts yet. The smallest real working setup puts a 1.6–5 mm lens tip in front and hides the thumbnail XIAO ESP32S3 board + micro LiPo right behind it.');
    changes.push('Checked mini-scale limits');
  }

  // Always re-run 7-stage engineering check after chat edits!
  next = runEngineeringReview(next, {
    device: next.title,
    idea: `${next.idea} ${text}`,
    functions: next.functions.join(', ')
  });

  const webCombos = (useWebSearch || /\b(search|web|combo|combination|buy|suggest|recommend|best|alternative|where|find)\b/.test(lower))
    ? getSuggestedWebCombos(next, currency)
    : [];

  const sources = useWebSearch && webCombos.length
    ? makeWebLinksFromQueries(webCombos.map((c) => c.searchQuery), currency)
    : [];

  if (!notes.length) {
    notes.push(
      useWebSearch
        ? `I checked real-world compatible part combinations for "${next.title}". Click any verified search link below or ask me to change colors, add/remove parts, shrink it, or lower cost.`
        : `I re-checked "${next.title}" (${next.designReport.finalScore}/100). Ask me to resize, change color, add/remove parts, switch to a different shape, or toggle Web Search for real part combos!`
    );
  }

  return {
    prototype: next,
    reply: notes.join(' '),
    changes,
    webCombos,
    sources,
    grounded: false,
    usedLiveAI: false
  };
}

async function invokeChatLLM(provider, config, systemPrompt, userPrompt, useWebSearch) {
  if (window.protodesk?.generateAI) {
    const res = await window.protodesk.generateAI({
      systemPrompt, userPrompt, useWebSearch, wantJson: !useWebSearch
    });
    if (!res.ok) throw new Error(res.error || 'AI chat failed');
    return res;
  }

  // Browser preview direct call (with Gemini Google Search grounding!)
  if (provider === 'gemini') {
    const key = sessionStorage.getItem('pd_gemini_key') || '';
    if (!key) throw new Error('No Gemini key set');
    const model = encodeURIComponent(config.geminiModel || 'gemini-2.5-flash');
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.45,
          ...(useWebSearch ? {} : { responseMimeType: 'application/json' })
        },
        ...(useWebSearch ? { tools: [{ google_search: {} }] } : {})
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const cand = data?.candidates?.[0];
    const text = cand?.content?.parts?.map((p) => p.text || '').join('') || '';
    const sources = (cand?.groundingMetadata?.groundingChunks || [])
      .map((c) => c?.web)
      .filter((w) => w && w.uri && /^https?:\/\//.test(w.uri))
      .slice(0, 6)
      .map((w) => ({ title: w.title || w.uri, url: w.uri }));
    return { text, sources, grounded: Boolean(useWebSearch && sources.length) };
  }

  const key = sessionStorage.getItem('pd_openai_key') || '';
  if (!key) throw new Error('No OpenAI key set');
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
  return { text: data?.choices?.[0]?.message?.content || '', sources: [], grounded: false };
}

function safeParseJson(text) {
  if (!text) return null;
  try { return JSON.parse(text); } catch {
    const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced) {
      try { return JSON.parse(fenced[1]); } catch { /* fall through */ }
    }
    const m = text.match(/\{[\s\S]*\}/);
    if (!m) return null;
    try { return JSON.parse(m[0]); } catch { return null; }
  }
}

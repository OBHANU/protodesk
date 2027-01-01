import { PART_TEMPLATES } from './catalog.js';

/**
 * Curated Quick Examples spanning diverse 3D chassis archetypes.
 */
export const QUICK_EXAMPLES = [
  {
    label: 'Smart Plant Pot',
    sub: 'Self-watering desk pot',
    device: 'Smart Plant Pot',
    idea: 'A self-watering indoor desk planter that stays friendly and cute, checks soil dryness on its own, and keeps my desk plant alive while I travel for a week.',
    functions: 'Measure soil moisture, auto-water when dry with a quiet mini pump, show a simple happy/thirsty face on a small screen, send a phone alert when the water tank is low'
  },
  {
    label: 'Air Quality Monitor',
    sub: 'Handheld room checker',
    device: 'Portable Air Quality Monitor',
    idea: 'A pocket-sized device I can carry from my bedroom to the kitchen to instantly see if the air feels dusty, stuffy, or humid.',
    functions: 'Measure air quality and temperature, show live readings on a crisp screen, glow warning light if air gets bad, chime softly, USB-C rechargeable battery'
  },
  {
    label: 'Auto Pet Feeder',
    sub: 'Scheduled kibble box',
    device: 'Automatic Pet Feeder',
    idea: 'A neat countertop dispenser that feeds my cat measured meals on time while I am at work and tells me on my phone when kibble is running low.',
    functions: 'Dispense food on a schedule with a turning gate, detect empty bowl with distance sensor, play friendly chime before meal, show next meal on screen, Wi-Fi phone alerts'
  },
  {
    label: 'Solar Camp Lantern',
    sub: 'Weather-sealed lamp',
    device: 'Solar Camping Lantern',
    idea: 'A tough, warm-glowing outdoor lantern that charges in sunlight during the day and lasts all night in a tent or during power cuts.',
    functions: 'Solar panel charging, warm adjustable glowing LED light ring, turn knob dimmer, weatherproof seal, carry handle, removable long-life battery'
  },
  {
    label: 'AI Touch Watch',
    sub: 'Voice AI smartwatch',
    device: 'AI Touch Watch',
    idea: 'A standalone wrist-worn AI companion that talks directly to cloud intelligence over Wi-Fi or 4G LTE with no phone required.',
    functions: 'Round touch screen with voice waveform, MEMS microphone, mini speaker & amp, push-to-talk side button, 4G LTE / Wi-Fi, vibration buzz alert, status LED ring'
  },
  {
    label: 'Spaceship Drone',
    sub: 'High-speed quadcopter',
    device: 'Spaceship Flying Drone',
    idea: 'A sleek futuristic flying drone shaped like a spaceship that moves much faster than a regular camera drone with crisp live HD video.',
    functions: 'Looks like spaceship, high-speed brushless motors, carbon-fiber frame, 3-axis gimbal or FPV camera, 4S LiPo battery, GPS return-to-home'
  }
];

function clonePart(key, overrides = {}) {
  const base = PART_TEMPLATES[key];
  if (!base) throw new Error(`Unknown part key: ${key}`);
  return {
    ...base,
    ...overrides,
    id: overrides.id || `${key}_${Math.random().toString(36).slice(2, 6)}`,
    specs: overrides.specs || [...base.specs],
    geom: { ...base.geom, ...(overrides.geom || {}) }
  };
}

function detectArchetype(deviceText, fullText) {
  const d = (deviceText || '').toLowerCase();
  const f = (fullText || d).toLowerCase();

  const matchIn = (s) => {
    if (/\b(drone|quadcopter|uav|aircraft|flying|copter|multirotor|fpv|spaceship|ufo|saucer|jet|hovercraft|quad)\b/.test(s)) return 'drone';
    if (/\b(ant\s*man|ant-man|ant|insect|bug|eyeball|eye|micro\s*cam|nano\s*cam|spy\s*cam|pinhole|endoscope|biomimetic|peephole|button\s*cam|tiny\s*camera)\b/.test(s)) return 'micro_eye';
    if (/\b(plant|planter|pot|herb|garden|hydroponic|flower|succulent|fern)\b/.test(s)) return 'planter';
    if (/\b(lantern|lamp|candle|torch|camping light|night light|mood light|sunrise alarm)\b/.test(s)) return 'lantern';
    if (/\b(feeder|dispenser|kibble|pet|cat|dog|soap|snack|coffee dose|treat)\b/.test(s)) return 'dispenser';
    if (/\b(pill|medicine|tablet|vitamin|dose|organizer)\b/.test(s)) return 'pillbox';
    if (/\b(rover|robot|car|bot|vacuum|rc car|patrol)\b/.test(s)) return 'rover';
    if (/\b(watch|wrist|band|wearable|clip|pendant|fitness|panic button)\b/.test(s)) return 'wearable';
    if (/\b(speaker|hub|clock|weather station|assistant|intercom|radio|noise meter|baby monitor)\b/.test(s)) return 'hub';
    if (/\b(doorbell|thermostat|smoke detector|gas alarm|mailbox|wall unit|wall box)\b/.test(s)) return 'wall';
    if (/\b(air|aqi|co2|dust|handheld|pocket|portable|meter|scanner|monitor|tracker)\b/.test(s)) return 'handheld';
    return null;
  };

  return matchIn(d) || matchIn(f) || 'handheld';
}

function makeShellPart(id, name, shortName, techName, layer, color, simple, why, specs, connectTip, mistake, geom, pos, explode, customFab = true) {
  return {
    id,
    name,
    shortName,
    techName,
    category: 'Outer Shell',
    color,
    qty: 1,
    priceINR: 260,
    priceUSD: 6.5,
    difficulty: 'Beginner',
    tool: 'Screwdriver',
    searchQuery: `${name} 3D print enclosure`,
    alternative: 'Zero 3D printer? Order via an online print service or modify a sturdy plastic food/project box.',
    simple,
    why,
    specs,
    connectTip,
    mistake,
    customFab,
    isShell: true,
    layer,
    pos,
    explode,
    geom
  };
}

function extractFunctions(fnText) {
  return fnText
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 8);
}

function buildStepsAndConnections(parts, deviceName, archetype) {
  const sortedByLayer = [...parts].sort((a, b) => (a.layer ?? 0) - (b.layer ?? 0));
  const groups = new Map();
  sortedByLayer.forEach((p) => {
    const l = p.layer ?? 0;
    if (!groups.has(l)) groups.set(l, []);
    groups.get(l).push(p);
  });

  const stepMeta = {
    0: { title: 'Prepare base & foundation', time: '15 min', desc: (names) => `Set down the ${names.join(' and ')} on a flat towel so nothing scratches while you work.` },
    1: { title: 'Install power & core structure', time: '20 min', desc: (names) => `Place the ${names.join(', ')} inside the lower bay. Double-check (+) and (−) battery polarity before connecting.` },
    2: { title: 'Mount the main brain board', time: '20 min', desc: (names) => `Seat the ${names.join(' and ')} securely on standoffs with its USB port easy to reach for software uploads.` },
    3: { title: 'Add sensors & action parts', time: '30 min', desc: (names) => `Plug in ${names.join(', ')} using color-coded jumper wires and test each part works before closing up.` },
    4: { title: 'Fit screen & controls', time: '20 min', desc: (names) => `Align the ${names.join(', ')} neatly inside the front window and test every button click.` },
    5: { title: 'Close shell, seal & test', time: '15 min', desc: (names) => `Lower the ${names.join(' and ')} into place, tighten screws gently in a crisscross pattern, and run a full power-on test!` }
  };

  const steps = [];
  let idx = 1;
  [0, 1, 2, 3, 4, 5].forEach((l) => {
    const items = groups.get(l);
    if (!items || !items.length) return;
    const meta = stepMeta[l];
    steps.push({
      step: idx++,
      layer: l,
      title: meta.title,
      time: meta.time,
      desc: meta.desc(items.map((x) => x.shortName || x.name)),
      partIds: items.map((x) => x.id),
      partNames: items.map((x) => x.shortName || x.name)
    });
  });

  // Group into layman wiring flow: Power -> Brain <- Sensors -> Outputs
  const power = parts.filter((p) => p.category === 'Power');
  const brain = parts.filter((p) => p.category === 'Brain');
  const inputs = parts.filter((p) => p.category === 'Sensor' || p.category === 'Controls');
  const outputs = parts.filter((p) => p.category === 'Action Part' || p.category === 'Screen');

  return {
    steps,
    connections: {
      deviceName,
      archetype,
      power: power.map((p) => ({ id: p.id, name: p.shortName || p.name, color: p.color })),
      brain: brain.map((p) => ({ id: p.id, name: p.shortName || p.name, color: p.color })),
      inputs: inputs.map((p) => ({ id: p.id, name: p.shortName || p.name, color: p.color })),
      outputs: outputs.map((p) => ({ id: p.id, name: p.shortName || p.name, color: p.color }))
    }
  };
}

function summarizeToolsAndSafety(parts) {
  const toolSet = new Set(['Small Phillips screwdriver', 'USB-C data cable + laptop']);
  const safetySet = new Set(['Unplug power before moving or changing any wires.']);

  parts.forEach((p) => {
    if (p.tool && p.tool !== 'None' && p.tool !== 'USB cable') {
      toolSet.add(p.tool);
    }
    if (p.safety) safetySet.add(p.safety);
  });

  const hasWater = parts.some((p) => /pump|tank|water/i.test(p.name));
  if (hasWater) safetySet.add('Keep water tanks below the electronics level so spills never drip onto circuit boards.');

  const hasLithium = parts.some((p) => /lipo|18650|battery/i.test(p.name));
  if (hasLithium) safetySet.add('Charge lithium batteries on a non-flammable surface for the very first test.');

  const hardCount = parts.filter((p) => p.difficulty && p.difficulty.includes('+')).length;
  const level = parts.length > 10 || hardCount >= 2 ? 'Easy–Med' : 'Beginner';
  const hours = Math.max(2, Math.round(parts.length * 0.32));

  return {
    tools: [...toolSet],
    safety: [...safetySet],
    level,
    buildTime: `${hours}–${hours + 1} hrs`
  };
}

/**
 * Smart Local Architect — turns any (device, idea, functions) into a rich,
 * non-overlapping, dissectable 3D prototype with complete layman guidance.
 */
export function buildLocalPrototype({ device, idea, functions }) {
  const cleanDevice = (device || 'Smart Device').trim();
  const cleanIdea = (idea || 'A helpful everyday smart gadget built simply.').trim();
  const fnList = extractFunctions(functions || 'sense environment, show status, alert user');
  const combined = `${cleanDevice} ${cleanIdea} ${functions || ''}`.toLowerCase();

  const archetype = detectArchetype(cleanDevice, combined);

  // Intelligent capability detection from plain-English text
  const wantsWifi = /\b(wifi|wi-fi|phone|app|alert|notify|notification|cloud|internet|remote|telegram|family|message|stream|online|bluetooth)\b/.test(combined);
  const wantsCamera = /\b(camera|photo|video|webcam|vision|peek|qr|surveillance|patrol|snapshot)\b/.test(combined);
  const wantsSolar = /\b(solar|sunlight|camp)\b/.test(combined);
  const wantsWater = /\b(water|pump|drip|irrigate|plant|moist|moisture|spray)\b/.test(combined);
  const wantsAir = /\b(air|co2|dust|smoke|gas|aqi|pollut|humid|humidity|temp|temperature|weather|breath|stuffy|odor)\b/.test(combined);
  const wantsMotion = /\b(motion|walk|intruder|presence|pir|movement)\b/.test(combined);
  const wantsDistance = /\b(distance|obstacle|level|empty|bowl|sonar|ultrasonic|avoid)\b/.test(combined);
  const wantsGps = /\b(gps|location|map|track|lost|pet tracker)\b/.test(combined);
  const wantsLight = /\b(light|glow|lamp|lantern|led|bright|mood|ring|night)\b/.test(combined);
  const wantsSound = /\b(voice|speaker|music|talk|audio|assistant|lullaby)\b/.test(combined);
  const wantsBuzzer = /\b(buzz|beep|chime|alarm|remind|timer)\b/.test(combined);
  const wantsVibe = /\b(vibrat|vibration|silent|haptic)\b/.test(combined);
  const wantsServo = /\b(dispense|open|gate|rotate|turn|lock|hatch|lid|feed|drop|latch|pill)\b/.test(combined);
  const wantsWheels = /\b(wheel|wheels|drive|roll|rover|robot|patrol)\b/.test(combined);
  const wantsDial = /\b(dial|knob|dimmer|volume)\b/.test(combined);
  const wantsScreen = /\b(screen|display|oled|face|read|show|text|clock|meter|emoji|number)\b/.test(combined) || archetype !== 'lantern';
  const wantsSeal = /\b(water|outdoor|camp|plant|rain|bath|kitchen|weather|splash|seal|waterproof)\b/.test(combined);
  const wantsWallPower = /\b(wall|plug-in|countertop|always on)\b/.test(combined);

  // Pick brain
  const brainKey = wantsCamera ? 'esp32_cam' : (wantsWifi || archetype === 'planter' || archetype === 'hub' || archetype === 'dispenser' ? 'esp32' : 'arduino_nano');
  // Pick battery
  const batteryKey = (wantsSolar || wantsWheels || wantsWater || wantsSound || archetype === 'lantern' || archetype === 'dispenser') ? 'battery_18650' : 'battery_lipo';

  let palette = { shell: '#EFECE4', accent: '#D9542B' };
  let archetypeLabel = 'Handheld Device';
  let screenPrimary = 'READY';
  let screenSub = fnList[0] || 'Device active';
  const parts = [];

  if (archetype === 'planter') {
    archetypeLabel = 'Planter Vessel';
    palette = { shell: '#ECE7DC', accent: '#C85A32' };
    screenPrimary = '72% HAPPY';
    screenSub = 'Soil feels cozy · Tank 80%';

    parts.push(
      clonePart('water_tank', {
        id: 'water_tank', layer: 0,
        pos: [0, -0.78, 0], explode: [0, -1.35, 0],
        why: `Stores clean water right inside ${cleanDevice} so your plant drinks steadily even while you travel.`
      }),
      clonePart('pump', {
        id: 'pump', layer: 1,
        pos: [0.42, -0.62, 0.2], explode: [1.35, -0.45, 0.45],
        why: `Automatically lifts just enough water from the tank up to the roots whenever the soil dries out.`
      }),
      clonePart('standoffs', {
        id: 'standoffs', layer: 1,
        pos: [0, -0.35, 0], explode: [-1.25, -0.8, 0],
        geom: { type: 'standoffs', w: 1.5, d: 1.1 },
        why: `Keeps the electronics dry and firmly bolted inside the lower rim.`
      }),
      clonePart(brainKey, {
        id: 'brain', layer: 2,
        pos: [0, -0.22, 0.92], rot: [Math.PI / 2, 0, 0], explode: [0, 0.05, 1.55],
        why: `Checks moisture hourly, triggers the pump for 2 seconds when dry, and sends low-tank alerts to your phone.`
      }),
      clonePart('soil_sensor', {
        id: 'soil_sensor', layer: 3,
        pos: [-0.55, 0.35, 0.15], explode: [-1.55, 1.05, 0.2],
        why: `Directly reads whether your plant is thirsty or happy — the core sensor behind "${cleanDevice}".`
      }),
      clonePart('display_oled', {
        id: 'display', layer: 4,
        pos: [0, -0.1, 1.24], rot: [-0.14, 0, 0], explode: [0, 0.25, 2.35],
        geom: { type: 'display', w: 0.92, h: 0.56, vertical: true },
        why: `Shows a friendly face and tank status so you know how your plant feels from across the room.`
      }),
      clonePart('usb_charger', {
        id: 'charger', layer: 1,
        pos: [-0.62, -0.78, 0.55], explode: [-1.65, -0.6, 0.9],
        why: `Lets you top up the battery using any regular phone USB-C cable.`
      }),
      clonePart(batteryKey, {
        id: 'battery', layer: 1,
        pos: [0, -0.95, 0.45], explode: [0, -1.65, 1.1],
        why: `Powers the pump and screen cordless so your desk stays neat and cable-free.`
      }),
      makeShellPart(
        'pot_shell', 'Ceramic-Look Outer Pot Shell', 'Outer Pot', 'Matte PLA / Ceramic Shell (14cm)', 5, '#EFEBE1',
        'The attractive outer body that looks like modern home decor while hiding the pump, wires, and electronics safely inside.',
        `Gives ${cleanDevice} a warm, furniture-friendly shape with a recessed window for the smiling screen.`,
        ['14 cm diameter — fits most desk herbs and small houseplants.', 'Thick walls keep water separated from electronics.', 'Can be 3D-printed matte cream or made from a clean ceramic outer pot.'],
        'Lower the water tank inside first, then the dry electronics sled behind the front display pad.',
        'Use PETG or coat the inside with clear waterproof sealer so dampness never softens the print.',
        { type: 'pot_shell', topR: 1.32, botR: 1.0, h: 2.0 },
        [0, 0, 0], [0, 0.35, 0], true
      ),
      {
        id: 'soil_layer',
        name: 'Soil Basket & Plant Cavity',
        shortName: 'Plant & Soil',
        techName: 'Removable Inner Grow Cup + Drain Mesh',
        category: 'Structure',
        color: '#4F8F64',
        qty: 1,
        priceINR: 75,
        priceUSD: 2.0,
        difficulty: 'Beginner',
        tool: 'None',
        searchQuery: '10cm plastic nursery pot mesh liner',
        alternative: 'Reuse the plastic nursery pot your plant already came in!',
        simple: 'A lift-out cup holding the plant and potting mix right above the water tank so you can repot cleanly without getting wires dirty.',
        why: `Lets you swap plants or wash roots easily without dismantling ${cleanDevice}.`,
        specs: ['Built-in bottom mesh keeps soil out of the water tank.', 'Easy lift-out maintenance.'],
        connectTip: 'Simply drops into the top opening of the outer shell once the moisture probe is tucked into the soil.',
        mistake: 'Always leave the bottom mesh clear so extra water drains smoothly back into the tank.',
        isShell: false,
        layer: 5,
        pos: [0, 0.62, 0],
        explode: [0, 1.48, 0],
        geom: { type: 'plant_soil', r: 1.06 }
      }
    );
  } else if (archetype === 'lantern') {
    archetypeLabel = 'Ambient Lantern';
    palette = { shell: '#2B343D', accent: '#D97B29' };
    parts.push(
      makeShellPart(
        'shell_bottom', 'Rugged Base Housing', 'Base Shell', 'Weather-Tolerant PETG/ABS Base', 0, '#2F3841',
        'The sturdy weighted bottom cup that protects the battery from damp tent floors and holds the lantern upright.',
        `Keeps ${cleanDevice} stable on uneven camping tables or rocks.`,
        ['Non-slip rubber feet underneath.', 'Slightly weighted center prevents tipping in wind.'],
        'Bolt the battery sled and USB-C charger inside before sealing.',
        'Avoid dark glossy ABS in direct dashboard heat — matte PETG handles sun best.',
        { type: 'shell_bottom', w: 2.25, d: 2.25, h: 0.56, r: 0.95, color: '#2F3841' },
        [0, -0.9, 0], [0, -1.65, 0], true
      ),
      clonePart('battery_18650', {
        id: 'battery', layer: 1, pos: [0, -0.68, 0], explode: [0, -0.95, 0.55],
        why: `Delivers all-night lighting from dusk to dawn inside ${cleanDevice}.`
      }),
      clonePart('usb_charger', {
        id: 'charger', layer: 1, pos: [0.58, -0.78, 0.52], explode: [1.35, -0.8, 0.85],
        why: 'Safely blends solar energy and backup USB-C fast charging.'
      }),
      clonePart('arduino_nano', {
        id: 'brain', layer: 2, pos: [0, -0.35, 0], explode: [0, -0.15, 0],
        why: 'Controls gentle dimming curves, SOS emergency blink mode, and low-battery glow alerts.'
      }),
      clonePart('led_ring', {
        id: 'led_ring', layer: 3, pos: [0, -0.05, 0], explode: [0, 0.45, 0],
        geom: { type: 'led_ring', r: 0.78, ledColor: '#FFD06A' },
        why: 'Emits a cozy 360° camp glow with zero harsh blinding spots.'
      }),
      clonePart('dial', {
        id: 'dial', layer: 4, pos: [0, -0.62, 1.05], rot: [Math.PI / 2, 0, 0], explode: [0, -0.45, 1.65],
        why: 'Lets sleepy hands adjust brightness smoothly without fumbling with tiny buttons.'
      }),
      clonePart('gasket', {
        id: 'gasket', layer: 4, pos: [0, -0.58, 0], explode: [0, 0.1, 0],
        geom: { type: 'gasket', w: 2.02, d: 2.02 },
        why: 'Seals the seam against morning dew, dust, and light rain.'
      }),
      makeShellPart(
        'diffuser_dome', 'Frosted Light Diffuser Tube', 'Diffuser', 'Frosted Polycarbonate Cylinder', 5, '#FFF8E8',
        'A milky glowing shade that softens harsh tiny LED dots into calm, lantern-like candlelight.',
        `Turns raw bright chips into pleasant ambient light across your whole tent or room.`,
        ['Shatter-resistant frosted polycarbonate.', 'Spreads light softly in a full circle.'],
        'Twist onto the rubber gasket groove until snug.',
        'Keep clear of open flame stoves.',
        { type: 'diffuser_dome', r: 0.98, h: 1.55, color: '#2F3841' },
        [0, 0.28, 0], [0, 0.85, 0], true
      ),
      clonePart('solar_panel', {
        id: 'solar', layer: 5, pos: [0, 1.18, 0], explode: [0, 1.42, 0],
        geom: { type: 'solar_panel', w: 1.55, d: 1.55 },
        why: 'Recharges the battery passively whenever clipped to a sunny backpack or table.'
      }),
      {
        id: 'handle', name: 'Fold-Out Carry Handle', shortName: 'Handle', techName: 'Stainless Bail Wire + Silicone Grip',
        category: 'Structure', color: '#8A929A', qty: 1, priceINR: 95, priceUSD: 2.5, difficulty: 'Beginner', tool: 'Pliers',
        searchQuery: 'stainless steel lantern bail handle grip',
        alternative: 'Tie a sturdy paracord loop through the top lid slots.',
        simple: 'Lets you carry the lantern comfortably or hang it from a tent hook or tree branch.',
        why: `Makes ${cleanDevice} effortless to hang overhead as a camp light.`,
        specs: ['Rust-proof stainless arc.', 'Soft orange grip prevents rattling.'],
        connectTip: 'Snap the bent wire ends firmly into the side pivot holes of the top cap.',
        mistake: 'Wrap the grip with tape before bending if using pliers so you do not scuff the metal.',
        isShell: false, layer: 5, pos: [0, 1.18, 0], explode: [0, 2.02, 0],
        geom: { type: 'handle' }
      }
    );
  } else if (archetype === 'dispenser') {
    archetypeLabel = 'Motorized Dispenser';
    palette = { shell: '#F0EDE6', accent: '#3A7CA5' };
    screenPrimary = 'NEXT 6 PM';
    screenSub = 'Hopper 74% full · Ready';
    parts.push(
      makeShellPart(
        'shell_bottom', 'Sturdy Countertop Base', 'Base Box', 'Food-Safe PETG / ABS Chassis', 0, '#EDEAE2',
        'A wide stable base that keeps curious paws or bumps from tipping your dispenser over.',
        `Holds all electronics high and safe inside ${cleanDevice}.`,
        ['Non-slip rubber feet underneath.', 'Wide footprint for stability.'],
        'Bolt servo brackets and main board standoffs inside the bottom bay.',
        'Wipe interior crumbs dry before closing during routine cleaning.',
        { type: 'shell_bottom', w: 2.65, d: 2.1, h: 0.95, r: 0.42 },
        [0, -0.75, 0], [0, -1.55, 0], true
      ),
      clonePart(batteryKey, {
        id: 'battery', layer: 1, pos: [-0.55, -0.75, -0.25], explode: [-1.45, -1.0, -0.4],
        why: 'Backup power ensures meals still drop on time even during brief home power cuts.'
      }),
      clonePart('usb_charger', {
        id: 'charger', layer: 1, pos: [0.68, -0.75, -0.58], explode: [1.35, -0.95, -0.8],
        why: 'Provides everyday USB-C wall power while keeping the backup cell topped up.'
      }),
      clonePart(brainKey, {
        id: 'brain', layer: 2, pos: [0, -0.45, 0.25], explode: [0, -0.25, 0.9],
        why: 'Remembers meal schedules automatically and alerts your phone if the hopper runs low.'
      }),
      clonePart('servo', {
        id: 'servo', layer: 3, pos: [0, 0.05, 0], explode: [1.55, 0.35, 0],
        why: 'Smoothly rotates the inner trap gate to release the exact measured portion.'
      }),
      clonePart('ultrasonic', {
        id: 'ultrasonic', layer: 3, pos: [0, -0.58, 1.05], explode: [0, -0.35, 2.05],
        why: 'Peeks toward the bowl/tray to measure when contents run low.'
      }),
      clonePart('buzzer', {
        id: 'buzzer', layer: 3, pos: [-0.85, -0.35, 0.65], explode: [-1.65, 0.15, 0.85],
        why: 'Plays a cheerful dinner chime right before dispensing.'
      }),
      clonePart('display_oled', {
        id: 'display', layer: 4, pos: [0, -0.58, 1.06], explode: [0, 0.3, 2.4],
        geom: { type: 'display', w: 1.15, h: 0.62, vertical: true },
        why: 'Shows next scheduled time and hopper status right on the front.'
      }),
      clonePart('wire_harness', {
        id: 'wires', layer: 2, pos: [0, -0.35, -0.2], explode: [-1.35, 0.35, -0.55],
        why: 'Links the turning gate motor, sensors, chime, and screen cleanly with zero soldering.'
      }),
      {
        id: 'hopper', name: 'Clear Storage Hopper + Lid', shortName: 'Food Hopper', techName: 'Clear BPA-Free Canister (~2L)',
        category: 'Structure', color: '#5A8CAE', qty: 1, priceINR: 280, priceUSD: 6.5, difficulty: 'Beginner', tool: 'None',
        searchQuery: '2L clear airtight food dispenser container',
        alternative: 'Reuse a wide-mouth clear cereal container.',
        simple: 'A see-through jar sitting on top so you can immediately tell when it is time to refill.',
        why: 'Stores days of dry kibble/items neatly sealed from moisture and pests.',
        specs: ['Airtight top lid keeps contents crunchy and fresh.', 'Translucent walls show level at a glance.'],
        connectTip: 'Locks snugly on top of the servo chute collar.',
        mistake: 'Hand-wash only with warm soapy water — keep electronics base dry.',
        isShell: true, layer: 5, pos: [0, 0.62, -0.05], explode: [0, 1.65, 0],
        geom: { type: 'hopper', color: palette.accent }
      }
    );
  } else if (archetype === 'pillbox') {
    archetypeLabel = 'Smart Pill Organizer';
    palette = { shell: '#F3F1EC', accent: '#2D7D72' };
    screenPrimary = '8:00 AM';
    screenSub = 'Morning dose ready';
    parts.push(
      makeShellPart(
        'shell_bottom', 'Round Bedside Base', 'Base Case', 'Smooth Matte ABS Housing', 0, '#EFECE5',
        'A calm, friendly bedside box with soft rounded edges that never looks scary or clinical.',
        `Holds the motor, chime, and battery neatly inside ${cleanDevice}.`,
        ['Non-slip silicone bottom pad.', 'Easy-grip wide bevelled edges.'],
        'Mount the rotation servo centrally before lowering the 7-day tray.',
        'Label compartments with high-contrast stickers for effortless reading.',
        { type: 'shell_bottom', w: 2.55, d: 2.55, h: 0.52, r: 1.2 },
        [0, -0.65, 0], [0, -1.65, 0], true
      ),
      clonePart('battery_lipo', {
        id: 'battery', layer: 1, pos: [0, -0.45, 0], explode: [0, -0.95, 0.9],
        why: 'Keeps reminders working all week even during bedroom power outages.'
      }),
      clonePart('esp32', {
        id: 'brain', layer: 2, pos: [0, -0.18, 0], explode: [-1.45, -0.15, 0.2],
        why: 'Tracks daily clock schedules and can message family members if a dose is skipped.'
      }),
      clonePart('servo', {
        id: 'servo', layer: 3, pos: [0, 0.08, 0], explode: [1.55, 0.25, 0],
        why: 'Rotates the compartment carousel smoothly to reveal only today’s slot.'
      }),
      clonePart('buzzer', {
        id: 'buzzer', layer: 3, pos: [-0.82, 0.05, 0.52], explode: [-1.65, 0.6, 0.7],
        why: 'Rings gently when dose time arrives.'
      }),
      clonePart('vibration', {
        id: 'vibration', layer: 3, pos: [0.75, 0.02, 0.58], explode: [1.65, 0.5, 0.75],
        why: 'Adds a quiet desk vibration alongside the sound alert.'
      }),
      {
        id: 'pill_tray', name: '7-Day Divided Carousel Tray', shortName: 'Pill Tray', techName: 'Food-Safe 7-Slot Removable Wheel',
        category: 'Structure', color: '#81B29A', qty: 1, priceINR: 150, priceUSD: 3.5, difficulty: 'Beginner', tool: 'None',
        searchQuery: 'round 7 day rotating pill organizer tray',
        alternative: 'Print in bright white food-safe PETG with large raised day numbers.',
        simple: 'A lift-out segmented wheel that separates each day’s pills clearly so there is never any guesswork.',
        why: `Makes refilling ${cleanDevice} once a week super quick and safe.`,
        specs: ['Smooth rounded scoops make picking up tiny tablets easy.', 'Washes cleanly with soap and water.'],
        connectTip: 'Drops right onto the central white servo horn.',
        mistake: 'Keep away from direct bathroom steam so tablets stay dry.',
        isShell: false, layer: 4, pos: [0, 0.35, 0], explode: [0, 0.95, 0],
        geom: { type: 'pill_tray' }
      },
      clonePart('display_oled', {
        id: 'display', layer: 4, pos: [0, -0.35, 1.18], explode: [0, 0.15, 2.05],
        geom: { type: 'display', w: 1.05, h: 0.58, vertical: true },
        why: 'Displays crisp large text showing the exact time and "Dose Taken".'
      }),
      clonePart('buttons', {
        id: 'buttons', layer: 4, pos: [0, 0.62, 0.92], explode: [0, 1.35, 1.25],
        why: 'One big tactile "Taken" button lets anyone silence reminders effortlessly.'
      }),
      makeShellPart(
        'shell_top', 'Clear-View Top Cover Lid', 'Top Lid', 'Snap-Fit Safety Cover w/ Slot', 5, '#F4F2ED',
        'Keeps unused days covered so only the right slot is accessible when the reminder chimes.',
        `Protects pills from dust and accidental double-dosing.`,
        ['Single open access window aligns with current day slot.', 'Rounded matte finish blends softly on a nightstand.'],
        'Twist onto top hinge posts after filling the 7-day wheel.',
        'Check the tray spins freely by hand before snapping the lid tight.',
        { type: 'shell_top', w: 2.55, d: 2.55, h: 0.24, r: 1.2, cutout: { w: 1.0, h: 0.72 } },
        [0, 0.72, 0], [0, 1.95, 0], true
      )
    );
  } else if (archetype === 'micro_eye') {
    const isAntMan = /\b(ant\s*man|ant-man|red|crimson|iron|hero)\b/.test(combined);
    const wantsGlow = /\b(night|dark|ir|infrared|glow|eye|ant\s*man|red|led)\b/.test(combined);
    const eyeAccent = isAntMan ? '#D94436' : '#38BDF8';
    const eyeShell = '#2B3138';

    archetypeLabel = 'Micro Eye Camera';
    palette = { shell: eyeShell, accent: eyeAccent };
    screenPrimary = 'LIVE CAM';
    screenSub = 'Wi-Fi mobile feed';

    parts.push(
      makeShellPart(
        'micro_eye_rear', 'Rear Micro Capsule + Heat Fins', 'Rear Shell', 'CNC Aluminum / Matte Resin Half-Sphere',
        0, eyeShell,
        'The curved back shell of the tiny eye capsule with micro ridge fins that release heat from the Wi-Fi chip during live phone streaming.',
        `Protects the battery and thumbnail board of ${cleanDevice} while keeping the silhouette clean and round.`,
        ['Built-in tiny magnetic/clip boss for mounting on collars, glasses, or props.', 'Matte dark finish minimizes reflections.', 'Scale shown zoomed in 12× so every internal piece is easy to inspect.'],
        'Seat the micro battery inside first with Kapton tape insulation, then close the front shell cleanly.',
        'Tiny sealed cameras warm up quickly — avoid airtight foam directly against the Wi-Fi metal shield.',
        { type: 'micro_eye_rear', color: eyeShell, accent: eyeAccent },
        [0, 0, -0.05], [0, 0, -1.65], true
      ),
      clonePart('micro_battery', {
        id: 'battery', layer: 1, pos: [0, 0, -0.34], explode: [0, 0.35, -0.95],
        why: `Squeezes cordless rechargeable power right inside the curved capsule so ${cleanDevice} streams straight to your phone.`
      }),
      clonePart('nano_pcb', {
        id: 'brain', layer: 2, pos: [0, 0, -0.04], explode: [0, 0, -0.15],
        why: `Smallest real off-the-shelf Wi-Fi + Camera brain (21×17.5 mm) that sends live video directly to your mobile browser.`
      }),
      clonePart('antenna', {
        id: 'antenna', layer: 2, pos: [0.58, 0.16, -0.18], rot: [0, 0, -Math.PI / 2], explode: [1.35, 0.45, -0.35],
        name: 'Flexible Internal Wi-Fi Patch Antenna',
        shortName: 'Wi-Fi Antenna',
        techName: 'Peel-and-Stick 2.4GHz FPC Micro Antenna',
        priceINR: 65, priceUSD: 1.5,
        simple: 'A paper-thin sticker antenna that hugs the inside wall so mobile video stays strong without any wire sticking out.',
        why: `Keeps your phone stream connected reliably across the room inside ${cleanDevice}.`,
        connectTip: 'Peel backing and stick flat along the non-metal inner lip of the shell.',
        mistake: 'Fully enclosed solid metal blocks Wi-Fi — leave a small plastic/resin seam or window around the antenna!'
      }),
      clonePart('micro_lens', {
        id: 'lens', layer: 3, pos: [0, 0, 0.38], explode: [0, 0, 0.85],
        why: `Gives ${cleanDevice} sharp pinhole-style mobile optics on a bendable copper flex ribbon.`
      }),
      ...(wantsGlow ? [clonePart('micro_iris', {
        id: 'iris', layer: 4, pos: [0, 0, 0.62], explode: [0, 0, 1.48],
        geom: { type: 'micro_iris', ledColor: eyeAccent },
        why: `Creates the signature glowing insect-eye halo and illuminates close-up dark spaces.`
      })] : []),
      makeShellPart(
        'micro_eye_front', 'Front Compound-Eye Lens Bezel', 'Front Shell', 'Anodized / Resin Dome + Glass Optic Port',
        5, eyeShell,
        'The sculpted front hemisphere with an anodized iris ring that frames the pinhole camera like a miniature sci-fi insect eye.',
        `Completes the sleek spherical Ant-Man eye look of ${cleanDevice} while guarding the convex glass lens.`,
        ['Recessed lip protects the lens glass from scratches.', 'Accent glowing seam ring matches the biomimetic aesthetic.', 'Real-world build size: ~26 mm capsule (tethered 1.6 mm lens tip optional).'],
        'Snap gently onto the rear half-sphere after aligning the blue glass lens with the front opening.',
        'Always verify camera orientation on your phone screen before snapping both halves closed.',
        { type: 'micro_eye_front', color: eyeShell, accent: eyeAccent },
        [0, 0, 0.08], [0, 0, 2.22], true
      )
    );
  } else if (archetype === 'drone') {
    const isSpaceship = /\b(spaceship|ufo|saucer|sci-fi|scifi|futuristic|sleek|starship|jet|alien)\b/.test(combined);
    const wantsSpeed = /\b(fast|faster|speed|high powered|high-powered|racing|rocket|quick|rapid|eye)\b/.test(combined);
    const wantsBudget = /\b(less cost|less costly|cheap|budget|affordable|low cost)\b/.test(combined);
    const motorPts = [[-1.34, -1.06], [1.34, -1.06], [-1.34, 1.06], [1.34, 1.06]];

    archetypeLabel = isSpaceship ? 'Spaceship Drone' : (wantsSpeed ? 'High-Speed FPV Drone' : 'Quadcopter Drone');
    palette = isSpaceship
      ? { shell: '#E6E9EE', accent: '#38BDF8' }
      : { shell: '#323942', accent: '#D9542B' };
    screenPrimary = wantsSpeed ? '120+ KM/H' : 'READY FLY';
    screenSub = isSpaceship ? 'Ducted saucer aero' : '4S high-thrust craft';

    parts.push(
      clonePart('landing_skids', {
        id: 'skids', layer: 0, pos: [0, -0.58, 0], explode: [0, -1.65, 0],
        why: `Cushions fast landings and keeps the battery belly of ${cleanDevice} off gravel or wet grass.`
      }),
      clonePart('drone_battery', {
        id: 'battery', layer: 1, pos: [0, -0.24, 0], explode: [0, -0.95, 0.35],
        priceINR: wantsBudget ? 1250 : 1850,
        priceUSD: wantsBudget ? 16.0 : 24.0,
        why: wantsSpeed
          ? `Delivers huge instant electrical punch so ${cleanDevice} accelerates much faster than normal camera drones.`
          : `Powers all 4 high-speed motors and the autopilot stack inside ${cleanDevice}.`
      }),
      makeShellPart(
        'drone_frame',
        isSpaceship ? 'Ducted Saucer Carbon Frame' : 'Carbon-Fiber X-Frame Chassis',
        isSpaceship ? 'Saucer Frame' : 'Carbon Frame',
        isSpaceship ? '5" Carbon Deck + Ducted Aero Rings' : '5" 4mm Carbon-Fiber X-Frame',
        1, '#262B31',
        isSpaceship
          ? 'The tough lightweight skeleton with circular duct guards wrapping each spinning rotor — giving that unmistakable flying-saucer silhouette.'
          : 'The stiff, ultra-light carbon X-shaped skeleton that holds all 4 motors far apart for razor-sharp turns.',
        `Keeps ${cleanDevice} super strong yet feather-light — every gram saved boosts top speed and flight time.`,
        isSpaceship
          ? ['Ducted outer shrouds protect props and create a futuristic sci-fi spaceship profile.', 'Rigid carbon center plate resists crashes.', 'Built-in glow strip slots for high-speed tracking in the sky.']
          : ['Real woven carbon fiber is stronger than steel by weight.', 'Symmetric X-shape balances turns evenly in every direction.'],
        'Bolt the bottom deck first, mount the 4 motors on the arm tips, then strap the flight battery tightly underneath.',
        'Always check frame screws after hard landings — carbon edges are stiff and should be sanded lightly if you cut custom plates.',
        { type: 'drone_frame', spaceship: isSpaceship, motorPts },
        [0, 0, 0], [0, -0.2, 0], true
      ),
      clonePart('flight_controller', {
        id: 'flight_stack', layer: 2, pos: [0, 0.14, 0], explode: [0, 0.35, 0],
        priceINR: wantsBudget ? 2200 : 3400,
        priceUSD: wantsBudget ? 32.0 : 49.0,
        why: `Keeps ${cleanDevice} balanced hundreds of times per second so extreme speed stays smooth and controllable.`
      }),
      clonePart('rc_receiver', {
        id: 'receiver', layer: 2, pos: [0, 0.24, -0.68], rot: [0.35, 0, 0], explode: [0, 0.55, -1.45],
        why: 'Gives zero-delay steering from your handheld radio controller even hundreds of meters away.'
      }),
      clonePart('drone_motors', {
        id: 'motors', layer: 3, pos: [0, 0.08, 0], explode: [0, 0.72, 0],
        geom: { type: 'drone_motors', motorPts, accent: palette.accent },
        priceINR: wantsBudget ? 1850 : 2800,
        priceUSD: wantsBudget ? 26.0 : 38.0,
        why: wantsSpeed
          ? `High-KV brushless motors spin furiously to rocket ${cleanDevice} at blistering acceleration.`
          : `Four brushless outrunners supply smooth, quiet, dependable lift for ${cleanDevice}.`
      }),
      clonePart('drone_props', {
        id: 'props', layer: 3, pos: [0, 0.34, 0], explode: [0, 1.25, 0],
        geom: { type: 'drone_props', motorPts, spaceship: isSpaceship },
        why: isSpaceship
          ? 'Compact 4-blade shrouded rotors sit cleanly inside the saucer ducts for dramatic sci-fi look and crisp thrust.'
          : 'Color-coded 3-blade racing props turn raw motor power into instant high-speed lift.'
      }),
      clonePart('led_ring', {
        id: 'leds', layer: 4, pos: [0, 0.28, 0], explode: [0, 1.55, 0],
        geom: { type: 'led_ring', r: isSpaceship ? 0.92 : 0.72, ledColor: isSpaceship ? '#38BDF8' : '#FFD166' },
        why: 'Bright rear/belly glow lights let your eyes spot orientation instantly when flying fast.'
      }),
      clonePart('camera', {
        id: 'fpv_cam', layer: 4, pos: [0, 0.26, 0.98], rot: [Math.PI / 2 - 0.32, 0, 0], explode: [0, 0.6, 1.75],
        name: 'Tilted FPV Speed Camera',
        shortName: 'FPV Camera',
        why: `Tilted upward so when ${cleanDevice} leans forward at high speed, the live camera view looks straight ahead!`
      }),
      makeShellPart(
        'drone_canopy',
        isSpaceship ? 'Aero Spaceship Canopy Shell' : 'Streamlined Racing Canopy',
        isSpaceship ? 'Spaceship Shell' : 'Aero Canopy',
        isSpaceship ? '3D-Printed Lightweight PETG / Polycarbonate Shell' : 'Lightweight Molded Racing Pod',
        5, palette.shell,
        isSpaceship
          ? 'A smooth, tear-drop metallic shell with a dark cockpit visor, dorsal speed fin, and glowing rear thruster vents — turning a regular quadcopter into a true mini spaceship!'
          : 'A sleek curved cover that shields delicate electronics from crashes and slices cleanly through the air.',
        `Cuts air drag so ${cleanDevice} moves dramatically faster and gives it its exact signature look.`,
        isSpaceship
          ? ['Print thin (1.2mm walls) in lightweight PETG or LW-PLA to keep flight weight low.', 'Tinted polycarbonate visor window shields the nose camera.', 'Dorsal fin helps directional stability at top speed.']
          : ['Low-drag teardrop profile adds speed and protects boards in tumbles.', 'Vented sides prevent electronics overheating.'],
        'Snap gently over the top 4 standoffs after verifying every wire is tucked clear of the spinning blades.',
        'Every extra 50g of shell plastic slows acceleration — keep canopy walls thin and hollow!',
        { type: 'drone_canopy', spaceship: isSpaceship, color: palette.shell },
        [0, 0.42, 0], [0, 1.92, 0], true
      )
    );
  } else if (archetype === 'rover') {
    archetypeLabel = 'Wheeled Robot';
    palette = { shell: '#303840', accent: '#D9542B' };
    screenPrimary = 'LIVE CAM';
    screenSub = 'Path clear · 88% batt';
    parts.push(
      makeShellPart(
        'shell_bottom', 'Lower Chassis Deck Plate', 'Chassis Deck', '3mm Rigid Acrylic/Aluminum Plate', 0, '#303840',
        'The strong flat spine that bolts all 4 motors, battery, and sensors together cleanly.',
        `Gives ${cleanDevice} a rigid, wobble-free frame that handles bumps easily.`,
        ['Pre-drilled mounting grid fits standard maker brackets.', 'Low center of gravity stops flipping on fast turns.'],
        'Bolt motor brackets underneath first, then standoffs on top.',
        'Use nylon locknuts or a tiny dab of thread-lock so driving vibrations never loosen bolts.',
        { type: 'shell_bottom', w: 2.4, d: 2.2, h: 0.22, r: 0.28, color: '#303840' },
        [0, -0.35, 0], [0, -0.85, 0], true
      ),
      clonePart('wheels_set', {
        id: 'wheels', layer: 0, pos: [0, -0.45, 0], explode: [0, -1.55, 0],
        why: 'Four grippy powered wheels roll smoothly over tile, wood, and low rugs.'
      }),
      clonePart('battery_18650', {
        id: 'battery', layer: 1, pos: [0, -0.05, -0.25], explode: [-1.45, 0.05, -0.5],
        why: 'Delivers strong bursts of current for climbing rug edges.'
      }),
      clonePart('standoffs', {
        id: 'standoffs', layer: 1, pos: [0, 0.08, 0], explode: [1.4, 0, 0],
        geom: { type: 'standoffs', w: 1.9, d: 1.6 },
        why: 'Creates a protective double-decker bay for the brain and camera.'
      }),
      clonePart(wantsCamera ? 'esp32_cam' : 'esp32', {
        id: 'brain', layer: 2, pos: [0, 0.28, 0], explode: [0, 0.55, 0],
        why: 'Streams live video to your phone and turns drive commands into wheel motion.'
      }),
      clonePart('wire_harness', {
        id: 'wires', layer: 2, pos: [0.35, 0.16, 0.15], explode: [1.55, 0.45, 0.4],
        why: 'Connects the motor driver, sonar eyes, and battery cleanly.'
      }),
      clonePart('ultrasonic', {
        id: 'ultrasonic', layer: 3, pos: [0, 0.22, 1.15], explode: [0, 0.25, 1.95],
        why: 'Acts as automatic bumper eyes to stop before crashing into chairs or stairs.'
      }),
      clonePart('camera', {
        id: 'camera', layer: 4, pos: [0, 0.55, 0.72], rot: [Math.PI / 2, 0, 0], explode: [0, 1.25, 1.35],
        why: 'Sends a real-time peek to your phone from floor level.'
      }),
      makeShellPart(
        'shell_top', 'Protective Upper Bumper Shell', 'Top Armor', 'Snap-Off Matte Shell w/ Vent', 5, '#E9E6DE',
        'Keeps dust, pet hair, and accidental table drops away from the fragile electronics.',
        `Gives ${cleanDevice} a clean friendly toy-like exterior with no exposed wires.`,
        ['Lifts off in seconds for battery swaps.', 'Front cutout gives the camera and sonar a clear view.'],
        'Rest onto the 4 top standoffs and fasten with thumb screws.',
        'Leave room around the wheel arches so tires never rub.',
        { type: 'shell_top', w: 2.35, d: 2.15, h: 0.28, r: 0.42, color: '#E9E6DE' },
        [0, 0.65, 0], [0, 1.75, 0], true
      )
    );
  } else if (archetype === 'wearable') {
    const wants4G = /\b(4g|lte|sim|cellular|standalone|no phone|independent)\b/.test(combined);
    archetypeLabel = 'AI Touch Watch';
    palette = { shell: '#606973', accent: '#38BDF8' };
    screenPrimary = 'AI READY';
    screenSub = 'Tap · Speak · Listen';

    parts.push(
      makeShellPart(
        'watch_backplate', 'Sealed Backplate & Gasket', 'Backplate', 'CNC Metal Back + Silicone O-Ring Seal',
        0, '#4B5563',
        'The shield underneath that sits comfortably against your wrist and seals out sweat, dust, and splashes.',
        `Keeps moisture away from ${cleanDevice}'s battery and circuit boards.`,
        ['Magnetic pogo charging window in center.', 'Rubber gasket ring compresses tight when screwed down.'],
        'Seat the orange silicone O-ring into the rim groove before tightening the 4 mini corner screws.',
        'Check the rubber seal never pinches sideways when snapping the back shut.',
        { type: 'watch_backplate' },
        [0, -0.45, 0], [0, -1.65, 0], true
      ),
      {
        id: 'watch_strap', name: 'Soft Silicone Watch Straps', shortName: 'Silicone Strap', nickname: 'The Wrist Hugger',
        techName: '20mm Quick-Release Soft Silicone Band', category: 'Structure', color: '#374151',
        qty: 1, priceINR: 180, priceUSD: 4.0, difficulty: 'Beginner', tool: 'None',
        searchQuery: '20mm soft silicone smartwatch strap stainless buckle',
        alternative: 'Swap for a breathable woven nylon sport loop.',
        simple: 'Keeps the watch comfortable, sweat-friendly, and secure on your wrist all day.',
        why: `Lets you wear ${cleanDevice} smoothly without bulk or irritation.`,
        specs: ['Hypoallergenic washable silicone.', 'Quick-release spring pins swap in 5 seconds.'],
        connectTip: 'Click the small metal pin levers into the top and bottom case lugs.',
        mistake: 'Rinse off sweat after workouts to keep skin fresh.',
        isShell: false, layer: 0, pos: [0, -0.06, 0], explode: [0, -0.45, 0.05],
        geom: { type: 'watch_strap', color: '#374151' }
      },
      clonePart('battery_lipo', {
        id: 'battery', layer: 1, nickname: 'The Energy Tank',
        name: '3.7V LiPo Battery Pack', shortName: 'LiPo Battery',
        priceINR: 340, priceUSD: 5.5,
        geom: { type: 'battery_lipo', w: 1.05, d: 0.92, h: 0.16 },
        pos: [0, -0.24, 0], explode: [0, -0.95, 0.65],
        why: `Powers the glowing touch screen, voice audio, and AI brain of ${cleanDevice} for hours.`
      }),
      clonePart('usb_charger', {
        id: 'charger', layer: 1, nickname: 'The Heart',
        name: 'USB-C Power Board', shortName: 'Power Board',
        pos: [-0.42, -0.14, 0.34], explode: [-1.45, -0.55, 0.55],
        why: 'Charges the battery safely and delivers steady voltage to every chip.'
      }),
      clonePart('watch_pcb_round', {
        id: 'brain', layer: 2, nickname: 'The Central Brain',
        pos: [0, -0.02, 0], explode: [0, 0.08, 0],
        why: `Controls the round touch screen, listens to your voice, and connects ${cleanDevice} directly to cloud AI.`
      }),
      ...(wants4G ? [clonePart('lte_module', {
        id: 'lte_mod', layer: 2, nickname: 'The Messenger',
        pos: [0.58, 0.04, -0.22], explode: [1.45, 0.25, -0.45],
        why: 'Connects straight to 4G mobile towers with a Nano-SIM — talk to AI anywhere with zero phone needed!'
      })] : []),
      clonePart('mems_mic', {
        id: 'mic', layer: 3, nickname: 'The Ears',
        pos: [-0.52, 0.12, 0.42], explode: [-1.42, 0.48, 0.68],
        why: 'Captures your spoken questions crisply and turns voice into digital sound.'
      }),
      clonePart('speaker', {
        id: 'speaker', layer: 3, nickname: 'The Mouth',
        name: 'Mini Speaker & Amplifier', shortName: 'Speaker + Amp',
        geom: { type: 'speaker' },
        pos: [0.46, 0.14, 0.32], explode: [1.35, 0.52, 0.62],
        why: `Makes ${cleanDevice}'s spoken AI answers loud, crisp, and easy to hear.`
      }),
      clonePart('vibration', {
        id: 'vibration', layer: 3, nickname: 'Buzz Alert',
        pos: [0.48, 0.06, -0.46], explode: [1.48, 0.22, -0.82],
        why: 'Taps your wrist gently when AI is listening or done thinking.'
      }),
      clonePart('led_ring', {
        id: 'led_ring', layer: 3, nickname: 'The Mood Light',
        name: 'Status LED Ring', shortName: 'LED Ring',
        geom: { type: 'led_ring', r: 0.78, ledColor: '#38BDF8' },
        pos: [0, 0.18, 0], explode: [0, 0.65, 0],
        why: 'Glows different colors to show at a glance whether AI is listening, thinking, or speaking.'
      }),
      makeShellPart(
        'watch_case', 'Watch Case Frame & Side Button', 'Watch Case', 'Machined Aluminum Body + Push-to-Talk Button',
        4, '#606973',
        'The tough sculpted frame holding every board snugly together — with a crisp side button to wake the AI.',
        `Protects ${cleanDevice} from everyday bumps and gives you tactile push-to-talk control.`,
        ['Press side button to start talking instantly.', 'Side lugs fit standard 20mm straps.'],
        'Lower the internal electronics stack carefully through the open center ring.',
        'Keep the tiny microphone side pinhole completely unblocked.',
        { type: 'watch_case', color: '#606973' },
        [0, 0.12, 0], [0, 1.05, 0], true
      ),
      {
        id: 'watch_screen', name: 'AMOLED Touch Screen & Glass', shortName: 'Touch Screen', nickname: 'The Face',
        techName: '1.28"/1.69" Round AMOLED Capacitive Touch + Glass', category: 'Screen', color: '#2B6CB0',
        qty: 1, priceINR: 920, priceUSD: 14.0, difficulty: 'Beginner+', tool: 'None',
        searchQuery: '1.28 inch round capacitive touch display module',
        alternative: 'Cheaper non-AMOLED IPS LCD works cleanly too and saves ~₹400.',
        simple: 'Displays glowing AI voice waveforms, replies, and tracks every finger tap through scratch-resistant tempered glass.',
        why: `Gives ${cleanDevice} an expressive, responsive face that feels like a flagship smartwatch.`,
        specs: ['Vibrant high-contrast circular display.', 'Scratch-resistant curved glass top.'],
        connectTip: 'Snap the amber display ribbon gently into the brain board connector before seating into the top bezel.',
        mistake: 'Never yank the thin amber ribbon — lift the latch gently with a fingernail.',
        isShell: false, layer: 5, pos: [0, 0.34, 0], explode: [0, 1.85, 0],
        geom: { type: 'watch_screen' }
      }
    );
    parts.forEach((p) => { if (!p.nickname && p.isShell) p.nickname = p.id === 'watch_case' ? 'The Armor' : 'The Shield'; });
  } else {
    // General adaptable chassis: handheld, hub, wearable, wall
    const isHub = archetype === 'hub';
    const isWear = archetype === 'wearable';
    const isWall = archetype === 'wall';

    archetypeLabel = isHub ? 'Smart Desk Hub' : isWear ? 'Wearable Device' : isWall ? 'Wall Sensor Unit' : 'Handheld Device';
    palette = isHub
      ? { shell: '#EFECE6', accent: '#35607A' }
      : isWear
        ? { shell: '#2B333C', accent: '#D9542B' }
        : isWall
          ? { shell: '#F4F2ED', accent: '#3A7D68' }
          : { shell: '#EEEBE3', accent: '#D9542B' };

    if (wantsAir) { screenPrimary = 'AQI 32'; screenSub = 'Fresh Air · 24°C · 48%'; }
    else if (isHub) { screenPrimary = '10:42'; screenSub = 'Quiet Room · 42 dB'; }
    else if (isWear) { screenPrimary = '74 BPM'; screenSub = 'Ready · 92% Battery'; }
    else if (isWall) { screenPrimary = 'ARMED'; screenSub = 'No motion · All clear'; }
    else { screenPrimary = 'ACTIVE'; screenSub = fnList[0] || 'Running smoothly'; }

    const shellW = isWear ? 1.55 : isHub ? 2.45 : isWall ? 2.35 : 2.75;
    const shellD = isWear ? 1.65 : isHub ? 2.45 : isWall ? 2.35 : 1.85;
    const shellR = isHub ? 1.15 : isWear ? 0.45 : 0.36;

    parts.push(
      makeShellPart(
        'shell_bottom',
        isWall ? 'Rear Housing & Backplate' : 'Bottom Enclosure Shell',
        'Bottom Shell',
        'Matte ABS / 3D-Printed PETG Base',
        0,
        palette.shell,
        'The strong protective back half that holds the battery, screws, and electronics safely away from fingers and spills.',
        `Forms the durable backbone of ${cleanDevice}.`,
        ['Rounded pocket-friendly corners.', 'Internal bosses keep circuit boards centered without glue.'],
        'Start assembly here — press rubber feet underneath and insert the battery first.',
        'Double-check cutouts match your USB port side before printing.',
        { type: 'shell_bottom', w: shellW, d: shellD, h: isHub ? 0.92 : 0.48, r: shellR, color: palette.shell },
        [0, -0.45, 0],
        [0, -1.55, 0],
        true
      )
    );

    if (isWear) {
      parts.push({
        id: 'strap', name: 'Soft Silicone Wrist Strap', shortName: 'Wrist Strap', techName: '20mm Quick-Release Silicone Band',
        category: 'Structure', color: '#45505B', qty: 1, priceINR: 150, priceUSD: 4.0, difficulty: 'Beginner', tool: 'None',
        searchQuery: '20mm soft silicone watch strap quick release',
        alternative: 'Swap for a stretchy nylon loop or sturdy shirt-clip attachment.',
        simple: 'Comfortable sweat-friendly strap that keeps the device snug against your skin all day.',
        why: `Lets you wear ${cleanDevice} effortlessly with zero bulk.`,
        specs: ['Hypoallergenic washable silicone.', 'Quick-release spring pins swap in 5 seconds.'],
        connectTip: 'Click the tiny metal pin levers into the side lug slots on the case.',
        mistake: 'Rinse off salt/sweat occasionally to keep skin comfortable.',
        isShell: false, layer: 0, pos: [0, -0.35, 0], explode: [0, -0.75, -1.35],
        geom: { type: 'strap', color: '#39434D' }
      });
    }

    if (isWall) {
      parts.push({
        id: 'wall_mount', name: 'Easy Snap-On Wall Plate', shortName: 'Wall Plate', techName: 'Twist-Lock Mounting Bracket',
        category: 'Structure', color: '#C5C0B4', qty: 1, priceINR: 80, priceUSD: 2.0, difficulty: 'Beginner', tool: 'Screwdriver',
        searchQuery: 'universal sensor wall mounting bracket plate',
        alternative: 'Use heavy-duty removable Command strips for renter-friendly walls.',
        simple: 'Screws or sticks to the wall once, then your main device twists off anytime you want to recharge it.',
        why: `Keeps ${cleanDevice} mounted flush and easy to remove for battery charging.`,
        specs: ['Hidden screw holes for a clean look.', 'Works with drywall anchors or adhesive strips.'],
        connectTip: 'Attach plate flat to the wall first, then slide the device downward until it clicks.',
        mistake: 'Do not stick directly onto peeling paint or damp wallpaper.',
        isShell: false, layer: 0, pos: [0, -0.88, 0], explode: [0, -2.35, 0],
        geom: { type: 'wall_mount' }
      });
    }

    parts.push(
      clonePart(batteryKey, {
        id: 'battery', layer: 1,
        pos: isHub ? [0, -0.45, -0.15] : [-0.25, -0.25, 0],
        explode: [-0.9, -0.85, 0.25],
        why: wantsWallPower ? `Provides seamless backup power whenever ${cleanDevice} is unplugged.` : `Lets ${cleanDevice} run cordless all day.`
      }),
      clonePart('usb_charger', {
        id: 'charger', layer: 1,
        pos: [shellW * 0.34, -0.28, -0.2],
        explode: [1.45, -0.65, -0.2],
        why: 'Lets you recharge safely using any everyday phone USB-C charger.'
      }),
      clonePart('standoffs', {
        id: 'standoffs', layer: 1,
        pos: [0, -0.05, 0],
        explode: [0, -0.35, 0],
        geom: { type: 'standoffs', w: shellW * 0.68, d: shellD * 0.62 },
        why: 'Holds the delicate circuit board safely elevated above the battery.'
      }),
      clonePart(brainKey, {
        id: 'brain', layer: 2,
        pos: [0, 0.1, 0],
        explode: [0, 0.1, 0],
        why: `Runs the smart logic behind "${fnList[0] || cleanDevice}" and handles any wireless alerts.`
      }),
      clonePart('wire_harness', {
        id: 'wires', layer: 2,
        pos: [0.35, 0.18, 0.35],
        explode: [1.55, 0.35, 0.65],
        why: 'Snap-on color-coded wires link every part with zero soldering.'
      })
    );

    // Add sensors & outputs dynamically based on the user's plain-English Functions!
    let sx = -0.68;
    const nextSensorPos = () => {
      const p = [sx, 0.32, 0.15];
      sx += 0.72;
      return p;
    };

    if (wantsAir) {
      parts.push(clonePart('air_sensor', {
        id: 'air_sensor', layer: 3, pos: nextSensorPos(), explode: [-1.55, 0.72, 0.35],
        why: `Reads air cleanliness, humidity, and comfort levels for ${cleanDevice}.`
      }));
    }
    if (wantsMotion) {
      parts.push(clonePart('pir_sensor', {
        id: 'pir_sensor', layer: 3, pos: nextSensorPos(), explode: [1.45, 0.85, 0.7],
        why: `Wakes up ${cleanDevice} immediately when someone enters the room.`
      }));
    }
    if (wantsDistance) {
      parts.push(clonePart('ultrasonic', {
        id: 'ultrasonic', layer: 3, pos: [0, 0.2, shellD * 0.52], explode: [0, 0.55, 1.85],
        why: 'Measures exact distance or fill level reliably even in the dark.'
      }));
    }
    if (wantsCamera) {
      parts.push(clonePart('camera', {
        id: 'camera', layer: 3, pos: nextSensorPos(), explode: [0.85, 0.85, 1.2],
        why: `Gives ${cleanDevice} clear visual snapshots when triggered.`
      }));
    }
    if (wantsGps) {
      parts.push(clonePart('gps', {
        id: 'gps', layer: 3, pos: nextSensorPos(), explode: [-1.35, 0.95, -0.55],
        why: `Tracks outdoor map coordinates with zero monthly subscription.`
      }));
    }
    if (wantsSound || isHub) {
      parts.push(clonePart('speaker', {
        id: 'speaker', layer: 3, pos: [0, 0.25, -0.25], explode: [-1.35, 0.8, -0.85],
        why: `Plays clear spoken alerts, chimes, or audio right from ${cleanDevice}.`
      }));
    }
    if (wantsBuzzer && !wantsSound) {
      parts.push(clonePart('buzzer', {
        id: 'buzzer', layer: 3, pos: [0.78, 0.28, -0.28], explode: [1.55, 0.75, -0.55],
        why: 'Gives instant friendly audio chimes when an alert triggers.'
      }));
    }
    if (wantsVibe || isWear) {
      parts.push(clonePart('vibration', {
        id: 'vibration', layer: 3, pos: [-0.42, 0.26, -0.32], explode: [-1.45, 0.55, -0.8],
        why: 'Delivers quiet silent tap alerts you can feel right away.'
      }));
    }
    if (wantsLight) {
      parts.push(clonePart('led_ring', {
        id: 'led_ring', layer: 3, pos: [0, 0.34, 0], explode: [0, 1.05, 0],
        geom: { type: 'led_ring', r: isWear ? 0.52 : 0.76, ledColor: wantsAir ? '#5FD3A2' : '#FFD166' },
        why: 'Shows status at a single glance across the room with gentle color glow.'
      }));
    }
    if (wantsServo) {
      parts.push(clonePart('servo', {
        id: 'servo', layer: 3, pos: [0.68, 0.26, 0.25], explode: [1.65, 0.75, 0.55],
        why: 'Moves latches, dials, or flaps automatically on command.'
      }));
    }
    if (wantsSolar) {
      parts.push(clonePart('solar_panel', {
        id: 'solar', layer: 5, pos: [0, 0.82, 0], explode: [0, 2.35, 0],
        geom: { type: 'solar_panel', w: shellW * 0.72, d: shellD * 0.65 },
        why: 'Tops up the battery passively whenever resting in sunlight.'
      }));
    }
    if (wantsWifi && /long|outdoor|backyard|garage|far|farm/.test(combined)) {
      parts.push(clonePart('antenna', {
        id: 'antenna', layer: 4, pos: [shellW * 0.44, 0.4, -shellD * 0.36], explode: [1.55, 1.2, -0.95],
        why: 'Extends wireless signal cleanly through thick walls and outdoor yards.'
      }));
    }

    // Fallback sensor if user gave very generic idea so device still feels rich
    if (parts.filter((p) => p.category === 'Sensor').length === 0) {
      parts.push(clonePart('air_sensor', {
        id: 'sensor_env', layer: 3, pos: [-0.62, 0.3, 0.1], explode: [-1.5, 0.75, 0.25],
        why: `Senses temperature & surrounding conditions so ${cleanDevice} adapts intelligently.`
      }));
    }

    if (wantsScreen) {
      parts.push(clonePart('display_oled', {
        id: 'display', layer: 4,
        pos: [0, 0.44, -0.05], explode: [0, 1.25, 0],
        geom: { type: 'display', w: Math.min(1.55, shellW * 0.56), h: Math.min(0.95, shellD * 0.48) },
        why: `Shows simple plain-English readouts on ${cleanDevice} without pulling out your phone.`
      }));
    }

    if (wantsDial) {
      parts.push(clonePart('dial', {
        id: 'dial', layer: 4, pos: [shellW * 0.34, 0.46, shellD * 0.26], explode: [1.35, 1.45, 0.85],
        why: 'Makes tweaking settings smooth and intuitive by touch.'
      }));
    } else {
      parts.push(clonePart('buttons', {
        id: 'buttons', layer: 4, pos: [0, 0.42, shellD * 0.36], explode: [0, 1.15, 1.05],
        why: 'Gives anyone instant one-press control for power, mode, or snooze.'
      }));
    }

    if (wantsSeal) {
      parts.push(clonePart('gasket', {
        id: 'gasket', layer: 4, pos: [0, 0.3, 0], explode: [0, 0.85, 0],
        geom: { type: 'gasket', w: shellW - 0.16, d: shellD - 0.16 },
        why: `Keeps splashes, kitchen steam, and dust out of ${cleanDevice}.`
      }));
    }

    parts.push(
      makeShellPart(
        'shell_top', 'Front Protective Bezel & Glass', 'Top Shell', 'Matte ABS Shell + Clear Acrylic Window', 5, palette.shell,
        'The smooth outer face you actually see and hold every day — with a recessed clear window protecting the screen.',
        `Gives ${cleanDevice} a clean, finished consumer-product look while shielding every sensitive component.`,
        ['Rounded ergonomic edges feel great in the hand.', 'Clear lens window keeps fingerprints and dust off the OLED screen.'],
        'Lower gently onto the rubber seal and secure with the bottom screws.',
        'Peel both protective films off the clear acrylic window before snapping it shut!',
        {
          type: 'shell_top',
          w: shellW,
          d: shellD,
          h: 0.28,
          r: shellR,
          color: palette.shell,
          cutout: wantsScreen ? { w: Math.min(1.62, shellW * 0.58), h: Math.min(1.0, shellD * 0.5) } : null
        },
        [0, 0.58, 0],
        [0, 2.05, 0],
        true
      )
    );
  }

  const { steps, connections } = buildStepsAndConnections(parts, cleanDevice, archetype);
  const summary = summarizeToolsAndSafety(parts);

  return {
    title: cleanDevice,
    idea: cleanIdea,
    functions: fnList,
    archetype,
    archetypeLabel,
    palette,
    screenPrimary,
    screenSub,
    engineLabel: 'Smart Local',
    parts,
    steps,
    connections,
    summary
  };
}

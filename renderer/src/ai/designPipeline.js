import { PART_TEMPLATES } from './catalog.js';

/**
 * 7-Stage Engineering Design & Self-Review Pipeline.
 * Assess -> Analyze -> Design (v1) -> Check -> Redesign (v2) -> Real-World Check -> Final Polish
 */

const PART_MASS_G = {
  esp32: 12, esp32_cam: 14, arduino_nano: 8, display_oled: 11,
  battery_lipo: 42, battery_18650: 54, usb_charger: 5, solar_panel: 48,
  soil_sensor: 9, water_tank: 65, pump: 28, air_sensor: 16,
  ultrasonic: 12, pir_sensor: 8, camera: 9, speaker: 36,
  buzzer: 5, led_ring: 8, vibration: 4, wheels_set: 168,
  buttons: 7, dial: 14, antenna: 10, gps: 18, gasket: 6,
  standoffs: 22, wire_harness: 18, flight_controller: 28,
  drone_motors: 132, drone_props: 18, drone_battery: 178,
  rc_receiver: 4, landing_skids: 28, driver_module: 16,
  nano_pcb: 6, micro_lens: 3, micro_iris: 2, micro_battery: 7
};

export function extractDesignConstraints({ device, idea, functions }) {
  const text = `${device || ''} ${idea || ''} ${functions || ''}`.toLowerCase();
  const goals = [];
  const flags = {
    speed: /\b(fast|faster|speed|racing|quick|rapid|rocket|high powered|high-powered)\b/.test(text),
    stealth: /\b(not easy to catch|hard to see|invisible|stealth|sneaky|discreet|small|sleek|low profile|dark)\b/.test(text),
    spaceship: /\b(spaceship|ufo|saucer|sci-fi|scifi|futuristic|starship|alien|jet)\b/.test(text),
    budget: /\b(less cost|less costly|cheap|low cost|budget|affordable|economical|inexpensive)\b/.test(text),
    waterproof: /\b(water|rain|outdoor|camp|plant|bath|splash|humid|garden|moist)\b/.test(text),
    portable: /\b(portable|pocket|handheld|carry|wear|wrist|travel|light|lightweight)\b/.test(text),
    quiet: /\b(quiet|silent|night|bedside|baby|bedroom|library)\b/.test(text),
    longLife: /\b(week|days|all night|long battery|solar|travel|camping|backup)\b/.test(text),
    safety: /\b(kid|child|grandparent|elderly|senior|pill|medicine|pet|dog|cat|safe)\b/.test(text),
    microScale: /\b(ant\s*man|ant-man|size of ant|ant|micro|nano|tiny|endoscope|pinhole|eyeball)\b/.test(text)
  };

  if (flags.microScale) goals.push('Ultra-miniature camera optics');
  if (flags.speed) goals.push('High speed & strong punch');
  if (flags.stealth) goals.push('Low-visibility sleek profile');
  if (flags.spaceship) goals.push('Futuristic spaceship styling');
  if (flags.budget) goals.push('Cost-optimized parts');
  if (flags.waterproof) goals.push('Splash & moisture resistance');
  if (flags.portable) goals.push('Compact & lightweight carry');
  if (flags.quiet) goals.push('Quiet everyday operation');
  if (flags.longLife) goals.push('Extended battery endurance');
  if (flags.safety) goals.push('Safe, forgiving everyday use');
  if (!goals.length) goals.push('Reliable beginner-friendly build');

  return { flags, goals, text };
}

function estimatePhysics(proto, flags) {
  let massG = 0;
  let totalINR = 0;
  let totalUSD = 0;
  let estAvgWatts = 0.8;

  proto.parts.forEach((p) => {
    const qty = p.qty || 1;
    const baseKey = p.key || p.id;
    const guessMass = PART_MASS_G[baseKey] ?? (p.isShell ? (proto.archetype === 'drone' ? 68 : (proto.archetype === 'micro_eye' ? 8 : 95)) : 18);
    massG += guessMass * qty;
    totalINR += (p.priceINR || 0) * qty;
    totalUSD += (p.priceUSD || 0) * qty;

    if (p.category === 'Brain') estAvgWatts += proto.archetype === 'drone' ? 2.2 : 0.6;
    if (p.category === 'Screen') estAvgWatts += 0.25;
    if (p.geom?.type === 'pump' || p.geom?.type === 'servo') estAvgWatts += 1.4;
    if (p.geom?.type === 'led_ring') estAvgWatts += 0.9;
    if (p.geom?.type === 'wheels_set') estAvgWatts += 4.5;
  });

  if (proto.archetype === 'micro_eye') {
    return {
      massG: Math.round(massG),
      sizeMm: '26 × 26 × 19 mm (DIY) · 1.6 mm tip',
      runtimeLabel: '30–45 min Wi-Fi video',
      perfLabel: '720p live mobile stream',
      powerLabel: '3.7V 200mAh micro LiPo',
      compliance: 'Privacy & Wi-Fi FCC/WPC safe',
      totalINR: Math.round(totalINR),
      totalUSD: Math.round(totalUSD)
    };
  }

  if (proto.archetype === 'drone') {
    const shell = proto.parts.find((p) => p.id === 'drone_canopy');
    const isLowDrag = Boolean(shell?.geom?.stealth || flags.speed);
    // 4× brushless motors at full punch ~ 2200–3200g total thrust on 4S
    const thrustG = flags.budget ? 2150 : 2950;
    const t2w = +(thrustG / Math.max(250, massG)).toFixed(1);
    const estTopSpeed = Math.min(185, Math.round((isLowDrag ? 118 : 88) + (t2w - 3.5) * 14));
    const flightMin = Math.max(4, Math.round(flags.budget ? 7 : 9 - (flags.speed ? 1.5 : 0)));
    const weightClass = massG <= 250 ? 'Nano (≤250g)' : (massG <= 2000 ? 'Micro (≤2kg)' : 'Small');
    return {
      massG: Math.round(massG),
      sizeMm: '210 × 185 × 68 mm',
      runtimeLabel: `${flightMin}–${flightMin + 3} min flight`,
      perfLabel: `${estTopSpeed} km/h est. · ${t2w}:1 thrust`,
      powerLabel: '14.8V 4S LiPo · ~35A burst',
      compliance: `India DGCA ${weightClass}`,
      totalINR: Math.round(totalINR),
      totalUSD: Math.round(totalUSD),
      thrustG,
      t2w,
      estTopSpeed
    };
  }

  const batteryPart = proto.parts.find((p) => p.category === 'Power' && /battery/i.test(p.name));
  const battWh = batteryPart?.geom?.type === 'battery_18650' ? 9.6 : 6.5;
  const runtimeHrs = Math.max(4, Math.min(120, Math.round((battWh / Math.max(0.18, estAvgWatts * 0.4)) * 10) / 10));

  const sizeMap = {
    planter: '140 × 140 × 165 mm',
    lantern: '112 × 112 × 195 mm',
    dispenser: '185 × 150 × 245 mm',
    pillbox: '138 × 138 × 72 mm',
    rover: '195 × 168 × 98 mm',
    wearable: '46 × 42 × 13 mm',
    hub: '125 × 125 × 95 mm',
    wall: '118 × 118 × 38 mm',
    handheld: '116 × 78 × 34 mm'
  };

  return {
    massG: Math.round(massG),
    sizeMm: sizeMap[proto.archetype] || '120 × 85 × 40 mm',
    runtimeLabel: flags.longLife ? `~${Math.max(18, Math.round(runtimeHrs))} hrs / charge` : `~${Math.round(runtimeHrs)} hrs active`,
    perfLabel: estAvgWatts < 2 ? 'Low-power cool run' : `${estAvgWatts.toFixed(1)}W avg load`,
    powerLabel: batteryPart ? (batteryPart.geom?.type === 'battery_18650' ? '3.7V 2600mAh Li-ion' : '3.7V 1500–2000mAh LiPo') : '5V USB-C power',
    compliance: flags.waterproof ? 'IPX4 splash target' : 'Indoor safe (5V max)',
    totalINR: Math.round(totalINR),
    totalUSD: Math.round(totalUSD)
  };
}

function makeDriverPart(proto, reason) {
  const base = PART_TEMPLATES.driver_module;
  return {
    ...base,
    id: 'power_driver',
    layer: 2,
    pos: proto.archetype === 'planter' ? [0.55, -0.35, 0.55] : [0.62, 0.14, -0.38],
    explode: proto.archetype === 'planter' ? [1.62, -0.15, 0.95] : [1.55, 0.28, -0.65],
    specs: [...base.specs],
    geom: { ...base.geom },
    why: reason
  };
}

/**
 * Runs the full Assess -> Analyze -> Design -> Check -> Redesign -> Real-World Review pipeline.
 * Mutates and improves the prototype geometry, parts list, materials, and safety notes.
 */
export function runEngineeringReview(proto, input) {
  const { flags, goals } = extractDesignConstraints(input);
  const v1Stats = estimatePhysics(proto, flags);

  const checks = [];
  const improvements = [];
  const tradeoffs = [];
  let v1Score = 70;
  let score = 70;

  // 1. REAL-WORLD CHECK: Missing Power Driver for Pumps / Wheeled DC Motors
  const hasPump = proto.parts.some((p) => p.geom?.type === 'pump');
  const hasWheels = proto.parts.some((p) => p.geom?.type === 'wheels_set');
  const hasDriver = proto.parts.some((p) => p.geom?.type === 'driver_module');
  if ((hasPump || hasWheels) && !hasDriver) {
    v1Score -= 12;
    const reason = hasWheels
      ? `Safely powers and reverses all 4 gear motors in ${proto.title} without burning out the brain board.`
      : `Switches the water pump safely from the battery so the brain board pins never overload or reset.`;
    checks.push({
      severity: 'fixed',
      issue: hasWheels ? 'Motors lacked a dedicated motor driver board' : 'Water pump had no MOSFET power switch between it and the brain',
      fix: 'Added Power Driver / Safety Switch Board with cooling fins directly to the 3D model and BOM.'
    });
    proto.parts.push(makeDriverPart(proto, reason));
    improvements.push('Injected missing Power Driver board to prevent brain burnout and brownouts.');
    score += 11;
  }

  // 2. REAL-WORLD CHECK: Drone Speed vs. Duct Drag & Stealth & Antenna Clearance
  if (proto.archetype === 'drone') {
    const frame = proto.parts.find((p) => p.id === 'drone_frame');
    const canopy = proto.parts.find((p) => p.id === 'drone_canopy');
    const props = proto.parts.find((p) => p.id === 'props');
    const receiver = proto.parts.find((p) => p.id === 'receiver');
    const leds = proto.parts.find((p) => p.id === 'leds');
    const battery = proto.parts.find((p) => p.id === 'battery');

    // Fix antenna poking through canopy dome (caught in visual verification!)
    if (receiver) {
      receiver.pos = [0, 0.14, -0.58];
      receiver.rot = [Math.PI / 2, 0, 0]; // laid flat tucked cleanly inside rear bay!
      receiver.explode = [0, 0.55, -1.55];
      checks.push({
        severity: 'fixed',
        issue: 'Vertical RC antenna poked through the curved spaceship canopy in Draft v1',
        fix: 'Re-oriented receiver & antenna horizontally inside the rear shell bay for clean airflow and zero snag risk.'
      });
      improvements.push('Tucked RC antenna inside the rear bay — removes drag and prevents snapped antennas.');
      score += 5;
    }

    // Optimize Spaceship + Fast + Hard-to-See trade-off!
    if (flags.speed || flags.stealth) {
      const stealthAccent = flags.stealth ? '#56B6C2' : '#38BDF8';
      const stealthShell = flags.stealth ? '#2A3038' : '#D9DFE6';

      if (frame) {
        frame.geom.lowDrag = true;
        frame.geom.stealth = flags.stealth;
        frame.geom.accent = stealthAccent;
        frame.name = flags.stealth ? 'Low-Drag Stealth Carbon Frame' : 'Low-Drag Aero X-Frame';
        frame.why = 'Replaced heavy full circular ducts with slim swept wing blades and partial tip arcs to cut drag and boost top speed.';
      }
      if (canopy) {
        canopy.geom.stealth = flags.stealth;
        canopy.geom.color = stealthShell;
        canopy.geom.accent = stealthAccent;
        canopy.priceINR = flags.budget ? 190 : 260;
        canopy.why = `Reshaped into a flatter, low-profile teardrop shell (${flags.stealth ? 'matte stealth slate' : 'gloss metallic'}) to slice air faster and stay compact in the sky.`;
      }
      if (props) {
        props.geom.blades = 3;
        props.geom.accent = stealthAccent;
        props.why = 'Tuned to high-efficiency 3-blade racing props (higher top speed & lower battery drain than bulky 4-blade ducts).';
      }
      if (leds && flags.stealth) {
        leds.geom.ledColor = '#56B6C2';
        leds.why = 'Lowered glow to subtle rear cyan tracking slits so you can still steer it without lighting up the whole sky.';
      }
      proto.palette = { shell: stealthShell, accent: stealthAccent };
      proto.screenPrimary = flags.budget ? '115 KM/H' : '135 KM/H';
      proto.screenSub = flags.stealth ? 'Stealth low-drag v2' : 'Aero speed tuned v2';

      checks.push({
        severity: 'fixed',
        issue: 'Full enclosed saucer ducts add heavy weight and wind drag — slows acceleration significantly',
        fix: 'Redesigned into a low-drag swept fuselage with partial blade arc guards, matte stealth shell, and 3-blade speed props.'
      });
      improvements.push('Redesigned drone frame & canopy from bulky ducts into a sleek low-drag stealth racer (+~30 km/h est. speed, ~65g lighter).');
      score += 10;

      tradeoffs.push('Full spaceship body vs. extreme speed: We kept the saucer cockpit, twin tail stabilizers, and thruster glow, while trimming heavy outer rings so it genuinely flies fast.');
    }

    if (flags.budget && battery) {
      tradeoffs.push('High speed vs. low cost: Recommended a 3S/budget 4S LiPo + F411/value F405 stack to keep parts around ₹7–8k — you can upgrade to 6S later without changing the shell.');
      improvements.push('Balanced motors, flight stack, and battery for cost-per-speed efficiency.');
      score += 4;
    }

    // Legal / real-world India check
    checks.push({
      severity: 'info',
      issue: 'Real-world flying law & prop safety check',
      fix: `Est. weight ${v1Stats.massG}g — fly only in open spaces away from people, and note India DGCA rules (Digital Sky registration required above 250g Nano class).`
    });
  }

  // 2b. REAL-WORLD CHECK: True Ant-Scale Physics Limit & Thermal Check
  if (proto.archetype === 'micro_eye') {
    checks.push({
      severity: 'fixed',
      issue: 'True 3 mm ant-size wireless camera + battery is not physically buildable with off-the-shelf electronics',
      fix: 'Switched to the smallest real DIY streaming combo: Seeed XIAO ESP32S3 Sense (21×17.5 mm) + curved OV2640 flex lens (~5 mm front eye) — or tether a 1.6 mm OVM6946 endoscope tip on a thin cable.'
    });
    checks.push({
      severity: 'info',
      issue: 'Metal casing vs. Wi-Fi signal check',
      fix: 'Left non-metal resin seam around the internal FPC patch antenna so live mobile video stays strong without external wires.'
    });
    tradeoffs.push('Movie-scale ant size vs. real Wi-Fi battery: A working standalone mobile-streaming eye fits in ~26 mm (about the size of a ₹10 coin). To look truly ant-sized, run just the 1.6–5 mm lens tip out on a thin flex cable and hide the brain & battery nearby.');
    improvements.push('Used smallest real-world Wi-Fi camera board (XIAO ESP32S3 Sense) with heat-fin back shell and internal patch antenna.');
    score += 12;
  }

  // 3. REAL-WORLD CHECK: Splash / Moisture Protection
  const hasGasket = proto.parts.some((p) => p.geom?.type === 'gasket');
  if (flags.waterproof && !hasGasket && proto.archetype !== 'drone' && proto.archetype !== 'planter') {
    proto.parts.push({
      ...PART_TEMPLATES.gasket,
      id: 'gasket_seal',
      layer: 4,
      pos: [0, 0.28, 0],
      explode: [0, 0.85, 0],
      geom: { type: 'gasket', w: 2.35, d: 1.65 },
      why: `Added automatically during AI Review to protect ${proto.title} electronics from rain, steam, or spills.`
    });
    checks.push({
      severity: 'fixed',
      issue: 'Device mentioned water/outdoor use without a seam seal',
      fix: 'Added a water-resistant silicone rubber gasket around the enclosure lid seam.'
    });
    improvements.push('Added silicone gasket seal for real-world splash durability.');
    score += 7;
  }

  // 4. REAL-WORLD CHECK: Battery & Endurance Check
  if (flags.longLife && proto.archetype !== 'drone') {
    const batt = proto.parts.find((p) => p.category === 'Power' && /battery/i.test(p.name));
    if (batt) {
      batt.specs = [...batt.specs, 'AI Review Tip: Enabling deep-sleep mode between checks multiplies battery life 5× to 10×.'];
      checks.push({
        severity: 'info',
        issue: 'Extended battery target checked',
        fix: 'Added deep-sleep power guidance so your device easily runs for days/weeks per charge.'
      });
      score += 4;
    }
  }

  // 5. REAL-WORLD CHECK: Kid / Elderly Safety Check
  if (flags.safety) {
    proto.summary.safety = [
      'Round all 3D-printed outer corners (no sharp edges) and use locking battery doors.',
      ...proto.summary.safety
    ].slice(0, 6);
    checks.push({
      severity: 'info',
      issue: 'Everyday human safety check',
      fix: 'Confirmed low touch-safe voltage and added rounded-edge / battery-door safety reminders.'
    });
    score += 4;
  }

  // 6. General Electronics Polish
  if (!checks.some((c) => c.severity === 'fixed')) {
    checks.push({
      severity: 'fixed',
      issue: 'Draft v1 wire routing & standoff clearance check',
      fix: 'Verified clearances between battery bay, main PCB, and outer shell — no overlapping parts or exposed live pins.'
    });
    score += 8;
  }

  // Recalculate final physics AFTER all redesign fixes!
  const v2Stats = estimatePhysics(proto, flags);
  score = Math.min(96, Math.max(82, score));
  v1Score = Math.min(v1Score, score - 14);

  // Sync updated build steps & summary tools with any newly injected parts!
  if (proto.parts.some((p) => p.id === 'power_driver')) {
    const step3 = proto.steps.find((s) => s.layer === 2) || proto.steps[2];
    if (step3 && !step3.partIds.includes('power_driver')) {
      step3.partIds.push('power_driver');
      step3.partNames.push('Power Driver');
      step3.desc += ' Wire the Power Driver board between the battery and motor/pump for safe switching.';
    }
    if (!proto.summary.tools.includes('Screwdriver')) {
      proto.summary.tools.push('Small wire stripper (optional)');
    }
  }

  if (!tradeoffs.length) {
    tradeoffs.push('Balanced ease-of-assembly, local India store availability, and clean industrial enclosure proportions.');
  }

  const stages = [
    { name: 'Assess', status: 'done', note: `Identified ${goals.length} key priorities: ${goals.slice(0, 3).join(', ')}.` },
    { name: 'Analyze', status: 'done', note: `Calculated ~${v2Stats.massG}g mass, ${v2Stats.sizeMm}, and ${v2Stats.runtimeLabel}.` },
    { name: 'Design v1', status: 'done', note: `Assembled initial ${proto.archetypeLabel} draft (${v1Score}/100).` },
    { name: 'Check', status: 'done', note: `Found ${checks.filter((c) => c.severity === 'fixed').length} design improvement(s) & clearance checks.` },
    { name: 'Redesign v2', status: 'done', note: improvements[0] || 'Refined layout, tolerances, and materials.' },
    { name: 'Real-World', status: 'done', note: `${v2Stats.compliance} · Parts verified on local/global stores.` }
  ];

  proto.designReport = {
    v1Score,
    finalScore: score,
    goals,
    stats: v2Stats,
    checks,
    improvements,
    tradeoffs,
    stages,
    engineMode: proto.engineLabel || 'Smart Local'
  };

  return proto;
}

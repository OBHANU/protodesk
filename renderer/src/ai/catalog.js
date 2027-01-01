/**
 * Region-aware supplier link builder & plain-English component catalog.
 * Every item translates technical specs into everyday layman language.
 */

export function getSuppliersForPart(part, currency = 'INR') {
  const q = encodeURIComponent(part.searchQuery || part.techName || part.name);
  const isCustomShell = part.category === 'Outer Shell' || part.category === 'Structure';

  if (currency === 'INR') {
    if (isCustomShell && part.customFab) {
      return [
        { name: 'Robu.in 3D Print Service', meta: 'Upload STL · Ships across India (3–5 days)', url: 'https://robu.in/product-category/3d-printing-services/' },
        { name: 'Wol3D / Local Print Shop', meta: 'Ask for PLA or PETG matte print', url: `https://www.google.com/search?q=${encodeURIComponent('3d printing service near me')}` },
        { name: 'Amazon India (Ready Box)', meta: 'Alternative off-the-shelf enclosure box', url: `https://www.amazon.in/s?k=${encodeURIComponent('abs project enclosure box')}` }
      ];
    }
    return [
      { name: 'Robu.in', meta: 'Maker electronics · Fast India shipping', url: `https://robu.in/?s=${q}` },
      { name: 'Robocraze', meta: 'Trusted DIY kits & modules', url: `https://robocraze.com/search?q=${q}` },
      { name: 'Amazon.in', meta: 'Easy returns · Prime delivery', url: `https://www.amazon.in/s?k=${q}` },
      { name: 'Flipkart', meta: 'India marketplace comparison', url: `https://www.flipkart.com/search?q=${q}` }
    ];
  }

  // Global / USD
  if (isCustomShell && part.customFab) {
    return [
      { name: 'JLCPCB 3D Printing', meta: 'Affordable resin/FDM shells (5–8 days)', url: 'https://jlc3dp.com/' },
      { name: 'Craftcloud', meta: 'Compare local 3D print quotes worldwide', url: 'https://craftcloud3d.com/' },
      { name: 'Amazon (Ready Box)', meta: 'Off-the-shelf plastic project case', url: `https://www.amazon.com/s?k=${encodeURIComponent('abs project enclosure box')}` }
    ];
  }
  return [
    { name: 'Adafruit / SparkFun', meta: 'Beginner-friendly guides included', url: `https://www.adafruit.com/search?q=${q}` },
    { name: 'Digi-Key', meta: 'Original industrial-grade parts', url: `https://www.digikey.com/en/products/result?keywords=${q}` },
    { name: 'Amazon', meta: 'Fast shipping & starter packs', url: `https://www.amazon.com/s?k=${q}` }
  ];
}

export function formatPrice(part, currency = 'INR') {
  const qty = part.qty || 1;
  const val = (currency === 'INR' ? part.priceINR : part.priceUSD) * qty;
  if (currency === 'INR') {
    return `₹${Math.round(val).toLocaleString('en-IN')}`;
  }
  return `$${val.toFixed(val < 10 ? 2 : 0)}`;
}

export function formatTotal(parts, currency = 'INR') {
  const sum = parts.reduce((acc, p) => {
    const unit = currency === 'INR' ? p.priceINR : p.priceUSD;
    return acc + unit * (p.qty || 1);
  }, 0);
  if (currency === 'INR') return `₹${Math.round(sum).toLocaleString('en-IN')}`;
  return `$${Math.round(sum).toLocaleString('en-US')}`;
}

export const LAYER_NAMES = [
  'Base & Mounting',
  'Power & Core Structure',
  'Main Brain (PCB)',
  'Sensors & Action Parts',
  'Screen & Controls',
  'Outer Shell & Cover'
];

export const PART_TEMPLATES = {
  esp32: {
    key: 'esp32',
    name: 'Smart Wi-Fi Brain Board',
    shortName: 'Main Brain',
    techName: 'ESP32-WROOM-32 DevKit v1',
    category: 'Brain',
    color: '#1E7A56',
    qty: 1,
    priceINR: 380,
    priceUSD: 6.5,
    difficulty: 'Beginner',
    tool: 'USB cable',
    searchQuery: 'ESP32 DevKit V1 30 pin WiFi Bluetooth',
    alternative: 'Budget: ESP8266 NodeMCU (~half the price, fewer pins). Upgrade: ESP32-S3 for faster graphics and AI.',
    simple: 'Think of this as the tiny brain of your device. It wakes up, reads every sensor, decides what should happen, and sends messages to your phone.',
    specs: [
      'Built-in Wi-Fi and Bluetooth — connects to your phone or home router with zero extra chips.',
      'Gentle 3.3V electronics — safe to touch and powers small sensors directly.',
      'Programs directly from your laptop using a normal USB cable and free beginner software (Arduino IDE or ESPHome).'
    ],
    connectTip: 'Sits on the 4 brass standoffs inside the shell. Sensors and screens plug into its labelled side pins using snap-on jumper wires — no soldering needed for a first prototype.',
    mistake: 'Never plug 5V power directly into a pin labelled "3V3" — that can permanently damage the board.',
    geom: { type: 'pcb', w: 1.85, d: 1.15, boardColor: '#1C5E44' }
  },
  esp32_cam: {
    key: 'esp32_cam',
    name: 'Camera + Wi-Fi Brain Board',
    shortName: 'Brain + Cam',
    techName: 'ESP32-CAM (OV2640 module)',
    category: 'Brain',
    color: '#1E7A56',
    qty: 1,
    priceINR: 540,
    priceUSD: 9.0,
    difficulty: 'Beginner+',
    tool: 'USB adapter',
    searchQuery: 'ESP32-CAM OV2640 with USB programmer MB',
    alternative: 'Upgrade: Raspberry Pi Zero 2 W + Camera for sharper video and on-device face/object recognition.',
    simple: 'This is a tiny brain board with a built-in Wi-Fi radio and a miniature smartphone-style camera slot.',
    specs: [
      'Takes 2-megapixel photos and streams live video over Wi-Fi.',
      'Includes a microSD card slot to save snapshots locally.',
      'Buy the version that includes the snap-on "MB" USB programmer board so setup stays plug-and-play.'
    ],
    connectTip: 'The camera ribbon slips straight into the latch on the front face. Align the flat lens carefully with the front window of the outer shell.',
    mistake: 'Avoid bending the thin orange camera ribbon sharply — fold it gently in a wide curve.',
    geom: { type: 'pcb', w: 1.75, d: 1.2, boardColor: '#1F262C' }
  },
  arduino_nano: {
    key: 'arduino_nano',
    name: 'Simple Offline Brain Board',
    shortName: 'Main Brain',
    techName: 'Arduino Nano / RP2040 Zero',
    category: 'Brain',
    color: '#1E7A56',
    qty: 1,
    priceINR: 260,
    priceUSD: 4.5,
    difficulty: 'Beginner',
    tool: 'USB cable',
    searchQuery: 'Arduino Nano Type-C soldered header',
    alternative: 'Upgrade: Switch to ESP32 if you ever want phone alerts or Wi-Fi later.',
    simple: 'A super reliable mini-computer for devices that work on their own without needing internet or a phone app.',
    specs: [
      'Extremely low power draw — batteries last much longer than Wi-Fi boards.',
      'Thousands of free copy-paste tutorials exist online for every sensor.',
      'Order the "pre-soldered headers" version so jumper wires click straight on.'
    ],
    connectTip: 'Mounts horizontally near the center of the case so the USB port stays reachable for quick software updates.',
    mistake: 'Make sure the listing says "soldered pins" if you do not own a soldering iron.',
    geom: { type: 'pcb', w: 1.65, d: 0.92, boardColor: '#1D5A8A' }
  },
  display_oled: {
    key: 'display_oled',
    name: 'Crisp Mini Display Screen',
    shortName: 'Display',
    techName: '0.96" or 1.3" I2C OLED (SSD1306)',
    category: 'Screen',
    color: '#2B6CB0',
    qty: 1,
    priceINR: 220,
    priceUSD: 4.0,
    difficulty: 'Beginner',
    tool: 'Screwdriver',
    searchQuery: '1.3 inch I2C OLED display module 4 pin',
    alternative: 'Budget: 0.96" OLED (smaller). Upgrade: 2.0" color IPS TFT or battery-saving E-Ink screen.',
    simple: 'A tiny glowing screen — sharp like a smartwatch face — that shows numbers, icons, or friendly faces right on the device.',
    specs: [
      'Only needs 4 thin wires (Power, Ground, Data, Clock).',
      'Easy to read indoors and at night with deep black contrast.',
      'Uses very little battery power when showing simple text or icons.'
    ],
    connectTip: 'Rests behind the front clear window cutout. Match its 4 labelled pins (VCC, GND, SCL, SDA) to the matching pins on the brain board.',
    mistake: 'Check whether your listing says "I2C" (4 pins) — avoid "SPI" (7 pins) unless you specifically need faster video.',
    geom: { type: 'display', w: 1.55, h: 0.98 }
  },
  battery_lipo: {
    key: 'battery_lipo',
    name: 'Flat Rechargeable Battery',
    shortName: 'Battery',
    techName: '3.7V 1500–2000mAh LiPo Pouch Cell',
    category: 'Power',
    color: '#C98A18',
    qty: 1,
    priceINR: 320,
    priceUSD: 6.0,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: '3.7V 2000mAh LiPo battery JST-PH 2 pin',
    alternative: 'Easier shipping: Use an 18650 removable cylinder battery instead if local laws restrict bare LiPo pouches.',
    simple: 'A slim silver battery like the one inside wireless headphones. Lets your device run without being plugged into the wall.',
    specs: [
      'Stores roughly 1 to 3 days of normal use depending on Wi-Fi and screen brightness.',
      'Built-in tiny protection strip helps prevent overcharging.',
      'Pre-fitted with a white 2-pin click plug so you never have to strip battery wires.'
    ],
    connectTip: 'Tape flat into the bottom battery bay with double-sided foam tape so it cannot rattle or get poked by sharp pins.',
    mistake: 'Never squeeze, bend, or puncture the silver pouch — and double-check red (+) matches (+) on the charger board.',
    safety: 'Keep lithium batteries away from direct sun, heaters, and sharp screws. Stop using immediately if it ever looks puffed up.',
    geom: { type: 'battery_lipo', w: 1.65, d: 1.05, h: 0.22 }
  },
  battery_18650: {
    key: 'battery_18650',
    name: 'Removable Power Battery + Holder',
    shortName: 'Battery',
    techName: '18650 Li-ion Cell (2600mAh) + Holder',
    category: 'Power',
    color: '#C98A18',
    qty: 1,
    priceINR: 280,
    priceUSD: 5.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: '18650 lithium cell 2600mAh with battery holder',
    alternative: 'No-lithium option: 3× AA rechargeable NiMH battery pack (safer for kids projects).',
    simple: 'A sturdy cylinder battery slightly bigger than an AA battery. Easy to swap out years later when it wears out.',
    specs: [
      'Higher energy capacity — great for lamps, pumps, motors, and outdoor gadgets.',
      'Protected by a tough steel shell, making it sturdier than flat pouch batteries.',
      'Snaps into a spring holder like a TV remote battery.'
    ],
    connectTip: 'Mount the plastic holder on the bottom floor plate. Connect its red and black wires directly into the USB charger module.',
    mistake: 'Buy "flat top" or "button top" matching your holder, and always insert the flat (-) side against the spring.',
    safety: 'Use a genuine protected 18650 cell from a reputable brand (avoid ultra-cheap unbranded cells claiming unrealistic capacities).',
    geom: { type: 'battery_18650' }
  },
  usb_charger: {
    key: 'usb_charger',
    name: 'USB-C Charging Module',
    shortName: 'Charger',
    techName: 'TP4056 USB-C Charger + Protection',
    category: 'Power',
    color: '#C98A18',
    qty: 1,
    priceINR: 55,
    priceUSD: 1.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'TP4056 USB Type-C lithium battery charger board',
    alternative: 'All-in-one: Some ESP32 boards (like Adafruit Feather) already include this chip built in.',
    simple: 'The tiny gatekeeper that lets you recharge the battery with your regular phone USB-C cable and turns off safely when full.',
    specs: [
      'Tiny status light glows red while charging and blue/green when full.',
      'Automatically stops charging at 4.2V so the battery stays healthy.',
      'Accepts any standard 5V phone wall adapter.'
    ],
    connectTip: 'Line its USB-C slot up with the small opening on the bottom side of the shell so you can plug in without opening the box.',
    mistake: 'Buy the "with protection (DW01A)" 6-pad version — connect the battery to B+/B− and your device to OUT+/OUT−.',
    geom: { type: 'usb_charger' }
  },
  solar_panel: {
    key: 'solar_panel',
    name: 'Mini Solar Charging Panel',
    shortName: 'Solar Panel',
    techName: '5V / 6V 1W–2W Monocrystalline Panel',
    category: 'Power',
    color: '#2C5282',
    qty: 1,
    priceINR: 240,
    priceUSD: 5.0,
    difficulty: 'Beginner',
    tool: 'Glue gun',
    searchQuery: '5V 1W mini solar panel epoxy waterproof',
    alternative: 'Indoor use: Skip the solar panel and recharge via USB-C every few days.',
    simple: 'A small glass-topped solar sheet that turns sunlight into gentle electricity to top up the battery automatically.',
    specs: [
      'Weather-sealed epoxy face shrugs off rain and dust.',
      'Matches the USB charger board input (5V–6V) directly.',
      'Fully recharges a small battery in 4–6 hours of bright direct sun.'
    ],
    connectTip: 'Bonds flat onto the top lid with a tiny bead of silicone sealant around the wire hole so rain cannot sneak inside.',
    mistake: 'Shaded windows only give ~10% power compared to direct outdoor sunlight.',
    geom: { type: 'solar_panel', w: 2.0, d: 1.45 }
  },
  soil_sensor: {
    key: 'soil_sensor',
    name: 'Soil Moisture Probe',
    shortName: 'Moisture Probe',
    techName: 'Capacitive Soil Moisture Sensor v1.2',
    category: 'Sensor',
    color: '#2E7D6F',
    qty: 1,
    priceINR: 85,
    priceUSD: 2.0,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'capacitive soil moisture sensor v1.2 corrosion resistant',
    alternative: 'Avoid bare silver "resistive" forks — they rust in wet soil within a few weeks.',
    simple: 'A gentle waterproof fork that pushes into the potting soil and "feels" whether the dirt is damp or thirsty.',
    specs: [
      'Capacitive plastic-coated design does not rust in damp soil.',
      'Only 3 wires: Power, Ground, and Signal.',
      'Safe low voltage so it never harms plant roots.'
    ],
    connectTip: 'Slide vertically into the soil halfway between the rim and the plant stem. Keep the top white connector dry above the dirt line.',
    mistake: 'Put a tiny dab of clear nail polish or hot glue on the exposed top electronics edge to prevent splashes from corroding it.',
    geom: { type: 'soil_sensor' }
  },
  water_tank: {
    key: 'water_tank',
    name: 'Inner Water Tank',
    shortName: 'Water Tank',
    techName: 'Clear Acrylic/PET Reservoir (~500ml)',
    category: 'Structure',
    color: '#3B82A6',
    qty: 1,
    priceINR: 180,
    priceUSD: 4.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'small clear food safe round storage container 500ml',
    alternative: 'Zero cost: Reuse a clean sturdy plastic jar or food container trimmed to fit.',
    simple: 'A neat hidden bottle inside the lower base that holds roughly a week of drinking water for your plant.',
    specs: [
      'Clear walls let you glance at the remaining water level while assembling.',
      'Food-safe BPA-free plastic never leaks rust into the soil.',
      'Fully separated from the dry electronics bay.'
    ],
    connectTip: 'Sits securely in the lower compartment directly underneath the soil bucket, with the silicone water tube routing cleanly upward.',
    mistake: 'Test the tank filled with water for 10 minutes on a paper towel before putting any electronics inside.',
    geom: { type: 'water_tank', r: 0.88, h: 0.56 }
  },
  pump: {
    key: 'pump',
    name: 'Quiet Mini Water Pump + Tube',
    shortName: 'Water Pump',
    techName: 'DC 3–5V Submersible Micro Pump + 6mm Tube',
    category: 'Action Part',
    color: '#D9542B',
    qty: 1,
    priceINR: 140,
    priceUSD: 3.5,
    difficulty: 'Beginner',
    tool: 'Scissors',
    searchQuery: '5V mini submersible water pump silicone tubing',
    alternative: 'Zero-pump option: Cotton wick cord for passive slow watering.',
    simple: 'A thumb-sized silent fountain pump that sips water from the tank and sends a gentle sip to the roots when the soil gets dry.',
    specs: [
      'Runs gently on 5V power — quiet enough for a bedroom or office desk.',
      'Comes with flexible clear silicone tube you can trim with ordinary scissors.',
      'Turn on for just 2–4 seconds per watering cycle so soil never floods.'
    ],
    connectTip: 'Drops to the bottom of the water tank. Needs a tiny ₹15 transistor/MOSFET driver switch (or mini relay) so the brain board turns it on safely.',
    mistake: 'Never run a submersible pump dry for long periods, and always switch it with a transistor/relay rather than directly from a brain pin.',
    geom: { type: 'pump' }
  },
  air_sensor: {
    key: 'air_sensor',
    name: 'Air Quality & Temp Sensor',
    shortName: 'Air Sensor',
    techName: 'BME680 / SGP30 + PMS5003 Dust Sensor',
    category: 'Sensor',
    color: '#2E7D6F',
    qty: 1,
    priceINR: 620,
    priceUSD: 14.0,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'BME680 air quality temperature humidity sensor module',
    alternative: 'Budget: BME280 (temp + humidity + pressure only, ₹220). Pro: Sensirion SCD41 for true CO2.',
    simple: 'Like a tiny electronic nose that continuously checks room temperature, humidity, stale air, and invisible dust.',
    specs: [
      'Measures 4 things at once in a stamp-sized chip.',
      'Connects via the same 4 shared I2C wires as the OLED display (no extra clutter).',
      'Factory calibrated so readings make sense right out of the box.'
    ],
    connectTip: 'Mount right behind the side vent slots — never bury it inside a sealed corner or next to the warm battery charger.',
    mistake: 'Give the sensor 10–15 minutes of fresh air after first power-on so its baseline reading settles properly.',
    geom: { type: 'air_sensor' }
  },
  ultrasonic: {
    key: 'ultrasonic',
    name: 'Distance Sensor ("Robot Eyes")',
    shortName: 'Distance',
    techName: 'HC-SR04P (3.3V–5V) Ultrasonic Sensor',
    category: 'Sensor',
    color: '#2E7D6F',
    qty: 1,
    priceINR: 95,
    priceUSD: 2.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'HC-SR04P ultrasonic distance sensor 3.3V',
    alternative: 'Stealthier look: VL53L0X laser time-of-flight sensor (tiny single dot window).',
    simple: 'Works just like bat sonar: sends an invisible sound chirp, listens for the echo, and measures exact distance up to 3 meters away.',
    specs: [
      'Reliable in complete darkness and bright sunlight alike.',
      'Buy the "P" version (HC-SR04P) so it runs happily on gentle 3.3V power.',
      'Ideal for measuring bowl fill level, tank water height, or dodging walls.'
    ],
    connectTip: 'Point the twin silver barrels out through two circular front holes with an unobstructed view.',
    mistake: 'Soft fuzzy blankets absorb sound echoes; hard surfaces like walls, kibble, or water reflect best.',
    geom: { type: 'ultrasonic' }
  },
  pir_sensor: {
    key: 'pir_sensor',
    name: 'Motion Detector Dome',
    shortName: 'Motion Sensor',
    techName: 'AM312 Mini PIR Motion Sensor',
    category: 'Sensor',
    color: '#2E7D6F',
    qty: 1,
    priceINR: 75,
    priceUSD: 2.0,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'AM312 mini PIR motion sensor module 3.3V',
    alternative: 'Microwave option: LD2410 radar sensor (can even detect a person sitting still).',
    simple: 'The same invisible heat-motion eye used in hallway night-lights. Noticeably wakes your device when a person or pet walks by.',
    specs: [
      'Super tiny power consumption — lets battery gadgets sleep for months.',
      '3 simple wires: Power, Ground, and Signal (goes HIGH when motion happens).',
      'Detects movement up to 3–5 meters away inside a wide cone.'
    ],
    connectTip: 'Snap the white dome snugly through a round cutout facing the room. Keep it away from heaters or sunny windows.',
    mistake: 'Do not cover the white Fresnel dome with clear glass — regular glass blocks the body-heat infrared light it looks for.',
    geom: { type: 'pir_sensor' }
  },
  camera: {
    key: 'camera',
    name: 'Wide-Angle Camera Lens',
    shortName: 'Camera',
    techName: 'OV2640 2MP Wide-Angle Ribbon Camera',
    category: 'Sensor',
    color: '#2E7D6F',
    qty: 1,
    priceINR: 280,
    priceUSD: 5.5,
    difficulty: 'Beginner+',
    tool: 'Tweezers',
    searchQuery: 'OV2640 camera module 120 degree wide angle',
    alternative: 'Higher detail: OV5640 autofocus 5MP camera module.',
    simple: 'Gives your device sight — lets it snap alerts, read QR codes, or stream a quick live peek to your phone.',
    specs: [
      'Wide-angle lens captures the whole doorway or desk in one shot.',
      'Low power draw compared to full webcams.',
      'Tiny square lens fits discreetly behind a clear circular window.'
    ],
    connectTip: 'Press into its dedicated flat ribbon connector on the brain board and fold the tiny black plastic latch down softly.',
    mistake: 'Always peel the tiny blue protective film off the lens before closing the case.',
    geom: { type: 'camera' }
  },
  servo: {
    key: 'servo',
    name: 'Small Turning Motor (Servo)',
    shortName: 'Servo Motor',
    techName: 'MG90S Metal-Gear Micro Servo',
    category: 'Action Part',
    color: '#D9542B',
    qty: 1,
    priceINR: 165,
    priceUSD: 3.8,
    difficulty: 'Beginner',
    tool: 'Screwdriver',
    searchQuery: 'MG90S metal gear micro servo motor',
    alternative: 'Light loads: SG90 plastic-gear servo (cheaper, quieter for paper flaps or tiny latches).',
    simple: 'A precise mini motor that turns to an exact angle (like opening a hatch 90°, releasing kibble, or rotating a pill lid) and holds it steady.',
    specs: [
      'Metal gears last far longer than plastic ones under real loads.',
      '3 color-coded wires: Brown (Ground), Red (5V Power), Orange (Control signal).',
      'Includes screw-on white arms you can attach directly to flaps or wheels.'
    ],
    connectTip: 'Screw the two mounting ears into internal plastic bosses directly beneath the dispensing flap or rotating tray.',
    mistake: 'Power heavy servo movements from the battery/5V rail rather than overloading the brain board USB line.',
    geom: { type: 'servo' }
  },
  speaker: {
    key: 'speaker',
    name: 'Clear Voice Speaker',
    shortName: 'Speaker',
    techName: '3W 4Ω Speaker + MAX98357A I2S Amp',
    category: 'Action Part',
    color: '#D9542B',
    qty: 1,
    priceINR: 290,
    priceUSD: 6.0,
    difficulty: 'Beginner+',
    tool: 'Screwdriver',
    searchQuery: 'MAX98357A I2S amplifier 3W 4 ohm speaker',
    alternative: 'Simpler beeps only: Swap for a tiny ₹25 active buzzer if you only need chimes.',
    simple: 'Plays crisp spoken reminders, alarms, soothing sounds, or voice assistant replies loud enough to hear across a room.',
    specs: [
      'Digital amplifier board keeps audio crisp without buzzing static.',
      'Room-filling volume without needing a huge battery.',
      'Uses only 3 data pins from the brain board.'
    ],
    connectTip: 'Seat the rubber rim against the perforated grille openings on the shell so sound travels outward cleanly.',
    mistake: 'Do not seal the back of the speaker completely tight — leave a small air cavity inside the enclosure for richer sound.',
    geom: { type: 'speaker' }
  },
  buzzer: {
    key: 'buzzer',
    name: 'Friendly Chime Buzzer',
    shortName: 'Buzzer',
    techName: 'Active/Passive Piezo Buzzer Module (3.3–5V)',
    category: 'Action Part',
    color: '#D9542B',
    qty: 1,
    priceINR: 35,
    priceUSD: 1.0,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: '3.3V passive piezo buzzer module arduino',
    alternative: 'Upgrade: Mini speaker module for real voice or song playback.',
    simple: 'Makes friendly little beeps, doorbell tunes, or urgent alarm chirps whenever your device needs your attention.',
    specs: [
      'Passive version plays musical melodies and different pitches.',
      'Tiny, virtually indestructible, and draws almost zero energy.',
      'Only 2 or 3 wires to plug straight in.'
    ],
    connectTip: 'Glue beside a tiny sound pinhole in the outer wall so the chime stays crisp and clear.',
    mistake: 'Check that the tiny sticker covering the top hole is peeled off after assembly for maximum loudness.',
    geom: { type: 'buzzer' }
  },
  led_ring: {
    key: 'led_ring',
    name: 'Glowing LED Light Ring',
    shortName: 'LED Ring',
    techName: '12-LED WS2812B Addressable RGB Ring',
    category: 'Action Part',
    color: '#E09F3E',
    qty: 1,
    priceINR: 160,
    priceUSD: 3.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'WS2812B 12 bit RGB LED ring 5V',
    alternative: 'Cozy warm lantern: Warm-white COB LED ring (softer glow, fewer colors).',
    simple: 'A circular halo of bright tiny lights that can glow warm white like a candle, pulse softly when charging, or turn red as an alert.',
    specs: [
      'Every single LED can change color independently using just 1 signal wire.',
      'Bright enough to light a whole tent at full power or dim to a gentle night-light.',
      'Diffuses beautifully behind frosted white plastic.'
    ],
    connectTip: 'Mount flat underneath the translucent diffuser dome pointing outward or upward for even, shadow-free glow.',
    mistake: 'At 100% white brightness, LED rings get warm and drain batteries quickly — cap software brightness at 40–60% for best comfort.',
    geom: { type: 'led_ring', r: 0.78, ledColor: '#FFD166' }
  },
  vibration: {
    key: 'vibration',
    name: 'Silent Buzz Motor',
    shortName: 'Buzz Motor',
    techName: '10mm Flat Coin Vibration Motor (3V)',
    category: 'Action Part',
    color: '#D9542B',
    qty: 1,
    priceINR: 45,
    priceUSD: 1.5,
    difficulty: 'Beginner',
    tool: 'Glue gun',
    searchQuery: 'coin vibration motor 3V flat disc module',
    alternative: 'Louder alert: Pair with a mini piezo buzzer.',
    simple: 'The same gentle buzz motor inside a smartphone — gives quiet tap alerts you can feel on a wrist or tabletop.',
    specs: [
      'Paper-thin metal disc fits almost anywhere.',
      'Silent in libraries or bedrooms.',
      'Peel-and-stick adhesive backing included.'
    ],
    connectTip: 'Stick flat against the inside wall of the case so the vibration travels right into your hand or desk.',
    mistake: 'Drive it through a tiny transistor module if pulling straight from a microcontroller pin.',
    geom: { type: 'vibration' }
  },
  wheels_set: {
    key: 'wheels_set',
    name: '4× Motorized Rubber Wheels',
    shortName: 'Wheels + Motors',
    techName: 'TT DC Gear Motors + 65mm Rubber Tires (Set of 4)',
    category: 'Action Part',
    color: '#D9542B',
    qty: 1,
    priceINR: 440,
    priceUSD: 9.5,
    difficulty: 'Beginner+',
    tool: 'Screwdriver',
    searchQuery: 'TT gear motor with 65mm rubber wheel set 4',
    alternative: 'Tighter indoor turns: 2 driven wheels + 1 free-spinning caster ball (costs less).',
    simple: 'Four sturdy grippy tires with built-in mini gearboxes that give your robot enough strength to roll over rugs and door thresholds.',
    specs: [
      'Runs on 3–6V battery power.',
      'Built-in yellow plastic gear reducer trades high speed for strong pushing power.',
      'Pair with a ₹110 L298N / DRV8833 motor driver board to steer forward, backward, and spin.'
    ],
    connectTip: 'Bolt the yellow gearboxes to the four corners of the flat chassis deck using the included bracket screws.',
    mistake: 'Never connect motors directly to brain board pins — always put a cheap motor driver board in between.',
    geom: { type: 'wheels_set' }
  },
  buttons: {
    key: 'buttons',
    name: 'Soft-Click Control Buttons',
    shortName: 'Buttons',
    techName: '6×6mm Tactile Push Switches + Keycaps (3×)',
    category: 'Controls',
    color: '#5C6773',
    qty: 1,
    priceINR: 45,
    priceUSD: 1.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'tactile push button switch module kit with caps',
    alternative: 'Seamless look: TTP223 capacitive touch pads (work through thin plastic with no holes!).',
    simple: 'Satisfying physical click buttons (like Power, Mode, and Test/Snooze) so anyone can use the device without opening an app.',
    specs: [
      'Rated for 100,000+ crisp clicks.',
      'Uses only 1 signal wire per button.',
      'Includes colorful snap-on caps so actions stay obvious at a glance.'
    ],
    connectTip: 'Place along the front edge or side wall where your thumb rests naturally.',
    mistake: 'Turn on the software "internal pull-up" setting so buttons never trigger randomly when nobody touches them.',
    geom: { type: 'buttons' }
  },
  dial: {
    key: 'dial',
    name: 'Precision Turn Knob',
    shortName: 'Turn Knob',
    techName: 'EC11 Rotary Encoder + Aluminum Cap',
    category: 'Controls',
    color: '#5C6773',
    qty: 1,
    priceINR: 90,
    priceUSD: 2.5,
    difficulty: 'Beginner',
    tool: 'Wrench / pliers',
    searchQuery: 'EC11 rotary encoder module with aluminum knob',
    alternative: 'Simpler: Up/Down push buttons cost less and take up less inside height.',
    simple: 'A smooth volume-style knob you can turn to dim lights or change settings — and press down like a button to confirm.',
    specs: [
      'Spins infinitely both ways with gentle notched clicks.',
      'Push-click built right into the shaft.',
      'Heavy brushed aluminum cap feels like a luxury audio dial.'
    ],
    connectTip: 'Thread through a circular top hole and tighten the thin hex nut from outside before pushing on the aluminum cap.',
    mistake: 'Tighten the nut gently — over-tightening can crack 3D-printed plastic shells.',
    geom: { type: 'dial' }
  },
  antenna: {
    key: 'antenna',
    name: 'Long-Range Signal Antenna',
    shortName: 'Antenna',
    techName: '2.4GHz / LoRa External Stub Antenna + U.FL',
    category: 'Controls',
    color: '#4A5568',
    qty: 1,
    priceINR: 130,
    priceUSD: 3.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: '2.4GHz external stub antenna U.FL SMA pigtail',
    alternative: 'Indoor rooms: The built-in PCB antenna is plenty if your Wi-Fi router is nearby.',
    simple: 'Boosts wireless range so your device still sends alerts cleanly through thick concrete walls or from the backyard.',
    specs: [
      'Flexible rubber housing resists bumps.',
      'Brass screw nut clamps cleanly to the case edge.',
      'Boosts range roughly 2× to 4× outdoors.'
    ],
    connectTip: 'Screw onto the top rear corner of the case and gently press the tiny gold snap-plug onto the board.',
    mistake: 'Never power a radio transmitter at full boost while the antenna is unplugged.',
    geom: { type: 'antenna' }
  },
  gps: {
    key: 'gps',
    name: 'Outdoor Location Receiver',
    shortName: 'GPS Module',
    techName: 'NEO-6M / ATGM336H Ceramic Patch GPS',
    category: 'Sensor',
    color: '#2E7D6F',
    qty: 1,
    priceINR: 340,
    priceUSD: 7.0,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'NEO-6M GPS module ceramic antenna',
    alternative: 'Indoor tracking: Rely on Wi-Fi/Bluetooth beacons instead, since satellites struggle indoors.',
    simple: 'Listens to orbiting satellites to know the exact map position of your device anywhere outdoors.',
    specs: [
      'Accurate to ~2.5 meters under an open sky.',
      'Square cream ceramic antenna built right on top.',
      'Zero monthly subscription fees — satellites are free forever.'
    ],
    connectTip: 'Keep the cream ceramic square facing upward toward the sky, away from metal shields or batteries directly above it.',
    mistake: 'Always test GPS near an open window or outdoors — first signal lock takes 30–90 seconds.',
    geom: { type: 'gps' }
  },
  gasket: {
    key: 'gasket',
    name: 'Water-Resistant Silicone Seal',
    shortName: 'Rubber Seal',
    techName: '2mm Silicone O-Ring / Foam Gasket Strip',
    category: 'Hardware',
    color: '#D9542B',
    qty: 1,
    priceINR: 60,
    priceUSD: 1.8,
    difficulty: 'Beginner',
    tool: 'Scissors',
    searchQuery: '2mm silicone cord O-ring seal waterproof enclosure',
    alternative: 'Splash-only indoor use: Ordinary weatherstrip foam tape works great.',
    simple: 'A stretchy rubber band running around the lid seam — squeezes shut when screwed down so splashes and dust cannot get inside.',
    specs: [
      'Keeps electronics protected from rain, kitchen steam, or plant watering spills.',
      'Snug compression without glue.',
      'Easy to replace if you ever reopen the case.'
    ],
    connectTip: 'Press cleanly around the perimeter lip between the lower shell and upper cover before tightening the 4 screws.',
    mistake: 'Make sure the rubber ring never pinches or folds sideways when snapping the lid shut.',
    geom: { type: 'gasket' }
  },
  standoffs: {
    key: 'standoffs',
    name: 'Brass Standoffs & Screw Kit',
    shortName: 'Screws & Posts',
    techName: 'M2.5 / M3 Brass Hex Standoffs + Screws (Set)',
    category: 'Hardware',
    color: '#B68C32',
    qty: 1,
    priceINR: 110,
    priceUSD: 3.0,
    difficulty: 'Beginner',
    tool: 'Screwdriver',
    searchQuery: 'M3 brass hex standoff screw assortment kit',
    alternative: 'Quick prototype test: Double-sided foam mounting pads work while testing before screwing down.',
    simple: 'Little golden spacer pillars that hold the circuit board safely off the floor so parts never touch metal or wiggle loose.',
    specs: [
      'One assortment box contains enough nuts, bolts, and posts for 5+ projects.',
      'Stainless screws never rust.',
      'Makes taking the device apart for repairs super easy.'
    ],
    connectTip: 'Screw the 4 brass pillars into the base shell corners, lower the brain board onto them, and snug the top screws finger-tight.',
    mistake: 'Tighten screws diagonally (like a car tire) and stop as soon as snug so plastic threads never strip.',
    geom: { type: 'standoffs' }
  },
  wire_harness: {
    key: 'wire_harness',
    name: 'Color-Coded Plug-In Wires',
    shortName: 'Wire Kit',
    techName: 'Dupont / JST-PH Jumper Wire Assortment',
    category: 'Wiring',
    color: '#8D5B4C',
    qty: 1,
    priceINR: 95,
    priceUSD: 2.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'Dupont jumper wire ribbon kit M-F F-F 10cm',
    alternative: 'Final durable build: Solder wires directly or use locking white JST-PH plugs so vibrations never shake them loose.',
    simple: 'Pre-made rainbow click-on cables that link the battery, brain, sensors, and screen together — like LEGO bricks for electronics.',
    specs: [
      'Zero stripping, cutting, or soldering needed to build your working prototype.',
      'Different colors let you remember what each wire does (Red = Power, Black = Ground).',
      '10 cm length keeps the inside neat and tangle-free.'
    ],
    connectTip: 'Always bundle wires cleanly along the side channel so they do not press against buttons or block vents.',
    mistake: 'Keep a consistent color habit: ALWAYS red for plus (+), ALWAYS black/dark for minus (−).',
    geom: { type: 'wire_harness' }
  },
  flight_controller: {
    key: 'flight_controller',
    name: 'Drone Flight Brain + Speed Board',
    shortName: 'Flight Stack',
    techName: 'F405 / F7 Flight Controller + 4-in-1 45A ESC Stack',
    category: 'Brain',
    color: '#1E7A56',
    qty: 1,
    priceINR: 3400,
    priceUSD: 49.0,
    difficulty: 'Careful',
    tool: 'Soldering iron',
    searchQuery: 'SpeedyBee F405 V3 V4 stack 45A 4in1 ESC',
    alternative: 'Lower cost: Budget F411 AIO flight board (~₹1,800) for smaller lightweight drones under 250g.',
    simple: 'The lightning-fast autopilot computer inside every drone. It balances all 4 spinning motors hundreds of times per second so the craft stays level even in strong wind.',
    specs: [
      'Two stacked boards: top "Brain" reads balance sensors, bottom "Power Board" throttles all 4 motors.',
      'Rubber shock balls absorb motor vibration so flying feels silky smooth.',
      'Tunes easily from your laptop or phone using free Betaflight software.'
    ],
    connectTip: 'Mounts in the exact center of the frame facing forward (tiny arrow printed on the board points toward the nose).',
    mistake: 'Always check the printed forward arrow direction before flying — mounting it backward causes an instant flip on takeoff.',
    safety: 'Always plug in a smoke-stopper safety tester the very first time you connect the flight battery after soldering.',
    geom: { type: 'flight_controller' }
  },
  drone_motors: {
    key: 'drone_motors',
    name: '4× High-Speed Brushless Motors',
    shortName: '4× Motors',
    techName: '2207 / 2306 1950–2450KV Brushless Outrunner (Set of 4)',
    category: 'Action Part',
    color: '#D9542B',
    qty: 1,
    priceINR: 2800,
    priceUSD: 38.0,
    difficulty: 'Beginner+',
    tool: 'Screwdriver',
    searchQuery: '2207 brushless drone motor 1950KV set of 4',
    alternative: 'Lower cost / lighter mini build: 1404 or 1504 brushless motors (great under 250g Nano category in India).',
    simple: 'Four super-powerful spinning magnets — far stronger and faster than normal toy motors — that lift and rocket the drone through the sky.',
    specs: [
      'Higher "KV" number means faster spin per volt (think: high-speed rocket vs. heavy truck).',
      'No rubbing brushes inside, so they last for hundreds of flights.',
      'Each motor screws directly onto the tip of one frame arm with 4 tiny bolts.'
    ],
    connectTip: 'Bolt firmly onto the 4 arm tips with short screws so bolts never poke upward into the copper wire coils inside.',
    mistake: 'Long mounting screws touching the copper windings inside the motor will short-circuit and burn the motor immediately.',
    geom: { type: 'drone_motors' }
  },
  drone_props: {
    key: 'drone_props',
    name: '4× Aerodynamic Racing Propellers',
    shortName: 'Propellers',
    techName: '5" 3-Blade / 4-Blade Ducted Polycarbonate Props (CW + CCW)',
    category: 'Action Part',
    color: '#38BDF8',
    qty: 1,
    priceINR: 260,
    priceUSD: 4.5,
    difficulty: 'Beginner',
    tool: 'Wrench / pliers',
    searchQuery: '5 inch 3 blade FPV polycarbonate propellers CW CCW',
    alternative: 'Extra speed: Stiffer glass-filled nylon props hold their curve better at top speed.',
    simple: 'Curved spinning wings that push huge amounts of air downward to lift the drone — two spin clockwise and two spin counter-clockwise so the drone does not spin like a top.',
    specs: [
      'Always buy 2 spare sets — propellers are designed to bend/break first so motors survive bumps.',
      'Brightly colored front blades help your eyes track direction at high speed.',
      'Lightweight tough plastic shrugs off tall grass.'
    ],
    connectTip: 'Tighten the silver locking nuts snugly on top of each motor shaft, matching CW and CCW blade directions to your Betaflight motor diagram.',
    mistake: 'Mixing up clockwise and counter-clockwise blade direction stops the drone from lifting off the ground.',
    safety: 'ALWAYS remove all 4 propellers when testing motors on your desk! Fast racing blades can cause serious cuts.',
    geom: { type: 'drone_props' }
  },
  drone_battery: {
    key: 'drone_battery',
    name: 'High-Power Flight Battery (LiPo)',
    shortName: 'Flight Battery',
    techName: '4S 14.8V 1300–1500mAh 100C LiPo Pack (XT60)',
    category: 'Power',
    color: '#C98A18',
    qty: 1,
    priceINR: 1850,
    priceUSD: 24.0,
    difficulty: 'Careful',
    tool: 'None',
    searchQuery: '4S 1500mAh 100C LiPo drone battery XT60',
    alternative: 'Lower cost / gentler starter: 3S 11.1V 1300mAh LiPo (easier to control indoors/parks, lower price).',
    simple: 'A racing-grade rechargeable battery pack built to dump massive bursts of energy instantly so the drone accelerates far faster than a camera drone.',
    specs: [
      '4S (14.8V) gives much punchier acceleration than standard 1-cell phone batteries.',
      'High "C-rating" (100C) lets motors pull full thrust without voltage sag.',
      'Bright yellow XT60 plug prevents plugging in backward.'
    ],
    connectTip: 'Straps tightly underneath or on top of the frame using a grippy Velcro battery strap + rubber anti-slip pad so it never shifts in sharp turns.',
    mistake: 'Never drain a LiPo completely to zero — land when per-cell voltage drops to ~3.5V to keep it healthy.',
    safety: 'Charge ONLY with a real balance charger inside a fire-resistant LiPo bag — never leave unattended while charging.',
    geom: { type: 'drone_battery' }
  },
  rc_receiver: {
    key: 'rc_receiver',
    name: 'Long-Range Control Receiver',
    shortName: 'RC Receiver',
    techName: 'ExpressLRS (ELRS) 2.4GHz Nano Receiver',
    category: 'Controls',
    color: '#5C6773',
    qty: 1,
    priceINR: 950,
    priceUSD: 14.0,
    difficulty: 'Beginner+',
    tool: 'Soldering iron',
    searchQuery: 'ELRS 2.4GHz nano receiver FPV drone',
    alternative: 'Note: You also need a handheld radio controller (like RadioMaster Pocket ELRS, bought once and reused for every drone).',
    simple: 'The tiny radio ear on the drone that catches every steering twitch from your handheld remote controller kilometers away with almost zero delay.',
    specs: [
      'Ultra-low latency — responds far faster than Wi-Fi phone apps.',
      'T-shaped rubber antenna keeps signal locked even behind trees.',
      'Tiny coin-sized board weighs less than 2 grams.'
    ],
    connectTip: 'Zip-tie the T-antenna cleanly away from carbon arms and spinning blades using a flexible plastic tube.',
    mistake: 'Keep the antenna wire far from propellers so blades never slice it mid-flight.',
    geom: { type: 'antenna' }
  },
  landing_skids: {
    key: 'landing_skids',
    name: 'Lightweight Landing Skids',
    shortName: 'Landing Skids',
    techName: 'Snap-On Carbon / TPU Shock Feet',
    category: 'Hardware',
    color: '#4A5568',
    qty: 1,
    priceINR: 220,
    priceUSD: 4.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'drone landing skid feet TPU carbon universal',
    alternative: 'Ultra-light speed build: Swap tall skids for 4 tiny foam pads stuck under each motor to cut air drag!',
    simple: 'Slim arched feet underneath that cushion hard touchdowns and keep the battery belly off wet grass or gravel.',
    specs: [
      'Flexible material absorbs bounce on fast landings.',
      'Adds almost no weight so top speed stays high.'
    ],
    connectTip: 'Snap or bolt directly beneath the bottom frame plate, keeping the center balance clear.',
    mistake: 'Tall wide skids catch extra wind — trim low for maximum top speed.',
    geom: { type: 'landing_skids' }
  },
  driver_module: {
    key: 'driver_module',
    name: 'Power Driver / Safety Switch Board',
    shortName: 'Power Driver',
    techName: 'MOSFET / L298N / DRV8833 Motor Driver Board',
    category: 'Power',
    color: '#A94442',
    qty: 1,
    priceINR: 95,
    priceUSD: 2.5,
    difficulty: 'Beginner+',
    tool: 'Screwdriver',
    searchQuery: 'MOSFET switch module or DRV8833 dual motor driver',
    alternative: 'Pumps & buzzers only: A single IRLZ44N MOSFET module (~₹45) is even smaller.',
    simple: 'Acts like a heavy-duty light switch controlled by the tiny brain board — lets motors, pumps, or bright LEDs pull full power safely without burning out the brain.',
    specs: [
      'Protects the fragile brain board from voltage spikes and overheating.',
      'Built-in aluminum cooling fins dump extra heat safely.',
      'Screw terminals grip thick motor/pump wires securely.'
    ],
    connectTip: 'Place directly between the battery and your motor/pump; connect its tiny control input wire to a digital pin on the main brain.',
    mistake: 'Never wire motors or water pumps straight to a microcontroller pin — always put this board in between.',
    geom: { type: 'driver_module' }
  },
  nano_pcb: {
    key: 'nano_pcb',
    name: 'Thumbnail Wi-Fi Camera Brain',
    shortName: 'Nano Cam Brain',
    techName: 'Seeed XIAO ESP32S3 Sense (21 × 17.5 mm)',
    category: 'Brain',
    color: '#1E7A56',
    qty: 1,
    priceINR: 1380,
    priceUSD: 14.0,
    difficulty: 'Beginner',
    tool: 'USB-C cable',
    searchQuery: 'Seeed Studio XIAO ESP32S3 Sense camera board',
    alternative: 'Even smaller tip only: Use a 1.6 mm OVM6946 medical endoscope sensor wired by thin cable to this board hidden nearby.',
    simple: 'The smallest easy-to-buy DIY board that packs Wi-Fi, Bluetooth, microphone, microSD, AND a camera connector into something the size of your thumb!',
    specs: [
      'Tiny 21 × 17.5 mm footprint — about one-third the size of a standard ESP32 board.',
      'Streams live video directly to your phone browser over Wi-Fi.',
      'Built-in lithium battery charging pads on the underside (no extra charger board needed!).'
    ],
    connectTip: 'The flat camera ribbon snaps straight into the top board; tuck the battery snugly behind it.',
    mistake: 'Remember to clip on the tiny black external Wi-Fi antenna included in the box or video range drops sharply.',
    geom: { type: 'nano_pcb' }
  },
  micro_lens: {
    key: 'micro_lens',
    name: 'Micro Pinhole / Endoscope Lens',
    shortName: 'Micro Lens',
    techName: 'OV2640 / OV5640 Mini Flex Lens (5–8 mm head)',
    category: 'Sensor',
    color: '#2E7D6F',
    qty: 1,
    priceINR: 420,
    priceUSD: 7.5,
    difficulty: 'Beginner+',
    tool: 'Tweezers',
    searchQuery: 'OV2640 extended flex cable mini camera lens module',
    alternative: 'True ant-scale optics (~1.6 mm tip): OVM6946 medical micro-camera module (expensive, ~₹4,500+).',
    simple: 'A miniature smartphone-grade glass eye on a thin ribbon cable — lets you poke just the tiny lens out while hiding the brain and battery behind it.',
    specs: [
      'Lens tip is roughly 5–8 mm wide (or down to 1.6 mm with medical endoscope optics).',
      'Peels off real crisp color images right onto your mobile phone.',
      'Flexible copper ribbon lets you curve it neatly around inside a round shell.'
    ],
    connectTip: 'Align the convex blue glass right behind the circular front bezel ring and peel off the protective film.',
    mistake: 'Never crease the copper flex ribbon sharply — keep a smooth soft bend radius.',
    geom: { type: 'micro_lens' }
  },
  micro_iris: {
    key: 'micro_iris',
    name: 'Micro Low-Light / IR Iris Ring',
    shortName: 'Iris LED Ring',
    techName: '8-LED Mini 850nm IR / Red Accent Ring',
    category: 'Action Part',
    color: '#D94436',
    qty: 1,
    priceINR: 110,
    priceUSD: 2.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'mini circular 8 LED ring 5V IR or RGB',
    alternative: 'Stealth mode: Use 940nm invisible infrared LEDs paired with a "NoIR" lens for zero visible glow.',
    simple: 'A tiny glowing halo circling the eye lens — gives that iconic sci-fi look and lights up dark spaces so the camera still sees clearly.',
    specs: [
      'Low power draw at gentle brightness.',
      'Infrared option lets a NoIR camera see in total darkness without visible light.'
    ],
    connectTip: 'Centers snugly right behind the outer anodized bezel around the lens barrel.',
    mistake: 'Keep infrared LEDs dimmed slightly inside enclosed shells so heat stays low.',
    geom: { type: 'micro_iris', ledColor: '#D94436' }
  },
  micro_battery: {
    key: 'micro_battery',
    name: 'Micro Coin / Pouch Battery',
    shortName: 'Micro Battery',
    techName: '3.7V 150–250mAh Micro LiPo Cell',
    category: 'Power',
    color: '#C98A18',
    qty: 1,
    priceINR: 185,
    priceUSD: 3.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: '3.7V 200mAh mini LiPo battery rechargeable',
    alternative: 'Longer runtime: Connect a slim 500mAh pouch tucked behind a collar, pocket, or mount.',
    simple: 'A fingernail-sized rechargeable battery like the ones inside wireless earbuds — powers the camera wirelessly for mobile viewing.',
    specs: [
      'Gives ~25–45 minutes of live Wi-Fi video streaming per charge (longer in sleep/photo mode).',
      'Built-in tiny protection chip stops over-discharge.',
      'Recharges right through the XIAO board USB-C port.'
    ],
    connectTip: 'Isolate the silver casing with a thin strip of Kapton or electrical tape before tucking behind the PCB.',
    mistake: 'Tiny batteries warm up during nonstop Wi-Fi streaming — use snapshot/motion mode for long runs.',
    safety: 'Never crush, pierce, or short-circuit micro lithium cells — keep away from metal casing edges.',
    geom: { type: 'micro_battery' }
  },
  watch_pcb_round: {
    key: 'watch_pcb_round',
    name: 'ESP32-S3 AI Brain Board',
    shortName: 'AI Brain PCB',
    nickname: 'The Central Brain',
    techName: 'Waveshare ESP32-S3 Round 1.28"/1.69" Touch Board',
    category: 'Brain',
    color: '#1E7A56',
    qty: 1,
    priceINR: 1950,
    priceUSD: 24.0,
    difficulty: 'Beginner+',
    tool: 'USB-C cable',
    searchQuery: 'Waveshare ESP32-S3 1.28 inch round touch display board',
    alternative: 'All-in-one: LilyGO T-Watch S3 already includes a case, battery, speaker, and strap.',
    simple: 'Controls the glowing touch screen, handles your finger taps, processes voice, and talks directly to cloud AI — no phone required.',
    specs: [
      'Dual-core AI-capable chip with built-in Wi-Fi and Bluetooth.',
      'Designed specifically for circular smartwatch faces.',
      'Charges directly over USB-C.'
    ],
    connectTip: 'Seats directly inside the machined watch bezel above the battery and below the screen ribbon.',
    mistake: 'Slip a thin non-conductive sticker underneath so the metal shield never touches battery tabs.',
    geom: { type: 'watch_pcb_round' }
  },
  lte_module: {
    key: 'lte_module',
    name: 'Mini 4G / LTE Module & Antenna',
    shortName: '4G LTE Module',
    nickname: 'The Messenger',
    techName: 'SIM7670G / A7670 4G Breakout + Nano-SIM',
    category: 'Controls',
    color: '#2E7D6F',
    qty: 1,
    priceINR: 2250,
    priceUSD: 29.0,
    difficulty: 'Careful',
    tool: 'Soldering iron',
    searchQuery: 'SIM7670G A7670 4G LTE breakout module nano SIM',
    alternative: 'Simpler & cheaper: Skip 4G and use built-in Wi-Fi / phone hotspot to cut cost nearly in half!',
    simple: 'Connects directly to mobile cell towers using a Nano-SIM card so your watch talks to AI anywhere outdoors with zero phone nearby.',
    specs: [
      'Works on standard 4G LTE data SIM cards.',
      'Includes compact flexible peel-on antenna.',
      'Connects via 2 simple serial wires (TX/RX).'
    ],
    connectTip: 'Slide beside the round brain board and keep its antenna clear of metal case walls.',
    mistake: '4G bursts pull strong current — use at least a healthy 400–600mAh LiPo battery.',
    geom: { type: 'lte_module' }
  },
  mems_mic: {
    key: 'mems_mic',
    name: 'Digital MEMS Microphone',
    shortName: 'MEMS Mic',
    nickname: 'The Ears',
    techName: 'INMP441 Omnidirectional I2S Microphone',
    category: 'Sensor',
    color: '#D9822B',
    qty: 1,
    priceINR: 220,
    priceUSD: 3.5,
    difficulty: 'Beginner',
    tool: 'None',
    searchQuery: 'INMP441 I2S MEMS digital microphone module',
    alternative: 'Tiny all-in-one: Some ESP32-S3 dev boards include an onboard mic.',
    simple: 'Listens crisply to your spoken questions and converts your voice into clean digital audio for the AI brain.',
    specs: [
      'Tiny studio-grade chip filters background hiss.',
      'Connects directly using 3 digital audio wires (I2S).'
    ],
    connectTip: 'Align the tiny pinhole facing outward toward the small side opening in the watch bezel.',
    mistake: 'Never cover the tiny gold sound hole with glue or thick foam.',
    geom: { type: 'mems_mic' }
  },
  gimbal_camera: {
    key: 'gimbal_camera',
    name: '3-Axis Gimbal Camera',
    shortName: 'Gimbal Cam',
    nickname: 'The Eyes',
    techName: 'RunCam / Caddx 1200TVL HD Camera + 3-Axis Gimbal',
    category: 'Sensor',
    color: '#2B6CB0',
    qty: 1,
    priceINR: 3600,
    priceUSD: 48.0,
    difficulty: 'Beginner+',
    tool: 'Screwdriver',
    searchQuery: 'RunCam Caddx FPV drone camera gimbal',
    alternative: 'Lower cost / faster racing build: Fixed tilted FPV camera (lighter by ~90g).',
    simple: 'Records crisp HD video while tiny stabilizing motors and rubber balls keep the horizon dead-level even in sharp turns.',
    specs: [
      'Rubber damping balls absorb motor buzz.',
      'Broadcasts live video straight to your screen or goggles.'
    ],
    connectTip: 'Hang beneath the nose mounting plate with all 4 rubber damping balls fully seated.',
    mistake: 'Always peel the clear lens protector off before your first flight.',
    geom: { type: 'gimbal_camera' }
  }
};

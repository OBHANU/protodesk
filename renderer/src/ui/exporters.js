import { formatPrice, formatTotal, getSuppliersForPart } from '../ai/catalog.js';

function slug(str) {
  return String(str || 'prototype').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'prototype';
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function defaultNickname(part) {
  if (part.nickname) return part.nickname;
  const n = `${part.name} ${part.category}`.toLowerCase();
  if (/frame|chassis|deck/.test(n)) return 'The Skeleton';
  if (/canopy|top shell|front shell|pot shell|diffuser/.test(n)) return 'The Helmet';
  if (/watch case/.test(n)) return 'The Armor';
  if (/strap/.test(n)) return 'The Wrist Hugger';
  if (/backplate|bottom shell|rear/.test(n)) return 'The Shield';
  if (/motor|pump|wheel/.test(n)) return 'The Muscles';
  if (/propeller/.test(n)) return 'The Wings';
  if (/camera|lens/.test(n)) return 'The Eyes';
  if (/mic/.test(n)) return 'The Ears';
  if (/speaker|buzzer/.test(n)) return 'The Mouth';
  if (/screen|display/.test(n)) return 'The Face';
  if (/battery/.test(n)) return 'The Energy Tank';
  if (/charger|driver|power board/.test(n)) return 'The Heart';
  if (/brain|flight stack|controller/.test(n)) return 'The Central Brain';
  if (/antenna|receiver|lte|gps/.test(n)) return 'The Messenger';
  if (/led|iris/.test(n)) return 'The Mood Light';
  if (/vibration/.test(n)) return 'Buzz Alert';
  if (/skid|standoff|gasket/.test(n)) return 'The Protector';
  if (/wire/.test(n)) return 'The Nerves';
  return part.category || 'Key Part';
}

function getHowItWorks(proto) {
  if (proto.archetype === 'drone') {
    return [
      { k: 'THROTTLE', s: 'All 4 motors spin faster to lift up' },
      { k: 'PITCH', s: 'Rear motors boost to zoom forward' },
      { k: 'ROLL', s: 'Side motors tilt to carve turns' },
      { k: 'YAW', s: 'Opposite pairs spin to rotate' }
    ];
  }
  if (proto.archetype === 'wearable') {
    return [
      { k: 'TAP', s: 'Touch screen or side button wakes watch' },
      { k: 'SPEAK', s: 'MEMS mic captures your question clearly' },
      { k: 'THINK', s: 'Brain & Wi-Fi/4G send voice to cloud AI' },
      { k: 'ANSWER', s: 'Speaker talks back & screen animates' }
    ];
  }
  if (proto.archetype === 'planter') {
    return [
      { k: 'SENSE', s: 'Moisture probe feels soil dryness' },
      { k: 'CHECK', s: 'Brain decides if plant is thirsty' },
      { k: 'WATER', s: 'Quiet pump sends a gentle sip to roots' },
      { k: 'SMILE', s: 'OLED face updates & phone gets alerts' }
    ];
  }
  return [
    { k: 'SENSE', s: 'Sensors read the world around you' },
    { k: 'THINK', s: 'Main brain processes every reading' },
    { k: 'ACT', s: 'Screen, lights, or motors respond fast' },
    { k: 'CONNECT', s: 'Optional phone alerts keep you informed' }
  ];
}

function getQuickSetup(proto) {
  if (proto.archetype === 'drone') {
    return [
      { title: 'Remove Props & Check', desc: 'Always test motors on your desk with all 4 propellers removed.' },
      { title: 'Power Remote First', desc: 'Turn on your radio controller before plugging in the flight battery.' },
      { title: 'Plug In & Listen', desc: 'Connect the XT60 battery plug and listen for 3 startup beeps.' },
      { title: 'Open Field Flight', desc: 'Check clear sky & GPS lock before gently raising throttle.' }
    ];
  }
  if (proto.archetype === 'wearable') {
    return [
      { title: 'Charge & Power On', desc: 'Charge via USB-C and tap the side button to wake.' },
      { title: 'Connect Wi-Fi or SIM', desc: 'Join your home Wi-Fi or insert a Nano-SIM data card.' },
      { title: 'Add AI Endpoint', desc: 'Enter your personal AI key inside device setup.' },
      { title: 'Tap, Speak & Listen!', desc: 'Press the side button, ask anything, and hear the reply.' }
    ];
  }
  return [
    { title: 'Visual Wire Check', desc: 'Confirm red (+) and black (−) wires match every board label.' },
    { title: 'Plug In USB Power', desc: 'Use a regular 5V phone charger for your very first power-on.' },
    { title: 'Upload Starter Code', desc: 'Connect to laptop via USB-C to load free beginner firmware.' },
    { title: 'Test & Snap Closed', desc: 'Verify every sensor/output works, then tighten case screws.' }
  ];
}

async function saveText(defaultName, content, mime, filters) {
  if (window.protodesk?.saveFile) {
    const res = await window.protodesk.saveFile({ defaultName, content, filters });
    return res.canceled ? null : res.filePath;
  }
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = defaultName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return defaultName;
}

export async function exportBomCsv(prototype, currency = 'INR') {
  const headers = ['Part Name', 'Nickname', 'Category', 'Technical Name', 'Qty', `Est Cost (${currency})`, 'Tool Needed', 'Difficulty', 'Search Keyword', 'Top Supplier Link', 'Plain-English Purpose'];
  const rows = prototype.parts.map((p) => {
    const sup = getSuppliersForPart(p, currency)[0];
    return [
      p.name,
      defaultNickname(p),
      p.category,
      p.techName,
      p.qty || 1,
      (currency === 'INR' ? p.priceINR : p.priceUSD) * (p.qty || 1),
      p.tool || 'None',
      p.difficulty || 'Beginner',
      p.searchQuery || '',
      sup?.url || '',
      p.why || p.simple || ''
    ].map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',');
  });

  const csv = [headers.join(','), ...rows].join('\n');
  return saveText(
    `${slug(prototype.title)}-bom.csv`,
    csv,
    'text/csv;charset=utf-8',
    [{ name: 'CSV Spreadsheet', extensions: ['csv'] }]
  );
}

function buildVisualGuideHtml(prototype, currency = 'INR', snaps = null) {
  const totalStr = formatTotal(prototype.parts, currency);
  const totalRaw = prototype.parts.reduce((a, p) => a + (currency === 'INR' ? p.priceINR : p.priceUSD) * (p.qty || 1), 0);
  const rangeHigh = currency === 'INR'
    ? `₹${Math.round(totalRaw * 1.38).toLocaleString('en-IN')}`
    : `$${Math.round(totalRaw * 1.38).toLocaleString('en-US')}`;
  const isIn = currency !== 'USD';

  const bodyParts = prototype.parts.filter((p) => ['Outer Shell', 'Structure', 'Power', 'Hardware', 'Screen'].includes(p.category)).slice(0, 8);
  const brainParts = prototype.parts.filter((p) => ['Brain', 'Sensor', 'Action Part', 'Controls', 'Wiring'].includes(p.category)).slice(0, 8);
  // Guarantee both pages stay rich even for compact devices
  const sheet1Parts = bodyParts.length >= 2 ? bodyParts : prototype.parts.slice(0, Math.ceil(prototype.parts.length / 2));
  const sheet2Parts = brainParts.length >= 2 ? brainParts : prototype.parts.slice(Math.ceil(prototype.parts.length / 2));

  const rep = prototype.designReport;
  const stats = rep?.stats || {};
  const howItWorks = getHowItWorks(prototype);
  const quickSetup = getQuickSetup(prototype);
  const totalPages = 6;

  const partCardHtml = (p, idx) => {
    const thumb = snaps?.partThumbs?.[p.id];
    return `
      <div class="poster-card">
        <div class="pc-head">${idx + 1}. ${esc(p.name.toUpperCase())} <span>(${esc(defaultNickname(p))})</span></div>
        <div class="pc-body">
          ${thumb ? `<img class="pc-thumb" src="${thumb}" alt="${esc(p.name)}" />` : `<div class="pc-dot-lg" style="background:${p.color}"></div>`}
          <div class="pc-text">
            <strong>Function:</strong> ${esc(p.simple || p.why)}
          </div>
        </div>
      </div>`;
  };

  const bomRows = prototype.parts.map((p, i) => {
    const lo = Math.round((isIn ? p.priceINR : p.priceUSD) * (p.qty || 1));
    const hi = Math.round(lo * 1.45);
    const priceRange = isIn
      ? `₹${lo.toLocaleString('en-IN')} – ₹${hi.toLocaleString('en-IN')}`
      : `$${lo.toLocaleString('en-US')} – $${hi.toLocaleString('en-US')}`;
    const links = getSuppliersForPart(p, currency)
      .slice(0, 3)
      .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`)
      .join(' | ');
    return `
      <tr>
        <td class="num">${i + 1}</td>
        <td><strong>${esc(p.name)}</strong><br><span class="muted">${esc(p.techName)}</span></td>
        <td class="price">${esc(priceRange)}</td>
        <td class="links">${links}</td>
      </tr>`;
  }).join('');

  const c = prototype.connections || { power: [], inputs: [], brain: [], outputs: [] };
  const flowBox = (label, arr) => `
    <div class="flow-node">
      <div class="fn-lbl">${esc(label)}</div>
      <div class="fn-val">${esc((arr || []).map((x) => x.name).slice(0, 2).join(' + ') || label)}</div>
    </div>`;

  const stepCardsHtml = prototype.steps.slice(0, 6).map((s, idx) => `
    <div class="step-box">
      <div class="sb-num">${s.step}</div>
      ${snaps?.stepImages?.[idx] ? `<img class="sb-img" src="${snaps.stepImages[idx]}" alt="Step ${s.step}" />` : ''}
      <div class="sb-title">${esc(s.title)}</div>
      <div class="sb-desc">${esc(s.desc)}</div>
    </div>`).join('');

  const meetCardsHtml = prototype.parts.slice(0, 8).map((p, idx) => `
    <div class="meet-card">
      <span class="mc-num">${idx + 1}</span>
      ${snaps?.partThumbs?.[p.id] ? `<img src="${snaps.partThumbs[p.id]}" alt="${esc(p.name)}" />` : ''}
      <strong>${esc((p.shortName || p.name).toUpperCase())}</strong>
      <small>${esc(defaultNickname(p))}</small>
    </div>`).join('');

  const footer = (page) => `
    <div class="page-foot">
      <span>3D ${esc(prototype.title)} Dissection &amp; Assembly Guide · ProtoDesk</span>
      <span>Page ${page} of ${totalPages}</span>
    </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>3D ${esc(prototype.title)} Dissection &amp; Assembly Guide — ProtoDesk</title>
<style>
  @page { size: A4 portrait; margin: 12mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 0;
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
    background: #DCE4EC; color: #1E293B; line-height: 1.42;
  }
  .toolbar {
    position: sticky; top: 0; z-index: 50;
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 12px 24px; background: #1E3A5F; color: #FFFFFF;
    box-shadow: 0 4px 16px rgba(15, 23, 42, 0.25);
  }
  .toolbar strong { font-size: 14px; }
  .toolbar-btns { display: flex; gap: 10px; }
  .tb-btn {
    border: none; border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 700;
    cursor: pointer; background: #D9542B; color: #FFFFFF;
  }
  .tb-btn.ghost { background: rgba(255,255,255,0.16); color: #FFFFFF; }
  .page {
    width: 210mm; min-height: 297mm; margin: 18px auto;
    background: #FFFFFF; padding: 14mm 14mm 12mm;
    display: flex; flex-direction: column; gap: 12px;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
    border-radius: 6px; page-break-after: always; position: relative;
  }
  .page:last-child { page-break-after: auto; }
  .kicker { font-size: 10.5px; font-weight: 800; letter-spacing: 0.08em; color: #2B5B84; text-transform: uppercase; }
  .cover-title { margin: 4px 0 4px; font-size: 28px; font-weight: 800; color: #0F172A; letter-spacing: -0.02em; }
  .cover-sub { margin: 0 0 8px; font-size: 13px; color: #475569; }
  .rule { height: 2.5px; background: #1E3A5F; border-radius: 99px; margin-bottom: 4px; }
  .hero-frame {
    border: 1.5px solid #B7C9DA; border-radius: 12px; background: #F4F7FA;
    padding: 10px; text-align: center;
  }
  .hero-frame img { width: 100%; max-height: 410px; object-fit: contain; border-radius: 8px; display: block; margin: 0 auto; }
  .hero-cap { font-size: 11px; color: #475569; margin-top: 6px; text-align: left; }
  .stat-strip {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 4px;
  }
  .st-pill {
    background: #EEF4F9; border: 1px solid #C8D9E8; border-radius: 9px; padding: 8px 10px;
  }
  .st-pill small { display: block; font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; font-weight: 700; }
  .st-pill strong { display: block; font-size: 13px; color: #0F172A; margin-top: 2px; }
  .legend-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 14px; font-size: 11.2px; }
  .legend-item { display: flex; align-items: center; gap: 6px; }
  .lg-num {
    display: inline-grid; place-items: center; width: 18px; height: 18px; border-radius: 50%;
    background: #1E3A5F; color: #FFF; font-size: 10px; font-weight: 700; flex-shrink: 0;
  }
  .section-bar { border-left: 4px solid #2B5B84; padding-left: 10px; margin-top: 4px; }
  .section-bar h2 { margin: 0; font-size: 15px; color: #1E3A5F; }
  .section-bar p { margin: 2px 0 0; font-size: 11.5px; color: #475569; }
  .poster-banner {
    background: linear-gradient(135deg, #214A70 0%, #316694 100%);
    color: #FFFFFF; border-radius: 12px; padding: 12px 16px; text-align: center;
  }
  .poster-banner h2 { margin: 0; font-size: 20px; letter-spacing: 0.02em; }
  .poster-banner p { margin: 3px 0 0; font-size: 11px; opacity: 0.92; letter-spacing: 0.06em; text-transform: uppercase; font-weight: 700; }
  .poster-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 10px; flex: 1; align-content: start;
  }
  .poster-card {
    border: 1.5px solid #B7C9DA; border-radius: 10px; overflow: hidden; background: #F8FBFD;
    display: flex; flex-direction: column;
  }
  .pc-head {
    background: #2B5B84; color: #FFFFFF; padding: 6px 10px; font-size: 10.5px; font-weight: 800; letter-spacing: 0.02em;
  }
  .pc-head span { font-weight: 500; opacity: 0.9; }
  .pc-body { display: grid; grid-template-columns: 96px 1fr; gap: 8px; padding: 8px; align-items: center; }
  .pc-thumb { width: 96px; height: 72px; object-fit: contain; border-radius: 6px; border: 1px solid #D5E2EE; background: #FFFFFF; }
  .pc-dot-lg { width: 42px; height: 42px; border-radius: 50%; margin: 0 auto; }
  .pc-text { font-size: 10.6px; color: #334155; line-height: 1.38; }
  .band-strip {
    background: #E8F0F8; border: 1.5px solid #B7C9DA; border-radius: 10px; padding: 10px 12px;
  }
  .band-title {
    display: inline-block; background: #214A70; color: #FFF; font-size: 10px; font-weight: 800;
    padding: 2px 10px; border-radius: 99px; letter-spacing: 0.05em; margin-bottom: 8px;
  }
  .how-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .how-box { background: #FFFFFF; border: 1px solid #C8D9E8; border-radius: 8px; padding: 8px; text-align: center; }
  .how-box strong { display: block; font-size: 11px; color: #1E3A5F; }
  .how-box span { display: block; font-size: 9.8px; color: #475569; margin-top: 2px; }
  .flow-row { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
  .flow-node { flex: 1; background: #FFFFFF; border: 1.5px solid #2B5B84; border-radius: 8px; padding: 8px; text-align: center; }
  .fn-lbl { font-size: 9px; font-weight: 800; color: #2B5B84; letter-spacing: 0.05em; }
  .fn-val { font-size: 10.5px; font-weight: 700; color: #0F172A; margin-top: 2px; }
  .flow-arr { font-size: 16px; font-weight: 800; color: #2B5B84; }
  .wire-key { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 8px; }
  .wk { display: flex; align-items: center; gap: 6px; font-size: 10.5px; font-weight: 600; background: #F8FBFD; border: 1px solid #D5E2EE; padding: 6px 8px; border-radius: 7px; }
  .wk-line { width: 22px; height: 4px; border-radius: 99px; flex-shrink: 0; }
  .setup-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .setup-card { background: #F8FBFD; border: 1.5px solid #C8D9E8; border-radius: 10px; padding: 10px; }
  .sc-badge { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #D9542B; color: #FFF; font-size: 11px; font-weight: 800; margin-bottom: 5px; }
  .setup-card strong { display: block; font-size: 11px; color: #1E3A5F; }
  .setup-card p { margin: 4px 0 0; font-size: 10px; color: #475569; }
  .meet-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .meet-card { border: 1.5px solid #C8D9E8; border-radius: 9px; padding: 6px; text-align: center; background: #F8FBFD; position: relative; }
  .meet-card img { width: 100%; height: 58px; object-fit: contain; background: #FFF; border-radius: 6px; }
  .meet-card strong { display: block; font-size: 9.5px; color: #0F172A; margin-top: 3px; }
  .meet-card small { display: block; font-size: 9px; color: #475569; }
  .mc-num { position: absolute; top: 4px; left: 4px; width: 16px; height: 16px; border-radius: 50%; background: #D9542B; color: #FFF; font-size: 9px; font-weight: 800; display: grid; place-items: center; }
  .step-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 9px; }
  .step-box { border: 1.5px solid #C8D9E8; border-radius: 10px; padding: 8px; background: #FFFFFF; position: relative; }
  .sb-num { position: absolute; top: 6px; left: 6px; width: 20px; height: 20px; border-radius: 50%; background: #D9542B; color: #FFF; font-size: 10px; font-weight: 800; display: grid; place-items: center; }
  .sb-img { width: 100%; height: 92px; object-fit: contain; border-radius: 6px; background: #F4F7FA; border: 1px solid #E2E8F0; }
  .sb-title { font-size: 11px; font-weight: 800; color: #1E3A5F; margin-top: 5px; }
  .sb-desc { font-size: 9.7px; color: #475569; margin-top: 2px; line-height: 1.32; }
  table.bom { width: 100%; border-collapse: collapse; font-size: 10.8px; }
  table.bom th { background: #1E3A5F; color: #FFFFFF; text-align: left; padding: 8px 8px; font-size: 10.2px; }
  table.bom td { padding: 7px 8px; border-bottom: 1px solid #CBD5E1; vertical-align: top; }
  table.bom tr:nth-child(even) td { background: #F8FAFC; }
  table.bom .num { width: 26px; font-weight: 700; color: #475569; }
  table.bom .price { white-space: nowrap; font-weight: 700; color: #0F172A; }
  table.bom .muted { font-size: 9.5px; color: #64748B; }
  table.bom a { color: #1D4ED8; font-weight: 600; text-decoration: none; }
  table.bom a:hover { text-decoration: underline; }
  .total-row td { background: #E6F0FA !important; font-weight: 800; color: #0F172A; }
  .safety-box {
    border-left: 4px solid #1E3A5F; background: #F1F5F9; border-radius: 8px; padding: 10px 12px; font-size: 10.6px; color: #334155;
  }
  .safety-box strong { color: #0F172A; }
  .page-foot {
    margin-top: auto; padding-top: 8px; border-top: 1px solid #CBD5E1;
    display: flex; justify-content: space-between; font-size: 9.5px; color: #64748B;
  }
  @media print {
    body { background: #FFFFFF; }
    .toolbar { display: none !important; }
    .page { margin: 0; box-shadow: none; border-radius: 0; width: 100%; min-height: 273mm; padding: 6mm 6mm 4mm; }
  }
</style>
</head>
<body>
  <div class="toolbar">
    <strong>ProtoDesk · 6-Page Visual Dissection &amp; Assembly Guide — ${esc(prototype.title)}</strong>
    <div class="toolbar-btns">
      <button class="tb-btn" onclick="window.print()">Save as PDF / Print</button>
      <button class="tb-btn ghost" onclick="window.close()">Close</button>
    </div>
  </div>

  <!-- PAGE 1: COVER & EXPLODED 3D LAYER OVERVIEW -->
  <section class="page">
    <div>
      <div class="kicker">Project 3D Models · Visual Maker Guide (Ages 10+)</div>
      <h1 class="cover-title">How to Build Your Own ${esc(prototype.title)}</h1>
      <p class="cover-sub">${esc(prototype.idea)}</p>
      <div class="rule"></div>
    </div>

    <div class="hero-frame">
      ${snaps?.explodedUrl ? `<img src="${snaps.explodedUrl}" alt="Exploded 3D layer overview" />` : ''}
      <div class="hero-cap"><strong>Sheet 1 — Exploded 3D Layer Overview:</strong> Every internal and external layer of your ${esc(prototype.title)}, separated cleanly so you can understand how every part fits together.</div>
    </div>

    <div class="stat-strip">
      <div class="st-pill"><small>Design Type</small><strong>${esc(prototype.archetypeLabel)}</strong></div>
      <div class="st-pill"><small>Est. Total Cost</small><strong>${esc(totalStr)} (${esc(currency)})</strong></div>
      <div class="st-pill"><small>Build Time</small><strong>${esc(prototype.summary.buildTime)}</strong></div>
      <div class="st-pill"><small>AI Review Score</small><strong>${rep ? `${rep.finalScore}/100` : 'Verified'}</strong></div>
    </div>

    <div class="section-bar">
      <h2>Complete Part Map (${prototype.parts.length} Parts)</h2>
      <p>${stats.massG ? `Est. Weight ~${stats.massG}g · Size ${esc(stats.sizeMm || '')} · ${esc(stats.perfLabel || '')}` : 'Built with beginner-friendly, easy-to-source components.'}</p>
    </div>

    <div class="legend-grid">
      ${prototype.parts.map((p, i) => `
        <div class="legend-item">
          <span class="lg-num">${i + 1}</span>
          <span><strong>${esc(p.name)}</strong> <span style="color:#64748B">(${esc(defaultNickname(p))})</span></span>
        </div>`).join('')}
    </div>

    ${footer(1)}
  </section>

  <!-- PAGE 2: PART 1 — EXTERNAL & STRUCTURAL SYSTEM -->
  <section class="page">
    <div class="poster-banner">
      <h2>${esc(prototype.title.toUpperCase())} PARTS &amp; FUNCTIONS</h2>
      <p>• Part 1: External &amp; Structural System (The Body) •</p>
    </div>

    <div class="poster-grid">
      ${sheet1Parts.map((p, i) => partCardHtml(p, i)).join('')}
    </div>

    <div class="band-strip">
      <span class="band-title">HOW IT WORKS</span>
      <div class="how-row">
        ${howItWorks.map((h) => `<div class="how-box"><strong>${esc(h.k)}</strong><span>${esc(h.s)}</span></div>`).join('')}
      </div>
    </div>

    ${footer(2)}
  </section>

  <!-- PAGE 3: PART 2 — THE BRAIN & ELECTRONICS SYSTEM -->
  <section class="page">
    <div class="poster-banner">
      <h2>${esc(prototype.title.toUpperCase())} PARTS &amp; FUNCTIONS</h2>
      <p>• Part 2: The Brain &amp; Electronics System (The Insides) •</p>
    </div>

    <div class="poster-grid">
      ${sheet2Parts.map((p, i) => partCardHtml(p, i)).join('')}
    </div>

    <div class="band-strip">
      <span class="band-title">ELECTRONIC SIGNAL FLOW</span>
      <div class="flow-row">
        ${flowBox('POWER', c.power)}
        <span class="flow-arr">→</span>
        ${flowBox('INPUTS', c.inputs)}
        <span class="flow-arr">→</span>
        ${flowBox('BRAIN', c.brain)}
        <span class="flow-arr">→</span>
        ${flowBox('OUTPUTS', c.outputs)}
      </div>
    </div>

    ${footer(3)}
  </section>

  <!-- PAGE 4: PART 3 — WIRING, CONNECTIONS & 4-STEP SETUP -->
  <section class="page">
    <div class="poster-banner">
      <h2>WIRING, CONNECTIONS &amp; QUICK SETUP</h2>
      <p>• How to Connect All Parts Safely (Ages 10+) •</p>
    </div>

    <div class="hero-frame">
      ${snaps?.assembledUrl ? `<img src="${snaps.assembledUrl}" alt="Assembled 3D view" style="max-height:290px" />` : ''}
      <div class="hero-cap"><strong>Sheet 4 — Assembled Reference:</strong> Finished shape once all internal boards, power pack, and outer shell layers snap together cleanly.</div>
    </div>

    <div class="band-strip">
      <span class="band-title">COLOR-CODED WIRE GUIDE</span>
      <div class="wire-key">
        <div class="wk"><span class="wk-line" style="background:#DC2626"></span>Power (+) / Red</div>
        <div class="wk"><span class="wk-line" style="background:#1F2937"></span>Ground (−) / Black</div>
        <div class="wk"><span class="wk-line" style="background:#2563EB"></span>Signal / Control</div>
        <div class="wk"><span class="wk-line" style="background:#D97706"></span>Data / Display Ribbon</div>
      </div>
    </div>

    <div class="section-bar">
      <h2>Easy 4-Step Connect &amp; Test</h2>
      <p>Follow this safe power-up sequence before closing the outer shell.</p>
    </div>

    <div class="setup-row">
      ${quickSetup.map((q, idx) => `
        <div class="setup-card">
          <span class="sc-badge">${idx + 1}</span>
          <strong>${esc(q.title)}</strong>
          <p>${esc(q.desc)}</p>
        </div>`).join('')}
    </div>

    ${rep ? `
      <div class="safety-box">
        <strong>AI Engineering Review Notes (${rep.v1Score} → ${rep.finalScore}/100):</strong><br/>
        ${(rep.checks || []).slice(0, 3).map((ch) => `• <strong>${esc(ch.issue)}:</strong> ${esc(ch.fix)}`).join('<br/>')}
      </div>` : ''}

    ${footer(4)}
  </section>

  <!-- PAGE 5: PART 4 — MEET THE PARTS & EASY 6-STEP ASSEMBLY -->
  <section class="page">
    <div class="poster-banner">
      <h2>HOW TO BUILD YOUR ${esc(prototype.title.toUpperCase())}!</h2>
      <p>• Part 4: Meet the Parts &amp; Easy 6-Step Assembly •</p>
    </div>

    <div class="section-bar">
      <h2>Meet the Parts</h2>
      <p>Lay these parts out on a clean towel before you begin.</p>
    </div>

    <div class="meet-grid">
      ${meetCardsHtml}
    </div>

    <div class="section-bar" style="margin-top:6px">
      <h2>Easy 6-Step Assembly Sequence</h2>
      <p>Progressive layer-by-layer build rendered directly from your 3D prototype.</p>
    </div>

    <div class="step-grid">
      ${stepCardsHtml}
    </div>

    ${footer(5)}
  </section>

  <!-- PAGE 6: PART 5 — PARTS COST, TRUSTED BRANDS & DIRECT BUY LINKS -->
  <section class="page">
    <div class="section-bar">
      <h2>Part 5: Parts Cost (${esc(currency)}), Recommended Brands &amp; Buy Links (${isIn ? 'India' : 'Global'})</h2>
      <p>Prices are approximate market ranges. Compare stores before ordering.</p>
    </div>

    <table class="bom">
      <thead>
        <tr>
          <th>#</th>
          <th>Component &amp; Recommended Option</th>
          <th>Approx. Price</th>
          <th>Where to Buy</th>
        </tr>
      </thead>
      <tbody>
        ${bomRows}
        <tr class="total-row">
          <td colspan="2">Estimated Total Cost (Core Starter Build)</td>
          <td class="price">${esc(totalStr)}</td>
          <td>${prototype.parts.length} parts total</td>
        </tr>
        <tr class="total-row">
          <td colspan="2">Estimated Upper Range (Brand-Name / Extra Spares)</td>
          <td class="price">${esc(rangeHigh)}</td>
          <td>Includes tools &amp; spare allowance</td>
        </tr>
      </tbody>
    </table>

    <div class="safety-box">
      <strong>Tools You Will Need:</strong> ${esc(prototype.summary.tools.join(' · '))}
    </div>

    <div class="safety-box">
      <strong>Maker Safety First!</strong><br/>
      ${prototype.summary.safety.map((s) => `• ${esc(s)}`).join('<br/>')}
    </div>

    ${footer(6)}
  </section>
</body>
</html>`;
}

export async function exportBuildGuideHtml(prototype, currency = 'INR', viewport = null) {
  let snaps = null;
  if (viewport?.captureGuideSnapshots) {
    try {
      snaps = viewport.captureGuideSnapshots(prototype.steps);
    } catch {
      snaps = null;
    }
  }
  const html = buildVisualGuideHtml(prototype, currency, snaps);

  // Open printable Visual Dissection & Assembly Guide window so user can click "Save as PDF" immediately!
  try {
    const win = window.open('', '_blank');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
      return `${slug(prototype.title)}-dissection-guide.pdf`;
    }
  } catch {
    // Popup blocked — fall back to saving the standalone HTML file
  }

  return saveText(
    `${slug(prototype.title)}-dissection-guide.html`,
    html,
    'text/html;charset=utf-8',
    [{ name: 'Printable Visual Guide (HTML / Save as PDF)', extensions: ['html'] }]
  );
}

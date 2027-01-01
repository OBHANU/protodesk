import * as THREE from 'three';

/**
 * Procedural Canvas Textures for realistic industrial hardware prototypes.
 * Works 100% offline with zero external image dependencies.
 */

export function createPcbTexture(color = '#1B5E42', label = 'PROTODESK REV 1.0') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Solder mask base
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven FR4 sheen
  ctx.strokeStyle = 'rgba(255,255,255,0.035)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 512; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Copper traces beneath mask
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    const x1 = 48 + (i * 23) % 410;
    const y1 = 40 + (i * 47) % 140;
    const midY = y1 + 90 + (i % 4) * 32;
    const x2 = x1 + ((i % 2 === 0 ? 1 : -1) * (30 + (i % 3) * 28));
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1, midY);
    ctx.lineTo(Math.max(24, Math.min(488, x2)), midY + 40);
    ctx.lineTo(Math.max(24, Math.min(488, x2)), 468);
    ctx.stroke();
  }

  // Silkscreen border
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.strokeRect(18, 18, 476, 476);

  // Corner mounting holes
  const corners = [[38, 38], [474, 38], [38, 474], [474, 474]];
  corners.forEach(([x, y]) => {
    ctx.fillStyle = '#D9B15F';
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1E2124';
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  // Gold edge pad rows
  for (let i = 0; i < 12; i++) {
    const y = 92 + i * 28;
    ctx.fillStyle = '#DFB864';
    ctx.beginPath();
    ctx.arc(28, y, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(484, y, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1E2124';
    ctx.beginPath();
    ctx.arc(28, y, 2.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(484, y, 2.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Silkscreen text
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = 'bold 20px monospace';
  ctx.fillText(label.toUpperCase().slice(0, 22), 54, 456);
  ctx.font = '14px monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.fillText('3.3V  GND  SDA  SCL  TX  RX', 54, 62);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createScreenTexture({ title = 'SMART DEVICE', primary = 'OK', sub = 'All systems ready', accent = '#D9542B', archetype = 'handheld' }) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');

  // Deep crisp OLED backdrop
  ctx.fillStyle = '#0F151A';
  ctx.fillRect(0, 0, 512, 320);

  // Top status bar
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 0, 512, 46);

  ctx.fillStyle = '#E6ECEF';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText(title.toUpperCase().slice(0, 20), 22, 29);

  // Battery & Wi-Fi glyph
  ctx.strokeStyle = '#6EE7B7';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(450, 14, 34, 18);
  ctx.fillStyle = '#6EE7B7';
  ctx.fillRect(454, 18, 22, 10);
  ctx.fillRect(485, 19, 3, 8);

  // Accent bar
  ctx.fillStyle = accent;
  ctx.fillRect(22, 64, 46, 5);

  if (archetype === 'planter') {
    // Cute friendly plant face OLED graphic!
    ctx.strokeStyle = '#6EE7B7';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    // Eyes
    ctx.beginPath();
    ctx.arc(178, 145, 22, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(334, 145, 22, Math.PI, 0);
    ctx.stroke();
    // Smile
    ctx.beginPath();
    ctx.arc(256, 170, 54, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();

    ctx.fillStyle = '#9FE3C8';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(primary, 256, 266);
    ctx.fillStyle = '#8FA0AA';
    ctx.font = '16px sans-serif';
    ctx.fillText(sub.slice(0, 34), 256, 296);
    ctx.textAlign = 'left';
  } else {
    // Clean industrial readout screen
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 64px monospace';
    ctx.fillText(primary.slice(0, 10), 22, 162);

    ctx.fillStyle = '#9FB0BA';
    ctx.font = '20px sans-serif';
    ctx.fillText(sub.slice(0, 32), 22, 202);

    // Minimal bar indicator
    ctx.fillStyle = 'rgba(255,255,255,0.09)';
    ctx.fillRect(22, 232, 468, 14);
    ctx.fillStyle = accent;
    ctx.fillRect(22, 232, 312, 14);

    // Live trend sparkline
    ctx.strokeStyle = '#6EE7B7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    const pts = [292, 286, 290, 276, 280, 268, 274, 262, 266, 258];
    pts.forEach((y, i) => {
      const x = 22 + i * 52;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createSolarTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#14243B';
  ctx.fillRect(0, 0, 512, 512);

  const cols = 4;
  const rows = 6;
  const pad = 10;
  const cw = (512 - pad * (cols + 1)) / cols;
  const ch = (512 - pad * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const x = pad + col * (cw + pad);
      const y = pad + r * (ch + pad);
      const g = ctx.createLinearGradient(x, y, x + cw, y + ch);
      g.addColorStop(0, '#1D3B63');
      g.addColorStop(1, '#0F2240');
      ctx.fillStyle = g;
      ctx.fillRect(x, y, cw, ch);

      // Fine silver fingers
      ctx.strokeStyle = 'rgba(210, 224, 240, 0.35)';
      ctx.lineWidth = 1;
      for (let fy = y + 8; fy < y + ch; fy += 8) {
        ctx.beginPath();
        ctx.moveTo(x + 2, fy);
        ctx.lineTo(x + cw - 2, fy);
        ctx.stroke();
      }
      // Busbar
      ctx.fillStyle = 'rgba(225, 232, 242, 0.72)';
      ctx.fillRect(x + cw * 0.5 - 1.5, y, 3, ch);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function createGrilleTexture(baseColor = '#2D3238') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = 'rgba(10, 12, 14, 0.72)';
  for (let y = 12; y < 256; y += 16) {
    const off = ((y / 16) % 2) * 8;
    for (let x = 10 + off; x < 256; x += 16) {
      ctx.beginPath();
      ctx.arc(x, y, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createSoilTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#4A3628';
  ctx.fillRect(0, 0, 256, 256);

  // Organic soil grains
  for (let i = 0; i < 650; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * 256;
    const y = (Math.sin(i * 78.233) * 43758.5453 % 1 + 1) % 1 * 256;
    const r = 1.5 + (i % 5) * 0.9;
    ctx.fillStyle = i % 9 === 0 ? '#8C7A65' : (i % 3 === 0 ? '#36251A' : '#5E4432');
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCarbonTexture(repeat = 4) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#1E2228';
  ctx.fillRect(0, 0, 256, 256);

  const step = 16;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      const diag = ((x / step) + (y / step)) % 2 === 0;
      const g = diag
        ? ctx.createLinearGradient(x, y, x + step, y + step)
        : ctx.createLinearGradient(x + step, y, x, y + step);
      g.addColorStop(0, diag ? '#333942' : '#181C22');
      g.addColorStop(0.5, diag ? '#47505C' : '#262C34');
      g.addColorStop(1, diag ? '#22272F' : '#13161B');
      ctx.fillStyle = g;
      ctx.fillRect(x, y, step, step);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 4;
  return tex;
}

export function createWatchWaveTexture(title = 'AI WATCH', sub = 'Tap · Speak · Listen') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Deep radial AMOLED night-blue face
  const bg = ctx.createRadialGradient(256, 256, 20, 256, 256, 260);
  bg.addColorStop(0, '#132A3C');
  bg.addColorStop(0.65, '#0B1622');
  bg.addColorStop(1, '#060A10');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Outer sleek tick ring
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const r1 = i % 5 === 0 ? 222 : 230;
    const r2 = 240;
    ctx.strokeStyle = i % 5 === 0 ? 'rgba(110, 231, 224, 0.7)' : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = i % 5 === 0 ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1);
    ctx.lineTo(256 + Math.cos(a) * r2, 256 + Math.sin(a) * r2);
    ctx.stroke();
  }

  // Title top arc
  ctx.fillStyle = '#9FE3EE';
  ctx.font = 'bold 20px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title.toUpperCase().slice(0, 14), 256, 128);

  // Glowing friendly AI voice waveform bars
  const heights = [24, 48, 84, 58, 118, 92, 134, 78, 108, 64, 42, 26];
  const barW = 14;
  const gap = 10;
  const totalW = heights.length * barW + (heights.length - 1) * gap;
  const startX = 256 - totalW / 2;
  heights.forEach((h, i) => {
    const x = startX + i * (barW + gap);
    const y = 256 - h / 2;
    const grad = ctx.createLinearGradient(0, y, 0, y + h);
    grad.addColorStop(0, '#5EEAD4');
    grad.addColorStop(0.55, '#38BDF8');
    grad.addColorStop(1, '#F97316');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, h, 7);
    ctx.fill();
  });

  // Status caption & glowing dots
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 22px sans-serif';
  ctx.fillText(sub.slice(0, 22), 256, 384);

  ['#38BDF8', '#5EEAD4', '#FB923C'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(236 + i * 20, 418, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}


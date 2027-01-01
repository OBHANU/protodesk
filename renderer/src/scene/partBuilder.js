import * as THREE from 'three';
import {
  createPcbTexture,
  createScreenTexture,
  createSolarTexture,
  createGrilleTexture,
  createSoilTexture,
  createCarbonTexture,
  createWatchWaveTexture
} from './textures.js';

/**
 * Helper: create a rounded-rectangle THREE.Shape centered at (0,0).
 */
function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  const rad = Math.min(r, hw * 0.95, hh * 0.95);
  s.moveTo(-hw + rad, -hh);
  s.lineTo(hw - rad, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + rad);
  s.lineTo(hw, hh - rad);
  s.quadraticCurveTo(hw, hh, hw - rad, hh);
  s.lineTo(-hw + rad, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - rad);
  s.lineTo(-hw, -hh + rad);
  s.quadraticCurveTo(-hw, -hh, -hw + rad, -hh);
  return s;
}

function extrudeRounded(w, h, r, depth, bevel = 0.06) {
  const geo = new THREE.ExtrudeGeometry(roundedRectShape(w, h, r), {
    depth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: bevel,
    bevelThickness: bevel
  });
  geo.center();
  return geo;
}

function stdMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.45,
    metalness: opts.metalness ?? 0.08,
    transparent: opts.transparent ?? false,
    opacity: opts.opacity ?? 1,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    side: opts.side ?? THREE.FrontSide,
    map: opts.map ?? null
  });
}

function addShadows(obj) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  return obj;
}

/**
 * Build a realistic procedural 3D hardware sub-assembly based on part.geometryType.
 */
export function buildPartMesh(part, prototype) {
  const group = new THREE.Group();
  group.name = part.id;
  const spec = part.geom || {};
  const primaryHex = prototype.palette?.shell || '#ECE9E1';
  const accentHex = prototype.palette?.accent || '#D9542B';
  const darkHex = '#2B3036';

  const type = spec.type || 'box';

  switch (type) {
    case 'shell_bottom': {
      const w = spec.w || 2.8;
      const d = spec.d || 1.9;
      const h = spec.h || 0.48;
      const outer = new THREE.Mesh(
        extrudeRounded(w, d, spec.r || 0.36, h, 0.06),
        stdMat(spec.color || primaryHex, { roughness: 0.56, metalness: 0.04 })
      );
      outer.rotation.x = Math.PI / 2;
      group.add(outer);

      // Subtle inner cavity tray
      const tray = new THREE.Mesh(
        extrudeRounded(w - 0.3, d - 0.3, Math.max(0.15, (spec.r || 0.36) - 0.14), h * 0.45, 0.02),
        stdMat('#C9C4B8', { roughness: 0.72 })
      );
      tray.rotation.x = Math.PI / 2;
      tray.position.y = h * 0.3;
      group.add(tray);

      // 4 rubber feet underneath
      const footGeo = new THREE.CylinderGeometry(0.11, 0.12, 0.08, 16);
      const footMat = stdMat('#26292E', { roughness: 0.92 });
      const fx = w * 0.36;
      const fz = d * 0.34;
      [[-fx, -fz], [fx, -fz], [-fx, fz], [fx, fz]].forEach(([x, z]) => {
        const foot = new THREE.Mesh(footGeo, footMat);
        foot.position.set(x, -h / 2 - 0.08, z);
        group.add(foot);
      });
      break;
    }

    case 'shell_top': {
      const w = spec.w || 2.8;
      const d = spec.d || 1.9;
      const h = spec.h || 0.32;
      const shape = roundedRectShape(w, d, spec.r || 0.36);

      if (spec.cutout) {
        const cw = spec.cutout.w || w * 0.62;
        const ch = spec.cutout.h || d * 0.52;
        const hole = roundedRectShape(cw, ch, 0.12);
        shape.holes.push(hole);
      }

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: h,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.06,
        bevelThickness: 0.06
      });
      geo.center();
      const shell = new THREE.Mesh(geo, stdMat(spec.color || primaryHex, { roughness: 0.42, metalness: 0.05 }));
      shell.rotation.x = Math.PI / 2;
      group.add(shell);

      // Protective front glass lens if cutout exists
      if (spec.cutout) {
        const cw = spec.cutout.w || w * 0.62;
        const ch = spec.cutout.h || d * 0.52;
        const glass = new THREE.Mesh(
          new THREE.BoxGeometry(cw, 0.03, ch),
          new THREE.MeshPhysicalMaterial({
            color: '#DCE9F2',
            transparent: true,
            opacity: 0.3,
            roughness: 0.08,
            metalness: 0.05,
            transmission: 0.6,
            clearcoat: 1
          })
        );
        glass.position.y = h / 2 + 0.03;
        group.add(glass);
      }

      // Accent chamfer trim stripe
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.42, 0.04, 0.06),
        stdMat(accentHex, { roughness: 0.35 })
      );
      stripe.position.set(0, h / 2 + 0.055, d * 0.39);
      group.add(stripe);
      break;
    }

    case 'pot_shell': {
      const topR = spec.topR || 1.38;
      const botR = spec.botR || 1.05;
      const h = spec.h || 2.1;

      // Lathe cross-section for a smooth ceramic wall with thickness
      const pts = [
        new THREE.Vector2(0.01, -h / 2),
        new THREE.Vector2(botR, -h / 2),
        new THREE.Vector2(topR, h / 2 - 0.12),
        new THREE.Vector2(topR + 0.04, h / 2),
        new THREE.Vector2(topR - 0.14, h / 2),
        new THREE.Vector2(botR - 0.14, -h / 2 + 0.2),
        new THREE.Vector2(0.01, -h / 2 + 0.2)
      ];
      const lathe = new THREE.Mesh(
        new THREE.LatheGeometry(pts, 48),
        stdMat(spec.color || '#EFECE4', { roughness: 0.62, metalness: 0.02 })
      );
      group.add(lathe);

      // Decorative matte terracotta rim band
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(topR - 0.05, 0.065, 16, 48),
        stdMat(accentHex, { roughness: 0.5 })
      );
      band.rotation.x = Math.PI / 2;
      band.position.y = h / 2 - 0.06;
      group.add(band);

      // Front recessed display bezel pad
      const bezel = new THREE.Mesh(
        extrudeRounded(1.08, 0.68, 0.14, 0.14, 0.03),
        stdMat('#2D3338', { roughness: 0.42 })
      );
      bezel.position.set(0, -0.1, topR * 0.87);
      bezel.rotation.x = -0.14;
      group.add(bezel);
      break;
    }

    case 'plant_soil': {
      const r = spec.r || 1.12;
      const soil = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r * 0.88, 0.48, 36),
        stdMat('#FFFFFF', { map: createSoilTexture(), roughness: 0.96 })
      );
      group.add(soil);

      // Stylized sculptural desk succulent/monstera leaves so the prototype feels alive!
      const stemMat = stdMat('#3B7351', { roughness: 0.55 });
      const leafMat = stdMat('#4F8F64', { roughness: 0.48 });
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + 0.3;
        const leafGroup = new THREE.Group();
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.72 + (i % 2) * 0.18, 10), stemMat);
        stem.position.y = 0.36;
        stem.rotation.z = 0.32 + (i % 3) * 0.12;
        leafGroup.add(stem);

        const blade = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), leafMat);
        blade.scale.set(0.85, 0.18, 1.35);
        blade.position.set(-0.24 - (i % 2) * 0.05, 0.72 + (i % 2) * 0.16, 0);
        blade.rotation.z = 0.45;
        leafGroup.add(blade);

        leafGroup.rotation.y = angle;
        leafGroup.position.y = 0.16;
        group.add(leafGroup);
      }
      break;
    }

    case 'water_tank': {
      const r = spec.r || 0.92;
      const h = spec.h || 0.56;
      const tank = new THREE.Mesh(
        new THREE.CylinderGeometry(r, r * 0.94, h, 36),
        new THREE.MeshPhysicalMaterial({
          color: '#79B7D9',
          transparent: true,
          opacity: 0.56,
          roughness: 0.15,
          metalness: 0.02,
          clearcoat: 0.8
        })
      );
      group.add(tank);

      // Subtle inner water surface disc
      const water = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.9, r * 0.9, h * 0.62, 32),
        stdMat('#3A92C4', { transparent: true, opacity: 0.65, roughness: 0.1 })
      );
      water.position.y = -0.06;
      group.add(water);
      break;
    }

    case 'pcb': {
      const w = spec.w || 1.9;
      const d = spec.d || 1.25;
      const pcbMat = stdMat('#FFFFFF', {
        map: createPcbTexture(spec.boardColor || '#1C5E44', spec.label || prototype.title || 'PROTODESK'),
        roughness: 0.38,
        metalness: 0.15
      });
      const board = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), pcbMat);
      group.add(board);

      // Metallic RF Shield Can (ESP32 / radio module)
      const rfCan = new THREE.Mesh(
        new THREE.BoxGeometry(w * 0.38, 0.16, d * 0.52),
        stdMat('#C9CFD4', { roughness: 0.28, metalness: 0.85 })
      );
      rfCan.position.set(-w * 0.14, 0.11, 0);
      group.add(rfCan);

      // Main IC chip beside shield
      const ic = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.06, 0.24),
        stdMat('#22262B', { roughness: 0.4 })
      );
      ic.position.set(w * 0.22, 0.07, -d * 0.12);
      group.add(ic);

      // Pin headers (2 rows)
      const pinGeo = new THREE.BoxGeometry(w * 0.72, 0.16, 0.06);
      const pinMat = stdMat('#212529', { roughness: 0.55 });
      const p1 = new THREE.Mesh(pinGeo, pinMat);
      p1.position.set(0, 0.08, d * 0.42);
      const p2 = p1.clone();
      p2.position.z = -d * 0.42;
      group.add(p1, p2);

      // USB micro/C connector at edge
      const usb = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.11, 0.24),
        stdMat('#BFC7CE', { roughness: 0.26, metalness: 0.88 })
      );
      usb.position.set(w * 0.42, 0.08, 0);
      group.add(usb);

      // Status SMD LED
      const led = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.05, 0.08),
        stdMat(accentHex, { emissive: accentHex, emissiveIntensity: 0.9, roughness: 0.2 })
      );
      led.position.set(w * 0.26, 0.07, d * 0.22);
      group.add(led);
      break;
    }

    case 'display': {
      const w = spec.w || 1.65;
      const d = spec.h || 1.05;
      // Blue/dark PCB carrier
      const carrier = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.16, 0.07, d + 0.2),
        stdMat('#1F3E64', { roughness: 0.45, metalness: 0.15 })
      );
      group.add(carrier);

      // Screen bezel frame
      const bezel = new THREE.Mesh(
        new THREE.BoxGeometry(w + 0.06, 0.05, d + 0.06),
        stdMat('#14171A', { roughness: 0.3 })
      );
      bezel.position.y = 0.055;
      group.add(bezel);

      // Live procedural screen surface
      const screenTex = createScreenTexture({
        title: prototype.title,
        primary: prototype.screenPrimary || 'READY',
        sub: prototype.screenSub || 'Prototype active',
        accent: accentHex,
        archetype: prototype.archetype
      });
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(w - 0.02, d - 0.02),
        new THREE.MeshBasicMaterial({ map: screenTex })
      );
      panel.rotation.x = -Math.PI / 2;
      panel.position.y = 0.082;
      group.add(panel);
      if (spec.vertical) {
        group.rotation.x = Math.PI / 2;
      }
      break;
    }

    case 'battery_lipo': {
      const w = spec.w || 1.65;
      const d = spec.d || 1.1;
      const h = spec.h || 0.22;
      // Silver pouch foil body
      const pouch = new THREE.Mesh(
        extrudeRounded(w, d, 0.08, h, 0.03),
        stdMat('#C9CFD5', { roughness: 0.32, metalness: 0.68 })
      );
      pouch.rotation.x = Math.PI / 2;
      group.add(pouch);

      // Amber Kapton protective tape strip at terminals
      const tape = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, h + 0.06, d + 0.04),
        stdMat('#D7902B', { roughness: 0.36, transparent: true, opacity: 0.92 })
      );
      tape.position.x = w * 0.42;
      group.add(tape);

      // Red & black power leads
      const red = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 8), stdMat('#D13B32'));
      red.rotation.z = Math.PI / 2;
      red.position.set(w * 0.62, 0, -0.09);
      const blk = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 8), stdMat('#212428'));
      blk.rotation.z = Math.PI / 2;
      blk.position.set(w * 0.62, 0, 0.09);
      group.add(red, blk);
      break;
    }

    case 'battery_18650': {
      // Holder sled
      const sled = new THREE.Mesh(
        extrudeRounded(1.9, 0.88, 0.08, 0.28, 0.02),
        stdMat('#25292E', { roughness: 0.65 })
      );
      sled.rotation.x = Math.PI / 2;
      sled.position.y = -0.06;
      group.add(sled);

      // Cylindrical cell
      const cell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.26, 1.72, 28),
        stdMat('#3A6EA5', { roughness: 0.34, metalness: 0.25 })
      );
      cell.rotation.z = Math.PI / 2;
      cell.position.y = 0.08;
      group.add(cell);

      // Positive terminal button
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.08, 16),
        stdMat('#CFD5DB', { roughness: 0.22, metalness: 0.9 })
      );
      cap.rotation.z = Math.PI / 2;
      cap.position.set(0.88, 0.08, 0);
      group.add(cap);
      break;
    }

    case 'solar_panel': {
      const w = spec.w || 2.1;
      const d = spec.d || 1.45;
      // Aluminum frame
      const frame = new THREE.Mesh(
        extrudeRounded(w, d, 0.08, 0.1, 0.02),
        stdMat('#AEB6BE', { roughness: 0.32, metalness: 0.8 })
      );
      frame.rotation.x = Math.PI / 2;
      group.add(frame);

      // Solar cells face
      const cells = new THREE.Mesh(
        new THREE.PlaneGeometry(w - 0.16, d - 0.16),
        stdMat('#FFFFFF', { map: createSolarTexture(), roughness: 0.18, metalness: 0.35 })
      );
      cells.rotation.x = -Math.PI / 2;
      cells.position.y = 0.072;
      group.add(cells);
      break;
    }

    case 'soil_sensor': {
      // Top PCB head
      const head = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.07, 0.34),
        stdMat('#1F2428', { roughness: 0.5 })
      );
      head.position.y = 0.62;
      group.add(head);

      // Two capacitive gold-edged prongs
      const prongGeo = new THREE.BoxGeometry(0.12, 1.25, 0.06);
      const prongMat = stdMat('#C79B42', { roughness: 0.35, metalness: 0.72 });
      const p1 = new THREE.Mesh(prongGeo, prongMat);
      p1.position.set(-0.1, 0, 0);
      const p2 = p1.clone();
      p2.position.x = 0.1;
      group.add(p1, p2);

      // Black insulating coating core
      const coat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.25, 0.04), stdMat('#272C31', { roughness: 0.6 }));
      group.add(coat);
      break;
    }

    case 'pump': {
      // Submersible cylindrical motor body
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.68, 24),
        stdMat('#F2F0EB', { roughness: 0.42 })
      );
      group.add(body);
      // Outlet nozzle
      const nozzle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.09, 0.38, 16),
        stdMat('#DCE3E8', { roughness: 0.38 })
      );
      nozzle.position.set(0.24, 0.28, 0);
      nozzle.rotation.z = -0.35;
      group.add(nozzle);
      // Curved clear silicone tube
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.3, 0.44, 0),
        new THREE.Vector3(0.56, 0.78, 0),
        new THREE.Vector3(0.34, 1.15, 0.08),
        new THREE.Vector3(0.04, 1.1, 0.1)
      ]);
      const tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 20, 0.055, 12, false),
        stdMat('#D7E7F0', { transparent: true, opacity: 0.65, roughness: 0.15 })
      );
      group.add(tube);
      break;
    }

    case 'air_sensor': {
      // Metallic laser dust/CO2/BME box
      const metalBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.28, 0.68),
        stdMat('#C6CDD4', { roughness: 0.28, metalness: 0.86 })
      );
      group.add(metalBox);

      // Intake grille disc
      const intake = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.31, 24),
        stdMat('#FFFFFF', { map: createGrilleTexture('#2F353B'), roughness: 0.6 })
      );
      intake.position.set(-0.12, 0, 0);
      group.add(intake);

      // Green breakout PCB tab underneath
      const tab = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.06, 0.74),
        stdMat('#225C43', { roughness: 0.45 })
      );
      tab.position.y = -0.16;
      group.add(tab);
      break;
    }

    case 'ultrasonic': {
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.07, 0.48),
        stdMat('#1F588C', { roughness: 0.42 })
      );
      group.add(board);

      const barrelGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.28, 24);
      const barrelMat = stdMat('#CDD3D8', { roughness: 0.26, metalness: 0.86 });
      const meshMat = stdMat('#353B41', { roughness: 0.75 });
      [-0.31, 0.31].forEach((x) => {
        const b = new THREE.Mesh(barrelGeo, barrelMat);
        b.position.set(x, 0.16, 0);
        const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.3, 20), meshMat);
        inner.position.set(x, 0.17, 0);
        group.add(b, inner);
      });
      group.rotation.x = Math.PI / 2;
      break;
    }

    case 'pir_sensor': {
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.06, 0.68),
        stdMat('#1B5E42', { roughness: 0.45 })
      );
      group.add(pcb);
      // Faceted white Fresnel dome
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        stdMat('#F5F3EE', { roughness: 0.38, transparent: true, opacity: 0.92 })
      );
      dome.position.y = 0.03;
      group.add(dome);
      break;
    }

    case 'camera': {
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.07, 0.62),
        stdMat('#22262B', { roughness: 0.48 })
      );
      group.add(pcb);
      const housing = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.16, 0.32),
        stdMat('#1C1F23', { roughness: 0.38 })
      );
      housing.position.y = 0.11;
      group.add(housing);
      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.15, 0.18, 24),
        stdMat('#181B1F', { roughness: 0.25, metalness: 0.4 })
      );
      barrel.position.y = 0.25;
      group.add(barrel);
      const lens = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 20, 16),
        new THREE.MeshPhysicalMaterial({
          color: '#1E3C5C',
          roughness: 0.04,
          metalness: 0.2,
          clearcoat: 1
        })
      );
      lens.scale.set(1, 0.55, 1);
      lens.position.y = 0.34;
      group.add(lens);
      break;
    }

    case 'speaker': {
      // Basket frame
      const frame = new THREE.Mesh(
        new THREE.CylinderGeometry(0.62, 0.44, 0.32, 32),
        stdMat('#282C31', { roughness: 0.55, metalness: 0.3 })
      );
      group.add(frame);
      // Paper cone
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.54, 0.18, 32, 1, true),
        stdMat('#3A3F45', { roughness: 0.8, side: THREE.DoubleSide })
      );
      cone.rotation.x = Math.PI;
      cone.position.y = 0.08;
      group.add(cone);
      // Dust cap
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(0.18, 20, 14),
        stdMat('#1E2125', { roughness: 0.42 })
      );
      cap.scale.set(1, 0.55, 1);
      cap.position.y = 0.06;
      group.add(cap);
      // Rear magnet ring
      const magnet = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.14, 24),
        stdMat('#7C848C', { roughness: 0.4, metalness: 0.8 })
      );
      magnet.position.y = -0.2;
      group.add(magnet);
      break;
    }

    case 'buzzer': {
      const cyl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.26, 24),
        stdMat('#202429', { roughness: 0.42 })
      );
      group.add(cyl);
      const hole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.28, 16),
        stdMat('#636970', { roughness: 0.6 })
      );
      group.add(hole);
      break;
    }

    case 'led_ring': {
      const r = spec.r || 0.78;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.075, 16, 42),
        stdMat('#F5F4F0', { roughness: 0.35 })
      );
      ring.rotation.x = Math.PI / 2;
      group.add(ring);

      const ledColor = spec.ledColor || '#FFCB6B';
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const led = new THREE.Mesh(
          new THREE.BoxGeometry(0.11, 0.06, 0.11),
          stdMat(ledColor, { emissive: ledColor, emissiveIntensity: 1.15, roughness: 0.18 })
        );
        led.position.set(Math.cos(ang) * r, 0.075, Math.sin(ang) * r);
        led.rotation.y = -ang;
        group.add(led);
      }
      break;
    }

    case 'diffuser_dome': {
      const r = spec.r || 1.15;
      const h = spec.h || 1.55;
      const dome = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.92, r, h, 36),
        new THREE.MeshPhysicalMaterial({
          color: '#FFF8E8',
          transparent: true,
          opacity: 0.62,
          roughness: 0.28,
          metalness: 0.02,
          emissive: '#FFD080',
          emissiveIntensity: 0.16,
          clearcoat: 0.4
        })
      );
      group.add(dome);
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.94, r * 0.94, 0.14, 36),
        stdMat(spec.color || darkHex, { roughness: 0.42 })
      );
      cap.position.y = h / 2 + 0.07;
      group.add(cap);
      break;
    }

    case 'handle': {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.18, 0, 0),
        new THREE.Vector3(-1.18, 0.85, 0),
        new THREE.Vector3(0, 1.05, 0),
        new THREE.Vector3(1.18, 0.85, 0),
        new THREE.Vector3(1.18, 0, 0)
      ]);
      const bail = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 32, 0.07, 14, false),
        stdMat('#B7BEC5', { roughness: 0.28, metalness: 0.82 })
      );
      group.add(bail);
      const grip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.92, 16),
        stdMat(accentHex, { roughness: 0.68 })
      );
      grip.rotation.z = Math.PI / 2;
      grip.position.y = 1.02;
      group.add(grip);
      break;
    }

    case 'servo': {
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.72, 0.52, 0.38),
        stdMat('#2D6CA2', { roughness: 0.45 })
      );
      group.add(body);
      // Mounting ears
      const ears = new THREE.Mesh(
        new THREE.BoxGeometry(0.96, 0.07, 0.38),
        stdMat('#2D6CA2', { roughness: 0.45 })
      );
      ears.position.y = 0.12;
      group.add(ears);
      // White rotating gear horn
      const shaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.18, 18),
        stdMat('#F5F5F2', { roughness: 0.4 })
      );
      shaft.position.set(0.18, 0.32, 0);
      const horn = new THREE.Mesh(
        extrudeRounded(0.56, 0.16, 0.08, 0.06, 0.01),
        stdMat('#F5F5F2', { roughness: 0.4 })
      );
      horn.rotation.x = Math.PI / 2;
      horn.position.set(0.32, 0.4, 0);
      group.add(shaft, horn);
      break;
    }

    case 'hopper': {
      // Translucent top dispenser hopper / storage bin
      const bin = new THREE.Mesh(
        new THREE.CylinderGeometry(1.12, 0.88, 1.12, 32),
        new THREE.MeshPhysicalMaterial({
          color: '#E7EEF2',
          transparent: true,
          opacity: 0.68,
          roughness: 0.2,
          clearcoat: 0.7
        })
      );
      group.add(bin);
      // Lid
      const lid = new THREE.Mesh(
        new THREE.CylinderGeometry(1.16, 1.16, 0.14, 32),
        stdMat(spec.color || accentHex, { roughness: 0.42 })
      );
      lid.position.y = 0.6;
      group.add(lid);
      // Lid tab
      const tab = new THREE.Mesh(
        extrudeRounded(0.46, 0.18, 0.06, 0.1, 0.02),
        stdMat('#FFFFFF', { roughness: 0.4 })
      );
      tab.rotation.x = Math.PI / 2;
      tab.position.y = 0.72;
      group.add(tab);
      break;
    }

    case 'wheels_set': {
      const wheelMat = stdMat('#25292E', { roughness: 0.88 });
      const hubMat = stdMat(accentHex, { roughness: 0.4 });
      const gearMat = stdMat('#E0B85A', { roughness: 0.35, metalness: 0.45 });
      const offsets = [
        [-1.35, 0, -0.78],
        [1.35, 0, -0.78],
        [-1.35, 0, 0.78],
        [1.35, 0, 0.78]
      ];
      offsets.forEach(([x, y, z]) => {
        const wGroup = new THREE.Group();
        const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.26, 28), wheelMat);
        tire.rotation.x = Math.PI / 2;
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.29, 20), hubMat);
        hub.rotation.x = Math.PI / 2;
        const motor = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.28, 0.24), gearMat);
        motor.position.set(x < 0 ? 0.34 : -0.34, 0, 0);
        wGroup.add(tire, hub, motor);
        wGroup.position.set(x, y, z);
        group.add(wGroup);
      });
      break;
    }

    case 'strap': {
      const strapMat = stdMat(spec.color || '#36414C', { roughness: 0.78 });
      const s1 = new THREE.Mesh(extrudeRounded(0.86, 1.55, 0.14, 0.11, 0.02), strapMat);
      s1.rotation.x = Math.PI / 2;
      s1.position.z = -1.48;
      const s2 = new THREE.Mesh(extrudeRounded(0.86, 1.55, 0.14, 0.11, 0.02), strapMat);
      s2.rotation.x = Math.PI / 2;
      s2.position.z = 1.48;
      // Metal clasp buckle
      const buckle = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.14, 0.18),
        stdMat('#C2C9CF', { roughness: 0.28, metalness: 0.85 })
      );
      buckle.position.z = 2.05;
      group.add(s1, s2, buckle);
      break;
    }

    case 'hub_body': {
      const r = spec.r || 1.25;
      const h = spec.h || 1.15;
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.94, r, h, 42),
        stdMat('#FFFFFF', { map: createGrilleTexture('#4A5158'), roughness: 0.78 })
      );
      group.add(body);
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.02, r * 0.98, 0.18, 42),
        stdMat(primaryHex, { roughness: 0.5 })
      );
      base.position.y = -h / 2 - 0.06;
      group.add(base);
      break;
    }

    case 'buttons': {
      const capMat = stdMat(accentHex, { roughness: 0.42 });
      const secMat = stdMat('#343A40', { roughness: 0.45 });
      const positions = [-0.52, 0, 0.52];
      positions.forEach((x, idx) => {
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.15, 0.14, 20),
          idx === 1 ? capMat : secMat
        );
        cap.position.set(x, 0.06, 0);
        const switchBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.08, 0.28),
          stdMat('#22262B', { roughness: 0.5 })
        );
        group.add(cap, switchBase);
      });
      break;
    }

    case 'dial': {
      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.3, 0.22, 32),
        stdMat('#BFC7CE', { roughness: 0.28, metalness: 0.8 })
      );
      const indicator = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.05, 0.16),
        stdMat(accentHex, { roughness: 0.3 })
      );
      indicator.position.set(0, 0.12, -0.1);
      group.add(knob, indicator);
      break;
    }

    case 'antenna': {
      const whip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.06, 1.35, 16),
        stdMat('#25292E', { roughness: 0.52 })
      );
      whip.position.y = 0.68;
      const nut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.14, 6),
        stdMat('#D1A84B', { roughness: 0.28, metalness: 0.85 })
      );
      group.add(whip, nut);
      break;
    }

    case 'gasket': {
      const w = spec.w || 2.58;
      const d = spec.d || 1.68;
      const outer = roundedRectShape(w, d, 0.32);
      const inner = roundedRectShape(w - 0.18, d - 0.18, 0.24);
      outer.holes.push(inner);
      const geo = new THREE.ExtrudeGeometry(outer, {
        depth: 0.06,
        bevelEnabled: false
      });
      geo.center();
      const gasket = new THREE.Mesh(geo, stdMat('#D9542B', { roughness: 0.86 }));
      gasket.rotation.x = Math.PI / 2;
      group.add(gasket);
      break;
    }

    case 'usb_charger': {
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.06, 0.62),
        stdMat('#1F4E79', { roughness: 0.45 })
      );
      const port = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.13, 0.26),
        stdMat('#C8CFD5', { roughness: 0.24, metalness: 0.9 })
      );
      port.position.set(0.34, 0.08, 0);
      const chip = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.06, 0.22),
        stdMat('#22262B', { roughness: 0.42 })
      );
      chip.position.set(-0.08, 0.06, 0);
      group.add(pcb, port, chip);
      break;
    }

    case 'standoffs': {
      const brassMat = stdMat('#C9A045', { roughness: 0.28, metalness: 0.85 });
      const screwMat = stdMat('#BFC7CE', { roughness: 0.25, metalness: 0.9 });
      const x = (spec.w || 1.8) * 0.45;
      const z = (spec.d || 1.2) * 0.45;
      [[-x, -z], [x, -z], [-x, z], [x, z]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.34, 6), brassMat);
        post.position.set(px, 0, pz);
        const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 16), screwMat);
        screw.position.set(px, 0.2, pz);
        group.add(post, screw);
      });
      break;
    }

    case 'wire_harness': {
      const colors = ['#D94A38', '#262A2E', '#E3B43F', '#3A82BA'];
      colors.forEach((hex, idx) => {
        const z = (idx - 1.5) * 0.12;
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.75, 0, z),
          new THREE.Vector3(-0.25, 0.16, z * 1.15),
          new THREE.Vector3(0.32, -0.06, z),
          new THREE.Vector3(0.75, 0.08, z * 0.85)
        ]);
        const wire = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 18, 0.028, 8, false),
          stdMat(hex, { roughness: 0.6 })
        );
        group.add(wire);
      });
      // Connector plugs at ends
      const plugGeo = new THREE.BoxGeometry(0.18, 0.12, 0.56);
      const plugMat = stdMat('#F0ECE2', { roughness: 0.5 });
      const p1 = new THREE.Mesh(plugGeo, plugMat);
      p1.position.set(-0.76, 0, 0);
      const p2 = new THREE.Mesh(plugGeo, plugMat);
      p2.position.set(0.76, 0.08, 0);
      group.add(p1, p2);
      break;
    }

    case 'wall_mount': {
      const plate = new THREE.Mesh(
        extrudeRounded(2.2, 2.2, 0.22, 0.1, 0.02),
        stdMat('#C8C3B8', { roughness: 0.65 })
      );
      plate.rotation.x = Math.PI / 2;
      group.add(plate);
      // Keyhole screw slots
      const slotMat = stdMat('#3A3F45', { roughness: 0.8 });
      [[-0.7, -0.6], [0.7, -0.6], [0, 0.65]].forEach(([x, z]) => {
        const slot = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 14), slotMat);
        slot.position.set(x, 0, z);
        group.add(slot);
      });
      break;
    }

    case 'vibration': {
      const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.08, 24),
        stdMat('#CDD4DA', { roughness: 0.25, metalness: 0.88 })
      );
      group.add(disc);
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.03, 24),
        stdMat('#3A84BA', { roughness: 0.6 })
      );
      pad.position.y = -0.05;
      group.add(pad);
      break;
    }

    case 'gps': {
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(0.82, 0.06, 0.72),
        stdMat('#1F588C', { roughness: 0.45 })
      );
      const patch = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.14, 0.56),
        stdMat('#E6DEC9', { roughness: 0.42 })
      );
      patch.position.y = 0.09;
      const dot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.16, 14),
        stdMat('#C9A045', { roughness: 0.3, metalness: 0.85 })
      );
      dot.position.y = 0.09;
      group.add(pcb, patch, dot);
      break;
    }

    case 'pill_tray': {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.12, 1.12, 0.34, 36),
        stdMat('#F4F2ED', { roughness: 0.42 })
      );
      group.add(base);
      // 7 daily radial dividers
      const divMat = stdMat('#D9D3C7', { roughness: 0.55 });
      for (let i = 0; i < 7; i++) {
        const ang = (i / 7) * Math.PI * 2;
        const wall = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.38, 1.05), divMat);
        wall.position.set(Math.sin(ang) * 0.52, 0.02, Math.cos(ang) * 0.52);
        wall.rotation.y = ang;
        group.add(wall);
      }
      // Small pastel pill dots inside
      const pillColors = ['#E07A5F', '#81B29A', '#F2CC8F', '#6B9AC4'];
      for (let i = 0; i < 4; i++) {
        const ang = (i / 7) * Math.PI * 2 + 0.45;
        const pill = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.08, 0.12, 6, 12),
          stdMat(pillColors[i], { roughness: 0.35 })
        );
        pill.rotation.z = Math.PI / 2;
        pill.position.set(Math.sin(ang) * 0.65, 0.12, Math.cos(ang) * 0.65);
        group.add(pill);
      }
      break;
    }

    case 'drone_frame': {
      const isSpaceship = Boolean(spec.spaceship);
      const isStealth = Boolean(spec.stealth);
      const openSpeed = Boolean(spec.lowDrag);
      const frameHex = isStealth ? '#1F242B' : '#262B31';
      const armMat = stdMat('#FFFFFF', {
        map: createCarbonTexture(3),
        roughness: isStealth ? 0.48 : 0.34,
        metalness: isStealth ? 0.25 : 0.32
      });
      const edgeHex = spec.accent || (isSpaceship ? '#38BDF8' : accentHex);
      const edgeMat = stdMat(edgeHex, {
        roughness: 0.28,
        emissive: (isSpaceship || isStealth) ? edgeHex : '#000000',
        emissiveIntensity: isStealth ? 0.45 : (isSpaceship ? 0.35 : 0)
      });

      // Central carbon deck
      const deck = new THREE.Mesh(
        extrudeRounded(isSpaceship ? 1.65 : 1.32, isSpaceship ? 2.25 : 1.78, isSpaceship ? 0.68 : 0.28, 0.1, 0.02),
        armMat
      );
      deck.rotation.x = Math.PI / 2;
      group.add(deck);

      // 4 diagonal swept arms + circular motor mount pads
      const motorPts = spec.motorPts || [[-1.34, -1.06], [1.34, -1.06], [-1.34, 1.06], [1.34, 1.06]];
      motorPts.forEach(([mx, mz]) => {
        const len = Math.hypot(mx, mz);
        const ang = Math.atan2(mx, mz);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(openSpeed ? 0.17 : 0.22, 0.085, len), armMat);
        arm.position.set(mx * 0.5, 0, mz * 0.5);
        arm.rotation.y = ang;
        group.add(arm);

        const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.11, 24), armMat);
        pad.position.set(mx, 0.01, mz);
        group.add(pad);

        if (isSpaceship && !openSpeed) {
          // Full aerodynamic ducted shroud ring around each rotor pod
          const shroud = new THREE.Mesh(
            new THREE.TorusGeometry(0.72, 0.055, 14, 36),
            stdMat(isStealth ? '#252B33' : '#343B44', { roughness: 0.35, metalness: 0.48 })
          );
          shroud.rotation.x = Math.PI / 2;
          shroud.position.set(mx, 0.14, mz);
          group.add(shroud);
        }

        if (isSpaceship) {
          // Sleek partial outer arc guard (low-drag speed mode) or inner thruster glow halo
          const glow = openSpeed
            ? new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.025, 10, 28, Math.PI * 0.9), edgeMat)
            : new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.022, 10, 32), edgeMat);
          glow.rotation.x = Math.PI / 2;
          if (openSpeed) {
            glow.rotation.z = Math.atan2(mz, mx) - Math.PI * 0.45;
          }
          glow.position.set(mx, 0.1, mz);
          group.add(glow);
        }
      });

      if (isSpaceship) {
        // Swept forward-canted side blade fairings for spaceship silhouette
        [-1, 1].forEach((side) => {
          const wing = new THREE.Mesh(
            extrudeRounded(openSpeed ? 0.22 : 0.32, 1.48, 0.11, 0.07, 0.02),
            stdMat(isStealth ? '#282F38' : '#3A434E', { roughness: 0.34, metalness: 0.55 })
          );
          wing.rotation.x = Math.PI / 2;
          wing.rotation.z = side * -0.14;
          wing.position.set(side * 1.06, 0.02, -0.05);
          group.add(wing);
        });
      }
      break;
    }

    case 'drone_motors': {
      const motorPts = spec.motorPts || [[-1.34, -1.06], [1.34, -1.06], [-1.34, 1.06], [1.34, 1.06]];
      const bellMat = stdMat('#374151', { roughness: 0.25, metalness: 0.85 });
      const statorMat = stdMat('#C87941', { roughness: 0.32, metalness: 0.78 });
      const shaftMat = stdMat('#D7DDE2', { roughness: 0.18, metalness: 0.92 });
      const accentRingMat = stdMat(spec.accent || accentHex, { roughness: 0.32, metalness: 0.5 });

      motorPts.forEach(([mx, mz]) => {
        const m = new THREE.Group();
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.23, 0.08, 20), bellMat);
        const stator = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 20), statorMat);
        stator.position.y = 0.08;
        const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.24, 0.16, 20), bellMat);
        bell.position.y = 0.16;
        const trim = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.02, 10, 24), accentRingMat);
        trim.rotation.x = Math.PI / 2;
        trim.position.y = 0.22;
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.2, 14), shaftMat);
        shaft.position.y = 0.3;
        m.add(base, stator, bell, trim, shaft);
        m.position.set(mx, 0, mz);
        group.add(m);
      });
      break;
    }

    case 'drone_props': {
      const motorPts = spec.motorPts || [[-1.34, -1.06], [1.34, -1.06], [-1.34, 1.06], [1.34, 1.06]];
      const isSpaceship = Boolean(spec.spaceship);
      const bladeHex = spec.accent || (isSpaceship ? '#38BDF8' : accentHex);
      const frontMat = stdMat(bladeHex, { roughness: 0.28, metalness: 0.22, transparent: true, opacity: 0.92 });
      const rearMat = stdMat('#252A30', { roughness: 0.32, metalness: 0.25, transparent: true, opacity: 0.9 });
      const nutMat = stdMat('#D7DDE2', { roughness: 0.22, metalness: 0.9 });

      motorPts.forEach(([mx, mz], idx) => {
        const prop = new THREE.Group();
        const mat = mz > 0 ? frontMat : rearMat;
        const bladeCount = spec.blades || (isSpaceship ? 3 : 3);
        const bladeLen = isSpaceship ? 0.62 : 0.64;

        for (let b = 0; b < bladeCount; b++) {
          const ang = (b / bladeCount) * Math.PI * 2 + (idx * 0.45);
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.022, bladeLen), mat);
          blade.position.set(Math.sin(ang) * (bladeLen * 0.48), 0, Math.cos(ang) * (bladeLen * 0.48));
          blade.rotation.y = ang;
          blade.rotation.z = idx % 2 === 0 ? 0.16 : -0.16;
          prop.add(blade);
        }

        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.08, 16), mat);
        const nut = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.12, 16), nutMat);
        nut.position.y = 0.08;
        prop.add(hub, nut);
        prop.position.set(mx, 0, mz);
        group.add(prop);
      });
      break;
    }

    case 'drone_canopy': {
      const isSpaceship = Boolean(spec.spaceship);
      const isStealth = Boolean(spec.stealth);
      const shellColor = spec.color || (isStealth ? '#2A3038' : (isSpaceship ? '#E2E6EC' : '#323942'));
      const stripeHex = spec.accent || (isSpaceship ? '#38BDF8' : accentHex);

      // Sculpted aerodynamic teardrop fuselage (extra sleek when speed/stealth tuned)
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(isSpaceship ? 1.06 : 0.84, 36, 20),
        stdMat(shellColor, { roughness: isStealth ? 0.42 : 0.24, metalness: isSpaceship ? 0.62 : 0.25 })
      );
      body.scale.set(isSpaceship ? 0.96 : 0.84, isSpaceship ? 0.31 : 0.4, isSpaceship ? 1.46 : 1.32);
      group.add(body);

      // Sleek dark tinted cockpit visor band facing forward (+Z)
      const visor = new THREE.Mesh(
        new THREE.SphereGeometry(isSpaceship ? 0.72 : 0.56, 28, 16),
        new THREE.MeshPhysicalMaterial({
          color: '#0B121B',
          roughness: 0.06,
          metalness: 0.4,
          clearcoat: 1
        })
      );
      visor.scale.set(isSpaceship ? 0.92 : 0.82, 0.28, 0.84);
      visor.position.set(0, 0.1, isSpaceship ? 0.42 : 0.28);
      group.add(visor);

      // Low-drag dorsal speed ridge & twin swept tail stabilizers
      const finMat = stdMat(stripeHex, { roughness: 0.3 });
      [-0.36, 0.36].forEach((sx, i) => {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.58), finMat);
        fin.position.set(sx, 0.16, -0.78);
        fin.rotation.set(-0.38, 0, i === 0 ? 0.34 : -0.34);
        group.add(fin);
      });

      // Center accent racing spine strip
      const spine = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.035, 1.35),
        stdMat(stripeHex, { roughness: 0.28, emissive: isSpaceship ? stripeHex : '#000000', emissiveIntensity: 0.25 })
      );
      spine.position.set(0, isSpaceship ? 0.31 : 0.33, -0.15);
      group.add(spine);

      // Rear twin thruster glow vents for spaceship look
      if (isSpaceship) {
        const ventMat = stdMat(stripeHex, { emissive: stripeHex, emissiveIntensity: 1.4, roughness: 0.2 });
        [-0.34, 0.34].forEach((x) => {
          const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.14, 18), ventMat);
          vent.rotation.x = Math.PI / 2;
          vent.position.set(x, -0.02, -1.32);
          group.add(vent);
        });
      }
      break;
    }

    case 'flight_controller': {
      // 4-in-1 ESC lower PCB
      const esc = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.07, 0.95), stdMat('#1D2126', { roughness: 0.36, metalness: 0.25 }));
      esc.position.y = -0.08;
      group.add(esc);
      // Rubber dampening grommets at 4 corners
      const gromGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.12, 14);
      const gromMat = stdMat(accentHex, { roughness: 0.8 });
      [[-0.36, -0.36], [0.36, -0.36], [-0.36, 0.36], [0.36, 0.36]].forEach(([x, z]) => {
        const g = new THREE.Mesh(gromGeo, gromMat);
        g.position.set(x, 0, z);
        group.add(g);
      });
      // Upper F4/F7 Flight Controller PCB
      const fc = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.07, 0.92),
        stdMat('#FFFFFF', { map: createPcbTexture('#1C2630', 'FC F7 45A'), roughness: 0.34, metalness: 0.2 })
      );
      fc.position.y = 0.08;
      group.add(fc);
      // Yellow XT60 battery plug on rear
      const xt60 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.22), stdMat('#E8B923', { roughness: 0.42 }));
      xt60.position.set(0, -0.05, -0.58);
      group.add(xt60);
      // Electrolytic filter capacitor
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.28, 16), stdMat('#252B31', { roughness: 0.3 }));
      cap.rotation.x = Math.PI / 2;
      cap.position.set(0.24, -0.06, -0.54);
      group.add(cap);
      break;
    }

    case 'drone_battery': {
      const pack = new THREE.Mesh(
        extrudeRounded(0.84, 1.48, 0.09, 0.38, 0.03),
        stdMat('#252A30', { roughness: 0.48, metalness: 0.18 })
      );
      pack.rotation.x = Math.PI / 2;
      group.add(pack);
      // Battery strap band
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.44, 0.24), stdMat(spec.accent || accentHex, { roughness: 0.85 }));
      group.add(strap);
      // Yellow XT60 plug
      const plug = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.22), stdMat('#E8B923', { roughness: 0.4 }));
      plug.position.set(0, 0.05, -0.84);
      group.add(plug);
      break;
    }

    case 'landing_skids': {
      const skidMat = stdMat('#23272C', { roughness: 0.55, metalness: 0.35 });
      [-0.66, 0.66].forEach((sx) => {
        const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.62, 14), skidMat);
        rail.rotation.x = Math.PI / 2;
        rail.position.set(sx, -0.2, 0);
        group.add(rail);
        [-0.48, 0.48].forEach((sz) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.44, 12), skidMat);
          leg.position.set(sx * 0.84, 0, sz);
          leg.rotation.z = sx < 0 ? 0.38 : -0.38;
          group.add(leg);
        });
      });
      break;
    }

    case 'driver_module': {
      const pcb = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.07, 0.72),
        stdMat('#FFFFFF', { map: createPcbTexture('#8C2D2D', 'PWR DRV'), roughness: 0.42, metalness: 0.18 })
      );
      group.add(pcb);
      // Aluminum cooling heatsink fins
      const sinkMat = stdMat('#C6CDD4', { roughness: 0.25, metalness: 0.88 });
      for (let i = -2; i <= 2; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.34), sinkMat);
        fin.position.set(i * 0.09, 0.16, -0.05);
        group.add(fin);
      }
      // Screw terminal block
      const term = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.18, 0.22), stdMat('#267358', { roughness: 0.5 }));
      term.position.set(0, 0.12, 0.26);
      group.add(term);
      // Filter capacitor
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.24, 16), stdMat('#1F2428', { roughness: 0.35 }));
      cap.position.set(0.32, 0.14, -0.14);
      group.add(cap);
      break;
    }

    case 'custom_assembly': {
      // Universal Parametric CAD Renderer — lets Live AI compose ANY custom 3D hardware part
      // from safe, validated primitives and realistic PBR materials.
      const prims = Array.isArray(spec.primitives) ? spec.primitives.slice(0, 24) : [];
      if (!prims.length) {
        const fb = new THREE.Mesh(extrudeRounded(1.0, 0.7, 0.12, 0.28, 0.03), stdMat(spec.color || '#6E7880'));
        fb.rotation.x = Math.PI / 2;
        group.add(fb);
        break;
      }
      prims.forEach((p) => {
        const size = Array.isArray(p.size) ? p.size : [0.5, 0.3, 0.5];
        const sx = Math.max(0.02, Math.min(4.5, Number(size[0]) || 0.5));
        const sy = Math.max(0.02, Math.min(4.5, Number(size[1]) || 0.3));
        const sz = Math.max(0.02, Math.min(4.5, Number(size[2]) || 0.5));

        let geo;
        switch (p.shape) {
          case 'sphere':
            geo = new THREE.SphereGeometry(0.5, 28, 18);
            geo.scale(sx, sy, sz);
            break;
          case 'cylinder':
            geo = new THREE.CylinderGeometry(sx * 0.5, (Number(p.radiusBottom) || sx) * 0.5, sy, 28);
            break;
          case 'cone':
            geo = new THREE.ConeGeometry(sx * 0.5, sy, 24);
            break;
          case 'torus':
            geo = new THREE.TorusGeometry(sx * 0.5, Math.max(0.02, Math.min(0.4, sy * 0.25)), 14, 36);
            break;
          case 'capsule':
            geo = new THREE.CapsuleGeometry(sx * 0.5, Math.max(0.05, sy - sx), 8, 16);
            break;
          case 'roundbox':
            geo = extrudeRounded(sx, sz, Math.min(sx, sz) * 0.18, sy, Math.min(0.05, sy * 0.15));
            geo.rotateX(Math.PI / 2);
            break;
          default:
            geo = new THREE.BoxGeometry(sx, sy, sz);
            break;
        }

        const color = typeof p.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(p.color) ? p.color : (spec.color || '#D8D4CC');
        let mat;
        switch (p.material) {
          case 'metal':
            mat = stdMat(color, { roughness: 0.24, metalness: 0.86 });
            break;
          case 'carbon':
            mat = stdMat(color, { roughness: 0.42, metalness: 0.38 });
            break;
          case 'glass':
            mat = new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity: 0.32, roughness: 0.06, clearcoat: 1 });
            break;
          case 'frosted':
            mat = new THREE.MeshPhysicalMaterial({ color, transparent: true, opacity: 0.65, roughness: 0.32, clearcoat: 0.4 });
            break;
          case 'rubber':
            mat = stdMat(color, { roughness: 0.9, metalness: 0.02 });
            break;
          case 'emissive':
            mat = stdMat(color, { roughness: 0.2, emissive: color, emissiveIntensity: 1.15 });
            break;
          default:
            mat = stdMat(color, { roughness: 0.48, metalness: 0.06 });
            break;
        }

        const mesh = new THREE.Mesh(geo, mat);
        if (Array.isArray(p.pos)) {
          mesh.position.set(Number(p.pos[0]) || 0, Number(p.pos[1]) || 0, Number(p.pos[2]) || 0);
        }
        if (Array.isArray(p.rot)) {
          mesh.rotation.set(Number(p.rot[0]) || 0, Number(p.rot[1]) || 0, Number(p.rot[2]) || 0);
        }
        group.add(mesh);
      });
      break;
    }

    case 'micro_eye_front': {
      // Front hemispherical biomimetic insect-eye outer cap with dark compound aperture bezel
      const shellHex = spec.color || '#2A3038';
      const accentHexLocal = spec.accent || '#D94436';
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.56),
        stdMat(shellHex, { roughness: 0.28, metalness: 0.65, side: THREE.DoubleSide })
      );
      dome.rotation.x = Math.PI / 2;
      group.add(dome);

      // Sleek anodized chamfered iris trim ring around the eye opening
      const bezel = new THREE.Mesh(
        new THREE.TorusGeometry(0.46, 0.065, 16, 36),
        stdMat(accentHexLocal, { roughness: 0.24, metalness: 0.72 })
      );
      bezel.position.z = 0.84;
      group.add(bezel);

      // Subtle glowing Ant-Man visor seam arc across sides
      const seam = new THREE.Mesh(
        new THREE.TorusGeometry(0.955, 0.022, 10, 40),
        stdMat(accentHexLocal, { roughness: 0.25, emissive: accentHexLocal, emissiveIntensity: 0.65 })
      );
      seam.position.z = 0.04;
      group.add(seam);
      break;
    }

    case 'micro_eye_rear': {
      // Rear metallic capsule shell with micro heat-sink ridges
      const shellHex = spec.color || '#2A3038';
      const back = new THREE.Mesh(
        new THREE.SphereGeometry(0.95, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.52),
        stdMat(shellHex, { roughness: 0.34, metalness: 0.58, side: THREE.DoubleSide })
      );
      back.rotation.x = -Math.PI / 2;
      group.add(back);

      // Delicate cooling fins / grip ridges on back hemisphere
      const finMat = stdMat('#1D2127', { roughness: 0.45, metalness: 0.7 });
      for (let i = -2; i <= 2; i++) {
        const fin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62 - Math.abs(i) * 0.08, 0.14), finMat);
        fin.position.set(i * 0.18, 0, -0.84);
        group.add(fin);
      }

      // Magnetic / micro-clip mount nub at back
      const clip = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.22, 0.18, 20),
        stdMat('#B7BEC6', { roughness: 0.28, metalness: 0.85 })
      );
      clip.rotation.x = Math.PI / 2;
      clip.position.z = -0.96;
      group.add(clip);
      break;
    }

    case 'micro_lens': {
      // Ultra-miniature endoscope / pinhole camera optic module with copper flex ribbon
      const collar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.36, 0.42, 28),
        stdMat('#1D2126', { roughness: 0.28, metalness: 0.78 })
      );
      collar.rotation.x = Math.PI / 2;
      group.add(collar);

      // Multi-coated sapphire blue-violet convex glass optic
      const glass = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 28, 18),
        new THREE.MeshPhysicalMaterial({
          color: '#193558',
          roughness: 0.04,
          metalness: 0.15,
          clearcoat: 1,
          emissive: '#102848',
          emissiveIntensity: 0.25
        })
      );
      glass.scale.set(1, 1, 0.55);
      glass.position.z = 0.2;
      group.add(glass);

      // Fine copper micro-flex ribbon trailing back to thumbnail PCB
      const flex = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.025, 0.65),
        stdMat('#C97F34', { roughness: 0.42, metalness: 0.45 })
      );
      flex.position.set(0, -0.06, -0.45);
      group.add(flex);
      break;
    }

    case 'micro_iris': {
      // Glowing miniature IR / night-vision compound-eye LED ring
      const glowHex = spec.ledColor || '#D94436';
      const pcb = new THREE.Mesh(
        new THREE.TorusGeometry(0.46, 0.055, 14, 36),
        stdMat('#1B1F24', { roughness: 0.45 })
      );
      group.add(pcb);

      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const dot = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 12, 10),
          stdMat(glowHex, { emissive: glowHex, emissiveIntensity: 1.5, roughness: 0.18 })
        );
        dot.position.set(Math.cos(ang) * 0.46, Math.sin(ang) * 0.46, 0.04);
        group.add(dot);
      }
      break;
    }

    case 'nano_pcb': {
      // Thumbnail-sized Seeed XIAO ESP32-S3 Sense style board (21 × 17.5mm)
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.95, 0.08),
        stdMat('#FFFFFF', { map: createPcbTexture('#1C2229', 'XIAO S3 CAM'), roughness: 0.35, metalness: 0.2 })
      );
      group.add(board);

      const rfCan = new THREE.Mesh(
        new THREE.BoxGeometry(0.52, 0.52, 0.14),
        stdMat('#CBD2D8', { roughness: 0.24, metalness: 0.88 })
      );
      rfCan.position.set(0, 0.08, 0.09);
      group.add(rfCan);

      const usb = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.18, 0.14),
        stdMat('#BFC7CE', { roughness: 0.25, metalness: 0.88 })
      );
      usb.position.set(0, -0.42, 0.08);
      group.add(usb);
      break;
    }

    case 'micro_battery': {
      // Ultra-compact flat coin/pouch micro LiPo (150-250mAh)
      const cell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.56, 0.56, 0.2, 32),
        stdMat('#CFD5DB', { roughness: 0.28, metalness: 0.78 })
      );
      cell.rotation.x = Math.PI / 2;
      group.add(cell);

      // Amber Kapton tape protection rim
      const tape = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.16, 0.24),
        stdMat('#D7902B', { roughness: 0.35, transparent: true, opacity: 0.92 })
      );
      tape.position.set(0, 0.44, 0);
      group.add(tape);

      // Hair-thin leads
      const rLead = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.32, 8), stdMat('#D13B32'));
      rLead.position.set(-0.08, 0.65, 0);
      const bLead = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.32, 8), stdMat('#202428'));
      bLead.position.set(0.08, 0.65, 0);
      group.add(rLead, bLead);
      break;
    }

    case 'watch_case': {
      // Sculpted aluminum round watch body with hollow center, strap lugs & push-to-talk side button
      const caseHex = spec.color || '#6B747E';
      const bodyMat = stdMat(caseHex, { roughness: 0.28, metalness: 0.72 });
      const outer = new THREE.Shape();
      outer.absarc(0, 0, 1.08, 0, Math.PI * 2, false);
      const inner = new THREE.Path();
      inner.absarc(0, 0, 0.88, 0, Math.PI * 2, true);
      outer.holes.push(inner);
      const ringGeo = new THREE.ExtrudeGeometry(outer, {
        depth: 0.36, bevelEnabled: true, bevelSegments: 4, steps: 1, bevelSize: 0.04, bevelThickness: 0.04
      });
      ringGeo.center();
      const ring = new THREE.Mesh(ringGeo, bodyMat);
      ring.rotation.x = Math.PI / 2;
      group.add(ring);

      // 4 sculpted strap lugs
      [[-0.48, -1.06], [0.48, -1.06], [-0.48, 1.06], [0.48, 1.06]].forEach(([x, z]) => {
        const lug = new THREE.Mesh(extrudeRounded(0.22, 0.36, 0.06, 0.26, 0.02), bodyMat);
        lug.rotation.x = Math.PI / 2;
        lug.position.set(x, -0.02, z);
        group.add(lug);
      });

      // Push-to-talk tactile side button / crown on right edge
      const btnBase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 20), stdMat('#374151', { roughness: 0.35, metalness: 0.7 }));
      btnBase.rotation.z = Math.PI / 2;
      btnBase.position.set(1.16, 0, 0);
      const btnCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 20), stdMat(accentHex, { roughness: 0.28, metalness: 0.45 }));
      btnCap.rotation.z = Math.PI / 2;
      btnCap.position.set(1.25, 0, 0);
      group.add(btnBase, btnCap);
      break;
    }

    case 'watch_screen': {
      // Round AMOLED Touch Display with glowing AI voice waveform & curved tempered glass dome
      const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.94, 0.07, 48), stdMat('#11161D', { roughness: 0.22, metalness: 0.35 }));
      group.add(bezel);

      const face = new THREE.Mesh(
        new THREE.CircleGeometry(0.84, 48),
        new THREE.MeshBasicMaterial({ map: createWatchWaveTexture(prototype.title || 'AI WATCH', prototype.screenSub || 'Tap · Speak · Listen') })
      );
      face.rotation.x = -Math.PI / 2;
      face.position.y = 0.038;
      group.add(face);

      // Curved tempered glass shield hovering slightly above
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.89, 0.9, 0.03, 48),
        new THREE.MeshPhysicalMaterial({ color: '#DCE9F2', transparent: true, opacity: 0.22, roughness: 0.05, clearcoat: 1 })
      );
      glass.position.y = 0.068;
      group.add(glass);

      // Flexible amber FPC display ribbon peeking below
      const fpc = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.42), stdMat('#D1882E', { roughness: 0.42 }));
      fpc.position.set(0, -0.09, 0.42);
      fpc.rotation.x = 0.3;
      group.add(fpc);
      break;
    }

    case 'watch_backplate': {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.92, 0.14, 40), stdMat('#4B5563', { roughness: 0.36, metalness: 0.62 }));
      group.add(plate);
      // Orange/accent silicone waterproof gasket ring
      const seal = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.045, 14, 44), stdMat(accentHex, { roughness: 0.85 }));
      seal.rotation.x = Math.PI / 2;
      seal.position.y = 0.075;
      group.add(seal);
      // Magnetic charging pins window in center
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 24), stdMat('#1F2428', { roughness: 0.25 }));
      pad.position.y = -0.075;
      group.add(pad);
      [-0.1, 0.1].forEach((x) => {
        const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 14), stdMat('#D9B15F', { roughness: 0.2, metalness: 0.9 }));
        pin.position.set(x, -0.08, 0);
        group.add(pin);
      });
      break;
    }

    case 'watch_strap': {
      const strapMat = stdMat(spec.color || '#374151', { roughness: 0.8 });
      const buckleMat = stdMat('#C6CDD4', { roughness: 0.25, metalness: 0.88 });
      // Upper strap with stainless buckle
      const top = new THREE.Mesh(extrudeRounded(0.76, 1.48, 0.12, 0.11, 0.025), strapMat);
      top.rotation.x = Math.PI / 2;
      top.position.set(0, -0.04, -1.78);
      group.add(top);
      const buckle = new THREE.Mesh(extrudeRounded(0.88, 0.22, 0.05, 0.14, 0.02), buckleMat);
      buckle.rotation.x = Math.PI / 2;
      buckle.position.set(0, -0.04, -2.52);
      group.add(buckle);
      // Lower strap with realistic adjustment holes
      const bot = new THREE.Mesh(extrudeRounded(0.76, 1.62, 0.12, 0.11, 0.025), strapMat);
      bot.rotation.x = Math.PI / 2;
      bot.position.set(0, -0.04, 1.85);
      group.add(bot);
      const holeMat = stdMat('#1A1E24', { roughness: 0.9 });
      for (let i = 0; i < 6; i++) {
        const h = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.13, 0.06), holeMat);
        h.position.set(0, -0.04, 1.42 + i * 0.18);
        group.add(h);
      }
      break;
    }

    case 'watch_pcb_round': {
      const board = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.07, 36), stdMat('#FFFFFF', { map: createPcbTexture('#1C5E44', 'ESP32-S3'), roughness: 0.36, metalness: 0.18 }));
      group.add(board);
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.46), stdMat('#CBD2D8', { roughness: 0.24, metalness: 0.88 }));
      chip.position.set(0, 0.08, 0);
      group.add(chip);
      const usb = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.22), stdMat('#BFC7CE', { roughness: 0.25, metalness: 0.9 }));
      usb.position.set(0, 0.06, 0.72);
      group.add(usb);
      break;
    }

    case 'lte_module': {
      const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.06, 0.64), stdMat('#1F5842', { roughness: 0.42 }));
      group.add(pcb);
      const shield = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.48), stdMat('#C6CDD4', { roughness: 0.24, metalness: 0.88 }));
      shield.position.set(-0.08, 0.08, 0);
      group.add(shield);
      const sim = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.24), stdMat('#D9B15F', { roughness: 0.3, metalness: 0.75 }));
      sim.position.set(0.22, -0.05, 0);
      group.add(sim);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 0.45, 10), stdMat('#24292F', { roughness: 0.5 }));
      ant.position.set(0.34, 0.25, -0.2);
      group.add(ant);
      break;
    }

    case 'mems_mic': {
      const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.38), stdMat('#225C43', { roughness: 0.46 }));
      const can = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.18), stdMat('#D9B15F', { roughness: 0.26, metalness: 0.85 }));
      can.position.y = 0.06;
      const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.09, 12), stdMat('#15181C'));
      hole.position.y = 0.06;
      group.add(pcb, can, hole);
      break;
    }

    case 'gimbal_camera': {
      // 3-Axis Gimbal Camera with damping balls, pan/roll arms & large cinema lens barrel
      const plate = new THREE.Mesh(extrudeRounded(0.68, 0.52, 0.08, 0.06, 0.02), stdMat('#24292F', { roughness: 0.45, metalness: 0.4 }));
      plate.position.y = 0.34;
      group.add(plate);
      // 4 rubber damping balls
      const ballMat = stdMat('#1A1D21', { roughness: 0.92 });
      [[-0.24, -0.16], [0.24, -0.16], [-0.24, 0.16], [0.24, 0.16]].forEach(([x, z]) => {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), ballMat);
        b.position.set(x, 0.24, z);
        group.add(b);
      });
      // L-shaped gimbal arm
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.14), stdMat('#343B44', { roughness: 0.35, metalness: 0.65 }));
      arm.position.set(-0.22, 0.06, 0);
      const pod = new THREE.Mesh(extrudeRounded(0.46, 0.42, 0.1, 0.34, 0.03), stdMat('#262C34', { roughness: 0.32, metalness: 0.45 }));
      pod.position.set(0.02, -0.06, 0.08);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.24, 24), stdMat('#171A1F', { roughness: 0.22, metalness: 0.6 }));
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0.02, -0.06, 0.32);
      const lens = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), new THREE.MeshPhysicalMaterial({ color: '#1E3C5C', roughness: 0.04, clearcoat: 1 }));
      lens.scale.set(1, 1, 0.45);
      lens.position.set(0.02, -0.06, 0.43);
      group.add(arm, pod, barrel, lens);
      break;
    }

    default: {
      const box = new THREE.Mesh(
        extrudeRounded(spec.w || 1.0, spec.d || 0.7, 0.12, spec.h || 0.28, 0.03),
        stdMat(spec.color || '#6E7880', { roughness: 0.48 })
      );
      box.rotation.x = Math.PI / 2;
      group.add(box);
      break;
    }
  }

  return addShadows(group);
}

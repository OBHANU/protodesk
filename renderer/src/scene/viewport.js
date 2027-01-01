import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildPartMesh } from './partBuilder.js';

export class ProtoViewport {
  constructor(canvas, labelLayer, callbacks = {}) {
    this.canvas = canvas;
    this.labelLayer = labelLayer;
    this.onSelectPart = callbacks.onSelectPart || (() => {});
    this.onHoverPart = callbacks.onHoverPart || (() => {});

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    this.camera.position.set(6.9, 5.2, 8.2);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.minDistance = 2.6;
    this.controls.maxDistance = 18;
    this.controls.maxPolarAngle = Math.PI * 0.49;
    this.controls.target.set(0, 0.35, 0);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };

    this.rootGroup = new THREE.Group();
    this.scene.add(this.rootGroup);

    this.partEntries = []; // { part, group, assembled, explodeVec, labelEl, origMats }
    this.explodeTarget = 0.38;
    this.explodeCurrent = 0.38;
    this.sliceLayer = 5;
    this.mode = 'exploded'; // 'assembled' | 'exploded' | 'slice'
    this.xray = false;
    this.showLabels = false; // Show part names only on hover/selection by default
    this.autoSpin = false;
    this.selectedId = null;
    this.hoveredId = null;
    this.hoverCursor = null;
    this.hoverFromCanvas = false;
    this.isolated = false;
    this.highlightedIds = new Set();

    // Camera transition state
    this.camLerp = null;

    this._setupLighting();
    this._setupGround();
    this._bindEvents();
    this._resize();
    this._startLoop();
  }

  _setupLighting() {
    const hemi = new THREE.HemisphereLight('#FFFDF8', '#CBC4B6', 1.15);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight('#FFF8EC', 1.65);
    key.position.set(6, 10, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 2;
    key.shadow.camera.far = 26;
    const d = 5.5;
    key.shadow.camera.left = -d;
    key.shadow.camera.right = d;
    key.shadow.camera.top = d;
    key.shadow.camera.bottom = -d;
    key.shadow.bias = -0.0005;
    key.shadow.normalBias = 0.025;
    key.shadow.radius = 4;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight('#D9E6F2', 0.65);
    fill.position.set(-7, 4, -4);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight('#FFFFFF', 0.52);
    rim.position.set(-2, 7, -8);
    this.scene.add(rim);
  }

  _setupGround() {
    const shadowPlane = new THREE.Mesh(
      new THREE.CircleGeometry(9, 64),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.6;
    shadowPlane.receiveShadow = true;
    this.scene.add(shadowPlane);

    // Subtle matte studio turntable ring (clean architectural reference, no noisy grid)
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.55, 2.58, 72),
      new THREE.MeshBasicMaterial({ color: '#9E988C', transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -1.595;
    this.scene.add(ring);

    const innerRing = new THREE.Mesh(
      new THREE.RingGeometry(1.42, 1.44, 72),
      new THREE.MeshBasicMaterial({ color: '#9E988C', transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = -1.595;
    this.scene.add(innerRing);

    // Subtle faint explode axis guide lines container
    this.guideGroup = new THREE.Group();
    this.scene.add(this.guideGroup);
  }

  _bindEvents() {
    this._onResize = () => this._resize();
    this.resizeObserver = new ResizeObserver(this._onResize);
    this.resizeObserver.observe(this.canvas.parentElement);

    this.canvas.addEventListener('pointerdown', (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      this.camLerp = null; // let user take over camera immediately
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.hoverCursor = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      this.hoverFromCanvas = true;
      this._updatePointer(e);
      const hit = this._pickPart();
      const nextHover = hit ? hit.part.id : null;
      if (nextHover !== this.hoveredId) {
        this.hoveredId = nextHover;
        this.canvas.style.cursor = nextHover ? 'pointer' : 'grab';
        this.onHoverPart(nextHover);
        this._applyVisualStates();
      }
    });

    this.canvas.addEventListener('pointerleave', () => {
      if (this.hoverFromCanvas && this.hoveredId !== null) {
        this.hoveredId = null;
        this.hoverCursor = null;
        this.canvas.style.cursor = 'grab';
        this.onHoverPart(null);
        this._applyVisualStates();
      }
    });

    this.canvas.addEventListener('pointerup', (e) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // drag orbit, not click
      this._updatePointer(e);
      const hit = this._pickPart();
      if (hit) {
        this.onSelectPart(hit.part.id);
      }
    });
  }

  _updatePointer(e) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  _pickPart() {
    const meshes = [];
    this.partEntries.forEach((entry) => {
      if (!entry.group.visible) return;
      entry.group.traverse((obj) => {
        if (obj.isMesh) {
          obj.userData.__partId = entry.part.id;
          meshes.push(obj);
        }
      });
    });
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(meshes, false);
    if (!hits.length) return null;
    const hitId = hits[0].object.userData.__partId;
    return this.partEntries.find((p) => p.part.id === hitId) || null;
  }

  _resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const w = Math.max(100, parent.clientWidth);
    const h = Math.max(100, parent.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  loadPrototype(prototype) {
    // Clear previous parts & labels
    while (this.rootGroup.children.length) {
      this.rootGroup.remove(this.rootGroup.children[0]);
    }
    while (this.guideGroup.children.length) {
      this.guideGroup.remove(this.guideGroup.children[0]);
    }
    this.labelLayer.innerHTML = '';
    this.partEntries = [];
    this.selectedId = null;
    this.isolated = false;
    this.highlightedIds.clear();

    // Vertical explode guide line
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -1.55, 0),
      new THREE.Vector3(0, 3.8, 0)
    ]);
    const lineMat = new THREE.LineDashedMaterial({
      color: '#8D877B',
      dashSize: 0.14,
      gapSize: 0.12,
      transparent: true,
      opacity: 0.4
    });
    const axis = new THREE.Line(lineGeo, lineMat);
    axis.computeLineDistances();
    this.guideLine = axis;
    this.guideGroup.add(axis);

    prototype.parts.forEach((part) => {
      const group = buildPartMesh(part, prototype);
      const assembled = new THREE.Vector3(
        part.pos?.[0] ?? 0,
        part.pos?.[1] ?? 0,
        part.pos?.[2] ?? 0
      );
      const explodeVec = new THREE.Vector3(
        part.explode?.[0] ?? 0,
        part.explode?.[1] ?? (part.layer - 2) * 0.85,
        part.explode?.[2] ?? 0
      );
      if (part.rot) {
        group.rotation.set(part.rot[0] || 0, part.rot[1] || 0, part.rot[2] || 0);
      }
      group.position.copy(assembled).addScaledVector(explodeVec, this.explodeCurrent);

      // Snapshot original material props so dimming/X-ray/highlight restore cleanly
      const origMats = [];
      group.traverse((obj) => {
        if (obj.isMesh && obj.material) {
          obj.material = obj.material.clone();
          origMats.push({
            mat: obj.material,
            transparent: obj.material.transparent,
            opacity: obj.material.opacity,
            emissive: obj.material.emissive ? obj.material.emissive.clone() : new THREE.Color(0),
            emissiveIntensity: obj.material.emissiveIntensity || 0
          });
        }
      });

      this.rootGroup.add(group);

      // Create clickable floating HTML label
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'part-label';
      el.innerHTML = `<span class="lbl-dot" style="background:${part.color || '#D9542B'}"></span><span>${escapeHtml(part.shortName || part.name)}</span>`;
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onSelectPart(part.id);
      });
      this.labelLayer.appendChild(el);

      this.partEntries.push({
        part,
        group,
        assembled,
        explodeVec,
        labelEl: el,
        origMats
      });
    });

    this.maxLayer = prototype.parts.reduce((m, p) => Math.max(m, p.layer ?? 0), 5);
    this.sliceLayer = this.maxLayer;
    this._applyVisualStates();
    this.resetCamera();
  }

  setMode(mode) {
    this.mode = mode;
    if (mode === 'assembled') {
      this.explodeTarget = 0;
      this.sliceLayer = this.maxLayer;
    } else if (mode === 'exploded') {
      if (this.explodeTarget < 0.25) this.explodeTarget = 0.65;
      this.sliceLayer = this.maxLayer;
    } else if (mode === 'slice') {
      this.explodeTarget = 0.08;
    }
    this._applyVisualStates();
  }

  setExplode(amount) {
    this.explodeTarget = Math.max(0, Math.min(1.2, amount));
    if (this.guideLine) {
      this.guideLine.visible = this.explodeTarget > 0.08;
    }
  }

  setSliceLayer(layer) {
    this.sliceLayer = layer;
    this._applyVisualStates();
  }

  setXray(enabled) {
    this.xray = Boolean(enabled);
    this._applyVisualStates();
  }

  setShowLabels(enabled) {
    this.showLabels = Boolean(enabled);
    this.labelLayer.style.display = 'block';
    this._applyVisualStates();
  }

  setHoveredPart(partId) {
    this.hoverFromCanvas = false;
    this.hoverCursor = null;
    if (this.hoveredId !== partId) {
      this.hoveredId = partId || null;
      this._applyVisualStates();
    }
  }

  setAutoSpin(enabled) {
    this.autoSpin = Boolean(enabled);
  }

  setIsolated(enabled) {
    this.isolated = Boolean(enabled);
    this._applyVisualStates();
  }

  selectPart(partId, focusCamera = true) {
    this.selectedId = partId;
    if (!partId) {
      this.isolated = false;
    }
    this._applyVisualStates();

    if (partId && focusCamera) {
      const entry = this.partEntries.find((e) => e.part.id === partId);
      if (entry) {
        const target = entry.assembled.clone().addScaledVector(entry.explodeVec, this.explodeTarget);
        const dir = this.camera.position.clone().sub(this.controls.target).normalize();
        const dist = Math.max(3.6, Math.min(6.4, this.camera.position.distanceTo(this.controls.target)));
        this.camLerp = {
          pos: target.clone().addScaledVector(dir, dist),
          target
        };
      }
    }
  }

  highlightParts(ids = []) {
    this.highlightedIds = new Set(ids);
    this._applyVisualStates();
  }

  resetCamera() {
    const k = Math.max(0, Math.min(1, this.explodeTarget));
    const scale = 1 + k * 0.44;
    this.camLerp = {
      pos: new THREE.Vector3(6.4 * scale, 4.7 * scale, 7.6 * scale),
      target: new THREE.Vector3(0, 0.16 + k * 0.12, 0)
    };
  }

  _applyVisualStates() {
    const hasSelection = Boolean(this.selectedId);
    const hasStepHighlight = this.highlightedIds.size > 0 && !hasSelection;

    this.partEntries.forEach((entry) => {
      const { part, group, origMats, labelEl } = entry;
      const layerVisible = this.mode !== 'slice' || (part.layer ?? 0) <= this.sliceLayer;
      const isSelected = part.id === this.selectedId;
      const isHovered = part.id === this.hoveredId;
      const isStepHit = this.highlightedIds.has(part.id);

      const isolatedHidden = this.isolated && hasSelection && !isSelected;
      group.visible = layerVisible && !isolatedHidden;

      const isShell = Boolean(part.isShell);
      const dimOthers = (hasSelection && !isSelected) || (hasStepHighlight && !isStepHit);

      origMats.forEach((o) => {
        if (this.xray && isShell && !isSelected) {
          o.mat.transparent = true;
          o.mat.opacity = 0.2;
          o.mat.depthWrite = false;
        } else if (dimOthers) {
          o.mat.transparent = true;
          o.mat.opacity = Math.min(o.opacity, 0.26);
          o.mat.depthWrite = false;
        } else {
          o.mat.transparent = o.transparent;
          o.mat.opacity = o.opacity;
          o.mat.depthWrite = !o.transparent || o.opacity > 0.7;
        }

        if (o.mat.emissive) {
          if (isSelected) {
            o.mat.emissive.set('#D9542B');
            o.mat.emissiveIntensity = 0.22;
          } else if (isHovered || isStepHit) {
            o.mat.emissive.set('#D9542B');
            o.mat.emissiveIntensity = 0.14;
          } else {
            o.mat.emissive.copy(o.emissive);
            o.mat.emissiveIntensity = o.emissiveIntensity;
          }
        }
        o.mat.needsUpdate = true;
      });

      const shouldShowLabel = group.visible && (this.showLabels || isHovered || isSelected);
      labelEl.classList.toggle('is-selected', isSelected);
      labelEl.classList.toggle('is-dim', this.showLabels && dimOthers);
      labelEl.style.pointerEvents = this.showLabels ? 'auto' : 'none';
      labelEl.style.display = shouldShowLabel ? 'inline-flex' : 'none';
    });

    if (this.guideLine) {
      this.guideLine.visible = this.explodeTarget > 0.08 && !this.isolated;
    }
  }

  _updateLabels() {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    const temp = new THREE.Vector3();
    const placed = [];

    this.partEntries.forEach((entry) => {
      const isSelected = entry.part.id === this.selectedId;
      const isHovered = entry.part.id === this.hoveredId;
      const shouldShow = entry.group.visible && (this.showLabels || isHovered || isSelected);
      if (!shouldShow) {
        entry.labelEl.style.display = 'none';
        return;
      }

      // When hovering directly over the 3D part in hover-only mode, place label cleanly offset from cursor
      if (!this.showLabels && isHovered && this.hoverFromCanvas && this.hoverCursor) {
        const x = Math.max(76, Math.min(w - 76, this.hoverCursor.x));
        const y = Math.max(78, Math.min(h - 76, this.hoverCursor.y - 30));
        entry.labelEl.style.display = 'inline-flex';
        entry.labelEl.style.left = `${x}px`;
        entry.labelEl.style.top = `${y}px`;
        return;
      }

      temp.copy(entry.group.position);
      temp.y += 0.22;
      temp.project(this.camera);

      if (temp.z > 1) {
        entry.labelEl.style.display = 'none';
        return;
      }

      const sx = (temp.x * 0.5 + 0.5) * w;
      const sy = (-temp.y * 0.5 + 0.5) * h;

      // Subtle side stagger only when all labels are pinned
      const spreadX = this.showLabels
        ? (entry.part.layer % 2 === 0 ? 1 : -1) * Math.min(28, 10 + this.explodeCurrent * 32)
        : 0;
      const x = Math.max(66, Math.min(w - 66, sx + spreadX));
      const y = Math.max(82, Math.min(h - 82, sy));

      placed.push({ entry, x, y });
    });

    if (this.showLabels && placed.length > 1) {
      // Lightweight 2D collision repulsion pass so pinned callout labels never overlap
      placed.sort((a, b) => a.y - b.y);
      const minY = 26;
      const minX = 94;
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < placed.length; i++) {
          for (let j = i + 1; j < placed.length; j++) {
            const a = placed[i];
            const b = placed[j];
            if (Math.abs(a.x - b.x) < minX && Math.abs(a.y - b.y) < minY) {
              const push = (minY - Math.abs(a.y - b.y)) * 0.55;
              a.y = Math.max(82, a.y - push);
              b.y = Math.min(h - 82, b.y + push);
            }
          }
        }
      }
    }

    placed.forEach(({ entry, x, y }) => {
      entry.labelEl.style.display = 'inline-flex';
      entry.labelEl.style.left = `${x}px`;
      entry.labelEl.style.top = `${y}px`;
    });
  }

  _startLoop() {
    const animate = () => {
      this._raf = requestAnimationFrame(animate);

      // Smoothly interpolate explode/dissect state
      const diff = this.explodeTarget - this.explodeCurrent;
      if (Math.abs(diff) > 0.001) {
        this.explodeCurrent += diff * 0.12;
        this.partEntries.forEach((entry) => {
          entry.group.position.copy(entry.assembled).addScaledVector(entry.explodeVec, this.explodeCurrent);
        });
      }

      if (this.autoSpin && !this.camLerp) {
        this.rootGroup.rotation.y += 0.0045;
      }

      if (this.camLerp) {
        this.camera.position.lerp(this.camLerp.pos, 0.09);
        this.controls.target.lerp(this.camLerp.target, 0.09);
        if (this.camera.position.distanceTo(this.camLerp.pos) < 0.03) {
          this.camLerp = null;
        }
      }

      this.controls.update();
      this.renderer.render(this.scene, this.camera);
      this._updateLabels();
    };
    animate();
  }

  captureGuideSnapshots(steps = []) {
    // Save live viewport state so the user's screen never jumps
    const savedCamPos = this.camera.position.clone();
    const savedTarget = this.controls.target.clone();
    const savedRotY = this.rootGroup.rotation.y;
    const savedExplode = this.explodeCurrent;
    const savedVis = this.partEntries.map((e) => e.group.visible);
    const savedPos = this.partEntries.map((e) => e.group.position.clone());
    const savedGuideVis = this.guideGroup.visible;

    const toDataUrl = (maxW, maxH) => {
      this.renderer.render(this.scene, this.camera);
      const src = this.renderer.domElement;
      const tmp = document.createElement('canvas');
      const aspect = src.width / Math.max(1, src.height);
      let w = maxW;
      let h = Math.round(maxW / aspect);
      if (h > maxH) {
        h = maxH;
        w = Math.round(maxH * aspect);
      }
      tmp.width = w;
      tmp.height = h;
      const ctx = tmp.getContext('2d');
      ctx.fillStyle = '#F4F7FA';
      ctx.fillRect(0, 0, w, h);
      // Subtle engineering blueprint graph lines
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 22) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 22) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }
      ctx.drawImage(src, 0, 0, w, h);
      return tmp.toDataURL('image/png');
    };

    const setAllFullOpacity = () => {
      this.partEntries.forEach((entry) => {
        entry.origMats.forEach((o) => {
          o.mat.transparent = o.transparent;
          o.mat.opacity = o.opacity;
          o.mat.depthWrite = !o.transparent || o.opacity > 0.7;
          if (o.mat.emissive) {
            o.mat.emissive.copy(o.emissive);
            o.mat.emissiveIntensity = o.emissiveIntensity;
          }
          o.mat.needsUpdate = true;
        });
      });
    };

    this.rootGroup.rotation.y = 0;
    this.guideGroup.visible = false;
    setAllFullOpacity();

    // 1. Exploded Layer Overview (with crisp numbered 2D callout dots overlay!)
    const exAmt = 0.72;
    this.partEntries.forEach((e) => {
      e.group.visible = true;
      e.group.position.copy(e.assembled).addScaledVector(e.explodeVec, exAmt);
    });
    this.camera.position.set(8.2, 5.9, 9.6);
    this.controls.target.set(0, 0.25, 0);
    this.controls.update();
    const explodedUrl = toDataUrl(1080, 620);

    // 2. Assembled Hero View
    this.partEntries.forEach((e) => {
      e.group.visible = true;
      e.group.position.copy(e.assembled);
    });
    this.camera.position.set(5.4, 3.8, 6.2);
    this.controls.target.set(0, 0.12, 0);
    this.controls.update();
    const assembledUrl = toDataUrl(760, 480);

    // 3. Progressive Assembly Step Images (Step 1..N)
    const stepImages = steps.map((st) => {
      const maxL = st.layer ?? 5;
      this.partEntries.forEach((e) => {
        e.group.visible = (e.part.layer ?? 0) <= maxL;
        e.group.position.copy(e.assembled).addScaledVector(e.explodeVec, (e.part.layer ?? 0) === maxL ? 0.2 : 0);
      });
      this.camera.position.set(5.8, 4.2, 6.6);
      this.controls.target.set(0, 0.15, 0);
      this.controls.update();
      return toDataUrl(360, 260);
    });

    // 4. Solo Isolated Close-Up 3D Thumbnail for EVERY part
    const partThumbs = {};
    const box = new THREE.Box3();
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();

    this.partEntries.forEach((target) => {
      this.partEntries.forEach((e) => {
        e.group.visible = e === target;
        e.group.position.set(0, 0, 0);
      });
      target.group.updateMatrixWorld(true);
      box.setFromObject(target.group);
      box.getCenter(center);
      box.getSize(size);
      const maxDim = Math.max(0.6, size.x, size.y, size.z);
      const dist = maxDim * 2.15;
      this.camera.position.set(center.x + dist * 0.72, center.y + dist * 0.52, center.z + dist * 0.85);
      this.controls.target.copy(center);
      this.controls.update();
      partThumbs[target.part.id] = toDataUrl(280, 210);
    });

    // Restore live viewport state completely
    this.rootGroup.rotation.y = savedRotY;
    this.guideGroup.visible = savedGuideVis;
    this.explodeCurrent = savedExplode;
    this.partEntries.forEach((e, i) => {
      e.group.visible = savedVis[i];
      e.group.position.copy(savedPos[i]);
    });
    this.camera.position.copy(savedCamPos);
    this.controls.target.copy(savedTarget);
    this.controls.update();
    this._applyVisualStates();

    return { explodedUrl, assembledUrl, stepImages, partThumbs };
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this.resizeObserver?.disconnect();
    this.controls?.dispose();
    this.renderer?.dispose();
  }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

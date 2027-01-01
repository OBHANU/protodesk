import { ProtoViewport } from './scene/viewport.js';
import { QUICK_EXAMPLES } from './ai/architect.js';
import { generatePrototype } from './ai/liveAi.js';
import { applyChatModification } from './ai/chatEngine.js';
import { LAYER_NAMES, formatPrice, formatTotal, getSuppliersForPart } from './ai/catalog.js';
import { exportBomCsv, exportBuildGuideHtml } from './ui/exporters.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const state = {
  config: {
    provider: 'local',
    hasGeminiKey: false,
    geminiModel: 'gemini-2.5-flash',
    hasOpenaiKey: false,
    openaiModel: 'gpt-4o-mini',
    currency: 'INR'
  },
  prototype: null,
  selectedPartId: null,
  activeStep: null,
  isolated: false,
  chatHistory: [],
  railTab: 'inputs'
};

let viewport = null;
let toastTimer = null;

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function openSafeLink(url) {
  if (window.protodesk?.openExternal) {
    window.protodesk.openExternal(url);
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

async function loadConfig() {
  if (window.protodesk?.getConfig) {
    try {
      state.config = { ...state.config, ...(await window.protodesk.getConfig()) };
    } catch {
      // keep defaults
    }
  } else {
    try {
      const saved = JSON.parse(localStorage.getItem('protodesk_cfg') || '{}');
      state.config = {
        ...state.config,
        ...saved,
        hasGeminiKey: Boolean(sessionStorage.getItem('pd_gemini_key')),
        hasOpenaiKey: Boolean(sessionStorage.getItem('pd_openai_key'))
      };
    } catch {
      // ignore
    }
  }
  updateCurrencyUI();
}

function updateCurrencyUI() {
  const isIn = state.config.currency !== 'USD';
  $('#currencyFlag').textContent = isIn ? 'IN' : 'US';
  $('#currencyCode').textContent = isIn ? 'INR ₹' : 'USD $';
}

function renderExamples() {
  const grid = $('#examplesGrid');
  grid.innerHTML = QUICK_EXAMPLES.map((ex, i) => `
    <button type="button" class="ex-btn" data-idx="${i}">
      ${escapeHtml(ex.label)}
      <small>${escapeHtml(ex.sub)}</small>
    </button>
  `).join('');

  grid.querySelectorAll('.ex-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ex = QUICK_EXAMPLES[Number(btn.dataset.idx)];
      $('#inputDevice').value = ex.device;
      $('#inputIdea').value = ex.idea;
      $('#inputFunctions').value = ex.functions;
      runGeneration();
    });
  });
}

function renderAllViews() {
  const proto = state.prototype;
  if (!proto) return;
  const cur = state.config.currency;

  $('#deviceTitle').textContent = proto.title;
  $('#metaArchetype').textContent = proto.archetypeLabel;
  $('#metaParts').textContent = `${proto.parts.length} Parts`;
  $('#metaEngine').textContent = proto.engineLabel;
  $('#tabPartsCount').textContent = proto.parts.length;
  $('#tabStepsCount').textContent = proto.steps.length;
  $('#tabReviewScore').textContent = proto.designReport ? `${proto.designReport.finalScore}` : '--';

  $('#railTotalCost').textContent = formatTotal(proto.parts, cur);
  $('#railBuildTime').textContent = proto.summary.buildTime;
  $('#railLevel').textContent = proto.summary.level;

  renderPartsStrip();
  renderStepsList();
  renderConnectionsMap();
  renderReviewGrid();
  renderSummaryGrid();

  if (state.selectedPartId) {
    renderInspector(state.selectedPartId);
  }
}

function renderReviewGrid() {
  const wrap = $('#reviewGrid');
  if (!wrap) return;
  const rep = state.prototype?.designReport;
  if (!rep) {
    wrap.innerHTML = '';
    return;
  }
  const s = rep.stats || {};
  const isLocal = !String(rep.engineMode || '').includes('2-Pass');

  wrap.innerHTML = `
    <div class="rev-card">
      <h3>Design Score (v1 → v2)</h3>
      <div class="rev-score-row">
        <span class="rev-score-old">${rep.v1Score}</span>
        <span class="rev-score-arrow">→</span>
        <span class="rev-score-big">${rep.finalScore}</span>
        <span class="rev-score-max">/100</span>
      </div>
      <div class="rev-stats">
        <div><strong>Weight:</strong> ~${s.massG || 0} g</div>
        <div><strong>Size:</strong> ${escapeHtml(s.sizeMm || 'Compact')}</div>
        <div><strong>Power:</strong> ${escapeHtml(s.powerLabel || '5V USB')}</div>
        <div><strong>Est. Run:</strong> ${escapeHtml(s.runtimeLabel || 'All day')}</div>
        <div><strong>Perf:</strong> ${escapeHtml(s.perfLabel || 'Balanced')}</div>
      </div>
    </div>
    <div class="rev-card">
      <h3>Checks &amp; Redesign Fixes</h3>
      ${(rep.checks || []).map((c) => `
        <div class="rev-check ${c.severity === 'info' ? 'is-info' : ''}">
          <strong>${c.severity === 'fixed' ? '✓ Fixed: ' : 'ℹ Checked: '}${escapeHtml(c.issue)}</strong>
          <span>${escapeHtml(c.fix)}</span>
        </div>
      `).join('')}
    </div>
    <div class="rev-card">
      <h3>Real-World Trade-Offs</h3>
      <ul class="rev-list">
        ${(rep.tradeoffs || []).map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
      </ul>
      <div class="sum-note" style="margin-top:auto"><strong>Real-World Check:</strong> ${escapeHtml(s.compliance || 'Safe DIY voltage')}</div>
    </div>
    <div class="rev-card">
      <h3>Goals Verified</h3>
      <ul class="rev-list">
        ${(rep.goals || []).map((g) => `<li>${escapeHtml(g)}</li>`).join('')}
      </ul>
      ${isLocal ? `<button id="btnRevConnectAI" type="button" class="rev-connect-btn">Connect Gemini / OpenAI for Custom 3D AI</button>` : `<div class="sum-note" style="margin-top:auto;color:var(--ok)"><strong>${escapeHtml(rep.engineMode)}</strong> active — custom 2-pass review enabled.</div>`}
    </div>
  `;

  $('#btnRevConnectAI')?.addEventListener('click', openSettingsModal);
}

function renderPartsStrip() {
  const strip = $('#partsStrip');
  const proto = state.prototype;
  const cur = state.config.currency;

  strip.innerHTML = proto.parts.map((p) => {
    const firstSupplier = getSuppliersForPart(p, cur)[0]?.name || 'Online';
    const isSel = p.id === state.selectedPartId;
    return `
      <button type="button" class="part-card ${isSel ? 'is-selected' : ''}" data-part-id="${escapeHtml(p.id)}">
        <div>
          <div class="pc-top">
            <span class="pc-cat"><span class="part-dot" style="background:${p.color}"></span>${escapeHtml(p.category)}</span>
            <span class="pc-qty">${p.qty || 1}×</span>
          </div>
          <div class="pc-name">${escapeHtml(p.name)}</div>
          <div class="pc-role">${escapeHtml(p.why || p.simple)}</div>
        </div>
        <div class="pc-bottom">
          <span class="pc-price">${escapeHtml(formatPrice(p, cur))}</span>
          <span class="pc-buy">${escapeHtml(firstSupplier)} →</span>
        </div>
      </button>
    `;
  }).join('');

  strip.querySelectorAll('.part-card').forEach((card) => {
    card.addEventListener('click', () => {
      selectPart(card.dataset.partId, true);
    });
    card.addEventListener('mouseenter', () => {
      viewport?.setHoveredPart(card.dataset.partId);
    });
    card.addEventListener('mouseleave', () => {
      viewport?.setHoveredPart(null);
    });
  });
}

function renderStepsList() {
  const wrap = $('#stepsList');
  const proto = state.prototype;

  wrap.innerHTML = proto.steps.map((s) => `
    <button type="button" class="step-card ${state.activeStep === s.step ? 'is-active' : ''}" data-step="${s.step}">
      <div class="step-num-row">
        <span class="step-badge">Step ${s.step}</span>
        <span class="step-time">${escapeHtml(s.time)}</span>
      </div>
      <div class="step-title">${escapeHtml(s.title)}</div>
      <div class="step-desc">${escapeHtml(s.desc)}</div>
      <div class="step-parts">
        ${s.partNames.map((n) => `<span class="step-chip">${escapeHtml(n)}</span>`).join('')}
      </div>
    </button>
  `).join('');

  wrap.querySelectorAll('.step-card').forEach((card) => {
    card.addEventListener('click', () => {
      const stepNum = Number(card.dataset.step);
      const step = proto.steps.find((st) => st.step === stepNum);
      if (!step) return;
      state.activeStep = state.activeStep === stepNum ? null : stepNum;
      state.selectedPartId = null;
      state.isolated = false;
      $('#partInspector').hidden = true;
      viewport.selectPart(null, false);
      if (state.activeStep) {
        viewport.setMode('slice');
        setActiveModeBtn('slice');
        $('#explodeControl').hidden = true;
        $('#sliceControl').hidden = false;
        $('#sliceSlider').value = String(step.layer);
        updateSliceLabel(step.layer);
        viewport.setSliceLayer(step.layer);
        viewport.highlightParts(step.partIds);
      } else {
        viewport.highlightParts([]);
      }
      renderStepsList();
      renderPartsStrip();
    });
  });
}

function renderConnectionsMap() {
  const wrap = $('#connectionsMap');
  const c = state.prototype.connections;

  const drawCol = (items, x, yStart, fill, label) => {
    const gap = Math.min(34, 108 / Math.max(1, items.length));
    const totalH = (items.length - 1) * gap;
    const baseY = yStart - totalH / 2;
    let svg = `<text x="${x}" y="16" text-anchor="middle" fill="#7C8288" font-size="10" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">${label}</text>`;
    const anchors = [];
    items.slice(0, 4).forEach((item, idx) => {
      const cy = baseY + idx * gap;
      anchors.push({ x, y: cy });
      svg += `
        <g class="conn-node" data-part-id="${escapeHtml(item.id)}" style="cursor:pointer">
          <rect x="${x - 68}" y="${cy - 13}" width="136" height="26" rx="13" fill="#FFFFFF" stroke="${fill}" stroke-width="1.6"/>
          <circle cx="${x - 53}" cy="${cy}" r="4.2" fill="${item.color || fill}"/>
          <text x="${x - 42}" y="${cy + 4}" fill="#1F2428" font-size="11" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${escapeHtml(item.name.slice(0, 14))}</text>
        </g>`;
    });
    return { svg, anchors };
  };

  const colPower = drawCol(c.power.length ? c.power : [{ id: '', name: 'USB / Battery', color: '#C98A18' }], 92, 86, '#C98A18', 'POWER');
  const colInputs = drawCol(c.inputs.length ? c.inputs : [{ id: '', name: 'Sensors', color: '#2E7D6F' }], 286, 86, '#2E7D6F', 'SENSES / INPUTS');
  const colBrain = drawCol(c.brain.length ? c.brain : [{ id: '', name: 'Main Brain', color: '#1E7A56' }], 486, 86, '#1E7A56', 'BRAIN (DECIDES)');
  const colOutputs = drawCol(c.outputs.length ? c.outputs : [{ id: '', name: 'Screen / Action', color: '#D9542B' }], 688, 86, '#D9542B', 'SHOWS / DOES');

  const lines = [];
  const brainA = colBrain.anchors[0] || { x: 486, y: 86 };
  colPower.anchors.forEach((a) => {
    lines.push(`<path d="M ${a.x + 68} ${a.y} C ${a.x + 110} ${a.y}, ${colInputs.anchors[0]?.x - 95 || 180} 142, ${brainA.x - 68} ${brainA.y + 8}" fill="none" stroke="#C98A18" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7"/>`);
  });
  colInputs.anchors.forEach((a) => {
    lines.push(`<path d="M ${a.x + 68} ${a.y} C ${a.x + 100} ${a.y}, ${brainA.x - 102} ${brainA.y}, ${brainA.x - 68} ${brainA.y}" fill="none" stroke="#2E7D6F" stroke-width="1.6" opacity="0.8"/>`);
  });
  colOutputs.anchors.forEach((a) => {
    lines.push(`<path d="M ${brainA.x + 68} ${brainA.y} C ${brainA.x + 105} ${brainA.y}, ${a.x - 105} ${a.y}, ${a.x - 68} ${a.y}" fill="none" stroke="#D9542B" stroke-width="1.6" opacity="0.8"/>`);
  });

  wrap.innerHTML = `
    <div class="conn-diagram-wrap">
      <svg class="conn-svg" viewBox="0 0 780 156" role="img" aria-label="Plain-English wiring block diagram">
        ${lines.join('')}
        ${colPower.svg}
        ${colInputs.svg}
        ${colBrain.svg}
        ${colOutputs.svg}
      </svg>
    </div>
  `;

  wrap.querySelectorAll('.conn-node').forEach((node) => {
    node.addEventListener('click', () => {
      const id = node.dataset.partId;
      if (id) selectPart(id, true);
    });
  });
}

function renderSummaryGrid() {
  const wrap = $('#summaryGrid');
  const proto = state.prototype;
  const cur = state.config.currency;
  const total = formatTotal(proto.parts, cur);

  wrap.innerHTML = `
    <div class="sum-card">
      <h3>Estimated Total</h3>
      <div class="sum-big">${escapeHtml(total)}</div>
      <div class="sum-note">Includes all ${proto.parts.length} parts, shell allowance, fasteners, and snap-on wires. Switch INR/USD above to compare stores.</div>
    </div>
    <div class="sum-card">
      <h3>Tools You Need</h3>
      <ul class="sum-list">
        ${proto.summary.tools.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
      </ul>
    </div>
    <div class="sum-card">
      <h3>Safety Checklist</h3>
      <ul class="sum-list">
        ${proto.summary.safety.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
      </ul>
    </div>
    <div class="sum-card">
      <h3>Good To Know</h3>
      <div class="sum-note"><strong>Difficulty:</strong> ${escapeHtml(proto.summary.level)}</div>
      <div class="sum-note"><strong>Est. Time:</strong> ${escapeHtml(proto.summary.buildTime)}</div>
      <div class="sum-note">No soldering required for the first working prototype — plug-in jumper wires let you test and change your idea easily.</div>
    </div>
  `;
}

function selectPart(partId, focusCamera = true) {
  if (!partId) {
    state.selectedPartId = null;
    state.isolated = false;
    $('#partInspector').hidden = true;
    viewport.selectPart(null, false);
    viewport.resetCamera();
    renderPartsStrip();
    return;
  }

  state.activeStep = null;
  viewport.highlightParts([]);
  state.selectedPartId = partId;
  viewport.selectPart(partId, focusCamera);
  renderInspector(partId);
  renderPartsStrip();
  renderStepsList();

  // Ensure card stays visible inside horizontal shelf
  const card = $(`.part-card[data-part-id="${CSS.escape(partId)}"]`);
  card?.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
}

function renderInspector(partId) {
  const part = state.prototype.parts.find((p) => p.id === partId);
  if (!part) return;
  const cur = state.config.currency;

  $('#inspDot').style.background = part.color || '#D9542B';
  $('#inspCategory').textContent = part.category;
  $('#inspLayer').textContent = LAYER_NAMES[part.layer] || `Layer ${(part.layer ?? 0) + 1}`;
  $('#inspName').textContent = part.name;
  $('#inspTech').textContent = part.techName || '';

  $('#inspPrice').textContent = formatPrice(part, cur);
  $('#inspQty').textContent = `${part.qty || 1}×`;
  $('#inspDiff').textContent = part.difficulty || 'Beginner';
  $('#inspTool').textContent = part.tool || 'None';

  $('#inspSimple').textContent = part.simple || '';
  $('#inspWhy').textContent = part.why || '';
  $('#inspQuery').textContent = part.searchQuery || part.name;

  const suppliers = getSuppliersForPart(part, cur);
  $('#inspSuppliers').innerHTML = suppliers.map((s) => `
    <a class="supplier-item" href="${escapeHtml(s.url)}" data-url="${escapeHtml(s.url)}">
      <div class="sup-info">
        <strong>${escapeHtml(s.name)}</strong>
        <span>${escapeHtml(s.meta)}</span>
      </div>
      <span class="sup-action">Search →</span>
    </a>
  `).join('');

  $('#inspSuppliers').querySelectorAll('.supplier-item').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      openSafeLink(a.dataset.url);
    });
  });

  $('#inspAlt').textContent = part.alternative || '';
  $('#inspSpecs').innerHTML = (part.specs || []).map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  $('#inspConnect').textContent = part.connectTip || '';
  $('#inspMistake').textContent = part.mistake || 'Double-check wire colors before turning on power.';

  const safetyWrap = $('#inspSafetyWrap');
  if (part.safety) {
    $('#inspSafety').textContent = part.safety;
    safetyWrap.hidden = false;
  } else {
    safetyWrap.hidden = true;
  }

  $('#btnIsolate').setAttribute('aria-pressed', String(state.isolated));
  $('#btnIsolate').textContent = state.isolated ? 'Show All Parts' : 'Focus Only This';

  $('#partInspector').hidden = false;
}

function setActiveModeBtn(mode) {
  $$('.seg-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.mode === mode));
}

function updateSliceLabel(layer) {
  const max = viewport.maxLayer || 5;
  const label = layer >= max ? `All layers (${max + 1}/${max + 1})` : `${LAYER_NAMES[layer] || `Layer ${layer + 1}`} (${layer + 1}/${max + 1})`;
  $('#sliceValue').textContent = label;
}

async function runGeneration() {
  const device = $('#inputDevice').value.trim();
  const idea = $('#inputIdea').value.trim();
  const functions = $('#inputFunctions').value.trim();

  if (!device && !idea) {
    showToast('Please enter at least a device name or simple idea.');
    $('#inputDevice').focus();
    return;
  }

  const overlay = $('#generatingOverlay');
  const useLive = state.config.provider !== 'local' &&
    ((state.config.provider === 'gemini' && state.config.hasGeminiKey) ||
      (state.config.provider === 'openai' && state.config.hasOpenaiKey));

  overlay.hidden = false;
  const stepperPills = $$('#genStepper .gst');
  stepperPills.forEach((el) => el.classList.remove('is-active', 'is-done'));
  const onStage = (idx, text) => {
    $('#genSubtext').textContent = text;
    stepperPills.forEach((el) => {
      const s = Number(el.dataset.s);
      el.classList.toggle('is-done', s < idx);
      el.classList.toggle('is-active', s === idx);
    });
  };

  onStage(0, useLive
    ? `Assessing your request with ${state.config.provider === 'gemini' ? 'Gemini' : 'OpenAI'}…`
    : 'Assessing your goals, style & constraints…');

  const { prototype, note } = await generatePrototype(
    { device: device || 'Custom Smart Device', idea, functions },
    state.config,
    onStage
  );

  stepperPills.forEach((el) => { el.classList.remove('is-active'); el.classList.add('is-done'); });
  await new Promise((r) => setTimeout(r, 120));

  overlay.hidden = true;
  state.prototype = prototype;
  state.selectedPartId = null;
  state.activeStep = null;
  state.isolated = false;
  $('#partInspector').hidden = true;

  viewport.loadPrototype(prototype);
  const maxLayer = viewport.maxLayer || 5;
  $('#sliceSlider').max = String(maxLayer);
  $('#sliceSlider').value = String(maxLayer);
  updateSliceLabel(maxLayer);

  // Start in a friendly 38% exploded view so users immediately notice it's dissectable!
  viewport.setMode('exploded');
  viewport.setExplode(Number($('#explodeSlider').value) / 100);
  viewport.resetCamera();
  setActiveModeBtn('exploded');
  $('#explodeControl').hidden = false;
  $('#sliceControl').hidden = true;

  renderAllViews();
  resetChatWelcome(prototype);
  $('#partsStrip').scrollLeft = 0;
  $('#stepsList').scrollLeft = 0;
  $('#railStatus').textContent = note || `Built ${prototype.parts.length} parts · Use AI Chat to tweak or search parts.`;
  if (note) showToast(note);
}

function wireControls() {
  // Form submit
  $('#ideaForm').addEventListener('submit', (e) => {
    e.preventDefault();
    runGeneration();
  });

  // Ctrl/Cmd + Enter inside textareas
  ['#inputDevice', '#inputIdea', '#inputFunctions'].forEach((sel) => {
    $(sel).addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runGeneration();
      }
    });
  });

  // Quick function chips
  $$('.chip-add').forEach((chip) => {
    chip.addEventListener('click', () => {
      const box = $('#inputFunctions');
      const cur = box.value.trim();
      const fn = chip.dataset.fn;
      if (cur.toLowerCase().includes(fn.toLowerCase())) return;
      box.value = cur ? `${cur}, ${fn}` : fn;
      showToast(`Added "${fn}" — click Create 3D Prototype to update.`);
    });
  });

  // Disassembly mode toggle
  $$('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.mode;
      setActiveModeBtn(mode);
      viewport.setMode(mode);
      if (mode === 'assembled') {
        $('#explodeSlider').value = '0';
        $('#explodeValue').textContent = '0%';
        $('#explodeControl').hidden = false;
        $('#sliceControl').hidden = true;
      } else if (mode === 'exploded') {
        const v = Math.max(45, Number($('#explodeSlider').value));
        $('#explodeSlider').value = String(v);
        $('#explodeValue').textContent = `${v}%`;
        viewport.setExplode(v / 100);
        $('#explodeControl').hidden = false;
        $('#sliceControl').hidden = true;
      } else {
        $('#explodeControl').hidden = true;
        $('#sliceControl').hidden = false;
        const l = Number($('#sliceSlider').value);
        updateSliceLabel(l);
        viewport.setSliceLayer(l);
      }
    });
  });

  // Explode slider
  $('#explodeSlider').addEventListener('input', (e) => {
    const val = Number(e.target.value);
    $('#explodeValue').textContent = `${val}%`;
    viewport.setExplode(val / 100);
    setActiveModeBtn(val === 0 ? 'assembled' : 'exploded');
  });

  // Slice slider
  $('#sliceSlider').addEventListener('input', (e) => {
    const layer = Number(e.target.value);
    updateSliceLabel(layer);
    viewport.setSliceLayer(layer);
  });

  // Toolbar icons
  $('#btnLabels').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const next = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(next));
    viewport.setShowLabels(next);
  });

  $('#btnXray').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const next = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(next));
    viewport.setXray(next);
  });

  $('#btnSpin').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const next = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(next));
    viewport.setAutoSpin(next);
  });

  $('#btnResetView').addEventListener('click', () => {
    viewport.resetCamera();
  });

  // Inspector controls
  $('#btnCloseInspector').addEventListener('click', () => selectPart(null));
  $('#btnCopyQuery').addEventListener('click', async () => {
    const q = $('#inspQuery').textContent;
    try {
      await navigator.clipboard.writeText(q);
      showToast('Copied search term!');
    } catch {
      showToast('Search term ready to copy.');
    }
  });
  $('#btnIsolate').addEventListener('click', () => {
    state.isolated = !state.isolated;
    viewport.setIsolated(state.isolated);
    $('#btnIsolate').setAttribute('aria-pressed', String(state.isolated));
    $('#btnIsolate').textContent = state.isolated ? 'Show All Parts' : 'Focus Only This';
  });
  $('#btnPrevPart').addEventListener('click', () => cyclePart(-1));
  $('#btnNextPart').addEventListener('click', () => cyclePart(1));

  // Dock tabs
  $$('.dock-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      $$('.dock-tab').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      $('#panelParts').hidden = id !== 'parts';
      $('#panelSteps').hidden = id !== 'steps';
      $('#panelConnections').hidden = id !== 'connections';
      $('#panelReview').hidden = id !== 'review';
      $('#panelSummary').hidden = id !== 'summary';
    });
  });

  // Collapse/Expand dock
  $('#btnToggleDock').addEventListener('click', () => {
    const dock = $('#bottomDock');
    const collapsed = dock.classList.toggle('is-collapsed');
    $('#btnToggleDock').setAttribute('aria-expanded', String(!collapsed));
    $('#dockToggleIcon').textContent = collapsed ? '▴' : '▾';
  });

  // Currency region switcher
  $('#btnCurrency').addEventListener('click', async () => {
    state.config.currency = state.config.currency === 'INR' ? 'USD' : 'INR';
    updateCurrencyUI();
    renderAllViews();
    if (window.protodesk?.saveConfig) {
      await window.protodesk.saveConfig({ currency: state.config.currency });
    } else {
      localStorage.setItem('protodesk_cfg', JSON.stringify({ provider: state.config.provider, currency: state.config.currency }));
    }
    showToast(state.config.currency === 'INR' ? 'Prices & stores set to India (₹)' : 'Prices & stores set to Global ($)');
  });

  // Exports
  $('#btnExportCsv').addEventListener('click', async () => {
    if (!state.prototype) return;
    const saved = await exportBomCsv(state.prototype, state.config.currency);
    if (saved) showToast(`Saved shopping list: ${saved.split(/[\\/]/).pop()}`);
  });

  $('#btnExportGuide').addEventListener('click', async () => {
    if (!state.prototype) return;
    showToast('Rendering 6-page Visual Dissection PDF Guide…');
    await new Promise((r) => setTimeout(r, 40));
    const saved = await exportBuildGuideHtml(state.prototype, state.config.currency, viewport);
    if (saved) showToast('Opened PDF Guide — click "Save as PDF / Print"!');
  });

  // Settings Modal
  $('#btnSettings').addEventListener('click', openSettingsModal);
  $('#btnCloseSettings').addEventListener('click', () => { $('#settingsModal').hidden = true; });
  $('#btnCancelSettings').addEventListener('click', () => { $('#settingsModal').hidden = true; });
  $('#settingsModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) e.currentTarget.hidden = true;
  });
  $$('input[name="provider"]').forEach((r) => {
    r.addEventListener('change', syncSettingsFields);
  });
  $('#btnSaveSettings').addEventListener('click', saveSettings);
}

function cyclePart(delta) {
  const parts = state.prototype?.parts || [];
  if (!parts.length) return;
  const idx = parts.findIndex((p) => p.id === state.selectedPartId);
  const nextIdx = (idx + delta + parts.length) % parts.length;
  selectPart(parts[nextIdx].id, true);
}

function openSettingsModal() {
  const cfg = state.config;
  const radio = $(`input[name="provider"][value="${cfg.provider || 'local'}"]`);
  if (radio) radio.checked = true;
  $('#geminiKeyInput').value = '';
  $('#openaiKeyInput').value = '';
  $('#geminiModelInput').value = cfg.geminiModel || 'gemini-2.5-flash';
  $('#openaiModelInput').value = cfg.openaiModel || 'gpt-4o-mini';
  $('#geminiSavedBadge').hidden = !cfg.hasGeminiKey;
  $('#openaiSavedBadge').hidden = !cfg.hasOpenaiKey;
  $('#browserKeyNote').hidden = Boolean(window.protodesk?.isDesktop);
  syncSettingsFields();
  $('#settingsModal').hidden = false;
}

function syncSettingsFields() {
  const prov = $('input[name="provider"]:checked')?.value || 'local';
  $('#geminiFields').hidden = prov !== 'gemini';
  $('#openaiFields').hidden = prov !== 'openai';
}

async function saveSettings() {
  const provider = $('input[name="provider"]:checked')?.value || 'local';
  const geminiKey = $('#geminiKeyInput').value.trim();
  const openaiKey = $('#openaiKeyInput').value.trim();
  const geminiModel = $('#geminiModelInput').value.trim() || 'gemini-2.5-flash';
  const openaiModel = $('#openaiModelInput').value.trim() || 'gpt-4o-mini';

  if (window.protodesk?.saveConfig) {
    const saved = await window.protodesk.saveConfig({
      provider, geminiKey, geminiModel, openaiKey, openaiModel, currency: state.config.currency
    });
    state.config = { ...state.config, ...saved };
  } else {
    if (geminiKey) sessionStorage.setItem('pd_gemini_key', geminiKey);
    if (openaiKey) sessionStorage.setItem('pd_openai_key', openaiKey);
    state.config = {
      ...state.config,
      provider,
      geminiModel,
      openaiModel,
      hasGeminiKey: Boolean(sessionStorage.getItem('pd_gemini_key')),
      hasOpenaiKey: Boolean(sessionStorage.getItem('pd_openai_key'))
    };
    localStorage.setItem('protodesk_cfg', JSON.stringify({ provider, currency: state.config.currency }));
  }

  $('#settingsModal').hidden = true;
  updateChatEngineTag();
  showToast(provider === 'local' ? 'Using Smart Local Architect (offline)' : `Switched to ${provider === 'gemini' ? 'Gemini' : 'OpenAI'} AI`);
}

function updateChatEngineTag() {
  const tag = $('#chatEngineTag');
  if (!tag) return;
  const prov = state.config.provider || 'local';
  const hasKey = (prov === 'gemini' && state.config.hasGeminiKey) || (prov === 'openai' && state.config.hasOpenaiKey);
  if (prov === 'gemini' && hasKey) tag.textContent = 'Gemini + Web';
  else if (prov === 'openai' && hasKey) tag.textContent = 'OpenAI';
  else tag.textContent = 'Smart Local';
}

function switchRailTab(tab) {
  state.railTab = tab;
  const isChat = tab === 'chat';
  $('#railTabInputs').classList.toggle('is-active', !isChat);
  $('#railTabInputs').setAttribute('aria-selected', String(!isChat));
  $('#railTabChat').classList.toggle('is-active', isChat);
  $('#railTabChat').setAttribute('aria-selected', String(isChat));
  $('#railInputsPanel').hidden = isChat;
  $('#railChatPanel').hidden = !isChat;
  if (isChat) {
    $('#chatBadge').hidden = true;
    const box = $('#chatMessages');
    if (box) box.scrollTop = box.scrollHeight;
  }
}

function resetChatWelcome(proto) {
  const score = proto.designReport?.finalScore ?? 85;
  const topCheck = proto.designReport?.checks?.[0]?.fix || 'Ready for follow-up modifications.';
  state.chatHistory = [{
    role: 'ai',
    text: `Built "${proto.title}" (${proto.archetypeLabel} · ${proto.parts.length} parts · Score ${score}/100).\n\n${topCheck}\n\nTell me any correction or ask me to search real part combinations!`,
    changes: [],
    webCombos: [],
    sources: []
  }];
  renderChatMessages();
  if (state.railTab !== 'chat') {
    $('#chatBadge').hidden = false;
  }
}

function renderChatMessages() {
  const wrap = $('#chatMessages');
  if (!wrap) return;
  wrap.innerHTML = state.chatHistory.map((m) => {
    const changesHtml = (m.changes && m.changes.length)
      ? `<div class="chat-changes">${m.changes.map((c) => `<span class="chat-chg-pill">✓ ${escapeHtml(c)}</span>`).join('')}</div>`
      : '';

    const combosHtml = (m.webCombos && m.webCombos.length)
      ? `<div class="chat-combos">${m.webCombos.map((c) => {
        const gUrl = c.links?.google || `https://www.google.com/search?q=${encodeURIComponent(c.searchQuery || c.name)}`;
        const sUrl = c.links?.store || (state.config.currency === 'USD'
          ? `https://www.digikey.com/en/products/result?keywords=${encodeURIComponent(c.searchQuery || c.name)}`
          : `https://robu.in/?s=${encodeURIComponent(c.searchQuery || c.name)}`);
        return `
          <div class="chat-combo">
            <strong>${escapeHtml(c.name)} · ${escapeHtml(c.estPrice || '')}</strong>
            <div class="cc-meta">${escapeHtml(c.parts || '')}</div>
            ${c.sizeOrSpec ? `<div class="cc-meta">${escapeHtml(c.sizeOrSpec)}</div>` : ''}
            <div class="cc-links">
              <a href="${escapeHtml(sUrl)}" data-url="${escapeHtml(sUrl)}">${state.config.currency === 'USD' ? 'Digi-Key' : 'Robu.in'} →</a>
              <a href="${escapeHtml(gUrl)}" data-url="${escapeHtml(gUrl)}">Google Web →</a>
            </div>
          </div>`;
      }).join('')}</div>`
      : '';

    const sourcesHtml = (m.sources && m.sources.length)
      ? `<div class="chat-sources"><span class="chat-sources-title">${m.grounded ? 'Live Web Sources' : 'Search Links'}</span>${m.sources.map((s) => `<a class="chat-source-link" href="${escapeHtml(s.url)}" data-url="${escapeHtml(s.url)}">${escapeHtml(s.title)} ↗</a>`).join('')}</div>`
      : '';

    return `
      <div class="chat-msg ${m.role === 'user' ? 'is-user' : 'is-ai'}">
        <div class="chat-msg-text">${escapeHtml(m.text)}</div>
        ${changesHtml}
        ${combosHtml}
        ${sourcesHtml}
      </div>`;
  }).join('');

  wrap.querySelectorAll('a[data-url]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      openSafeLink(a.dataset.url);
    });
  });

  wrap.scrollTop = wrap.scrollHeight;
}

async function sendChatMessage(rawText) {
  const msg = (rawText || '').trim();
  if (!msg || !state.prototype) return;

  switchRailTab('chat');
  state.chatHistory.push({ role: 'user', text: msg });
  renderChatMessages();

  const inputEl = $('#chatInput');
  const sendBtn = $('#btnChatSend');
  inputEl.value = '';
  sendBtn.disabled = true;
  const useWebSearch = Boolean($('#chkWebSearch')?.checked);

  const thinkingEntry = { role: 'ai', text: useWebSearch ? 'Checking web & updating 3D model…' : 'Updating & re-checking 3D model…' };
  state.chatHistory.push(thinkingEntry);
  renderChatMessages();

  const res = await applyChatModification({
    message: msg,
    currentProto: state.prototype,
    history: state.chatHistory.slice(0, -1),
    config: state.config,
    useWebSearch
  });

  // Replace thinking indicator with real reply
  state.chatHistory.pop();
  state.chatHistory.push({
    role: 'ai',
    text: res.reply,
    changes: res.changes || [],
    webCombos: res.webCombos || [],
    sources: res.sources || [],
    grounded: Boolean(res.grounded)
  });

  // Reload live 3D prototype & bottom dock tabs if modified
  if (res.prototype && res.prototype !== state.prototype) {
    state.prototype = res.prototype;
    state.selectedPartId = null;
    state.activeStep = null;
    state.isolated = false;
    $('#partInspector').hidden = true;
    viewport.loadPrototype(state.prototype);
    viewport.setMode($('#modeAssembled').classList.contains('is-active') ? 'assembled' : 'exploded');
    viewport.setExplode(Number($('#explodeSlider').value) / 100);
    viewport.resetCamera();
    renderAllViews();
    $('#railStatus').textContent = `Updated via AI Chat · ${state.prototype.parts.length} parts.`;
  }

  renderChatMessages();
  sendBtn.disabled = false;
  inputEl.focus();
}

function wireChatControls() {
  $$('.rail-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchRailTab(btn.dataset.rail));
  });

  $('#chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    sendChatMessage($('#chatInput').value);
  });

  $('#chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage($('#chatInput').value);
    }
  });

  $$('.chat-chip').forEach((chip) => {
    chip.addEventListener('click', () => sendChatMessage(chip.dataset.msg));
  });
}

async function init() {
  await loadConfig();
  updateChatEngineTag();
  renderExamples();

  viewport = new ProtoViewport($('#sceneCanvas'), $('#labelLayer'), {
    onSelectPart: (id) => selectPart(id, true)
  });

  wireControls();
  wireChatControls();
  await runGeneration();
}

init();

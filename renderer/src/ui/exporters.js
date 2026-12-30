import { formatPrice, formatTotal, getSuppliersForPart } from '../ai/catalog.js';

function slug(str) {
  return String(str || 'prototype').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'prototype';
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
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
  const headers = ['Part Name', 'Category', 'Technical Name', 'Qty', `Est Cost (${currency})`, 'Tool Needed', 'Difficulty', 'Search Keyword', 'Top Supplier Link', 'Plain-English Purpose'];
  const rows = prototype.parts.map((p) => {
    const sup = getSuppliersForPart(p, currency)[0];
    return [
      p.name,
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

export async function exportBuildGuideHtml(prototype, currency = 'INR') {
  const total = formatTotal(prototype.parts, currency);
  const partRows = prototype.parts.map((p) => {
    const sups = getSuppliersForPart(p, currency)
      .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>`)
      .join(' · ');
    return `
      <tr>
        <td><strong>${esc(p.name)}</strong><br><small style="color:#666">${esc(p.techName)}</small></td>
        <td>${esc(p.category)}</td>
        <td>${p.qty || 1}×</td>
        <td><strong>${esc(formatPrice(p, currency))}</strong></td>
        <td>${esc(p.simple)}<br><small><em>Why:</em> ${esc(p.why)}</small></td>
        <td><code>${esc(p.searchQuery)}</code><br>${sups}</td>
      </tr>`;
  }).join('');

  const stepCards = prototype.steps.map((s) => `
    <div style="border:1px solid #ddd;border-radius:10px;padding:12px 14px;margin-bottom:10px">
      <strong>Step ${s.step}: ${esc(s.title)}</strong> <span style="color:#777">(${esc(s.time)})</span>
      <p style="margin:6px 0 4px">${esc(s.desc)}</p>
      <small style="color:#555">Parts: ${esc(s.partNames.join(', '))}</small>
    </div>`).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${esc(prototype.title)} — Build Guide (ProtoDesk)</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color:#1f2428; max-width:960px; margin:32px auto; padding:0 20px; line-height:1.5; }
  h1 { margin:0 0 4px; } h2 { margin-top:28px; border-bottom:2px solid #eee; padding-bottom:6px; }
  .meta { display:flex; gap:18px; flex-wrap:wrap; background:#f5f3ee; padding:12px 16px; border-radius:10px; margin:16px 0; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th, td { text-align:left; padding:10px 8px; border-bottom:1px solid #e5e2da; vertical-align:top; }
  th { background:#f5f3ee; font-size:11px; text-transform:uppercase; letter-spacing:.04em; }
  code { background:#f1efea; padding:1px 5px; border-radius:4px; font-size:11px; }
  a { color:#d9542b; }
</style>
</head>
<body>
  <h1>${esc(prototype.title)} — Plain-English Build Guide</h1>
  <p style="color:#525960">${esc(prototype.idea)}</p>
  <div class="meta">
    <div><strong>Type:</strong> ${esc(prototype.archetypeLabel)}</div>
    <div><strong>Estimated Total:</strong> ${esc(total)} (${esc(currency)})</div>
    <div><strong>Parts:</strong> ${prototype.parts.length}</div>
    <div><strong>Build Time:</strong> ${esc(prototype.summary.buildTime)}</div>
    <div><strong>Difficulty:</strong> ${esc(prototype.summary.level)}</div>
  </div>
  <h2>What it does</h2>
  <ul>${prototype.functions.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
  <h2>Parts &amp; Where to Buy</h2>
  <table>
    <thead><tr><th>Part</th><th>Role</th><th>Qty</th><th>Est. Cost</th><th>Plain-English Guide</th><th>Where to Buy</th></tr></thead>
    <tbody>${partRows}</tbody>
  </table>
  <h2>Step-by-Step Assembly</h2>
  ${stepCards}
  <h2>Tools You Will Need</h2>
  <ul>${prototype.summary.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
  <h2>Safety Notes</h2>
  <ul>${prototype.summary.safety.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
  <p style="margin-top:32px;color:#888;font-size:12px">Generated with ProtoDesk — Turn Any Idea Into a 3D Prototype.</p>
</body>
</html>`;

  return saveText(
    `${slug(prototype.title)}-build-guide.html`,
    html,
    'text/html;charset=utf-8',
    [{ name: 'HTML Build Guide', extensions: ['html'] }]
  );
}

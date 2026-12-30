const { app, BrowserWindow, ipcMain, dialog, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const CONFIG_FILE = () => path.join(app.getPath('userData'), 'protodesk-config.json');

function readConfig() {
  try {
    const raw = fs.readFileSync(CONFIG_FILE(), 'utf8');
    return JSON.parse(raw);
  } catch {
    return {
      provider: 'local', // 'local' | 'gemini' | 'openai'
      geminiKey: '',
      geminiModel: 'gemini-2.5-flash',
      openaiKey: '',
      openaiModel: 'gpt-4o-mini',
      currency: 'INR'
    };
  }
}

function writeConfig(next) {
  try {
    fs.mkdirSync(app.getPath('userData'), { recursive: true });
    fs.writeFileSync(CONFIG_FILE(), JSON.stringify(next, null, 2), 'utf8');
    return true;
  } catch {
    return false;
  }
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 680,
    backgroundColor: '#F1EFEA',
    title: 'ProtoDesk — Idea to 3D Prototype',
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });
}

// IPC: Config read/write (returns masked presence flags instead of leaking keys if desired, or local keys for settings form)
ipcMain.handle('config:get', () => {
  const cfg = readConfig();
  return {
    provider: cfg.provider || 'local',
    hasGeminiKey: Boolean(cfg.geminiKey),
    geminiModel: cfg.geminiModel || 'gemini-2.5-flash',
    hasOpenaiKey: Boolean(cfg.openaiKey),
    openaiModel: cfg.openaiModel || 'gpt-4o-mini',
    currency: cfg.currency || 'INR'
  };
});

ipcMain.handle('config:save', (_event, payload = {}) => {
  const current = readConfig();
  const next = {
    provider: ['local', 'gemini', 'openai'].includes(payload.provider) ? payload.provider : current.provider,
    geminiKey: payload.clearGeminiKey ? '' : (payload.geminiKey ? String(payload.geminiKey).trim() : current.geminiKey),
    geminiModel: payload.geminiModel ? String(payload.geminiModel).trim() : (current.geminiModel || 'gemini-2.5-flash'),
    openaiKey: payload.clearOpenaiKey ? '' : (payload.openaiKey ? String(payload.openaiKey).trim() : current.openaiKey),
    openaiModel: payload.openaiModel ? String(payload.openaiModel).trim() : (current.openaiModel || 'gpt-4o-mini'),
    currency: payload.currency === 'USD' ? 'USD' : 'INR'
  };
  const ok = writeConfig(next);
  return {
    ok,
    provider: next.provider,
    hasGeminiKey: Boolean(next.geminiKey),
    geminiModel: next.geminiModel,
    hasOpenaiKey: Boolean(next.openaiKey),
    openaiModel: next.openaiModel,
    currency: next.currency
  };
});

// IPC: Open safe external URLs
ipcMain.handle('shell:openExternal', async (_event, url) => {
  if (typeof url === 'string' && (url.startsWith('https://') || url.startsWith('http://'))) {
    await shell.openExternal(url);
    return { ok: true };
  }
  return { ok: false, error: 'Blocked non-HTTP(S) URL' };
});

// IPC: Native save dialog for exports (JSON blueprint, CSV shopping list, printable HTML guide)
ipcMain.handle('file:save', async (_event, { defaultName, content, filters }) => {
  const { canceled, filePath } = await dialog.showSaveDialog({
    defaultPath: defaultName || 'prototype-export.txt',
    filters: Array.isArray(filters) ? filters : [{ name: 'All Files', extensions: ['*'] }]
  });
  if (canceled || !filePath) return { canceled: true };
  fs.writeFileSync(filePath, content, 'utf8');
  return { canceled: false, filePath };
});

// IPC: Optional Live AI proxy (Gemini / OpenAI) so keys stay in the main process
ipcMain.handle('ai:generate', async (_event, { systemPrompt, userPrompt }) => {
  const cfg = readConfig();
  try {
    if (cfg.provider === 'gemini') {
      if (!cfg.geminiKey) return { ok: false, error: 'No Gemini API key configured.' };
      const model = encodeURIComponent(cfg.geminiModel || 'gemini-2.5-flash');
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(cfg.geminiKey)}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.4,
            responseMimeType: 'application/json'
          }
        })
      });
      if (!res.ok) {
        const errText = await res.text();
        return { ok: false, error: `Gemini error (${res.status}): ${errText.slice(0, 200)}` };
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return { ok: true, text, provider: 'gemini' };
    }

    if (cfg.provider === 'openai') {
      if (!cfg.openaiKey) return { ok: false, error: 'No OpenAI API key configured.' };
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cfg.openaiKey}`
        },
        body: JSON.stringify({
          model: cfg.openaiModel || 'gpt-4o-mini',
          temperature: 0.4,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ]
        })
      });
      if (!res.ok) {
        const errText = await res.text();
        return { ok: false, error: `OpenAI error (${res.status}): ${errText.slice(0, 200)}` };
      }
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content || '';
      return { ok: true, text, provider: 'openai' };
    }

    return { ok: false, error: 'Local mode active' };
  } catch (err) {
    return { ok: false, error: err?.message || 'AI request failed' };
  }
});

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

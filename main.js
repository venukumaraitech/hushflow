const { app, BrowserWindow, Tray, Menu, ipcMain, shell, nativeImage, Notification } = require('electron');
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
if (!app.requestSingleInstanceLock()) { app.quit(); return; }
let win, tray, quitting = false;
const procs = new Map(); let pid = 0;

function show() { if (!win) return; win.show(); win.focus(); }
app.on('second-instance', show);

app.whenReady().then(() => {
  win = new BrowserWindow({
    width: 1040, height: 720, minWidth: 380, minHeight: 560, title: 'HushFlow', autoHideMenuBar: true, backgroundColor: '#faf9f6', titleBarStyle: 'hidden', titleBarOverlay: { color: '#faf9f6', symbolColor: '#1d1c1a', height: 36 },
    icon: path.join(__dirname, 'tray.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: false, nodeIntegration: false, sandbox: false }
  });
  win.setMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
  win.on('close', e => { if (!quitting) { e.preventDefault(); win.hide(); } });
  tray = new Tray(nativeImage.createFromPath(path.join(__dirname, 'tray.png')));
  tray.setToolTip('HushFlow — hold your talk key to dictate');
  tray.on('click', show);
  setupUpdates();
});

// Auto-update from GitHub Releases. Store (MSIX) installs are updated by the Store instead.
let updateReady = false;
function trayMenu() {
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Open HushFlow', click: show },
    ...(updateReady ? [{ label: 'Restart to update', click: () => installNow() }] : []),
    { label: 'Restart HushFlow', click: restartApp },
    { type: 'separator' },
    { label: 'Quit', click: () => { quitting = true; app.quit(); } }
  ]));
}
// Install a downloaded update silently and reopen HushFlow, but never mid-dictation.
let installNow = () => {};
const restartApp = () => { quitting = true; app.relaunch(); app.exit(0); };
ipcMain.handle('app.restart', () => restartApp());
ipcMain.handle('app.version', () => app.getVersion());
function setupUpdates() {
  trayMenu();
  if (!app.isPackaged || process.windowsStore) return;
  const { autoUpdater } = require('electron-updater');
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  // Builds are not code-signed, so skip the publisher signature check that would reject every update.
  autoUpdater.verifyUpdateCodeSignature = () => Promise.resolve(null);
  const send = (s, v) => { if (win && !win.isDestroyed()) win.webContents.send('update', s, v); };
  installNow = () => { quitting = true; autoUpdater.quitAndInstall(true, true); };
  const busy = () => win && !win.isDestroyed() ? win.webContents.executeJavaScript('!!(window.HF && window.HF.busy)').catch(() => true) : Promise.resolve(false);
  const installWhenIdle = async () => {
    if (!updateReady) return;
    if (await busy()) return setTimeout(installWhenIdle, 30000);
    installNow();
  };
  autoUpdater.on('checking-for-update', () => send('checking'));
  autoUpdater.on('update-not-available', () => send('latest'));
  autoUpdater.on('update-available', i => send('available', i.version));
  autoUpdater.on('download-progress', p => send('progress', Math.round(p.percent)));
  autoUpdater.on('update-downloaded', i => {
    updateReady = true; trayMenu(); send('ready', i.version); setTimeout(installWhenIdle, 1500);
  });
  autoUpdater.on('error', e => send('error', String(e && e.message || e)));
  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  setTimeout(check, 5000);
  setInterval(check, 60 * 60 * 1000);
  ipcMain.handle('update.check', () => autoUpdater.checkForUpdates().then(() => true).catch(e => { send('error', String(e && e.message || e)); return false; }));
  ipcMain.handle('update.install', () => installNow());
}

app.on('before-quit', () => { quitting = true; for (const p of procs.values()) { try { p.kill(); } catch {} } });
app.on('window-all-closed', () => {});

const norm = p => p.replace(/^~/, os.homedir());
ipcMain.handle('fs.readFile', async (_, p, enc) => { const b = await fs.promises.readFile(norm(p)); return enc ? b.toString('utf8') : new Uint8Array(b); });
ipcMain.handle('fs.writeFile', async (_, p, d, enc) => { await fs.promises.writeFile(norm(p), typeof d === 'string' ? d : Buffer.from(d), enc || undefined); return true; });
ipcMain.handle('fs.stat', async (_, p) => { const s = await fs.promises.stat(norm(p)); return { size: s.size, mtimeMs: s.mtimeMs }; });
ipcMain.handle('fs.mkdir', async (_, p, o) => { await fs.promises.mkdir(norm(p), o); return true; });
ipcMain.handle('fs.rm', async (_, p, o) => { await fs.promises.rm(norm(p), { force: true, ...(o || {}) }); return true; });
ipcMain.handle('os.homedir', () => os.homedir());
ipcMain.handle('shell.openPath', async (_, p) => { const r = await shell.openPath(norm(p)); if (r) throw new Error(r); return true; });
ipcMain.handle('app.uninstall', async () => {
  if (process.windowsStore || !app.isPackaged) { await shell.openExternal('ms-settings:appsfeatures'); return true; }
  const u = path.join(path.dirname(process.execPath), 'Uninstall ' + app.getName() + '.exe');
  if (!fs.existsSync(u)) { await shell.openExternal('ms-settings:appsfeatures'); return true; }
  cp.spawn(u, [], { detached: true, stdio: 'ignore' }).unref();
  quitting = true; app.quit(); return true;
});
ipcMain.handle('win.show', () => { show(); return true; });
ipcMain.handle('exec', (_, cmd, o) => new Promise(res => {
  cp.exec(cmd, { timeout: (o && o.timeout) || 60000, windowsHide: true, maxBuffer: 64 * 1024 * 1024 }, (err, stdout, stderr) => {
    res({ stdout: stdout || '', stderr: stderr || '', code: err ? (typeof err.code === 'number' ? err.code : 1) : 0 });
  });
}));
ipcMain.handle('spawn', (e, cmd, args) => {
  const id = ++pid, wc = e.sender;
  const p = cp.spawn(cmd, args || [], { windowsHide: true });
  procs.set(id, p);
  const send = (ch, v) => { if (!wc.isDestroyed()) wc.send('proc', id, ch, v); };
  p.stdout.setEncoding('utf8'); p.stderr.setEncoding('utf8');
  p.stdout.on('data', c => send('stdout', c)); p.stderr.on('data', c => send('stderr', c));
  p.on('error', er => send('error', er.message));
  p.on('exit', c => { procs.delete(id); send('exit', c); });
  return id;
});
ipcMain.handle('proc.write', (_, id, d) => { const p = procs.get(id); if (p && p.stdin.writable) p.stdin.write(d); return true; });
ipcMain.handle('proc.kill', (_, id) => { const p = procs.get(id); if (p) { try { p.kill(); } catch {} } return true; });

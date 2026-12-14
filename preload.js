const { ipcRenderer: ipc } = require('electron');
const inv = (c, ...a) => ipc.invoke(c, ...a);
const handlers = new Map();
ipc.on('proc', (_, id, ch, v) => {
  const h = handlers.get(id);
  if (!h) return;
  (h[ch] || []).forEach(f => { try { f(v); } catch (e) { console.error(e); } });
  if (ch === 'exit') handlers.delete(id);
});
window.hushflow = {
  uninstall: () => inv('app.uninstall'),
  version: () => inv('app.version'),
  restart: () => inv('app.restart'),
  update: {
    on: f => ipc.on('update', (_, s, v) => f(s, v)),
    check: () => inv('update.check'),
    install: () => inv('update.install')
  },
  fs: {
    readFile: (p, e) => inv('fs.readFile', p, e),
    writeFile: (p, d, e) => inv('fs.writeFile', p, d, e),
    stat: p => inv('fs.stat', p),
    mkdir: (p, o) => inv('fs.mkdir', p, o),
    rm: (p, o) => inv('fs.rm', p, o)
  },
  childProcess: {
    exec: (c, o) => inv('exec', c, o),
    spawn: (c, a) => {
      const h = { stdout: [], stderr: [], error: [], exit: [] };
      const pend = inv('spawn', c, a).then(id => { handlers.set(id, h); return id; });
      return {
        stdout: { on: (e, f) => e === 'data' && h.stdout.push(f) },
        stderr: { on: (e, f) => e === 'data' && h.stderr.push(f) },
        stdin: { write: async d => inv('proc.write', await pend, d) },
        on: (ev, f) => h[ev] && h[ev].push(f),
        kill: async () => inv('proc.kill', await pend)
      };
    }
  },
  os: { homedir: () => inv('os.homedir') },
  shell: { openPath: p => inv('shell.openPath', p) },
  window: { show: () => inv('win.show') }
};

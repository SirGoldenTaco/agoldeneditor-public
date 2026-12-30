const { contextBridge, ipcRenderer, webUtils } = require("electron");

contextBridge.exposeInMainWorld("native", {
  version: () => ipcRenderer.invoke("app-version"),
  checkUpdate: () => ipcRenderer.invoke("update-check"),
  installUpdate: () => ipcRenderer.invoke("update-install"),
  httpPost: (url, headers, body) => ipcRenderer.invoke("http-post", url, headers, body),
  toolChoose: (k) => ipcRenderer.invoke("toolfind-choose", k), toolForget: (k) => ipcRenderer.invoke("toolfind-forget", k),
  ffStatus: () => ipcRenderer.invoke("ff-status"), ffInfo: () => ipcRenderer.invoke("ff-info"), ffGet: () => ipcRenderer.invoke("ff-get"), ffSite: () => ipcRenderer.invoke("ff-site"),
  onFfProgress: (cb) => { const f = (_e, pct, msg) => cb(pct, msg); ipcRenderer.on("ff-progress", f); return () => ipcRenderer.removeListener("ff-progress", f); },
  onUpdateProgress: (cb) => ipcRenderer.on("update-progress", (_e, pct) => cb(pct)),
});
// the editor: media, projects and the encoder queue (see editor.js). The page gets file ids, never a way to read files by itself.
const call = (ch) => (...a) => ipcRenderer.invoke(ch, ...a);
const on = (ch) => (cb) => { const f = (_e, ...a) => cb(...a); ipcRenderer.on(ch, f); return () => ipcRenderer.removeListener(ch, f); };
contextBridge.exposeInMainWorld("ed", {
  importMedia: call("ed-import"), addPaths: call("ed-add-paths"), proxy: call("ed-proxy"), encoders: call("ed-encoders"), peaks: call("ed-peaks"), saveRecording: call("ed-save-recording"), recent: call("ed-recent"), forgetRecent: call("ed-recent-forget"),
  pathOf: (file) => { try { return webUtils.getPathForFile(file); } catch (e) { return ""; } },       // a file dropped on the window
  saveProject: call("ed-project-save"), openProject: call("ed-project-open"),
  recentOpt: call("ed-recent-opt"), recentSet: call("ed-recent-set"), draftSave: call("ed-draft-save"), draftLoad: call("ed-draft-load"), draftClear: call("ed-draft-clear"),
  closed: call("ed-closed"), onSaveAndClose: on("ed-save-and-close"), onOpenFile: on("ed-open-file"),
  tabReady: call("ed-tab-ready"), tabState: call("ed-tab-state"), tabNew: call("ed-tab-new"), tabGo: call("ed-tab-go"), tabShut: call("ed-tab-shut"), tabGone: call("ed-tab-gone"), tabBack: call("ed-tab-back"), onTabs: on("ed-tabs"), onShut: on("ed-shut"), onSay: on("ed-say"), onKeep: on("ed-keep"),
  queueAdd: call("ed-queue-add"), queueState: call("ed-queue-state"), queueStart: call("ed-queue-start"), queueCancel: call("ed-queue-cancel"),
  queueRemove: call("ed-queue-remove"), queueClear: call("ed-queue-clear"), queueShow: call("ed-queue-show"), queuePlay: call("ed-queue-play"),
  outFolder: call("ed-out-folder"), onQueue: on("ed-queue"), onProxy: on("ed-proxy"),
});
contextBridge.exposeInMainWorld("trayOpt", (v) => ipcRenderer.invoke("tray-opt", v));
contextBridge.exposeInMainWorld("agVault", { get: (k) => ipcRenderer.sendSync("ag-vault", "get", String(k)), set: (k, v) => ipcRenderer.sendSync("ag-vault", "set", String(k), v == null ? "" : String(v)), safe: () => ipcRenderer.sendSync("ag-vault", "safe") });      // secrets, kept encrypted (home.js)
/* Backup (kit backup.js): the save icon next to Settings */
try { const { contextBridge: cbBk, ipcRenderer: irBk } = require("electron"); cbBk.exposeInMainWorld("agBackup", { view: () => irBk.invoke("ag-backup-view"), set: (o) => irBk.invoke("ag-backup-set", o), run: (p, w) => irBk.invoke("ag-backup-run", p, w), list: () => irBk.invoke("ag-backup-list"), compare: (id, p) => irBk.invoke("ag-backup-compare", id, p), restore: (id, g, p) => irBk.invoke("ag-backup-restore", id, g, p), pick: (w) => irBk.invoke("ag-backup-pick", w), openHere: () => irBk.invoke("ag-backup-open"), onChange: (cb) => irBk.on("ag-backup-change", () => cb()) }); } catch (e) {}
/* Settings → Text size (kit zoom-preload.txt, 12-19): the window's real zoom, so the page lays out like a smaller window and
   its rules for narrow windows see the bigger text; without this the page falls back to CSS zoom */
try { const { contextBridge: cbZm, webFrame: wfZm } = require("electron"); cbZm.exposeInMainWorld("agPageZoom", (z) => { const n = Number(z); if (!(n >= 0.5 && n <= 3)) return false; wfZm.setZoomFactor(n); return true; }); } catch (e) {}

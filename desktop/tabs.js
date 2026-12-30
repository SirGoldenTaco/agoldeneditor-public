/* Several projects open at once, as tabs in the one window. Every tab is a page of its own (its own project, undo and
 * preview): the first is the window's own page, the others lie over it and only the one in front is shown.
 * Kept in the app's settings folder: session.json (which projects are open, for after a crash or a power cut) and
 * Drafts\<key>.agedit (one draft per project). Both are written whole, then swapped in. */
"use strict";
const { WebContentsView, ipcMain } = require("electron");
const fs = require("fs"), path = require("path"), crypto = require("crypto");

const MAX = 12, tabs = [];
let app, preload, page, onPage, win = null, front = 1, last = 1, names = () => true, before = null, ending = false, shut = false, trayPage = "";
const open = () => tabs.filter((t) => !t.off);
const same = (a, b) => !!a && !!b && (process.platform === "win32" ? path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase() : path.resolve(a) === path.resolve(b));
const EMPTY = () => ({ file: "", name: "", key: "", dirty: false, empty: true });
const tell = (ch, ...a) => { for (const t of tabs) if (!t.wc.isDestroyed()) t.wc.send(ch, ...a); };
const tellTabs = () => { const list = open().map((t) => ({ id: t.id, name: t.now.name, file: t.now.file, dirty: t.now.dirty, empty: t.now.empty })); for (const t of tabs) if (!t.wc.isDestroyed()) t.wc.send("ed-tabs", { list, front, me: t.id }); };
const make = (id, wc, view) => { const T = { id, wc, view, now: EMPTY(), want: null, off: false }; tabs.push(T); onPage(wc); return T; };
const fit = () => { if (!win || win.isDestroyed()) return; const [width, height] = win.getContentSize(); for (const t of tabs) if (t.view) t.view.setBounds({ x: 0, y: 0, width, height }); };
function go(T) { if (!T || T.off) return; front = T.id; fit(); for (const t of tabs) if (t.view) t.view.setVisible(t === T); T.wc.focus(); tellTabs(); save(); }
function add(want, behind) {
  if (open().length >= MAX) throw new Error("Twelve projects are open already. Close one first.");
  let T = tabs.find((t) => t.off);
  if (T) { T.off = false; T.now = EMPTY(); T.want = want || null; if (want) T.wc.reload(); }          // the window's own page, closed earlier: used again
  else {
    const view = new WebContentsView({ webPreferences: { preload, contextIsolation: true, nodeIntegration: false, sandbox: true } });
    view.setBackgroundColor("#14161a"); T = make(++last, view.webContents, view); T.want = want || null;
    view.webContents.on("did-finish-load", () => { if (trayPage) view.webContents.executeJavaScript(trayPage).catch(() => {}); });
    win.contentView.addChildView(view); view.setVisible(false); fit(); view.webContents.loadFile(page);
  }
  if (behind) tellTabs(); else go(T);
  return T;
}
/** Its page has saved, or let go of, the project. */
function gone(T) {
  const l = open(), i = l.indexOf(T); if (l.length < 2 || i < 0) return;
  T.off = true; T.now = EMPTY(); if (front === T.id) go(l[i + 1] || l[i - 1]);
  if (T.view) { tabs.splice(tabs.indexOf(T), 1); win.contentView.removeChildView(T.view); setImmediate(() => T.wc.close()); }
  tellTabs(); save();
}

/* ---- the drafts and the session ---- */
const inData = (n) => path.join(app.getPath("userData"), n), dir = () => inData("Drafts");
const okKey = (k) => /^[a-z0-9]{6,24}$/.test(String(k)), draftFile = (k) => { if (!okKey(k)) throw new Error("No such draft."); return path.join(dir(), k + ".agedit"); };
function sure(p, text) { fs.mkdirSync(path.dirname(p), { recursive: true }); const t = p + ".tmp", f = fs.openSync(t, "w"); try { fs.writeFileSync(f, text); fs.fsyncSync(f); } finally { fs.closeSync(f); } fs.renameSync(t, p); }
const hasDraft = (k) => okKey(k) && fs.existsSync(draftFile(k));
const readJ = (p) => { try { return JSON.parse(fs.readFileSync(p, "utf8")); } catch { return null; } };
let saveT = 0;
const save = () => { if (!saveT && !ending) saveT = setTimeout(write, 400); };
function write() {
  clearTimeout(saveT); saveT = 0; if (!app) return;
  // a project without a draft is only written down while recent projects may be remembered (Settings); after a normal end nothing needs to be
  const list = ending ? [] : [...open().map((t) => t.now), ...(before ? before.list : [])].filter((n) => (n.key || n.file) && !n.empty && (n.draft || hasDraft(n.key) || names())).map((n) => ({ file: n.file, name: n.name, key: n.key }));
  try { sure(inData("session.json"), JSON.stringify({ clean: ending, at: Date.now(), tabs: list })); } catch {}
}
function readBefore() {
  try { const old = inData("draft.agedit"); if (fs.existsSync(old)) { fs.mkdirSync(dir(), { recursive: true }); fs.renameSync(old, draftFile(crypto.randomBytes(6).toString("hex"))); } } catch {}      // the one draft of the versions before the tabs
  const s = readJ(inData("session.json")), crashed = !!s && !s.clean, drafts = new Map(); let l = [];
  try { for (const n of fs.readdirSync(dir())) { const k = n.replace(/\.agedit$/, ""); if (k === n || !okKey(k)) continue; const j = readJ(path.join(dir(), n)); if (j && j.data) drafts.set(k, { key: k, file: String(j.file || ""), name: String(j.name || ""), draft: true }); } } catch {}
  if (crashed) for (const t of s.tabs || []) { if (!t) continue; const d = drafts.get(t.key); if (d) { l.push(d); drafts.delete(t.key); } else if (t.file && fs.existsSync(t.file)) l.push({ key: "", file: String(t.file), name: String(t.name || ""), draft: false }); }
  l = [...l, ...drafts.values()].slice(0, MAX);
  return l.length ? { crashed, list: l } : null;
}

exports.MAX = MAX; exports.all = open; exports.tell = tell; exports.go = go;
exports.of = (wc) => tabs.find((t) => t.wc === wc) || null;
exports.front = () => tabs.find((t) => t.id === front && !t.off) || open()[0] || null;
exports.withFile = (file, not) => open().find((t) => t !== not && same(t.now.file, file)) || null;
exports.shut = () => { shut = true; };          // the window is closing: a page going away keeps nothing more (its question was answered)
exports.end = () => { ending = true; write(); };          // a normal end: nothing to bring back but the drafts
/** A project file from Windows: its own tab if it's open already, the tab in front if that one is empty, else a new tab. */
exports.openFile = (file) => { const at = exports.withFile(file); if (at) return go(at); const T = exports.front(); if (T && T.now.empty && !T.want) T.wc.send("ed-open-file", file); else { try { add({ file }); } catch (e) { if (T) T.wc.send("ed-say", e.message); } } };

exports.attach = function (w, o) {
  app = o.app; preload = o.preload; page = o.page; onPage = o.onPage; win = w; if (o.names) names = o.names;
  before = readBefore(); const T = make(1, w.webContents, null); if (o.file) T.want = { file: o.file }; save();
  for (const ev of ["resize", "maximize", "unmaximize", "enter-full-screen", "leave-full-screen", "restore", "show"]) w.on(ev, fit);
  w.on("hide", () => tell("ed-keep"));          // to the tray: what isn't saved goes into the drafts now
  w.on("focus", () => { const t = exports.front(); if (t && t.view) t.wc.focus(); });
  // the shared parts know the window's own page only: the window switches in Settings and "a copy was made" reach the other tabs from here
  const run = w.webContents.executeJavaScript.bind(w.webContents), send = w.webContents.send.bind(w.webContents);
  w.webContents.executeJavaScript = (s, g) => { if (!trayPage && String(s).includes("__trayUi")) trayPage = s; return run(s, g); };
  w.webContents.send = (ch, ...a) => { send(ch, ...a); if (ch === "ag-backup-change") for (const t of tabs) if (t.view && !t.wc.isDestroyed()) t.wc.send(ch, ...a); };

  const h = (ch, fn) => ipcMain.handle(ch, async (e, ...a) => { const t = exports.of(e.sender); if (!t) return { ok: false, error: "not ready" }; try { return await fn(t, ...a); } catch (x) { return { ok: false, error: String((x && x.message) || x) }; } });
  /* a page is up: what it should open. One made for a project: that one; drawn anew (another language): what it had; the app's first page: what's left from last time is offered */
  h("ed-tab-ready", (t) => { const want = t.want || (t.now.empty ? null : t.now); t.want = null; tellTabs(); return { ok: true, open: want && { file: want.file || "", key: want.key || "", name: want.name || "", draft: want === t.now ? want.dirty : !!want.draft }, offer: t.id === 1 && before ? before : null }; });
  h("ed-tab-state", (t, n) => { if (t.off) return { ok: true }; n = n || {}; t.now = { file: String(n.file || ""), name: String(n.name || ""), key: okKey(n.key) ? n.key : "", dirty: !!n.dirty, empty: !!n.empty }; tellTabs(); save(); return { ok: true }; });
  h("ed-tab-new", () => { add(); return { ok: true }; });
  h("ed-tab-go", (_t, id, by) => { const l = open(), i = l.findIndex((x) => x.id === front); go(by ? l[(i + (by > 0 ? 1 : l.length - 1)) % l.length] : l.find((x) => x.id === id)); return { ok: true }; });
  h("ed-tab-shut", (_t, id) => { const x = open().find((y) => y.id === id); if (x) { if (x.now.dirty) go(x); x.wc.send("ed-shut"); } return { ok: true }; });
  h("ed-tab-gone", (t) => { gone(t); return { ok: true }; });
  /* what was open last time: brought back (the first one into this tab when it's empty), or its drafts thrown away */
  h("ed-tab-back", (t, yes) => {
    const b = before; before = null; if (!b) return { ok: true, open: null };
    if (!yes) { for (const x of b.list) if (x.draft) try { fs.unlinkSync(draftFile(x.key)); } catch {} save(); return { ok: true, open: null }; }
    let mine = null, left = 0;
    for (const x of b.list) {
      if (exports.withFile(x.file)) { if (!x.draft) continue; x.file = ""; }          // that file is open already: its draft comes back as a project not saved yet
      if (!mine && t.now.empty) { mine = x; continue; }
      try { add(x, true); } catch { left++; }
    }
    save(); return { ok: true, open: mine, left };
  });
  h("ed-draft-save", (t, json, key) => { if (t.off || shut) return { ok: false }; sure(draftFile(key), String(json)); save(); return { ok: true }; });
  h("ed-draft-load", (_t, key) => ({ ok: true, json: fs.readFileSync(draftFile(key), "utf8") }));
  h("ed-draft-clear", (_t, key) => { try { fs.unlinkSync(draftFile(key)); } catch {} return { ok: true }; });
};

/* Shared file: kept the same in every app that uses it (one source, copied out to each). */
/* "Where files are saved": the folder an app saves its files in, chosen in Settings, and the files already saved
 * moved along with it when it changes. The choice is kept in savedir.json beside the app's other data.
 *   const saveDir = require("./savedir").setup(() => path.join(app.getPath("downloads"), APP));
 *   saveDir()   -> the folder now in use (yours, or the default when none was chosen or it's gone)
 * The default, the same in every aGolden app: Documents\<the app's name> (the name is the last part of the folder the
 * app passes). The folder the app passes is where its files went before: if files are there and you never chose a
 * folder, that one stays in use (an update never moves your files by itself); Settings → Change… or Use the default.
 * Its row shows up in Settings under the tray switches (tray.js puts it there). An app that already has its own
 * folder setting uses only moveFiles(from, to, win) when that setting changes. */
const { app, dialog, shell, BrowserWindow } = require("electron");
const fs = require("fs"), path = require("path");

let def = () => path.join(app.getPath("documents"), app.getName()), chosen = "";
const file = () => path.join(app.getPath("userData"), "savedir.json");
function load() { try { const j = JSON.parse(fs.readFileSync(file(), "utf8")); chosen = typeof j.dir === "string" ? j.dir : ""; } catch { chosen = ""; } }
function save() { try { fs.mkdirSync(path.dirname(file()), { recursive: true }); fs.writeFileSync(file(), JSON.stringify({ dir: chosen })); } catch {} }
const usable = (d) => { try { return !!d && path.isAbsolute(d) && fs.statSync(d).isDirectory(); } catch { return false; } };
function dir() { return chosen && usable(chosen) ? chosen : def(); }

/* What's in a folder, counted (files only, in its sub-folders too). */
function count(d) {
  let n = 0, bytes = 0;
  const walk = (p) => { let list = []; try { list = fs.readdirSync(p, { withFileTypes: true }); } catch { return; }
    for (const e of list) { const q = path.join(p, e.name); if (e.isDirectory()) walk(q); else if (e.isFile()) { n++; try { bytes += fs.statSync(q).size; } catch {} } } };
  walk(d); return { n, bytes };
}
const free = (target) => { if (!fs.existsSync(target)) return target; const ext = path.extname(target), base = target.slice(0, target.length - ext.length); for (let i = 2; ; i++) { const t = `${base} (${i})${ext}`; if (!fs.existsSync(t)) return t; } };
function moveOne(from, to) {
  try { fs.renameSync(from, to); return; } catch (e) { if (e.code !== "EXDEV") throw e; }      // another drive: copy, then remove
  fs.cpSync(from, to, { recursive: true, errorOnExist: true, force: false, preserveTimestamps: true });
  fs.rmSync(from, { recursive: true, force: true });
}
/* Moves everything inside `from` into `to` (a name already taken there gets " (2)"). The old folder is removed if it
 * ends up empty. Returns { moved, failed: [names] }. */
function moveFiles(from, to) {
  const out = { moved: 0, failed: [], map: {} };       // map: each moved item's old path -> new path
  if (!from || !to || path.resolve(from).toLowerCase() === path.resolve(to).toLowerCase()) return out;
  if (path.resolve(to).toLowerCase().startsWith(path.resolve(from).toLowerCase() + path.sep)) { out.failed.push("(the new folder is inside the old one)"); return out; }
  let list = []; try { list = fs.readdirSync(from); } catch { return out; }
  fs.mkdirSync(to, { recursive: true });
  for (const name of list) {
    try { const dest = free(path.join(to, name)); moveOne(path.join(from, name), dest); out.map[path.join(from, name)] = dest; out.moved++; }
    catch (e) { out.failed.push(name); }
  }
  try { if (!fs.readdirSync(from).length) fs.rmdirSync(from); } catch {}
  return out;
}
/* Asks whether the files in the old folder come along, then moves them. */
const tr = (s, ...v) => { try { return require("./i18n-main").t(s, ...v); } catch { return s.replace(/\{(\d)\}/g, (m, n) => v[n - 1]); } };
async function offerMove(from, to, win) {
  const c = count(from);
  if (!c.n || path.resolve(from).toLowerCase() === path.resolve(to).toLowerCase()) return { moved: 0, failed: [] };
  const mb = c.bytes >= 1048576 ? " (" + (c.bytes / 1048576).toFixed(c.bytes >= 104857600 ? 0 : 1) + " MB)" : "";
  const r = await dialog.showMessageBox(win, { type: "question", noLink: true, defaultId: 0, cancelId: 1, title: tr("Move the files too?"),
    message: c.n > 1 ? tr("Move the {1} files already saved{2} to the new folder?", c.n, mb) : tr("Move the file already saved{1} to the new folder?", mb),
    detail: tr("From: {1}", from) + "\n" + tr("To: {1}", to) + "\n\n" + tr("Not moving them leaves them where they are; only new files go to the new folder."),
    buttons: [tr("Move them"), tr("Leave them where they are")] });
  if (r.response !== 0) return { moved: 0, failed: [], left: c.n };
  return moveFiles(from, to);
}

exports.setup = function (defaultDir) {
  const before = typeof defaultDir === "function" ? defaultDir : null;
  if (before) def = () => path.join(app.getPath("documents"), path.basename(before()));
  load();
  // updating from a version that saved into another folder by default: that folder stays in use while it has files
  if (!chosen && before) { try { const old = before(); if (old && path.resolve(old).toLowerCase() !== path.resolve(def()).toLowerCase() && usable(old)) {
    if (count(old).n) { chosen = old; save(); } else { try { fs.rmdirSync(old); } catch {} }      // an empty one left in Downloads goes away
  } } catch {} }
  // the row in Settings talks to this through the tray switches' channel (see tray.js)
  require("./tray").extend("folder", async (v, sender) => {
    const win = BrowserWindow.fromWebContents(sender) || null, now = dir();
    if (v === "pick") {
      const r = await dialog.showOpenDialog(win, { title: tr("Where should files be saved?"), defaultPath: now, buttonLabel: tr("Save files here"), properties: ["openDirectory", "createDirectory"] });
      if (r.canceled || !r.filePaths[0]) return { dir: now, custom: !!chosen };
      const to = r.filePaths[0], m = await offerMove(now, to, win);
      chosen = path.resolve(to).toLowerCase() === path.resolve(def()).toLowerCase() ? "" : to; save();
      return { dir: dir(), custom: !!chosen, moved: m.moved, failed: m.failed };
    }
    if (v === "reset") {
      if (!chosen) return { dir: now, custom: false };
      const m = await offerMove(now, def(), win);
      chosen = ""; save();
      return { dir: dir(), custom: false, moved: m.moved, failed: m.failed };
    }
    if (v === "open") { fs.mkdirSync(now, { recursive: true }); await shell.openPath(now); }
    return { dir: now, custom: !!chosen };
  });
  return dir;
};
/* After a move: the app's own list of saved files (history, downloads) points at the new place.
 * remap(items, "path", from, to, moved) changes item.path for each file now found under `to` (moved: what
 * offerMove / moveFiles answered, so a file that was renamed on the way, "x (2).png", is followed too). */
function remap(items, key, from, to, moved) {
  if (!Array.isArray(items) || !from || !to) return 0;
  const f = path.resolve(from), lf = f.toLowerCase() + path.sep; let n = 0;
  for (const it of items) {
    const p = it && typeof it[key] === "string" ? path.resolve(it[key]) : "";
    if (!p || !p.toLowerCase().startsWith(lf)) continue;
    const rel = p.slice(f.length + 1), top = rel.split(path.sep)[0], rest = rel.slice(top.length + 1);
    const nt = (moved && moved.map && moved.map[path.join(f, top)]) || path.join(to, top), q = rest ? path.join(nt, rest) : nt;
    if (fs.existsSync(q)) { it[key] = q; n++; }
  }
  return n;
}
exports.dir = dir;
exports.remap = remap;
exports.moveFiles = moveFiles;
exports.offerMove = offerMove;

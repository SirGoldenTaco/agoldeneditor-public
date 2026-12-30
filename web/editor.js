/* aGoldenEditor: the editing screen (media, monitor, clip settings, timeline).
 *
 * The project P is plain data: rows ("tracks", the first is the TOP row) holding clips. Everything on screen is drawn
 * from it, and every change goes through change(), which keeps the undo history and marks the project as unsaved.
 * export.js turns the same data into an export (ffmpeg on Windows, a live recording on a phone).
 */
const WIN = !!window.ed, DROID = !!window.AndroidNative;
// phone + tablet round (owner 12-19, pick B): the phone's width classes; text size zooms the page, and a page wider than the screen widens innerWidth, so the screen's width counts too
function eFit() { if (!DROID) return; const z = parseFloat(document.documentElement.style.zoom) || 1, w = Math.min(innerWidth, screen.width || innerWidth) / z, c = document.documentElement.classList; c.toggle("eP", w < 700); c.toggle("eN", w < 360); c.toggle("eT", w >= 700); }
eFit(); addEventListener("resize", eFit); setTimeout(eFit, 500); new MutationObserver(eFit).observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
if (WIN) $("winCard").hidden = false;      // Settings → Window: the tray and start switches (Windows and Linux)
const uid = () => Math.random().toString(36).slice(2, 10);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const tcode = (s) => { s = Math.max(0, s || 0); const m = Math.floor(s / 60); return m + ":" + (s - m * 60).toFixed(2).padStart(5, "0"); };
let toastT = 0;
function toast(msg, ms) { const t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, ms || 2600); }

/* ---- settings (all the switches live in the Settings tab) ---- */
const OPT = Object.assign({ snap: false, match: false, autosave: false, proxy: false, startQ: false, half: false, askSep: false, sep: false, loop: false, thumbs: false, waves: false, guides: false, ai: false }, store.get("ed-opt", {}));
[["sSnap", "snap"], ["sMatch", "match"], ["sAutosave", "autosave"], ["sProxy", "proxy"], ["sStartQ", "startQ"], ["sHalf", "half"], ["sAskSep", "askSep"], ["sSep", "sep"], ["sLoop", "loop"], ["sThumbs", "thumbs"], ["sWaves", "waves"], ["sGuides", "guides"], ["sAi", "ai"]].forEach(([id, k]) => {
  const e = $(id); e.checked = !!OPT[k]; e.onchange = () => { OPT[k] = e.checked; store.set("ed-opt", OPT); if (k === "half") sizeView(); if (k === "thumbs" || k === "waves") drawTimeline(); if (k === "guides") drawFrame(); if (k === "ai") aiShow(); };
});
$("keys").innerHTML = [["Space", "Play / pause"], ["S", "Split the clip under the playhead"], ["R", "Crop the picture"], ["Del", "Delete the clip"], ["Shift+Del", "Delete and close the gap"], ["Ctrl+D", "Duplicate"], ["Ctrl+Z / Ctrl+Y", "Undo / redo"], ["Ctrl+S", "Save the project"], ...(WIN ? [["Ctrl+T / Ctrl+W", "New tab / close the tab"], ["Ctrl+Tab", "Next tab (Shift: the one before)"]] : []), ["← / →", "One frame (Shift: one second)"], ["Home / End", "Start / end"], ["V / C", "Select tool / Razor tool"], ["+ / −", "Zoom the timeline"], ["M", "Mute the clip"], ["Shift+M", "Marker at the playhead (again: remove it)"], ["I / O", "Start / end of the range (Shift+X: forget it)"], ["Ctrl+C / X / V", "Copy / cut / paste the clip at the playhead"], ["F", "Freeze frame"], ["Ctrl / Shift + click", "Select several clips (they move and delete together)"], ["Ctrl+A", "Select every clip"], ["Alt + drag", "Slide what a clip shows, without moving it"], ["Drag on an empty row", "Select every clip the box touches"], ["Drag on the monitor", "Move the selected clip (mouse wheel: its size)"]]
  .map(([k, d]) => "<kbd>" + k + "</kbd><span>" + d + "</span>").join("");

/* ---- tabs: Edit | Export | Settings (Settings last, as in every aGolden app) ---- */
function agTab(t) {
  for (const b of $("agTabs").children) b.classList.toggle("on", b.dataset.t === t);
  $("tab-set").hidden = t !== "set"; $("edit").hidden = t !== "edit"; $("exp").hidden = t !== "exp";
  if (t !== "edit") pause(); else { sizeView(); drawTimeline(); }
  if (t === "exp" && window.expShown) expShown();
}
for (const b of $("agTabs").children) b.onclick = () => agTab(b.dataset.t);

/* ---- the project ---- */
const STILLS = new Map();         // id -> the picture of a freeze frame (kept in the project file)
const stillImg = new Map();
const MEDIA = new Map();          // id -> { id, name, kind, dur, w, h, fps, hasAudio, url, path, size, missing, thumb }
function blank() {
  return { v: 1, w: 1920, h: 1080, fps: 30, tracks: [
    { id: uid(), type: "video", name: "V2", clips: [] }, { id: uid(), type: "video", name: "V1", clips: [] },
    { id: uid(), type: "audio", name: "A1", clips: [] }, { id: uid(), type: "audio", name: "A2", clips: [] }] };
}
let P = blank(), projFile = "", projName = "Untitled", dirty = false, sel = null, tool = "sel";
let undo = [], redo = [];
const allClips = () => P.tracks.flatMap((t) => t.clips);
const clipById = (id) => allClips().find((c) => c.id === id);
const trackOf = (c) => P.tracks.find((t) => t.clips.includes(c));
const total = () => allClips().reduce((m, c) => Math.max(m, c.start + c.dur), 0);
/* The selection: "sel" is the clip whose settings are shown; "more" holds the others selected with it. A video and its
   sound added separately share a "link" id: picking one picks both, and they are moved, cut and trimmed together. */
let more = new Set();
const selIds = () => (sel ? [sel].concat([...more].filter((i) => i !== sel)) : []);
const selClips = () => selIds().map(clipById).filter(Boolean);
const partnerOf = (c) => (c && c.link ? allClips().find((o) => o !== c && o.link === c.link) : null);
function pick(id, add) {
  const c = clipById(id); if (!c) return; const p = partnerOf(c);
  if (!add) { sel = id; more = new Set(); if (p) more.add(p.id); return; }
  if (sel === id || more.has(id)) { more.delete(id); if (p) more.delete(p.id); if (sel === id || (p && sel === p.id)) { sel = [...more][0] || null; if (sel) more.delete(sel); } }
  else { if (!sel) sel = id; else more.add(id); if (p && p.id !== sel) more.add(p.id); }
}
/** After a cut or a copy more than two clips can carry the same link: each video is paired again with the sound that lines up with it. */
function fixLinks() {
  const g = {}; for (const c of allClips()) if (c.link) (g[c.link] = g[c.link] || []).push(c);
  for (const k in g) {
    const a = g[k]; if (a.length === 2 && (a[0].kind === "audio") !== (a[1].kind === "audio")) continue;
    const used = new Set();
    for (const c of a) { if (used.has(c)) continue; used.add(c); const p = a.find((o) => !used.has(o) && (o.kind === "audio") !== (c.kind === "audio") && Math.abs(o.start - c.start) < 0.02 && Math.abs(o.dur - c.dur) < 0.02); if (p) { used.add(p); c.link = p.link = uid(); } else delete c.link; }
  }
}
/* A dissolve: clip B with "xin" seconds fades in over the clip right before it (A), which keeps playing under it for that long. */
const adjPrev = (c, tr) => tr.clips.find((o) => o !== c && Math.abs(o.start + o.dur - c.start) < 0.5 / (P.fps || 30));
const adjNext = (c, tr) => tr.clips.find((o) => o !== c && Math.abs(c.start + c.dur - o.start) < 0.5 / (P.fps || 30));
const handleOf = (c) => (c.kind === "video" || c.kind === "audio" ? Math.max(0, (srcDur(c) - c.in) / (c.speed || 1) - c.dur) : Infinity);      // seconds of the file left after the clip's end
/* The transition into a clip (c.xt): "dissolve" (the default: it fades in over the clip before, which keeps playing under
   it), "slideR" / "slideL" (it slides in from the right or the left over the clip before), or "black" (the clip before
   fades to black in the last half of the time, this one comes up from black in the first half; nothing overlaps). */
const xtOf = (c) => (c.xt === "black" || c.xt === "slideR" || c.xt === "slideL" ? c.xt : "dissolve");
function extOf(c, tr) { const n = adjNext(c, tr); return n && n.xin > 0.01 && xtOf(n) !== "black" ? Math.min(n.xin, n.dur, handleOf(c)) : 0; }
function xinOf(c, tr) { const p = c.xin > 0.01 ? adjPrev(c, tr) : null; return p ? (xtOf(c) === "black" ? Math.min(c.xin, c.dur) : Math.min(c.xin, c.dur, handleOf(p))) : 0; }
/** Seconds at this clip's end that fade to black, because the clip after it comes in through black */
function boOf(c, tr) { const n = adjNext(c, tr); return n && n.xin > 0.01 && xtOf(n) === "black" ? Math.min(n.xin / 2, c.dur) : 0; }
/** How far a clip sliding in still is from its place, in frame widths (0 once it has arrived) */
function slideAt(c, t, tr) { const k = xtOf(c); if (k !== "slideR" && k !== "slideL") return 0; const x = xinOf(c, tr); if (x <= 0) return 0; const p = clamp((t - c.start) / x, 0, 1); return (k === "slideR" ? 1 : -1) * (1 - p * p * (3 - 2 * p)); }
const frame = () => 1 / (P.fps || 30);
const snapF = (t) => Math.round(t * P.fps) / P.fps;

function setDirty(v) { dirty = v; $("pname").textContent = projName; $("pname").classList.toggle("dirty", v); if (window.tabSay) tabSay(); }
/** Every edit goes through here: fn changes P; the state before it is kept for Undo. */
function change(fn, quiet) {
  undo.push(JSON.stringify(P)); if (undo.length > 120) undo.shift(); redo = [];
  fn(); fixLinks(); setDirty(true); if (!quiet) refresh();
}
function doUndo(back) {
  const from = back ? undo : redo, to = back ? redo : undo; if (!from.length) return;
  to.push(JSON.stringify(P)); P = JSON.parse(from.pop()); if (sel && !clipById(sel)) sel = null; more = new Set([...more].filter((i) => clipById(i))); setDirty(true); refresh();
}
function refresh() { drawTimeline(); drawInspector(); syncPlayers(true); drawFrame(); $("bUndo").disabled = !undo.length; $("bRedo").disabled = !redo.length; if (window.expChanged) expChanged(); }

/* ---- media ---- */
const fmtDur = (s) => (s >= 3600 ? Math.floor(s / 3600) + ":" + String(Math.floor(s / 60) % 60).padStart(2, "0") : Math.floor(s / 60)) + ":" + String(Math.floor(s) % 60).padStart(2, "0");
function mediaUrl(m) { return m.blobUrl || (WIN ? "agmedia://m/" + m.id + (m.useProxy ? "?proxy=1" : "") : ""); }
function addMedia(m) {                      // m from the app (Windows) or built from a picked File (phone / browser)
  if (m.error) { toast(m.name + ": " + (m.error === "missing" ? "the file isn't there any more" : m.error), 4500); return null; }
  const had = MEDIA.get(m.id); if (had) return had;
  MEDIA.set(m.id, m); drawBin(); probe(m); if (window.tabSay) tabSay();
  if (OPT.match && m.kind === "video" && m.w && m.h && !allClips().length && !P.sized) { P.sized = true; P.w = m.w; P.h = m.h; if (m.fps >= 10 && m.fps <= 240) P.fps = Math.round(m.fps * 100) / 100; sizeView(); drawInspector(); }
  return m;
}
/** Can the preview play it? If not (ProRes, some MKV, 10-bit...), Windows makes a lighter copy for editing; the export still uses the original. */
function probe(m) {
  if (m.kind === "image") { m.thumb = mediaUrl(m); drawBin(); return; }
  if (m.kind !== "video") return;
  const v = document.createElement("video"); v.crossOrigin = "anonymous"; v.muted = true; v.preload = "auto"; v.src = mediaUrl(m);
  let done = false;
  const bad = () => { if (done) return; done = true; v.removeAttribute("src"); v.load(); needProxy(m); };
  v.onerror = bad;
  v.onloadedmetadata = () => { if (!v.videoWidth) { bad(); return; } if (!m.dur && isFinite(v.duration)) m.dur = v.duration; if (!m.w) { m.w = v.videoWidth; m.h = v.videoHeight; } v.currentTime = Math.min(m.dur * 0.1 || 0, 3); };
  v.onseeked = () => { if (done) return; done = true; try { const c = document.createElement("canvas"); c.width = 128; c.height = 72; const x = c.getContext("2d"), f = Math.max(128 / v.videoWidth, 72 / v.videoHeight); x.drawImage(v, (128 - v.videoWidth * f) / 2, (72 - v.videoHeight * f) / 2, v.videoWidth * f, v.videoHeight * f); m.thumb = c.toDataURL("image/jpeg", 0.7); } catch (e) {} v.removeAttribute("src"); v.load(); drawBin(); };
  setTimeout(() => { if (!done && v.readyState < 1) bad(); }, 12000);
}
async function needProxy(m) {
  if (!WIN || m.useProxy || m.proxying) { if (!WIN) { m.cant = true; drawBin(); toast(m.name + " can't be played here. Convert it to MP4 (H.264) first.", 6000); } return; }
  if (!OPT.proxy) { m.cant = true; drawBin(); toast(m.name + " can't be previewed as it is. Turn on preview copies in Settings.", 6000); return; }
  m.proxying = 1; drawBin();
  const r = await window.ed.proxy(m.id);
  m.proxying = 0;
  if (r && r.ok) { m.useProxy = true; dropPlayers(); probe(m); syncPlayers(true); toast("Preview copy ready: " + m.name); } else { m.cant = true; toast((r && r.error) || "Couldn't make a preview copy.", 5000); }
  drawBin();
}
if (WIN) window.ed.onProxy((id, pct) => { const m = MEDIA.get(id); if (m) { m.proxying = Math.max(1, pct); drawBin(); } });

/** Before something that needs ffmpeg starts (on a computer): is it here? If not, the pop-up (Go to Settings → Tools /
    Not now) and nothing starts. */
async function needsFf(feature) {
  if (!WIN || !window.native || !window.native.ffStatus) return true;
  let s = null; try { s = await window.native.ffStatus(); } catch (e) { return true; }
  if (!s || s.path) return true;
  if (window.agNeedTool) await window.agNeedTool(feature, "ffmpeg", "ffmpeg"); else toast("Needs ffmpeg: Settings → Tools.", 7000);
  return false;
}
window.needsFf = needsFf;
window.agGoSettings = () => agTab("set");         // the pop-up's "Go to Settings → Tools"
async function importMedia() {
  if (WIN && !(await needsFf("Adding videos, pictures and sound"))) return;
  if (WIN) { const list = await window.ed.importMedia(); (list || []).forEach(addMedia); relink(); return; }
  $("pick").click();
}
$("pick").onchange = (e) => { addFiles([...e.target.files]); e.target.value = ""; };
async function addFiles(files) {
  if (WIN) { const paths = files.map((f) => window.ed.pathOf(f)).filter(Boolean); if (paths.length && !(await needsFf("Adding videos, pictures and sound"))) return; if (paths.length) window.ed.addPaths(paths).then((l) => { (l || []).forEach(addMedia); relink(); }); return; }
  for (const f of files) {
    const kind = /^video\//.test(f.type) || /\.(mp4|mov|mkv|webm|m4v)$/i.test(f.name) ? "video" : /^audio\//.test(f.type) || /\.(mp3|wav|m4a|flac|ogg|opus)$/i.test(f.name) ? "audio" : /^image\//.test(f.type) ? "image" : "";
    if (!kind) { toast(f.name + " isn't a video, picture or sound file."); continue; }
    const m = { id: uid(), name: f.name, kind, size: f.size, dur: 0, w: 0, h: 0, fps: 0, hasAudio: kind !== "image", blobUrl: URL.createObjectURL(f), file: f };
    if (kind === "image") { const i = new Image(); i.onload = () => { m.w = i.naturalWidth; m.h = i.naturalHeight; addMedia(m); relink(); }; i.onerror = () => toast(f.name + " can't be opened."); i.src = m.blobUrl; }
    else { const a = document.createElement(kind); a.preload = "metadata"; a.onloadedmetadata = () => { m.dur = isFinite(a.duration) ? a.duration : 0; if (kind === "video") { m.w = a.videoWidth; m.h = a.videoHeight; } addMedia(m); relink(); }; a.onerror = () => toast(f.name + " can't be played here."); a.src = m.blobUrl; }
  }
}
/** Clips whose file was missing when the project was opened find it again once a file with the same name is added. */
function relink() {
  let n = 0;
  for (const c of allClips()) { if (c.kind === "text" || c.kind === "still" || MEDIA.has(c.media)) continue; const m = [...MEDIA.values()].find((x) => x.name === c.name && (!c.msize || !x.size || c.msize === x.size)); if (m) { c.media = m.id; n++; } }
  if (n) { refresh(); toast(n + " clip" + (n > 1 ? "s" : "") + " found their file again"); }
}
function drawBin() {
  const box = $("binList"); box.textContent = "";
  if (!MEDIA.size) { box.appendChild(el("div", "empty", "Add videos, pictures and sound" + (DROID ? "." : ", or drop them here."))); return; }
  const bq = ($("binQ").value || "").trim().toLowerCase(); let shown = 0;
  for (const m of MEDIA.values()) {
    if (bq && !String(m.name).toLowerCase().includes(bq)) continue; shown++;
    const r = el("div", "mi" + (m.cant ? " missing" : "")), th = el("div", "th", m.thumb ? "" : m.kind === "audio" ? "SOUND" : m.kind === "image" ? "PIC" : "VIDEO"), nm = el("div", "nm");
    if (m.thumb) th.style.backgroundImage = 'url("' + m.thumb + '")';
    nm.appendChild(el("div", "t", m.name));
    nm.appendChild(el("div", "s", m.proxying ? "Making a preview copy… " + m.proxying + "%" : m.cant ? "Can't be previewed" : (m.kind === "image" ? "Picture" : fmtDur(m.dur)) + (m.w ? " · " + m.w + "×" + m.h : "") + (m.useProxy ? " · preview copy" : "")));
    const add = el("button", "ghost", "+"); add.title = "Add at the playhead"; add.onclick = (e) => { e.stopPropagation(); addClipFromMedia(m, T, null); };
    r.title = m.name + (m.path ? "\n" + m.path : "") + "\nDrag onto the timeline, or press +"; r.draggable = true;
    r.ondragstart = (e) => { e.dataTransfer.setData("text/agmedia", m.id); e.dataTransfer.effectAllowed = "copy"; dragMedia = m; };
    r.ondragend = () => { dragMedia = null; document.querySelectorAll(".lane.over").forEach((l) => l.classList.remove("over")); };
    r.ondblclick = () => addClipFromMedia(m, T, null);
    r.appendChild(th); r.appendChild(nm); r.appendChild(add); box.appendChild(r);
  }
  if (!shown) box.appendChild(el("div", "empty", "Nothing in Media matches."));
}
$("binQ").oninput = drawBin;
$("binList").addEventListener("wheel", (e) => { const b = $("binList"); if (!e.deltaY || b.scrollWidth <= b.clientWidth) return; b.scrollLeft += e.deltaY; e.preventDefault(); }, { passive: false });
/* the clip's (or the project's) settings: a box that opens over the video from the button on it, on a computer */
function inspOpen(on) { document.body.classList.toggle("insp-open", !!on); store.set("ed-insp", !!on); }
$("inspBtn").onclick = () => inspOpen(true); $("inspX").onclick = () => inspOpen(false);
if (store.get("ed-insp", false)) inspOpen(true);
/* on a computer the ✨ bar sits in the same row as New / Open / Save, so the video gets that row's height */
function placeAi() { const wide = innerWidth / (parseFloat(document.documentElement.style.zoom) || 1) > 860, bar = $("aiBar"), row = $("edBar"), inRow = bar.parentNode === row; if (wide && !inRow) { row.insertBefore(bar, $("bUndo")); bar.classList.add("inrow"); } else if (!wide && inRow) { row.after(bar); bar.classList.remove("inrow"); } }
addEventListener("resize", placeAi);
try { new MutationObserver(() => { $("inspBtn").textContent = $("inspTitle").textContent + " ▸"; }).observe($("inspTitle"), { childList: true, characterData: true, subtree: true }); } catch (e) {}
let dragMedia = null;

/* ---- clips ---- */
const DEF = { speed: 1, vol: 1, mute: false, opacity: 1, x: 0, y: 0, scale: 1, rot: 0, fadeIn: 0, fadeOut: 0, bright: 1, contrast: 1, sat: 1, cl: 0, cr: 0, ct: 0, cb: 0, flipH: false, flipV: false, hue: 0, blur: 0, bgBlur: false, cm: false };      // cl..cb: the crop, as shares of the source cut off the left, right, top, bottom
const isVisual = (c) => c.kind !== "audio";
const srcDur = (c) => { const m = MEDIA.get(c.media); return c.kind === "video" || c.kind === "audio" ? (m && m.dur) || Infinity : Infinity; };
function overlaps(tr, c, start, dur) { return tr.clips.some((o) => o !== c && start < o.start + o.dur - 1e-4 && start + dur > o.start + 1e-4); }
/** The first free spot for a clip of this length on the row, at or after "start" */
function freeSpot(tr, c, start, dur) {
  let s = Math.max(0, start);
  for (let i = 0; i < 400 && overlaps(tr, c, s, dur); i++) { const hit = tr.clips.filter((o) => o !== c && s < o.start + o.dur - 1e-4 && s + dur > o.start + 1e-4).reduce((m, o) => Math.max(m, o.start + o.dur), 0); s = hit; }
  return s;
}
/** A video that has sound: together in one clip, or the picture and the sound as two clips (asked, unless Settings says otherwise). */
function askSeparate(m) {
  return new Promise((done) => {
    const d = el("dialog"); d.style.cssText = "background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:18px;max-width:460px";
    d.appendChild(el("b", "", "Add \u201c" + m.name + "\u201d how?"));
    const p = el("div", "", "Separately puts the picture on a video row and the sound on a sound row, so each can be cut, moved and faded on its own."); p.style.cssText = "font-size:13.5px;color:var(--dim);margin:8px 0 12px"; d.appendChild(p);
    const lb = el("label"), cb = el("input"); cb.type = "checkbox"; lb.style.cssText = "display:flex;gap:8px;align-items:center;font-size:13.5px;margin-bottom:12px"; lb.appendChild(cb); lb.appendChild(document.createTextNode("Don't ask again (change it in Settings)")); d.appendChild(lb);
    const row = el("div", "ibtns"), mk = (t, cls, v) => { const b = el("button", cls + " small", t); b.onclick = () => { if (cb.checked && v !== null) { OPT.askSep = false; OPT.sep = v; store.set("ed-opt", OPT); $("sAskSep").checked = false; $("sSep").checked = v; } d.close(); d.remove(); done(v); }; row.appendChild(b); };
    mk("Video and sound separately", "", true); mk("Together, as one clip", "ghost", false); mk("Cancel", "ghost", null);
    d.addEventListener("cancel", () => { d.remove(); done(null); });
    d.appendChild(row); document.body.appendChild(d); d.showModal();
  });
}
async function addClipFromMedia(m, at, tr) {
  if (m.cant && m.kind === "video") { toast("That file can't be previewed, so it can't be edited here."); return; }
  if (m.kind === "video" && m.hasAudio) {
    const sep = OPT.askSep ? await askSeparate(m) : !!OPT.sep; if (sep === null) return;
    if (sep) {
      const vt = tr && tr.type === "video" ? tr : P.tracks.filter((t) => t.type === "video").sort((a, b) => (overlaps(a, null, at, 0.01) ? 1 : 0) - (overlaps(b, null, at, 0.01) ? 1 : 0) || P.tracks.indexOf(b) - P.tracks.indexOf(a))[0]; if (!vt) return;
      const dur = Math.max(frame(), m.dur || 5), v = Object.assign({ id: uid(), media: m.id, kind: "video", name: m.name, msize: m.size || 0, start: 0, in: 0, dur }, DEF, { mute: true }), a = Object.assign({}, v, { id: uid(), kind: "audio", mute: false }); v.link = a.link = uid();
      change(() => {
        v.start = snapF(freeSpot(vt, v, at, dur)); vt.clips.push(v);
        let atr = P.tracks.find((t) => t.type === "audio" && !overlaps(t, null, v.start, dur));      // a sound row that is free at that spot, or a new one: the two stay lined up
        if (!atr) { atr = { id: uid(), type: "audio", name: "A" + (P.tracks.filter((t) => t.type === "audio").length + 1), clips: [] }; P.tracks.push(atr); }
        a.start = v.start; atr.clips.push(a); sel = v.id;
      });
 return;
    }
  }
  const type = m.kind === "audio" ? "audio" : "video";
  if (tr && tr.locked) tr = null;
  if (!tr || tr.type !== type) tr = P.tracks.filter((t) => t.type === type && !t.locked).sort((a, b) => (overlaps(a, null, at, 0.01) ? 1 : 0) - (overlaps(b, null, at, 0.01) ? 1 : 0) || (type === "video" ? P.tracks.indexOf(b) - P.tracks.indexOf(a) : P.tracks.indexOf(a) - P.tracks.indexOf(b)))[0];
  if (!tr) { toast("Every " + (type === "audio" ? "sound" : "video") + " row is locked"); return; }
  const dur = m.kind === "image" ? 5 : Math.max(frame(), m.dur || 5);
  const c = Object.assign({ id: uid(), media: m.id, kind: m.kind, name: m.name, msize: m.size || 0, start: 0, in: 0, dur }, DEF);
  change(() => { c.start = snapF(freeSpot(tr, c, at, dur)); tr.clips.push(c); sel = c.id; });

}
function addText() {
  const tr = P.tracks.find((t) => t.type === "video"); if (!tr) return;
  const c = Object.assign({ id: uid(), kind: "text", name: "Text", start: 0, in: 0, dur: 4, text: "Your text", size: 9, color: "#ffffff", bg: "", bold: true, font: "Segoe UI" }, DEF);
  change(() => { c.start = snapF(freeSpot(tr, c, T, c.dur)); tr.clips.push(c); sel = c.id; });
}
function addSolid() {
  const tr = P.tracks.filter((t) => t.type === "video").pop(); if (!tr) return;
  const c = Object.assign({ id: uid(), kind: "text", name: "Colour", start: 0, in: 0, dur: 5, text: "", solid: "#000000" }, DEF);
  change(() => { c.start = snapF(freeSpot(tr, c, T, c.dur)); tr.clips.push(c); sel = c.id; });
}
/** Holds the picture under the playhead: the clip is cut there and a 2-second still of that frame is put in between. */
function freezeFrame() {
  const c = (sel && clipById(sel)) || allClips().find((o) => o.kind === "video" && T > o.start && T < o.start + o.dur), p = c && players.get(c.id);
  if (!c || c.kind !== "video" || !p || !(T >= c.start && T < c.start + c.dur) || !p.el.videoWidth) { toast("Put the playhead on a video clip first"); return; }
  const cv = document.createElement("canvas"); cv.width = p.el.videoWidth; cv.height = p.el.videoHeight;
  try { cv.getContext("2d").drawImage(p.el, 0, 0); } catch (e) { toast("Couldn't take the frame"); return; }
  const id = uid(), t = snapF(T), hold = 2; STILLS.set(id, cv.toDataURL("image/jpeg", 0.95));
  change(() => {
    const tr = trackOf(c), still = Object.assign(JSON.parse(JSON.stringify(c)), { id: uid(), kind: "still", still: id, name: "Freeze frame", start: t, in: 0, dur: hold, speed: 1, fadeIn: 0, fadeOut: 0, mute: true });
    // a sound clip made from the same video (added "separately") is cut and moved along too, so picture and sound stay together
    const partner = allClips().find((o) => o.kind === "audio" && o.media === c.media && t > o.start && t < o.start + o.dur && Math.abs((o.start - o.in / o.speed) - (c.start - c.in / c.speed)) < 0.02), ptr = partner && trackOf(partner);
    if (c.cm) stopCrop(still, cropAt(c, t));
    delete still.media; splitAt(c, t);
    tr.clips.forEach((o) => { if (o.start >= t - 1e-4) o.start = snapF(o.start + hold); });          // everything after makes room
    if (partner && splitAt(partner, t)) ptr.clips.forEach((o) => { if (o.start >= t - 1e-4) o.start = snapF(o.start + hold); });
    tr.clips.push(still); sel = still.id;
  });
  toast("Freeze frame added (2 seconds: drag its edge to change)");
}
/** Cuts the quiet stretches out of a clip (and of the clip linked to it) and closes the gaps: handy for talking and gameplay. */
/** The stretches of a clip's file worth keeping: "quiet" is how loud counts as silence (a share of the clip's loudest
    moment), "least" how long a silence has to last to be cut (seconds), "pad" what is kept around each sound. */
function silenceSegs(c, m, o) {
  const R = 25, pk = m.peaks, a0 = c.in, a1 = Math.min(c.in + c.dur * c.speed, pk.length / R), i0 = Math.floor(a0 * R), i1 = Math.ceil(a1 * R);
  let top = 0; for (let i = i0; i < i1; i++) if (pk[i] > top) top = pk[i];
  const thr = Math.max(2, top * o.quiet), minQuiet = Math.max(1, o.least * R), pad = o.pad, keep = []; let s0 = -1, quiet = 0;
  // loud stretches, with the quiet ones between them only counted once they last long enough
  for (let i = i0; i <= i1; i++) {
    const loud = i < i1 && pk[i] >= thr;
    if (loud) { if (s0 < 0) s0 = i; quiet = 0; }
    else if (s0 >= 0 && (++quiet >= minQuiet || i === i1)) { keep.push([Math.max(a0, s0 / R - pad), Math.min(a1, (i - quiet + 1) / R + pad)]); s0 = -1; quiet = 0; }
  }
  const segs = []; for (const k of keep) { const l = segs[segs.length - 1]; if (l && k[0] <= l[1] + 0.02) l[1] = Math.max(l[1], k[1]); else if (k[1] - k[0] > 0.08) segs.push(k.slice()); }
  const kept = segs.reduce((t, k) => t + (k[1] - k[0]), 0);
  return { segs, a0, a1, cut: (a1 - a0) - kept, thr };
}
/* Remove silences: a box first shows what would be cut (the clip's sound with the quiet parts shaded, how many and how
   long), with three settings to try; nothing changes until Remove them is pressed. */
function removeSilences(c) {
  const m = MEDIA.get(c.media); if (!m || (c.kind !== "audio" && c.kind !== "video")) return;
  if (!m.peaks) { loadPeaks(m); toast("Reading the sound… press Remove silences again in a moment"); return; }
  if (!m.peaks.length) { toast("The sound of this file couldn't be read"); return; }
  const O = Object.assign({ quiet: 0.06, least: 0.5, pad: 0.12 }, store.get("ed-sil", {}));
  const d = el("dialog"); d.style.cssText = "background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:18px;width:min(720px,94%)";
  d.appendChild(el("b", "", "Remove silences: " + c.name));
  const cv = el("canvas"); cv.width = 680; cv.height = 90; cv.style.cssText = "width:100%;height:90px;display:block;margin:10px 0 6px;background:#0c0d10;border-radius:8px"; d.appendChild(cv);
  const sum = el("div"); sum.style.cssText = "font-size:13.5px;margin-bottom:10px;min-height:20px"; d.appendChild(sum);
  let res = null;
  const draw = () => {
    res = silenceSegs(c, m, O); const x = cv.getContext("2d"), W = cv.width, H = cv.height, span = Math.max(0.01, res.a1 - res.a0); x.clearRect(0, 0, W, H);
    x.fillStyle = "rgba(240,90,80,.28)"; x.fillRect(0, 0, W, H);                                   // everything is "cut"…
    x.fillStyle = "#0c0d10"; for (const k of res.segs) x.fillRect((k[0] - res.a0) / span * W, 0, Math.max(1, (k[1] - k[0]) / span * W), H);      // …except what is kept
    x.fillStyle = "rgba(255,255,255,.7)"; for (let i = 0; i < W; i++) { const j = Math.floor((res.a0 + (i / W) * span) * 25), v = (m.peaks[j] || 0) / 255, bh = Math.max(1, v * H); x.fillRect(i, (H - bh) / 2, 1, bh); }
    x.fillStyle = "#e3b341"; const ty = res.thr / 255 * H / 2; x.fillRect(0, H / 2 - ty, W, 1); x.fillRect(0, H / 2 + ty, W, 1);
    const n = res.segs.length ? res.segs.length - 1 + (res.segs[0][0] > res.a0 + 0.2 ? 1 : 0) + (res.segs[res.segs.length - 1][1] < res.a1 - 0.2 ? 1 : 0) : 0;
    sum.textContent = !res.segs.length ? "With these settings the whole clip counts as silence." : res.cut < 0.3 ? "No silence to cut with these settings." : n + " quiet part" + (n === 1 ? "" : "s") + " (in red) would go: " + (res.cut / c.speed).toFixed(1) + " s shorter, " + Math.round(100 * res.cut / span) + "% of the clip.";
    go.disabled = !res.segs.length || res.cut < 0.3;
  };
  const row = (label, min, max, step, key, show) => { const r = el("div", "fld"); r.style.gridTemplateColumns = "190px 1fr 70px"; r.appendChild(el("span", "", label)); const i = el("input"); i.type = "range"; i.min = min; i.max = max; i.step = step; i.value = O[key]; const v = el("span", "", show(O[key])); i.oninput = () => { O[key] = +i.value; v.textContent = show(O[key]); draw(); }; r.appendChild(i); r.appendChild(v); d.appendChild(r); };
  const go = el("button", "small", "Remove them"); go.type = "button";
  row("Counts as silence below", 0.01, 0.3, 0.01, "quiet", (v) => Math.round(v * 100) + "% of the loudest");
  row("Only silences longer than", 0.2, 3, 0.1, "least", (v) => v.toFixed(1) + " s");
  row("Keep around each sound", 0, 0.5, 0.02, "pad", (v) => v.toFixed(2) + " s");
  const note = el("div", "", "The gold lines show where silence starts. What comes after the clip on its row moves up; other rows are left alone."); note.style.cssText = "font-size:12.5px;color:var(--dim);margin:4px 0 12px"; d.appendChild(note);
  const bt = el("div", "ibtns"), no = el("button", "ghost small", "Cancel"); no.type = "button"; bt.appendChild(go); bt.appendChild(no); d.appendChild(bt);
  no.onclick = () => { d.close(); d.remove(); };
  go.onclick = () => { store.set("ed-sil", O); d.close(); d.remove(); if (res && res.segs.length && res.cut >= 0.3) cutSilences(c, res); };
  d.addEventListener("cancel", () => d.remove());
  document.body.appendChild(d); d.showModal(); draw();
}
function cutSilences(c, res) {
  const segs = res.segs, a0 = res.a0, a1 = res.a1, cut = res.cut;
  const p = partnerOf(c), pal = p && Math.abs(p.start - c.start) < 0.02 && Math.abs(p.dur - c.dur) < 0.02 && Math.abs(p.in - c.in) < 0.02 ? p : null;
  change(() => {
    for (const o of pal ? [c, pal] : [c]) {
      const tr = trackOf(o), end = o.start + o.dur; let at = o.start;
      const parts = segs.map((k, n) => { const q = Object.assign(JSON.parse(JSON.stringify(o)), { id: uid(), in: k[0], dur: snapF((k[1] - k[0]) / o.speed), start: snapF(at), xin: 0, fadeIn: n ? 0 : o.fadeIn, fadeOut: n === segs.length - 1 ? o.fadeOut : 0, link: o.link ? o.link + "-" + n : undefined }, cropPiece(o, clamp((k[0] - o.in) / (o.dur * o.speed), 0, 1), clamp((k[1] - o.in) / (o.dur * o.speed), 0, 1))); at = q.start + q.dur; return q; });
      tr.clips = tr.clips.filter((x) => x !== o).concat(parts);
      tr.clips.forEach((x) => { if (!parts.includes(x) && x.start >= end - 1e-4) x.start = snapF(x.start - (end - at)); });          // what came after moves up
    }
    sel = null; more = new Set();
  });
  toast("Removed " + (segs.length - 1 + (segs[0][0] > a0 + 0.2 ? 1 : 0) + (segs[segs.length - 1][1] < a1 - 0.2 ? 1 : 0)) + " quiet part(s): " + (cut / c.speed).toFixed(1) + " s shorter", 4500);

}
function closeGaps() {
  const c = sel && clipById(sel), rows2 = c ? [trackOf(c)] : P.tracks.filter((tr) => !tr.locked);
  change(() => rows2.forEach((tr) => { let at = 0; tr.clips.slice().sort((a, b) => a.start - b.start).forEach((o) => { o.start = snapF(at); at = o.start + o.dur; }); }));
}
let clipboard = null;
function copySel(cut) { const c = sel && clipById(sel); if (!c) return; clipboard = JSON.stringify(c); if (cut) delSel(false); toast(cut ? "Cut" : "Copied"); }
function pasteClip() {
  if (!clipboard) return; const b = JSON.parse(clipboard); b.id = uid();
  const type = b.kind === "audio" ? "audio" : "video", tr = P.tracks.filter((t) => t.type === type).sort((x, y) => (overlaps(x, null, T, b.dur) ? 1 : 0) - (overlaps(y, null, T, b.dur) ? 1 : 0))[0]; if (!tr) return;
  change(() => { b.start = snapF(freeSpot(tr, b, T, b.dur)); tr.clips.push(b); sel = b.id; });
}
function toggleMarker() { const t = snapF(T); change(() => { P.markers = P.markers || []; const i = P.markers.findIndex((m) => Math.abs(m - t) < frame() / 2); if (i >= 0) P.markers.splice(i, 1); else { P.markers.push(t); P.markers.sort((a, b) => a - b); } }); }
function setRange(which) { change(() => { const t = snapF(T); if (which === "in") { P.inPt = t; if (!(P.outPt > t)) P.outPt = Math.max(total(), t + 1); } else if (which === "out") { P.outPt = t; if (!(P.inPt < t)) P.inPt = 0; } else { P.inPt = 0; P.outPt = 0; } }); }
function saveFrame() {
  plainFrame = true; drawFrame(); plainFrame = false;          // without the selection outline and the guides
  view.toBlob((b) => { if (!b) return; const a = el("a"); a.href = URL.createObjectURL(b); a.download = (projName || "frame") + " " + tcode(T).replace(/[:.]/g, "-") + ".png"; document.body.appendChild(a); a.click(); a.remove(); }, "image/png");
  drawFrame();
}
function splitAt(c, t) {
  if (!c || t <= c.start + frame() / 2 || t >= c.start + c.dur - frame() / 2) return false;
  const tr = trackOf(c), left = t - c.start, b = JSON.parse(JSON.stringify(c));
  { const f = left / c.dur; Object.assign(b, cropPiece(c, f, 1)); Object.assign(c, cropPiece(c, 0, f)); }
  b.id = uid(); b.start = t; b.dur = c.dur - left; b.in = c.in + left * (c.kind === "video" || c.kind === "audio" ? c.speed : 0); b.fadeIn = 0;
  c.dur = left; c.fadeOut = 0; tr.clips.push(b); return true;
}
function splitHere() {
  const t = snapF(T), under = (c) => t > c.start && t < c.start + c.dur, picked = selClips().filter(under), hit = picked.length ? picked : P.tracks.filter((tr) => !tr.locked).flatMap((tr) => tr.clips).filter(under);
  if (!hit.length) { toast("Put the playhead over a clip first"); return; }
  change(() => hit.forEach((c) => splitAt(c, t)));
}
function delSel(ripple) {
  const list = selClips().sort((a, b) => b.start - a.start); if (!list.length) return;          // latest first, so closing a gap doesn't move the ones still to go
  change(() => { for (const c of list) { const tr = trackOf(c); tr.clips = tr.clips.filter((o) => o !== c); if (ripple) tr.clips.forEach((o) => { if (o.start >= c.start + c.dur - 1e-4) o.start = snapF(o.start - c.dur); }); } sel = null; more = new Set(); });
}
function dupSel() {
  const c = sel && clipById(sel); if (!c) return;
  change(() => { const tr = trackOf(c), b = JSON.parse(JSON.stringify(c)); b.id = uid(); b.start = snapF(freeSpot(tr, b, c.start + c.dur, c.dur)); tr.clips.push(b); sel = b.id; });
}
function detachSound() {
  const c = sel && clipById(sel), m = c && MEDIA.get(c.media);
  if (!c || c.kind !== "video" || !m || !m.hasAudio) { toast("Pick a video clip that has sound"); return; }
  const tr = P.tracks.filter((t) => t.type === "audio").find((t) => !overlaps(t, null, c.start, c.dur)) || P.tracks.find((t) => t.type === "audio");
  if (!tr) return;
  change(() => { const a = Object.assign(JSON.parse(JSON.stringify(c)), { id: uid(), kind: "audio", mute: false }); a.start = freeSpot(tr, a, c.start, c.dur); tr.clips.push(a); c.mute = true; if (Math.abs(a.start - c.start) < 0.02) c.link = a.link = uid(); });
  toast("The sound is now its own clip on " + tr.name);
}
function addTrack(type) {
  change(() => { const n = P.tracks.filter((t) => t.type === type).length + 1, tr = { id: uid(), type, name: (type === "video" ? "V" : "A") + n, clips: [] }; if (type === "video") P.tracks.unshift(tr); else P.tracks.push(tr); });
}

/* ---- the monitor: every frame is drawn from the project, the same way the export builds it ---- */
const view = $("view"), ctx = view.getContext("2d");
let T = 0, playing = false, playFrom = 0, playAt = 0, recording = false;
function sizeView() { const k = OPT.half ? 0.5 : 1, w = Math.max(2, Math.round(P.w * k)), h = Math.max(2, Math.round(P.h * k)); if (recording) return; if (view.width !== w || view.height !== h) { view.width = w; view.height = h; } drawFrame(); }
const players = new Map();        // clip id -> { el, kind, gain, src }
let AC = null, master = null, recDest = null;
// Preview volume: how loud the monitor plays on this device only. Never part of the project or of an export.
let PVOL = 1; try { const v = parseFloat(localStorage.getItem("ed-preview-vol")); if (v >= 0 && v <= 1) PVOL = v; } catch (e) {}
function setPreviewVol(v, keep) { PVOL = clamp(v, 0, 1); if (master) master.gain.value = PVOL; if (keep) { try { localStorage.setItem("ed-preview-vol", String(PVOL)); } catch (e) {} }
  const i = $("pVol"), n = $("pVolN"); if (i && +i.value !== Math.round(PVOL * 100)) i.value = Math.round(PVOL * 100); if (n) n.textContent = Math.round(PVOL * 100) + "%"; }
function audioCtx() {
  if (AC) return AC;
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); master = AC.createGain(); master.gain.value = PVOL; master.connect(AC.destination); } catch (e) { AC = null; }
  return AC;
}
function playerFor(c) {
  let p = players.get(c.id); const m = MEDIA.get(c.media);
  if (!m) return null;
  const url = mediaUrl(m);
  if (p && p.url === url) return p;
  if (p) dropPlayer(c.id);
  if (c.kind === "image") { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => drawFrame(); i.src = url; p = { el: i, kind: "image", url }; }
  else {
    const e = document.createElement(c.kind === "audio" ? "audio" : "video"); e.crossOrigin = "anonymous"; e.preload = "auto"; e.playsInline = true; e.src = url;
    e.onseeked = () => { if (!playing) drawFrame(); }; e.onloadeddata = () => { if (!playing) drawFrame(); };
    e.onerror = () => { if (c.kind === "video" && !m.useProxy) needProxy(m); };
    p = { el: e, kind: c.kind, url, gain: null };
    const ac = AC;          // sound goes through a volume node, so a clip can be louder than 100% and fades are exact
    if (ac) { try { p.src = ac.createMediaElementSource(e); p.gain = ac.createGain(); p.src.connect(p.gain); p.gain.connect(master); } catch (err) { p.gain = null; } }
  }
  players.set(c.id, p); return p;
}
function dropPlayer(id) { const p = players.get(id); if (!p) return; if (p.kind !== "image") { try { p.el.pause(); p.el.removeAttribute("src"); p.el.load(); if (p.gain) p.gain.disconnect(); if (p.src) p.src.disconnect(); } catch (e) {} } players.delete(id); }
function dropPlayers() { for (const id of [...players.keys()]) dropPlayer(id); }
/** How much of the clip shows (or sounds) at time t: its fades, and a dissolve with its neighbours. */
function fadeAt(c, t, tr, sound) {
  const l = t - c.start, r = c.start + c.dur - t, x = tr ? xinOf(c, tr) : 0, e = tr ? extOf(c, tr) : 0; let f = 1;
  const k = xtOf(c), xf = k === "black" ? x / 2 : k === "dissolve" || sound ? x : 0;          // a slide brings the picture in whole; its sound still crosses over
  const fi = Math.max(c.fadeIn || 0, xf); if (fi > 0.01) f = Math.min(f, clamp(l / fi, 0, 1));
  if (e > 0) { if (sound && r < 0) f = Math.min(f, clamp(1 + r / e, 0, 1)); }          // under the next clip the picture stays whole; the sound fades away
  else { const fo = Math.max(c.fadeOut || 0, tr ? boOf(c, tr) : 0); if (fo > 0.01) f = Math.min(f, clamp(r / fo, 0, 1)); }
  return f;
}
const srcTime = (c, t) => (c.rev ? c.in + (c.dur - (t - c.start)) * (c.speed || 1) : c.in + (t - c.start) * (c.speed || 1));          // c.rev: the clip plays backwards
/** Keeps a player for every clip at or just ahead of the playhead, at the right spot, and lets go of the others. */
function syncPlayers(force) {
  if (window.tabAway) return;          // another tab is in front (tabs.js): nothing plays or loads here until this one is back
  const keep = new Set();
  for (const tr of P.tracks) for (const c of tr.clips) {
    if (c.kind === "text" || c.kind === "still") continue;
    const active = T >= c.start - 1e-4 && T < c.start + c.dur + extOf(c, tr), near = active || (c.start > T && c.start - T < 2.5);
    if (!near) continue;
    const p = playerFor(c); if (!p) continue; keep.add(c.id);
    if (p.kind === "image") continue;
    const e = p.el, want = clamp(srcTime(c, Math.max(T, c.start)), 0, Math.max(0, (e.duration || 1e9) - 0.02)), silent = c.mute || tr.muted || (tr.type === "video" && tr.hidden);
    const vol = silent ? 0 : volAt(c, T) * duckAt(c, T) * fadeAt(c, T, tr, true);
    if (p.gain) { p.gain.gain.value = active ? vol : 0; e.muted = false; e.volume = 1; } else { e.muted = !active || vol <= 0; e.volume = clamp(vol * PVOL, 0, 1); }
    if (c.rev) {          // backwards: a player can't run in reverse, so the picture is put on the right frame each time (jerky here, smooth in the export); no sound in the preview
      if (p.gain) p.gain.gain.value = 0; e.muted = true; if (!e.paused) e.pause();
      if (force || Math.abs(e.currentTime - want) > 0.03) { try { e.currentTime = want; } catch (err) {} }
      continue;
    }
    try { e.playbackRate = clamp(c.speed || 1, 0.07, 16); } catch (err) {}
    if (playing && active) {
      if (e.paused) { if (Math.abs(e.currentTime - want) > 0.05) e.currentTime = want; e.play().catch(() => {}); }
      else if (Math.abs(e.currentTime - want) > 0.3 * Math.max(1, c.speed)) e.currentTime = want;
    } else {
      if (!e.paused) e.pause();
      if (force || Math.abs(e.currentTime - want) > 0.02) { try { e.currentTime = want; } catch (err) {} }
    }
  }
  for (const id of [...players.keys()]) if (!keep.has(id)) dropPlayer(id);
}
/** A text clip as a see-through layer the size of the frame (the same picture is handed to the export). */
function textLayer(c, W, H) {
  const cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d");
  if (c.solid) { x.fillStyle = c.solid; x.fillRect(0, 0, W, H); return cv; }          // a plain colour
  const px = Math.max(6, (c.size || 9) / 100 * H), lines = String(c.text || "").split("\n");
  x.font = (c.bold ? "700 " : "400 ") + px + 'px "' + (c.font || "Segoe UI") + '", system-ui, sans-serif'; x.textAlign = "center"; x.textBaseline = "middle";
  const lh = px * 1.2, w = Math.max(...lines.map((l) => x.measureText(l).width), 1), h = lh * lines.length;
  if (c.bg) { x.fillStyle = c.bg; const pad = px * 0.35; x.beginPath(); if (x.roundRect) x.roundRect(W / 2 - w / 2 - pad, H / 2 - h / 2 - pad * 0.6, w + pad * 2, h + pad * 1.2, px * 0.2); else x.rect(W / 2 - w / 2 - pad, H / 2 - h / 2 - pad * 0.6, w + pad * 2, h + pad * 1.2); x.fill(); }
  else { x.shadowColor = "rgba(0,0,0,.75)"; x.shadowBlur = px * 0.12; x.shadowOffsetY = px * 0.04; }
  if (c.outline > 0) { x.lineJoin = "round"; x.lineWidth = px * c.outline / 50; x.strokeStyle = c.outlineColor || "#000"; lines.forEach((l, i) => x.strokeText(l, W / 2, H / 2 - h / 2 + lh * (i + 0.5))); x.shadowColor = "transparent"; }
  x.fillStyle = c.color || "#fff";
  lines.forEach((l, i) => x.fillText(l, W / 2, H / 2 - h / 2 + lh * (i + 0.5)));
  return cv;
}
const textCache = new Map();
function textFor(c, W, H) { const key = [c.text, c.size, c.color, c.bg, c.bold, c.font, c.outline, c.outlineColor, c.solid, W, H].join("|"), had = textCache.get(c.id); if (had && had.key === key) return had.cv; const cv = textLayer(c, W, H); textCache.set(c.id, { key, cv }); return cv; }
function stillFor(c) { let i = stillImg.get(c.still); if (!i) { const u = STILLS.get(c.still); if (!u) return null; i = new Image(); i.onload = () => drawFrame(); i.src = u; stillImg.set(c.still, i); } return i; }
/** Size, place and turn of a clip at time t: fixed, or on their way from the start values to the end values ("Movement over time"). */
/* Lower under other sound (c.duck = how far down, in decibels: 6, 12 or 18): while a clip with sound plays on another row,
   this clip's volume comes down, and back up after, over a third of a second each way. It goes by where the clips are
   on the timeline, not by listening to them, so the preview and the export agree exactly. */
const DUCK_RAMP = 0.35;
const soundOf = (o) => (o.kind === "audio" || (o.kind === "video" && (MEDIA.get(o.media) || {}).hasAudio)) && !o.mute && (o.vol > 0 || (o.volAnim && o.vol2 > 0));
function duckSpans(c) {          // when other rows sound while this clip plays: [from, to] on the timeline, merged
  const mine = trackOf(c), a = c.start, b = c.start + c.dur, out = [];
  for (const tr of P.tracks) { if (tr === mine || tr.muted || (tr.type === "video" && tr.hidden)) continue; for (const o of tr.clips) if (soundOf(o) && !(o.duck > 0) && o.start < b && o.start + o.dur > a) out.push([Math.max(a, o.start), Math.min(b, o.start + o.dur)]); }
  out.sort((x, y) => x[0] - y[0]); const m = [];
  for (const k of out) { const l = m[m.length - 1]; if (l && k[0] <= l[1] + 2 * DUCK_RAMP) l[1] = Math.max(l[1], k[1]); else m.push(k.slice()); }
  return m.slice(0, 40);
}
function duckAt(c, t) {
  if (!(c.duck > 0)) return 1; let d = 0;
  for (const [a, b] of duckSpans(c)) d = Math.max(d, clamp(Math.min((t - (a - DUCK_RAMP)) / DUCK_RAMP, ((b + DUCK_RAMP) - t) / DUCK_RAMP), 0, 1));
  return 1 - (1 - Math.pow(10, -c.duck / 20)) * d;
}
/** The clip's volume at a time: steady, or going from its start value to its end value across the clip */
function volAt(c, t) { const v = Math.max(0, c.vol); if (!c.volAnim || c.vol2 == null) return v; const p = clamp((t - c.start) / Math.max(0.04, c.dur), 0, 1); return Math.max(0, v + (c.vol2 - v) * p); }
function motionAt(c, t) {
  if (!c.anim) return { scale: c.scale || 1, x: c.x, y: c.y, rot: c.rot };
  let p = clamp((t - c.start) / Math.max(0.04, c.dur), 0, 1); if (c.ease !== "linear") p = p * p * (3 - 2 * p);
  const go = (a, b) => a + ((b == null ? a : b) - a) * p;
  return { scale: Math.max(0.01, go(c.scale || 1, c.scale2)), x: go(c.x, c.x2), y: go(c.y, c.y2), rot: go(c.rot, c.rot2) };
}
const cropOf = (c) => { const l = clamp(c.cl || 0, 0, 0.98), t = clamp(c.ct || 0, 0, 0.98); return c.kind === "text" ? { l: 0, r: 0, t: 0, b: 0 } : { l, t, r: clamp(c.cr || 0, 0, 0.98 - l), b: clamp(c.cb || 0, 0, 0.98 - t) }; };
/** The crop at time t. With c.cm the kept part moves across the clip, from cl/ct to cl2/ct2 (its size stays); c.cease is the
    pace; c.cmA..c.cmB is the stretch of the movement this clip shows (0..1: a Split shares it out, so a cut changes nothing). */
const cropEase = (c, p) => { const a = c.cmA == null ? 0 : c.cmA, b = c.cmB == null ? 1 : c.cmB, q = a + (b - a) * clamp(p, 0, 1); return c.cease === "linear" ? q : q * q * (3 - 2 * q); };
function cropAt(c, t) {
  const k = cropOf(c); if (!c.cm) return k;
  const p = cropEase(c, (t - c.start) / Math.max(0.04, c.dur)), w = k.l + k.r, h = k.t + k.b, l = k.l + (clamp(c.cl2 || 0, 0, w) - k.l) * p, u = k.t + (clamp(c.ct2 || 0, 0, h) - k.t) * p;
  return { l, r: w - l, t: u, b: h - u };
}
const stopCrop = (c, k) => { c.cl = k.l; c.cr = k.r; c.ct = k.t; c.cb = k.b; c.cm = false; for (const n of ["cl2", "ct2", "cease", "cmA", "cmB"]) delete c[n]; };          // a crop that stays put
/** The part of c's crop movement that a piece of it shows, from f0 to f1 (shares of c's length) */
const cropPiece = (c, f0, f1) => { if (!c.cm) return {}; const a = c.cmA == null ? 0 : c.cmA, b = c.cmB == null ? 1 : c.cmB; return { cmA: a + (b - a) * f0, cmB: a + (b - a) * f1 }; };
/** The clip's source size in pixels (of the original file, not of a preview copy) */
function srcSize(c) { if (c.kind === "still") { const i = stillFor(c); return i && i.naturalWidth ? { w: i.naturalWidth, h: i.naturalHeight } : null; } const m = MEDIA.get(c.media); return m && m.w && m.h ? { w: m.w, h: m.h } : null; }
/* Green screen (c.keyOn, c.keyColor, c.keyTol): the pixels close to that colour become see-through. The preview works it
   out on a small copy of the picture (at most 640 wide); the export uses ffmpeg's own filter with the same rule. */
const keyCv = new Map();
function chromaCut(c, src, cx, cy, sw, sh) {
  try {
    const w = Math.max(2, Math.min(640, Math.round(sw))), h = Math.max(2, Math.round(w * sh / sw)); let cv = keyCv.get(c.id);
    if (!cv) { cv = document.createElement("canvas"); keyCv.set(c.id, cv); if (keyCv.size > 12) keyCv.delete(keyCv.keys().next().value); }
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const x = cv.getContext("2d", { willReadFrequently: true }); x.clearRect(0, 0, w, h); x.drawImage(src, cx, cy, sw, sh, 0, 0, w, h);
    const im = x.getImageData(0, 0, w, h), d = im.data, k = /^#([0-9a-f]{6})$/i.exec(c.keyColor || "") ? parseInt(c.keyColor.slice(1), 16) : 0x00ff00;
    const kr = k >> 16, kg = (k >> 8) & 255, kb = k & 255, ku = -0.169 * kr - 0.331 * kg + 0.5 * kb, kv = 0.5 * kr - 0.419 * kg - 0.081 * kb, sim = clamp(c.keyTol || 0.12, 0.01, 1), bl = 0.06;
    for (let i = 0; i < d.length; i += 4) { const r = d[i], g = d[i + 1], b = d[i + 2], du = -0.169 * r - 0.331 * g + 0.5 * b - ku, dv = 0.5 * r - 0.419 * g - 0.081 * b - kv, diff = Math.sqrt((du * du + dv * dv) / 130050); if (diff < sim + bl) d[i + 3] = diff <= sim ? 0 : Math.round(d[i + 3] * (diff - sim) / bl); }
    x.putImageData(im, 0, 0); return cv;
  } catch (e) { return null; }
}
/** The area to blur (c.az = { x, y, w, h } as shares of the clip's picture, c.azS = how strong), or null */
const areaOf = (c) => { const a = c.azOn && c.az; if (!a || c.kind === "text") return null; const x = clamp(+a.x || 0, 0, 0.98), y = clamp(+a.y || 0, 0, 0.98), w = clamp(+a.w || 0.3, 0.02, 1 - x), h = clamp(+a.h || 0.3, 0.02, 1 - y); return { x, y, w, h, s: clamp(+c.azS || 24, 2, 80) }; };
let plainFrame = false, boxes = [];          // boxes: where each clip was drawn, for picking one on the monitor
function drawFrame() {
  if (cropDraw) cropDraw();
  const W = view.width, H = view.height; boxes = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = "none"; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, H);
  for (let i = P.tracks.length - 1; i >= 0; i--) {            // bottom row first
    const tr = P.tracks[i]; if (tr.type !== "video" || tr.hidden) continue;
    for (const c of tr.clips.slice().sort((a, b) => a.start - b.start)) {          // in order, so a clip dissolving in is drawn over the one before it
      if (!(T >= c.start - 1e-4 && T < c.start + c.dur + extOf(c, tr))) continue;
      let src, sw, sh;
      if (c.kind === "text") { src = textFor(c, W, H); sw = W; sh = H; }
      else if (c.kind === "still") { src = stillFor(c); if (!src || !src.naturalWidth) continue; sw = src.naturalWidth; sh = src.naturalHeight; }
      else { const p = players.get(c.id); if (!p) continue; src = p.el; sw = p.kind === "image" ? src.naturalWidth : src.videoWidth; sh = p.kind === "image" ? src.naturalHeight : src.videoHeight; if (!sw || !sh || (p.kind === "video" && src.readyState < 2)) continue; }
      const k = cropAt(c, T), cx = k.l * sw, cy = k.t * sh; sw *= 1 - k.l - k.r; sh *= 1 - k.t - k.b;          // the cropped part is what gets fitted into the frame
      const mo = motionAt(c, T), f = Math.min(W / sw, H / sh) * mo.scale, dw = sw * f, dh = sh * f; mo.x += slideAt(c, T, tr);
      ctx.save();
      ctx.globalAlpha = clamp(c.opacity, 0, 1) * fadeAt(c, T, tr, false);
      const fx = c.flipH ? -1 : 1, fy = c.flipV ? -1 : 1;
      if (c.bgBlur && c.kind !== "text") {        // the empty part of the frame: a blurred, darker copy that covers it all
        const g = Math.max(W / sw, H / sh); ctx.save(); ctx.filter = "blur(" + (28 * H / 1080).toFixed(1) + "px) brightness(0.7)"; ctx.translate(W / 2, H / 2); ctx.scale(fx, fy);
        try { ctx.drawImage(src, cx, cy, sw, sh, -sw * g / 2, -sh * g / 2, sw * g, sh * g); } catch (e) {} ctx.restore();
      }
      const fl = []; if (Math.abs(c.bright - 1) > 0.001) fl.push("brightness(" + c.bright + ")"); if (Math.abs(c.contrast - 1) > 0.001) fl.push("contrast(" + c.contrast + ")"); if (Math.abs(c.sat - 1) > 0.001) fl.push("saturate(" + c.sat + ")");
      if (c.hue) fl.push("hue-rotate(" + c.hue + "deg)"); if (c.blur > 0.05) fl.push("blur(" + (c.blur * H / 1080).toFixed(2) + "px)");
      ctx.filter = fl.length ? fl.join(" ") : "none";
      ctx.translate(W / 2 + mo.x * W, H / 2 + mo.y * H); if (mo.rot) ctx.rotate(mo.rot * Math.PI / 180); if (fx < 0 || fy < 0) ctx.scale(fx, fy);
      let ds = src, dx0 = cx, dy0 = cy, dsw = sw, dsh = sh;
      if (c.keyOn && c.kind !== "text") { const kc = chromaCut(c, src, cx, cy, sw, sh); if (kc) { ds = kc; dx0 = 0; dy0 = 0; dsw = kc.width; dsh = kc.height; } }
      try { if (c.kind === "text") ctx.drawImage(src, -dw / 2, -dh / 2, dw, dh); else ctx.drawImage(ds, dx0, dy0, dsw, dsh, -dw / 2, -dh / 2, dw, dh); } catch (e) {}
      { const az = areaOf(c); if (az) {          // the blurred area: the same picture drawn again, blurred, only inside the area (set as seen, so a flipped clip keeps it where you put it)
          const ax = fx < 0 ? 1 - az.x - az.w : az.x, ay = fy < 0 ? 1 - az.y - az.h : az.y;
          ctx.save(); ctx.beginPath(); ctx.rect(-dw / 2 + ax * dw, -dh / 2 + ay * dh, az.w * dw, az.h * dh); ctx.clip();
          ctx.filter = (fl.length ? fl.join(" ") + " " : "") + "blur(" + Math.max(0.5, az.s * dh / 1080).toFixed(2) + "px)";
          try { ctx.drawImage(ds, dx0, dy0, dsw, dsh, -dw / 2, -dh / 2, dw, dh); } catch (e) {} ctx.restore(); } }
      if (c.id === sel && c.kind !== "text" && !playing && !recording && !plainFrame) { ctx.globalAlpha = 1; ctx.filter = "none"; ctx.setLineDash([W / 120, W / 160]); ctx.lineWidth = Math.max(1, W / 640); ctx.strokeStyle = "#e3b341"; ctx.strokeRect(-dw / 2, -dh / 2, dw, dh); ctx.setLineDash([]); }      // where the selected clip is (not in exports)
      boxes.push({ id: c.id, x: W / 2 + mo.x * W, y: H / 2 + mo.y * H, w: c.kind === "text" ? 0 : dw, h: c.kind === "text" ? 0 : dh });
      ctx.restore();
    }
  }
  if (OPT.guides && !recording && !plainFrame) {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = "none"; ctx.lineWidth = Math.max(1, W / 960); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.beginPath();
    for (let i = 1; i < 3; i++) { ctx.moveTo(W * i / 3, 0); ctx.lineTo(W * i / 3, H); ctx.moveTo(0, H * i / 3); ctx.lineTo(W, H * i / 3); } ctx.stroke();
    ctx.strokeStyle = "rgba(227,179,65,.5)"; ctx.strokeRect(W * 0.05, H * 0.05, W * 0.9, H * 0.9);
  }
  $("tc").textContent = tcode(T) + " / " + tcode(total());
  placeHead();
}
function seek(t, keepPlaying) { T = clamp(t, 0, Math.max(total(), 0)); if (playing && !keepPlaying) { playFrom = T; playAt = performance.now(); } syncPlayers(true); drawFrame(); }
function play() {
  if (playing || window.tabAway) return; if (total() <= 0) return;
  const ac = audioCtx(); if (ac && ac.state === "suspended") ac.resume();
  if (ac && [...players.values()].some((p) => p.kind !== "image" && !p.gain)) dropPlayers();      // players made before the first play get their volume node now
  if (T >= total() - frame() / 2) T = 0;
  playing = true; document.body.classList.add("ed-playing"); playFrom = T; playAt = performance.now(); $("tPlay").textContent = "⏸"; syncPlayers(true); requestAnimationFrame(tick);
}
function pause() { if (!playing) return; playing = false; document.body.classList.remove("ed-playing"); $("tPlay").textContent = "▶"; T = snapF(T); syncPlayers(true); drawFrame(); }
function tick() {
  if (!playing) return;
  T = playFrom + (performance.now() - playAt) / 1000;
  const endAt = P.outPt > P.inPt && playFrom < P.outPt - 0.01 ? Math.min(P.outPt, total()) : total();
  if (OPT.loop && !recording && T >= endAt) { T = P.outPt > P.inPt ? P.inPt : 0; playFrom = T; playAt = performance.now(); syncPlayers(true); drawFrame(); requestAnimationFrame(tick); return; }
  if (T >= total()) { T = total(); playing = false; document.body.classList.remove("ed-playing"); $("tPlay").textContent = "▶"; syncPlayers(true); drawFrame(); if (window.onPlayEnd) onPlayEnd(); return; }
  syncPlayers(false); drawFrame(); followHead();
  requestAnimationFrame(tick);
}

/* ---- the timeline ---- */
let pps = 60;                      // pixels per second
const lanes = $("lanes"), rows = $("rows"), ruler = $("ruler");
const xOf = (t) => t * pps, tOf = (x) => x / pps;
function laneWidth() { return Math.max(lanes.clientWidth, xOf(total() + 30)); }
function drawTimeline() {
  const heads = $("heads"); heads.textContent = ""; rows.textContent = "";
  const W = laneWidth(); rows.style.width = W + "px";
  for (const tr of P.tracks) {
    const hd = el("div", "hd " + (tr.type === "audio" ? "a" : "v")); hd.appendChild(el("span", "", tr.name));
    if (tr.type === "video") { const hb = el("button", tr.hidden ? "on" : "", "Hide"); hb.title = "Hide this row's picture"; hb.onclick = () => change(() => { tr.hidden = !tr.hidden; }); hd.appendChild(hb); }
    const lk = el("button", "lk" + (tr.locked ? " on" : ""), "Lock"); lk.title = "A locked row can't be changed by accident"; lk.onclick = () => change(() => { tr.locked = !tr.locked; if (tr.locked) { const ids = new Set(tr.clips.map((o) => o.id)); if (ids.has(sel)) sel = null; more = new Set([...more].filter((i) => !ids.has(i))); if (!sel && more.size) { sel = [...more][0]; more.delete(sel); } } }); hd.appendChild(lk);
    const mb = el("button", tr.muted ? "on" : "", "Mute"); mb.title = "Silence this row"; mb.onclick = () => change(() => { tr.muted = !tr.muted; }); hd.appendChild(mb);
    if (!tr.clips.length && P.tracks.filter((t) => t.type === tr.type).length > 1) { const xb = el("button", "x", "✕"); xb.title = "Remove this empty row"; xb.onclick = () => change(() => { P.tracks = P.tracks.filter((t) => t !== tr); }); hd.appendChild(xb); }
    heads.appendChild(hd);
    const lane = el("div", "lane " + (tr.type === "audio" ? "a" : "v") + (tr.locked ? " locked" : "")); lane.dataset.tr = tr.id; lane.style.backgroundSize = pps + "px 100%";
    lane.ondragover = (e) => { if (!dragMedia) return; const ok = (dragMedia.kind === "audio") === (tr.type === "audio") && !tr.locked; if (ok) { e.preventDefault(); lane.classList.add("over"); } };
    lane.ondragleave = () => lane.classList.remove("over");
    lane.ondrop = (e) => { e.preventDefault(); lane.classList.remove("over"); const m = dragMedia || MEDIA.get(e.dataTransfer.getData("text/agmedia")); if (m) addClipFromMedia(m, Math.max(0, snapTime(tOf(e.clientX / zoomK() - lane.getBoundingClientRect().left / zoomK()), null)), tr); };
    for (const c of tr.clips) lane.appendChild(clipEl(c, tr));
    rows.appendChild(lane);
  }
  ruler.style.width = W + "px"; drawRuler(); placeHead();
  $("playhead").style.height = (26 + rows.offsetHeight) + "px";
}
const zoomK = () => parseFloat(document.documentElement.style.zoom) || 1;      // the "text size" setting scales the page
/** The shape of the sound, drawn on a sound clip (asked from the app once per file, then kept). */
function loadPeaks(m) {
  if (m.peaks || m.peaksBusy || m.kind === "image") return; m.peaksBusy = true;
  const done = (arr) => { m.peaksBusy = false; if (arr && arr.length) { m.peaks = arr; drawTimeline(); } else m.peaks = new Uint8Array(0); };
  if (WIN) { window.ed.peaks(m.id).then((r) => { if (!r || !r.ok) return done(null); const bin = atob(r.peaks), a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); done(a); }, () => done(null)); return; }
  if (!m.file || m.file.size > 80e6 || !(window.AudioContext || window.webkitAudioContext)) return done(null);
  m.file.arrayBuffer().then((buf) => (audioCtx() ? AC.decodeAudioData(buf) : Promise.reject())).then((ab) => {
    const ch = ab.getChannelData(0), step = Math.max(1, Math.floor(ab.sampleRate / 25)), a = new Uint8Array(Math.ceil(ch.length / step));
    for (let i = 0; i < a.length; i++) { let mx = 0; for (let j = i * step, e2 = Math.min(ch.length, j + step); j < e2; j += 4) { const v = Math.abs(ch[j]); if (v > mx) mx = v; } a[i] = Math.min(255, Math.round(mx * 255)); }
    done(a);
  }).catch(() => done(null));
}
function drawWave(d, c, m) {
  if (!m.peaks) { loadPeaks(m); return; } if (!m.peaks.length) return;
  const w = Math.min(3000, Math.max(8, Math.round(xOf(c.dur)))), h = 34, cv = el("canvas", "wave"), x = cv.getContext("2d"); cv.width = w; cv.height = h;
  x.fillStyle = "rgba(255,255,255,.55)";
  for (let i = 0; i < w; i++) { const t0 = c.in + (i / w) * c.dur * c.speed, t1 = c.in + ((i + 1) / w) * c.dur * c.speed; let mx = 0; for (let j = Math.floor(t0 * 25), e2 = Math.max(j + 1, Math.ceil(t1 * 25)); j < e2 && j < m.peaks.length; j++) if (m.peaks[j] > mx) mx = m.peaks[j]; const bh = Math.max(1, mx / 255 * h * Math.min(1.5, c.vol)); x.fillRect(i, (h - bh) / 2, 1, bh); }
  d.appendChild(cv);
}
function clipEl(c, tr) {
  const m = MEDIA.get(c.media), d = el("div", "clip " + c.kind + (c.id === sel || more.has(c.id) ? " sel" : "") + (c.mute && c.kind === "audio" ? " muted" : ""));
  d.style.left = xOf(c.start) + "px"; d.style.width = Math.max(4, xOf(c.dur)) + "px"; d.dataset.id = c.id;
  if (OPT.thumbs && pps * c.dur > 60) { const u = c.kind === "still" ? STILLS.get(c.still) : m && m.thumb; if (u && c.kind !== "audio") { const th = el("div", "thumb"); th.style.backgroundImage = 'url("' + u + '")'; d.appendChild(th); } }
  d.appendChild(el("div", "lb", (c.kind === "text" ? (c.solid ? "Colour" : "T  " + String(c.text || "").split("\n")[0]) : c.name) + (!m && c.kind !== "text" && c.kind !== "still" ? "  (file missing)" : "")));
  d.appendChild(el("div", "sub", tcode(c.dur) + (c.speed !== 1 && c.kind !== "text" && c.kind !== "image" ? " · " + c.speed + "×" : "") + (c.mute ? " · muted" : "")));
  if (c.fadeIn > 0.01) { const f = el("div", "fi"); f.style.width = xOf(Math.min(c.fadeIn, c.dur)) + "px"; d.appendChild(f); }
  if (c.fadeOut > 0.01) { const f = el("div", "fo"); f.style.width = xOf(Math.min(c.fadeOut, c.dur)) + "px"; d.appendChild(f); }
  if (c.kind === "audio" && OPT.waves && m && xOf(c.dur) > 24) drawWave(d, c, m);
  const xi = xinOf(c, tr); if (xi > 0) { const xf = el("div", "xf"); xf.style.width = xOf(xi) + "px"; xf.title = { dissolve: "Dissolves in over the clip before it", black: "Comes in through black", slideR: "Slides in from the right", slideL: "Slides in from the left" }[xtOf(c)]; d.appendChild(xf); }
  const hl = el("div", "hl"), hr = el("div", "hr"); d.appendChild(hl); d.appendChild(hr);
  d.onpointerdown = (e) => clipDown(e, c, e.target === hl ? "l" : e.target === hr ? "r" : "m", d);
  return d;
}
function drawRuler() {
  const w = lanes.clientWidth, k = window.devicePixelRatio || 1; ruler.width = Math.max(10, w * k); ruler.style.width = w + "px"; ruler.height = 26 * k;
  const x = ruler.getContext("2d"); x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, w, 26);
  const steps = [0.1, 0.25, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 1200, 1800, 3600, 7200, 14400], step = steps.find((s) => s * pps >= 70) || 28800, off = lanes.scrollLeft;
  x.fillStyle = "#9aa1ad"; x.strokeStyle = "#3a3f49"; x.font = "11px system-ui"; x.textBaseline = "top";
  for (let t = Math.floor(tOf(off) / step) * step; xOf(t) - off < w; t += step) {
    const px = xOf(t) - off; x.beginPath(); x.moveTo(px + 0.5, 14); x.lineTo(px + 0.5, 26); x.stroke(); x.fillText(step < 1 ? tcode(t) : fmtDur(t), px + 4, 3);
    for (let i = 1; i < 5; i++) { const q = px + step * pps * i / 5; x.beginPath(); x.moveTo(q + 0.5, 20); x.lineTo(q + 0.5, 26); x.stroke(); }
  }
  if (P.outPt > P.inPt) { x.fillStyle = "rgba(227,179,65,.22)"; x.fillRect(xOf(P.inPt) - off, 0, xOf(P.outPt - P.inPt), 26); x.fillStyle = "#e3b341"; x.fillRect(xOf(P.inPt) - off, 0, 2, 26); x.fillRect(xOf(P.outPt) - off - 2, 0, 2, 26); }
  x.fillStyle = "#56d364"; for (const mk of P.markers || []) { const px = xOf(mk) - off; if (px < -8 || px > w + 8) continue; x.beginPath(); x.moveTo(px - 5, 26); x.lineTo(px + 5, 26); x.lineTo(px, 17); x.closePath(); x.fill(); }
}
ruler.style.position = "sticky";
lanes.addEventListener("scroll", () => { $("heads").scrollTop = lanes.scrollTop; ruler.style.left = "0px"; drawRuler(); });
function placeHead() { $("playhead").style.left = xOf(T) + "px"; }
function followHead() { const x = xOf(T); if (x > lanes.scrollLeft + lanes.clientWidth - 40) lanes.scrollLeft = x - 80; else if (x < lanes.scrollLeft) lanes.scrollLeft = Math.max(0, x - 80); }
function setZoom(v, keepHead) { const before = xOf(T) - lanes.scrollLeft; pps = clamp(v, 0.01, 600); drawTimeline(); if (keepHead) lanes.scrollLeft = Math.max(0, xOf(T) - before); }
function fitZoom() { const t = Math.max(5, total()); setZoom((lanes.clientWidth - 24) / t); lanes.scrollLeft = 0; requestAnimationFrame(() => { if (lanes.scrollWidth > lanes.clientWidth + 2) setZoom((lanes.clientWidth - 24) / t * (lanes.clientWidth - 24) / Math.max(1, lanes.scrollWidth - 24)); lanes.scrollLeft = 0; }); }   // the whole project in view, however long
/** Snapping: to the playhead, the start, and the edges of the other clips (8 pixels away or less). */
function snapTime(t, self, extra) {
  t = Math.max(0, t); if (!OPT.snap) return snapF(t);
  const pts = [0, T].concat(P.markers || []); if (P.outPt > P.inPt) pts.push(P.inPt, P.outPt); for (const c of allClips()) if (c !== self) pts.push(c.start, c.start + c.dur);
  let best = t, bd = 8 / pps;
  for (const p of pts) { const d = Math.abs(p - t); if (d < bd) { bd = d; best = p; } if (extra) { const d2 = Math.abs(p - (t + extra)); if (d2 < bd) { bd = d2; best = p - extra; } } }
  return snapF(Math.max(0, best));
}
// scrubbing: the ruler, or an empty part of a row
function scrubFrom(e) {
  const move = (ev) => { const r = rows.getBoundingClientRect(); seek(snapF(tOf((ev.clientX - r.left) / zoomK()))); };
  move(e); const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
}
ruler.onpointerdown = (e) => { e.preventDefault(); scrubFrom(e); };
// an empty part of a row: a click moves the playhead there; dragging draws a box and selects every clip it touches
rows.onpointerdown = (e) => {
  if (!e.target.classList.contains("lane")) return;
  const k = zoomK(), x0 = e.clientX, y0 = e.clientY, add = e.ctrlKey || e.shiftKey || e.metaKey, at = () => snapF(tOf((x0 - rows.getBoundingClientRect().left) / k));
  if (!add && sel) { sel = null; more = new Set(); drawTimeline(); drawInspector(); }
  if (e.pointerType !== "mouse") { seek(at()); return; }          // a finger scrolls the timeline, so there a tap only moves the playhead
  let box = null, ids = [];
  const move = (ev) => {
    const w = Math.abs(ev.clientX - x0), h = Math.abs(ev.clientY - y0); if (!box && w + h < 6) return;
    if (!box) { box = el("div", "marquee"); rows.appendChild(box); }
    const l = Math.min(x0, ev.clientX), t = Math.min(y0, ev.clientY), r0 = rows.getBoundingClientRect();
    box.style.left = (l - r0.left) / k + "px"; box.style.top = (t - r0.top) / k + "px"; box.style.width = w / k + "px"; box.style.height = h / k + "px";
    ids = [];
    rows.querySelectorAll(".clip").forEach((n) => { const q = n.getBoundingClientRect(), hit = q.left < l + w && q.right > l && q.top < t + h && q.bottom > t && !n.parentNode.classList.contains("locked"); n.classList.toggle("sel", hit || (add && (n.dataset.id === sel || more.has(n.dataset.id)))); if (hit) ids.push(n.dataset.id); });
  };
  const up = () => {
    window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
    if (!box) { seek(at()); return; }
    box.remove(); ids.forEach((id) => { if (id !== sel && !more.has(id)) pick(id, true); }); drawTimeline(); drawInspector();
  };
  window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
};

function clipDown(e, c, mode, node) {
  e.stopPropagation(); if (e.button > 0) return;
  if (tool === "cut") { const r = rows.getBoundingClientRect(), t = snapTime(tOf((e.clientX - r.left) / zoomK()), c), p = partnerOf(c); change(() => { if (!splitAt(c, t)) toast("Too close to the edge to cut"); else if (p) splitAt(p, t); }); return; }
  if (e.ctrlKey || e.shiftKey || e.metaKey) { pick(c.id, true); drawTimeline(); drawInspector(); return; }      // Ctrl / Shift + click: add to (or take out of) the selection
  if (sel !== c.id && !more.has(c.id)) { pick(c.id, false); document.querySelectorAll(".clip.sel").forEach((n) => n.classList.remove("sel")); selIds().forEach((i) => { const n = rows.querySelector('.clip[data-id="' + i + '"]'); if (n) n.classList.add("sel"); }); drawInspector(); }
  else if (sel !== c.id) { more.add(sel); more.delete(c.id); sel = c.id; drawInspector(); }
  if (mode === "m" && e.altKey) mode = "slip";            // Alt + drag: the clip stays put, the part of the file it shows slides
  const x0 = e.clientX, y0 = e.clientY, s0 = c.start, d0 = c.dur, in0 = c.in, tr0 = trackOf(c), k = zoomK(), sp = c.kind === "video" || c.kind === "audio" ? c.speed : 0;
  const group = mode === "m" ? selClips() : [c], g0 = group.map((o) => o.start), nodeOf = (o) => (o === c ? node : rows.querySelector('.clip[data-id="' + o.id + '"]'));
  const partner = partnerOf(c), pal = partner && Math.abs(partner.start - s0) < 0.02 && Math.abs(partner.dur - d0) < 0.02 && Math.abs(partner.in - in0) < 0.02 ? partner : null;      // a linked clip that lines up is trimmed along
  let moved = false, before = JSON.stringify(P), tr = tr0;
  try { node.setPointerCapture(e.pointerId); } catch (err) {}
  const place = (o) => { const n = nodeOf(o); if (n) { n.style.left = xOf(o.start) + "px"; n.style.width = Math.max(4, xOf(o.dur)) + "px"; } };
  const move = (ev) => {
    const dx = (ev.clientX - x0) / k; if (!moved && Math.abs(dx) < 3 && Math.abs(ev.clientY - y0) < 6) return; moved = true;
    const dt = tOf(dx);
    if (mode === "m") {
      let d = snapTime(s0 + dt, c, d0) - s0; d = Math.max(d, -Math.min(...g0));          // the whole selection moves by the same amount
      group.forEach((o, i) => { o.start = snapF(g0[i] + d); });
      if (group.length === 1) {
        const under = document.elementFromPoint(ev.clientX, ev.clientY), lane = under && under.closest && under.closest(".lane"), nt = lane && P.tracks.find((t) => t.id === lane.dataset.tr);
        if (nt && nt !== tr && (nt.type === "audio") === (c.kind === "audio")) { tr.clips = tr.clips.filter((o) => o !== c); nt.clips.push(c); tr = nt; lane.appendChild(node); }
      }
    } else if (mode === "slip") {
      if (sp) { c.in = clamp(in0 - dt * sp, 0, Math.max(0, srcDur(c) - d0 * sp)); if (pal) pal.in = c.in; }
    } else if (mode === "l") {
      let ns = snapTime(s0 + dt, c); ns = clamp(ns, sp ? Math.max(0, s0 - in0 / sp) : 0, s0 + d0 - frame());
      const prev = tr.clips.filter((o) => o !== c && o.start + o.dur <= s0 + 1e-4).reduce((m, o) => Math.max(m, o.start + o.dur), 0); ns = Math.max(ns, prev);
      c.start = ns; c.dur = d0 - (ns - s0); c.in = in0 + (ns - s0) * sp;
    } else {
      let ne = snapTime(s0 + d0 + dt, c); const max = sp ? s0 + (srcDur(c) - in0) / sp : Infinity, next = tr.clips.filter((o) => o !== c && o.start >= s0 + d0 - 1e-4).reduce((m, o) => Math.min(m, o.start), Infinity);
      ne = clamp(ne, s0 + frame(), Math.min(max, next)); c.dur = ne - s0;
    }
    if (pal && (mode === "l" || mode === "r")) { pal.start = c.start; pal.dur = c.dur; pal.in = c.in; place(pal); }
    group.forEach(place);
    syncPlayers(false); drawFrame();
  };
  const up = () => {
    window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
    if (!moved) return;
    if (mode === "m" && group.length === 1 && overlaps(tr, c, c.start, c.dur)) c.start = snapF(freeSpot(tr, c, c.start, c.dur));       // dropped on another clip: it goes right after it
    else if (mode === "m" && group.length > 1 && group.some((o) => { const t = trackOf(o); return t.clips.some((q) => !group.includes(q) && o.start < q.start + q.dur - 1e-4 && o.start + o.dur > q.start + 1e-4); })) {
      group.forEach((o, i) => { o.start = g0[i]; }); toast("No room there for the whole selection"); refresh(); return;
    }
    if (pal && (mode === "l" || mode === "r")) { const pt = trackOf(pal); if (overlaps(pt, pal, pal.start, pal.dur)) { delete pal.link; delete c.link; } }      // the sound had no room to follow: the two are let go
    undo.push(before); if (undo.length > 120) undo.shift(); redo = []; fixLinks(); setDirty(true); refresh();
  };
  window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
}

/* ---- the clip's settings (right panel); with nothing selected, the project's ---- */
function field(box, label, value, o) {
  const r = el("div", "fld" + (o.wide ? " wide" : "")); r.appendChild(el("span", "", label));
  let a, b;
  if (o.options) { a = el("select"); o.options.forEach(([v, t]) => { const op = el("option", "", t); op.value = v; a.appendChild(op); }); a.value = String(value); a.onchange = () => o.set(a.value); r.appendChild(a); if (!o.wide) r.appendChild(el("span")); }
  else if (o.type === "color") { a = el("input"); a.type = "color"; a.value = value || "#000000"; a.oninput = () => o.set(a.value, true); a.onchange = () => o.set(a.value); r.appendChild(a); if (!o.wide) r.appendChild(el("span")); }
  else {
    const k = o.k || 1, show = (v) => String(Math.round(v * k * 100) / 100);
    if (o.slider) { a = el("input"); a.type = "range"; a.min = o.min * k; a.max = o.max * k; a.step = (o.step || 0.01) * k; a.value = value * k; r.appendChild(a); }
    b = el("input"); b.type = "number"; b.step = (o.step || 0.01) * k; b.value = show(value); if (o.unit) b.title = o.unit; r.appendChild(b); if (!o.slider && !o.wide) r.appendChild(el("span", "", o.unit || ""));
    if (a) { a.oninput = () => { b.value = show(a.value / k); o.set(a.value / k, true); }; a.onchange = () => o.set(a.value / k); }
    b.onchange = () => { let v = parseFloat(b.value) / k; if (!isFinite(v)) v = value; if (o.min != null && !o.loose) v = Math.max(o.min, v); if (o.hard != null) v = Math.min(o.hard, v); o.set(v); };
  }
  box.appendChild(r); return r;
}
let liveBefore = null;
/** A slider being dragged changes the clip at once (live = true) and becomes one undo step when let go. */
function setProp(c, key, v, live) {
  if (live) { if (!liveBefore) liveBefore = JSON.stringify(P); c[key] = v; syncPlayers(false); drawFrame(); return; }
  const before = liveBefore || JSON.stringify(P); liveBefore = null; c[key] = v;
  undo.push(before); if (undo.length > 120) undo.shift(); redo = []; setDirty(true); refresh();
}
const SIZES = [["1920x1080", "1080p · 1920×1080"], ["3840x2160", "4K · 3840×2160"], ["2560x1440", "1440p · 2560×1440"], ["1280x720", "720p · 1280×720"], ["1080x1920", "Vertical · 1080×1920"], ["1080x1080", "Square · 1080×1080"], ["3440x1440", "Ultrawide · 3440×1440"]];
function drawInspector() {
  const box = $("inspBody"), c = sel && clipById(sel); box.textContent = "";
  if (!c) {
    $("inspTitle").textContent = "Project";
    const cur = P.w + "x" + P.h, opts = SIZES.some((s) => s[0] === cur) ? SIZES : SIZES.concat([[cur, "As the first video · " + P.w + "×" + P.h]]);
    field(box, "Frame size", cur, { wide: true, options: opts, set: (v) => change(() => { const [w, h] = v.split("x").map(Number); P.w = w; P.h = h; sizeView(); }) });
    field(box, "Frame rate", String(P.fps), { wide: true, options: [...new Set([24, 25, 30, 50, 60, 120, P.fps])].sort((a, b) => a - b).map((f) => [String(f), f + " frames a second"]), set: (v) => change(() => { P.fps = parseFloat(v); }) });
    const sh = el("div", "ibtns"), shape = (t, tip, w, h, blur) => { const b = el("button", "ghost small", t); b.title = tip; b.onclick = () => change(() => { P.w = w; P.h = h; P.sized = true; for (const c2 of allClips()) if (c2.kind === "video" || c2.kind === "image" || c2.kind === "still") { c2.bgBlur = blur; if (blur) { c2.x = 0; c2.y = 0; c2.scale = 1; } } sizeView(); }); sh.appendChild(b); };
    shape("Make it vertical (9:16)", "1080×1920 for phones: each clip keeps its shape and the empty space is filled with a blurred copy", 1080, 1920, true);
    shape("Make it square", "1080×1080, empty space filled with a blurred copy", 1080, 1080, true);
    shape("Back to wide (16:9)", "1920×1080, without the blurred filling", 1920, 1080, false);
    box.appendChild(sh);
    if (WIN) { const rc = el("div"); box.appendChild(rc); window.ed.recent().then((list) => { if (!list || !list.length || sel) return; rc.appendChild(el("div", "isec", "Recent projects")); list.forEach((r) => { const w = el("div", "recentw"); const b = el("button", "recent", r.name); b.appendChild(el("small", "", r.folder)); b.title = r.path; b.onclick = () => openProject(r.path); w.appendChild(b);
      const x = el("button", "ghost small recentx", "✕"); x.title = "Take it off this list (the project file stays where it is)"; x.onclick = async (e) => { e.stopPropagation(); await window.ed.forgetRecent(r.path); w.remove(); if (!rc.querySelector(".recentw")) rc.remove(); }; w.appendChild(x); rc.appendChild(w); }); }); }
    box.appendChild(el("div", "empty", "Click a clip in the timeline to change it: size, place, speed, sound, fades, colours."));
    return;
  }
  const m = MEDIA.get(c.media), av = c.kind === "video" || c.kind === "audio", vis = isVisual(c);
  $("inspTitle").textContent = c.kind === "text" ? "Text" : c.kind === "still" ? "Freeze frame" : c.kind === "image" ? "Picture" : c.kind === "audio" ? "Sound clip" : "Video clip";
  if (c.kind === "text" && c.solid) {
    $("inspTitle").textContent = "Colour";
    field(box, "Colour", c.solid, { type: "color", set: (v, l) => setProp(c, "solid", v, l) });
  } else if (c.kind === "text") {
    const r = el("div", "fld"), ta = el("textarea"); ta.value = c.text; ta.oninput = () => setProp(c, "text", ta.value, true); ta.onchange = () => setProp(c, "text", ta.value); r.appendChild(ta); box.appendChild(r);
    field(box, "Size", c.size, { slider: true, min: 2, max: 40, step: 0.5, set: (v, l) => setProp(c, "size", v, l) });
    field(box, "Colour", c.color, { type: "color", set: (v, l) => setProp(c, "color", v, l) });
    field(box, "Box behind", c.bg ? "1" : "0", { options: [["0", "None (soft shadow)"], ["1", "Dark box"], ["2", "Gold box"]], set: (v) => setProp(c, "bg", v === "1" ? "rgba(0,0,0,.65)" : v === "2" ? "#e3b341" : "") });
    field(box, "Weight", c.bold ? "1" : "0", { options: [["1", "Bold"], ["0", "Regular"]], set: (v) => setProp(c, "bold", v === "1") });
    field(box, "Outline", c.outline || 0, { slider: true, min: 0, max: 10, step: 0.5, set: (v, l) => setProp(c, "outline", v, l) });
    if (c.outline > 0) field(box, "Outline colour", c.outlineColor || "#000000", { type: "color", set: (v, l) => setProp(c, "outlineColor", v, l) });
    field(box, "Place", "", { options: [["", "Move it to…"], ["0,-0.38", "Top"], ["0,0", "Middle"], ["0,0.38", "Bottom"], ["-0.3,0.36", "Bottom left"], ["0.3,0.36", "Bottom right"], ["-0.3,-0.36", "Top left"], ["0.3,-0.36", "Top right"]], set: (v) => { if (!v) return; const [px, py] = v.split(",").map(Number); change(() => { c.x = px; c.y = py; }); } });
    field(box, "Font", c.font, { options: ["Segoe UI", "Arial", "Georgia", "Impact", "Courier New", "Verdana", "Times New Roman", "Trebuchet MS"].map((f) => [f, f]), set: (v) => setProp(c, "font", v) });
  }
  box.appendChild(el("div", "isec", "Time"));
  field(box, "Starts at", c.start, { step: 0.01, min: 0, unit: "s", set: (v) => change(() => { const tr = trackOf(c); c.start = snapF(freeSpot(tr, c, v, c.dur)); }) });
  field(box, "Length", c.dur, { step: 0.01, min: frame(), unit: "s", set: (v) => change(() => { const tr = trackOf(c), next = tr.clips.filter((o) => o !== c && o.start >= c.start + c.dur - 1e-4).reduce((mn, o) => Math.min(mn, o.start), Infinity); c.dur = snapF(clamp(v, frame(), Math.min(av ? (srcDur(c) - c.in) / c.speed : Infinity, next - c.start))); }) });
  if (av) { field(box, "Plays", c.rev ? "1" : "0", { options: [["0", "Forwards"], ["1", "Backwards"]], set: (v) => setProp(c, "rev", v === "1") });
    if (c.rev) box.appendChild(el("div", "inote", (c.dur > 10 ? "Long for a backwards clip (" + c.dur.toFixed(0) + " s): the export holds the whole clip in memory, keep it under about 10 seconds. " : "") + "Backwards is jerky and silent in the preview; the export is smooth and has the sound backwards.")); }
  if (av) field(box, "Speed", c.speed, { slider: true, min: 0.25, max: 4, step: 0.05, hard: 16, set: (v, l) => { if (l) return; change(() => { const tr = trackOf(c), next = tr.clips.filter((o) => o !== c && o.start >= c.start + c.dur - 1e-4).reduce((mn, o) => Math.min(mn, o.start), Infinity), src = c.dur * c.speed; c.speed = clamp(v, 0.1, 16); c.dur = snapF(Math.max(frame(), Math.min(src / c.speed, next - c.start))); }); } });
  field(box, "Fade in", c.fadeIn, { slider: true, min: 0, max: Math.min(5, c.dur), step: 0.05, set: (v, l) => setProp(c, "fadeIn", clamp(v, 0, c.dur), l) });
  { const tr = trackOf(c), pv = tr && adjPrev(c, tr);
    if (pv) {
      field(box, "Transition", xtOf(c), { options: [["dissolve", "Dissolve"], ["black", "Dip to black"], ["slideR", "Slide in from the right"], ["slideL", "Slide in from the left"]], set: (v) => change(() => { c.xt = v; if (!(c.xin > 0.01)) c.xin = Math.min(0.5, c.dur); }) });
      field(box, "Its length", c.xin || 0, { slider: true, min: 0, max: Math.min(3, c.dur), step: 0.05, set: (v, l) => setProp(c, "xin", clamp(v, 0, c.dur), l) });
      if (c.xin > 0.01 && xtOf(c) !== "black" && handleOf(pv) < c.xin - 0.01) box.appendChild(el("div", "inote", handleOf(pv) < 0.05 ? "The clip before ends where its file ends, so there is nothing to dissolve from. Trim its end a little first." : "The clip before has only " + handleOf(pv).toFixed(2) + " s of its file left after its end: the dissolve is that long."));
    } }
  field(box, "Fade out", c.fadeOut, { slider: true, min: 0, max: Math.min(5, c.dur), step: 0.05, set: (v, l) => setProp(c, "fadeOut", clamp(v, 0, c.dur), l) });
  if (av && (c.kind === "audio" || (m && m.hasAudio))) {
    box.appendChild(el("div", "isec", "Sound"));
    field(box, "Volume", c.vol, { slider: true, min: 0, max: 2, step: 0.01, k: 100, hard: 4, set: (v, l) => setProp(c, "vol", Math.max(0, v), l) });
    field(box, "Volume changes", c.volAnim ? "1" : "0", { options: [["0", "No: stays as set above"], ["1", "Yes: from the volume above to the one below"]], set: (v) => change(() => { c.volAnim = v === "1"; if (c.volAnim && c.vol2 == null) c.vol2 = c.vol; }) });
    if (c.kind === "audio") field(box, "Under other sound", String(c.duck || 0), { options: [["0", "Stays the same"], ["6", "Lowers a little (6 dB)"], ["12", "Lowers (12 dB)"], ["18", "Lowers a lot (18 dB)"]], set: (v) => setProp(c, "duck", +v) });
    if (c.volAnim) field(box, "Volume at end", c.vol2 == null ? c.vol : c.vol2, { slider: true, min: 0, max: 2, step: 0.01, k: 100, hard: 4, set: (v, l) => setProp(c, "vol2", Math.max(0, v), l) });
    const lb = el("label", "chk"), cb = el("input"); cb.type = "checkbox"; cb.checked = !!c.mute; cb.onchange = () => setProp(c, "mute", cb.checked); lb.appendChild(cb); lb.appendChild(document.createTextNode("Mute this clip")); box.appendChild(lb);
    const sb = el("div", "ibtns"), rsl = el("button", "ghost small", "Remove silences"); rsl.title = "Finds the quiet stretches and shows what would be cut, before anything changes"; rsl.onclick = () => removeSilences(c); sb.appendChild(rsl); box.appendChild(sb);
  }
  if (vis) {
    box.appendChild(el("div", "isec", "Picture"));
    field(box, "Size", c.scale, { slider: true, min: 0.1, max: 3, step: 0.01, k: 100, hard: 10, set: (v, l) => setProp(c, "scale", Math.max(0.01, v), l) });
    field(box, "Left / right", c.x, { slider: true, min: -1, max: 1, step: 0.005, k: 100, loose: true, set: (v, l) => setProp(c, "x", v, l) });
    field(box, "Up / down", c.y, { slider: true, min: -1, max: 1, step: 0.005, k: 100, loose: true, set: (v, l) => setProp(c, "y", v, l) });
    field(box, "Turn", c.rot, { slider: true, min: -180, max: 180, step: 1, loose: true, set: (v, l) => setProp(c, "rot", v, l) });
    if (c.kind !== "text") {
      field(box, "Mirror", (c.flipH ? "h" : "") + (c.flipV ? "v" : ""), { options: [["", "No"], ["h", "Left ↔ right"], ["v", "Upside down"], ["hv", "Both"]], set: (v) => change(() => { c.flipH = v.includes("h"); c.flipV = v.includes("v"); }) });
      field(box, "Empty space", c.bgBlur ? "1" : "0", { options: [["0", "Left as it is"], ["1", "Filled with a blurred copy"]], set: (v) => setProp(c, "bgBlur", v === "1") });
    }
    box.appendChild(el("div", "isec", "Movement over time"));
    field(box, "Moves", c.anim ? "1" : "0", { options: [["0", "No: stays as set above"], ["1", "Yes: from the values above to the ones below"]], set: (v) => change(() => { c.anim = v === "1"; if (c.anim) { if (c.scale2 == null) c.scale2 = c.scale; if (c.x2 == null) c.x2 = c.x; if (c.y2 == null) c.y2 = c.y; if (c.rot2 == null) c.rot2 = c.rot; if (!c.ease) c.ease = "smooth"; } }) });
    if (c.anim) {
      field(box, "Size at end", c.scale2, { slider: true, min: 0.1, max: 3, step: 0.01, k: 100, hard: 10, set: (v, l) => { setProp(c, "scale2", Math.max(0.01, v), l); } });
      field(box, "Left / right", c.x2, { slider: true, min: -1.5, max: 1.5, step: 0.005, k: 100, loose: true, set: (v, l) => setProp(c, "x2", v, l) });
      field(box, "Up / down", c.y2, { slider: true, min: -1.5, max: 1.5, step: 0.005, k: 100, loose: true, set: (v, l) => setProp(c, "y2", v, l) });
      field(box, "Turn at end", c.rot2, { slider: true, min: -360, max: 360, step: 1, loose: true, set: (v, l) => setProp(c, "rot2", v, l) });
      field(box, "Pace", c.ease || "smooth", { options: [["smooth", "Smooth: eases in and out"], ["linear", "Even"]], set: (v) => setProp(c, "ease", v) });
    }
    const mp = el("div", "ibtns"), mk2 = (t, tip, fn) => { const b = el("button", "ghost small", t); b.title = tip; b.onclick = () => change(() => { c.anim = true; c.ease = c.ease || "smooth"; if (c.scale2 == null) c.scale2 = c.scale; if (c.x2 == null) c.x2 = c.x; if (c.y2 == null) c.y2 = c.y; if (c.rot2 == null) c.rot2 = c.rot; fn(); }); mp.appendChild(b); };
    mk2("Slow zoom in", "Grows a little across the clip", () => { c.scale2 = c.scale * 1.15; c.x2 = c.x; c.y2 = c.y; });
    mk2("Slow zoom out", "Starts a little larger and settles", () => { c.scale2 = c.scale; c.scale = c.scale * 1.15; c.x2 = c.x; c.y2 = c.y; });
    mk2("In from the left", "Slides in from outside the frame", () => { c.x2 = c.x; c.y2 = c.y; c.x = -1.2; });
    mk2("In from the right", "Slides in from outside the frame", () => { c.x2 = c.x; c.y2 = c.y; c.x = 1.2; });
    mk2("In from below", "Slides up from outside the frame", () => { c.x2 = c.x; c.y2 = c.y; c.y = 1.2; });
    mk2("Swap start and end", "The movement plays the other way round", () => { [c.scale, c.scale2] = [c.scale2, c.scale]; [c.x, c.x2] = [c.x2, c.x]; [c.y, c.y2] = [c.y2, c.y]; [c.rot, c.rot2] = [c.rot2, c.rot]; });
    box.appendChild(mp);
    field(box, "See-through", c.opacity, { slider: true, min: 0, max: 1, step: 0.01, k: 100, hard: 1, set: (v, l) => setProp(c, "opacity", clamp(v, 0, 1), l) });
    if (c.kind !== "text") {
      const s = srcSize(c), k = cropOf(c), cw = s ? Math.round(s.w * (1 - k.l - k.r) / 2) * 2 : 0, ch = s ? Math.round(s.h * (1 - k.t - k.b) / 2) * 2 : 0, cropped = k.l + k.r + k.t + k.b > 0.0005;
      box.appendChild(el("div", "isec", "Crop"));
      if (s) box.appendChild(el("div", "inote", (cropped ? "Kept: " + cw + "×" + ch + " of " : "Whole picture: ") + s.w + "×" + s.h + ". Shown at " + Math.round(Math.min(P.w / cw, P.h / ch) * c.scale * 100) + "% of its real size" + (Math.min(P.w / cw, P.h / ch) * c.scale > 1.001 ? " (enlarged: softer)." : Math.min(P.w / cw, P.h / ch) * c.scale < 0.999 ? " (shrunk)." : " (pixel for pixel: nothing lost).")));
      const cb2 = el("div", "ibtns"), mk = (t, tip, fn, cls) => { const b = el("button", (cls || "ghost") + " small", t); b.title = tip; b.onclick = fn; cb2.appendChild(b); return b; };
      if (c.cm) box.appendChild(el("div", "inote", "The kept part moves across the clip."));
      mk("Crop on the picture", "Draw the part to keep on the monitor", () => cropMode(c), "");
      if (cropped) mk("Remove the crop", "Back to the whole picture", () => change(() => stopCrop(c, { l: 0, r: 0, t: 0, b: 0 })));
      if (s) mk("Frame = this size", "Makes the project " + cw + "×" + ch + ": the kept part fills the frame pixel for pixel, nothing is lost", () => change(() => { P.w = cw; P.h = ch; P.sized = true; c.scale = 1; c.x = 0; c.y = 0; sizeView(); }));
      if (s) mk("Real size (1:1)", "One pixel of the video = one pixel of the frame. Whatever sticks out of the frame is cut off; move it with Left / right and Up / down", () => change(() => { c.scale = 1 / Math.min(P.w / cw, P.h / ch); }));
      mk("Fill the frame", "Enlarges or shrinks the kept part until it covers the whole frame", () => change(() => { const a = cw || 16, b = ch || 9; c.scale = Math.max(P.w / a, P.h / b) / Math.min(P.w / a, P.h / b); c.x = 0; c.y = 0; }));
      box.appendChild(cb2);
      box.appendChild(el("div", "isec", "Colour"));
      field(box, "Brightness", c.bright, { slider: true, min: 0, max: 2, step: 0.01, k: 100, hard: 4, set: (v, l) => setProp(c, "bright", Math.max(0, v), l) });
      field(box, "Contrast", c.contrast, { slider: true, min: 0, max: 2, step: 0.01, k: 100, hard: 4, set: (v, l) => setProp(c, "contrast", Math.max(0, v), l) });
      field(box, "Saturation", c.sat, { slider: true, min: 0, max: 2, step: 0.01, k: 100, hard: 3, set: (v, l) => setProp(c, "sat", Math.max(0, v), l) });
      field(box, "Hue", c.hue || 0, { slider: true, min: -180, max: 180, step: 1, loose: true, set: (v, l) => setProp(c, "hue", clamp(v, -180, 180), l) });
      field(box, "Blur", c.blur || 0, { slider: true, min: 0, max: 40, step: 0.5, hard: 100, set: (v, l) => setProp(c, "blur", Math.max(0, v), l) });
      if (c.kind !== "text") {
        box.appendChild(el("div", "isec", "Blur an area"));
        field(box, "Area", c.azOn ? "1" : "0", { options: [["0", "None"], ["1", "A rectangle (a face, a name, a number plate)"]], set: (v) => change(() => { c.azOn = v === "1"; if (c.azOn && !c.az) { c.az = { x: 0.35, y: 0.3, w: 0.3, h: 0.3 }; c.azS = 24; } }) });
        if (c.azOn && c.az) {
          const A = (k, label, max) => field(box, label, c.az[k], { slider: true, min: k === "w" || k === "h" ? 0.02 : 0, max: max, step: 0.005, k: 100, set: (v, l) => { const n = Object.assign({}, c.az); n[k] = clamp(v, 0, 1); if (n.x + n.w > 1) { if (k === "x") n.w = Math.max(0.02, 1 - n.x); else n.x = Math.max(0, 1 - n.w); } if (n.y + n.h > 1) { if (k === "y") n.h = Math.max(0.02, 1 - n.y); else n.y = Math.max(0, 1 - n.h); } setProp(c, "az", n, l); } });
          A("x", "From the left", 0.98); A("y", "From the top", 0.98); A("w", "Width", 1); A("h", "Height", 1);
          field(box, "How strong", c.azS || 24, { slider: true, min: 2, max: 80, step: 1, set: (v, l) => setProp(c, "azS", clamp(v, 2, 80), l) });
          box.appendChild(el("div", "inote", "In % of the clip's picture. The area stays where it is: it doesn't follow something that moves."));
        }
        box.appendChild(el("div", "isec", "Green screen"));
        field(box, "Remove a colour", c.keyOn ? "1" : "0", { options: [["0", "No"], ["1", "Yes: that colour becomes see-through"]], set: (v) => change(() => { c.keyOn = v === "1"; if (c.keyOn) { if (!c.keyColor) c.keyColor = "#00ff00"; if (!c.keyTol) c.keyTol = 0.12; } }) });
        if (c.keyOn) {
          field(box, "The colour", c.keyColor || "#00ff00", { type: "color", set: (v, l) => setProp(c, "keyColor", v, l) });
          field(box, "How close", c.keyTol || 0.12, { slider: true, min: 0.02, max: 0.5, step: 0.01, k: 100, set: (v, l) => setProp(c, "keyTol", clamp(v, 0.01, 1), l) });
          box.appendChild(el("div", "inote", "Higher removes more shades of that colour. Put the clip on a row above what should show through."));
        }
      }
      const pr = el("div", "ibtns"); [["Black & white", { sat: 0 }], ["Warm", { hue: -12, sat: 1.15 }], ["Cold", { hue: 14, sat: 0.9 }], ["Punchy", { contrast: 1.25, sat: 1.3 }], ["Faded", { contrast: 0.85, sat: 0.75, bright: 1.08 }], ["Normal", { sat: 1, hue: 0, contrast: 1, bright: 1, blur: 0 }]].forEach(([t, v]) => { const b = el("button", "ghost small", t); b.onclick = () => change(() => Object.assign(c, { sat: 1, hue: 0, contrast: 1, bright: 1 }, v)); pr.appendChild(b); });
      box.appendChild(pr);
    }
  }
  if (more.size) box.insertBefore(el("div", "inote", (more.size + 1) + " clips selected: they move and delete together. These settings are for " + (c.kind === "text" ? "this one" : "“" + c.name + "”") + "."), box.firstChild);
  const bt = el("div", "ibtns"), rs = el("button", "ghost small", "Reset");
  if (c.link && partnerOf(c)) { const ul = el("button", "ghost small", "Unlink picture and sound"); ul.title = "They stop moving and being cut together"; ul.onclick = () => change(() => { const p = partnerOf(c); if (p) delete p.link; delete c.link; more = new Set(); }); bt.appendChild(ul); } rs.onclick = () => change(() => Object.assign(c, DEF, av ? { speed: c.speed } : {})); bt.appendChild(rs);
  if (!m && c.kind !== "text" && c.kind !== "still") bt.appendChild(el("span", "empty", "The file for this clip is missing. Add it again (same name) and the clip finds it."));
  box.appendChild(bt);
}

/* ---- cropping on the picture: the whole source is shown on the monitor and the part to keep is drawn on it ---- */
let cropDraw = null;          // while cropping: draws the crop screen again whenever the monitor gets a new picture (it loaded, or the playhead moved)
const cropping = () => !!document.querySelector(".cropov");
const picOf = (c) => !!c && (c.kind === "video" || c.kind === "image" || c.kind === "still");
/** The Crop button and R: the picked clip (or the picture that goes with a picked sound), else the front picture under the playhead */
function cropHere() {
  if (cropping()) return;
  const open = (c) => picOf(c) && !(trackOf(c) || {}).locked, s = sel && clipById(sel);
  let c = [s, partnerOf(s), ...selClips()].find(open);
  if (!c) for (const tr of P.tracks) { if (tr.type !== "video" || tr.hidden || tr.locked) continue; c = tr.clips.find((o) => picOf(o) && T >= o.start - 1e-4 && T < o.start + o.dur); if (c) break; }
  if (!c) { toast(allClips().some(picOf) ? "Pick a video on the timeline first, or put the playhead over one" : "Add a video to the timeline first"); return; }
  pick(c.id, false); drawTimeline(); drawInspector(); cropMode(c);
}
function cropMode(c) {
  if (cropping()) return;
  const s = srcSize(c), p = c.kind === "still" ? { el: stillFor(c), kind: "image" } : playerFor(c); if (!p || !p.el || !s) { toast("The file for this clip is missing"); return; }
  pause(); if (!(T >= c.start && T < c.start + c.dur)) seek(c.start + Math.min(c.dur / 2, 0.5));
  // the other parts of the same video (after a Split): cropped the same way, unless they already have a crop of their own
  const kA = cropAt(c, c.start), kB = cropAt(c, c.start + c.dur), same = (o) => { const k = o.start > c.start ? kB : kA, q = cropOf(o); return !o.cm && ["l", "r", "t", "b"].every((n) => Math.abs(q[n] - k[n]) < 1e-6); }, parts = c.kind === "still" ? [] : allClips().filter((o) => o !== c && picOf(o) && o.media === c.media && !(trackOf(o) || {}).locked);
  const partsLb = el("label", "cropfit"), partsCb = el("input"); partsCb.type = "checkbox"; partsCb.checked = parts.length > 0 && parts.every(same); partsLb.appendChild(partsCb); partsLb.appendChild(document.createTextNode("All " + (parts.length + 1) + " parts of this video"));
  const screen = $("screen"), ov = el("div", "cropov"), cv = el("canvas"), barx = el("div", "cropbar"), x = cv.getContext("2d");
  const src = () => (players.get(c.id) || p).el;          // the playhead went away and came back: the clip has a new player
  let r = { x: kA.l, y: kA.t, w: 1 - kA.l - kA.r, h: 1 - kA.t - kA.b }, shape = "free";
  // the kept part can move: a spot at the clip's start ("a") and one at its end ("b"), the same size; r is the one being placed
  const spot = { a: { x: kA.l, y: kA.t }, b: { x: kB.l, y: kB.t } }; let at = "a", apart = !!c.cm;          // apart: the end has been placed on its own (until then both spots follow the box)
  const mvLb = el("label", "cropfit"), mvCb = el("input"), stB = el("button", "ghost small", "Start spot"), enB = el("button", "ghost small", "End spot"), pace = el("select"), mvBox = el("span", "cropmv");
  mvCb.type = "checkbox"; mvCb.checked = !!c.cm; mvLb.title = "The kept part goes from one spot to another across the clip, to follow someone"; mvLb.appendChild(mvCb); mvLb.appendChild(document.createTextNode("Moves across the clip"));
  stB.title = "Where the kept part is at the clip's start"; enB.title = "Where the kept part is at the clip's end";
  [["smooth", "Smooth: eases in and out"], ["linear", "Even"]].forEach(([v, t]) => { const o = el("option", "", t); o.value = v; pace.appendChild(o); }); pace.value = c.cease === "linear" ? "linear" : "smooth"; pace.title = "Pace";
  mvBox.appendChild(stB); mvBox.appendChild(enB); mvBox.appendChild(pace);
  const keepSpot = () => { if (apart) spot[at] = { x: r.x, y: r.y }; else spot.a = spot.b = { x: r.x, y: r.y }; };
  const goSpot = (n, look) => { keepSpot(); if (n === "b") apart = true; at = n; r = { x: clamp(spot[n].x, 0, 1 - r.w), y: clamp(spot[n].y, 0, 1 - r.h), w: r.w, h: r.h }; stB.classList.toggle("on", n === "a"); enB.classList.toggle("on", n === "b"); if (look) seek(n === "a" ? c.start : c.start + c.dur - frame()); draw(); };
  stB.onclick = () => goSpot("a", true); enB.onclick = () => goSpot("b", true);
  mvCb.onchange = () => { mvBox.hidden = !mvCb.checked; if (mvCb.checked) { apart = false; at = "a"; goSpot("a", true); } else goSpot("a", false); room(); };
  const ratio = () => (shape === "frame" ? P.w / P.h : shape === "src" ? s.w / s.h : shape === "169" ? 16 / 9 : shape === "916" ? 9 / 16 : shape === "11" ? 1 : shape === "43" ? 4 / 3 : shape === "219" ? 21 / 9 : 0);
  const sel2 = el("select"); [["free", "Any shape"], ["169", "16:9"], ["219", "21:9"], ["43", "4:3"], ["916", "9:16 (vertical)"], ["11", "Square"], ["frame", "Shape of the frame (" + P.w + "×" + P.h + ")"], ["src", "Shape of the video"]].forEach(([v, t]) => { const o = el("option", "", t); o.value = v; sel2.appendChild(o); });
  const info = el("span", "cropinfo"), ok = el("button", "small", "Done"), no = el("button", "ghost small", "Cancel"), all = el("button", "ghost small", "Whole picture"); no.setAttribute("data-back", "");          // the phone's Back button cancels
  // the exact size in pixels: type it (1920 × 1080) or pick one, and the box takes that size; then drag it into place
  const wIn = el("input"), hIn = el("input"), sizes = el("select"), fit = el("label", "cropfit"), fitCb = el("input");
  [wIn, hIn].forEach((i) => { i.type = "number"; i.min = 16; i.step = 2; i.className = "croppx"; });
  [["", "Exact size…"], ["1920x1080", "1920 × 1080"], ["2560x1440", "2560 × 1440"], ["3840x2160", "3840 × 2160"], ["1280x720", "1280 × 720"], ["1080x1920", "1080 × 1920"], ["1080x1080", "1080 × 1080"]].forEach(([v, t]) => { const o = el("option", "", t); o.value = v; if (v) { const [a, b] = v.split("x").map(Number); o.disabled = a > s.w || b > s.h; } sizes.appendChild(o); });
  fitCb.type = "checkbox"; fitCb.checked = !allClips().some((o) => picOf(o) && o !== c && !(partsCb.checked && parts.includes(o)));          // other pictures on the timeline: the frame stays theirs unless it's ticked
   fit.appendChild(fitCb); fit.appendChild(document.createTextNode("Make the frame this size (nothing is scaled)"));
  const setPx = (pw, ph) => {              // the box becomes exactly pw × ph pixels of the video, around the same middle
    pw = clamp(Math.round(pw) || 16, 16, s.w); ph = clamp(Math.round(ph) || 16, 16, s.h);
    const w = pw / s.w, h = ph / s.h, cx = r.x + r.w / 2, cy = r.y + r.h / 2;
    r = { x: clamp(cx - w / 2, 0, 1 - w), y: clamp(cy - h / 2, 0, 1 - h), w, h }; shape = "free"; sel2.value = "free"; draw();
  };
  wIn.onchange = () => setPx(+wIn.value, +hIn.value); hIn.onchange = () => setPx(+wIn.value, +hIn.value);
  sizes.onchange = () => { if (sizes.value) { const [a, b] = sizes.value.split("x").map(Number); setPx(a, b); } sizes.value = ""; };
  barx.appendChild(sel2); barx.appendChild(sizes); barx.appendChild(wIn); barx.appendChild(el("span", "cropinfo", "×")); barx.appendChild(hIn); barx.appendChild(info); barx.appendChild(mvLb); barx.appendChild(mvBox); mvBox.hidden = !mvCb.checked; barx.appendChild(el("span", "grow")); if (parts.length) barx.appendChild(partsLb); barx.appendChild(fit); barx.appendChild(all); barx.appendChild(no); barx.appendChild(ok);
  ov.appendChild(cv); ov.appendChild(barx); screen.appendChild(ov); document.body.classList.add("cropping");          // the clip's settings and the play buttons make room: they lay over Done and Cancel
  const fitShape = () => {              // the box takes the wanted shape, as large as fits around its middle
    const q = ratio(); if (!q) return; const cx = r.x + r.w / 2, cy = r.y + r.h / 2; let w = r.w, h = w * s.w / s.h / q;
    if (h > 1) { h = 1; w = h * q * s.h / s.w; } if (w > 1) { w = 1; h = w * s.w / s.h / q; }
    r = { x: clamp(cx - w / 2, 0, 1 - w), y: clamp(cy - h / 2, 0, 1 - h), w, h };
  };
  // too little room in the monitor (a small window, big text, a phone): the crop screen takes the whole window
  const room = () => { ov.classList.remove("full"); if (ov.clientHeight - barx.offsetHeight - 24 < 320) ov.classList.add("full"); draw(); };
  const draw = () => {
    const bw = Math.max(40, ov.clientWidth - 16), bh = Math.max(40, ov.clientHeight - barx.offsetHeight - 24), f = Math.min(bw / s.w, bh / s.h), dpr = window.devicePixelRatio || 1;
    cv.style.width = Math.round(s.w * f) + "px"; cv.style.height = Math.round(s.h * f) + "px"; cv.width = Math.round(s.w * f * dpr); cv.height = Math.round(s.h * f * dpr);
    const W = cv.width, H = cv.height, e = src();
    try { x.drawImage(e, 0, 0, W, H); } catch (err) {}
    x.fillStyle = "rgba(0,0,0,.62)"; x.fillRect(0, 0, W, H);
    try { const ew = p.kind === "image" ? e.naturalWidth : e.videoWidth, eh = p.kind === "image" ? e.naturalHeight : e.videoHeight; x.drawImage(e, r.x * ew, r.y * eh, r.w * ew, r.h * eh, r.x * W, r.y * H, r.w * W, r.h * H); } catch (err) {}
    x.strokeStyle = "#e3b341"; x.lineWidth = 2 * dpr; x.strokeRect(r.x * W, r.y * H, r.w * W, r.h * H);
    x.fillStyle = "#e3b341"; const hs = 6 * dpr; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b]) => x.fillRect((r.x + a * r.w) * W - hs, (r.y + b * r.h) * H - hs, hs * 2, hs * 2));
    x.strokeStyle = "rgba(227,179,65,.35)"; x.lineWidth = dpr; for (let i = 1; i < 3; i++) { x.beginPath(); x.moveTo((r.x + r.w * i / 3) * W, r.y * H); x.lineTo((r.x + r.w * i / 3) * W, (r.y + r.h) * H); x.moveTo(r.x * W, (r.y + r.h * i / 3) * H); x.lineTo((r.x + r.w) * W, (r.y + r.h * i / 3) * H); x.stroke(); }
    if (mvCb.checked && apart && !whole()) {          // the other spot, dashed, and the way between the two
      const o = spot[at === "a" ? "b" : "a"], ox = clamp(o.x, 0, 1 - r.w), oy = clamp(o.y, 0, 1 - r.h);
      if (Math.abs(ox - r.x) + Math.abs(oy - r.y) > 0.002) { x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = 1.5 * dpr; x.setLineDash([7 * dpr, 5 * dpr]); x.strokeRect(ox * W, oy * H, r.w * W, r.h * H); x.beginPath(); x.moveTo((r.x + r.w / 2) * W, (r.y + r.h / 2) * H); x.lineTo((ox + r.w / 2) * W, (oy + r.h / 2) * H); x.stroke(); x.setLineDash([]); }
    }
    const pw = Math.round(r.w * s.w / 2) * 2, ph = Math.round(r.h * s.h / 2) * 2;
    if (document.activeElement !== wIn) wIn.value = pw; if (document.activeElement !== hIn) hIn.value = ph;
    info.textContent = "pixels of the video" + (fitCb.checked ? "" : pw >= P.w && ph >= P.h ? " · enough for the " + P.w + "×" + P.h + " frame" : " · smaller than the " + P.w + "×" + P.h + " frame: it will be enlarged");
  };
  // the magnifier: while an edge is dragged (or nudged with the arrow keys), the pixels around it, 8 times larger
  const loupe = el("canvas", "croploupe"), lx = loupe.getContext("2d"), LS = 200, ZOOM = 8; loupe.width = LS; loupe.height = LS; loupe.hidden = true; ov.appendChild(loupe);
  const showLoupe = (fx, fy, cx, cy) => {         // fx, fy: the spot in the video (0..1); cx, cy: where the pointer is on screen
    const e = src(), ew = p.kind === "image" ? e.naturalWidth : e.videoWidth, eh = p.kind === "image" ? e.naturalHeight : e.videoHeight; if (!ew) return;
    const n = LS / ZOOM, sx = fx * ew - n / 2, sy = fy * eh - n / 2;
    lx.imageSmoothingEnabled = false; lx.fillStyle = "#000"; lx.fillRect(0, 0, LS, LS);
    try { lx.drawImage(e, sx, sy, n, n, 0, 0, LS, LS); } catch (err) {}
    lx.fillStyle = "rgba(0,0,0,.55)";          // what is cut off is darker, like on the big picture
    const X0 = (r.x * ew - sx) * ZOOM, X1 = ((r.x + r.w) * ew - sx) * ZOOM, Y0 = (r.y * eh - sy) * ZOOM, Y1 = ((r.y + r.h) * eh - sy) * ZOOM;
    if (X0 > 0) lx.fillRect(0, 0, Math.min(LS, X0), LS); if (X1 < LS) lx.fillRect(Math.max(0, X1), 0, LS, LS);
    const xa = Math.max(0, X0), xb = Math.min(LS, X1); if (xb > xa) { if (Y0 > 0) lx.fillRect(xa, 0, xb - xa, Math.min(LS, Y0)); if (Y1 < LS) lx.fillRect(xa, Math.max(0, Y1), xb - xa, LS); }
    lx.strokeStyle = "#e3b341"; lx.lineWidth = 2; lx.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
    lx.fillStyle = "rgba(0,0,0,.7)"; lx.fillRect(0, LS - 20, LS, 20); lx.fillStyle = "#e3b341"; lx.font = "12px system-ui"; lx.textBaseline = "middle";
    lx.fillText("x " + Math.round(fx * s.w) + "  y " + Math.round(fy * s.h) + "  ·  " + Math.round(r.w * s.w) + "×" + Math.round(r.h * s.h), 6, LS - 10);
    const o = ov.getBoundingClientRect(), k = zoomK(); let px2 = (cx - o.left) / k + 24, py2 = (cy - o.top) / k + 24;      // beside the pointer, kept inside the monitor
    if (px2 + LS > o.width / k - 4) px2 = (cx - o.left) / k - LS - 24; if (py2 + LS > o.height / k - 4) py2 = (cy - o.top) / k - LS - 24;
    loupe.style.left = Math.max(4, px2) + "px"; loupe.style.top = Math.max(4, py2) + "px"; loupe.hidden = false;
  };
  let loupeT = 0;
  const whole = () => r.w > 0.999 && r.h > 0.999;          // nothing cropped yet: there is nothing to move, so a drag anywhere draws the part to keep
  cv.onpointerdown = (ev) => {
    ev.preventDefault(); const b = cv.getBoundingClientRect(), px = (ev.clientX - b.left) / b.width, py = (ev.clientY - b.top) / b.height, reach = ev.pointerType === "touch" ? 26 : 12, near = reach / b.width, nearY = reach / b.height, q = ratio(), r0 = Object.assign({}, r);
    // which edge is under the pointer: left / right, top / bottom (a corner is two at once)
    const inY = py > r.y - nearY && py < r.y + r.h + nearY, inX = px > r.x - near && px < r.x + r.w + near;
    const hx = inY && Math.abs(px - r.x) < near ? 0 : inY && Math.abs(px - (r.x + r.w)) < near ? 1 : null, hy = inX && Math.abs(py - r.y) < nearY ? 0 : inX && Math.abs(py - (r.y + r.h)) < nearY ? 1 : null;
    const inside = px > r.x && px < r.x + r.w && py > r.y && py < r.y + r.h, mode = hx !== null || hy !== null ? "size" : inside && !whole() ? "move" : "new";
    const ax = mode === "new" ? px : hx === null ? null : r.x + (1 - hx) * r.w, ay = mode === "new" ? py : hy === null ? null : r.y + (1 - hy) * r.h;      // the edges that stay put
    try { cv.setPointerCapture(ev.pointerId); } catch (err) {}
    const move = (e2) => {
      const mx = clamp((e2.clientX - b.left) / b.width, 0, 1), my = clamp((e2.clientY - b.top) / b.height, 0, 1);
      if (mode === "move") r = { x: clamp(r0.x + mx - px, 0, 1 - r0.w), y: clamp(r0.y + my - py, 0, 1 - r0.h), w: r0.w, h: r0.h };
      else {
        let w = ax === null ? r0.w : Math.abs(mx - ax), h = ay === null ? r0.h : Math.abs(my - ay), x = ax === null ? r0.x : mx >= ax ? ax : ax - w, y = ay === null ? r0.y : my >= ay ? ay : ay - h;
        if (q) {                         // a fixed shape: the other side follows
          if (ax === null) { w = Math.min(1, h * q * s.h / s.w); h = w * s.w / s.h / q; x = clamp(r0.x + r0.w / 2 - w / 2, 0, 1 - w); y = my >= ay ? ay : ay - h; }
          else { h = w * s.w / s.h / q; const maxH = ay === null ? 1 : my >= ay ? 1 - ay : ay; if (h > maxH) { h = maxH; w = h * q * s.h / s.w; x = mx >= ax ? ax : ax - w; } y = ay === null ? clamp(r0.y + r0.h / 2 - h / 2, 0, 1 - h) : my >= ay ? ay : ay - h; }
        }
        if (w < 0.01 || h < 0.01) return;
        r = { x, y, w, h };
      }
      draw();
      // the magnifier looks at the edge being dragged (the box's top-left corner while the whole box is moved)
      const fx = mode === "move" ? r.x : ax === null ? mx : mx >= ax ? r.x + r.w : r.x, fy = mode === "move" ? r.y : ay === null ? my : my >= ay ? r.y + r.h : r.y;
      clearTimeout(loupeT); showLoupe(fx, fy, e2.clientX, e2.clientY);
    };
    const up = () => { cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up); loupe.hidden = true; };
    cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
  };
  cv.onpointermove = (ev) => {             // the pointer shows what a drag would do
    if (ev.buttons) return; const b = cv.getBoundingClientRect(), px = (ev.clientX - b.left) / b.width, py = (ev.clientY - b.top) / b.height, near = 12 / b.width, nearY = 12 / b.height;
    const inY = py > r.y - nearY && py < r.y + r.h + nearY, inX = px > r.x - near && px < r.x + r.w + near;
    const hx = inY && (Math.abs(px - r.x) < near ? 0 : Math.abs(px - (r.x + r.w)) < near ? 1 : null), hy = inX && (Math.abs(py - r.y) < nearY ? 0 : Math.abs(py - (r.y + r.h)) < nearY ? 1 : null);
    const X = typeof hx === "number", Y = typeof hy === "number";
    cv.style.cursor = X && Y ? (hx === hy ? "nwse-resize" : "nesw-resize") : X ? "ew-resize" : Y ? "ns-resize" : !whole() && px > r.x && px < r.x + r.w && py > r.y && py < r.y + r.h ? "move" : "crosshair";
  };
  // arrow keys: the box moves one pixel of the video at a time (Shift: 10), with the magnifier on its top-left corner
  const keys = (e) => {
    if ($("edit").hidden || document.querySelector("dialog[open]") || (e.target.tagName === "BUTTON" && e.key === "Enter")) return;
    if (!/^Arrow/.test(e.key) || /^(INPUT|SELECT)$/.test(e.target.tagName)) { if (e.key === "Escape") { e.stopPropagation(); close(); } else if (e.key === "Enter" && !/^(INPUT|SELECT)$/.test(e.target.tagName)) { e.stopPropagation(); ok.click(); } return; }
    e.preventDefault(); e.stopPropagation(); const n = e.shiftKey ? 10 : 1, dx = (e.key === "ArrowLeft" ? -n : e.key === "ArrowRight" ? n : 0) / s.w, dy = (e.key === "ArrowUp" ? -n : e.key === "ArrowDown" ? n : 0) / s.h;
    r = Object.assign({}, r, { x: clamp(r.x + dx, 0, 1 - r.w), y: clamp(r.y + dy, 0, 1 - r.h) }); draw();
    const b = cv.getBoundingClientRect(); showLoupe(r.x, r.y, b.left + r.x * b.width, b.top + r.y * b.height); clearTimeout(loupeT); loupeT = setTimeout(() => { loupe.hidden = true; }, 1500);
  };
  document.addEventListener("keydown", keys, true);
  sel2.onchange = () => { shape = sel2.value; fitShape(); draw(); };
  all.onclick = () => { r = { x: 0, y: 0, w: 1, h: 1 }; spot.a = spot.b = { x: 0, y: 0 }; shape = "free"; sel2.value = "free"; draw(); };
  const close = () => { cropDraw = null; document.body.classList.remove("cropping"); window.removeEventListener("resize", room); document.removeEventListener("keydown", keys, true); clearTimeout(loupeT); ov.remove(); };
  no.onclick = close;
  fitCb.onchange = draw;
  ok.onclick = () => {
    close(); const pw = Math.round(r.w * s.w / 2) * 2, ph = Math.round(r.h * s.h / 2) * 2, others = partsCb.checked ? parts.map((o) => clipById(o.id)).filter(Boolean) : [];
    c = clipById(c.id); if (!c) { toast("That clip isn't on the timeline any more"); return; }          // looked up again: an Undo in between makes new clips
    change(() => {
      keepSpot(); const spotK = (n) => { const X = clamp(spot[n].x, 0, 1 - r.w), Y = clamp(spot[n].y, 0, 1 - r.h), k = { l: X, t: Y, r: Math.max(0, 1 - X - r.w), b: Math.max(0, 1 - Y - r.h) }; return k.l + k.r + k.t + k.b < 0.002 ? { l: 0, r: 0, t: 0, b: 0 } : k; };
      const a = spotK(mvCb.checked ? "a" : at), b = mvCb.checked ? spotK("b") : a; stopCrop(c, a); c.x = 0; c.y = 0; c.scale = 1;
      if (Math.abs(a.l - b.l) + Math.abs(a.t - b.t) > 0.0005) { c.cm = true; c.cl2 = b.l; c.ct2 = b.t; c.cease = pace.value; }
      for (const o of others) stopCrop(o, o.start > c.start ? b : a);          // the parts before it keep the first spot, the ones after it the last
      if (fitCb.checked) { P.w = pw; P.h = ph; P.sized = true; sizeView(); }
    });
    toast(fitCb.checked ? "Cropped, and the frame is now " + pw + "×" + ph + ": every pixel is kept." : "Cropped to " + pw + "×" + ph + ".", 4000);
  };
  window.addEventListener("resize", room);
  if (mvCb.checked) goSpot("a", true);
  room(); cropDraw = draw;
}

/* ---- project files ---- */
function serial() {
  const used = new Set(allClips().map((c) => c.media).filter(Boolean)), media = [...MEDIA.values()].filter((m) => used.has(m.id)).map((m) => ({ id: m.id, name: m.name, path: m.path || "", size: m.size || 0, kind: m.kind }));
  const stills = {}; for (const c of allClips()) if (c.kind === "still" && STILLS.has(c.still)) stills[c.still] = STILLS.get(c.still);
  return JSON.stringify({ app: "aGoldenEditor", v: 1, project: P, media, stills });
}
/* The draft of the project that's open has a name of its own (several projects can be open, each in its tab). When another
   project takes its place, the draft goes too, unless "Save as draft" was picked for it. */
let draftKey = uid() + uid(), draftKept = false;
function leaveDraft(key) { if (WIN && !draftKept && key !== draftKey) window.ed.draftClear(draftKey); draftKey = key || uid() + uid(); draftKept = false; }
async function loadSerial(json, file, name, key) {
  let j; try { j = JSON.parse(json); } catch (e) { toast("That project file is damaged."); return false; }
  if (!j || !j.project || !Array.isArray(j.project.tracks)) { toast("That isn't an aGoldenEditor project."); return false; }
  pause(); dropPlayers(); leaveDraft(key); MEDIA.clear(); P = j.project; sel = null; undo = []; redo = []; T = 0;
  for (const k in j.stills || {}) STILLS.set(k, j.stills[k]);
  const map = {};
  if (WIN) { const paths = (j.media || []).filter((m) => m.path), list = paths.length ? await window.ed.addPaths(paths.map((m) => m.path)) : []; paths.forEach((m, i) => { const r = list[i]; if (r && !r.error) { addMedia(r); map[m.id] = r.id; } }); }
  let missing = 0;
  for (const c of allClips()) { if (c.kind === "text" || c.kind === "still") continue; if (map[c.media]) c.media = map[c.media]; else missing++; }
  projFile = file || ""; projName = name ? name.replace(/\.agedit$/i, "") : "Untitled"; setDirty(false); sizeView(); drawBin(); refresh(); fitZoom();
  if (missing) toast(missing + " clip" + (missing > 1 ? "s have" : " has") + " no file. Add the file" + (missing > 1 ? "s" : "") + " again and they are found.", 6000);
  return true;
}
async function saveProject(as) {
  if (WIN) { const r = await window.ed.saveProject(serial(), projFile, !!as); if (!r || !r.ok) { if (r && r.error) toast(r.error); return false; } projFile = r.path; projName = r.name.replace(/\.agedit$/i, ""); setDirty(false); draftKept = false; window.ed.draftClear(draftKey); toast("Saved"); return true; }
  store.set("ed-project", serial()); setDirty(false); toast("Saved on this device"); return true;
}
async function openProject(file) {
  if (typeof file === "string" && window.tabWith && tabWith(file)) return;          // open already: its tab comes to the front, this one stays as it is
  if (dirty && !(await askLeave())) return;
  if (WIN) { const r = await window.ed.openProject(typeof file === "string" ? file : ""); if (r && r.ok) loadSerial(r.json, r.path, r.name); else if (r && r.error) toast(r.error); return; }
  const j = store.get("ed-project", ""); if (j) loadSerial(j, "", "Saved project"); else toast("Nothing saved on this device yet");
}
async function newProject() { if (dirty && !(await askLeave())) return; emptyProject(); }
function emptyProject() { pause(); dropPlayers(); leaveDraft(); MEDIA.clear(); P = blank(); sel = null; undo = []; redo = []; T = 0; projFile = ""; projName = "Untitled"; setDirty(false); sizeView(); drawBin(); refresh(); }
/** Unsaved changes: Save, Save as draft, Don't save, or stay. Resolves true when it's fine to go on. */
function askLeave() {
  return new Promise((done) => {
    const d = el("dialog"); d.style.cssText = "background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:18px;max-width:420px";
    d.appendChild(el("b", "", "This project has changes that aren't saved.")); const row = el("div", "ibtns"); row.style.marginTop = "14px";
    const mk = (t, cls, fn) => { const b = el("button", cls + " small", t); b.onclick = async () => { d.close(); d.remove(); done(await fn()); }; row.appendChild(b); };
    mk("Save", "", () => saveProject(false)); mk("Save as draft", "ghost", async () => { await saveDraft(); draftKept = true; return true; }); mk("Don't save", "ghost", () => { draftKept = false; return true; }); mk("Cancel", "ghost", () => false);
    d.appendChild(row); document.body.appendChild(d); d.showModal();
  });
}
/* Settings → Remember my recent projects (Windows and Linux): kept by the app on this computer; off = nothing is
   remembered and the list isn't shown. Turning it off asks whether to clear what's already on the list. */
function askClearRecent(n) {
  return new Promise((done) => {
    const d = el("dialog"); d.style.cssText = "background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:18px;max-width:420px";
    d.appendChild(el("b", "", "Recent projects are off now. Clear the " + n + " project" + (n === 1 ? "" : "s") + " already on the list?"));
    const sm = el("div", "", "Only the list is cleared: the project files stay where they are."); sm.style.cssText = "font-size:13px;color:var(--dim);margin-top:6px"; d.appendChild(sm);
    const row = el("div", "ibtns"); row.style.marginTop = "14px";
    const mk = (t, cls, v) => { const b = el("button", cls + " small", t); b.type = "button"; b.onclick = () => { d.close(); d.remove(); done(v); }; row.appendChild(b); };
    mk("Clear the list", "", true); mk("Keep it", "ghost", false);
    d.addEventListener("cancel", () => { d.remove(); done(false); });
    d.appendChild(row); document.body.appendChild(d); d.showModal();
  });
}
if (!(WIN && window.ed.recentOpt)) $("recentRow").remove();      // the phone app has no recent list
else {
  window.ed.recentOpt().then((r) => { $("sRecent").checked = !!(r && r.on); });
  $("sRecent").onchange = async () => {
    const on = $("sRecent").checked, r = await window.ed.recentOpt();
    const clear = !on && r && r.n > 0 ? await askClearRecent(r.n) : false;
    await window.ed.recentSet(on, clear); if (clear) toast("The recent projects list is cleared.");
  };
}
/* ---- Settings → Tools: ffmpeg (Windows and Linux). Missing: a note in Edit, "Get it" (Windows) or the command (Linux) */
async function ffDraw() {
  if (!WIN || !window.native || !window.native.ffStatus) return;
  const s = await window.native.ffStatus(); $("toolsCard").hidden = false; $("ffBar").hidden = !!s.path;
  // ffmpeg found now, gone, or another one chosen: the Export tab asks again what it can encode
  if (ffDraw.had !== undefined && ffDraw.had !== (s.path || "") && window.expRetools) window.expRetools(); ffDraw.had = s.path || "";
  const where = { chosen: "Your choice: ", own: "Got with Get it: ", installed: "Found: ", path: "Found (PATH): " }[s.how] || "Found: ";
  $("ffState").textContent = s.path ? (s.bundled ? "Comes with the app." : where + s.path) : "Not found on this computer." + (s.apt ? " Install it with: " + s.apt : "") + (s.looked && s.looked.length ? " Looked in: " + s.looked.join(" · ") : "");
  const a = $("ffActs"); a.textContent = "";
  if (s.get) { const g = el("button", "small", "Get it"); g.type = "button"; g.onclick = () => ffGet(g); a.appendChild(g); }
  // a copy already on this computer, anywhere: remembered on this device only
  if (!s.bundled && window.native.toolChoose) { const ch = el("button", "ghost small", s.path ? "Use another file…" : "Choose a file…"); ch.type = "button"; ch.onclick = async () => { const r = await window.native.toolChoose("ffmpeg"); if (r && r.ok) { toast("ffmpeg: " + r.path); ffDraw(); } else if (r && r.error) toast(r.error, 5000); }; a.appendChild(ch); }
  if (s.chosen) { const fg = el("button", "ghost small", "Forget my choice"); fg.type = "button"; fg.onclick = async () => { await window.native.toolForget("ffmpeg"); ffDraw(); }; a.appendChild(fg); }
  if (!s.path) { const w = el("button", "ghost small", "Its website"); w.type = "button"; w.onclick = () => window.native.ffSite(); a.appendChild(w); const c = el("button", "ghost small", "Check again"); c.type = "button"; c.onclick = ffDraw; a.appendChild(c); }
}
function ffAsk(text) {
  return new Promise((done) => {
    const d = el("dialog"); d.style.cssText = "background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:18px;max-width:460px";
    d.appendChild(el("div", "", text)); const row = el("div", "ibtns"); row.style.marginTop = "14px";
    const mk = (t, cls, v) => { const b = el("button", cls + " small", t); b.type = "button"; b.onclick = () => { d.close(); d.remove(); done(v); }; row.appendChild(b); };
    mk("Download it", "", true); mk("Not now", "ghost", false); d.addEventListener("cancel", () => { d.remove(); done(false); });
    d.appendChild(row); document.body.appendChild(d); d.showModal();
  });
}
async function ffGet(btn) {
  btn.disabled = true; $("ffState").textContent = "Finding its newest official download…";
  const i = await window.native.ffInfo();
  if (!i || !i.ok) { $("ffState").textContent = "Couldn't find its download: " + ((i && i.error) || "no answer") + " Its website has it."; btn.disabled = false; return; }
  if (!(await ffAsk("ffmpeg " + i.version + ": this downloads " + i.file + " (" + (i.size ? Math.round(i.size / 1048576) + " MB" : "size unknown") + ") from " + i.host + " (BtbN's builds, GPL), into " + (i.folder || "the aGolden tools folder") + ". It's checked against the SHA-256 GitHub gives for it, then ffmpeg is unpacked into the aGolden tools folder (shared by every aGolden app on this computer) (nothing is installed in Windows)."))) { ffDraw(); btn.disabled = false; return; }
  const off = window.native.onFfProgress((pct, msg) => { $("ffState").textContent = msg + (pct ? " " + pct + "%" : ""); });
  try { const r = await window.native.ffGet(); if (!r || !r.ok) $("ffState").textContent = "It didn't work: " + ((r && r.error) || "no answer"); else { toast("ffmpeg is ready."); ffDraw(); } }
  finally { off(); btn.disabled = false; }
}
$("ffGo").onclick = () => { agTab("set"); $("toolsCard").scrollIntoView({ block: "center" }); };
ffDraw();
// back to the app (ffmpeg added outside it): looked at again, and the Export tab with it
{ let last = 0; window.addEventListener("focus", () => { if (Date.now() - last < 3000) return; last = Date.now(); ffDraw(); }); }
async function saveDraft() { const j = JSON.stringify({ file: projFile, name: projName, data: serial() }); if (WIN) await window.ed.draftSave(j, draftKey); else store.set("ed-draft", j); }
setInterval(() => { if (OPT.autosave && dirty && allClips().length) saveDraft(); }, 20000);
async function offerDraft() {
  if (WIN) return;          // tabs.js: every project has a draft of its own
  let j = null; try { const s = store.get("ed-draft", ""); if (s) j = JSON.parse(s); } catch (e) {}
  if (!j || !j.data) return;
  $("draftBar").hidden = false;
  $("dOpen").onclick = async () => { $("draftBar").hidden = true; if (await loadSerial(j.data, j.file, j.name)) setDirty(true); };
  $("dDrop").onclick = () => { $("draftBar").hidden = true; store.set("ed-draft", ""); };
}
// a project file opened from Windows (double-click): it opens here, in the copy that is already running
if (WIN) window.ed.onOpenFile(async (file) => {
  if (dirty && !(await askLeave())) return;
  const r = await window.ed.openProject(file); if (r && r.ok) { agTab("edit"); await loadSerial(r.json, r.path, r.name); } else toast((r && r.error) || "Couldn't open that project", 5000);
});
if (WIN) window.ed.onSaveAndClose(async (how) => { let ok = false; try { ok = how === "drop" ? (await window.ed.draftClear(draftKey), true) : how === "draft" ? (await saveDraft(), draftKept = true) : await saveProject(false); } finally { window.ed.closed(ok); } });

/* ---- the monitor: click a clip to select it, drag to move it, mouse wheel for its size ---- */
function clipAtPoint(px, py) { for (let i = boxes.length - 1; i >= 0; i--) { const b = boxes[i]; if (b.w && Math.abs(px - b.x) <= b.w / 2 && Math.abs(py - b.y) <= b.h / 2) return b.id; } return boxes.length && !boxes[boxes.length - 1].w ? boxes[boxes.length - 1].id : null; }
const endHalf = (c) => c.anim && (T - c.start) / Math.max(0.04, c.dur) > 0.5;          // with movement on: the second half of the clip edits where it ends up
view.addEventListener("pointerdown", (e) => {
  if (playing || recording || document.querySelector(".cropov")) return;
  const r = view.getBoundingClientRect(), kx = view.width / r.width, ky = view.height / r.height, px = (e.clientX - r.left) * kx, py = (e.clientY - r.top) * ky;
  let c = sel && clipById(sel), tr = c && trackOf(c);
  if (!c || c.kind === "audio" || (tr && tr.locked) || !boxes.some((b) => b.id === c.id)) { const id = clipAtPoint(px, py), o = id && clipById(id), ot = o && trackOf(o); if (!o || (ot && ot.locked)) return; pick(id, false); c = o; drawTimeline(); drawInspector(); drawFrame(); }
  e.preventDefault(); const kxp = endHalf(c) ? "x2" : "x", kyp = endHalf(c) ? "y2" : "y", x0 = c[kxp] == null ? c.x : c[kxp], y0 = c[kyp] == null ? c.y : c[kyp], sx = e.clientX, sy = e.clientY, before = JSON.stringify(P); let moved = false;
  try { view.setPointerCapture(e.pointerId); } catch (err) {}
  const move = (ev) => {
    const dx = (ev.clientX - sx) * kx / view.width, dy = (ev.clientY - sy) * ky / view.height; if (!moved && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 4) return; moved = true;
    let nx = x0 + dx, ny = y0 + dy; if (!ev.altKey) { if (Math.abs(nx) < 0.012) nx = 0; if (Math.abs(ny) < 0.012) ny = 0; }      // it clicks into the middle (Alt: free)
    c[kxp] = Math.round(nx * 1000) / 1000; c[kyp] = Math.round(ny * 1000) / 1000; drawFrame();
  };
  const up = () => { view.removeEventListener("pointermove", move); view.removeEventListener("pointerup", up); view.removeEventListener("pointercancel", up); if (!moved) return; undo.push(before); if (undo.length > 120) undo.shift(); redo = []; setDirty(true); refresh(); };
  view.addEventListener("pointermove", move); view.addEventListener("pointerup", up); view.addEventListener("pointercancel", up);
});
let wheelT = 0, wheelBefore = null;
view.addEventListener("wheel", (e) => {
  const c = sel && clipById(sel); if (!c || c.kind === "audio" || playing || e.ctrlKey || document.querySelector(".cropov")) return;
  e.preventDefault(); const key = endHalf(c) ? "scale2" : "scale"; if (!wheelBefore) wheelBefore = JSON.stringify(P);
  c[key] = Math.round(clamp((c[key] == null ? c.scale : c[key]) * (e.deltaY < 0 ? 1.04 : 1 / 1.04), 0.02, 20) * 1000) / 1000; drawFrame();
  clearTimeout(wheelT); wheelT = setTimeout(() => { undo.push(wheelBefore); wheelBefore = null; if (undo.length > 120) undo.shift(); redo = []; setDirty(true); refresh(); }, 500);      // one undo step for the whole roll
}, { passive: false });

/* ---- recording a voice-over: the microphone is recorded while the timeline plays, and lands on a sound row where it started ---- */
let voice = null;
async function recordVoice() {
  if (voice) { try { voice.mr.stop(); } catch (e) {} return; }
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true }, video: false }); } catch (e) { toast("The microphone isn't available (" + (e.name || "refused") + ").", 5000); return; }
  const type = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) || "", mr = new MediaRecorder(stream, type ? { mimeType: type, audioBitsPerSecond: 192000 } : {}), chunks = [], at = snapF(T);
  mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  mr.onstop = async () => {
    stream.getTracks().forEach((t) => t.stop()); voice = null; $("bVoice").classList.remove("rec"); $("bVoice").textContent = "Record voice"; pause();
    const blob = new Blob(chunks, { type: type.split(";")[0] || "audio/webm" }); if (blob.size < 500) { toast("Nothing was recorded"); return; }
    toast("Saving the recording…");
    const place = async (m) => { if (!m) return; const was = OPT.askSep; OPT.askSep = false; try { const tr = P.tracks.find((t) => t.type === "audio" && !t.locked && !overlaps(t, null, at, m.dur || 1)); await addClipFromMedia(m, at, tr || null); } finally { OPT.askSep = was; } toast("Voice added at " + tcode(at)); };
    if (WIN) { const r = await window.ed.saveRecording(await blob.arrayBuffer()); await place(addMedia(r)); }
    else { const f = new File([blob], "Voice " + new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-") + (/mp4/.test(type) ? ".m4a" : ".webm"), { type: blob.type }); const n0 = MEDIA.size; addFiles([f]); const t0 = Date.now(), wait = setInterval(() => { if (MEDIA.size > n0 || Date.now() - t0 > 8000) { clearInterval(wait); place([...MEDIA.values()].pop()); } }, 200); }
  };
  voice = { mr }; mr.start(500); $("bVoice").classList.add("rec"); $("bVoice").textContent = "Stop recording"; toast("Recording… press Stop recording when you're done", 3500);
  if (total() > 0 && T < total() - 0.1) play();
}
$("bVoice").onclick = recordVoice; if (DROID || !(navigator.mediaDevices && window.MediaRecorder)) $("bVoice").hidden = true;

/* ---- the bars between the panels: drag to resize, double-click to go back to the usual size (kept for next time) ---- */
const LAY = Object.assign({ bin: 0, insp: 0, tl: 0 }, store.get("ed-layout", {}));
if (!store.get("ed-lay-g", false)) { LAY.bin = 0; LAY.insp = 0; LAY.tl = 0; store.set("ed-layout", LAY); store.set("ed-lay-g", true); }      // the new arrangement starts from its own sizes, once
function applyLayout() {
  const st = $("edit").style;
  if (LAY.bin) st.setProperty("--binw", LAY.bin + "px"); else st.removeProperty("--binw");
  if (LAY.insp) st.setProperty("--inspw", LAY.insp + "px"); else st.removeProperty("--inspw");
  if (LAY.tl) st.setProperty("--tlh", LAY.tl + "px"); else st.removeProperty("--tlh");
}
function splitter(id, key, read, limit) {
  const bar = $(id);
  bar.onpointerdown = (e) => {
    e.preventDefault(); const k = zoomK(), x0 = e.clientX, y0 = e.clientY, start = read();
    bar.classList.add("drag"); document.body.classList.add("resizing"); document.body.style.cursor = key === "tl" ? "row-resize" : "col-resize";
    try { bar.setPointerCapture(e.pointerId); } catch (err) {}
    const move = (ev) => { const d = key === "tl" ? (y0 - ev.clientY) / k : key === "bin" ? (ev.clientX - x0) / k : (x0 - ev.clientX) / k, [lo, hi] = limit(); LAY[key] = Math.round(clamp(start + d, lo, Math.max(lo, hi))); applyLayout(); drawRuler(); };
    const up = () => { bar.classList.remove("drag"); document.body.classList.remove("resizing"); document.body.style.cursor = ""; bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); bar.removeEventListener("pointercancel", up); store.set("ed-layout", LAY); drawTimeline(); };
    bar.addEventListener("pointermove", move); bar.addEventListener("pointerup", up); bar.addEventListener("pointercancel", up);
  };
  bar.ondblclick = () => { LAY[key] = 0; applyLayout(); store.set("ed-layout", LAY); drawTimeline(); };
}
const topW = () => document.querySelector("#edit .top").clientWidth, edH = () => $("edit").clientHeight;
splitter("spBin", "bin", () => $("bin").offsetWidth, () => [150, topW() - $("insp").offsetWidth - 216]);
splitter("spInsp", "insp", () => $("insp").offsetWidth, () => [180, topW() - $("bin").offsetWidth - 216]);
splitter("spTl", "tl", () => $("tl").offsetHeight, () => [120, edH() - 200]);
applyLayout();

/* ---- buttons and keys ---- */
$("bImport").onclick = importMedia; $("bText").onclick = addText; $("bSolid").onclick = addSolid;
$("aFreeze").onclick = freezeFrame; $("aGaps").onclick = closeGaps; $("aMark").onclick = toggleMarker; $("aIn").onclick = () => setRange("in"); $("aOut").onclick = () => setRange("out"); $("aNoRange").onclick = () => setRange("");
$("pVol").oninput = (e) => setPreviewVol(+e.target.value / 100, true); setPreviewVol(PVOL);
$("tShot").onclick = saveFrame; if (DROID) $("tShot").hidden = true;
$("bNew").onclick = newProject; $("bOpen").onclick = () => openProject(); $("bSave").onclick = () => saveProject(false); $("bSaveAs").onclick = () => saveProject(true);
if (!WIN) $("bSaveAs").hidden = true;
$("bUndo").onclick = () => doUndo(true); $("bRedo").onclick = () => doUndo(false);
$("tPlay").onclick = () => (playing ? pause() : play()); $("tStart").onclick = () => seek(0); $("tEnd").onclick = () => seek(total());
$("tBack").onclick = () => { pause(); seek(snapF(T) - frame()); }; $("tFwd").onclick = () => { pause(); seek(snapF(T) + frame()); };
$("aSplit").onclick = splitHere; $("aCrop").onclick = cropHere; $("aDel").onclick = (e) => delSel(e.shiftKey); $("aDup").onclick = dupSel; $("aDetach").onclick = detachSound;
$("aTrackV").onclick = () => addTrack("video"); $("aTrackA").onclick = () => addTrack("audio");
$("zIn").onclick = () => setZoom(pps * 1.4, true); $("zOut").onclick = () => setZoom(pps / 1.4, true); $("zFit").onclick = fitZoom;
function setTool(t) { tool = t; $("toolSel").classList.toggle("on", t === "sel"); $("toolCut").classList.toggle("on", t === "cut"); document.body.classList.toggle("razor", t === "cut"); }
$("toolSel").onclick = () => setTool("sel"); $("toolCut").onclick = () => setTool("cut");
// Ctrl (or Alt) + wheel anywhere on the timeline: zoom in and out
$("tl").addEventListener("wheel", (e) => { if (e.ctrlKey || e.altKey) { e.preventDefault(); e.stopPropagation(); setZoom(pps * (e.deltaY < 0 ? 1.2 : 1 / 1.2), true); } }, { passive: false, capture: true });
document.addEventListener("keydown", (e) => {
  if (e.defaultPrevented || $("edit").hidden || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector("dialog[open]") || cropping()) return;          // while cropping, the keys belong to the crop
  const k = e.key.toLowerCase(), ctrl = e.ctrlKey || e.metaKey; let used = true;
  if (k === " ") playing ? pause() : play();
  else if (ctrl && k === "z") doUndo(!e.shiftKey); else if (ctrl && k === "y") doUndo(false);
  else if (ctrl && k === "s") saveProject(e.shiftKey); else if (ctrl && k === "d") dupSel();
  else if (ctrl && k === "a") { const all = P.tracks.filter((tr) => !tr.locked).flatMap((tr) => tr.clips); sel = all.length ? all[0].id : null; more = new Set(all.slice(1).map((o) => o.id)); drawTimeline(); drawInspector(); }
  else if (ctrl && k === "c") copySel(false); else if (ctrl && k === "x") copySel(true); else if (ctrl && k === "v") pasteClip();
  else if (ctrl) used = false;
  else if (k === "s") splitHere(); else if (k === "r") cropHere(); else if (k === "delete" || k === "backspace") delSel(e.shiftKey);
  else if (k === "arrowleft") { pause(); seek(snapF(T) - (e.shiftKey ? 1 : frame())); followHead(); } else if (k === "arrowright") { pause(); seek(snapF(T) + (e.shiftKey ? 1 : frame())); followHead(); }
  else if (k === "home") { seek(0); followHead(); } else if (k === "end") { seek(total()); followHead(); }
  else if (k === "v") setTool("sel"); else if (k === "c") setTool("cut");
  else if (k === "+" || k === "=") setZoom(pps * 1.4, true); else if (k === "-") setZoom(pps / 1.4, true);
  else if (k === "m" && e.shiftKey) toggleMarker();
  else if (k === "m") { const c = sel && clipById(sel); if (c) setProp(c, "mute", !c.mute); }
  else if (k === "i") setRange("in"); else if (k === "o") setRange("out"); else if (k === "x" && e.shiftKey) setRange("");
  else if (k === "f") freezeFrame();
  else if (k === "escape") { sel = null; more = new Set(); setTool("sel"); drawTimeline(); drawInspector(); }
  else used = false;
  if (used) e.preventDefault();
});
// files dropped anywhere on the window are added to Media
["dragover", "drop"].forEach((t) => document.addEventListener(t, (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes("Files")) { e.preventDefault(); if (t === "drop" && e.dataTransfer.files.length) addFiles([...e.dataTransfer.files]); } }));
window.addEventListener("resize", () => { drawTimeline(); });
window.addEventListener("beforeunload", (e) => { if (!WIN && dirty) { saveDraft(); } });

/* ---- start ---- */
initUpdates();
setDirty(false); sizeView(); drawBin(); refresh(); fitZoom(); offerDraft();
if (DROID) takeSharedFiles().then((f) => { if (f && f.length) addFiles(f); }).catch(() => {});      // files shared to the app from another app


/* ---- ✨ Describe an edit: the AI reads the timeline (clip names, rows, times and settings, never the media itself) and
   your words, and answers with edits from a short list (cut a stretch out, split, delete, move, trim, change a setting,
   add a title, close gaps, add a marker). They're all done in one step, so one Undo takes them all back. Who answers is
   chosen in Settings → AI/Internet (agclaude.js). The switch ✨ Describe an edit there shows the bar. */
const AI_PROPS = Object.keys(DEF).filter((k) => k !== "cm").concat(["text", "size", "color", "bg", "bold", "font"]);
function aiShow() { $("aiBar").hidden = !(OPT.ai && AGC.on()); }
// the key typed in the old Claude card moves into the AI/Internet group once
try { const old = String(store.get("ai-key", "") || "").trim(), V = window.agVault; if (old) { if (V && !V.get("agc.key.claude")) V.set("agc.key.claude", old); store.set("ai-key", ""); } } catch (e) {}
AGC.mount($("agcBox"));
AGC.aiUses(["✨ Describe an edit: your words and the timeline's layout are sent, and the AI answers with edits"]);
AGC.netUses(["Get it: downloading ffmpeg (Settings → Tools)"]);
window.addEventListener("agclaude-change", aiShow);
aiShow(); placeAi();
function aiLayout() {
  const r2 = (v) => Math.round(v * 100) / 100;
  return { fps: P.fps, size: P.w + "x" + P.h, playhead: r2(T), length: r2(total()), selected: sel || null, markers: P.markers || [],
    rows: P.tracks.map((tr, i) => ({ row: i, name: tr.name, type: tr.type, locked: !!tr.locked,
      clips: tr.clips.slice().sort((a, b) => a.start - b.start).map((c) => { const o = { id: c.id, kind: c.kind, name: c.name, start: r2(c.start), end: r2(c.start + c.dur) };
        for (const k of AI_PROPS) if (c[k] !== undefined && c[k] !== DEF[k] && k !== "font") o[k] = c[k]; return o; }) })) };
}
function cutRange(from, to, ripple) {
  from = snapF(from); to = snapF(to); if (!(to > from)) return;
  for (const tr of P.tracks) {
    if (tr.locked) continue;
    for (const c of tr.clips.slice()) { splitAt(c, from); }
    for (const c of tr.clips.slice()) { splitAt(c, to); }
    tr.clips = tr.clips.filter((c) => !(c.start >= from - 1e-4 && c.start + c.dur <= to + 1e-4));
    if (ripple) tr.clips.forEach((c) => { if (c.start >= to - 1e-4) c.start = snapF(c.start - (to - from)); });
  }
}
async function aiEdit() {
  const want = $("aiWant").value.trim();
  if (!want) { $("aiWant").focus(); return; }
  if (!AGC.ready()) { toast("Set up AI first: Settings → AI/Internet."); agTab("set"); return; }
  if (!allClips().length && !/title|text/i.test(want)) { toast("Add some clips to the timeline first."); return; }
  const op = { type: "object", properties: {
    op: { type: "string", enum: ["cut_range", "split", "delete", "move", "trim", "set", "add_text", "close_gaps", "marker"] },
    clip: { type: "string", description: "A clip id (split/delete/move/trim/set)" }, from: { type: "number" }, to: { type: "number" }, at: { type: "number" },
    start: { type: "number" }, end: { type: "number" }, ripple: { type: "boolean", description: "Close the gap left behind" },
    prop: { type: "string", enum: AI_PROPS }, value: {}, text: { type: "string" } }, required: ["op"] };
  const req = { model: "claude-sonnet-5-5", max_tokens: 2000, tools: [{ name: "edits", description: "The edits to make, in order.", input_schema: { type: "object", properties: { edits: { type: "array", items: op }, explain: { type: "string", description: "One short sentence on what you did, or why you couldn't" } }, required: ["edits", "explain"] } }], tool_choice: { type: "auto" }, system: "Answer only by calling the edits tool, with nothing else.",
    messages: [{ role: "user", content: "A video editor's timeline (times in seconds; row 0 is the top video row, drawn over the others):\n" + JSON.stringify(aiLayout()) +
      "\n\nThe person asks: \"" + want.slice(0, 500) + "\"\n\nMake it with these edits:\n- cut_range {from, to, ripple}: removes that stretch from every unlocked row (ripple closes the gap)\n- split {clip?, at}: cuts a clip (or every clip there) in two\n- delete {clip, ripple}\n- move {clip, start}\n- trim {clip, start?, end?}: new start and/or end time of the clip on the timeline\n- set {clip, prop, value}: speed (0.1-16), vol (0-2), mute, opacity (0-1), fadeIn/fadeOut (seconds), bright/contrast/sat (1 = normal), scale (1 = normal), rot (degrees), x/y (share of the frame, -1 to 1), hue, blur, flipH/flipV, bgBlur; text clips also text, size (share of the height ×100, 9 = normal), color, bg, bold\n- add_text {text, start, end}: a title on the top video row\n- close_gaps {}\n- marker {at}\n\"Here\" / \"now\" means the playhead; \"this clip\" means the selected one. Use the clip ids above. If it can't be done with these, return no edits and say why." }] };
  $("aiGo").disabled = true; toast("✨ " + AGC.name() + " is working it out…", 60000);
  let a;
  try { const j = await AGC.ask("agoldeneditor", req); a = ((j.content || []).find((c) => c.type === "tool_use") || {}).input || AGC.tool(j); if (!a) throw new Error(AGC.name() + "'s answer couldn't be read."); }
  catch (e) { const m = e.body && e.body.error && (e.body.error.message || e.body.error); toast(AGC.name() + " couldn't help: " + (typeof m === "string" ? m : e.message), 6000); $("aiGo").disabled = false; return; }
  $("aiGo").disabled = false;
  const edits = Array.isArray(a.edits) ? a.edits : [];
  if (!edits.length) { toast("✨ " + (a.explain || AGC.name() + " made no change."), 7000); return; }
  let done = 0;
  change(() => {
    for (const e of edits) {
      const c = e.clip ? clipById(e.clip) : null, num = (v) => (typeof v === "number" && isFinite(v) ? v : NaN);
      try {
        if (e.op === "cut_range" && num(e.to) > num(e.from)) { cutRange(Math.max(0, e.from), e.to, e.ripple !== false); done++; }
        else if (e.op === "split" && num(e.at) >= 0) { const list = c ? [c] : allClips().filter((o) => e.at > o.start && e.at < o.start + o.dur && !trackOf(o).locked); list.forEach((o) => { if (splitAt(o, snapF(e.at))) done++; }); }
        else if (e.op === "delete" && c) { const tr = trackOf(c); tr.clips = tr.clips.filter((o) => o !== c); if (e.ripple) tr.clips.forEach((o) => { if (o.start >= c.start + c.dur - 1e-4) o.start = snapF(o.start - c.dur); }); if (sel === c.id) sel = null; done++; }
        else if (e.op === "move" && c && num(e.start) >= 0) { c.start = snapF(e.start); done++; }
        else if (e.op === "trim" && c) {
          const end0 = c.start + c.dur;
          if (num(e.start) >= 0 && e.start < end0) { const d = e.start - c.start; if (c.kind === "video" || c.kind === "audio") c.in = Math.max(0, c.in + d * (c.speed || 1)); c.start = snapF(e.start); c.dur = end0 - c.start; }
          if (num(e.end) > c.start) c.dur = Math.max(frame(), snapF(e.end) - c.start);
          if (c.kind === "video" || c.kind === "audio") c.dur = Math.min(c.dur, Math.max(frame(), (srcDur(c) - c.in) / (c.speed || 1)));
          done++;
        }
        else if (e.op === "set" && c && AI_PROPS.includes(e.prop)) {
          let v = e.value; const d = DEF[e.prop];
          if (typeof d === "boolean" || e.prop === "bold") v = !!v; else if (typeof d === "number" || e.prop === "size") { v = +v; if (!isFinite(v)) continue; } else v = String(v);
          if (e.prop === "speed") { const end = (srcDur(c) - c.in) / clamp(v, 0.1, 16); c.dur = Math.min(c.dur * (c.speed || 1) / clamp(v, 0.1, 16), isFinite(end) ? end : Infinity); v = clamp(v, 0.1, 16); }
          c[e.prop] = v; done++;
        }
        else if (e.op === "add_text" && e.text) {
          const tr = P.tracks.find((t) => t.type === "video"); if (!tr) continue;
          const st = Math.max(0, num(e.start) >= 0 ? e.start : T), en = num(e.end) > st ? e.end : st + 4;
          const n = Object.assign({ id: uid(), kind: "text", name: String(e.text).slice(0, 30), start: 0, in: 0, dur: snapF(en - st), text: String(e.text), size: 9, color: "#ffffff", bg: "", bold: true, font: "Segoe UI" }, DEF);
          n.start = snapF(freeSpot(tr, n, st, n.dur)); tr.clips.push(n); sel = n.id; done++;
        }
        else if (e.op === "close_gaps") { P.tracks.filter((tr) => !tr.locked).forEach((tr) => { let at = 0; tr.clips.slice().sort((x, y) => x.start - y.start).forEach((o) => { o.start = snapF(at); at = o.start + o.dur; }); }); done++; }
        else if (e.op === "marker" && num(e.at) >= 0) { P.markers = P.markers || []; P.markers.push(snapF(e.at)); P.markers.sort((x, y) => x - y); done++; }
      } catch (x) { }
    }
  });

  toast("✨ " + (a.explain || "Done.") + (done ? " (Undo takes it back.)" : ""), 7000);
  if (done) $("aiWant").value = "";
}
$("aiGo").onclick = aiEdit; $("aiWant").onkeydown = (e) => { e.stopPropagation(); if (e.key === "Enter") aiEdit(); };

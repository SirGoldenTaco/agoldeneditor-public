/* aGoldenEditor, the Windows side: media files, project files, and the encoder queue (ffmpeg runs here, on this PC).
 *
 * The page never sees a file path it didn't get from here: a picked or dropped file gets an id, the page plays it from
 * agmedia://m/<id>, and asks for exports by id. ffmpeg is the copy packed with the app (ffmpeg-static).
 */
const { ipcMain, dialog, shell, protocol } = require("electron");
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto");
const { spawn } = require("child_process");
const { Readable } = require("stream");
const R = require("./render"), TABS = require("./tabs");

let app, getWin, NAME;
const media = new Map();          // id -> { path, name, size, info }
const byPath = new Map();         // path -> id
const tell = TABS.tell;          // every tab hears about the queue and the preview copies
const notes = []; const log = (l) => { notes.push(String(l).slice(0, 400)); if (notes.length > 60) notes.shift(); };   // handed to the page (kept on this device)

/* ---- ffmpeg ---- */
let FF = "";
// the copy that comes with the app, else one fetched with Settings → Tools → Get it, else one installed (fftool.js)
function ffmpegPath() {
  FF = require("./fftool").find();          // looked up each time: a copy chosen or got in Settings → Tools counts at once
  return FF || (process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg");          // none yet: its own name (it fails, and the page says to get it)
}
// what a file or an export says when there's no ffmpeg (never a silent failure)
const NEED_FF = "Needs ffmpeg: Settings → Tools → " + (process.platform === "win32" ? "Get it" : "install it") + " (or Choose a file… if it's already on this computer).";
const hasFf = () => !!require("./fftool").find();
function run(args, opt) {          // -> Promise<{ code, out, err }>
  return new Promise((done) => {
    let out = "", err = "", p;
    try { p = spawn(ffmpegPath(), args, { windowsHide: true }); } catch (e) { done({ code: -1, out: "", err: String(e.message || e) }); return; }
    const t = opt && opt.ms ? setTimeout(() => { try { p.kill(); } catch {} }, opt.ms) : 0;
    p.stdout.on("data", (d) => { if (out.length < 2e6) out += d; }); p.stderr.on("data", (d) => { err += d; if (err.length > 2e6) err = err.slice(-1e6); });
    p.on("error", (e) => { clearTimeout(t); done({ code: -1, out, err: err + String(e.message || e) }); });
    p.on("close", (code) => { clearTimeout(t); done({ code, out, err }); });
  });
}
let encoders = null;
/** The encoders this ffmpeg has, with the graphics-card ones tried for real (a card that isn't there fails in a blink). */
async function findEncoders() {
  const now = require("./fftool").find();
  if (encoders && encoders.ok && encoders.ff === now) return encoders;          // the same ffmpeg as last time (another one chosen: asked again)
  if (!now) return { have: {}, ok: false, error: NEED_FF };
  const have = {}, r = await run(["-hide_banner", "-encoders"], { ms: 15000 });
  if (r.code !== 0) { log("ffmpeg didn't start: " + (r.err || "").slice(0, 200)); return (encoders = { have: {}, ok: false, error: "The video engine (ffmpeg) didn't start." }); }
  for (const m of r.out.matchAll(/^\s*[VAS][.\w]{5}\s+(\S+)/gm)) have[m[1]] = true;
  // which way a long filter graph is read from a file (shorten below): "-/filter_complex <file>" from ffmpeg 7 on (and
  // the newest builds, "N-…"), "-filter_complex_script <file>" before that
  const vr = await run(["-hide_banner", "-version"], { ms: 15000 }), vm = /ffmpeg version (N-|n?(\d+)\.)/.exec(vr.out || "");
  const fileOpt = vm && (vm[1] === "N-" || +vm[2] >= 7) ? "-/filter_complex" : "-filter_complex_script";
  const hw = ["h264_nvenc", "hevc_nvenc", "av1_nvenc", "h264_amf", "hevc_amf", "av1_amf", "h264_qsv", "hevc_qsv", "av1_qsv"].filter((n) => have[n]);
  await Promise.all(hw.map(async (n) => {
    const t = await run(["-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=black:s=256x256:r=30:d=0.2", "-c:v", n, "-f", "null", "-"], { ms: 20000 });
    if (t.code !== 0) delete have[n];
  }));
  const gpu = hw.filter((n) => have[n]);
  log("encoders: " + (gpu.length ? gpu.join(", ") : "no graphics-card encoder") + (have.libx264 ? ", x264" : "") + (have.libx265 ? ", x265" : "") + (have.libsvtav1 ? ", svt-av1" : ""));
  return (encoders = { have, ok: true, gpu, ff: now, fileOpt });
}

/* ---- media ---- */
const idFor = () => crypto.randomBytes(8).toString("hex");
const KIND = (name, info) => (/\.(png|jpe?g|webp|bmp|gif|tiff?|avif)$/i.test(name) && !(info.dur > 0.5) ? "image" : info.hasVideo ? "video" : info.hasAudio ? "audio" : /\.(png|jpe?g|webp|bmp|gif|tiff?|avif)$/i.test(name) ? "image" : "");
async function addPath(p) {
  p = path.resolve(String(p));
  if (byPath.has(p)) { const id = byPath.get(p), m = media.get(id); return Object.assign({ id }, pub(m)); }
  let st; try { st = fs.statSync(p); } catch { return { error: "missing", path: p, name: path.basename(p) }; }
  if (!st.isFile()) return { error: "not a file", path: p, name: path.basename(p) };
  if (!hasFf()) return { error: NEED_FF.replace("Needs ffmpeg:", "Needs ffmpeg to read videos, pictures and sound:"), path: p, name: path.basename(p) };
  const r = await run(["-hide_banner", "-i", p], { ms: 30000 }), info = R.parseInfo(r.err), name = path.basename(p), kind = KIND(name, info);
  if (!kind) return { error: "This isn't a video, picture or sound file aGoldenEditor can read.", path: p, name };
  const id = idFor(), m = { path: p, name, size: st.size, info, kind };
  media.set(id, m); byPath.set(p, id);
  return Object.assign({ id }, pub(m));
}
const pub = (m) => ({ path: m.path, name: m.name, size: m.size, kind: m.kind, dur: m.kind === "image" ? 0 : m.info.dur, w: m.info.w, h: m.info.h, fps: m.info.fps, hasAudio: m.kind !== "image" && m.info.hasAudio, vcodec: m.info.vcodec, acodec: m.info.acodec, proxy: m.proxy || "" });

const MIME = { mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", webm: "video/webm", mkv: "video/x-matroska", mp3: "audio/mpeg", wav: "audio/wav", m4a: "audio/mp4", aac: "audio/aac", ogg: "audio/ogg", opus: "audio/ogg", flac: "audio/flac", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", bmp: "image/bmp", avif: "image/avif" };
function serve(request) {
  const u = new URL(request.url), id = u.pathname.replace(/^\/+/, "").split("/")[0], m = media.get(id);
  const cors = { "Access-Control-Allow-Origin": "*", "Accept-Ranges": "bytes", "Cache-Control": "no-store" };
  if (!m) return new Response("gone", { status: 404, headers: cors });
  const file = u.searchParams.get("proxy") && m.proxy ? m.proxy : m.path;
  let st; try { st = fs.statSync(file); } catch { return new Response("gone", { status: 404, headers: cors }); }
  const type = MIME[path.extname(file).slice(1).toLowerCase()] || "application/octet-stream", range = /bytes=(\d*)-(\d*)/.exec(request.headers.get("range") || "");
  let start = 0, end = st.size - 1, status = 200;
  if (range) {
    if (range[1] === "" && range[2] !== "") start = Math.max(0, st.size - +range[2]); else { start = +range[1] || 0; if (range[2] !== "") end = Math.min(end, +range[2]); }
    if (start > end || start >= st.size) return new Response("", { status: 416, headers: Object.assign({ "Content-Range": "bytes */" + st.size }, cors) });
    status = 206;
  }
  const headers = Object.assign({ "Content-Type": type, "Content-Length": String(end - start + 1) }, cors);
  if (status === 206) headers["Content-Range"] = `bytes ${start}-${end}/${st.size}`;
  if (st.size === 0) return new Response("", { status: 200, headers });
  return new Response(Readable.toWeb(fs.createReadStream(file, { start, end })), { status, headers });
}

/** A smaller copy for smooth editing, when the original is in a format the preview can't play (ProRes, some MKV...) or is too heavy. */
const proxying = new Map();
async function makeProxy(id) {
  const m = media.get(id); if (!m) return { ok: false, error: "No such file." };
  if (m.proxy && fs.existsSync(m.proxy)) return { ok: true };
  if (proxying.has(id)) return proxying.get(id);
  const job = (async () => {
    const dir = path.join(app.getPath("userData"), "proxies"); fs.mkdirSync(dir, { recursive: true });
    const key = crypto.createHash("sha1").update(m.path + "|" + m.size).digest("hex").slice(0, 16), audioOnly = m.kind === "audio";
    const out = path.join(dir, key + (audioOnly ? ".m4a" : ".mp4"));
    if (fs.existsSync(out)) { m.proxy = out; return { ok: true }; }
    const e = await findEncoders(), hw = e.have.h264_nvenc ? ["-c:v", "h264_nvenc", "-preset", "p3", "-cq", "26", "-b:v", "0"] : ["-c:v", "libx264", "-preset", "veryfast", "-crf", "24"];
    const args = ["-hide_banner", "-y", "-progress", "pipe:1", "-nostats", "-i", m.path];
    if (!audioOnly) args.push("-map", "0:v:0", "-vf", "scale=-2:'min(720,ih)'", ...hw, "-pix_fmt", "yuv420p", "-g", "30");
    if (m.info.hasAudio) args.push("-map", "0:a:0", "-c:a", "aac", "-b:a", "160k", "-ar", "48000");
    args.push("-movflags", "+faststart", out + ".part.mp4");
    const ok = await new Promise((done) => {
      const p = spawn(ffmpegPath(), args, { windowsHide: true });
      p.stdout.on("data", (d) => { const t = R.progressTime(String(d)); if (t >= 0 && m.info.dur) tell("ed-proxy", id, Math.min(99, Math.floor(t * 100 / m.info.dur))); });
      p.stderr.on("data", () => {}); p.on("error", () => done(false)); p.on("close", (c) => done(c === 0));
    });
    if (!ok) { try { fs.unlinkSync(out + ".part.mp4"); } catch {} log("proxy failed: " + m.name); return { ok: false, error: "Couldn't make a preview copy of " + m.name + "." }; }
    fs.renameSync(out + ".part.mp4", out); m.proxy = out; log("proxy made: " + m.name);
    return { ok: true };
  })();
  proxying.set(id, job); const r = await job; proxying.delete(id); return r;
}

/* ---- the encoder queue ---- */
let jobs = [], running = null, jobSeq = 0, outDir = "";
const cfgFile = () => path.join(app.getPath("userData"), "editor.json");
let recent = [];                 // the last projects saved or opened, newest first
let keepRecent = false;           // Settings → Remember my recent projects
function loadCfg() { try { const j = JSON.parse(fs.readFileSync(cfgFile(), "utf8")); if (j.outDir && fs.existsSync(j.outDir)) outDir = j.outDir; if (typeof j.keepRecent === "boolean") keepRecent = j.keepRecent; if (Array.isArray(j.recent)) recent = j.recent.filter((x) => typeof x === "string").slice(0, 10); } catch {} }
function saveCfg() { try { fs.writeFileSync(cfgFile(), JSON.stringify({ outDir, recent, keepRecent })); } catch {} }
function remember(p) { if (!keepRecent) return; recent = [p].concat(recent.filter((x) => x.toLowerCase() !== p.toLowerCase())).slice(0, 10); saveCfg(); }
/* Files you make go to Documents\<the app's name> unless you chose a folder. A folder this app used before (another
   default) stays in use while it holds files, so an update never moves them by itself. */
const docsDefault = (name, before) => require("./savedir").home(name, before);      // C:\aGolden\<app>\Files, or an older folder that still has files
const outFolder = () => outDir || docsDefault(NAME, path.join(app.getPath("videos"), NAME));
function freeName(dir, base, ext) { base = String(base || "export").replace(/[<>:"/\\|?*\x00-\x1f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120) || "export"; let p = path.join(dir, base + "." + ext), i = 2; while (fs.existsSync(p)) p = path.join(dir, `${base} (${i++}).${ext}`); return p; }
const jpub = (j) => ({ id: j.id, name: j.name, kind: j.kind, status: j.status, pct: j.pct, speed: j.speed, eta: j.eta, error: j.error, out: j.out ? path.basename(j.out) : "", format: j.formatName, used: j.used, size: j.size || 0, took: j.took || 0 });
const qstate = () => ({ jobs: jobs.map(jpub), running: !!running, folder: outFolder(), log: notes.splice(0) });
// one queue for the whole app: every tab shows it; what was noted goes along once, to one of them
const push = () => { const s = qstate(), l = TABS.all(); l.forEach((t, i) => { if (!t.wc.isDestroyed()) t.wc.send("ed-queue", i ? Object.assign({}, s, { log: [] }) : s); }); };

/* (12-17) Windows refuses a command line over 32,767 characters, and a very long timeline's filter graph alone can pass
   that: when the command would be long, the graph is written to a file in the job's temp folder and ffmpeg reads it there */
const cmdLen = (args) => ffmpegPath().length + 3 + args.reduce((n, a) => n + String(a).length + 3, 0);
function shorten(built, dir, fileOpt) {
  if (cmdLen(built.args) <= 24000) return built;
  const i = built.args.indexOf("-filter_complex");
  if (i >= 0) {
    const f = path.join(dir, "graph.txt"); fs.writeFileSync(f, built.args[i + 1]);
    const args = built.args.slice(); args.splice(i, 2, fileOpt || "-filter_complex_script", f);
    log("export: the filter graph (" + built.args[i + 1].length + " characters) is read from a file"); built = Object.assign({}, built, { args });
  }
  if (cmdLen(built.args) > 32000) throw new Error("This timeline has too many clips for one export on this computer. Export it in parts (set In and Out), then join the parts.");
  return built;
}
function tmpDir(j) { const d = path.join(os.tmpdir(), NAME + "-job-" + j.id); fs.mkdirSync(d, { recursive: true }); return d; }
async function startNext() {
  if (running) return;
  const j = jobs.find((x) => x.status === "waiting"); if (!j) { push(); return; }
  running = j; j.status = "working"; j.pct = 0; j.error = ""; push();
  const began = Date.now();
  try {
    const e = await findEncoders(); if (!e.ok) throw new Error(e.error);
    const dir = outFolder(); fs.mkdirSync(dir, { recursive: true });
    const ext = (R.FORMATS[j.settings.format] || R.FORMATS["mp4-h264"]).ext;
    j.out = freeName(dir, j.name, ext);
    let built, build;
    if (j.kind === "timeline") {
      // the page's clips name media by id: here they become real paths; a text clip's picture is written to a temp file
      const tdir = tmpDir(j), proj = JSON.parse(JSON.stringify(j.project)); let n = 0;
      for (const tr of proj.tracks) for (const c of tr.clips) {
        if (c.png) { const f = path.join(tdir, "t" + (n++) + ".png"); fs.writeFileSync(f, Buffer.from(String(c.png).split(",")[1] || "", "base64")); c.path = f; c.kind = "image"; delete c.png; }
        else { const m = media.get(c.media); if (!m) throw new Error("A file used in the timeline is missing: " + (c.name || "?")); c.path = m.path; c.hasAudio = m.kind !== "image" && m.info.hasAudio; }
      }
      build = (st) => shorten(R.timelineArgs(proj, st, e.have, j.out), tdir, e.fileOpt);
    } else {
      const m = media.get(j.media); if (!m) throw new Error("The file is missing.");
      build = (st) => R.fileArgs(m.path, { dur: m.info.dur, w: m.info.w, h: m.info.h, fps: m.info.fps, hasVideo: m.kind === "video" || m.kind === "image", hasAudio: m.info.hasAudio }, st, e.have, j.out);
    }
    built = build(j.settings);
    j.used = built.used; log("export start: " + j.name + " · " + j.settings.format + " · " + (built.used || "sound only"));
    const runOnce = () => new Promise((done) => {
      let err = ""; j.errText = "";
      const p = spawn(ffmpegPath(), built.args, { windowsHide: true }); j.proc = p;
      p.stdout.on("data", (d) => {
        const t = R.progressTime(String(d)); if (t < 0 || !built.dur) return;
        j.pct = Math.min(99, Math.floor(t * 100 / built.dur));
        const el = (Date.now() - began) / 1000; j.speed = el > 0.5 ? t / el : 0; j.eta = j.speed > 0 ? Math.max(0, (built.dur - t) / j.speed) : 0;
        push();
      });
      p.stderr.on("data", (d) => { err += d; if (err.length > 20000) err = err.slice(-10000); });
      p.on("error", (e2) => { j.errText = String(e2.message || e2); done(-1); });
      p.on("close", (c) => { j.errText = j.errText || err; done(c); });
    });
    let code = await runOnce();
    // the graphics card refused (picture too big for it, driver busy, no free session...): the same export once more on the processor
    if (code !== 0 && j.status !== "cancelled" && /_(nvenc|amf|qsv)$/.test(built.used || "") && j.settings.encoder !== "gpu") {
      log("export: " + built.used + " failed (" + R.errorLine(j.errText, code) + "), trying the processor");
      try { fs.unlinkSync(j.out); } catch {}
      built = build(Object.assign({}, j.settings, { encoder: "cpu" })); j.used = built.used + " (the graphics card refused)"; j.pct = 0; push();
      code = await runOnce();
    }
    j.proc = null;
    if (j.status === "cancelled") { try { fs.unlinkSync(j.out); } catch {} }
    else if (code !== 0) { try { fs.unlinkSync(j.out); } catch {} log("export output: " + String(j.errText || "").split(/\r?\n/).filter((l) => l.trim()).slice(-6).join(" | ").slice(-380)); throw new Error(R.errorLine(j.errText, code)); }
    else { j.status = "done"; j.pct = 100; j.took = (Date.now() - began) / 1000; try { j.size = fs.statSync(j.out).size; } catch {} log("export done: " + path.basename(j.out) + " in " + Math.round(j.took) + " s"); }
  } catch (e) { j.status = "error"; j.error = String(e.message || e); log("export failed: " + j.name + " · " + j.error); }
  try { fs.rmSync(path.join(os.tmpdir(), NAME + "-job-" + j.id), { recursive: true, force: true }); } catch {}
  running = null; push(); startNext();
}

/* ---- closing with unsaved changes ---- */
let closing = false, asking = false;
exports.guard = function (win) {
  // the tabs with changes are asked about one after the other, each shown while its question is up; Cancel stops the closing
  const ask = async (t) => {
    TABS.go(t); const many = TABS.all().length > 1;
    const x = await require("./agdialog").box(win, { type: "question", title: NAME, message: many ? "“" + (t.now.name || "Untitled") + "” has changes that aren't saved." : "This project has changes that aren't saved.", detail: "Save: writes the project file.\nSave as draft: keeps it for next time without touching the project file.", buttons: ["Save", "Save as draft", "Don't save", "Cancel"], defaultId: 0, cancelId: 3, noLink: true });
    if (x.response === 3 || t.wc.isDestroyed()) return false;
    const said = new Promise((done) => { t.said = done; }); t.wc.send("ed-save-and-close", ["save", "draft", "drop"][x.response]);       // the page saves, then says "ed-closed"
    return said;
  };
  win.on("close", (e) => {
    if (closing || !win.isVisible() || !TABS.all().some((t) => t.now.dirty)) { if (!e.defaultPrevented) TABS.shut(); return; }
    e.preventDefault();
    if (asking) return; asking = true;      // the app's own pop-up answers later (the window stays until then)
    (async () => { for (const t of TABS.all()) if (t.now.dirty && !(await ask(t))) return false; return true; })().catch((x) => { log("closing: " + x.message); return false; }).then((ok) => { asking = false; if (ok) { closing = true; win.close(); } });
  });
};
exports.keepsRecent = () => keepRecent;

exports.start = function (o) {
  app = o.app; getWin = o.getWin; NAME = o.name;
  app.whenReady().then(() => { protocol.handle("agmedia", serve); loadCfg(); findEncoders(); });
  app.on("before-quit", () => { for (const j of jobs) if (j.proc) { try { j.proc.kill(); } catch {} } });

  const h = (ch, fn) => ipcMain.handle(ch, async (_e, ...a) => { try { return await fn(...a); } catch (e) { return { ok: false, error: String(e.message || e) }; } });
  h("ed-import", async () => {
    const r = await dialog.showOpenDialog(getWin(), { title: "Add media", properties: ["openFile", "multiSelections"], filters: [{ name: "Video, pictures and sound", extensions: ["mp4", "mov", "mkv", "webm", "avi", "m4v", "wmv", "flv", "ts", "mts", "m2ts", "mxf", "mpg", "mpeg", "3gp", "mp3", "wav", "m4a", "aac", "flac", "ogg", "opus", "wma", "aiff", "png", "jpg", "jpeg", "webp", "bmp", "gif", "tif", "tiff", "avif"] }, { name: "All files", extensions: ["*"] }] });
    if (r.canceled) return [];
    return Promise.all(r.filePaths.map(addPath));
  });
  h("ed-add-paths", (paths) => Promise.all((Array.isArray(paths) ? paths : []).slice(0, 200).filter((p) => typeof p === "string" && path.isAbsolute(p)).map(addPath)));
  h("ed-proxy", (id) => makeProxy(String(id)));
  // Settings → Remember my recent projects: off = nothing is remembered and the list isn't shown; turning it off can clear it
  h("ed-recent-opt", () => ({ on: keepRecent, n: recent.length }));
  h("ed-recent-set", (on, clear) => { keepRecent = !!on; if (clear) recent = []; saveCfg(); return { on: keepRecent, n: recent.length }; });
  h("ed-recent", () => !keepRecent ? [] : recent.filter((p) => fs.existsSync(p)).slice(0, 6).map((p) => ({ path: p, name: path.basename(p).replace(/\.agedit$/i, ""), folder: path.dirname(p) })));
  // ✕ on a recent project: only takes it off the list (the project file stays where it is)
  h("ed-recent-forget", (p) => { recent = recent.filter((x) => x.toLowerCase() !== String(p || "").toLowerCase()); saveCfg(); return true; });
  // a voice-over recorded in the app: written to the app's files folder (C:\aGolden\<app>\Files\Recordings, or an older one that still has files) as a sound file with a proper length, then added like any other file
  h("ed-save-recording", async (bytes) => {
    const buf = Buffer.from(bytes); if (buf.length < 200 || buf.length > 2e9) return { error: "The recording is empty." };
    const dir = path.join(require("./savedir").home(NAME, ""), "Recordings"); fs.mkdirSync(dir, { recursive: true });
    const d = new Date(), two = (n) => String(n).padStart(2, "0"), base = `Voice ${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}-${two(d.getMinutes())}-${two(d.getSeconds())}`;
    const raw = path.join(dir, base + ".webm"), out = path.join(dir, base + ".m4a");
    fs.writeFileSync(raw, buf);
    const r = await run(["-hide_banner", "-nostdin", "-y", "-i", raw, "-vn", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", out], { ms: 600000 });
    if (r.code !== 0 || !fs.existsSync(out)) return { error: "Couldn't save the recording." };
    try { fs.unlinkSync(raw); } catch {}
    log("voice recorded: " + Math.round(buf.length / 1024) + " KB");
    return addPath(out);
  });
  // the shape of a file's sound, for drawing it on the timeline: the loudest point of every 1/25 second, as bytes
  h("ed-peaks", async (id) => {
    const m = media.get(String(id)); if (!m || !m.info.hasAudio) return { ok: false };
    if (m.peaks) return { ok: true, peaks: m.peaks, rate: 25 };
    const out = await new Promise((done) => {
      const p = spawn(ffmpegPath(), ["-v", "error", "-nostdin", "-i", m.path, "-vn", "-ac", "1", "-ar", "8000", "-f", "s16le", "pipe:1"], { windowsHide: true });
      const peaks = []; let max = 0, n = 0, carry = null;
      p.stdout.on("data", (d) => {
        if (carry) { d = Buffer.concat([carry, d]); carry = null; }
        const even = d.length - (d.length % 2); if (even < d.length) carry = d.subarray(even);
        for (let i = 0; i < even; i += 2) { const v = Math.abs(d.readInt16LE(i)); if (v > max) max = v; if (++n === 320) { peaks.push(Math.min(255, max >> 7)); max = 0; n = 0; } }
      });
      p.stderr.on("data", () => {}); p.on("error", () => done(null)); p.on("close", () => done(Buffer.from(peaks)));
    });
    if (!out || !out.length) return { ok: false };
    m.peaks = out.toString("base64"); return { ok: true, peaks: m.peaks, rate: 25 };
  });
  h("ed-encoders", async () => { const e = await findEncoders(); return { ok: e.ok, error: e.error || "", gpu: e.gpu || [], have: Object.keys(e.have).filter((n) => /^(libx264|libx265|libsvtav1|libaom-av1|libvpx-vp9|prores_ks|libmp3lame|libopus|flac|aac|gif)$|_(nvenc|amf|qsv)$/.test(n)), formats: R.FORMATS }; });

  // projects
  const ht = (ch, fn) => ipcMain.handle(ch, async (e, ...a) => { const t = TABS.of(e.sender); if (!t) return { ok: false, error: "not ready" }; try { return await fn(t, ...a); } catch (x) { return { ok: false, error: String(x.message || x) }; } });          // these know which tab asks
  ht("ed-project-save", async (t, json, file, saveAs) => {
    let p = typeof file === "string" && file && !saveAs ? file : "";
    if (!p) { const r = await dialog.showSaveDialog(getWin(), { title: "Save the project", defaultPath: file || path.join(app.getPath("documents"), "Untitled.agedit"), filters: [{ name: "aGoldenEditor project", extensions: ["agedit"] }] }); if (r.canceled || !r.filePath) return { ok: false, cancelled: true }; p = r.filePath; }
    if (!/\.agedit$/i.test(p)) p += ".agedit";
    if (TABS.withFile(p, t)) return { ok: false, error: path.basename(p) + " is open in another tab. Pick another name." };
    fs.writeFileSync(p, String(json)); remember(p); return { ok: true, path: p, name: path.basename(p) };
  });
  ht("ed-project-open", async (t, file) => {
    let p = typeof file === "string" && file ? file : "";
    if (!p) { const r = await dialog.showOpenDialog(getWin(), { title: "Open a project", properties: ["openFile"], filters: [{ name: "aGoldenEditor project", extensions: ["agedit"] }] }); if (r.canceled) return { ok: false, cancelled: true }; p = r.filePaths[0]; }
    if (!/\.agedit$/i.test(p)) return { ok: false, error: "That isn't an aGoldenEditor project." };
    const at = TABS.withFile(p, t); if (at) { TABS.go(at); return { ok: false, there: true, name: path.basename(p) }; }          // open already: that tab comes to the front
    const json = fs.readFileSync(p, "utf8"); remember(p); return { ok: true, path: p, name: path.basename(p), json };
  });
  ht("ed-closed", (t, ok) => { if (t.said) t.said(!!ok); t.said = null; return true; });          // the drafts are in tabs.js

  // the encoder queue
  h("ed-queue-add", (j) => {
    if (!hasFf()) return { ok: false, error: NEED_FF };
    if (!j || !j.settings || !R.FORMATS[j.settings.format]) return { ok: false, error: "Pick a format." };
    const job = { id: String(++jobSeq), kind: j.kind === "timeline" ? "timeline" : "file", name: String(j.name || "export").slice(0, 150), settings: j.settings, status: "waiting", pct: 0, formatName: R.FORMATS[j.settings.format].name };
    if (job.kind === "timeline") { if (!j.project || !Array.isArray(j.project.tracks) || !(R.total(j.project) > 0)) return { ok: false, error: "The timeline is empty." }; job.project = j.project; }
    else { if (!media.has(j.media)) return { ok: false, error: "The file is missing." }; job.media = j.media; }
    jobs.push(job); push(); if (j.start) startNext();
    return { ok: true, id: job.id };
  });
  h("ed-queue-state", () => qstate());
  h("ed-queue-start", () => { startNext(); return qstate(); });
  h("ed-queue-cancel", (id) => { const j = jobs.find((x) => x.id === id); if (j && (j.status === "working" || j.status === "waiting")) { const was = j.status; j.status = "cancelled"; if (was === "working" && j.proc) { try { j.proc.kill(); } catch {} } } push(); return qstate(); });
  h("ed-queue-remove", (id) => { jobs = jobs.filter((x) => x.id !== id || x.status === "working"); push(); return qstate(); });
  h("ed-queue-clear", () => { jobs = jobs.filter((x) => x.status === "working" || x.status === "waiting"); push(); return qstate(); });
  h("ed-queue-show", (id) => { const j = jobs.find((x) => x.id === id); if (j && j.out && fs.existsSync(j.out)) shell.showItemInFolder(j.out); else { fs.mkdirSync(outFolder(), { recursive: true }); shell.openPath(outFolder()); } return true; });
  h("ed-queue-play", (id) => { const j = jobs.find((x) => x.id === id); if (j && j.status === "done" && j.out && fs.existsSync(j.out)) shell.openPath(j.out); return true; });
  h("ed-out-folder", async (pick) => {
    if (pick === "pick") { const r = await dialog.showOpenDialog(getWin(), { title: "Where exports are saved", defaultPath: outFolder(), properties: ["openDirectory", "createDirectory"] }); if (!r.canceled && r.filePaths[0]) { await require("./savedir").offerMove(outFolder(), r.filePaths[0], getWin(), { only: jobs.map((j) => j.out).filter((f) => typeof f === "string" && f) }); outDir = r.filePaths[0]; saveCfg(); } }
    else if (pick === "reset") { outDir = ""; saveCfg(); }
    else if (pick === "open") { fs.mkdirSync(outFolder(), { recursive: true }); shell.openPath(outFolder()); }
    return qstate();
  });
};
exports._test = { addPath, serve, media, findEncoders };

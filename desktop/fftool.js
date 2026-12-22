/* Where ffmpeg is, and getting it when this computer has none. The app's name is read at run time.
 *   the copy that comes with the app (ffmpeg-static) when it has one; else one fetched with "Get it" into the app's own
 *   folder; else one already installed (PATH, or the usual places).
 *   "Get it" (Windows): only when pressed, after the page asked: BtbN's ffmpeg builds (GitHub, the newest stable
 *   release line, GPL), checked against the SHA-256 GitHub gives for that file, then ffmpeg.exe and ffprobe.exe (and
 *   the build's licence) are unpacked into the shared aGolden tools folder. Nothing is installed in Windows.
 *   Linux: the page shows the command that installs it (sudo apt install ffmpeg). */
"use strict";
const { app, ipcMain, shell } = require("electron");
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { execFile } = require("child_process");
/* Unpacks a downloaded archive. Windows' own tar is called by its full path: a different tar.exe earlier on the PATH
   (Git and other tools install one) can't read .zip files. If that fails and it is a .zip, Windows PowerShell's
   Expand-Archive is tried. A failure says what each one answered and where the downloaded file is kept, so it can be
   unpacked by hand and picked with Choose a file. */
function agUnpack(file, dest) {
  const W = process.platform === "win32", sys = path.join(process.env.SystemRoot || process.env.WINDIR || "C:\\Windows", "System32");
  const run = (cmd, args, env) => new Promise((res) => { try { execFile(cmd, args, { windowsHide: true, timeout: 600000, env: Object.assign({}, process.env, env || {}) }, (err, so, se) => res(err ? String(String(se || "").trim().split(/\r?\n/).filter(Boolean).pop() || (err.code === "ENOENT" ? "not found on this PC" : err.code || err.message) || "failed").slice(0, 220) : "")); } catch (e) { res(String(e.message || e).slice(0, 220)); } });
  return (async () => {
    const why = [], t = await run(W ? path.join(sys, "tar.exe") : "tar", ["-xf", file, "-C", dest]);
    if (!t) return;
    why.push("tar: " + t);
    if (W && /\.zip$/i.test(file)) {
      try { fs.rmSync(dest, { recursive: true, force: true }); fs.mkdirSync(dest, { recursive: true }); } catch {}
      const p = await run(path.join(sys, "WindowsPowerShell", "v1.0", "powershell.exe"), ["-NoProfile", "-NonInteractive", "-Command", "$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath $env:AG_UNPACK_FILE -DestinationPath $env:AG_UNPACK_DEST -Force"], { AG_UNPACK_FILE: file, AG_UNPACK_DEST: dest });
      if (!p) return;
      why.push("PowerShell: " + p);
    }
    throw new Error("Couldn't unpack it. " + why.join(" · ") + ". The downloaded file is kept here: " + file + " (unpack it yourself, then use Choose a file…).");
  })();
}
const WIN = process.platform === "win32", EXE = WIN ? "ffmpeg.exe" : "ffmpeg";
const UA = () => app.getName().split(" ")[0];          // the app's plain name, sent to GitHub as who asks
const toolsDir = () => { if (!tf) tf = require("./toolfind")(app); return path.join(tf.dir(), "ffmpeg"); };        // the tools folder every aGolden app shares

function bundled() {
  try { const p = require("ffmpeg-static"); if (!p) return ""; const u = p.replace("app.asar" + path.sep, "app.asar.unpacked" + path.sep); return fs.existsSync(u) ? u : fs.existsSync(p) ? p : ""; } catch { return ""; }
}
const E = (k) => process.env[k] || "";
const PF = E("ProgramFiles") || "C:\\Program Files";
let tf = null;
const SPEC = { name: "ffmpeg", exe: ["ffmpeg"], own: "ffmpeg", places: WIN ? ["C:\\ffmpeg\\bin", PF + "\\ffmpeg\\bin", PF + "\\ffmpeg*\\bin", E("LOCALAPPDATA") + "\\Microsoft\\WinGet\\Packages\\*FFmpeg*\\*\\bin"] : [] };
/** The ffmpeg to use, or "" when this computer has none yet: the copy that comes with the app, else your choice, this
    shared aGolden tools folder (Get it), the usual install places, winget / Chocolatey / Scoop, PATH (toolfind.js). */
// (12-17) the file you chose comes first after the app's own copy: the shared toolfind.js looks in the tools folder (Get it)
// before your choice, so with a Get it copy there, Settings → Tools → Choose a file… changed nothing
function find() { if (!tf) tf = require("./toolfind")(app); const b = bundled(); if (b) return b;
  const c = tf.chosen("ffmpeg"); try { if (c && fs.statSync(c).isFile()) return c; } catch {}
  return tf.find("ffmpeg", SPEC); }
exports.find = find;

async function newest() {
  const r = await fetch("https://api.github.com/repos/BtbN/FFmpeg-Builds/releases/tags/latest", { headers: { "User-Agent": UA(), Accept: "application/vnd.github+json" }, signal: AbortSignal.timeout(20000) });
  if ((r.status === 403 || r.status === 429) && r.headers.get("x-ratelimit-remaining") === "0") { const t = new Date((Number(r.headers.get("x-ratelimit-reset")) || Date.now() / 1000 + 3600) * 1000); throw new Error("GitHub's hourly limit for this network is reached for now (60 asks an hour, shared by every app and browser here). Try again at " + t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + "."); }
  if (!r.ok) throw new Error("GitHub answered " + r.status + ".");
  const ver = (n) => ((/(\d+(?:\.\d+)+)/.exec(n) || [, "0"])[1]).split(".").map((x) => x.padStart(5, "0")).join(".");
  const a = ((await r.json()).assets || []).filter((x) => /^ffmpeg-n\d+\.\d+-latest-win64-gpl-\d+\.\d+\.zip$/.test(x.name)).sort((x, y) => (ver(x.name) < ver(y.name) ? 1 : -1))[0];
  if (!a) throw new Error("BtbN's newest release has no ffmpeg for Windows.");
  const sha = /^sha256:([0-9a-f]{64})$/i.exec(a.digest || "");
  if (!sha) throw new Error("GitHub gives no SHA-256 for that file, so it can't be checked: it isn't downloaded.");
  return { url: a.browser_download_url, file: a.name, size: a.size, version: (/(\d+(?:\.\d+)+)/.exec(a.name) || [, ""])[1], host: "github.com/BtbN/FFmpeg-Builds", sha256: sha[1].toLowerCase(), folder: "the aGolden tools folder (" + path.dirname(toolsDir()) + ")" };
}
setImmediate(() => { try { fs.rmdirSync(path.join(app.getPath("downloads"), app.getName() + " tools")); } catch {} });      // the old download folder in Downloads, if it was left empty
let busy = false;
async function get(e) {
  if (!WIN) return { ok: false, error: "Not available here." };
  if (busy) return { ok: false, error: "Already downloading." };
  busy = true;
  const say = (pct, msg) => { try { e.sender.send("ff-progress", pct, msg); } catch {} };
  const dir = path.join(path.dirname(toolsDir()), ".downloads"); let part = "", tmp = "";      // inside the shared tools folder, never in Downloads
  try {
    const info = await newest(); fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, info.file); part = file + ".part";
    const r = await fetch(info.url, { headers: { "User-Agent": UA() }, redirect: "follow" });
    if (!r.ok) throw new Error("The download answered " + r.status + ".");
    const total = +r.headers.get("content-length") || info.size || 0, out = fs.createWriteStream(part), hash = crypto.createHash("sha256"), rd = r.body.getReader();
    let got = 0, last = -1, wErr = null; out.on("error", (x) => { wErr = x; });      // (12-17) a full disk stops the download at once
    for (;;) { const { done, value } = await rd.read(); if (done) break; if (wErr) throw wErr; const b = Buffer.from(value); if (!out.write(b)) await new Promise((ok) => out.once("drain", ok)); hash.update(b); got += b.length; const p = total ? Math.floor((got * 100) / total) : 0; if (p !== last) { last = p; say(p, "Downloading…"); } }
    await new Promise((ok, no) => out.end((err) => (err || wErr ? no(err || wErr) : ok())));
    // (12-17) a cut-off download is never used: it must be the whole file before the SHA-256 is even compared
    if ((info.size && got !== info.size) || fs.statSync(part).size !== got) throw new Error("The download was cut off (" + got + " of " + (info.size || total) + " bytes). Try again.");
    if (hash.digest("hex") !== info.sha256) throw new Error("The download doesn't match the SHA-256 GitHub gives for it. It was deleted.");
    fs.renameSync(part, file); part = "";
    say(100, "Unpacking…");
    const into = toolsDir(); tmp = into + ".new";
    fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
    await agUnpack(file, tmp);
    const found = {};
    (function walk(d) { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else if (/^(ffmpeg|ffprobe)\.exe$/i.test(n) && !found[n.toLowerCase()]) found[n.toLowerCase()] = p; else if (/^license(\.txt)?$/i.test(n) && !found.lic) found.lic = p; } })(tmp);
    if (!found["ffmpeg.exe"]) throw new Error("ffmpeg.exe wasn't in the download.");
    fs.rmSync(into, { recursive: true, force: true }); fs.mkdirSync(into, { recursive: true });
    fs.renameSync(found["ffmpeg.exe"], path.join(into, "ffmpeg.exe"));
    if (found["ffprobe.exe"]) fs.renameSync(found["ffprobe.exe"], path.join(into, "ffprobe.exe"));
    if (found.lic) fs.renameSync(found.lic, path.join(into, "LICENSE.txt"));          // the build's own licence stays next to it
    fs.rmSync(tmp, { recursive: true, force: true }); tmp = ""; fs.rmSync(file, { force: true });
    return { ok: true, path: path.join(into, "ffmpeg.exe") };
  } catch (err) { if (part) { try { fs.rmSync(part, { force: true }); } catch {} }
    if (tmp) { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch {} }      // (12-17) no half-unpacked folder is left
    return { ok: false, error: String(err.message || err) }; }
  finally { busy = false; try { fs.rmdirSync(dir); } catch {} }      // the download folder goes when it is empty
}

exports.setup = function () {
  find(); tf.setup({ ffmpeg: SPEC });          // Choose a file… / Forget my choice
  ipcMain.handle("ff-status", () => { const p = find(), b = !!p && p === bundled(); return { path: p, bundled: b, how: b ? "bundled" : p && p === tf.chosen("ffmpeg") ? "chosen" : tf.how("ffmpeg"), chosen: tf.chosen("ffmpeg"), looked: p ? [] : tf.looked("ffmpeg"), get: WIN && !p, apt: !WIN && !p ? "sudo apt install ffmpeg" : "" }; });
  ipcMain.handle("ff-info", async () => { try { return Object.assign({ ok: true }, await newest()); } catch (err) { return { ok: false, error: String(err.message || err) }; } });
  ipcMain.handle("ff-get", (e) => get(e));
  ipcMain.handle("ff-site", () => shell.openExternal("https://ffmpeg.org"));
};

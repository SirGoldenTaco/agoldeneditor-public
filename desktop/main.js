// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, ipcMain, shell, protocol } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once
require("./backup").setup();      // Backup: the save icon next to Settings (kit backup.js)

// media files reach the page through their own address (agmedia://), so the picture can be drawn and seeked like any web video
protocol.registerSchemesAsPrivileged([{ scheme: "agmedia", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true, bypassCSP: true } }]);

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const APP = "aGoldenEditor";
const RELEASES = "https://github.com/SirGoldenTaco/agoldeneditor-public/releases/latest";
const EXE_NAME = process.platform === "linux" ? "aGoldenEditor.AppImage" : "aGoldenEditor.exe";          // the file to download from a release

let exeAssetUrl = null;
let win = null;
const TABS = require("./tabs");          // several projects open at once: a page per tab

// A project file opened from Windows (double-click, "Open with"): the path is among the launch arguments.
const projectArg = (argv) => (argv || []).slice(1).find((a) => /\.agedit$/i.test(a) && fs.existsSync(a)) || "";
// One copy at a time. A second copy started just to open a project hands the file to the open copy and leaves, without asking anything.
if (!require("./single").claim(app, "aGoldenEditor", { quiet: !!projectArg(process.argv) })) return;
app.on("second-instance", (_e, argv) => {
  if (!win) return;
  if (win.isMinimized()) win.restore(); win.show(); win.focus();      // also brings it back from the tray
  const f = projectArg(argv); if (f) TABS.openFile(f);
});

// every tab's page
function guardPage(wc) {
  wc.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  // The app never leaves its own page: a dropped file or a link must not replace it
  wc.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(wc.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault();
    if (/^https?:\/\//.test(url)) shell.openExternal(url);
  });
}
function createWindow() {
  win = new BrowserWindow({ ...require("./frame").opts(),
    width: 1500, height: 940, minWidth: 720, minHeight: 520, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a",
    icon: path.join(__dirname, "icon.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  try { win.removeMenu(); } catch (e) {}          // no menu bar at all: Alt (used with the mouse on the timeline) never makes one flash
  TABS.attach(win, { app, preload: path.join(__dirname, "preload.js"), page: path.join(__dirname, "web", "index.html"), file: projectArg(process.argv), names: require("./editor").keepsRecent, onPage: guardPage });      // "file": started by opening a project file
  win.loadFile(path.join(__dirname, "web", "index.html"));
  require("./tray").attach(win, { name: "aGoldenEditor", ui: {"row": "toggle", "spots": [["#winCard", "append"]]} });   // the "Minimize to the system tray" switch
  require("./editor").guard(win);
}

ipcMain.handle("app-version", () => app.getVersion());
/* ---- Claude with your own API key (Settings → Claude): the page's request goes out from here; only ever to Anthropic's API */
ipcMain.handle("http-post", async (_e, url, headers, body) => {
  if (!/^https:\/\/api\.anthropic\.com\//.test(String(url))) return { ok: false, error: "not-allowed" };
  try {
    const r = await fetch(url, { method: "POST", headers: headers || {}, body: String(body || ""), signal: AbortSignal.timeout(180000) });
    return { ok: true, status: r.status, body: await r.text() };
  } catch (e) { return { ok: false, error: "network" }; }
});

require("./editor").start({ app, getWin: () => win, name: APP });
require("./fftool").setup();          // Settings → Tools: where ffmpeg is, and "Get it" when there is none

/* ---- updates from the GitHub release */
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }
ipcMain.handle("update-check", async () => {
  const current = app.getVersion(), page = RELEASES;
  // the newest version from where the release page's address points (not counted against GitHub's hourly limit)
  try {
    const res = await fetch(page, { redirect: "manual", headers: { "User-Agent": "aGoldenEditor" } });
    if (res.status === 429) return { ok: false, error: "rate-limit", reset: Math.floor(Date.now() / 1000) + (Number(res.headers.get("retry-after")) || 3600), current };
    const loc = res.headers.get("location") || "", v = /\/releases\/tag\/v?([^/?#]+)$/.exec(loc);
    if (!v) return { ok: false, error: res.status === 404 || /\/releases\/?$/.test(loc) ? "http-404" : "http-" + res.status, current };
    const latest = v[1];
    exeAssetUrl = page.replace(/\/releases\/latest$/, "/releases/download/v" + latest + "/" + EXE_NAME);          // the plain download link (not counted either)
    return { ok: true, current, latest, available: newer(latest, current) };
  } catch { return { ok: false, error: "network", current }; }
});
ipcMain.handle("update-install", async (e) => {
  const target = require("./self").file();
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    let res = await fetch(exeAssetUrl, { headers: { "User-Agent": "aGoldenEditor" }, redirect: "manual" });          // the plain download link: no key, not counted
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), APP + "-update.exe");
    const out = fs.createWriteStream(tmp);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    // the whole program or nothing (12-17 sweep): a dropped connection must never copy a cut-off file over the app
    { let sz = -1, mz = ""; try { sz = fs.statSync(tmp).size; const fd = fs.openSync(tmp, "r"), b = Buffer.alloc(2); fs.readSync(fd, b, 0, 2, 0); fs.closeSync(fd); mz = b.toString("latin1"); } catch {}
      if (sz <= 0 || (total && sz !== total) || mz !== (process.platform === "linux" ? "\x7fE" : "MZ")) { try { fs.rmSync(tmp, { force: true }); } catch {} return { ok: false, error: "incomplete" }; } }
    if (/[%^&|<>!"]/.test(target) || /[%^&|<>!"]/.test(os.tmpdir())) return { ok: false, error: "odd-path" };      // these break the update script
    if (process.platform === "linux") {           // a new file next to the AppImage, renamed over it, then started
      const next = target + ".new"; fs.copyFileSync(tmp, next); fs.chmodSync(next, 0o755); fs.renameSync(next, target); try { fs.unlinkSync(tmp); } catch {}
      spawn(target, [], { detached: true, stdio: "ignore" }).unref(); setTimeout(() => app.quit(), 300); return { ok: true };
    }
    const script = path.join(os.tmpdir(), APP + "-update.cmd");
    fs.writeFileSync(script, ["@echo off", "set tries=0", ":wait", "timeout /t 1 /nobreak >nul",
      `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "exit /b 1",
      ":run", `start "" "${target}"`, `del "${tmp}"`, 'del "%~f0"'].join("\r\n"));
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch { return { ok: false, error: "network" }; }
});

// the microphone, for recording a voice-over: allowed for the app's own page only, nothing else is
app.whenReady().then(() => {
  const ses = require("electron").session.defaultSession, own = (wc) => !!wc && !!TABS.of(wc);
  ses.setPermissionRequestHandler((wc, perm, cb, details) => cb(own(wc) && perm === "media" && !((details && details.mediaTypes) || []).includes("video")));
  ses.setPermissionCheckHandler((wc, perm) => own(wc) && perm === "media");
});
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
app.on("will-quit", () => TABS.end());

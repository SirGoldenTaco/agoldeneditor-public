/* Shared file: kept the same in each app that uses it (one source, copied out to each). Where a tool (ffmpeg, gifski, pandoc, Ghostscript…) is on
 * this computer. It looks, in this order:
 *   1. the file you chose for it (Settings → Tools → Choose a file…; kept in this app's own settings only). First since
 *      12-17: a choice behind a "Get it" copy changed nothing.
 *   2. the tools folder every aGolden app shares (what "Get it" put there, in any of them):
 *      Windows %LOCALAPPDATA%\aGolden tools, Linux ~/.local/share/aGolden tools ("aGolden Test tools" for test copies)
 *   3. the tool's usual install places (newest version first), then the folders of winget, Chocolatey and Scoop
 *   4. PATH
 * It never looks in another aGolden app's folders.
 *   const tf = require("./toolfind")(app);
 *   tf.find(key, { exe: ["gswin64c.exe"], places: ["C:\\Program Files\\gs\\gs*\\bin"], own: "ghostscript", reg: [...] }) -> path or ""
 *   tf.dir()           -> that shared tools folder (Get it unpacks into dir()/<tool>)
 *   tf.how(key)        -> "chosen" | "own" | "installed" | "path" | "" (where the last find found it)
 *   tf.looked(key)     -> the folders that were looked in (for "not found" messages)
 *   tf.setup(specs)    the IPC for the page: toolfind-choose (key) -> {ok, path} after a file dialog, toolfind-forget (key)
 */
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const { execFileSync } = require("child_process");
const WIN = process.platform === "win32";
const E = (k) => process.env[k] || "";

module.exports = function toolfind(app) {
  const file = () => path.join(app.getPath("userData"), "tools", "chosen.json");
  // one folder for the tools of every aGolden app on this computer (a test copy has its own)
  const dir = () => path.join(WIN ? (E("LOCALAPPDATA") || path.join(os.homedir(), "AppData", "Local")) : (E("XDG_DATA_HOME") || path.join(os.homedir(), ".local", "share")),
    "aGolden" + (/\bTest\b/.test(app.getName()) ? " Test" : "") + " tools");
  let chosen = null;
  const load = () => { if (chosen) return chosen; try { chosen = JSON.parse(fs.readFileSync(file(), "utf8")) || {}; } catch { chosen = {}; } return chosen; };
  const save = () => { try { fs.mkdirSync(path.dirname(file()), { recursive: true }); fs.writeFileSync(file(), JSON.stringify(chosen, null, 1)); } catch {} };
  const isFile = (p) => { try { return fs.statSync(p).isFile(); } catch { return false; } };
  // "C:\\Program Files\\gs\\gs*\\bin" -> every matching folder, newest version first
  function expand(pattern) {
    const parts = pattern.split(/[\\/]/); let out = [parts[0] === "" ? path.sep : parts[0] + (/^[A-Za-z]:$/.test(parts[0]) ? "\\" : "")];
    for (const seg of parts.slice(1)) {
      if (!seg) continue;
      const next = [];
      for (const base of out) {
        if (!seg.includes("*")) { next.push(path.join(base, seg)); continue; }
        const re = new RegExp("^" + seg.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$", "i");
        let names = []; try { names = fs.readdirSync(base).filter((n) => re.test(n)); } catch {}
        names.sort((a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: "base" }));
        for (const n of names) next.push(path.join(base, n));
      }
      out = next;
    }
    return out;
  }
  // folders package managers put their programs in
  const common = () => WIN ? [path.join(E("LOCALAPPDATA"), "Microsoft", "WinGet", "Links"), path.join(E("ProgramData") || "C:\\ProgramData", "chocolatey", "bin"),
    path.join(E("USERPROFILE") || os.homedir(), "scoop", "shims"), path.join(E("ProgramData") || "C:\\ProgramData", "scoop", "shims")]
    : ["/usr/local/bin", "/usr/bin", path.join(os.homedir(), ".local", "bin"), "/snap/bin", "/var/lib/flatpak/exports/bin", path.join(os.homedir(), ".local", "share", "flatpak", "exports", "bin")];
  // a folder named in the registry (Ghostscript keeps where it is there)
  const regCache = {};
  function fromRegistry(keys) {
    if (!WIN || !keys) return [];
    const k = keys.join("|"); if (regCache[k]) return regCache[k];
    const out = [];
    for (const key of keys) {
      try {
        const txt = execFileSync("reg.exe", ["query", key, "/s"], { windowsHide: true, timeout: 8000, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
        for (const m of txt.matchAll(/REG_\w+\s+([A-Za-z]:\\[^\r\n]+)/g)) { const p = m[1].trim(); out.push(/\.\w{2,4}$/.test(p) ? path.dirname(p) : p); }
      } catch {}
    }
    out.sort((a, b) => b.localeCompare(a, undefined, { numeric: true }));
    return (regCache[k] = out);
  }
  const lastHow = {}, lastLooked = {};
  function find(key, spec) {
    const exes = (spec.exe || []).map((x) => (WIN && !/\.\w+$/.test(x) ? x + ".exe" : x));
    const how = (h, p) => { lastHow[key] = h; return p; };
    const looked = [];
    const tryDir = (dir) => { looked.push(dir); for (const x of exes) { const p = path.join(dir, x); if (isFile(p)) return p; } return ""; };
    let p;
    const c = load()[key]; if (c && isFile(c)) return how("chosen", c);
    if (spec.own) { p = tryDir(path.join(dir(), spec.own)); if (p) return how("own", p); }
    if (spec.own) {
      p = isFile(path.join(app.getPath("userData"), "tools", spec.own, exes[0] || "")) ? path.join(app.getPath("userData"), "tools", spec.own, exes[0]) : "";      // got before the folder was shared
      if (p) return how("own", p);
    }
    for (const pat of spec.places || []) for (const d of expand(pat)) { p = tryDir(d); if (p) return how("installed", p); }
    for (const d of fromRegistry(spec.reg)) { p = tryDir(d); if (p) return how("installed", p); }
    for (const d of common()) { p = tryDir(d); if (p) return how("installed", p); }
    for (const d of String(E("PATH") || E("Path")).split(path.delimiter)) { if (!d) continue; for (const x of exes) { const f = path.join(d, x); if (isFile(f)) { lastLooked[key] = looked; return how("path", f); } } }
    looked.push("PATH"); lastLooked[key] = looked; lastHow[key] = "";
    return "";
  }
  function setup(specs) {
    const { ipcMain, dialog, BrowserWindow } = require("electron");
    ipcMain.handle("toolfind-choose", async (e, key) => {
      const spec = specs[key]; if (!spec) return { ok: false, error: "Unknown tool." };
      const exes = spec.exe.map((x) => (WIN && !/\.\w+$/.test(x) ? x + ".exe" : x));
      const r = await dialog.showOpenDialog(BrowserWindow.fromWebContents(e.sender), { title: "Where is " + (spec.name || key) + "? (" + exes.join(" or ") + ")", properties: ["openFile"],
        filters: WIN ? [{ name: spec.name || key, extensions: ["exe"] }] : [] });
      if (r.canceled || !r.filePaths[0]) return { ok: false, cancelled: true };
      const p = r.filePaths[0];
      if (!exes.some((x) => path.basename(p).toLowerCase() === x.toLowerCase())) return { ok: false, error: "That isn't " + (spec.name || key) + ": choose " + exes.join(" or ") + "." };
      load()[key] = p; save(); return { ok: true, path: p };
    });
    ipcMain.handle("toolfind-forget", (_e, key) => { delete load()[String(key)]; save(); return true; });
  }
  return { find, setup, dir, how: (k) => lastHow[k] || "", looked: (k) => lastLooked[k] || [], chosen: (k) => load()[k] || "" };
};

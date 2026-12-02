/* aGoldenEditor: the Export tab (the encoder).
 *
 * Windows: exports are jobs in a queue, made by ffmpeg on this PC (the graphics card encodes when it can). The queue
 * takes the timeline and also plain files to convert, one after the other, and keeps going while you edit.
 * Phone: there is no ffmpeg, so the timeline is played once from start to end and recorded as it plays.
 */
const X = Object.assign({ format: "mp4-h264", encoder: "auto", speed: "balanced", quality: "high", vbit: 12000, mb: 10, height: 0, fps: 0, abit: 192, rq: "high" }, store.get("ed-exp", {}));
const keepX = () => store.set("ed-exp", X);
let ENC = null, QS = { jobs: [], running: false, folder: "" }, expName = "";

function xfield(box, label, value, options, set, note) {
  const r = el("div", "fld"); r.appendChild(el("span", "", label));
  const s = el("select"); options.forEach(([v, t, off]) => { const o = el("option", "", t); o.value = v; if (off) o.disabled = true; s.appendChild(o); }); s.value = String(value);
  s.onchange = () => { set(s.value); keepX(); drawExport(); }; r.appendChild(s); box.appendChild(r);
  if (note) box.appendChild(el("div", "note", note));
  return s;
}
const HEIGHTS = [["0", "Same as the project"], ["2160", "4K (2160p)"], ["1440", "1440p"], ["1080", "1080p"], ["720", "720p"], ["480", "480p"]];
function drawExport() {
  const box = $("expSet"); box.textContent = "";
  if (!WIN) { drawRecord(box); return; }
  if (!ENC) { box.appendChild(el("div", "empty", "Looking at what this PC can encode…")); return; }
  if (!ENC.ok) { box.appendChild(el("div", "empty", ENC.error || "The video engine didn't start."));
    const g = el("button", "small", "Go to Settings → Tools"); g.type = "button"; g.style.marginTop = "8px"; g.onclick = () => window.agNeedTool ? agNeedTool("Exporting", "ffmpeg", "ffmpeg") : agTab("set"); box.appendChild(g); return; }
  const F = ENC.formats, f = F[X.format] || F["mp4-h264"], has = (n) => ENC.have.includes(n);
  const gpuFor = (v) => (v ? ENC.gpu.find((n) => n.startsWith(v + "_")) : "");
  xfield(box, "Format", X.format, Object.keys(F).map((k) => [k, F[k].name, F[k].v === "av1" && !gpuFor("av1") && !has("libsvtav1") && !has("libaom-av1")]), (v) => { X.format = v; }, f.note);
  if (f.v && f.v !== "gif" && f.v !== "prores" && f.v !== "vp9") {
    const oh = X.height && X.height < P.h ? X.height : P.h, ow = Math.round(P.w * oh / P.h), big = f.v === "h264" && Math.max(ow, oh) > 4096;
    const g = gpuFor(f.v), nice = g ? (/nvenc/.test(g) ? "NVIDIA graphics card (NVENC)" : /amf/.test(g) ? "AMD graphics card (AMF)" : "Intel graphics (Quick Sync)") : "";
    xfield(box, "Made by", g ? X.encoder : "cpu", [["auto", g ? "Automatic: " + nice : "Automatic", !g], ["gpu", nice || "Graphics card (none found for this format)", !g], ["cpu", "Processor: slower, a little smaller"]], (v) => { X.encoder = v; }, big ? "H.264 on a graphics card stops at 4096 pixels: this " + ow + "×" + oh + " picture is made by the processor (slower). H.265 can use the graphics card." : g ? "" : "No graphics-card encoder was found for this format, so the processor does it.");
  }
  if (f.v && f.v !== "gif" && f.v !== "prores") {
    xfield(box, "Quality", X.quality, [["high", "High"], ["medium", "Medium: smaller file"], ["low", "Low: smallest file"], ["size", "Fit under a size (Discord, e-mail…)"], ["bitrate", "A set bitrate"]], (v) => { X.quality = v; });
    if (X.quality === "size") {
      const r = el("div", "fld"); r.appendChild(el("span", "", "At most")); const i = el("input"); i.type = "number"; i.min = 1; i.step = 1; i.value = X.mb; i.title = "megabytes"; i.onchange = () => { X.mb = clamp(parseFloat(i.value) || 10, 0.5, 100000); keepX(); drawExport(); }; r.appendChild(i); box.appendChild(r);
      const qb = el("div", "ibtns"); qb.style.margin = "-2px 0 8px 116px"; [10, 25, 50, 100, 500].forEach((n) => { const b = el("button", "ghost small", n + " MB"); b.onclick = () => { X.mb = n; keepX(); drawExport(); }; qb.appendChild(b); }); box.appendChild(qb);
      const secs = P.outPt > P.inPt && X.useRange ? P.outPt - P.inPt : total(), kb = secs > 0 ? Math.floor(X.mb * 8192 * 0.965 / secs - X.abit) : 0;
      box.appendChild(el("div", "note", secs > 0 ? "For the timeline that leaves about " + Math.max(0, kb) + " kbps for the picture" + (kb < 600 ? ": very little, pick a smaller Height too." : ".") : "The picture gets whatever the size allows."));
    }
    if (X.quality === "bitrate") { const r = el("div", "fld"); r.appendChild(el("span", "", "Bitrate")); const i = el("input"); i.type = "number"; i.min = 200; i.step = 500; i.value = X.vbit; i.title = "kilobits per second"; i.onchange = () => { X.vbit = clamp(parseFloat(i.value) || 12000, 200, 400000); keepX(); }; r.appendChild(i); box.appendChild(r); box.appendChild(el("div", "note", "In kbps. 1080p is usually 8000 to 16000, 4K 35000 to 60000.")); }
    xfield(box, "Effort", X.speed, [["fast", "Fast"], ["balanced", "Balanced"], ["small", "Slow: best for its size"]], (v) => { X.speed = v; });
  }
  if (f.v) {
    xfield(box, "Height", X.height, HEIGHTS, (v) => { X.height = +v; }, f.v === "gif" ? "A GIF is at most 640 wide and 25 frames a second." : "");
    xfield(box, "Frame rate", X.fps, [["0", "Same as the project"], ["24", "24"], ["25", "25"], ["30", "30"], ["50", "50"], ["60", "60"], ["120", "120"]], (v) => { X.fps = +v; });
  }
  if (f.a && f.a !== "pcm" && f.a !== "wav" && f.a !== "flac") xfield(box, "Sound", X.abit, [["128", "128 kbps"], ["192", "192 kbps"], ["256", "256 kbps"], ["320", "320 kbps"]], (v) => { X.abit = +v; });
  const r = el("div", "fld"); r.appendChild(el("span", "", "Name")); const nm = el("input"); nm.type = "text"; nm.placeholder = projName; nm.value = expName; nm.oninput = () => { expName = nm.value; }; r.appendChild(nm); box.appendChild(r);
  if (P.outPt > P.inPt) xfield(box, "Part", X.useRange ? "1" : "0", [["0", "The whole timeline"], ["1", "Only the In / Out range (" + tcode(P.inPt) + " to " + tcode(P.outPt) + ")"]], (v) => { X.useRange = v === "1"; });
  const bt = el("div", "ibtns"), a = el("button", "small", "Add the timeline"), b = el("button", "ghost small", "Add files to convert…");
  a.onclick = queueTimeline; b.onclick = queueFiles; bt.appendChild(a); bt.appendChild(b); box.appendChild(bt);
  box.appendChild(el("div", "note", "")).style.margin = "10px 0 0";
  box.lastChild.textContent = total() > 0 ? "The timeline is " + tcode(total()) + " long, " + P.w + "×" + P.h + " at " + P.fps + " frames a second." : "The timeline is empty: add clips in the Edit tab, or convert files here.";
}
const rangeNow = () => (X.useRange && P.outPt > P.inPt ? { start: P.inPt, len: P.outPt - P.inPt } : null);
const settingsNow = () => ({ range: null, format: X.format, encoder: X.encoder, speed: X.speed, quality: X.quality, vbit: X.vbit, mb: X.mb, height: X.height, fps: X.fps, abit: X.abit });
/** The project the way the encoder wants it: clips name their file by id; a text clip carries its picture. */
function exportProject() {
  const W = Math.round(P.w / 2) * 2, H = Math.round(P.h / 2) * 2, missing = [];
  const tracks = P.tracks.map((tr) => ({ type: tr.type, muted: !!tr.muted, hidden: !!tr.hidden, clips: tr.clips.map((c) => {
    const o = { kind: c.kind, name: c.name, media: c.media, start: c.start, in: c.in, dur: c.dur, speed: c.speed, vol: c.vol, mute: c.mute, opacity: c.opacity, x: c.x, y: c.y, scale: c.scale, rot: c.rot, fadeIn: c.fadeIn, fadeOut: c.fadeOut, bright: c.bright, contrast: c.contrast, sat: c.sat, cl: c.cl || 0, cr: c.cr || 0, ct: c.ct || 0, cb: c.cb || 0, flipH: !!c.flipH, flipV: !!c.flipV, hue: c.hue || 0, blur: c.blur || 0, bgBlur: !!c.bgBlur, ext: extOf(c, tr), xin: xinOf(c, tr), anim: !!c.anim, scale2: c.scale2, x2: c.x2, y2: c.y2, rot2: c.rot2, ease: c.ease || "smooth" };
    if (c.kind === "text") o.png = textLayer(c, W, H).toDataURL("image/png"); else if (c.kind === "still") { o.png = STILLS.get(c.still) || ""; if (!o.png) missing.push("a freeze frame"); } else if (!MEDIA.has(c.media)) missing.push(c.name);
    return o;
  }) }));
  return { project: { w: W, h: H, fps: P.fps, tracks }, missing };
}
async function queueTimeline() {
  if (total() <= 0) { toast("The timeline is empty"); return; }
  const e = exportProject(); if (e.missing.length) { toast("Missing file: " + e.missing[0] + ". Add it again in Media first.", 5000); return; }
  const r = await window.ed.queueAdd({ kind: "timeline", name: expName.trim() || projName, project: e.project, settings: Object.assign(settingsNow(), { range: rangeNow() }), start: OPT.startQ });
  if (!r || !r.ok) { toast((r && r.error) || "Couldn't add it", 5000); return; }
  toast(OPT.startQ ? "Exporting…" : "Added to the queue"); alog("export queued: timeline " + X.format);
}
async function queueFiles() {
  const list = await window.ed.importMedia(); let n = 0;
  for (const m of list || []) { if (m.error) { toast(m.name + ": " + m.error, 4000); continue; } const r = await window.ed.queueAdd({ kind: "file", name: m.name.replace(/\.[^.]+$/, ""), media: m.id, settings: settingsNow(), start: OPT.startQ }); if (r && r.ok) n++; else toast((r && r.error) || "Couldn't add " + m.name, 4000); }
  if (n) { toast(n + " file" + (n > 1 ? "s" : "") + " added to the queue"); alog("export queued: " + n + " files " + X.format); }
}
const etaText = (s) => (s > 3600 ? Math.floor(s / 3600) + " h " + Math.round((s % 3600) / 60) + " min" : s > 90 ? Math.round(s / 60) + " min" : Math.max(1, Math.round(s)) + " s");
function drawQueue() {
  const box = $("queue"); box.textContent = "";
  if (!QS.jobs.length) box.appendChild(el("div", "empty", "Nothing in the queue. Add the timeline, or files to convert."));
  for (const j of QS.jobs) {
    const d = el("div", "job " + j.status), r1 = el("div", "r1"); r1.appendChild(el("div", "t", j.name + (j.kind === "timeline" ? "  (timeline)" : "")));
    const btn = (t, fn, cls) => { const b = el("button", (cls || "ghost") + " small", t); b.onclick = fn; r1.appendChild(b); };
    if (j.status === "done") { btn("Play", () => window.ed.queuePlay(j.id)); btn("Show", () => window.ed.queueShow(j.id)); }
    if (j.status === "working" || j.status === "waiting") btn("Cancel", () => window.ed.queueCancel(j.id)); else btn("✕", () => window.ed.queueRemove(j.id));
    d.appendChild(r1);
    d.appendChild(el("div", "s", j.format + " · " + (j.status === "waiting" ? "Waiting" : j.status === "working" ? j.pct + "%" + (j.speed ? " · " + j.speed.toFixed(1) + "× real time" + (j.eta ? " · about " + etaText(j.eta) + " left" : "") : "") + (j.used ? " · " + j.used : "") : j.status === "done" ? "Done in " + etaText(j.took) + " · " + fmtSize(j.size) + " · " + j.out : j.status === "cancelled" ? "Cancelled" : "Failed: " + j.error)));
    if (j.status === "working") { const pr = el("div", "pr"), i = el("i"); i.style.width = j.pct + "%"; pr.appendChild(i); d.appendChild(pr); }
    box.appendChild(d);
  }
  $("qStart").disabled = QS.running || !QS.jobs.some((j) => j.status === "waiting");
  const f = $("expFolder"); f.textContent = ""; f.appendChild(el("span", "", "Saved in " + QS.folder)); f.appendChild(el("span", "grow"));
  const mk = (t, a) => { const b = el("button", "ghost small", t); b.onclick = async () => { takeQ(await window.ed.outFolder(a)); }; f.appendChild(b); };
  mk("Open", "open"); mk("Change", "pick");
}
function takeQ(s) { if (!s || !s.jobs) return; (s.log || []).forEach((l) => alog("ed: " + l)); const done = s.jobs.filter((j) => j.status === "done").length, was = QS.jobs.filter((j) => j.status === "done").length; QS = s; drawQueue(); if (done > was && $("exp").hidden) toast("Export finished: " + s.jobs.filter((j) => j.status === "done").pop().out, 4000); }

/* ---- phone: the timeline is recorded while it plays ---- */
let rec = null;
function drawRecord(box) {
  box.appendChild(el("div", "note", "")).style.margin = "0 0 10px";
  box.lastChild.textContent = "On a phone the export is recorded while the timeline plays once, so it takes as long as the video. Keep the app open until it finishes. (On Windows the export is much faster and has more formats.)";
  xfield(box, "Quality", X.rq, [["high", "High"], ["medium", "Medium: smaller file"], ["low", "Low: smallest file"]], (v) => { X.rq = v; });
  const bt = el("div", "ibtns"), a = el("button", "small", rec ? "Stop" : "Export the timeline"); a.onclick = () => (rec ? stopRecord(true) : startRecord()); bt.appendChild(a); box.appendChild(bt);
  const st = el("div", "note", rec ? "Recording… " + Math.floor(T * 100 / Math.max(0.01, total())) + "%" : total() > 0 ? "The timeline is " + tcode(total()) + " long." : "The timeline is empty."); st.id = "recState"; st.style.margin = "10px 0 0"; box.appendChild(st);
}
function startRecord() {
  if (total() <= 0) { toast("The timeline is empty"); return; }
  const type = ["video/mp4;codecs=avc1.640028,mp4a.40.2", "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"].find((t) => window.MediaRecorder && MediaRecorder.isTypeSupported(t));
  if (!type) { toast("This device can't record video here."); return; }
  pause(); const ac = audioCtx(); if (ac && ac.state === "suspended") ac.resume();
  recording = false; view.width = Math.round(P.w / 2) * 2; view.height = Math.round(P.h / 2) * 2; recording = true;      // full size while recording, whatever the preview setting
  const stream = view.captureStream(P.fps), chunks = [];
  if (ac) { recDest = ac.createMediaStreamDestination(); master.disconnect(); master.gain.value = 1; master.connect(recDest); recDest.stream.getAudioTracks().forEach((t) => stream.addTrack(t)); }      // the sound goes into the recording at full level (the preview volume never counts), not the speaker
  const px = view.width * view.height, bits = Math.round(px * P.fps * (X.rq === "high" ? 0.16 : X.rq === "medium" ? 0.09 : 0.05));
  const mr = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: clamp(bits, 800000, 60000000), audioBitsPerSecond: 192000 });
  mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  mr.onstop = () => finishRecord(new Blob(chunks, { type: type.split(";")[0] }), /mp4/.test(type) ? "mp4" : "webm");
  rec = { mr, cancelled: false, timer: setInterval(() => { const s = $("recState"); if (s) s.textContent = "Recording… " + Math.floor(T * 100 / Math.max(0.01, total())) + "%"; }, 400) };
  dropPlayers(); seek(0); mr.start(1000); drawExport(); alog("record export start: " + type);
  setTimeout(() => { window.onPlayEnd = () => stopRecord(false); play(); }, 350);
}
function stopRecord(cancel) {
  if (!rec) return; rec.cancelled = !!cancel; window.onPlayEnd = null; clearInterval(rec.timer); pause();
  setTimeout(() => { try { rec.mr.stop(); } catch (e) { finishRecord(null); } }, cancel ? 0 : 250);
}
async function finishRecord(blob, ext) {
  const was = rec; rec = null; recording = false;
  if (AC && recDest) { try { master.disconnect(); master.gain.value = PVOL; master.connect(AC.destination); } catch (e) {} recDest = null; }
  sizeView(); seek(0); drawExport();
  if (!blob || !was || was.cancelled) { toast("Export stopped"); return; }
  const name = (expName.trim() || projName || "export").replace(/[<>:"/\\|?*]/g, " ") + "." + ext;
  if (DROID && window.AndroidNative.saveBegin) {
    const id = window.AndroidNative.saveBegin(name, blob.type); if (!id) { toast("Couldn't save the file."); return; }
    for (let at = 0; at < blob.size; at += 786432) {          // in pieces: a whole video doesn't fit in one message to the app
      const buf = new Uint8Array(await blob.slice(at, at + 786432).arrayBuffer()); let s = ""; for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode.apply(null, buf.subarray(i, i + 32768));
      if (!window.AndroidNative.saveChunk(id, btoa(s))) { toast("Couldn't save the file."); return; }
    }
    const where = window.AndroidNative.saveEnd(id); toast(where ? "Saved in " + where : "Couldn't save the file.", 5000); alog("record export saved: " + fmtSize(blob.size));
  } else { const a = el("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast("Saved: " + name, 4000); }
}

/* ---- start ---- */
// what this PC can encode: asked again when ffmpeg changes (Settings → Tools: Get it, Use another file…, Forget my
// choice, Check again) and when the Export tab opens without a working ffmpeg, so it's found without a restart
function loadEnc() { return window.ed.encoders().then((e) => { ENC = e; if (!$("exp").hidden) drawExport(); alog("encoders: " + (e.ok ? (e.gpu.length ? e.gpu.join(",") : "processor only") : "ffmpeg failed")); }); }
window.expRetools = () => { if (!WIN) return; ENC = null; if (!$("exp").hidden) drawExport(); loadEnc(); };
function expShown() {
  if (WIN && ENC && !ENC.ok) window.expRetools(); drawExport(); if (WIN) window.ed.queueState().then(takeQ);
  if (WIN && window.needsFf) window.needsFf("Exporting");          // no ffmpeg: says so right away, with the way to Settings → Tools
}
function expChanged() { if (!$("exp").hidden) drawExport(); }
window.expShown = expShown; window.expChanged = expChanged;
if (WIN) {
  loadEnc();
  window.ed.onQueue(takeQ);
  $("qStart").onclick = async () => takeQ(await window.ed.queueStart());
  $("qClear").onclick = async () => takeQ(await window.ed.queueClear());
} else { $("qStart").hidden = true; $("qClear").hidden = true; $("queue").textContent = ""; $("queue").appendChild(el("div", "empty", "Exports are saved in Movies/aGoldenEditor on the phone.")); }

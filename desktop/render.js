/* aGoldenEditor: turning a timeline (or a single file) into an ffmpeg command.
 *
 * No Electron in here, only the arithmetic, so it can be tested on its own.
 *
 * A project:  { w, h, fps, tracks: [{ type: "video"|"audio", muted, hidden, clips: [clip] }] }   (tracks[0] is the TOP row)
 * A clip:     { kind: "video"|"image"|"audio"|"text", path, start, in, dur, speed, vol, mute, opacity, x, y, scale, rot,
 *               fadeIn, fadeOut, bright, contrast, sat, hasAudio }
 *   start/dur are seconds on the timeline, "in" is seconds into the source file, x/y are offsets as a share of the frame.
 *   A text clip arrives as a picture the page drew (path = that PNG), so it looks exactly like the preview.
 */
const num = (v, d) => (Number.isFinite(+v) ? +v : d);
const HUE_SIGN = 1;                 // which way ffmpeg turns the colours compared with the preview
const f3 = (n) => (Math.round(n * 1000) / 1000).toString();

function total(project) {
  let t = 0;
  for (const tr of project.tracks || []) for (const c of tr.clips || []) t = Math.max(t, num(c.start, 0) + num(c.dur, 0));
  return t;
}

/** atempo only takes 0.5 to 100 at a time: slower than half speed is done in steps */
function tempo(speed) { const out = []; let s = speed; while (s < 0.5) { out.push("atempo=0.5"); s /= 0.5; } while (s > 100) { out.push("atempo=100"); s /= 100; } out.push("atempo=" + f3(s)); return out; }

/** The inputs and the filter graph for a timeline. Returns { inputs: [args], graph, vout, aout, dur }. */
function timeline(project, opt) {
  opt = opt || {};
  const W = Math.max(2, Math.round(num(project.w, 1920) / 2) * 2), H = Math.max(2, Math.round(num(project.h, 1080) / 2) * 2), FPS = num(project.fps, 30), T = Math.max(0.1, total(project));
  const inputs = [], g = [], wantV = opt.video !== false, wantA = opt.audio !== false;      // a part nobody asked for is left out: ffmpeg refuses a graph with an unused end
  let last = "base", n = 0;
  if (wantV) g.push(`color=c=black:s=${W}x${H}:r=${f3(FPS)}:d=${f3(T)},format=yuv420p[base]`);

  // pictures: bottom row first, so the top row ends up in front
  const vtracks = (project.tracks || []).filter((t) => t.type === "video" && !t.hidden).slice().reverse();
  for (const tr of wantV ? vtracks : []) for (const c of (tr.clips || []).slice().sort((a, b) => a.start - b.start)) {
    if (c.kind === "audio" || !c.path || !(c.dur > 0)) continue;
    // a dissolve: c.xin = seconds this clip fades in over the clip before it; c.ext = seconds this clip keeps playing under the next one
    const ext = Math.max(0, num(c.ext, 0)), xin = Math.max(0, num(c.xin, 0));
    const sp = c.kind === "video" ? Math.max(0.05, num(c.speed, 1)) : 1, i = inputs.length, start = num(c.start, 0), dur = num(c.dur, 0) + ext;
    if (c.kind === "video") inputs.push(["-ss", f3(num(c.in, 0)), "-t", f3(dur * sp + 0.05), "-i", c.path]);
    else inputs.push(["-loop", "1", "-framerate", f3(FPS), "-t", f3(dur), "-i", c.path]);
    const sc = Math.max(0.01, num(c.scale, 1)), fl = [], pre = [];
    pre.push(c.kind === "video" ? `setpts=(PTS-STARTPTS)/${f3(sp)}` : "setpts=PTS-STARTPTS");
    pre.push(`fps=${f3(FPS)}`);
    // the crop: shares of the source cut off each side. What is left is what gets fitted into the frame.
    const cl = Math.max(0, num(c.cl, 0)), cr = Math.max(0, num(c.cr, 0)), ct = Math.max(0, num(c.ct, 0)), cb = Math.max(0, num(c.cb, 0));
    if ((cl > 0.0005 || cr > 0.0005 || ct > 0.0005 || cb > 0.0005) && cl + cr < 0.99 && ct + cb < 0.99)
      {
      let cx = cl.toFixed(5), cy = ct.toFixed(5), ex = "";
      if (c.cm) {          // the kept part moves across the clip, from cl/ct to cl2/ct2 (the same rule as cropAt in the page); a backwards clip is turned round later, so its clock runs down here
        const D = Math.max(0.04, num(c.dur, 0)), a = Math.min(1, Math.max(0, num(c.cmA, 0))), b = Math.min(1, Math.max(0, num(c.cmB, 1))), clock = c.rev && c.kind === "video" ? `(${f3(dur)}-t)` : "t";
        const q = `(${a.toFixed(5)}+(${(b - a).toFixed(5)})*min(1\\,max(0\\,${clock}/${f3(D)})))`, e = c.cease === "linear" ? q : `(${q}*${q}*(3-2*${q}))`;
        const l2 = Math.min(cl + cr, Math.max(0, num(c.cl2, cl))), t2 = Math.min(ct + cb, Math.max(0, num(c.ct2, ct)));
        cx = `(${cl.toFixed(5)}+(${(l2 - cl).toFixed(5)})*${e})`; cy = `(${ct.toFixed(5)}+(${(t2 - ct).toFixed(5)})*${e})`; ex = ":exact=1";
      }
      pre.push(`crop=w='iw*${(1 - cl - cr).toFixed(5)}':h='ih*${(1 - ct - cb).toFixed(5)}':x='iw*${cx}':y='ih*${cy}'${ex}`);
      }
    if (c.flipH) pre.push("hflip");
    if (c.flipV) pre.push("vflip");
    if (c.rev && c.kind === "video") pre.push(`trim=duration=${f3(dur)}`, "reverse", "setpts=PTS-STARTPTS");      // trimmed first: the file is read a little past the clip's end, and backwards that extra would come first          // backwards (the whole clip is held in memory while it is turned round)
    const op = Math.min(1, Math.max(0, num(c.opacity, 1)));
    // the transition into this clip (c.xt): a dissolve fades it in over the clip before; "black" brings it up from black in the
    // first half of the time (the clip before fades out over c.xbo seconds); a slide brings the whole picture in from a side
    const xt = c.xt === "black" || c.xt === "slideR" || c.xt === "slideL" ? c.xt : "dissolve", xbo = Math.max(0, num(c.xbo, 0));
    const fi = Math.min(Math.max(num(c.fadeIn, 0), xt === "black" ? xin / 2 : xt === "dissolve" ? xin : 0), dur), fo = ext > 0 ? 0 : Math.min(Math.max(num(c.fadeOut, 0), xbo), dur);
    const tail = [];                       // see-through, fades and timing: the same for the clip and for its blurred backdrop
    if (op < 0.999) tail.push(`colorchannelmixer=aa=${f3(op)}`);
    if (fi > 0.01) tail.push(`fade=t=in:st=0:d=${f3(fi)}:alpha=1`);
    if (fo > 0.01) tail.push(`fade=t=out:st=${f3(dur - fo)}:d=${f3(fo)}:alpha=1`);
    tail.push(`trim=duration=${f3(dur)}`, `setpts=PTS+${f3(start)}/TB`);
    let from = `[${i}:v]`;
    // blur an area: c.az = { x, y, w, h (shares of the picture), s (how strong, as pixels on a 1080-tall picture) }
    if (c.az && num(c.az.w, 0) > 0.01 && num(c.az.h, 0) > 0.01) {
      const ax = Math.min(0.98, Math.max(0, num(c.az.x, 0))), ay = Math.min(0.98, Math.max(0, num(c.az.y, 0))), aw = Math.min(1 - ax, num(c.az.w, 0.3)), ah = Math.min(1 - ay, num(c.az.h, 0.3));
      const srcH = num(c.srcH, 0) > 0 ? num(c.srcH, 0) * (1 - ct - cb) : 1080, sg = Math.max(0.5, num(c.az.s, 24) * srcH / 1080);
      g.push(`${from}${pre.join(",")},split=2[za${n}][zb${n}]`);
      g.push(`[zb${n}]crop=w='iw*${aw.toFixed(5)}':h='ih*${ah.toFixed(5)}':x='iw*${ax.toFixed(5)}':y='ih*${ay.toFixed(5)}',gblur=sigma=${f3(sg)}[zc${n}]`);
      g.push(`[za${n}][zc${n}]overlay=x='main_w*${ax.toFixed(5)}':y='main_h*${ay.toFixed(5)}'[zd${n}]`);
      from = `[zd${n}]`; pre.length = 0; pre.push("null");
    }
    if (c.bgBlur) {
      // the empty part of the frame is filled with a blurred, darker copy of the clip that covers the whole frame
      g.push(`${from}${pre.join(",")},split=2[m${n}][b${n}]`);
      g.push(`[b${n}]scale=w='trunc(max(${W}/iw\\,${H}/ih)*iw/2)*2':h='trunc(max(${W}/iw\\,${H}/ih)*ih/2)*2':flags=bilinear,crop=${W}:${H},gblur=sigma=${f3(28 * H / 1080)},format=rgba,colorchannelmixer=rr=0.7:gg=0.7:bb=0.7,${tail.join(",")}[bg${n}]`);
      g.push(`[${last}][bg${n}]overlay=x=0:y=0:enable='between(t,${f3(start)},${f3(start + dur)})':eof_action=pass[ob${n}]`);
      last = "ob" + n; from = `[m${n}]`;
    } else fl.push(...pre);
    // Movement over time: the size, place and turn go from their start values to their end values across the clip.
    // "pe" is how far along the clip is (0 to 1), in ffmpeg's own formula language; t is the clip's own time here.
    const D0 = Math.max(0.04, num(c.dur, 0)), anim = !!c.anim, lin = `min(1\\,max(0\\,t/${f3(D0)}))`;
    const pe = c.ease === "linear" ? lin : `(${lin}*${lin}*(3-2*${lin}))`;
    const go = (v1, v2) => (anim && Math.abs(v2 - v1) > 1e-6 ? `(${f3(v1)}+(${f3(v2 - v1)})*${pe})` : f3(v1));
    const sc2 = anim ? Math.max(0.01, num(c.scale2, sc)) : sc, scMax = Math.max(sc, sc2), rot = num(c.rot, 0), rot2 = anim ? num(c.rot2, rot) : rot;
    // fitted inside the frame, at the largest size the clip reaches
    fl.push(`scale=w='trunc(min(${W}/iw\\,${H}/ih)*iw*${f3(scMax)}/2)*2':h='trunc(min(${W}/iw\\,${H}/ih)*ih*${f3(scMax)}/2)*2':flags=bicubic`);
    const br = num(c.bright, 1), co = num(c.contrast, 1), sa = num(c.sat, 1), hue = num(c.hue, 0), blur = Math.max(0, num(c.blur, 0));
    if (Math.abs(co - 1) > 0.001 || Math.abs(sa - 1) > 0.001) fl.push(`eq=contrast=${f3(co)}:saturation=${f3(sa)}`);
    if (Math.abs(hue) > 0.5) fl.push(`hue=h=${f3(HUE_SIGN * hue)}`);
    if (blur > 0.05) fl.push(`gblur=sigma=${f3(blur * H / 1080)}`);
    // green screen: the pixels close to that colour become see-through (the same rule as the preview)
    if (c.key && /^#[0-9a-f]{6}$/i.test(String(c.key.color || ""))) fl.push(`chromakey=0x${String(c.key.color).slice(1)}:${f3(Math.min(1, Math.max(0.01, num(c.key.sim, 0.12))))}:0.06`);
    fl.push("format=rgba");
    if (Math.abs(br - 1) > 0.001) fl.push(`colorchannelmixer=rr=${f3(br)}:gg=${f3(br)}:bb=${f3(br)}`);
    if (Math.abs(rot) > 0.01 || Math.abs(rot2) > 0.01) {
      if (Math.abs(rot2 - rot) > 0.01) fl.push(`rotate=a='${go(rot, rot2)}*PI/180':c=black@0:ow='hypot(iw,ih)':oh=ow`);      // turning: a square big enough for every angle
      else fl.push(`rotate=${f3(rot * Math.PI / 180)}:c=black@0:ow=rotw(${f3(rot * Math.PI / 180)}):oh=roth(${f3(rot * Math.PI / 180)})`);
    }
    if (Math.abs(sc2 - sc) > 1e-4) fl.push(`scale=w='trunc(iw*${go(sc, sc2)}/${f3(scMax)}/2)*2':h='trunc(ih*${go(sc, sc2)}/${f3(scMax)}/2)*2':eval=frame:flags=bilinear`);
    fl.push(...tail);
    g.push(`${from}${fl.join(",")}[v${n}]`);
    // the place: on the timeline's clock now, so "how far along" counts from the clip's start
    const peT = pe.split("t/").join(`(t-${f3(start)})/`), x1 = num(c.x, 0), y1 = num(c.y, 0), x2 = anim ? num(c.x2, x1) : x1, y2 = anim ? num(c.y2, y1) : y1;
    const mv = (v1, v2, size) => (Math.abs(v2 - v1) > 1e-6 ? `(${f3(v1)}+(${f3(v2 - v1)})*${peT})*${size}` : f3(v1 * size));
    let ox = mv(x1, x2, W); const oy = mv(y1, y2, H);
    if ((xt === "slideR" || xt === "slideL") && xin > 0.01) { const q = `min(1\\,max(0\\,(t-${f3(start)})/${f3(xin)}))`; ox = `${ox}+(${xt === "slideR" ? "" : "-"}${W})*(1-${q}*${q}*(3-2*${q}))`; }
    g.push(`[${last}][v${n}]overlay=x='(W-w)/2+${ox}':y='(H-h)/2+${oy}':enable='between(t,${f3(start)},${f3(start + dur)})':eof_action=pass[o${n}]`);
    last = "o" + n; n++;
  }
  if (wantV) g.push(`[${last}]format=yuv420p[vout]`);

  // sound: every clip that has some, delayed to its place, then mixed
  const mix = [];
  for (const tr of wantA ? project.tracks || [] : []) {
    if (tr.muted) continue;
    for (const c of tr.clips || []) {
      if ((c.kind !== "video" && c.kind !== "audio") || !c.path || !c.hasAudio || c.mute || !(c.dur > 0)) continue;
      if (tr.type === "video" && tr.hidden) continue;
      const ext = Math.max(0, num(c.ext, 0)), xin = Math.max(0, num(c.xin, 0));
      const sp = Math.max(0.05, num(c.speed, 1)), i = inputs.length, start = num(c.start, 0), dur = num(c.dur, 0) + ext, vol = Math.max(0, num(c.vol, 1));
      if (vol <= 0 && !(num(c.vol2, 0) > 0)) continue;
      inputs.push(["-ss", f3(num(c.in, 0)), "-t", f3(dur * sp + 0.05), "-i", c.path]);
      const fl = ["aresample=48000", "aformat=sample_fmts=fltp:channel_layouts=stereo", "asetpts=PTS-STARTPTS"];
      if (Math.abs(sp - 1) > 0.001) fl.push(...tempo(sp));
      fl.push(`atrim=duration=${f3(dur)}`);
      if (c.rev) fl.push("areverse", "asetpts=PTS-STARTPTS");
      const vol2 = c.vol2 == null ? null : Math.max(0, num(c.vol2, vol)), D0 = Math.max(0.04, num(c.dur, 0));
      if (vol2 !== null && Math.abs(vol2 - vol) > 0.001) fl.push(`volume='${f3(vol)}+(${f3(vol2 - vol)})*min(1\\,max(0\\,t/${f3(D0)}))':eval=frame`);      // the volume goes from its start value to its end value across the clip
      else if (Math.abs(vol - 1) > 0.001) fl.push(`volume=${f3(vol)}`);
      // lower under other sound: c.duck = { g: the volume while lowered, r: seconds to go down and to come back, iv: [[from, to]] on the clip's own clock }
      if (c.duck && Array.isArray(c.duck.iv) && c.duck.iv.length && num(c.duck.g, 1) < 0.999) {
        const r = Math.max(0.02, num(c.duck.r, 0.35)), one = ([a, b]) => `max(0\\,min(1\\,min((t-${f3(num(a, 0) - r)})/${f3(r)}\\,(${f3(num(b, 0) + r)}-t)/${f3(r)})))`;
        const d = c.duck.iv.slice(0, 40).map(one).reduce((acc, e) => (acc ? `max(${acc}\\,${e})` : e), "");
        fl.push(`volume='1-${f3(1 - num(c.duck.g, 1))}*${d}':eval=frame`);
      }
      const xt = c.xt === "black" ? "black" : "other", xbo = Math.max(0, num(c.xbo, 0));
      const fi = Math.min(Math.max(num(c.fadeIn, 0), xt === "black" ? xin / 2 : xin), dur), fo = ext > 0 ? ext : Math.min(Math.max(num(c.fadeOut, 0), xbo), dur);
      if (fi > 0.01) fl.push(`afade=t=in:st=0:d=${f3(fi)}`);
      if (fo > 0.01) fl.push(`afade=t=out:st=${f3(dur - fo)}:d=${f3(fo)}`);
      if (start > 0.0005) fl.push(`adelay=${Math.round(start * 1000)}:all=1`);
      g.push(`[${i}:a]${fl.join(",")}[a${mix.length}]`);
      mix.push(`[a${mix.length}]`);
    }
  }
  if (!wantA) { /* no sound in this export */ }
  else if (mix.length) g.push(`${mix.join("")}amix=inputs=${mix.length}:normalize=0:dropout_transition=0,apad,atrim=duration=${f3(T)}[aout]`);
  else g.push(`anullsrc=r=48000:cl=stereo,atrim=duration=${f3(T)}[aout]`);
  return { inputs, graph: g.join(";"), vout: "[vout]", aout: "[aout]", dur: T, w: W, h: H, fps: FPS };
}

/* ---- the export formats (the "Media Encoder" side) ---- */
const FORMATS = {
  "mp4-h264": { name: "MP4 · H.264", note: "plays everywhere", ext: "mp4", v: "h264", a: "aac" },
  "mp4-h265": { name: "MP4 · H.265 (HEVC)", note: "smaller at the same quality, newer devices", ext: "mp4", v: "hevc", a: "aac" },
  "mp4-av1": { name: "MP4 · AV1", note: "smallest, slow without a recent graphics card", ext: "mp4", v: "av1", a: "aac" },
  "mkv-h264": { name: "MKV · H.264", note: "survives a crash halfway through", ext: "mkv", v: "h264", a: "aac" },
  "webm-vp9": { name: "WebM · VP9", note: "for the web", ext: "webm", v: "vp9", a: "opus" },
  "mov-prores": { name: "MOV · ProRes 422 HQ", note: "huge, for more editing elsewhere", ext: "mov", v: "prores", a: "pcm" },
  "gif": { name: "GIF", note: "no sound, short clips only", ext: "gif", v: "gif", a: "" },
  "mp3": { name: "MP3", note: "sound only", ext: "mp3", v: "", a: "mp3" },
  "wav": { name: "WAV", note: "sound only, uncompressed", ext: "wav", v: "", a: "wav" },
  "flac": { name: "FLAC", note: "sound only, lossless", ext: "flac", v: "", a: "flac" },
};
// quality: the "constant quality" number for each family (lower = better, bigger)
const Q = { high: { x264: 18, x265: 21, av1: 26, vp9: 26, nv: 19 }, medium: { x264: 22, x265: 25, av1: 32, vp9: 32, nv: 24 }, low: { x264: 27, x265: 30, av1: 40, vp9: 40, nv: 30 } };

/**
 * Encoder arguments. s = { format, encoder: "auto"|"cpu"|"gpu", quality: "high"|"medium"|"low"|"bitrate", vbit (kbps), abit (kbps), speed: "fast"|"balanced"|"small" }
 * have = { names of the encoders this ffmpeg has that actually work on this PC: true }
 * Returns { v: [...], a: [...], ext, used } or throws with a readable reason.
 */
function encoder(s, have, dim) {
  const F = FORMATS[s.format] || FORMATS["mp4-h264"], q = Q[s.quality] || Q.high, v = [], a = [];
  const gpu = s.encoder !== "cpu", sp = s.speed || "balanced";
  const pick = (...names) => names.find((n) => have[n]);
  let used = "";
  const rate = (crfArgs) => (s.quality === "bitrate" && s.vbit > 0 ? ["-b:v", Math.round(s.vbit) + "k", "-maxrate", Math.round(s.vbit * (s.tight ? 1.05 : 1.5)) + "k", "-bufsize", Math.round(s.vbit * (s.tight ? 1 : 3)) + "k"] : crfArgs);
  // H.264 on a graphics card stops at 4096 pixels wide or tall (H.265 and AV1 go to 8192): a bigger picture is done by the processor
  const tooBig = (codec) => dim && (Math.max(dim.w, dim.h) > (codec === "h264" ? 4096 : 8192));
  const hw = (codec) => {
    const n = gpu && !tooBig(codec) ? pick(codec + "_nvenc", codec + "_amf", codec + "_qsv") : null;
    if (!n && s.encoder === "gpu") throw new Error(tooBig(codec) ? "A " + dim.w + "×" + dim.h + " picture is too big for the graphics card in this format (H.264 stops at 4096). Pick H.265, a smaller height, or the processor." : "No graphics-card encoder for this format was found on this PC.");
    return n;
  };
  const hwArgs = (n) => {
    if (/_nvenc$/.test(n)) return ["-c:v", n, "-preset", sp === "fast" ? "p3" : sp === "small" ? "p7" : "p5", ...rate(["-rc", "vbr", "-cq", String(q.nv), "-b:v", "0"])];
    if (/_amf$/.test(n)) return ["-c:v", n, "-quality", sp === "fast" ? "speed" : sp === "small" ? "quality" : "balanced", ...rate(["-rc", "cqp", "-qp_i", String(q.nv), "-qp_p", String(q.nv)])];
    return ["-c:v", n, "-preset", sp === "fast" ? "veryfast" : sp === "small" ? "veryslow" : "medium", ...rate(["-global_quality", String(q.nv)])];
  };
  const x = sp === "fast" ? "veryfast" : sp === "small" ? "slow" : "medium";
  if (F.v === "h264") { const n = hw("h264"); if (n) v.push(...hwArgs(n)); else v.push("-c:v", "libx264", "-preset", x, ...rate(["-crf", String(q.x264)])); used = n || "libx264"; v.push("-pix_fmt", "yuv420p"); }
  else if (F.v === "hevc") { const n = hw("hevc"); if (n) v.push(...hwArgs(n)); else v.push("-c:v", "libx265", "-preset", x, ...rate(["-crf", String(q.x265)])); used = n || "libx265"; v.push("-pix_fmt", "yuv420p", "-tag:v", "hvc1"); }
  else if (F.v === "av1") {
    const n = hw("av1");
    if (n) v.push(...hwArgs(n));
    else if (have.libsvtav1) v.push("-c:v", "libsvtav1", "-preset", sp === "fast" ? "10" : sp === "small" ? "4" : "7", ...rate(["-crf", String(q.av1)]));
    else if (have["libaom-av1"]) v.push("-c:v", "libaom-av1", "-cpu-used", sp === "small" ? "4" : "6", "-row-mt", "1", ...rate(["-crf", String(q.av1), "-b:v", "0"]));
    else throw new Error("This ffmpeg has no AV1 encoder.");
    used = n || (have.libsvtav1 ? "libsvtav1" : "libaom-av1"); v.push("-pix_fmt", "yuv420p");
  }
  else if (F.v === "vp9") { v.push("-c:v", "libvpx-vp9", "-row-mt", "1", "-deadline", sp === "small" ? "good" : "realtime", "-cpu-used", sp === "small" ? "2" : "5", ...rate(["-crf", String(q.vp9), "-b:v", "0"]), "-pix_fmt", "yuv420p"); used = "libvpx-vp9"; }
  else if (F.v === "prores") { v.push("-c:v", "prores_ks", "-profile:v", "3", "-pix_fmt", "yuv422p10le", "-vendor", "apl0"); used = "prores_ks"; }
  else if (F.v === "gif") { used = "gif"; }
  else v.push("-vn");

  const ab = Math.max(32, Math.round(s.abit || 192));
  if (F.a === "aac") a.push("-c:a", "aac", "-b:a", ab + "k", "-ar", "48000");
  else if (F.a === "opus") a.push("-c:a", "libopus", "-b:a", Math.min(ab, 256) + "k");
  else if (F.a === "pcm") a.push("-c:a", "pcm_s16le", "-ar", "48000");
  else if (F.a === "mp3") a.push("-c:a", "libmp3lame", "-b:a", Math.min(ab, 320) + "k");
  else if (F.a === "wav") a.push("-c:a", "pcm_s16le");
  else if (F.a === "flac") a.push("-c:a", "flac");
  else a.push("-an");
  const tail = F.ext === "mp4" || F.ext === "mov" ? ["-movflags", "+faststart"] : [];
  return { v, a, tail, ext: F.ext, used, hasV: !!F.v, hasA: !!F.a, gif: F.v === "gif" };
}

const even = (n) => Math.max(2, Math.round(n / 2) * 2);
/** The frame size for an export: s.height = 0 keeps the size, otherwise that height with the same shape. */
function sized(w, h, height) { if (!height || height >= h) return { w: even(w), h: even(h) }; return { w: even(w * height / h), h: even(height) }; }

/** Full ffmpeg arguments for a timeline export. */
/** "Fit under N MB": the picture's bitrate is whatever is left once the sound has its share. */
function forSize(s, dur) {
  if (s.quality !== "size" || !(s.mb > 0) || !(dur > 0)) return s;
  const F = FORMATS[s.format] || FORMATS["mp4-h264"], ab = F.a === "aac" || F.a === "opus" ? Math.max(32, Math.round(s.abit || 192)) : 0;
  const totalK = s.mb * 8192 * 0.965 / dur;            // kilobits a second, with a little room for the file's own bookkeeping
  return Object.assign({}, s, { quality: "bitrate", vbit: Math.max(80, Math.floor(totalK - ab)), tight: true });
}
function timelineArgs(project, s, have, out) {
  { const T0 = Math.max(0.1, total(project)); s = forSize(s, s.range && s.range.len > 0.02 ? Math.min(T0, +s.range.len) : T0); }
  const e = encoder(s, have, sized(even(num(project.w, 1920)), even(num(project.h, 1080)), s.height)), t = timeline(project, { video: e.hasV, audio: e.hasA }), size = sized(t.w, t.h, s.height), fps = s.fps > 0 ? s.fps : t.fps;
  const args = ["-hide_banner", "-nostdin", "-y", "-progress", "pipe:1", "-nostats"];
  for (const i of t.inputs) args.push(...i);
  let graph = t.graph, vout = "[vout]";
  if (e.hasV) {
    const post = [];
    if (size.w !== t.w || size.h !== t.h) post.push(`scale=${size.w}:${size.h}:flags=lanczos`);
    if (Math.abs(fps - t.fps) > 0.001) post.push(`fps=${f3(fps)}`);
    if (e.gif) { const gf = Math.min(fps, 25), gw = Math.min(size.w, 640); graph += `;[vout]fps=${f3(gf)},scale=${even(gw)}:-2:flags=lanczos,split[g1][g2];[g1]palettegen=stats_mode=diff[pal];[g2][pal]paletteuse=dither=bayer:bayer_scale=4[vfin]`; vout = "[vfin]"; }
    else if (post.length) { graph += `;[vout]${post.join(",")}[vfin]`; vout = "[vfin]"; }
  }
  args.push("-filter_complex", graph);
  if (e.hasV) args.push("-map", vout, ...e.v); else args.push("-vn");
  if (e.hasA) args.push("-map", "[aout]", ...e.a); else args.push("-an");
  // only a part of the timeline (the In / Out range): cut from the finished picture and sound
  const rs = s.range && s.range.len > 0.02 ? Math.max(0, Math.min(t.dur - 0.02, +s.range.start || 0)) : 0, rl = s.range && s.range.len > 0.02 ? Math.min(t.dur - rs, +s.range.len) : t.dur;
  if (rs > 0) args.push("-ss", f3(rs));
  args.push("-t", f3(rl), ...e.tail, out);
  return { args, dur: rl, used: e.used, ext: e.ext };
}

/** Full ffmpeg arguments for converting one file (the encoder queue). info = { dur, w, h, fps, hasVideo, hasAudio } */
function fileArgs(file, info, s, have, out) {
  s = forSize(s, info.dur || 0);
  const e = encoder(s, have, sized(info.w || 1920, info.h || 1080, s.height)), args = ["-hide_banner", "-nostdin", "-y", "-progress", "pipe:1", "-nostats", "-i", file];
  if (e.hasV && !info.hasVideo) throw new Error("This file has no picture: pick a sound format (MP3, WAV, FLAC).");
  if (!e.hasV && !info.hasAudio) throw new Error("This file has no sound.");
  if (e.hasV) {
    const vf = [], size = sized(info.w || 1920, info.h || 1080, s.height);
    if (s.height && size.h < (info.h || 1e9)) vf.push(`scale=${size.w}:${size.h}:flags=lanczos`); else vf.push("scale=trunc(iw/2)*2:trunc(ih/2)*2");
    if (s.fps > 0) vf.push(`fps=${f3(s.fps)}`);
    if (e.gif) args.push("-filter_complex", `[0:v]fps=${f3(Math.min(s.fps > 0 ? s.fps : info.fps || 25, 25))},scale=${even(Math.min(size.w, 640))}:-2:flags=lanczos,split[g1][g2];[g1]palettegen=stats_mode=diff[pal];[g2][pal]paletteuse=dither=bayer:bayer_scale=4[vfin]`, "-map", "[vfin]");
    else args.push("-map", "0:v:0", "-vf", vf.join(","), ...e.v);
  } else args.push("-vn");
  if (e.hasA && info.hasAudio) args.push("-map", "0:a:0", ...e.a); else args.push("-an");
  args.push(...e.tail, out);
  return { args, dur: info.dur || 0, used: e.used, ext: e.ext };
}

/** What "ffmpeg -i file" prints -> { dur, w, h, fps, hasVideo, hasAudio, vcodec, acodec } */
function parseInfo(text) {
  const o = { dur: 0, w: 0, h: 0, fps: 0, hasVideo: false, hasAudio: false, vcodec: "", acodec: "" };
  const d = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(text); if (d) o.dur = +d[1] * 3600 + +d[2] * 60 + +d[3];
  for (const line of String(text).split(/\r?\n/)) {
    let m;
    if (!o.hasVideo && (m = /Stream #\d+:\d+.*?: Video: (\w+)/.exec(line)) && !/attached pic/.test(line)) {
      o.hasVideo = true; o.vcodec = m[1];
      const s = /,\s*(\d{2,5})x(\d{2,5})[\s,\[]/.exec(line); if (s) { o.w = +s[1]; o.h = +s[2]; }
      const f = /([\d.]+)\s*fps/.exec(line) || /([\d.]+)\s*tbr/.exec(line); if (f) o.fps = +f[1];
      if (/rotate\s*:\s*(90|270)|rotation of -?(90|270)/.test(text)) { const t = o.w; o.w = o.h; o.h = t; }
    }
    if (!o.hasAudio && (m = /Stream #\d+:\d+.*?: Audio: (\w+)/.exec(line))) { o.hasAudio = true; o.acodec = m[1]; }
  }
  return o;
}
/** The line of ffmpeg's output that says what went wrong (its last real complaint), without the banner and stream listings. */
function errorLine(text, code) {
  const lines = String(text || "").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !/^(Press \[q\]|Stream #|Stream mapping|Metadata:|Duration:|Input #|Output #|handler_name|vendor_id|encoder\s*:|frame=|size=|video:|Side data|cpb:|major_brand|minor_version|compatible_brands|creation_time|\[out#|\[in#)/i.test(l));
  const bad = lines.filter((l) => /error|invalid|failed|cannot|could not|unable|not supported|unsupported|no such|denied|too large|exceeds|out of memory|no capable/i.test(l));
  const pick = bad.length ? bad[bad.length - 1] : lines[lines.length - 1];
  return (pick ? pick.replace(/^\[[^\]]*\]\s*/, "") : "The video engine stopped (code " + code + ").").slice(0, 300);
}
/** One block of "-progress pipe:1" output -> seconds done (or -1) */
function progressTime(chunk) { const m = /out_time_(?:us|ms)=(\d+)/g; let last = -1, r; while ((r = m.exec(chunk))) last = +r[1] / 1e6; return last; }

module.exports = { timeline, timelineArgs, fileArgs, encoder, parseInfo, progressTime, errorLine, total, FORMATS, sized };

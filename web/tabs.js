/* aGoldenEditor, Windows and Linux: several projects open at once. Every tab is a page of its own (desktop/tabs.js), so
 * projects, undo and previews can't mix. This is the row of tabs in the top bar, what a page does when another tab is in
 * front, closing one project, and bringing back what was open last time.
 */
window.tabAway = false;
if (WIN && window.ed.tabReady) (() => {
  let S = { list: [], front: 0, me: 0 }, said = "", shown = "", busy = false;
  const row = el("div"); row.id = "edTabs"; row.setAttribute("data-agx", ""); row.setAttribute("role", "tablist"); row.setAttribute("aria-label", "Open projects");
  const nameOf = (t) => t.name || (window.tl ? tl("Untitled") : "Untitled");
  $("pname").hidden = true;          // the tab says the name

  /* ---- what this tab holds, for the row, for "open already?" and for after a crash ---- */
  const isEmpty = () => !dirty && !projFile && !MEDIA.size && !allClips().length;
  window.tabSay = () => { const n = { file: projFile, name: projFile || projName !== "Untitled" ? projName : "", key: draftKey, dirty, empty: isEmpty() }, k = JSON.stringify(n); if (k === said) return; said = k; window.ed.tabState(n); };

  window.tabWith = (file) => { const t = S.list.find((x) => x.id !== S.me && x.file && (/Windows/.test(navigator.userAgent) ? x.file.toLowerCase() === file.toLowerCase() : x.file === file)); if (t) window.ed.tabGo(t.id); return !!t; };

  /* ---- the row ---- */
  function draw() {
    const k = JSON.stringify([S.list, S.me]); if (k === shown) return; shown = k; row.textContent = "";
    for (const t of S.list) {
      const on = t.id === S.me, d = el("div", "ptab" + (on ? " on" : "")), n = el("div", "n", nameOf(t)), go = () => { if (!on) window.ed.tabGo(t.id); else if (!$("tab-set").hidden) agTab("edit"); };
      n.setAttribute("role", "tab"); n.setAttribute("aria-selected", String(on)); n.setAttribute("data-no-t", ""); n.tabIndex = 0; n.title = t.file || nameOf(t);
      n.onclick = go; n.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); go(); } };
      d.onauxclick = (e) => { if (e.button === 1) { e.preventDefault(); window.ed.tabShut(t.id); } }; d.onmousedown = (e) => { if (e.button === 1) e.preventDefault(); };
      d.appendChild(n); if (t.dirty) { const o = el("i", "dot"); o.title = "Not saved yet"; d.appendChild(o); }
      if (S.list.length > 1 || !t.empty) { const x = el("button", "x", "×"); x.type = "button"; x.title = "Close this project"; x.setAttribute("aria-label", "Close this project"); x.onclick = () => window.ed.tabShut(t.id); d.appendChild(x); }
      d.style.flexShrink = nameOf(t).length > 16 ? 1e6 : 1;          // short of room: the long names get shorter first
      row.appendChild(d);
    }
    const p = el("button", "plus", "+"); p.type = "button"; p.title = "New tab (Ctrl+T)"; p.setAttribute("aria-label", "New tab"); p.onclick = newTab; row.appendChild(p);
    place();
  }
  async function newTab() { const r = await window.ed.tabNew(); if (r && !r.ok) toast(r.error, 4000); }
  /* In the top bar, in the room the rest leaves; the names get shorter first, and when that isn't enough either (a narrow
     window, big text, many projects) the row goes on lines of its own under the bar: no tab is ever out of reach. */
  function place() {
    const bar = $("agname"), kit = $("agTabs"), right = bar && bar.querySelector(".agr"); if (!right || kit.parentNode !== bar) { setTimeout(place, 100); return; }
    if (!place.ro) { place.ro = new ResizeObserver(() => { clearTimeout(place.t); place.t = setTimeout(place, 60); }); place.ro.observe(right); }
    row.style.display = "none"; row.style.maxWidth = "";
    const was = ["agS", "agI"].filter((c) => bar.classList.contains(c)); bar.classList.remove("agS", "agI");
    let used = 0, n = 0; for (const c of bar.children) { if (c === row || c.hasAttribute("data-agx") || !c.offsetWidth) continue; const s = c === kit ? {} : getComputedStyle(c); used += c.getBoundingClientRect().width + (parseFloat(s.marginRight) || 0) + (c === right ? 0 : parseFloat(s.marginLeft) || 0); n++; }
    const bs = getComputedStyle(bar), room = bar.clientWidth - parseFloat(bs.paddingLeft) - parseFloat(bs.paddingRight) - used - n * 8 - 14;
    row.style.display = ""; row.className = "measure"; const need = row.getBoundingClientRect().width; row.className = "";
    const inBar = room >= Math.min(need, S.list.length * 116 + 40);
    if (inBar) { if (row.parentNode !== bar) bar.insertBefore(row, right); row.style.maxWidth = Math.floor(room) + "px"; }
    else { bar.classList.add(...was); if (row.previousSibling !== bar) bar.after(row); row.className = "own"; }
  }
  addEventListener("resize", place); setTimeout(place, 600); setTimeout(place, 1800);
  document.body.appendChild(row); row.className = "own";

  /* ---- in front, or not ---- */
  const keep = () => { if (OPT.autosave && dirty && allClips().length) return saveDraft(); };
  function away() { if (voice) { try { voice.mr.stop(); } catch (e) {} } pause(); dropPlayers(); window.tabAway = true; keep(); }
  function back() { window.tabAway = false; settings(); sizeView(); refresh(); }
  /* Settings changed in another tab count here too */
  const LANG = localStorage.getItem("ag-lang") || "auto";
  function settings() {
    if ((localStorage.getItem("ag-lang") || "auto") !== LANG) { location.reload(); return; }          // the project comes back with it (ready, below)
    if (window.agTheme && document.documentElement.getAttribute("data-agtheme") !== agTheme.get()) agTheme.set(agTheme.get());
    Object.assign(OPT, store.get("ed-opt", {})); for (const [id, k] of [["sSnap", "snap"], ["sMatch", "match"], ["sAutosave", "autosave"], ["sProxy", "proxy"], ["sStartQ", "startQ"], ["sHalf", "half"], ["sAskSep", "askSep"], ["sSep", "sep"], ["sLoop", "loop"], ["sThumbs", "thumbs"], ["sWaves", "waves"], ["sGuides", "guides"], ["sAi", "ai"]]) $(id).checked = !!OPT[k];
    aiShow(); window.ed.recentOpt().then((r) => { $("sRecent").checked = !!(r && r.on); });
    Object.assign(LAY, store.get("ed-layout", {})); applyLayout();
    const v = parseFloat(localStorage.getItem("ed-preview-vol")); if (v >= 0 && v <= 1) setPreviewVol(v);
    const z = localStorage.getItem("agolden-textsize"), lbl = document.querySelector(".agts .v");
    if (z && lbl && lbl.textContent !== Math.round(z * 100) + "%") { const now = parseFloat(lbl.textContent) / 100; for (let i = 0; i < 10 && localStorage.getItem("agolden-textsize") !== z || !i; i++) agTextSize[now < z ? "bigger" : "smaller"](); }
  }
  // Internet switched off in another tab (Settings → AI/Internet) is off here at once too
  { const net = AGC.net, ask = AGC.ask, off = () => { try { return window.agVault.get("agnet.off") === "1"; } catch (e) { return false; } };
    AGC.net = () => !off() && net(); AGC.ask = async (...a) => { if (off()) throw new Error("Internet is off in Settings → AI/Internet."); return ask(...a); }; }
  window.ed.onTabs((s) => { const was = S.me ? S.front === S.me : true; S = s; const on = S.front === S.me; if (was && !on) away(); else if (!was && on) back(); draw(); });
  window.ed.onKeep(keep); window.ed.onSay((t) => toast(t, 4000));
  addEventListener("beforeunload", () => { if (dirty) saveDraft(); });          // the page drawn anew (another language, settings brought back); when the window closes nothing more is kept

  /* ---- closing one project: asks about this one only ---- */
  window.ed.onShut(async () => {
    if (busy) return; if (document.querySelector("dialog[open]")) { window.ed.tabGo(S.me); return; }
    busy = true;
    try {
      if (voice) { window.ed.tabGo(S.me); toast("Stop the voice recording first."); return; }
      if (cropping()) document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
      if (dirty && !(await askLeave())) return;
      emptyProject(); agTab("edit"); if (S.list.length > 1) await window.ed.tabGone();
    } finally { busy = false; }
  });
  document.addEventListener("keydown", (e) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return; const k = e.key.toLowerCase(), pop = document.querySelector("dialog[open], #agpop");
    if (k === "tab") { e.preventDefault(); window.ed.tabGo(0, e.shiftKey ? -1 : 1); } else if (k === "t" && !e.shiftKey) { e.preventDefault(); if (!pop) newTab(); } else if (k === "w" && !e.shiftKey) { e.preventDefault(); if (!pop) window.ed.tabShut(S.me); }
  }, true);

  /* ---- opening: what this tab is for, and what was open last time ---- */
  async function bring(x) {
    if (x.draft && x.key) { const r = await window.ed.draftLoad(x.key); let j = null; try { j = r && r.ok ? JSON.parse(r.json) : null; } catch (e) {} if (j && (await loadSerial(j.data, x.file, j.name, x.key))) { setDirty(true); return true; } }
    if (x.file) await openProject(x.file);
  }
  function offer(o) {
    const d = o.list.filter((x) => x.draft), many = o.list.length > 1, names = o.list.map(nameOf).join(", ");
    $("dText").textContent = o.crashed ? "The app didn't close normally. Open what was open before?" : many ? "Drafts from last time were kept." : "A draft from last time was kept.";
    $("dNames").textContent = names; $("dOpen").textContent = many ? "Open them" : "Open it"; $("dDrop").textContent = d.length ? "Discard" : "Not now"; $("draftBar").hidden = false;
    $("dOpen").onclick = async () => { $("draftBar").hidden = true; const r = await window.ed.tabBack(true); if (r && r.open) await bring(r.open); if (r && r.left) toast("Some projects didn't fit: twelve can be open at once.", 5000); };
    $("dDrop").onclick = async () => { if (d.length > 1 && !(await agConfirm(tl("Discard these drafts for good? {1}", d.map(nameOf).join(", ")), "Discard"))) return; $("draftBar").hidden = true; window.ed.tabBack(false); };
  }
  (async () => {
    const r = await window.ed.tabReady(); if (!r || !r.ok) { tabSay(); return; }
    if (r.open) { await bring(r.open); if (r.open.draft && !OPT.autosave && !draftKept) window.ed.draftClear(draftKey); }
    said = ""; tabSay(); if (r.offer) offer(r.offer); window.tabUp = true;
  })();
})();

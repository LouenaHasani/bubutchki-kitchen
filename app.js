/* Bubutchki's Kitchen: views, timers, alarm, cook mode, install help and QR codes. */
(() => {
"use strict";
const RECIPES = window.RECIPES || [];
const KEY = "bubutchki-kitchen-v1";
const SIZES = ["100%", "112%", "125%", "140%"];
const BASE = new URL("./", location.href).href.split("#")[0];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const view = $("view"), dock = $("dock"), cook = $("cook"), alarm = $("alarm"), catEl = $("cat");
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const ICON = {
  pause: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.2" fill="currentColor"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.2 L19 12 L8 18.8 Z" fill="currentColor"/></svg>',
  stop: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5 L10 17 L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pumpkin: '<svg viewBox="-50 -84 100 88" aria-hidden="true"><g stroke="#4A2B26" stroke-width="3.5"><ellipse cx="-22" cy="-30" rx="24" ry="29" fill="#E8792B"/><ellipse cx="22" cy="-30" rx="24" ry="29" fill="#C95A17"/><ellipse cx="0" cy="-31" rx="24" ry="31" fill="#F08A35"/><path d="M-34 -46 Q-40 -30 -35 -14" stroke="#FFB271" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-3 -60 Q-4 -72 4 -78 L9 -74 Q3 -69 4 -60 Z" fill="#7A5A2A" stroke-width="3" stroke-linejoin="round"/><path d="M4 -66 Q16 -77 25 -68 Q16 -61 6 -64 Z" fill="#3F7D3A" stroke-width="2.5" stroke-linejoin="round"/></g></svg>',
  pot: '<svg viewBox="-50 -84 100 88" aria-hidden="true"><g fill="none" stroke="#7d968a" stroke-width="3" stroke-linecap="round"><path d="M-12 -66 Q-18 -71 -12 -77"/><path d="M12 -66 Q6 -71 12 -77"/></g><g stroke="#4A2B26" stroke-width="3.5" stroke-linejoin="round"><path d="M-34 -36 H-41 Q-46 -36 -46 -31 V-28 Q-46 -23 -41 -23 H-34 M34 -36 H41 Q46 -36 46 -31 V-28 Q46 -23 41 -23 H34" fill="none"/><path d="M-34 -42 H34 V-18 Q34 0 16 0 H-16 Q-34 0 -34 -18 Z" fill="#C42A40"/><path d="M14 -40 H31 V-18 Q31 -3 16 -3 H8 Q19 -10 19 -26 Z" fill="#9E1B2E" stroke="none"/><path d="M-34 -42 H34 V-18 Q34 0 16 0 H-16 Q-34 0 -34 -18 Z" fill="none"/><path d="M-38 -45 Q-34 -58 0 -60 Q34 -58 38 -45 Z" fill="#D93A50"/><rect x="-41" y="-47" width="82" height="7" rx="3.5" fill="#A8152B"/><path d="M-7 -59 Q-7 -67 0 -67 Q7 -67 7 -59 Z" fill="#2E2A28"/></g><g fill="none" stroke="#FF8A95" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M-24 -52 Q-14 -56 -3 -57"/><path d="M-26 -34 Q-28 -20 -22 -9"/></g></svg>',
  /* the stainless steel pan, seen from above, with three dumplings golden on the bottom */
  dumplings: '<svg viewBox="-50 -84 100 88" aria-hidden="true"><g fill="none" stroke="#7d968a" stroke-width="3" stroke-linecap="round"><path d="M-17 -62 Q-23 -67 -17 -73"/><path d="M9 -62 Q3 -67 9 -73"/></g><g stroke="#4A2B26" stroke-linecap="round" stroke-linejoin="round"><path d="M27 -45 L42 -65" stroke-width="11"/><path d="M27 -45 L42 -65" stroke="#A9B4BC" stroke-width="4.5"/><ellipse cx="-5" cy="-29" rx="37" ry="21" fill="#8C98A1" stroke-width="3.5"/><ellipse cx="-5" cy="-36" rx="38" ry="22" fill="#D6DDE2" stroke-width="3.5"/><ellipse cx="-5" cy="-34.5" rx="32.5" ry="17.5" fill="#B3BEC6" stroke="none"/><path d="M-35 -45 Q-24 -53 -9 -55" fill="none" stroke="#fff" stroke-width="2.2" opacity=".8"/>' +
    [[-18, -36], [9, -36], [-4, -24]].map(([x, y]) => '<g transform="translate(' + x + " " + y + ')"><path d="M-12.5 0 C-12.5 -13 -6.5 -18.5 0 -18.5 C6.5 -18.5 12.5 -13 12.5 0 Z" fill="#F6E7C6" stroke="none"/><path d="M-12.5 -3.2 Q0 -1.6 12.5 -3.2 V0 H-12.5 Z" fill="#E3A23C" stroke="none"/><path d="M-5.5 -15.8 q1.5 2.8 0 5.6 M0 -17.2 q1.5 2.8 0 5.6 M5.5 -15.8 q1.5 2.8 0 5.6" fill="none" stroke="#C9A86E" stroke-width="1.6"/><path d="M-12.5 0 C-12.5 -13 -6.5 -18.5 0 -18.5 C6.5 -18.5 12.5 -13 12.5 0 Z" fill="none" stroke-width="2.6"/></g>').join("") +
    '</g></svg>',
  /* the large cast iron pot, lid off, with the red wine stew, mushrooms, carrots and thyme */
  stew: '<svg viewBox="-50 -84 100 88" aria-hidden="true"><g fill="none" stroke="#7d968a" stroke-width="3" stroke-linecap="round"><path d="M-12 -60 Q-18 -65 -12 -71"/><path d="M12 -60 Q6 -65 12 -71"/></g><g stroke="#4A2B26" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M-35 -32 H-41 Q-46 -32 -46 -27 V-24 Q-46 -19 -41 -19 H-35 M35 -32 H41 Q46 -32 46 -27 V-24 Q46 -19 41 -19 H35" fill="none"/><path d="M-35 -40 V-18 Q-35 0 -16 0 H16 Q35 0 35 -18 V-40 Z" fill="#57514E"/><path d="M14 -36 H32 V-18 Q32 -3 16 -3 H8 Q19 -10 19 -26 Z" fill="#45403D" stroke="none"/><path d="M-35 -40 V-18 Q-35 0 -16 0 H16 Q35 0 35 -18 V-40" fill="none"/><path d="M-27 -26 Q-29 -16 -23 -8" fill="none" stroke="#8F8884" stroke-width="3"/><ellipse cx="0" cy="-40" rx="37" ry="14" fill="#76706C"/><path d="M-24 -48 Q-12 -51.8 4 -51.8" fill="none" stroke="#A39B97" stroke-width="2.2"/><ellipse cx="0" cy="-39" rx="31" ry="10.5" fill="#7A2B2E" stroke="none"/><g fill="#E8792B" stroke-width="2"><ellipse cx="-25" cy="-35.5" rx="4.8" ry="2.7"/><ellipse cx="0" cy="-31.5" rx="5" ry="2.8"/></g>' +
    [[-11, -38], [12, -39]].map(([x, y]) => '<g transform="translate(' + x + " " + y + ') scale(1.2)"><path d="M-8 0 Q-8 -9 0 -9 Q8 -9 8 0 Q5 -1 3 -.6 V3.6 Q0 4.6 -3 3.6 V-.6 Q-5 -1 -8 0 Z" fill="#EAD9BC" stroke-width="1.9"/><path d="M-6.2 -1.4 Q-6 -7.2 0 -7.2 Q6 -7.2 6.2 -1.4" fill="none" stroke="#A8784E" stroke-width="1.7"/></g>').join("") +
    '<path d="M21 -45 Q25 -41 27 -35" fill="none" stroke="#3F7D3A" stroke-width="1.8"/><g fill="#3F7D3A" stroke="none"><ellipse cx="22.5" cy="-42.5" rx="2.3" ry="1.3" transform="rotate(-35 22.5 -42.5)"/><ellipse cx="26.5" cy="-41" rx="2.3" ry="1.3" transform="rotate(35 26.5 -41)"/><ellipse cx="24.5" cy="-37.5" rx="2.3" ry="1.3" transform="rotate(-35 24.5 -37.5)"/></g></g></svg>',
  /* the small cast iron pot, a smaller version of the big one, lid off and heaped with baked cherry tomatoes and a basil leaf */
  tomatoes: '<svg viewBox="-50 -84 100 88" aria-hidden="true"><g fill="none" stroke="#7d968a" stroke-width="3" stroke-linecap="round"><path d="M-10 -53 Q-16 -58 -10 -64"/><path d="M10 -53 Q4 -58 10 -64"/></g><g transform="scale(.84)" stroke="#4A2B26" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"><path d="M-35 -32 H-41 Q-46 -32 -46 -27 V-24 Q-46 -19 -41 -19 H-35 M35 -32 H41 Q46 -32 46 -27 V-24 Q46 -19 41 -19 H35" fill="none"/><path d="M-35 -40 V-18 Q-35 0 -16 0 H16 Q35 0 35 -18 V-40 Z" fill="#57514E"/><path d="M14 -36 H32 V-18 Q32 -3 16 -3 H8 Q19 -10 19 -26 Z" fill="#45403D" stroke="none"/><path d="M-35 -40 V-18 Q-35 0 -16 0 H16 Q35 0 35 -18 V-40" fill="none"/><path d="M-27 -26 Q-29 -16 -23 -8" fill="none" stroke="#8F8884" stroke-width="3.4"/><ellipse cx="0" cy="-40" rx="37" ry="14" fill="#76706C"/><path d="M-24 -48 Q-12 -51.8 4 -51.8" fill="none" stroke="#A39B97" stroke-width="2.6"/><ellipse cx="0" cy="-39" rx="31" ry="10.5" fill="#9E2A2B" stroke="none"/><g stroke-width="2.8">' +
    [[-19, -42, "#C42A40"], [-5, -46, "#D7263D"], [10, -45, "#C42A40"], [23, -40, "#D7263D"], [-24, -35, "#E23A4E"], [-14, -34, "#D7263D"], [1, -34, "#E23A4E"], [15, -34, "#D7263D"]].map(([x, y, c]) => '<circle cx="' + x + '" cy="' + y + '" r="7.5" fill="' + c + '"/>').join("") +
    '</g><g fill="#3B1D17" stroke="none" opacity=".85"><ellipse cx="-16" cy="-44.5" rx="2.4" ry="1.5"/><ellipse cx="-2" cy="-48" rx="1.9" ry="1.2"/><ellipse cx="25" cy="-42" rx="1.8" ry="1.2"/><ellipse cx="-11" cy="-31.5" rx="2.5" ry="1.6"/><ellipse cx="4" cy="-31" rx="1.7" ry="1.1"/></g><g fill="#fff" opacity=".75" stroke="none">' +
    [[-19, -42], [-5, -46], [10, -45], [23, -40], [-24, -35], [-14, -34], [1, -34]].map(([x, y]) => '<circle cx="' + (x - 3) + '" cy="' + (y - 3) + '" r="1.9"/>').join("") +
    '</g><path d="M7 -30 Q15 -39 25 -34 Q16 -26 7 -30 Z" fill="#3F7D3A" stroke-width="2.4"/><path d="M9.5 -30.5 Q16 -33 22.5 -34" fill="none" stroke="#7FBF78" stroke-width="1.4"/></g></svg>'
};

/* ── saved state: text size, timers, and per recipe servings and ticks ── */
let st = {fs: 0, tm: {}, r: {}};
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && typeof s === "object") st = {...st, ...s}; } catch (e) {}
if (!(st.fs >= 0 && st.fs < SIZES.length)) st.fs = 0;
if (!st.tm || typeof st.tm !== "object") st.tm = {};
if (!st.r || typeof st.r !== "object") st.r = {};
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
function rs(rc) {
  const d = st.r[rc.id] || (st.r[rc.id] = {});
  if (!(d.serv >= rc.min && d.serv <= rc.max)) d.serv = rc.base;
  if (!Array.isArray(d.got)) d.got = [];
  if (!Array.isArray(d.done)) d.done = [];
  return d;
}
const findRecipe = id => RECIPES.find(x => x.id === id);
function stepOf(key) {
  const [id, i] = key.split(":"); const rc = findRecipe(id);
  return rc && rc.steps[+i] ? {rc, i: +i, s: rc.steps[+i]} : null;
}

/* ── amounts ── */
const FR = {0.25: "¼", 0.5: "½", 0.75: "¾"};
function nice(v, u) {
  if (u === "g" || u === "ml") return (v >= 50 ? Math.round(v / 5) * 5 : Math.round(v)) + " " + u;
  const q = Math.round(v * 4) / 4, w = Math.floor(q), f = +(q - w).toFixed(2);
  const s = ((w ? String(w) : "") + (FR[f] || "")) || "0";
  return u ? s + " " + u : s;
}
function ingName(g, amt, inStep) {
  const many = g.u === "" && amt > 1;
  if (inStep) return many && g.kp ? g.kp : g.k;
  return many && g.np ? g.np : g.n;
}
/* {x:one|several}: the first text at the base servings, the second above them (the second can be empty) */
function pick(rc, b) { const [one, more] = b.split("|"); return rs(rc).serv > rc.base && more !== undefined ? more : one; }
function fill(rc, x) {
  const d = rs(rc), f = d.serv / rc.base;
  return esc(x).replace(/\{(i|n|x):([^}]*)\}/g, (m, a, b) => {
    if (a === "x") return pick(rc, b);
    if (a === "i") { const g = rc.ing.find(z => z.id === b); if (!g) return m; const v = g.q * f; return (g.q != null ? '<b class="amt">' + nice(v, g.u) + "</b> " : "") + fillName(rc, ingName(g, v, true)); }
    const [num, unit] = b.split(" ");
    return '<b class="amt">' + nice(+num * f, unit || "") + "</b>";
  });
}
/* ingredient names can hold {x:...} and {n:...} too, without the bold */
function fillName(rc, s) {
  const f = rs(rc).serv / rc.base;
  return esc(s).replace(/\{(n|x):([^}]*)\}/g, (m, a, b) => { if (a === "x") return pick(rc, b); const [num, unit] = b.split(" "); return nice(+num * f, unit || ""); });
}
/* "Serves 2", or "Serves 2 (about 24 dumplings)" when the recipe says what it makes */
const servText = (r, d) => "Serves " + d.serv + (r.makes ? " (about " + Math.round(r.makes[0] * d.serv / r.base) + " " + r.makes[1] + ")" : "");

/* ── QR codes, drawn here so every recipe gets one ── */
function qrSVG(text, label) {
  if (typeof window.qrcode !== "function") return "";
  const q = window.qrcode(0, "M"); q.addData(text); q.make();
  const n = q.getModuleCount(), b = 3; let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += "M" + (c + b) + " " + (r + b) + "h1v1h-1z";
  return '<svg viewBox="0 0 ' + (n + 2 * b) + " " + (n + 2 * b) + '" role="img" aria-label="' + esc(label) + '" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#0f4a36"/></svg>';
}
const recipeURL = rc => BASE + "#" + rc.id;
const installURL = () => BASE + "#install";

/* ── timers ── */
const left = t => t.end != null ? Math.max(0, t.end - Date.now()) : Math.max(0, t.left || 0);
function mmss(ms) { const s = Math.ceil(ms / 1000), m = Math.floor(s / 60); return m + ":" + String(s % 60).padStart(2, "0"); }
function words(ms) { const s = Math.ceil(ms / 1000), m = Math.floor(s / 60), r = s % 60, a = []; if (m) a.push(m + (m === 1 ? " minute" : " minutes")); if (r || !m) a.push(r + (r === 1 ? " second" : " seconds")); return a.join(" "); }
const anyRunning = () => Object.values(st.tm).some(t => t.end != null);
let ring = [], tickT = null;
function say(text, loud) { const el = loud ? $("say") : $("note"); el.textContent = ""; setTimeout(() => { el.textContent = text; }, 60); }
function ensureTick() { if (!tickT && anyRunning()) tickT = setInterval(tick, 250); }
function tick() {
  let fired = false;
  for (const k of Object.keys(st.tm)) {
    const t = st.tm[k]; if (t.end == null) continue;
    const ms = left(t), so = stepOf(k);
    if (!so) { delete st.tm[k]; continue; }
    if (ms <= 0) { delete st.tm[k]; ring.push(k); fired = true; }
    else if (!t.warned && ms <= 60000) { t.warned = true; say("1 minute left: " + so.s.t); }
  }
  if (fired) { save(); showAlarm(true); }
  if (!anyRunning()) { clearInterval(tickT); tickT = null; sleepOk(); }
  paintTimers();
}
function toggleTimer(k) {
  unlock();
  const so = stepOf(k); if (!so) return;
  const t = st.tm[k], s = so.s;
  if (!t) { st.tm[k] = {end: Date.now() + s.m * 60000, left: null, warned: s.m <= 1}; say(s.t + " timer started, " + s.m + " minutes"); awake(); }
  else if (t.end != null) { t.left = left(t); t.end = null; say(s.t + " timer paused"); }
  else { t.end = Date.now() + t.left; t.left = null; say(s.t + " timer running again"); awake(); }
  save(); ensureTick(); paintTimers();
}
function cancelTimer(k) { const so = stepOf(k); if (st.tm[k]) { delete st.tm[k]; if (so) say(so.s.t + " timer stopped"); save(); paintTimers(); sleepOk(); } }

let dockKey = "";
function chip(k) {
  const t = st.tm[k], run = t.end != null, s = stepOf(k).s, T = esc(s.t);
  return '<div class="chip"><span><small>' + T + '</small><b data-time="' + k + '"' + (run ? "" : ' class="paused"') + ">" + mmss(left(t)) + "</b></span>" +
    '<button data-act="tog" data-k="' + k + '" aria-label="' + (run ? "Pause " : "Resume ") + T + '">' + (run ? ICON.pause : ICON.play) + "</button>" +
    '<button data-act="rst" data-k="' + k + '" aria-label="Stop ' + T + ' timer">' + ICON.stop + "</button></div>";
}
function paintTimers() {
  document.querySelectorAll(".tbtn").forEach(b => {
    const k = b.dataset.k, so = stepOf(k); if (!so) return;
    const s = so.s, t = st.tm[k], r = b.nextElementSibling;
    if (!t) { b.textContent = "Start " + s.m + " min timer"; b.classList.remove("run"); b.setAttribute("aria-label", "Start " + s.m + " minute timer for " + s.t); if (r && r.dataset.act === "rst") r.hidden = true; return; }
    const ms = left(t), run = t.end != null;
    b.textContent = (run ? "Pause " : "Resume ") + mmss(ms);
    b.classList.toggle("run", run);
    b.setAttribute("aria-label", (run ? "Pause" : "Resume") + " timer, " + words(ms) + " left");
    if (r && r.dataset.act === "rst") r.hidden = false;
  });
  const ks = Object.keys(st.tm).filter(stepOf).sort();
  const key = ks.map(k => k + (st.tm[k].end != null ? "r" : "p")).join();
  if (key !== dockKey) {
    const f = document.activeElement, fa = f && dock.contains(f) ? [f.dataset.act, f.dataset.k] : null;
    dockKey = key; dock.innerHTML = ks.map(chip).join("");
    dock.hidden = !ks.length; document.body.classList.toggle("has-dock", ks.length > 0);
    if (fa) { const n = dock.querySelector('[data-act="' + fa[0] + '"][data-k="' + fa[1] + '"]'); if (n) n.focus(); }
  } else dock.querySelectorAll("[data-time]").forEach(el => { const t = st.tm[el.dataset.time]; if (t) el.textContent = mmss(left(t)); });
}

/* ── sound, buzz and keeping the screen on ── */
let audio = null, actx = null, beepT = null, stopT = null, unlocked = false, lock = null;
function wav() {
  const sr = 22050, len = Math.floor(sr * 2.2), d = new Float32Array(len), notes = [[1318.5, 0], [1568, .22], [2093, .44]];
  for (const [f, o] of notes) { const s0 = Math.floor(o * sr); for (let k = s0; k < len; k++) { const t = (k - s0) / sr; d[k] += Math.sin(2 * Math.PI * f * t) * Math.exp(-4 * t) * .5 + Math.sin(2 * Math.PI * f * 2.76 * t) * Math.exp(-9 * t) * .12; } }
  let mx = 0; for (let k = 0; k < len; k++) mx = Math.max(mx, Math.abs(d[k]));
  const buf = new ArrayBuffer(44 + len * 2), dv = new DataView(buf), w = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)); };
  w(0, "RIFF"); dv.setUint32(4, 36 + len * 2, true); w(8, "WAVE"); w(12, "fmt "); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); w(36, "data"); dv.setUint32(40, len * 2, true);
  for (let k = 0; k < len; k++) dv.setInt16(44 + k * 2, Math.round(d[k] / mx * .9 * 32767), true);
  return URL.createObjectURL(new Blob([buf], {type: "audio/wav"}));
}
function unlock() {
  if (unlocked) return; unlocked = true;
  try { audio = new Audio(wav()); audio.loop = true; audio.muted = true; const p = audio.play(); if (p && p.then) p.then(() => { audio.pause(); audio.currentTime = 0; audio.muted = false; }).catch(() => { audio.muted = false; }); } catch (e) { audio = null; }
  try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) { actx = new AC(); if (actx.resume) actx.resume().catch(() => {}); } } catch (e) { actx = null; }
}
function beep() {
  if (!actx) return;
  try {
    if (actx.state !== "running" && actx.resume) actx.resume().catch(() => {});
    const t0 = actx.currentTime;
    [1318.5, 1568, 2093].forEach((f, k) => { const o = actx.createOscillator(), g = actx.createGain(), a = t0 + k * .22; o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(.4, a + .02); g.gain.exponentialRampToValueAtTime(.0001, a + .9); o.connect(g); g.connect(actx.destination); o.start(a); o.stop(a + 1); });
  } catch (e) {}
}
function startBeeps() { if (beepT) return; beep(); beepT = setInterval(beep, 2200); }
function playSound() {
  stopSound(); let ok = false;
  if (audio) { try { audio.currentTime = 0; audio.muted = false; const p = audio.play(); ok = true; if (p && p.catch) p.catch(() => startBeeps()); } catch (e) {} }
  if (!ok) startBeeps();
  try { if (navigator.vibrate) navigator.vibrate([500, 250, 500, 250, 500]); } catch (e) {}
  stopT = setTimeout(stopSound, 90000);
}
function stopSound() { if (audio) { try { audio.pause(); } catch (e) {} } clearInterval(beepT); beepT = null; clearTimeout(stopT); }
async function awake() { try { if (!lock && navigator.wakeLock) { lock = await navigator.wakeLock.request("screen"); lock.addEventListener("release", () => { lock = null; }); } } catch (e) {} }
function sleepOk() { if (lock && !anyRunning() && !cook.open) { lock.release().catch(() => {}); lock = null; } }
function openDlg(d) { if (d.open) return; try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
function closeDlg(d) { try { d.close(); } catch (e) { d.removeAttribute("open"); } }

function showAlarm(sound) {
  const names = ring.map(k => { const so = stepOf(k); return so ? so.s.t : ""; }).filter(Boolean);
  if (!names.length) return;
  $("aT").textContent = names.length > 1 ? "Timers done" : "Timer done";
  $("aL").textContent = names.join(", ");
  openDlg(alarm);
  if (sound) playSound();
  say((names.length > 1 ? "Timers done: " : "Timer done: ") + names.join(", "), true);
}
function stopAlarm() { stopSound(); ring = []; closeDlg(alarm); sleepOk(); }
alarm.addEventListener("close", () => { stopSound(); ring = []; });

/* ── Bubutchki ── */
const hopG = catEl.querySelector(".hop"), sceneEl = document.querySelector(".scene");
let faceT = null, kneading = false;
function boop() {
  catEl.dataset.face = "happy"; clearTimeout(faceT); faceT = setTimeout(() => { if (!kneading) catEl.dataset.face = "open"; }, 1000);
  if (reduce.matches || !hopG.animate) return;
  hopG.animate([{transform: "translateY(0px) scale(1,1)"}, {transform: "translateY(0px) scale(1.1,.86)", offset: .2}, {transform: "translateY(-16px) scale(.94,1.08)", offset: .55}, {transform: "translateY(0px) scale(1.08,.9)", offset: .82}, {transform: "translateY(0px) scale(1,1)"}], {duration: 640, easing: "ease-out"});
}
$("aCat").innerHTML = catEl.innerHTML;

/* now and then he kneads his cushion with his eyes shut, like cats do. Not for people who turned off motion on their device. */
function kneadLater() { clearTimeout(kneadLater.t); kneadLater.t = setTimeout(knead, 9000 + Math.random() * 14000); }
function knead() {
  if (!sceneEl || document.hidden || reduce.matches || kneading) return kneadLater();
  kneading = true; sceneEl.classList.add("kneading"); catEl.dataset.face = "happy";
  setTimeout(() => { sceneEl.classList.remove("kneading"); kneading = false; catEl.dataset.face = "open"; kneadLater(); }, 2300);
}
kneadLater();

/* he purrs when you pet him and when a recipe is finished. The paw button in the corner turns the purring off,
   along with its little buzz on phones. Timer alarms always ring. The purr is made here, so there's no sound file:
   soft rumbling noise that pulses about 25 times a second, in two breaths. */
let pctx = null, pout = null;
function purrSound(seconds) {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try {
    if (!pctx) { pctx = new AC(); pout = pctx.createGain(); pout.gain.value = .55; pout.connect(pctx.destination); }
    if (pctx.state === "suspended") pctx.resume();
    const c = pctx, n = Math.ceil(c.sampleRate * seconds), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), half = seconds / 2;
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / c.sampleRate, breath = t < half ? t / half : (t - half) / half;
      const pulse = Math.pow(.5 + .5 * Math.sin(2 * Math.PI * (t < half ? 24 : 27) * t), 3);
      lp += .08 * ((Math.random() * 2 - 1) - lp);
      d[i] = lp * pulse * Math.sin(Math.PI * breath) * 2.2;
    }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; f.type = "bandpass"; f.frequency.value = 420; f.Q.value = .6; g.gain.value = .9;
    s.connect(f); f.connect(g); g.connect(pout); s.start(c.currentTime);
  } catch (e) {}
}
/* Android phones buzz along with the purr. */
const touch = matchMedia("(pointer: coarse)").matches, PURR = [18, 26, 18, 26, 18, 26, 18, 26, 18, 26, 18, 26, 18, 26, 18];
function purrBuzz() { if (touch && navigator.vibrate) { try { navigator.vibrate(PURR); } catch (e) {} } }
const purring = () => st.purr !== false;
function purr(seconds = 1.3) { if (purring()) { purrSound(seconds); purrBuzz(); } }
function pet() { boop(); purr(); }
catEl.addEventListener("click", pet);
catEl.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pet(); } });
const purrBtn = $("purr");
function showPurr() { purrBtn.setAttribute("aria-pressed", purring() ? "true" : "false"); purrBtn.title = purring() ? "Purring on" : "Purring off"; }
purrBtn.addEventListener("click", e => {
  st.purr = !purring(); save(); showPurr(); purr(.9); say(purring() ? "Purring on" : "Purring off");
  if (!purring()) e.preventDefault();
});
showPurr();

/* iPhones don't let websites vibrate. What still works is the gentle tap iOS gives when a switch is flipped, but only when a
   finger really flips it. So on iPhones a see-through label sits over the cat, the paw button and the cook mode's last
   "Done" button, and passes the finger's tap on to a hidden switch. Cancelling the click (preventDefault) skips the tap,
   so it only comes when there's a purr: petting him, turning purring back on, and finishing a recipe. */
const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function tapper(host, cls) {
  const label = document.createElement("label"), sw = document.createElement("input");
  label.className = "tap" + (cls ? " " + cls : ""); label.setAttribute("aria-hidden", "true");
  sw.type = "checkbox"; sw.setAttribute("switch", ""); sw.tabIndex = -1;
  sw.addEventListener("click", e => e.stopPropagation());
  label.appendChild(sw);
  if (getComputedStyle(host).position === "static") host.style.position = "relative";
  host.appendChild(label);
  return label;
}
if (apple) {
  const box = sceneEl && sceneEl.parentNode;
  if (box) {
    const pad = tapper(box);
    // the scene is drawn 360 by 210, scaled to fit and sat on the bottom edge; the cat is the 135 by 150 box at 112, 34 in it
    const place = () => {
      const a = box.getBoundingClientRect(), r = sceneEl.getBoundingClientRect(), s = Math.min(r.width / 360, r.height / 210);
      if (!s) return;
      const ox = r.left - a.left + (r.width - 360 * s) / 2, oy = r.top - a.top + r.height - 210 * s;
      Object.assign(pad.style, {left: ox + 112 * s + "px", top: oy + 34 * s + "px", width: 135 * s + "px", height: 150 * s + "px"});
    };
    place(); addEventListener("resize", place);
    if (typeof ResizeObserver === "function") new ResizeObserver(place).observe(box);
    pad.addEventListener("click", e => { if (!purring()) e.preventDefault(); pet(); });
  }
  tapper(purrBtn, "fill");
  tapper($("cNext"), "fill");
}
$("cNext").addEventListener("click", e => { if (!(rc && purring() && ci >= rc.steps.length - 1)) e.preventDefault(); });
(function lights() {
  const cols = ["#ff4d5e", "#f2c14e", "#bfe3ff", "#6fd08c"], pts = [];
  const q = (p0, p1, p2, t) => (1 - t) * (1 - t) * p0 + 2 * t * (1 - t) * p1 + t * t * p2;
  [[-10, 12, 90, 54, 180, 22], [180, 22, 270, 54, 370, 12]].forEach(([x0, y0, x1, y1, x2, y2]) => { [.18, .4, .62, .84].forEach(t => pts.push([q(x0, x1, x2, t), q(y0, y1, y2, t)])); });
  $("bulbs").innerHTML = pts.map(([x, y], k) => { const c = cols[k % 4]; return '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ')"><circle cx="0" cy="11" r="11" fill="' + c + '" opacity=".22"/><rect x="-3" y="0" width="6" height="5" rx="1" fill="#22362c"/><ellipse cx="0" cy="11" rx="5" ry="7" fill="' + c + '"/><ellipse cx="-1.6" cy="9" rx="1.4" ry="2.4" fill="#fff" opacity=".6"/></g>'; }).join("");
})();

/* ── installing ── */
let deferred = null;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isAndroid = /android/i.test(navigator.userAgent);
addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferred = e; if (current === "install") viewInstall(); });
addEventListener("appinstalled", () => { deferred = null; say("Bubutchki's Kitchen is installed"); if (current === "install") viewInstall(); });

/* ── header ── */
function hero(o) {
  $("hBack").hidden = !o.back;
  $("hTitle").textContent = o.title;
  $("hLede").textContent = o.lede;
  $("hMeta").innerHTML = (o.meta || []).map(m => "<li" + (m.id ? ' id="' + m.id + '"' : "") + ">" + esc(m.t) + "</li>").join("");
  $("hActs").innerHTML = o.acts || "";
  document.title = o.doc;
}
const appBtn = () => standalone() ? "" : '<a class="btn gold" href="#install">Get the app</a>';
const scanBtn = () => canScan() ? '<button class="btn' + (standalone() ? " gold" : "") + '" data-act="scan">Scan a recipe code</button>' : "";

/* ── views ── */
let current = "", rc = null;
function viewHome() {
  current = "home"; rc = null;
  hero({title: "Bubutchki's Kitchen", lede: "Christmas recipes with kitchen timers built in. Tap a recipe to start cooking.", acts: appBtn() + scanBtn(), doc: "Bubutchki's Kitchen"});
  view.innerHTML = '<div class="wrap"><h2>Recipes</h2><ul class="cards">' +
    RECIPES.map(r => '<li><a class="card" href="#' + r.id + '">' + (ICON[r.icon] || ICON.pumpkin) + '<span><h3>' + esc(r.title) + "</h3><p>" + esc(r.lede) + "</p><small>" + esc(r.time) + ", serves " + r.base + "</small></span></a></li>").join("") +
    "</ul>" + (standalone() ? "" :
    '<div class="split"><div><h2>Get the app</h2><p>Install Bubutchki\'s Kitchen on your phone so it opens from the home screen and works without internet. Scan the code with your phone\'s camera, or open the install page here.</p><p><a class="btn red" href="#install">How to install</a></p></div>' +
    '<div><div class="qrbox">' + qrSVG(installURL(), "QR code to get the app") + '</div><p class="qrcap">' + esc(installURL()) + "</p></div></div>") + "</div>";
}
function viewInstall() {
  current = "install"; rc = null;
  hero({back: true, title: "Get the app", lede: "Put Bubutchki's Kitchen on your home screen. It opens like an app and works without internet.", doc: "Get the app, Bubutchki's Kitchen"});
  const iosBox = '<section class="' + (isIOS ? "mine" : "") + '"><h3>On iPhone or iPad</h3><ol><li>Open this page in Safari.</li><li>Tap the Share button, the square with an arrow pointing up.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. Bubutchki appears on your home screen.</li></ol></section>';
  const andBox = '<section class="' + (isAndroid ? "mine" : "") + '"><h3>On Android</h3>' +
    (deferred ? '<p>Tap the button and confirm.</p><button class="btn red" data-act="install">Install the app</button>' :
    '<ol><li>Open this page in Chrome.</li><li>Tap the menu, the three dots at the top right.</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Confirm. Bubutchki appears on your home screen.</li></ol>') + "</section>";
  view.innerHTML = '<div class="wrap">' + (standalone() ? '<p class="notice">You are already using the app.</p>' : "") +
    '<h2>How to install</h2><div class="how">' + (isAndroid ? andBox + iosBox : iosBox + andBox) + "</div>" +
    '<div class="split"><div><h2>Share the app</h2><p>Someone else can scan this code with their phone\'s camera to get to this page.</p><p><a class="btn" href="#">See the recipes</a></p></div>' +
    '<div><div class="qrbox">' + qrSVG(installURL(), "QR code to get the app") + '</div><p class="qrcap">' + esc(installURL()) + "</p></div></div></div>";
}
function viewRecipe(r) {
  current = r.id; rc = r;
  const d = rs(r);
  hero({back: true, title: r.title, lede: r.lede, meta: [{t: servText(r, d), id: "mServ"}, {t: r.time}, r.oven && {t: r.oven}, r.kit && {t: r.kit}].filter(Boolean), acts: '<button class="btn gold" data-act="cook">Cook step by step</button>', doc: r.title + ", Bubutchki's Kitchen"});
  view.innerHTML =
    '<div class="main"><section class="ing" aria-labelledby="ingH"><div class="ph"><h2 id="ingH">Ingredients</h2>' +
    '<div class="serv" role="group" aria-label="Servings"><button class="round" data-act="minus" aria-label="Fewer servings">−</button><output id="serv" aria-live="polite"></output><button class="round" data-act="plus" aria-label="More servings">+</button></div></div>' +
    '<div id="ingL"></div><button class="link" data-act="clearIng">Untick all ingredients</button></section>' +
    '<section aria-labelledby="stH"><div class="ph"><h2 id="stH">Steps</h2></div><ol class="slist" id="stepL"></ol></section></div>' +
    '<div class="wrap split nin"><div><h2>Good to know</h2><ul>' + r.notes.map(n => "<li>" + fill(r, n) + "</li>").join("") +
    "<li>You can run several timers at once. If your phone locks the screen, the alarm goes off as soon as you open the page again.</li></ul>" +
    '<p><button class="link" data-act="startOver" id="startOver">Start over (clear ticks and finished steps)</button></p></div>' +
    '<div><h2>Open on another phone</h2><p>Scan this code with the phone\'s camera to open this recipe.</p><div class="qrbox" style="margin-top:14px">' + qrSVG(recipeURL(r), "QR code for this recipe") + '</div><p class="qrcap">' + esc(recipeURL(r)) + "</p></div></div>";
  paintRecipe();
}
const cur = r => { const d = rs(r); for (let i = 0; i < r.steps.length; i++) if (!d.done.includes(i)) return i; return -1; };
function stepHTML(r, s, i) {
  const d = rs(r), dn = d.done.includes(i), now = i === cur(r), k = r.id + ":" + i;
  return '<li class="step' + (dn ? " done" : "") + (now ? " now" : "") + '"><span class="num" aria-hidden="true">' + (dn ? ICON.check : i + 1) + "</span>" +
    '<h3><span class="sr">Step ' + (i + 1) + (dn ? ", done" : "") + (now ? ", up next" : "") + ": </span>" + esc(s.t) + "</h3><p>" + fill(r, s.x) + '</p><div class="srow">' +
    (s.m ? '<button class="tbtn" data-act="tog" data-k="' + k + '"></button><button class="dbtn" data-act="rst" data-k="' + k + '" hidden>Reset timer</button>' : "") +
    '<button class="dbtn" data-act="done" data-i="' + i + '" aria-pressed="' + dn + '">' + (dn ? "Done" : "Mark done") + "</button></div></li>";
}
function paintRecipe() {
  if (!rc) return;
  const d = rs(rc), f = d.serv / rc.base;
  $("serv").textContent = d.serv + (d.serv === 1 ? " serving" : " servings");
  const m = $("mServ"); if (m) m.textContent = servText(rc, d);
  const li = g => { const v = g.q * f; return '<li><label><input type="checkbox" id="g-' + g.id + '" data-g="' + g.id + '"' + (d.got.includes(g.id) ? " checked" : "") + "><span>" + (g.q != null ? '<b class="amt">' + nice(v, g.u) + "</b> " : "") + fillName(rc, ingName(g, v, false)) + "</span></label></li>"; };
  /* {h: "..."} in the ingredients starts a new group with its own heading, like the two dips */
  const groups = [];
  rc.ing.forEach(g => { if (g.h != null) groups.push({h: g.h, list: []}); else { if (!groups.length) groups.push({h: "", list: []}); groups[groups.length - 1].list.push(g); } });
  $("ingL").innerHTML = groups.map((G, k) => (G.h ? '<h3 class="igrp" id="igrp' + k + '">' + esc(G.h) + "</h3>" : "") + '<ul class="ilist"' + (G.h ? ' aria-labelledby="igrp' + k + '"' : "") + ">" + G.list.map(li).join("") + "</ul>").join("");
  $("stepL").innerHTML = rc.steps.map((s, i) => stepHTML(rc, s, i)).join("");
  if (cook.open) paintCook(false);
  paintTimers();
}
function refocus(act, i) { const n = view.querySelector('[data-act="' + act + '"][data-i="' + i + '"]'); if (n) n.focus(); }

/* ── cook mode ── */
let ci = 0;
function paintCook(focus) {
  if (!rc) return;
  const s = rc.steps[ci], k = rc.id + ":" + ci;
  $("cN").textContent = "Step " + (ci + 1) + " of " + rc.steps.length;
  $("cB").innerHTML = '<h2 id="cT" tabindex="-1">' + esc(s.t) + "</h2><p>" + fill(rc, s.x) + "</p>" + (s.m ? '<div class="srow"><button class="tbtn" data-act="tog" data-k="' + k + '"></button><button class="dbtn" data-act="rst" data-k="' + k + '" hidden>Reset timer</button></div>' : "");
  $("cBack").disabled = ci === 0;
  $("cNextT").textContent = ci === rc.steps.length - 1 ? "Done, finish" : "Done, next step";
  paintTimers();
  if (focus) { const h = $("cT"); if (h) h.focus(); }
}
cook.addEventListener("close", () => { sleepOk(); paintRecipe(); });

/* ── scanning a recipe's QR code from inside the app ──
   iPhones always open a scanned web address in Safari, never in an app on the home screen. So the app has its own
   scanner: the Scan button turns on the camera, and when it sees one of the Kitchen's codes the recipe opens right here.
   jsqr.js reads the codes. It is only loaded when the scanner opens, and the service worker keeps it for offline use. */
const scanDlg = $("scan"), scanV = $("sV"), scanMsg = $("sM");
const canScan = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
let scanStream = null, scanT = null, scanCv = null, scanTry = 0;
function loadReader() {
  if (typeof window.jsQR === "function") return Promise.resolve();
  return new Promise((ok, bad) => { const s = document.createElement("script"); s.src = "jsqr.js"; s.onload = ok; s.onerror = () => { s.remove(); bad(new Error("reader")); }; document.head.appendChild(s); });
}
function scanSay(t) { if (scanMsg.textContent !== t) scanMsg.textContent = t; }
function stopCamera() { clearTimeout(scanT); scanT = null; if (scanStream) { scanStream.getTracks().forEach(t => t.stop()); scanStream = null; } scanV.srcObject = null; }
async function openScan() {
  const go = ++scanTry;
  scanSay("Point the camera at a recipe's QR code.");
  openDlg(scanDlg);
  try {
    const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: "environment"}, audio: false});
    if (go !== scanTry || !scanDlg.open) { stream.getTracks().forEach(t => t.stop()); return; }
    scanStream = stream; scanV.srcObject = stream;
    try { await scanV.play(); } catch (e) {}
    await loadReader();
    if (go === scanTry && scanDlg.open) scanLook();
  } catch (e) {
    if (go !== scanTry) return;
    stopCamera();
    scanSay(e && (e.name === "NotAllowedError" || e.name === "SecurityError") ? "Bubutchki isn't allowed to use the camera. Allow camera access for the app, then tap Scan again." :
      e && e.message === "reader" ? "The code reader didn't load. Open the app once with internet, then try again." : "The camera didn't start. Close this and try again.");
  }
}
scanDlg.addEventListener("close", () => { scanTry++; stopCamera(); });
function scanLook() {
  scanT = null;
  if (!scanStream || !scanDlg.open) return;
  const v = scanV;
  if (v.readyState >= 2 && v.videoWidth) {
    const k = Math.min(1, 720 / Math.max(v.videoWidth, v.videoHeight)), w = Math.round(v.videoWidth * k), h = Math.round(v.videoHeight * k);
    if (!scanCv) scanCv = document.createElement("canvas");
    if (scanCv.width !== w || scanCv.height !== h) { scanCv.width = w; scanCv.height = h; }
    const cx = scanCv.getContext("2d", {willReadFrequently: true});
    cx.drawImage(v, 0, 0, w, h);
    const code = window.jsQR(cx.getImageData(0, 0, w, h).data, w, h, {inversionAttempts: "dontInvert"});
    if (code && code.data && scanned(code.data)) return;
  }
  scanT = setTimeout(scanLook, 150);
}
/* a Kitchen code is this site's address (the live site, or a copy of it) with a recipe's id after the # */
function scanned(text) {
  let u, id = "";
  try { u = new URL(text, BASE); id = decodeURIComponent(u.hash.replace(/^#\/?/, "")); } catch (e) { return false; }
  const ours = u.href.split("#")[0] === BASE || /\/bubutchki-kitchen\/(index\.html)?$/.test(u.pathname);
  if (!ours) { scanSay("That code isn't one of Bubutchki's recipes. Try a recipe's QR code."); return false; }
  closeDlg(scanDlg); purr(.9);
  const r = findRecipe(id);
  if (r) say("Opening " + r.title);
  if (location.hash.replace(/^#\/?/, "") === id) route(); else location.hash = id ? "#" + id : "";
  return true;
}
document.addEventListener("visibilitychange", () => { if (document.hidden && scanDlg.open) closeDlg(scanDlg); });

/* ── routing ── */
let first = true;
function route() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
  if (cook.open) closeDlg(cook);
  if (scanDlg.open) closeDlg(scanDlg);
  const r = findRecipe(h);
  if (r) viewRecipe(r); else if (h === "install") viewInstall(); else viewHome();
  if (!first) { scrollTo(0, 0); $("hTitle").focus({preventScroll: true}); }
  first = false;
  paintTimers();
}
addEventListener("hashchange", route);

/* ── events ── */
let overT = null;
document.addEventListener("click", e => {
  const b = e.target.closest("[data-act]"); if (!b) return;
  const a = b.dataset.act, k = b.dataset.k, i = +b.dataset.i;
  if (a === "tog") toggleTimer(k);
  else if (a === "rst") cancelTimer(k);
  else if (a === "bigger" || a === "smaller") { st.fs = Math.min(SIZES.length - 1, Math.max(0, st.fs + (a === "bigger" ? 1 : -1))); setSize(); save(); }
  else if (a === "install" && deferred) { deferred.prompt(); deferred.userChoice.finally(() => { deferred = null; viewInstall(); }); }
  else if (a === "stop") stopAlarm();
  else if (a === "scan") openScan();
  else if (a === "scanClose") closeDlg(scanDlg);
  if (!rc) return;
  const d = rs(rc);
  if (a === "done") {
    const on = !d.done.includes(i);
    d.done = on ? [...d.done, i] : d.done.filter(x => x !== i);
    save(); paintRecipe(); refocus("done", i); if (on) boop();
    say(on ? "Step " + (i + 1) + " done" : "Step " + (i + 1) + " not done");
  }
  else if (a === "plus" || a === "minus") { d.serv = Math.min(rc.max, Math.max(rc.min, d.serv + (a === "plus" ? rc.by : -rc.by))); save(); paintRecipe(); }
  else if (a === "clearIng") { d.got = []; save(); paintRecipe(); say("All ingredients unticked"); }
  else if (a === "startOver") {
    const label = "Start over (clear ticks and finished steps)";
    if (b.dataset.armed) { clearTimeout(overT); delete b.dataset.armed; b.textContent = label; d.got = []; d.done = []; save(); paintRecipe(); say("Cleared. Starting from step 1"); }
    else { b.dataset.armed = "1"; b.textContent = "Tap again to clear everything"; overT = setTimeout(() => { delete b.dataset.armed; b.textContent = label; }, 4000); }
  }
  else if (a === "cook") { unlock(); const c = cur(rc); ci = c < 0 ? 0 : c; openDlg(cook); paintCook(true); awake(); }
  else if (a === "close") closeDlg(cook);
  else if (a === "back" && ci > 0) { ci--; paintCook(true); }
  else if (a === "next") {
    if (!d.done.includes(ci)) { d.done = [...d.done, ci]; save(); }
    if (ci < rc.steps.length - 1) { ci++; paintCook(true); } else { closeDlg(cook); boop(); purr(); say("All steps done. Enjoy your dinner"); }
  }
});
document.addEventListener("change", e => {
  const g = e.target.dataset && e.target.dataset.g; if (!g || !rc) return;
  const d = rs(rc);
  d.got = e.target.checked ? [...new Set([...d.got, g])] : d.got.filter(x => x !== g); save();
});
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") { if (anyRunning() || cook.open) awake(); tick(); } });
function setSize() { document.documentElement.style.setProperty("--fs", SIZES[st.fs]); }

/* ── start ── */
setSize();
for (const k of Object.keys(st.tm)) {
  const t = st.tm[k];
  if (!stepOf(k)) { delete st.tm[k]; continue; }
  if (t.end != null && t.end <= Date.now()) { delete st.tm[k]; if (Date.now() - t.end < 15 * 60000) ring.push(k); }
}
save(); route(); ensureTick();
if (ring.length) showAlarm(false);
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();

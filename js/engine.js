"use strict";

const $ = s => document.querySelector(s);
const wrap = $("#wrap"), cv = $("#cv"), ctx = cv.getContext("2d");
const VW = 320, VH = 192, T = 16;
const SAVE_KEY = "kapitan-bomba-jrpg-save";
const sleep = ms => new Promise(r => setTimeout(r, ms));

function fit() {
  const s = Math.min(innerWidth / 960, innerHeight / 576);
  wrap.style.transformOrigin = "50% 50%";
  wrap.style.transform = `translate(-50%,-50%) scale(${s})`;
}
addEventListener("resize", fit);
fit();

function imgPath(name) { return `assets/film/img/${name.replace("/", "_")}.jpg`; }

/* ───────── dźwięk ───────── */

const AUDIO = { voice: null, ctx: null, on: localStorage.getItem("kbjrpg-music") !== "0", want: null, playing: null, timer: null };

function ac() {
  if (!AUDIO.ctx) AUDIO.ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (AUDIO.ctx.state === "suspended") AUDIO.ctx.resume();
  return AUDIO.ctx;
}

function tone(midi, at, dur, type, vol) {
  const c = ac(), o = c.createOscillator(), gn = c.createGain();
  o.type = type;
  o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
  gn.gain.setValueAtTime(vol, at);
  gn.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(gn).connect(c.destination);
  o.start(at); o.stop(at + dur + 0.02);
}

function beep(freq, dur, type = "square", vol = 0.06, slide = 0) {
  try {
    const c = ac(), o = c.createOscillator(), gn = c.createGain(), t = c.currentTime;
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    gn.gain.setValueAtTime(vol, t);
    gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(gn).connect(c.destination);
    o.start(); o.stop(t + dur + 0.02);
  } catch (e) { }
}

function noise(dur, vol = 0.15) {
  try {
    const c = ac(), b = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const s = c.createBufferSource(), gn = c.createGain();
    s.buffer = b; gn.gain.value = vol;
    s.connect(gn).connect(c.destination); s.start();
  } catch (e) { }
}

const SFX = {
  sel: () => beep(660, 0.04, "square", 0.04),
  ok: () => beep(880, 0.07, "square", 0.05),
  no: () => beep(150, 0.12, "square", 0.06),
  blip: () => beep(520 + Math.random() * 80, 0.02, "square", 0.02),
  hit: () => { noise(0.12, 0.18); beep(180, 0.1, "square", 0.05, -100); },
  crit: () => { noise(0.25, 0.25); beep(300, 0.2, "sawtooth", 0.06, -250); },
  miss: () => beep(900, 0.08, "triangle", 0.04, -500),
  heal: () => { beep(523, 0.1, "triangle", 0.07); setTimeout(() => beep(784, 0.16, "triangle", 0.07), 90); },
  buff: () => { beep(440, 0.08, "square", 0.04); setTimeout(() => beep(660, 0.08, "square", 0.04), 70); setTimeout(() => beep(880, 0.12, "square", 0.04), 140); },
  enc: () => { [0, 1, 2, 3, 4].forEach(i => setTimeout(() => beep(300 + i * 120, 0.06, "sawtooth", 0.05), i * 50)); },
  boom: () => { noise(0.8, 0.35); beep(90, 0.6, "sawtooth", 0.08, -60); },
  lvl: () => { [0, 4, 7, 12].forEach((n, i) => setTimeout(() => tone(72 + n, ac().currentTime, 0.18, "square", 0.05), i * 110)); },
  coin: () => { beep(988, 0.06, "square", 0.04); setTimeout(() => beep(1319, 0.12, "square", 0.04), 60); }
};

const _ = null;
const TRACKS = {
  title: { bpm: 112, lead: [72, _, 72, 74, 76, _, 72, _, 77, 76, 74, 72, 71, _, 67, _, 72, _, 72, 74, 76, _, 79, _, 77, 76, 74, 71, 72, _, _, _], bass: [48, _, 55, _, 48, _, 55, _, 53, _, 60, _, 55, _, 50, _, 48, _, 55, _, 48, _, 55, _, 53, _, 55, _, 48, _, 43, _] },
  field: { bpm: 126, lead: [67, _, 67, 69, 71, _, 67, _, 72, _, 71, 69, 67, _, _, _, 64, _, 64, 66, 67, _, 69, _, 71, 69, 67, 66, 67, _, _, _], bass: [43, _, 50, _, 43, _, 50, _, 48, _, 55, _, 43, _, 50, _, 40, _, 47, _, 40, _, 47, _, 38, _, 45, _, 43, _, 38, _] },
  base: { bpm: 100, lead: [67, _, 71, _, 74, 72, 71, _, 69, _, 72, _, 71, 69, 67, _, 64, _, 67, _, 71, 69, 67, _, 66, _, 69, _, 67, _, _, _], bass: [43, _, _, 47, 50, _, _, 47, 45, _, _, 48, 52, _, _, 48, 40, _, _, 43, 47, _, _, 43, 38, _, _, 42, 43, _, _, _], type: "triangle" },
  ship: { bpm: 96, lead: [60, 67, 72, 67, 60, 67, 72, 67, 58, 65, 70, 65, 58, 65, 70, 65, 56, 63, 68, 63, 56, 63, 68, 63, 55, 62, 67, 62, 55, 62, 67, 71], bass: [36, _, _, _, 36, _, _, _, 34, _, _, _, 34, _, _, _, 32, _, _, _, 32, _, _, _, 31, _, _, _, 31, _, _, _], type: "triangle" },
  jungle: { bpm: 118, lead: [69, _, 72, 74, 76, _, 74, 72, 69, _, 67, _, 64, _, _, _, 69, _, 72, 74, 76, _, 79, 76, 74, _, 72, _, 69, _, _, _], bass: [45, _, 45, 52, 45, _, 45, 52, 43, _, 43, 50, 40, _, 40, 47, 45, _, 45, 52, 45, _, 45, 52, 41, _, 41, 48, 45, _, 44, _] },
  dungeon: { bpm: 84, lead: [57, _, _, 60, _, _, 59, _, 56, _, _, _, _, _, _, _, 57, _, _, 60, _, _, 63, _, 62, _, _, 59, _, _, _, _], bass: [33, _, _, _, 33, _, _, _, 32, _, _, _, 32, _, _, _, 33, _, _, _, 33, _, _, _, 35, _, _, _, 32, _, _, _], type: "triangle" },
  battle: { bpm: 168, lead: [64, 64, 67, 64, 69, 67, 64, 62, 64, 64, 67, 64, 71, 69, 67, 69, 64, 64, 67, 64, 69, 67, 64, 62, 60, 62, 64, 67, 64, _, _, _], bass: [40, 40, 52, 40, 40, 52, 40, 52, 40, 40, 52, 40, 43, 55, 45, 57, 40, 40, 52, 40, 40, 52, 40, 52, 36, 48, 38, 50, 40, 52, 40, 52] },
  boss: { bpm: 150, lead: [64, _, 63, _, 64, 67, 70, _, 69, _, 68, _, 67, 64, 61, _, 64, _, 63, _, 64, 67, 70, 72, 73, _, 72, _, 70, _, 67, _], bass: [40, 40, 40, 40, 39, 39, 39, 39, 38, 38, 38, 38, 37, 37, 37, 37, 40, 40, 40, 40, 39, 39, 39, 39, 41, 41, 41, 41, 43, 43, 43, 43], type: "sawtooth" },
  wasteland: { bpm: 92, lead: [64, _, _, 67, _, 69, _, _, 71, _, 69, 67, 64, _, _, _, 62, _, _, 64, _, 67, _, _, 64, _, _, _, _, _, _, _], bass: [40, _, 40, _, 47, _, 40, _, 40, _, 40, _, 47, _, 45, _, 38, _, 38, _, 45, _, 38, _, 40, _, 40, _, 47, _, 52, _], type: "sawtooth" },
  victory: { bpm: 150, once: true, lead: [72, 72, 72, 72, 68, _, 70, _, 72, _, 70, 72, _, _, _, _], bass: [48, _, _, _, 44, _, 46, _, 48, _, 46, 48, _, _, _, _] },
  end: { bpm: 100, lead: [72, _, 76, _, 79, _, 84, _, 83, _, 79, _, 76, _, 79, _, 81, _, 77, _, 74, _, 77, _, 79, _, _, _, _, _, _, _], bass: [48, _, _, _, 52, _, _, _, 55, _, _, _, 52, _, _, _, 53, _, _, _, 50, _, _, _, 55, _, _, _, 48, _, _, _], type: "triangle" }
};

function music(name) {
  AUDIO.want = name;
  if (!AUDIO.on) name = null;
  if (AUDIO.playing === name) return;
  clearInterval(AUDIO.timer);
  AUDIO.playing = name;
  if (!name || !TRACKS[name]) return;
  const t = TRACKS[name], c = ac(), dt = 60 / t.bpm / 2;
  let step = 0, next = c.currentTime + 0.08;
  AUDIO.timer = setInterval(() => {
    while (next < c.currentTime + 0.25) {
      const L = t.lead[step % t.lead.length], B = t.bass[step % t.bass.length];
      if (L != null) tone(L, next, dt * 0.9, t.type || "square", 0.028);
      if (B != null) tone(B, next, dt * 0.95, "triangle", 0.07);
      next += dt; step++;
      if (t.once && step >= t.lead.length) { clearInterval(AUDIO.timer); AUDIO.playing = null; break; }
    }
  }, 50);
}

function toggleMusic() {
  AUDIO.on = !AUDIO.on;
  localStorage.setItem("kbjrpg-music", AUDIO.on ? "1" : "0");
  const w = AUDIO.want; AUDIO.playing = undefined; music(w);
  toast(AUDIO.on ? "🎵 Muzyka włączona" : "🔇 Muzyka wyłączona");
}

function playVoice(id) {
  stopVoice();
  if (!id) return;
  const a = new Audio(`assets/film/mp3/${id}.mp3`);
  AUDIO.voice = a;
  a.play().catch(() => { });
}
function stopVoice() { if (AUDIO.voice) { AUDIO.voice.pause(); AUDIO.voice = null; } }

/* ───────── klawiatura ───────── */

const keys = {};
const handlers = [];
const KEYMAP = { ArrowUp: "up", w: "up", W: "up", ArrowDown: "down", s: "down", S: "down", ArrowLeft: "left", a: "left", A: "left", ArrowRight: "right", d: "right", D: "right", Enter: "ok", " ": "ok", z: "ok", Z: "ok", Escape: "back", x: "back", X: "back", Backspace: "back", m: "music", M: "music" };

function pushH(fn) { handlers.push(fn); }
function popH(fn) { const i = handlers.lastIndexOf(fn); if (i >= 0) handlers.splice(i, 1); }

addEventListener("keydown", e => {
  const k = KEYMAP[e.key];
  if (!k) return;
  e.preventDefault();
  try { ac(); } catch (er) { }
  if (k === "music") { if (!e.repeat) toggleMusic(); return; }
  const fresh = !keys[k];
  keys[k] = true;
  if (handlers.length) { if (fresh || ["up", "down", "left", "right"].includes(k)) handlers[handlers.length - 1](k); return; }
  if (fresh) fieldKey(k);
});
addEventListener("keyup", e => { const k = KEYMAP[e.key]; if (k) keys[k] = false; });
addEventListener("blur", () => { for (const k in keys) keys[k] = false; });
$("#dlg").addEventListener("click", () => { if (handlers.length) handlers[handlers.length - 1]("ok"); });

/* ───────── stan gry ───────── */

let ST = null;

function newState() {
  const heroes = {};
  for (const id in HEROES) heroes[id] = { lvl: 1, exp: 0, hp: HEROES[id].hp, wk: HEROES[id].wk };
  return { map: null, x: 0, y: 0, px: 0, py: 0, dir: "down", moving: false, tx: 0, ty: 0, prevX: 0, prevY: 0, party: ["bomba", "bak", "sram"], heroes, inv: {}, gold: 50, flags: {}, steps: 0, sinceBattle: 0, time: 0, battles: 0, busy: false, mode: "title", walkT: 0 };
}

function heroStats(id) {
  const h = HEROES[id], L = ST.heroes[id].lvl, f = k => Math.round(h[k] + h.grow[k] * (L - 1));
  return { maxHp: f("hp"), maxWk: f("wk"), atk: f("atk"), def: f("def"), spd: f("spd") };
}
function learned(id) { return HEROES[id].skills.filter(([, l, act]) => ST.heroes[id].lvl >= l && (!act || ST.flags["akt" + act])).map(([s]) => s); }
function nextExp(L) { return Math.round(12 * Math.pow(L, 1.7)); }
function faceSprite(name) {
  for (const [from, to, flag] of FACE_ALIAS) if (name === from && ST?.flags[flag]) name = to;
  return name;
}
function heroSprite(id) { return faceSprite(HEROES[id].sprite); }

function saveGame() {
  const data = { ...ST, busy: false, moving: false, mode: "field" };
  localStorage.setItem(SAVE_KEY, JSON.stringify(data));
}
function hasSave() { return !!localStorage.getItem(SAVE_KEY); }
async function loadGame() {
  const data = JSON.parse(localStorage.getItem(SAVE_KEY));
  const fresh = newState();
  ST = Object.assign(fresh, data);
  for (const id in HEROES) if (!ST.heroes[id]) ST.heroes[id] = newState().heroes[id];
  ST.busy = false; ST.moving = false;
  hideAllLayers();
  loadMap(ST.map);
  placePlayer(ST.x, ST.y, ST.dir);
  ST.mode = "field";
  music(MAPS[ST.map].music);
  showMapTitle();
  await fade(false);
}

/* ───────── mapa ───────── */

let MAP = null;

function loadMap(id) {
  const m = MAPS[id];
  const w = Math.max(...m.grid.map(r => r.length));
  const grid = m.grid.map(r => r.padEnd(w, m.pad));
  const h = grid.length;
  const pre = document.createElement("canvas");
  pre.width = w * T; pre.height = h * T;
  const pc = pre.getContext("2d");
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const t = TILES[grid[y][x]] || TILES[" "];
    t.draw(pc, x * T, y * T, x, y);
  }
  MAP = { id, def: m, grid, w, h, pre };
  ST.map = id;
}

function tileAt(x, y) { return MAP && y >= 0 && y < MAP.h && x >= 0 && x < MAP.w ? MAP.grid[y][x] : " "; }
function visibleNpcs() { return (MAP.def.npcs || []).filter(n => !n.when || COND[n.when](G)); }
function npcAt(x, y) { return visibleNpcs().find(n => n.x === x && n.y === y); }
function passable(x, y) {
  const t = TILES[tileAt(x, y)];
  if (!t || t.solid) return false;
  return !npcAt(x, y);
}
function placePlayer(x, y, dir) {
  ST.x = x; ST.y = y; ST.px = x * T; ST.py = y * T; ST.prevX = x; ST.prevY = y;
  if (dir) ST.dir = dir;
  ST.moving = false;
}

const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

function fieldKey(k) {
  if (ST?.mode !== "field" || ST.busy) return;
  if (k === "ok" && !ST.moving) interact();
  if (k === "back" && !ST.moving) runScript(openMenu);
}

function interact() {
  const [dx, dy] = DIRS[ST.dir];
  let fx = ST.x + dx, fy = ST.y + dy;
  let n = npcAt(fx, fy);
  if (!n && "DK".includes(tileAt(fx, fy))) { n = npcAt(fx + dx, fy + dy); }
  if (n) {
    n.flip = ST.x < n.x;
    if (n.chest) return runScript(() => openChest(n));
    return runScript(() => STORY[n.talk](G, n));
  }
  const o = (MAP.def.objects || []).find(o => o.x === fx && o.y === fy);
  if (o) return runScript(() => STORY[o.run](G, o));
}

async function openChest(n) {
  const key = "chest_" + n.chest.id;
  if (ST.flags[key]) { await G.n("Pusta skrzynia. Ktoś już tu był. Ty."); return; }
  ST.flags[key] = true;
  SFX.coin();
  const parts = [];
  for (const [it, c] of Object.entries(n.chest.items || {})) { G.give(it, c); parts.push(`${ITEMS[it].icon} ${ITEMS[it].name} ×${c}`); }
  if (n.chest.gold) { ST.gold += n.chest.gold; parts.push(`💰 ${n.chest.gold} zł`); }
  await G.n("Skrzynia! W środku: " + parts.join(", ") + ".");
}

async function runScript(fn) {
  if (ST.busy) return;
  ST.busy = true;
  try { await fn(); }
  catch (e) { console.error(e); }
  finally { ST.busy = false; for (const k in keys) keys[k] = false; }
}

function updateField(dt) {
  if (ST.mode !== "field") return;
  ST.time += dt;
  if (ST.moving) {
    const sp = 96 * dt;
    const tx = ST.tx * T, ty = ST.ty * T;
    ST.px += Math.sign(tx - ST.px) * Math.min(sp, Math.abs(tx - ST.px));
    ST.py += Math.sign(ty - ST.py) * Math.min(sp, Math.abs(ty - ST.py));
    ST.walkT += sp;
    if (ST.px === tx && ST.py === ty) {
      ST.moving = false;
      ST.prevX = ST.x; ST.prevY = ST.y;
      ST.x = ST.tx; ST.y = ST.ty;
      onStep();
    }
    return;
  }
  if (ST.busy || handlers.length) return;
  const d = ["up", "down", "left", "right"].find(k => keys[k]);
  if (!d) return;
  ST.dir = d;
  const [dx, dy] = DIRS[d];
  if (passable(ST.x + dx, ST.y + dy)) { ST.tx = ST.x + dx; ST.ty = ST.y + dy; ST.moving = true; }
}

function onStep() {
  ST.steps++; ST.sinceBattle++;
  const m = MAP.def;
  const ex = (m.exits || []).find(e => e.x === ST.x && e.y === ST.y);
  if (ex) return runScript(() => STORY[ex.run](G));
  const z = (m.zones || []).find(z => ST.x >= z.x1 && ST.x <= z.x2 && ST.y >= z.y1 && ST.y <= z.y2 && (!z.when || COND[z.when](G)));
  if (z) return runScript(() => STORY[z.run](G));
  if (m.enc && (!m.enc.when || COND[m.enc.when](G)) && ST.sinceBattle > 4) {
    const tch = tileAt(ST.x, ST.y);
    if (m.enc.tiles && !m.enc.tiles.includes(tch)) return;
    if (Math.random() < m.enc.rate) {
      const pool = (m.enc.late && ST.flags.horda) ? m.enc.late : m.enc.groups;
      const grp = pool[Math.floor(Math.random() * pool.length)];
      runScript(() => G.battle(grp, {}));
    }
  }
}

function drawField() {
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, VW, VH);
  if (!MAP) return;
  const mw = MAP.w * T, mh = MAP.h * T;
  let cx = mw <= VW ? -(VW - mw) / 2 : Math.max(0, Math.min(mw - VW, ST.px + 8 - VW / 2));
  let cy = mh <= VH ? -(VH - mh) / 2 : Math.max(0, Math.min(mh - VH, ST.py + 8 - VH / 2));
  cx = Math.round(cx); cy = Math.round(cy);
  ctx.drawImage(MAP.pre, -cx, -cy);
  const ents = visibleNpcs().map(n => ({ n, y: n.y * T }));
  ents.push({ player: true, y: ST.py });
  ents.sort((a, b) => a.y - b.y);
  const bob = Math.floor(performance.now() / 500) % 2;
  for (const e of ents) {
    if (e.player) {
      const fr = ST.moving ? Math.floor(ST.walkT / 6) % 2 : 0;
      ctx.drawImage(spriteCanvas(heroSprite(ST.party[0]), fr, ST.dir === "left"), Math.round(ST.px - cx), Math.round(ST.py - cy));
      continue;
    }
    const n = e.n, x = n.x * T - cx, y = n.y * T - cy;
    if (n.tile === "o") { drawRubble(x, y, n.x, n.y); continue; }
    let spr = n.sprite;
    if (n.chest && ST.flags["chest_" + n.chest.id]) spr = "skrzynia_otw";
    if (n.lying) {
      ctx.save(); ctx.translate(x + 8, y + 10); ctx.rotate(Math.PI / 2);
      ctx.drawImage(spriteCanvas(spr), -8, -8); ctx.restore();
      ctx.fillStyle = "rgba(160,16,16,.8)"; ctx.fillRect(x + 1, y + 13, 14, 3);
      continue;
    }
    const isChar = !["skrzynia", "skrzynia_otw"].includes(spr);
    ctx.drawImage(spriteCanvas(spr, 0, !!n.flip), x, y - (isChar && bob && n.id.length % 2 ? 1 : 0));
  }
}

function drawRubble(x, y, tx, ty) {
  const cols = ["#6e6470", "#8c8290", "#5a5260"];
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = cols[i % 3];
    ctx.beginPath();
    ctx.ellipse(x + 3 + rnd(tx, ty, i) * 10, y + 4 + rnd(tx, ty, i + 9) * 9, 3 + rnd(tx, ty, i + 3) * 3, 2 + rnd(tx, ty, i + 5) * 2, 0, 0, 7);
    ctx.fill();
  }
}

let lastT = performance.now();
function loop(t) {
  const dt = Math.min(0.05, (t - lastT) / 1000);
  lastT = t;
  if (ST && ST.mode === "field") { updateField(dt); drawField(); }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

/* ───────── interfejs ───────── */

function hideAllLayers() { ["#cut", "#battle", "#menu", "#dlg", "#title", "#end"].forEach(s => $(s).classList.add("hidden")); }

function fade(out) {
  $("#fade").style.opacity = out ? 1 : 0;
  return sleep(420);
}

let titleTimer = null;
function showMapTitle() {
  const el = $("#maptitle");
  el.textContent = "📍 " + MAPS[ST.map].name;
  el.style.opacity = 1;
  clearTimeout(titleTimer);
  titleTimer = setTimeout(() => el.style.opacity = 0, 2600);
}

let toastTimer = null;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.style.opacity = 1;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.style.opacity = 0, 2600);
}

function esc(s) { return String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c])); }

function say(who, text, voice) {
  return new Promise(res => {
    const sp = SPEAKERS[who] || {};
    const face = sp.face && faceSprite(sp.face);
    const dlg = $("#dlg");
    dlg.className = face ? "" : "noface";
    dlg.innerHTML = (face ? `<img class="face" src="${portrait(face)}">` : "") + (sp.name ? `<div class="name">${esc(sp.name)}</div>` : "") + `<div class="txt" ${who === "narrator" ? 'style="font-style:italic"' : ""}></div>` + (voice ? `<div class="snd">🔊</div>` : "");
    const txt = dlg.querySelector(".txt");
    let i = 0, typing = true;
    if (voice) playVoice(voice);
    const timer = setInterval(() => {
      i += 1;
      txt.textContent = text.slice(0, i);
      if (!voice && i % 3 === 0) SFX.blip();
      if (i >= text.length) finish();
    }, 16);
    function finish() {
      clearInterval(timer); typing = false; txt.textContent = text;
      if (!dlg.querySelector(".more")) dlg.insertAdjacentHTML("beforeend", `<div class="more">▼</div>`);
    }
    const h = k => {
      if (k !== "ok" && k !== "back") return;
      if (typing) { finish(); return; }
      popH(h); stopVoice(); dlg.classList.add("hidden"); res();
    };
    pushH(h);
  });
}

function selectList(el, items, { cancel = true, onMove } = {}) {
  return new Promise(res => {
    let i = Math.max(0, items.findIndex(it => !it.disabled));
    el.innerHTML = "";
    const nodes = items.map((it, k) => {
      const d = document.createElement("div");
      d.className = "opt" + (it.disabled ? " off" : "");
      d.innerHTML = it.html;
      d.onmouseenter = () => { i = k; draw(); };
      d.onclick = e => { e.stopPropagation(); i = k; pick(); };
      el.appendChild(d);
      return d;
    });
    function draw() {
      nodes.forEach((n, k) => n.classList.toggle("sel", k === i));
      nodes[i]?.scrollIntoView({ block: "nearest" });
      onMove && onMove(i);
    }
    function pick() { if (!items.length) return; if (items[i].disabled) { SFX.no(); return; } SFX.ok(); done(i); }
    function done(v) { popH(h); res(v); }
    const h = k => {
      const n = items.length;
      if (!n) { if (k === "back" || k === "ok") done(-1); return; }
      if (k === "up" || k === "left") { i = (i - 1 + n) % n; SFX.sel(); draw(); }
      else if (k === "down" || k === "right") { i = (i + 1) % n; SFX.sel(); draw(); }
      else if (k === "ok") pick();
      else if (k === "back" && cancel) { SFX.no(); done(-1); }
    };
    pushH(h);
    draw();
  });
}

async function choose(prompt, options) {
  const dlg = $("#dlg");
  dlg.className = "noface";
  dlg.innerHTML = `<div class="txt">${esc(prompt)}</div><div class="box" style="position:absolute;right:16px;bottom:140px;min-width:260px;padding:8px"></div>`;
  const r = await selectList(dlg.querySelector(".box"), options.map(o => ({ html: esc(o) })), { cancel: false });
  dlg.classList.add("hidden");
  return r;
}

let picShown = null;
async function pic(name) {
  const cut = $("#cut");
  if (!name) {
    if (!picShown) return;
    cut.style.opacity = 0; await sleep(300);
    cut.classList.add("hidden"); cut.innerHTML = ""; picShown = null;
    return;
  }
  const first = !picShown;
  if (first) { cut.style.opacity = 0; cut.classList.remove("hidden"); }
  const img = new Image();
  img.style.opacity = 0;
  const loaded = new Promise(r => { img.onload = () => r(true); img.onerror = () => r(false); });
  img.src = imgPath(name);
  const ok = await Promise.race([loaded, sleep(1500).then(() => false)]);
  cut.innerHTML = "";
  if (ok) cut.appendChild(img);
  else cut.innerHTML = `<div class="noimg">🎬</div>`;
  picShown = name;
  await sleep(20);
  img.style.opacity = 1; cut.style.opacity = 1;
  await sleep(first ? 350 : 200);
}

/* ───────── menu ───────── */

function heroCard(id) {
  const s = heroStats(id), h = ST.heroes[id], HE = HEROES[id];
  const need = nextExp(h.lvl);
  const prev = h.lvl > 1 ? nextExp(h.lvl - 1) : 0;
  const sk = learned(id).map(k => SKILLS[k].name).join(" · ");
  return `<div class="card"><canvas data-spr="${heroSprite(id)}" width="16" height="16"></canvas><div class="st">
    <b>${esc(HE.name)}</b> &nbsp; poz. ${h.lvl}
    <div>❤️ HP ${h.hp}/${s.maxHp}</div><div class="bar"><i style="width:${100 * h.hp / s.maxHp}%"></i></div>
    <div>🔥 Wkurw ${h.wk}/${s.maxWk}</div><div class="bar wk"><i style="width:${100 * h.wk / s.maxWk}%"></i></div>
    <div class="grid2"><span>⚔️ Atak ${s.atk}</span><span>🛡️ Obrona ${s.def}</span><span>💨 Szybkość ${s.spd}</span><span>⭐ Doświadczenie ${h.exp}/${need}</span></div>
    <div class="bar xp"><i style="width:${Math.min(100, 100 * (h.exp - prev) / (need - prev))}%"></i></div>
    <div class="skill">✨ ${esc(sk)}</div></div></div>`;
}

function paintSprites(root) {
  root.querySelectorAll("canvas[data-spr]").forEach(c => {
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false;
    x.clearRect(0, 0, 16, 16); x.drawImage(spriteCanvas(c.dataset.spr), 0, 0);
  });
}

function hideToast() { clearTimeout(toastTimer); $("#toast").style.opacity = 0; }

async function openMenu() {
  hideToast();
  const menu = $("#menu");
  menu.classList.remove("hidden");
  SFX.ok();
  while (true) {
    menu.innerHTML = `<div class="left box"><div class="opts"></div></div><div class="right box"></div>`;
    const left = menu.querySelector(".opts"), right = menu.querySelector(".right");
    left.insertAdjacentHTML("afterend", `<div class="gold">💰 ${ST.gold} zł<br>⏱️ ${fmtTime(ST.time)}</div>`);
    right.innerHTML = ST.party.map(heroCard).join("");
    paintSprites(right);
    const c = await selectList(left, [
      { html: "👥 Drużyna" }, { html: "🎒 Przedmioty" }, { html: "💾 Zapisz grę" }, { html: AUDIO.on ? "🎵 Muzyka: wł." : "🔇 Muzyka: wył." }, { html: "🚪 Wyjdź do tytułu" }, { html: "✖ Zamknij" }
    ]);
    if (c === -1 || c === 5 || c === 0) break;
    if (c === 1) await itemsMenu(right);
    if (c === 2) { saveGame(); toast("💾 Zapisano."); }
    if (c === 3) toggleMusic();
    if (c === 4) {
      const r = await choose("Wyjść do ekranu tytułowego? Niezapisany postęp przepadnie.", ["🚪 Wyjdź", "✖ Zostań"]);
      if (r === 0) { menu.classList.add("hidden"); await fade(true); showTitle(); await fade(false); return; }
    }
  }
  menu.classList.add("hidden");
}

function fmtTime(s) { s = Math.floor(s); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }

async function itemsMenu(panel) {
  while (true) {
    const list = Object.entries(ST.inv).filter(([, n]) => n > 0);
    panel.innerHTML = `<div style="font-size:22px;margin-bottom:6px">🎒 Przedmioty</div><div class="lst"></div><div class="desc" style="margin-top:10px;font-size:17px;opacity:.85;min-height:48px"></div>`;
    const desc = panel.querySelector(".desc");
    if (!list.length) { desc.textContent = "Pusto. Kantyna przyjmuje gotówkę."; await waitKey(); return; }
    const c = await selectList(panel.querySelector(".lst"), list.map(([id, n]) => ({ html: `${ITEMS[id].icon} ${esc(ITEMS[id].name)} <small>×${n}</small>`, disabled: !!ITEMS[id].battle })), { onMove: i => desc.textContent = ITEMS[list[i][0]].desc });
    if (c < 0) return;
    const id = list[c][0];
    panel.innerHTML = `<div style="font-size:20px;margin-bottom:6px">Komu dać: ${ITEMS[id].icon} ${esc(ITEMS[id].name)}?</div><div class="lst"></div>`;
    const t = await selectList(panel.querySelector(".lst"), ST.party.map(h => {
      const s = heroStats(h), hh = ST.heroes[h];
      return { html: `${esc(HEROES[h].short)} <small>HP ${hh.hp}/${s.maxHp} · Wkurw ${hh.wk}/${s.maxWk}</small>` };
    }));
    if (t < 0) continue;
    const hid = ST.party[t], hh = ST.heroes[hid], s = heroStats(hid), it = ITEMS[id];
    if (it.revive) { if (hh.hp > 0) { SFX.no(); toast("On żyje. Browar się zmarnuje."); continue; } hh.hp = Math.round(s.maxHp * it.revive); }
    else {
      if (hh.hp <= 0) { SFX.no(); toast("Najpierw trzeba go postawić na nogi (browar)."); continue; }
      if (it.heal) hh.hp = Math.min(s.maxHp, hh.hp + it.heal);
      if (it.wk) hh.wk = Math.min(s.maxWk, hh.wk + it.wk);
    }
    SFX.heal();
    ST.inv[id]--;
  }
}

function waitKey() { return new Promise(res => { const h = () => { popH(h); res(); }; pushH(h); }); }

async function shop(list, who, title = "🛒 Kantyna", bye = "Pani Krysia macha ścierką na pożegnanie.") {
  hideToast();
  const menu = $("#menu");
  menu.classList.remove("hidden");
  while (true) {
    menu.innerHTML = `<div class="left box" style="width:420px"><div style="font-size:22px;padding:4px 10px">${esc(title)}</div><div class="opts"></div><div class="gold"></div></div><div class="right box"><div class="desc" style="font-size:20px"></div></div>`;
    const gold = menu.querySelector(".gold"), desc = menu.querySelector(".desc");
    gold.textContent = `💰 ${ST.gold} zł`;
    const items = list.map(id => ({ html: `${ITEMS[id].icon} ${esc(ITEMS[id].name)} <small>${ITEMS[id].price} zł · masz ${ST.inv[id] || 0}</small>`, disabled: ST.gold < ITEMS[id].price }));
    items.push({ html: "✖ Wyjdź" });
    const c = await selectList(menu.querySelector(".opts"), items, { onMove: i => { desc.innerHTML = i < list.length ? `<b>${ITEMS[list[i]].icon} ${esc(ITEMS[list[i]].name)}</b><br><br>${esc(ITEMS[list[i]].desc)}` : esc(bye); } });
    if (c < 0 || c === list.length) break;
    const id = list[c];
    ST.gold -= ITEMS[id].price;
    G.give(id, 1);
    SFX.coin();
  }
  menu.classList.add("hidden");
  await say(who, who === "kantyna" ? "Smacznego, kapitanie. I uważajcie tam na siebie." : "Uważaj na Analbisów, Bomba.");
}

/* ───────── walka ───────── */

class Battle {
  constructor(ids, opts) {
    this.opts = opts;
    this.g = G;
    this.state = {};
    this.extra = {};
    this.round = 1;
    const counts = {};
    ids.forEach(id => counts[id] = (counts[id] || 0) + 1);
    const seen = {};
    this.foes = ids.map(id => {
      const e = ENEMIES[id];
      seen[id] = (seen[id] || 0) + 1;
      const name = counts[id] > 1 ? `${e.name} ${"ABCDEF"[seen[id] - 1]}` : e.name;
      return { ...e, key: id, name, isFoe: true, maxHp: e.hp, hp: e.hp, buffs: {}, stun: 0, scanned: false };
    });
    const pids = opts.solo ? [opts.solo] : ST.party;
    this.party = pids.map(id => {
      const s = heroStats(id), h = ST.heroes[id];
      return { id, isHero: true, name: HEROES[id].short, sprite: heroSprite(id), ...s, hp: h.hp, wk: h.wk, buffs: {}, stun: 0, guard: false, defend: false, taunt: 0, gone: false };
    });
    this.imgName = opts.img || this.foes.find(f => f.img)?.img;
  }

  hero(id) { return this.party.find(h => h.id === id); }
  addSkill(hid, sk) { (this.extra[hid] = this.extra[hid] || []).push(sk); }
  removeSkill(hid, sk) { this.extra[hid] = (this.extra[hid] || []).filter(s => s !== sk); }
  aliveFoes() { return this.foes.filter(f => f.hp > 0); }
  aliveHeroes() { return this.party.filter(h => h.hp > 0 && !h.gone); }
  eff(c, st) { return c[st] * (c.buffs[st]?.mul || 1); }

  setImg(name) {
    this.imgName = name;
    const sc = $("#b-scene");
    const em = this.foes[0]?.emoji || "👾";
    sc.innerHTML = name ? `<img src="${imgPath(name)}" onerror="this.outerHTML='<div class=noimg>${em}</div>'">` : `<div class="noimg">${em}</div>`;
  }

  shake() { const s = $("#b-scene"); s.classList.remove("shake"); void s.offsetWidth; s.classList.add("shake"); }
  flash() { const s = $("#b-scene"); s.classList.remove("flash"); void s.offsetWidth; s.classList.add("flash"); }

  render() {
    $("#b-enemies").innerHTML = this.foes.map((f, i) => `<div class="foe ${f.hp <= 0 ? "dead" : ""}" data-i="${i}">
      ${f.boss ? "💀 " : ""}${esc(f.name)}${f.stun > 0 ? " 💫" : ""}
      <div class="bar"><i style="width:${100 * f.hp / f.maxHp}%"></i></div>
      ${f.scanned ? `<div class="tag">HP ${f.hp}/${f.maxHp} · ⚔️${f.atk} 🛡️${f.def}</div>` : ""}</div>`).join("");
    $("#b-party").innerHTML = this.party.map((h, i) => {
      const fx = [];
      if (h.gone) fx.push("🫃 połknięty");
      if (h.buffs.atk) fx.push("⚔️↑" + h.buffs.atk.turns);
      if (h.buffs.def) fx.push("🛡️↑" + h.buffs.def.turns);
      if (h.buffs.spd) fx.push("💨↑" + h.buffs.spd.turns);
      if (h.guard) fx.push("🧱 osłona");
      if (h.defend) fx.push("🛡 obrona");
      if (h.taunt) fx.push("😠 ściąga ciosy");
      return `<div class="pm ${h.hp <= 0 ? "ko" : ""} ${h.gone ? "gone" : ""}" data-i="${i}">
        <div class="head"><canvas data-spr="${h.sprite}" width="16" height="16"></canvas><div><b>${esc(h.name)}</b><div class="num">poz. ${ST.heroes[h.id].lvl}</div></div></div>
        <div class="num"><span>❤️ HP</span><span>${h.hp}/${h.maxHp}</span></div><div class="bar"><i style="width:${100 * h.hp / h.maxHp}%"></i></div>
        <div class="num"><span>🔥 Wkurw</span><span>${h.wk}/${h.maxWk}</span></div><div class="bar wk"><i style="width:${100 * h.wk / h.maxWk}%"></i></div>
        <div class="fx">${fx.join(" ")}</div></div>`;
    }).join("");
    paintSprites($("#b-party"));
  }

  async log(text, ms = 900) {
    $("#b-log").textContent = text;
    await new Promise(res => {
      const t = setTimeout(done, ms);
      const h = k => { if (k === "ok") done(); };
      function done() { clearTimeout(t); popH(h); res(); }
      pushH(h);
    });
  }

  elOf(c) {
    if (c.isFoe) return $(`#b-enemies .foe[data-i="${this.foes.indexOf(c)}"]`);
    return $(`#b-party .pm[data-i="${this.party.indexOf(c)}"]`);
  }

  popup(c, text, cls) {
    const el = this.elOf(c);
    if (!el) return;
    const wr = wrap.getBoundingClientRect(), r = el.getBoundingClientRect(), s = wr.width / 960;
    const p = document.createElement("div");
    p.className = "pop " + (cls || "");
    p.textContent = text;
    p.style.left = ((r.left - wr.left) / s + r.width / s / 2 - 30) + "px";
    p.style.top = ((r.top - wr.top) / s + (c.isFoe ? 40 : -10)) + "px";
    wrap.appendChild(p);
    setTimeout(() => p.remove(), 1000);
    el.classList.remove("hit"); void el.offsetWidth; el.classList.add("hit");
  }

  calc(att, def, power, crit = 0.06) {
    const a = this.eff(att, "atk"), d = this.eff(def, "def");
    let v = Math.max(1, (a * 2 - d) * power) * (0.9 + Math.random() * 0.2);
    const isCrit = Math.random() < crit;
    if (isCrit) v *= 1.75;
    if (def.defend) v *= 0.5;
    if (def.guard) v *= 0.5;
    if (def.dmgMul) v *= def.dmgMul;
    return { dmg: Math.max(1, Math.round(v)), crit: isCrit };
  }

  async damage(target, amount, { label, crit } = {}) {
    if (target.hp <= 0) return;
    target.hp = Math.max(0, target.hp - amount);
    if (crit) { SFX.crit(); this.flash(); } else SFX.hit();
    if (target.isFoe) this.shake();
    this.render();
    this.popup(target, (label ? label + " " : "") + amount, crit ? "crit" : "");
    await sleep(350);
    if (target.hp <= 0) {
      if (target.isFoe) {
        const hk = this.opts.hooks?.onFoeDeath;
        if (hk) await hk(this, target);
        await this.log(`${target.name} ${target.death || "pada!"}`, 800);
      } else {
        target.buffs = {}; target.guard = false; target.defend = false; target.taunt = 0;
        await this.log(`${target.name} pada! Trzeba go postawić na nogi browarem.`, 1000);
      }
      this.render();
    }
  }

  heal(target, amount) {
    const before = target.hp;
    target.hp = Math.min(target.maxHp, target.hp + amount);
    SFX.heal();
    this.render();
    this.popup(target, "+" + (target.hp - before), "heal");
  }

  async chooseTarget(list) {
    if (list.length === 1) return list[0];
    return new Promise(res => {
      let i = 0;
      const draw = () => {
        document.querySelectorAll(".foe.sel,.pm.tgt").forEach(e => e.classList.remove("sel", "tgt"));
        const el = this.elOf(list[i]);
        el?.classList.add(list[i].isFoe ? "sel" : "tgt");
        $("#b-log").textContent = "🎯 " + list[i].name + (list[i].isFoe ? "" : ` (HP ${list[i].hp}/${list[i].maxHp})`);
      };
      const clean = () => { document.querySelectorAll(".foe.sel,.pm.tgt").forEach(e => e.classList.remove("sel", "tgt")); list.forEach(c => { const el = this.elOf(c); if (el) el.onclick = null; }); };
      const h = k => {
        if (["up", "left"].includes(k)) { i = (i - 1 + list.length) % list.length; SFX.sel(); draw(); }
        else if (["down", "right"].includes(k)) { i = (i + 1) % list.length; SFX.sel(); draw(); }
        else if (k === "ok") { SFX.ok(); popH(h); clean(); res(list[i]); }
        else if (k === "back") { SFX.no(); popH(h); clean(); res(null); }
      };
      list.forEach((c, k) => { const el = this.elOf(c); if (el) el.onclick = () => { i = k; h("ok"); }; });
      pushH(h);
      draw();
    });
  }

  async heroTurn(h) {
    const cmd = $("#b-cmd");
    cmd.classList.remove("hidden");
    while (true) {
      this.render();
      this.elOf(h)?.classList.add("act");
      $("#b-log").textContent = `▶ Tura: ${h.name}`;
      const top = await selectList(cmd, [
        { html: "⚔️ Atak" }, { html: "✨ Umiejętności" }, { html: "🎒 Przedmioty" }, { html: "🛡️ Obrona" }, { html: "🏃 Ucieczka", disabled: !!this.opts.noFlee }
      ], { cancel: false });
      if (top === 0) {
        const t = await this.chooseTarget(this.aliveFoes());
        if (!t) continue;
        cmd.classList.add("hidden");
        return { type: "attack", target: t };
      }
      if (top === 1) {
        const sk = [...learned(h.id), ...(this.extra[h.id] || [])];
        const c = await selectList(cmd, sk.map(s => ({ html: `${esc(SKILLS[s].name)} <small>🔥${SKILLS[s].cost}</small>`, disabled: h.wk < SKILLS[s].cost })), { onMove: i => $("#b-log").textContent = SKILLS[sk[i]].desc });
        if (c < 0) continue;
        const s = SKILLS[sk[c]];
        let target = null;
        if (s.target === "foe") { target = await this.chooseTarget(this.aliveFoes()); if (!target) continue; }
        cmd.classList.add("hidden");
        return { type: "skill", id: sk[c], target };
      }
      if (top === 2) {
        const list = Object.entries(ST.inv).filter(([, n]) => n > 0);
        if (!list.length) { SFX.no(); await this.log("Plecak pusty.", 700); continue; }
        const c = await selectList(cmd, list.map(([id, n]) => ({ html: `${ITEMS[id].icon} ${esc(ITEMS[id].name)} <small>×${n}</small>` })), { onMove: i => $("#b-log").textContent = ITEMS[list[i][0]].desc });
        if (c < 0) continue;
        const id = list[c][0], it = ITEMS[id];
        let target = null;
        if (it.revive) { const ko = this.party.filter(p => p.hp <= 0 && !p.gone); if (!ko.length) { SFX.no(); await this.log("Nikt nie leży. Browar poczeka.", 800); continue; } target = await this.chooseTarget(ko); }
        else if (it.heal || it.wk) {
          const pool = [...this.aliveHeroes(), ...(it.sugar ? this.aliveFoes() : [])];
          target = await this.chooseTarget(pool);
        }
        if ((it.revive || it.heal || it.wk) && !target) continue;
        cmd.classList.add("hidden");
        return { type: "item", id, target };
      }
      if (top === 3) { cmd.classList.add("hidden"); return { type: "defend" }; }
      if (top === 4) { cmd.classList.add("hidden"); return { type: "flee" }; }
    }
  }

  async doAction(h, a) {
    if (a.type === "attack") {
      if (a.target.hp <= 0) a.target = this.aliveFoes()[0];
      if (!a.target) return;
      await this.log(`${h.name} strzela do: ${a.target.name}`, 500);
      if (a.target.eva && Math.random() < a.target.eva) { SFX.miss(); this.popup(a.target, "pudło", "miss"); await sleep(400); return; }
      const r = this.calc(h, a.target, 1);
      await this.damage(a.target, r.dmg, { crit: r.crit });
      return;
    }
    if (a.type === "defend") { h.defend = true; SFX.buff(); this.render(); await this.log(`${h.name} kryje się za wydmą.`, 600); return; }
    if (a.type === "flee") {
      const ok = Math.random() < 0.55 + (this.eff(h, "spd") - Math.max(...this.aliveFoes().map(f => f.spd))) * 0.03;
      if (ok) { await this.log("Spierdalamy! Udało się.", 800); this.result = "flee"; }
      else { SFX.no(); await this.log("Nie da się uciec! Jak trafisz na kretyna z pałką…", 800); }
      return;
    }
    if (a.type === "item") {
      const it = ITEMS[a.id];
      ST.inv[a.id]--;
      if (it.voice) playVoice(it.voice);
      await this.log(`${h.name} używa: ${it.icon} ${it.name}`, 600);
      if (a.target?.isFoe) {
        if (a.target.diabetic && this.opts.hooks?.onSugar) { await this.opts.hooks.onSugar(this, a.target, it); return; }
        if (it.heal) { this.heal(a.target, it.heal); await this.log(`${a.target.name} zjada. Smakowało mu.`, 800); }
        else await this.log(`${a.target.name} nie wie, co z tym zrobić.`, 800);
        return;
      }
      if (it.revive) { a.target.hp = Math.round(a.target.maxHp * it.revive); SFX.heal(); this.render(); this.popup(a.target, "🍺 wstaje!", "heal"); await sleep(500); return; }
      if (it.heal) { this.heal(a.target, it.heal); await sleep(450); }
      if (it.wk) { a.target.wk = Math.min(a.target.maxWk, a.target.wk + it.wk); SFX.heal(); this.render(); this.popup(a.target, "🔥+" + it.wk, "heal"); await sleep(450); }
      if (it.dmgAll) { SFX.boom(); for (const f of this.aliveFoes()) { const m = f.resist?.[it.tag] ?? 1; await this.damage(f, Math.max(1, Math.round(it.dmgAll * m))); } if (this.foes.some(f => f.resist?.[it.tag])) await this.log("Granat prawie nic mu nie robi!", 800); }
      if (it.stunAll) {
        SFX.boom(); this.flash();
        for (const f of this.aliveFoes()) { if (Math.random() < (f.boss ? it.stunAll / 2 : it.stunAll)) { f.stun = 1; this.popup(f, "💫", "miss"); } }
        this.render(); await this.log("Huk! Część wrogów osłupiała.", 800);
      }
      return;
    }
    if (a.type === "skill") {
      const s = SKILLS[a.id];
      h.wk -= s.cost;
      this.render();
      if (s.voice) playVoice(s.voice);
      await this.log(`${h.name}: „${s.name}”`, 750);
      if (s.special && this.opts.hooks?.special) { if (a.target?.hp <= 0) a.target = this.aliveFoes()[0]; if (await this.opts.hooks.special(this, h, s, a.target)) return; }
      if (s.scan) {
        a.target.scanned = true; this.render();
        if (s.scan === "pies") { await this.g.say("pies", "Hau. Hau-hau."); await this.g.n(`Sebek wywęszył: ${a.target.name}. ${a.target.info}`); }
        else await this.g.say("bak", `Czytam, panie kapitanie: ${a.target.name}. ${a.target.info}`);
        return;
      }
      if (s.guard) { this.party.forEach(p => { if (p.hp > 0) p.guard = true; }); SFX.buff(); this.render(); await this.log("Drużyna kryje się. Obrażenia o połowę.", 700); return; }
      if (s.healPct) { for (const p of (s.target === "self" ? [h] : this.aliveHeroes())) this.heal(p, Math.round(p.maxHp * s.healPct)); await sleep(600); return; }
      if (s.debuff) {
        if (a.target.hp <= 0) a.target = this.aliveFoes()[0];
        for (const [st, mul] of Object.entries(s.debuff)) if (st !== "turns") a.target.buffs[st] = { mul, turns: s.debuff.turns };
        SFX.buff(); this.render(); this.popup(a.target, "⚔️↓", "miss");
        await this.log(`${a.target.name} brzydzi się. Atak spada.`, 800);
        return;
      }
      if (s.steal) {
        if (a.target.hp <= 0) a.target = this.aliveFoes()[0];
        if (a.target.stolen) { SFX.no(); await this.log(`${a.target.name} nie ma już nic w kieszeniach.`, 800); return; }
        a.target.stolen = true;
        const pool = ["kajzerka", "zuk", "browar", "granat", "syrop", "mleczko"];
        const it = pool[Math.floor(Math.random() * pool.length)];
        this.g.give(it, 1); ST.gold += 10; SFX.coin();
        await this.log(`Sebek aportuje: ${ITEMS[it].icon} ${ITEMS[it].name} i 10 zł.`, 1000);
        return;
      }
      if (s.charm) {
        if (a.target.hp <= 0) a.target = this.aliveFoes()[0];
        if (Math.random() < (a.target.boss ? s.charm / 2 : s.charm)) { a.target.stun = 2; SFX.buff(); this.render(); await this.log(`${a.target.name} zapatrzył się w ładne oczy Bąka. Stoi jak słup.`, 1000); }
        else { SFX.no(); await this.log(`${a.target.name} nie leci na ładne oczy.`, 800); }
        return;
      }
      if (s.buff) {
        const tg = s.target === "self" ? [h] : this.aliveHeroes();
        for (const p of tg) for (const [st, mul] of Object.entries(s.buff)) if (st !== "turns") p.buffs[st] = { mul, turns: s.buff.turns };
        if (s.taunt) h.taunt = s.taunt;
        SFX.buff(); this.render(); await sleep(400);
        return;
      }
      if (s.target === "foe") {
        if (a.target.hp <= 0) a.target = this.aliveFoes()[0];
        const r = this.calc(h, a.target, s.power, s.crit ?? 0.06);
        await this.damage(a.target, r.dmg, { crit: r.crit });
        return;
      }
      if (s.target === "allFoes") {
        if (s.tag === "granat") SFX.boom();
        for (const f of this.aliveFoes()) { const r = this.calc(h, f, s.power * (f.resist?.[s.tag] ?? 1)); await this.damage(f, r.dmg, { crit: r.crit }); }
        if (s.tag && this.foes.some(f => f.resist?.[s.tag])) await this.log("Granat prawie nic mu nie robi!", 800);
        return;
      }
      if (s.target === "randomFoes") {
        for (let i = 0; i < s.hits; i++) {
          const al = this.aliveFoes(); if (!al.length) break;
          const f = al[Math.floor(Math.random() * al.length)];
          if (f.eva && Math.random() < f.eva) { SFX.miss(); this.popup(f, "pudło", "miss"); await sleep(300); continue; }
          const r = this.calc(h, f, s.power); await this.damage(f, r.dmg, { crit: r.crit });
        }
      }
    }
  }

  async foeTurn(f) {
    const w = f.moves.map(m => m.p === 0 ? 0.5 : 1);
    let r = Math.random() * w.reduce((a, b) => a + b, 0), m = f.moves[0];
    for (let i = 0; i < w.length; i++) { r -= w[i]; if (r <= 0) { m = f.moves[i]; break; } }
    if (m.p === 0) { await this.log(`${f.name} ${m.txt}`, 1000); return; }
    const al = this.aliveHeroes();
    if (!al.length) return;
    await this.log(`${f.name} ${m.n}!`, 650);
    if (m.all) { for (const h of this.aliveHeroes()) { const rr = this.calc(f, h, m.p); await this.damage(h, rr.dmg, { crit: rr.crit }); } return; }
    const taunter = al.find(h => h.taunt > 0);
    const t = taunter || al[Math.floor(Math.random() * al.length)];
    const rr = this.calc(f, t, m.p);
    await this.damage(t, rr.dmg, { crit: rr.crit });
  }

  over() {
    if (this.result) return true;
    if (!this.aliveFoes().length) { this.result = "win"; return true; }
    if (!this.aliveHeroes().length) { this.result = "lose"; return true; }
    return false;
  }

  async run() {
    const L = $("#battle");
    L.classList.remove("hidden");
    $("#b-cmd").classList.add("hidden");
    this.setImg(this.imgName);
    this.render();
    const names = this.foes.map(f => f.name).join(", ");
    await this.log(`⚔️ ${names}!`, 1100);
    if (this.opts.hooks?.onStart) await this.opts.hooks.onStart(this);
    outer:
    while (true) {
      const order = [...this.party.filter(h => h.hp > 0 && !h.gone), ...this.aliveFoes()]
        .map(c => ({ c, s: this.eff(c, "spd") * (0.85 + Math.random() * 0.3) }))
        .sort((a, b) => b.s - a.s).map(o => o.c);
      for (const c of order) {
        if (this.over()) break outer;
        if (c.hp <= 0 || c.gone) continue;
        if (c.isHero && c.id === "bomba") this.party.forEach(p => p.guard = false);
        if (c.isHero) c.defend = false;
        if (c.stun > 0) { c.stun--; this.render(); await this.log(`${c.name} stoi jak słup.`, 700); continue; }
        if (c.isHero) {
          const a = await this.heroTurn(c);
          document.querySelectorAll(".pm.act").forEach(e => e.classList.remove("act"));
          await this.doAction(c, a);
        } else await this.foeTurn(c);
        if (this.opts.hooks?.afterAction && !this.over()) await this.opts.hooks.afterAction(this);
        this.render();
      }
      if (this.over()) break;
      if (this.opts.hooks?.onRoundEnd) { await this.opts.hooks.onRoundEnd(this); this.render(); if (this.over()) break; }
      for (const c of [...this.party, ...this.foes]) {
        for (const k of Object.keys(c.buffs)) if (--c.buffs[k].turns <= 0) delete c.buffs[k];
        if (c.taunt) c.taunt--;
      }
      if (this.opts.maxRounds && this.round >= this.opts.maxRounds) { this.result = "scripted"; break; }
      this.round++;
    }
    if (this.result === "lose" && this.opts.noLose) this.result = "scripted";
    if (this.result === "scripted") {
      await this.log(this.opts.scriptedText || "Przez krótkofalówkę ktoś się drze…", 1200);
      for (const h of this.party) if (h.hp <= 0) h.hp = 1;
    }
    this.writeBack();
    if (this.result === "win") await this.victory();
    L.classList.add("hidden");
    return this.result;
  }

  writeBack() {
    for (const h of this.party) {
      const s = ST.heroes[h.id];
      s.hp = Math.max(this.result === "lose" ? 0 : 1, Math.min(h.hp, h.maxHp));
      if (this.result !== "lose" && h.hp <= 0) s.hp = 1;
      s.wk = h.wk;
    }
  }

  async victory() {
    music("victory");
    const exp = this.foes.reduce((a, f) => a + f.exp, 0), gold = this.foes.reduce((a, f) => a + f.gold, 0);
    ST.gold += gold;
    await this.log(`🏆 Zwycięstwo! +${exp} doświadczenia${gold ? `, +${gold} zł` : ""}`, 1600);
    for (const h of this.party) {
      const s = ST.heroes[h.id];
      s.exp += exp;
      while (s.exp >= nextExp(s.lvl)) {
        const before = learned(h.id), old = heroStats(h.id);
        s.lvl++;
        const nw = heroStats(h.id);
        s.hp += nw.maxHp - old.maxHp; s.wk += nw.maxWk - old.maxWk;
        const fresh = learned(h.id).filter(k => !before.includes(k)).map(k => SKILLS[k].name);
        SFX.lvl();
        await this.log(`⭐ ${HEROES[h.id].short} awansuje na poziom ${s.lvl}!${fresh.length ? " Nowa umiejętność: " + fresh.join(", ") : ""}`, 1800);
      }
    }
  }
}

async function battle(ids, opts = {}) {
  const prev = AUDIO.want;
  while (true) {
    ST.mode = "battle";
    ST.battles++;
    ST.sinceBattle = 0;
    SFX.enc();
    await fade(true);
    music(opts.music || "battle");
    const snapshot = JSON.parse(JSON.stringify({ heroes: ST.heroes, inv: ST.inv }));
    const b = new Battle(ids, opts);
    const run = b.run();
    await fade(false);
    const r = await run;
    if (r === "lose") {
      music(null);
      const c = await choose("💀 Oddział Gwiezdnej Floty poległ. Admirał nawet się nie dowie, bo nie umie czytać raportów.", ["🔁 Jeszcze raz (pełne HP)", "💾 Wczytaj ostatni zapis"]);
      if (c === 0) {
        ST.heroes = snapshot.heroes; ST.inv = snapshot.inv;
        for (const id in ST.heroes) { const s = heroStats(id); ST.heroes[id].hp = s.maxHp; ST.heroes[id].wk = s.maxWk; }
        continue;
      }
      if (hasSave()) { await fade(true); await loadGame(); throw new Error("reloaded"); }
      for (const id in ST.heroes) { const s = heroStats(id); ST.heroes[id].hp = s.maxHp; ST.heroes[id].wk = s.maxWk; }
      continue;
    }
    await fade(true);
    ST.mode = "field";
    music(prev);
    await fade(false);
    return r;
  }
}

/* ───────── API dla fabuły ───────── */

const G = {
  flag: k => !!ST.flags[k],
  set: (k, v = true) => { ST.flags[k] = v; },
  say: (who, text, voice) => say(who, text, voice),
  n: text => say("narrator", text),
  pic,
  choose,
  toast: async t => { toast(t); await sleep(600); },
  battle,
  shop,
  music,
  give: (id, n = 1) => { ST.inv[id] = (ST.inv[id] || 0) + n; },
  money: n => { ST.gold += n; SFX.coin(); toast(`💰 +${n} zł`); },
  heal: () => { for (const id in ST.heroes) { const s = heroStats(id); ST.heroes[id].hp = s.maxHp; ST.heroes[id].wk = s.maxWk; } },
  save: () => saveGame(),
  refresh: () => { },
  wait: sleep,
  bump: () => { placePlayer(ST.prevX, ST.prevY, ST.dir); },
  async blackout() {
    const cut = $("#cut");
    cut.classList.remove("hidden");
    cut.innerHTML = "";
    cut.style.opacity = 1;
    picShown = "__black";
    await sleep(400);
  },
  async go(map, x, y, dir) {
    await fade(true);
    if (picShown) { $("#cut").classList.add("hidden"); $("#cut").innerHTML = ""; picShown = null; }
    loadMap(map);
    placePlayer(x, y, dir);
    ST.mode = "field";
    music(MAPS[map].music);
    drawField();
    saveGame();
    showMapTitle();
    await fade(false);
  },
  async end(act = 1) {
    ST.mode = "end";
    music("end");
    const e = $("#end");
    const A = ACTS[act];
    const lv = ST.party.map(id => `${HEROES[id].short} — poz. ${ST.heroes[id].lvl}`).join(" · ");
    e.innerHTML = `<h1>${A.icon} KONIEC AKTU ${A.roman}</h1><p style="color:#9fe36b;font-size:28px">${A.title}</p>
      <p>${A.blurb}</p>
      <p style="opacity:.8">${lv}<br>⏱️ ${fmtTime(ST.time)} · ⚔️ walk: ${ST.battles} · 💰 ${ST.gold} zł</p>
      <p style="color:#ffcc00;margin-top:20px">${A.next}</p>
      <div class="box" style="margin-top:24px;width:420px;padding:8px;text-align:left"></div>`;
    e.classList.remove("hidden");
    saveGame();
    const opts = [];
    if (A.go) opts.push({ html: "▶️ Graj dalej" });
    opts.push({ html: "🏠 Ekran tytułowy" });
    const c = await selectList(e.querySelector(".box"), opts, { cancel: false });
    await fade(true);
    e.classList.add("hidden");
    if (A.go && c === 0) {
      setTimeout(() => runScript(() => STORY[A.go](G)), 60);
      return;
    }
    showTitle();
    await fade(false);
  }
};

const ACTS = {
  1: { icon: "🏛️", roman: "I", title: "Piramida", blurb: "Trumna faraona jedzie do admirała. Co może pójść nie tak?", next: "Dalej: Akt II „Planeta Wojny”.", go: "akt2" },
  2: { icon: "🛷", roman: "II", title: "Planeta Wojny", blurb: "Bomba i Sebek ruszają po minerał do galaktyki Khutas. Torpeda patrzy przez lornetkę.", next: "Dalej: Akt III „Khutas”.", go: "akt3" },
  3: { icon: "💎", roman: "III", title: "Khutas", blurb: "Kryształ Fiutta w kieszeni. Sebka już nie ma. Torpedy też, i dobrze.", next: "Dalej: Akt IV „Kilobot”.", go: "akt4" },
  4: { icon: "🏥", roman: "IV", title: "Kilobot", blurb: "Faraon w pył, rdest usechł, Sułtan strzelił. A potem szpital, Bąk z telefonem i Łęcina na trzech fazach. To był sen. Chyba.", next: "🎬 KONIEC GRY. Dzięki za wspólną zemstę faraona." }
};

const ACT_STARTS = [
  { label: "🛷 Akt II „Planeta Wojny” <small>(poz. 8)</small>", lvl: 8, run: "akt2", flags: { torpeda: true, briefing: true, ksiezyc: true, horda: true, potwor: true, sramKrew: true, ucieczka: true, komnata: true, koniec: true }, inv: { kajzerka: 3, mleczko: 2, syrop: 2, browar: 2, granat: 2, slepaki: 1 }, gold: 300 },
  { label: "💎 Akt III „Khutas” <small>(poz. 13)</small>", lvl: 13, run: "akt3", flags: { torpeda: true, briefing: true, ksiezyc: true, horda: true, potwor: true, sramKrew: true, ucieczka: true, komnata: true, koniec: true, akt2: true, sanie: true, ulotka: true, woz: true, alarm: true, zakladnik: true, koniec2: true }, inv: { mleczko: 3, syrop: 3, browar: 3, granat: 2, zuk: 3 }, gold: 500 },
  { label: "🤖 Akt IV „Kilobot” <small>(poz. 19)</small>", lvl: 19, run: "akt4", flags: { torpeda: true, briefing: true, ksiezyc: true, horda: true, potwor: true, sramKrew: true, ucieczka: true, komnata: true, koniec: true, akt2: true, sanie: true, ulotka: true, woz: true, alarm: true, zakladnik: true, koniec2: true, akt3: true, mapa: true, pulapka: true, fiutt: true, koniec3: true }, inv: { mleczko: 4, syrop: 3, browar: 3, granat: 2, flaki: 3, magazynek: 3 }, gold: 900 }
];

/* ───────── ekran tytułowy ───────── */

async function showTitle() {
  hideAllLayers();
  ST = newState();
  MAP = null;
  stopVoice();
  const t = $("#title");
  t.classList.remove("hidden");
  t.style.backgroundImage = `url("${imgPath("S01-S03/shot014_2")}")`;
  t.innerHTML = `<div class="shade"></div><h1>💣 KAPITAN BOMBA RPG</h1><h2>Zemsta Faraona · Akt I: Piramida</h2><div class="menu box"></div>
    <div class="foot">Fanowska gra na podstawie filmu „Kapitan Bomba: Zemsta Faraona” (Bartosz Walaszek, GIT Produkcja). Tylko do użytku prywatnego.</div>`;
  while (true) {
    const c = await selectList(t.querySelector(".menu"), [
      { html: "🆕 Nowa gra" }, { html: "▶️ Kontynuuj", disabled: !hasSave() }, { html: "🎬 Wybierz akt" }, { html: "ℹ️ O grze" }
    ], { cancel: false });
    music("title");
    if (c === 0) {
      if (hasSave()) {
        const r = await choose("Nowa gra nadpisze zapis. Na pewno?", ["🆕 Tak, od nowa", "✖ Nie"]);
        if (r !== 0) continue;
      }
      await fade(true);
      t.classList.add("hidden");
      ST = newState();
      ST.mode = "cut";
      await fade(false);
      runScript(() => STORY.intro(G));
      return;
    }
    if (c === 1) { await fade(true); await loadGame(); return; }
    if (c === 2) {
      const a = await selectList(t.querySelector(".menu"), ACT_STARTS.map(s => ({ html: s.label })).concat([{ html: "✖ Wróć" }]));
      if (a < 0 || a === ACT_STARTS.length) continue;
      const S = ACT_STARTS[a];
      if (hasSave()) {
        const r = await choose("Start od wybranego aktu nadpisze zapis. Na pewno?", ["🎬 Tak", "✖ Nie"]);
        if (r !== 0) continue;
      }
      await fade(true);
      t.classList.add("hidden");
      ST = newState();
      for (const id in ST.heroes) { ST.heroes[id].lvl = S.lvl; ST.heroes[id].exp = nextExp(S.lvl - 1); }
      Object.assign(ST.flags, S.flags);
      ST.inv = { ...S.inv };
      ST.gold = S.gold;
      ST.mode = "cut";
      await fade(false);
      runScript(() => STORY[S.run](G));
      return;
    }
    if (c === 3) {
      await say("narrator", "Klasyczny JRPG w turach: chodzisz po mapie, gadasz, walczysz. Kadry i kwestie z filmu grają w przerywnikach i walkach (jeśli są w assets/film — przygotowuje je tools/build_assets.py).");
      await say("narrator", "Bąk jako jedyny umie czytać: jego „Czytanie” pokazuje HP i słabości wroga. Przedmioty z cukrem można też dać… komuś, kto nie powinien ich jeść.");
      await say("narrator", "Sterowanie: strzałki/WASD · Enter/Spacja/Z = dalej · Esc/X = menu i cofnij · M = muzyka. Zapis: menu albo pryczy/apteczka.");
    }
  }
}

addEventListener("unhandledrejection", e => { if (String(e.reason).includes("reloaded")) e.preventDefault(); });

showTitle();

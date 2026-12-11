"use strict";

const W = 720;
const H = 1280;
const ARENA_L = 28;
const ARENA_R = W - 28;
const ARENA_T = 255;
const ARENA_B = H - 90;
const ARENA_CX = (ARENA_L + ARENA_R) * 0.5;
const ARENA_CY = (ARENA_T + ARENA_B) * 0.5;

const COUNTRIES = {
  IN: { name: "India", color: "#FF9933" },
  US: { name: "USA", color: "#3C6EFF" },
  GB: { name: "UK", color: "#E63946" },
  JP: { name: "Japan", color: "#FF4D6D" },
  BR: { name: "Brazil", color: "#2ECC71" },
  FR: { name: "France", color: "#4EA8DE" },
  DE: { name: "Germany", color: "#FFBE0B" },
  IT: { name: "Italy", color: "#06D6A0" },
  ES: { name: "Spain", color: "#FB5607" },
  CA: { name: "Canada", color: "#FF2A54" },
  KR: { name: "South Korea", color: "#72EFDD" },
  CN: { name: "China", color: "#EF233C" },
  RU: { name: "Russia", color: "#4361EE" },
  MX: { name: "Mexico", color: "#38B000" },
  AU: { name: "Australia", color: "#00B4D8" },
  TR: { name: "Turkey", color: "#E5383B" },
  AR: { name: "Argentina", color: "#74C0FC" },
  PT: { name: "Portugal", color: "#D90429" },
  NL: { name: "Netherlands", color: "#FF6D00" },
  ID: { name: "Indonesia", color: "#F72585" },
  PK: { name: "Pakistan", color: "#2B9348" },
  BD: { name: "Bangladesh", color: "#007F5F" },
  LK: { name: "Sri Lanka", color: "#F48C06" },
  NP: { name: "Nepal", color: "#DC2F02" },
  SA: { name: "Saudi Arabia", color: "#55A630" },
  EG: { name: "Egypt", color: "#E09F3E" },
  NG: { name: "Nigeria", color: "#40916C" },
  ZA: { name: "South Africa", color: "#FFCA3A" },
  UA: { name: "Ukraine", color: "#FFD60A" },
  SE: { name: "Sweden", color: "#0096C7" },
  NO: { name: "Norway", color: "#EF476F" },
  CH: { name: "Switzerland", color: "#FF334B" },
  GR: { name: "Greece", color: "#48CAE4" },
  PL: { name: "Poland", color: "#FF758F" },
  TH: { name: "Thailand", color: "#4CC9F0" },
  VN: { name: "Vietnam", color: "#F77F00" },
  PH: { name: "Philippines", color: "#3A86FF" },
  AE: { name: "UAE", color: "#06D6A0" },
  SG: { name: "Singapore", color: "#FF4D6D" },
  NZ: { name: "New Zealand", color: "#4CC9F0" },
  IE: { name: "Ireland", color: "#16A34A" },
  BE: { name: "Belgium", color: "#EAB308" },
  AT: { name: "Austria", color: "#EF4444" },
  FI: { name: "Finland", color: "#3B82F6" },
  DK: { name: "Denmark", color: "#DC2626" },
  MY: { name: "Malaysia", color: "#F59E0B" },
  CL: { name: "Chile", color: "#2563EB" },
  CO: { name: "Colombia", color: "#FACC15" },
  PE: { name: "Peru", color: "#E11D48" },
  VE: { name: "Venezuela", color: "#F59E0B" },
  MA: { name: "Morocco", color: "#15803D" },
  DZ: { name: "Algeria", color: "#16A34A" },
  TN: { name: "Tunisia", color: "#E11D48" },
  KE: { name: "Kenya", color: "#15803D" },
  GH: { name: "Ghana", color: "#EAB308" },
  ETH: { name: "Ethiopia", color: "#10B981" },
  RO: { name: "Romania", color: "#2563EB" },
  HU: { name: "Hungary", color: "#059669" },
  CZ: { name: "Czechia", color: "#2563EB" },
  SK: { name: "Slovakia", color: "#0284C7" },
  HR: { name: "Croatia", color: "#DC2626" },
  RS: { name: "Serbia", color: "#1D4ED8" },
  BG: { name: "Bulgaria", color: "#059669" },
  IL: { name: "Israel", color: "#3B82F6" },
  IR: { name: "Iran", color: "#16A34A" },
  IQ: { name: "Iraq", color: "#DC2626" },
  SY: { name: "Syria", color: "#15803D" },
  JO: { name: "Jordan", color: "#16A34A" },
  LB: { name: "Lebanon", color: "#EF4444" },
  KW: { name: "Kuwait", color: "#10B981" },
  QA: { name: "Qatar", color: "#881337" },
  OM: { name: "Oman", color: "#DC2626" },
  BH: { name: "Bahrain", color: "#E11D48" },
  YE: { name: "Yemen", color: "#B91C1C" },
  AF: { name: "Afghanistan", color: "#15803D" },
  UZ: { name: "Uzbekistan", color: "#0284C7" },
  KZ: { name: "Kazakhstan", color: "#38BDF8" },
  AM: { name: "Armenia", color: "#D97706" },
  GE: { name: "Georgia", color: "#DC2626" },
  AZ: { name: "Azerbaijan", color: "#0284C7" },
  BY: { name: "Belarus", color: "#16A34A" },
  MD: { name: "Moldova", color: "#2563EB" },
  LT: { name: "Lithuania", color: "#D97706" },
  LV: { name: "Latvia", color: "#9F1239" },
  EE: { name: "Estonia", color: "#0284C7" },
  IS: { name: "Iceland", color: "#2563EB" },
  LU: { name: "Luxembourg", color: "#38BDF8" },
  MT: { name: "Malta", color: "#DC2626" },
  CY: { name: "Cyprus", color: "#D97706" },
  CU: { name: "Cuba", color: "#2563EB" },
  JM: { name: "Jamaica", color: "#16A34A" },
  DO: { name: "Dominican Republic", color: "#1E40AF" },
  PR: { name: "Puerto Rico", color: "#2563EB" },
  CR: { name: "Costa Rica", color: "#1D4ED8" },
  PA: { name: "Panama", color: "#DC2626" },
  EC: { name: "Ecuador", color: "#FACC15" },
  BO: { name: "Bolivia", color: "#16A34A" },
  PY: { name: "Paraguay", color: "#DC2626" },
  UY: { name: "Uruguay", color: "#0284C7" },
  GT: { name: "Guatemala", color: "#38BDF8" },
  SV: { name: "El Salvador", color: "#1D4ED8" },
  HN: { name: "Honduras", color: "#0284C7" },
  NI: { name: "Nicaragua", color: "#2563EB" }
};

const THEMES_JS = {
  cyber_neon: { bgTop: "#160c1c", bgBot: "#2a1636", grid: "#3a2852", border: "#ff6edc", accent: "#ffd246", danger: "#ff4646" },
  magma_pit: { bgTop: "#220e0e", bgBot: "#441c16", grid: "#542a26", border: "#ff823c", accent: "#ffdc50", danger: "#ff5a28" },
  arctic_ice: { bgTop: "#0c1626", bgBot: "#142e44", grid: "#223e52", border: "#6ee1ff", accent: "#aaf5ff", danger: "#ff8c5a" },
  gold_championship: { bgTop: "#181412", bgBot: "#2a2222", grid: "#2a3638", border: "#ffd746", accent: "#fff06e", danger: "#ff503c" },
  matrix_grid: { bgTop: "#0c160c", bgBot: "#122c12", grid: "#225422", border: "#6eff5a", accent: "#8cffaa", danger: "#ff6e3c" },
  synthwave_sunset: { bgTop: "#2d0f2d", bgBot: "#551941", grid: "#6e2355", border: "#ff55b4", accent: "#ffd250", danger: "#3278ff" },
  toxic_slime: { bgTop: "#0f1e0f", bgBot: "#194119", grid: "#235f23", border: "#50ff50", accent: "#fff03c", danger: "#ff3232" },
  galactic_void: { bgTop: "#080816", bgBot: "#121230", grid: "#1c1c4e", border: "#826ecc", accent: "#50dcff", danger: "#ff3c8c" },
  crimson_dungeon: { bgTop: "#230a0f", bgBot: "#4b0f19", grid: "#5f1923", border: "#ff3c3c", accent: "#ffb432", danger: "#3278ff" },
  emerald_forest: { bgTop: "#0a1e14", bgBot: "#143c28", grid: "#1e5a3c", border: "#32e68c", accent: "#ffd250", danger: "#e63232" },
  deep_ocean: { bgTop: "#051428", bgBot: "#0a2d55", grid: "#144678", border: "#28b4ff", accent: "#50ffdc", danger: "#ff5050" },
  hyper_warp: { bgTop: "#19052d", bgBot: "#370a5f", grid: "#551491", border: "#b43cff", accent: "#fff050", danger: "#3cddff" },
  retro_arcade: { bgTop: "#141414", bgBot: "#282828", grid: "#464646", border: "#ffd228", accent: "#28ffdc", danger: "#ff2850" },
  candy_land: { bgTop: "#37192d", bgBot: "#5f2d4b", grid: "#874169", border: "#ff8cc8", accent: "#fff078", danger: "#50b4ff" },
  sakura_bloom: { bgTop: "#230f1e", bgBot: "#4b233c", grid: "#693755", border: "#ffa0d2", accent: "#ffe696", danger: "#64a0ff" },
  midnight_city: { bgTop: "#0a0f19", bgBot: "#141e32", grid: "#233250", border: "#3cafff", accent: "#ffd23c", danger: "#ff3c64" },
  solar_flare: { bgTop: "#2d1405", bgBot: "#5f2d0a", grid: "#914b0f", border: "#ff8c1e", accent: "#fff050", danger: "#328cff" },
  electric_storm: { bgTop: "#0f142d", bgBot: "#1e2d5f", grid: "#2d4691", border: "#64c8ff", accent: "#ffff64", danger: "#ff50b4" },
  shadow_realm: { bgTop: "#050508", bgBot: "#0f0f16", grid: "#1c1c26", border: "#787896", accent: "#dcdcff", danger: "#ff3232" },
  quantum_grid: { bgTop: "#0a1e23", bgBot: "#14414b", grid: "#23697d", border: "#32f0ff", accent: "#ffb4ff", danger: "#ff5050" },
  rainbow_nebula: { bgTop: "#1e0a28", bgBot: "#3c1450", grid: "#5a1e78", border: "#ff64ff", accent: "#64ffff", danger: "#ffff64" },
  steampunk_brass: { bgTop: "#23190f", bgBot: "#4b3719", grid: "#735523", border: "#dca03c", accent: "#ffe678", danger: "#508cdc" },
};

const PRESETS = [
  { id: "all_40", label: "All 100+ Flags ∞ Loop", mode: "arena_battle", theme: "cyber_neon", countries: Object.keys(COUNTRIES), title: "WORLD FLAGS TOURNAMENT", subtitle: "WIN = NEXT ROUND!" },
  { id: "india_vs_world", label: "India vs World", mode: "arena_battle", theme: "cyber_neon", countries: ["IN", "US", "JP", "BR", "GB", "FR", "DE", "PK"], title: "INDIA VS WORLD", subtitle: "WHO WILL SURVIVE?" },
  { id: "blade_clash", label: "Spinning Blades", mode: "blade_duel", theme: "magma_pit", countries: ["US", "RU", "CN", "IN", "JP", "KR", "BR", "DE"], title: "BLADE DUEL ARENA", subtitle: "WINNER ADVANCES!" },
  { id: "lava_ring", label: "Lava Ring Survival", mode: "shrinking_ring", theme: "magma_pit", countries: ["FR", "DE", "GB", "IT", "ES", "PT", "NL", "SE"], title: "EURO LAVA SURVIVAL", subtitle: "STAY IN THE CIRCLE!" },
  { id: "gauntlet_escape", label: "Maze Escape Race", mode: "gauntlet_race", theme: "matrix_grid", countries: ["JP", "KR", "IN", "BR", "CA"], title: "ESCAPE THE GAUNTLET", subtitle: "FIRST TO PORTAL WINS!" },
  { id: "titan_boss", label: "Titan Boss Raid", mode: "boss_raid", theme: "gold_championship", countries: ["US", "IN", "PK", "BD", "NP", "LK", "CN", "RU"], title: "GIANT BOSS RAID", subtitle: "CHALLENGERS VS TITAN!" },
  { id: "grow_snowball", label: "Grow & Eat Chaos", mode: "grow_eat", theme: "arctic_ice", countries: ["BR", "AR", "MX", "PT", "ES", "IT", "AU", "NZ"], title: "EAT TO GROW HUGE!", subtitle: "BIGGEST FLAG CRUSHES ALL" }
];

const DEFAULT_META = {
  modes: [
    { id: "arena_battle", name: "Flag Arena Battle" },
    { id: "blade_duel", name: "Spinning Blade Duel" },
    { id: "shrinking_ring", name: "Shrinking Lava Ring" },
    { id: "gauntlet_race", name: "Obstacle Gauntlet Race" },
    { id: "boss_raid", name: "Giant Titan Boss Raid" },
    { id: "grow_eat", name: "Grow & Eat Snowball" }
  ],
  themes: Object.entries(THEMES_JS).map(([id, t]) => ({ id, name: t.name || id })),
  audio_styles: [
    { id: "phonk", name: "Phonk Drive" },
    { id: "mega_bass", name: "Mega 808 Bass Drop" },
    { id: "hyper_trap", name: "Hyper Trap" },
    { id: "epic_bass", name: "Epic Stomp" },
    { id: "arcade", name: "Retro Arcade" },
    { id: "cyberpunk", name: "Cyberpunk Synthwave" },
    { id: "dubstep", name: "Heavy Dubstep Drop" },
    { id: "metal", name: "Heavy Metal Shred" },
    { id: "lofi", name: "Lofi Chill Beats" },
    { id: "orchestral", name: "Cinematic Orchestral War" },
    { id: "techno", name: "Hard Techno Pulse" },
    { id: "drift", name: "Tokyo Drift Beat" },
    { id: "phonk_reverb", name: "Phonk + Slowed Reverb" },
    { id: "edm_bounce", name: "Festival EDM Bounce" },
    { id: "none", name: "SFX Only" }
  ],
  countries: Object.entries(COUNTRIES).map(([code, c]) => ({ code, name: c.name, color: c.color })),
  presets: PRESETS
};

const state = {
  meta: DEFAULT_META,
  config: {
    mode: "arena_battle",
    countries: ["IN", "US", "JP", "BR", "GB", "FR", "DE", "PK"],
    title: "INDIA VS WORLD",
    subtitle: "WIN = NEXT ROUND!",
    theme: "cyber_neon",
    duration: 45,
    fps: 30,
    width: 720,
    height: 1280,
    ball_size: 165,
    gravity: 420,
    speed_mult: 1.0,
    bounciness: 0.96,
    start_hp: 100,
    damage_mult: 1.0,
    shrinking_zone: false,
    powerups: true,
    cartoon_eyes: true,
    trails: true,
    particles: true,
    screen_shake: true,
    damage_popups: true,
    shockwaves: true,
    bass_pulse: true,
    confetti: true,
    tournament_loop: true,
    infinity_loop: true,
    fighters_per_round: 4,
    winner_heal_mode: "full",
    audio_style: "phonk",
    bpm: 150,
    bass_boost: 1.4,
    music_vol: 0.75,
    sfx_vol: 0.85,
    sfx_enabled: true,
    seed: 2026,
    filename: "",
  },
  flagImages: new Map(),
  paused: false,
  playSpeed: 1,
  audioOn: false,
  audioCtx: null,
  lastBeatIndex: -1,
  sim: null,
  renderPolling: null,
  localVideos: [],
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function el(id) {
  return document.getElementById(id);
}

function loadFlagImage(code) {
  const cleanCode = code.toUpperCase();
  if (state.flagImages.has(cleanCode)) return state.flagImages.get(cleanCode);
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = `/api/flags/${cleanCode}.png`;
  img.onerror = () => {
    img.src = `https://flagcdn.com/w320/${cleanCode.toLowerCase()}.png`;
  };
  state.flagImages.set(cleanCode, img);
  return img;
}

function ensureAudioCtx() {
  if (!state.audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) state.audioCtx = new AC();
  }
  if (state.audioCtx && state.audioCtx.state === "suspended") {
    state.audioCtx.resume();
  }
  return state.audioCtx;
}

function playSfx(kind) {
  if (!state.audioOn || !state.config.sfx_enabled || state.config.sfx_vol <= 0.01) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const gain = ctx.createGain();
  gain.connect(ctx.destination);
  const vol = Math.min(0.45, state.config.sfx_vol * 0.25);

  const osc = ctx.createOscillator();
  osc.connect(gain);

  if (kind === "hit") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.08);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.start(now);
    osc.stop(now + 0.09);
  } else if (kind === "blade") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1240, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.1);
    gain.gain.setValueAtTime(vol * 0.7, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.start(now);
    osc.stop(now + 0.11);
  } else if (kind === "orb") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.14);
    gain.gain.setValueAtTime(vol * 0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.start(now);
    osc.stop(now + 0.15);
  } else if (kind === "ko") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.32);
    gain.gain.setValueAtTime(vol * 1.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
    osc.start(now);
    osc.stop(now + 0.34);
  } else if (kind === "win") {
    [523.25, 659.25, 783.99].forEach((freq) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(vol * 0.55, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now);
      o.stop(now + 0.56);
    });
  }
}

function tickLiveMusic(sec) {
  if (!state.audioOn || state.config.audio_style === "none" || state.config.music_vol <= 0.01) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const beatDur = 60 / Math.max(90, state.config.bpm);
  const subStep = Math.floor((sec / beatDur) * 2);
  if (subStep <= state.lastBeatIndex) return;
  state.lastBeatIndex = subStep;

  const now = ctx.currentTime;
  const bassGain = Math.max(0.4, Math.min(2.5, state.config.bass_boost));
  const vol = Math.min(0.55, state.config.music_vol * 0.24 * bassGain);
  const style = state.config.audio_style;

  if (subStep % 2 === 0) {
    const k = subStep / 2;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(style === "mega_bass" ? 115 : style === "hyper_trap" ? 120 : 95, now);
    osc.frequency.exponentialRampToValueAtTime(style === "mega_bass" ? 32 : 36, now + (style === "mega_bass" ? 0.28 : 0.16));
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (style === "mega_bass" ? 0.30 : 0.18));
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);

    const bassNotes = style === "arcade"
      ? [261.6, 329.6, 392.0, 523.3]
      : style === "mega_bass"
      ? [41.2, 41.2, 49.0, 36.7, 41.2, 55.0, 49.0, 36.7]
      : [55.0, 55.0, 65.4, 49.0, 55.0, 73.4, 65.4, 49.0];
    const bo = ctx.createOscillator();
    const bg = ctx.createGain();
    bo.type = style === "arcade" ? "square" : "sawtooth";
    bo.frequency.setValueAtTime(bassNotes[k % bassNotes.length], now);
    bg.gain.setValueAtTime(vol * 0.3, now);
    bg.gain.exponentialRampToValueAtTime(0.001, now + beatDur * 0.78);
    bo.connect(bg);
    bg.connect(ctx.destination);
    bo.start(now);
    bo.stop(now + beatDur * 0.8);
  }
}

function getCountryObj(code) {
  return state.meta?.countries.find((c) => c.code === code) || { code, name: COUNTRIES[code]?.name || code, color: COUNTRIES[code]?.color || "#38bdf8" };
}

function spawnFighter(code, idx, totalN, rng, wins = 0, carryHp = null) {
  const cfg = state.config;
  const cinfo = getCountryObj(code);
  loadFlagImage(code);
  const isBoss = cfg.mode === "boss_raid" && idx === 0;
  const autoScale = totalN <= 6 ? 1.0 : Math.min(1.0, (6.0 / totalN) ** 0.42);
  let diam = cfg.ball_size * autoScale * (isBoss ? 1.42 : cfg.mode === "boss_raid" ? 0.92 : 1.0);
  if (cfg.mode === "gauntlet_race") diam *= 0.72;
  const rad = Math.max(16, diam * 0.5);
  const maxHp = cfg.start_hp * (isBoss ? 3 : 1);

  let hpVal = maxHp;
  if (carryHp !== null) {
    if (cfg.winner_heal_mode === "half") hpVal = Math.min(maxHp, Math.max(maxHp * 0.35, carryHp + maxHp * 0.5));
    else if (cfg.winner_heal_mode === "keep") hpVal = Math.max(maxHp * 0.25, carryHp);
  }

  let fx, fy;
  if (cfg.mode === "gauntlet_race") {
    fx = ARENA_L + 70 + idx * ((ARENA_R - ARENA_L - 140) / Math.max(1, totalN - 1));
    fy = ARENA_T + rad + 20;
  } else {
    const ang = idx * ((Math.PI * 2) / Math.max(1, totalN)) + (rng() - 0.5) * 0.45;
    const dist = 70 + rng() * 110;
    fx = Math.max(ARENA_L + rad + 12, Math.min(ARENA_R - rad - 12, ARENA_CX + Math.cos(ang) * dist));
    fy = Math.max(ARENA_T + rad + 20, Math.min(ARENA_B - rad - 20, ARENA_CY + Math.sin(ang) * dist));
  }
  const spd = (220 + rng() * 110) * cfg.speed_mult;
  const vang = rng() * Math.PI * 2;
  return {
    code,
    name: cinfo.name,
    color: cinfo.color,
    x: fx,
    y: fy,
    vx: Math.cos(vang) * spd,
    vy: Math.sin(vang) * spd,
    radius: rad,
    mass: (rad / 60) ** 2,
    hp: hpVal,
    maxHp,
    alive: true,
    isBoss,
    wins,
    bladeAngle: rng() * Math.PI * 2,
    rageTimer: 0,
    speedTimer: 0,
    flash: 0,
    cooldown: 0,
    kills: 0,
    dmgDealt: 0,
    trail: [],
  };
}

function initSimulation() {
  const cfg = state.config;
  const rng = mulberry32(cfg.seed || 2026);
  const codes = cfg.countries.length >= 2 ? [...cfg.countries] : ["IN", "US"];
  const perRound = Math.max(2, Math.min(12, cfg.fighters_per_round));

  let firstBatch;
  let challengerQueue = [];
  if (cfg.tournament_loop) {
    firstBatch = codes.slice(0, perRound);
    challengerQueue = codes.slice(perRound);
  } else {
    firstBatch = codes;
  }

  const fighters = firstBatch.map((code, idx) => spawnFighter(code, idx, firstBatch.length, rng, 0, null));

  const bumpers = [];
  const bars = [];
  if (cfg.mode === "gauntlet_race") {
    for (let row = 0; row < 3; row++) {
      const by = ARENA_T + (row + 1) * (ARENA_B - ARENA_T) * 0.22;
      const cols = row % 2 === 0 ? 4 : 3;
      for (let col = 0; col < cols; col++) {
        const bx = ARENA_L + (col + 0.8 + (row % 2 === 1 ? 0.4 : 0)) * (ARENA_R - ARENA_L) / (cols + 0.6);
        bumpers.push({ x: bx, y: by, r: 24 });
      }
    }
    bars.push(
      { cx: ARENA_CX - 120, cy: ARENA_T + 280, len: 115, ang: 0, spd: 2.1 },
      { cx: ARENA_CX + 120, cy: ARENA_T + 520, len: 125, ang: 1.2, spd: -2.4 },
      { cx: ARENA_CX, cy: ARENA_T + 740, len: 140, ang: 0.5, spd: 2.8 }
    );
  }

  state.sim = {
    rng,
    allCodes: codes,
    challengerQueue,
    perRound,
    roundNum: 1,
    roundStartSec: 0,
    roundPauseUntil: 1.5,
    winTime: null,
    grandChampion: null,
    winStreaks: {},
    sec: 0,
    fighters,
    bumpers,
    bars,
    orbs: [],
    particles: [],
    shockwaves: [],
    confetti: [],
    popups: [],
    orbTimer: 1.6,
    shake: 0,
    winner: null,
    lastHitSfx: -1,
    telemetryTick: 0,
  };
  state.lastBeatIndex = -1;
  updateTelemetryUI();
}

function stepSim(dt) {
  const sim = state.sim;
  const cfg = state.config;
  if (!sim) return;

  sim.sec += dt;
  const sec = sim.sec;
  tickLiveMusic(sec);

  const alive = sim.fighters.filter((f) => f.alive);
  const roundElapsed = Math.max(0, sec - sim.roundStartSec);
  const ringActive = (cfg.mode === "shrinking_ring" || cfg.shrinking_zone) && cfg.mode !== "gauntlet_race";
  const maxRingR = Math.min((ARENA_R - ARENA_L) * 0.49, (ARENA_B - ARENA_T) * 0.49);
  const ringProg = Math.max(0, Math.min(1, (roundElapsed - 1.5) / 14));
  const ringR = maxRingR - (maxRingR - 95) * ringProg;
  const finishY = ARENA_B - 48;
  const suddenDeath = roundElapsed > 11;
  const dmgRamp = (suddenDeath ? 1.85 : 1.0) * cfg.damage_mult;

  if (sec >= sim.roundPauseUntil && !sim.winner && !sim.grandChampion && (cfg.powerups || cfg.mode === "grow_eat")) {
    sim.orbTimer -= dt;
    const maxOrbs = cfg.mode === "grow_eat" ? 6 : 3;
    if (sim.orbTimer <= 0 && sim.orbs.length < maxOrbs) {
      sim.orbTimer = cfg.mode === "grow_eat" ? 1.1 : 2.8;
      const kinds = ["heal", "rage", "speed"];
      sim.orbs.push({
        x: ARENA_L + 55 + sim.rng() * (ARENA_R - ARENA_L - 110),
        y: ARENA_T + 65 + sim.rng() * (ARENA_B - ARENA_T - 130),
        r: 16,
        kind: cfg.mode === "grow_eat" ? "grow" : kinds[Math.floor(sim.rng() * kinds.length)],
      });
    }
  }

  if (sec >= sim.roundPauseUntil && !sim.winner && !sim.grandChampion) {
    for (const f of alive) {
      f.flash = Math.max(0, f.flash - dt * 5);
      f.cooldown = Math.max(0, f.cooldown - dt);
      f.rageTimer = Math.max(0, f.rageTimer - dt);
      f.speedTimer = Math.max(0, f.speedTimer - dt);
      f.bladeAngle += 5.5 * dt;

      const spdBoost = f.speedTimer > 0 ? 1.38 : 1.0;
      const gVal = cfg.gravity * (cfg.mode === "gauntlet_race" ? 1.25 : 1.0);
      f.vy += gVal * dt;
      f.x += f.vx * spdBoost * dt;
      f.y += f.vy * spdBoost * dt;

      const curSpd = Math.hypot(f.vx, f.vy);
      const minSpd = 175 * cfg.speed_mult;
      const maxSpd = 580 * cfg.speed_mult;
      if (curSpd > 0.01 && curSpd < minSpd) {
        const s = minSpd / curSpd;
        f.vx *= s;
        f.vy *= s;
      } else if (curSpd > maxSpd) {
        const s = maxSpd / curSpd;
        f.vx *= s;
        f.vy *= s;
      }

      if (f.x - f.radius < ARENA_L + 4) {
        f.x = ARENA_L + 4 + f.radius;
        f.vx = Math.abs(f.vx) * cfg.bounciness;
      } else if (f.x + f.radius > ARENA_R - 4) {
        f.x = ARENA_R - 4 - f.radius;
        f.vx = -Math.abs(f.vx) * cfg.bounciness;
      }

      if (f.y - f.radius < ARENA_T + 4) {
        f.y = ARENA_T + 4 + f.radius;
        f.vy = Math.abs(f.vy) * cfg.bounciness;
      } else if (f.y + f.radius > ARENA_B - 4) {
        f.y = ARENA_B - 4 - f.radius;
        f.vy = -Math.max(180, Math.abs(f.vy) * cfg.bounciness);
      }

      if (cfg.trails) {
        f.trail.push({ x: f.x, y: f.y });
        if (f.trail.length > 10) f.trail.shift();
      }

      if (ringActive) {
        const dCenter = Math.hypot(f.x - ARENA_CX, f.y - ARENA_CY);
        if (dCenter + f.radius * 0.35 > ringR) {
          f.hp = Math.max(0, f.hp - 20 * dmgRamp * dt);
        }
      }

      if (cfg.mode === "gauntlet_race") {
        for (const bmp of sim.bumpers) {
          const dx = f.x - bmp.x;
          const dy = f.y - bmp.y;
          const dist = Math.hypot(dx, dy);
          const md = f.radius + bmp.r;
          if (dist > 0.01 && dist < md) {
            const nx = dx / dist;
            const ny = dy / dist;
            f.x = bmp.x + nx * md;
            f.y = bmp.y + ny * md;
            const dot = f.vx * nx + f.vy * ny;
            if (dot < 0) {
              f.vx -= 2.05 * dot * nx;
              f.vy -= 2.05 * dot * ny;
            }
          }
        }
        if (f.y + f.radius >= finishY && !sim.winner) {
          sim.winner = f;
        }
      }
    }

    if (cfg.mode === "gauntlet_race") {
      for (const bar of sim.bars) {
        bar.ang += bar.spd * dt;
        const x1 = bar.cx - Math.cos(bar.ang) * bar.len;
        const y1 = bar.cy - Math.sin(bar.ang) * bar.len;
        const x2 = bar.cx + Math.cos(bar.ang) * bar.len;
        const y2 = bar.cy + Math.sin(bar.ang) * bar.len;
        const abx = x2 - x1;
        const aby = y2 - y1;
        const abLen2 = abx * abx + aby * aby + 1e-6;
        for (const f of alive) {
          const tProj = Math.max(0, Math.min(1, ((f.x - x1) * abx + (f.y - y1) * aby) / abLen2));
          const px = x1 + tProj * abx;
          const py = y1 + tProj * aby;
          const dx = f.x - px;
          const dy = f.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.01 && dist < f.radius + 8) {
            const nx = dx / dist;
            const ny = dy / dist;
            f.x = px + nx * (f.radius + 8);
            f.y = py + ny * (f.radius + 8);
            const dot = f.vx * nx + f.vy * ny;
            if (dot < 0) {
              f.vx -= 1.9 * dot * nx;
              f.vy -= 1.9 * dot * ny;
            }
          }
        }
      }
    }

    sim.orbs = sim.orbs.filter((orb) => {
      for (const f of alive) {
        if (Math.hypot(f.x - orb.x, f.y - orb.y) < f.radius + orb.r) {
          playSfx("orb");
          let lbl = "+25 HP";
          let pcol = "#4ade80";
          if (orb.kind === "heal") {
            f.hp = Math.min(f.maxHp, f.hp + 25);
          } else if (orb.kind === "rage") {
            f.rageTimer = 5;
            lbl = "RAGE 2X!";
            pcol = "#fb7185";
          } else if (orb.kind === "speed") {
            f.speedTimer = 5;
            lbl = "TURBO!";
            pcol = "#fde047";
          } else {
            f.radius = Math.min(145, f.radius + 6.5);
            f.mass = (f.radius / 60) ** 2;
            f.hp = Math.min(f.maxHp * 1.4, f.hp + 12);
            lbl = "+SIZE!";
            pcol = "#5eead4";
          }
          if (cfg.damage_popups) {
            sim.popups.push({ x: f.x, y: f.y - f.radius, text: lbl, color: pcol, life: 0.75 });
          }
          return false;
        }
      }
      return true;
    });

    for (let i = 0; i < alive.length; i++) {
      for (let j = i + 1; j < alive.length; j++) {
        const a = alive[i];
        const b = alive[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minDist = a.radius + b.radius;
        if (dist > 0.001 && dist < minDist) {
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = (minDist - dist) * 0.5;
          a.x -= nx * overlap;
          a.y -= ny * overlap;
          b.x += nx * overlap;
          b.y += ny * overlap;

          const velN = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (velN < 0) {
            const invA = 1 / a.mass;
            const invB = 1 / b.mass;
            const jImp = (-(1 + Math.min(1.08, cfg.bounciness)) * velN) / (invA + invB);
            a.vx -= jImp * invA * nx;
            a.vy -= jImp * invA * ny;
            b.vx += jImp * invB * nx;
            b.vy += jImp * invB * ny;

            if (cfg.mode !== "gauntlet_race" && (a.cooldown <= 0 || b.cooldown <= 0)) {
              let dmgA = (5 + sim.rng() * 6) * dmgRamp * (b.rageTimer > 0 ? 1.8 : 1);
              let dmgB = (5 + sim.rng() * 6) * dmgRamp * (a.rageTimer > 0 ? 1.8 : 1);
              if (cfg.mode === "grow_eat") {
                dmgA *= Math.max(0.6, b.radius / Math.max(1, a.radius));
                dmgB *= Math.max(0.6, a.radius / Math.max(1, b.radius));
              }
              if (cfg.mode === "blade_duel") {
                dmgA *= 1.35;
                dmgB *= 1.35;
              }
              a.hp = Math.max(0, a.hp - dmgA);
              b.hp = Math.max(0, b.hp - dmgB);
              a.dmgDealt += dmgB;
              b.dmgDealt += dmgA;
              a.flash = 1;
              b.flash = 1;
              a.cooldown = 0.14;
              b.cooldown = 0.14;
              if (cfg.screen_shake) sim.shake = Math.max(sim.shake, 5);
              if (sec - sim.lastHitSfx > 0.08) {
                playSfx(cfg.mode === "blade_duel" ? "blade" : "hit");
                sim.lastHitSfx = sec;
              }
              const mx = (a.x + b.x) * 0.5;
              const my = (a.y + b.y) * 0.5;
              if (cfg.shockwaves) {
                sim.shockwaves.push({ x: mx, y: my, r: 12, maxR: 92, life: 0.28, color: "#fde047" });
              }
              if (cfg.damage_popups) {
                sim.popups.push({ x: a.x, y: a.y - a.radius, text: `-${Math.round(dmgA)}`, color: "#fb7185", life: 0.55 });
                sim.popups.push({ x: b.x, y: b.y - b.radius, text: `-${Math.round(dmgB)}`, color: "#fb7185", life: 0.55 });
              }
              if (cfg.particles) {
                for (let k = 0; k < 10; k++) {
                  const ang = sim.rng() * Math.PI * 2;
                  const sp = 100 + sim.rng() * 200;
                  sim.particles.push({ x: mx, y: my, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0.35, color: "#fde047", r: 4 });
                }
              }
              if (a.hp <= 0) b.kills += 1;
              if (b.hp <= 0) a.kills += 1;
            }
          }
        }
      }
    }

    if (cfg.mode === "blade_duel") {
      for (const att of alive) {
        const bx = att.x + Math.cos(att.bladeAngle) * (att.radius + 26);
        const by = att.y + Math.sin(att.bladeAngle) * (att.radius + 26);
        for (const tgt of alive) {
          if (tgt === att || tgt.cooldown > 0) continue;
          if (Math.hypot(tgt.x - bx, tgt.y - by) < tgt.radius + 16) {
            const bdmg = (8 + sim.rng() * 7) * dmgRamp * (att.rageTimer > 0 ? 1.8 : 1);
            tgt.hp = Math.max(0, tgt.hp - bdmg);
            att.dmgDealt += bdmg;
            tgt.flash = 1;
            tgt.cooldown = 0.22;
            if (tgt.hp <= 0) att.kills += 1;
            if (sec - sim.lastHitSfx > 0.07) {
              playSfx("blade");
              sim.lastHitSfx = sec;
            }
            if (cfg.damage_popups) {
              sim.popups.push({ x: tgt.x, y: tgt.y - tgt.radius, text: `SAW -${Math.round(bdmg)}`, color: "#f87171", life: 0.6 });
            }
          }
        }
      }
    }

    for (const f of alive) {
      if (f.hp <= 0) {
        f.alive = false;
        playSfx("ko");
        if (cfg.screen_shake) sim.shake = Math.max(sim.shake, 12);
        if (cfg.shockwaves) {
          sim.shockwaves.push({ x: f.x, y: f.y, r: 18, maxR: 165, life: 0.42, color: f.color });
        }
        if (cfg.particles) {
          for (let k = 0; k < 26; k++) {
            const ang = sim.rng() * Math.PI * 2;
            const sp = 120 + sim.rng() * 320;
            sim.particles.push({ x: f.x, y: f.y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 0.65, color: f.color, r: 5 });
          }
        }
        if (cfg.damage_popups) {
          sim.popups.push({ x: f.x, y: f.y, text: "K.O.!", color: "#ef4444", life: 0.9 });
        }
      }
    }
  }

  const nowAlive = sim.fighters.filter((f) => f.alive);
  if (!sim.winner && !sim.grandChampion) {
    if (nowAlive.length === 1) {
      sim.winner = nowAlive[0];
    } else if (nowAlive.length === 0) {
      sim.winner = sim.fighters.slice().sort((a, b) => b.dmgDealt - a.dmgDealt)[0];
      sim.winner.alive = true;
      sim.winner.hp = Math.max(1, sim.winner.hp);
    } else if (roundElapsed >= 20) {
      sim.winner = cfg.mode === "gauntlet_race"
        ? nowAlive.slice().sort((a, b) => b.y - a.y)[0]
        : nowAlive.slice().sort((a, b) => b.hp - a.hp)[0];
    }

    if (sim.winner) {
      sim.winTime = sec;
      sim.winner.wins += 1;
      sim.winStreaks[sim.winner.code] = (sim.winStreaks[sim.winner.code] || 0) + 1;
      playSfx("win");
      if (cfg.confetti) {
        for (let k = 0; k < 38; k++) {
          sim.confetti.push({
            x: ARENA_L + 30 + sim.rng() * (ARENA_R - ARENA_L - 60),
            y: ARENA_T + 20 + sim.rng() * 100,
            vx: (sim.rng() - 0.5) * 220,
            vy: 90 + sim.rng() * 170,
            life: 1.4,
            color: `hsl(${Math.floor(sim.rng() * 360)}, 90%, 62%)`,
          });
        }
      }
      updateTelemetryUI();
    }
  }

  // Win -> Next Round Loop!
  if (sim.winner && !sim.grandChampion) {
    if (cfg.tournament_loop) {
      if (sec - sim.winTime >= 1.25) {
        const hasMore = sim.challengerQueue.length > 0;
        if (hasMore || cfg.infinity_loop) {
          sim.roundNum += 1;
          sim.roundStartSec = sec;
          sim.roundPauseUntil = sec + 0.9;
          sim.orbs = [];
          let nextChallengers;
          if (hasMore) {
            const takeN = Math.min(sim.perRound - 1, sim.challengerQueue.length);
            nextChallengers = sim.challengerQueue.slice(0, takeN);
            sim.challengerQueue = sim.challengerQueue.slice(takeN);
            if (cfg.infinity_loop && sim.challengerQueue.length === 0) {
              const pool = sim.allCodes.filter((c) => c !== sim.winner.code && !nextChallengers.includes(c));
              for (let i = pool.length - 1; i > 0; i--) {
                const j = Math.floor(sim.rng() * (i + 1));
                [pool[i], pool[j]] = [pool[j], pool[i]];
              }
              sim.challengerQueue.push(...pool);
            }
          } else {
            const others = sim.allCodes.filter((c) => c !== sim.winner.code);
            for (let i = others.length - 1; i > 0; i--) {
              const j = Math.floor(sim.rng() * (i + 1));
              [others[i], others[j]] = [others[j], others[i]];
            }
            nextChallengers = others.slice(0, sim.perRound - 1);
          }

          const batch = [sim.winner.code, ...nextChallengers];
          sim.fighters = batch.map((code, idx) =>
            spawnFighter(code, idx, batch.length, sim.rng, sim.winStreaks[code] || 0, idx === 0 ? sim.winner.hp : null)
          );
          sim.winner = null;
          sim.winTime = null;
          updateTelemetryUI();
        } else {
          sim.grandChampion = sim.winner;
        }
      }
    } else if (cfg.infinity_loop && sec - sim.winTime >= 2.4) {
      initSimulation();
      return;
    }
  } else if (sim.grandChampion && cfg.infinity_loop && sec - sim.winTime >= 2.8) {
    initSimulation();
    return;
  }

  sim.particles = sim.particles.filter((p) => {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    return p.life > 0;
  });
  sim.shockwaves = sim.shockwaves.filter((sw) => {
    sw.life -= dt;
    return sw.life > 0;
  });
  sim.confetti = sim.confetti.filter((cf) => {
    cf.x += cf.vx * dt;
    cf.y += cf.vy * dt;
    cf.life -= dt;
    return cf.life > 0;
  });
  sim.popups = sim.popups.filter((p) => {
    p.y -= 55 * dt;
    p.life -= dt;
    return p.life > 0;
  });
  sim.shake *= 0.78;

  sim.telemetryTick += dt;
  if (sim.telemetryTick >= 0.14) {
    sim.telemetryTick = 0;
    updateTelemetryUI();
  }
}

function drawCanvas() {
  const canvas = el("preview-canvas");
  const ctx = canvas.getContext("2d");
  const sim = state.sim;
  const cfg = state.config;
  const th = THEMES_JS[cfg.theme] || THEMES_JS.cyber_neon;
  if (!sim) return;

  ctx.save();
  if (cfg.screen_shake && sim.shake > 0.5) {
    ctx.translate((Math.random() - 0.5) * sim.shake * 2, (Math.random() - 0.5) * sim.shake * 2);
  }

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, th.bgTop);
  grad.addColorStop(1, th.bgBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = th.grid;
  ctx.lineWidth = 1;
  for (let x = ARENA_L; x <= ARENA_R; x += 60) {
    ctx.beginPath();
    ctx.moveTo(x, ARENA_T);
    ctx.lineTo(x, ARENA_B);
    ctx.stroke();
  }
  for (let y = ARENA_T; y <= ARENA_B; y += 60) {
    ctx.beginPath();
    ctx.moveTo(ARENA_L, y);
    ctx.lineTo(ARENA_R, y);
    ctx.stroke();
  }

  const beatSec = 60 / Math.max(80, cfg.bpm);
  const beatPhase = (sim.sec % beatSec) / beatSec;
  const pulse = Math.max(0, 1 - beatPhase * 3.8);
  const pulsing = cfg.bass_pulse && cfg.audio_style !== "none" && pulse > 0.05;
  ctx.strokeStyle = pulsing ? th.accent : th.border;
  ctx.lineWidth = pulsing ? 3 + 7 * pulse * Math.min(1.8, cfg.bass_boost) : 3;
  ctx.strokeRect(ARENA_L, ARENA_T, ARENA_R - ARENA_L, ARENA_B - ARENA_T);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "900 40px system-ui, sans-serif";
  ctx.lineWidth = 7;
  ctx.strokeStyle = "#000000";
  ctx.strokeText((cfg.title || "VIRAL BATTLE").toUpperCase(), W / 2, 62);
  ctx.fillStyle = "#ffffff";
  ctx.fillText((cfg.title || "VIRAL BATTLE").toUpperCase(), W / 2, 62);

  ctx.font = "800 26px system-ui, sans-serif";
  ctx.lineWidth = 5;
  ctx.strokeText((cfg.subtitle || "").toUpperCase(), W / 2, 120);
  ctx.fillStyle = th.accent;
  ctx.fillText((cfg.subtitle || "").toUpperCase(), W / 2, 120);

  const ringActive = (cfg.mode === "shrinking_ring" || cfg.shrinking_zone) && cfg.mode !== "gauntlet_race";
  if (ringActive) {
    const roundElapsed = Math.max(0, sim.sec - sim.roundStartSec);
    const maxRingR = Math.min((ARENA_R - ARENA_L) * 0.49, (ARENA_B - ARENA_T) * 0.49);
    const ringProg = Math.max(0, Math.min(1, (roundElapsed - 1.5) / 14));
    const ringR = maxRingR - (maxRingR - 95) * ringProg;
    ctx.strokeStyle = th.danger;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(ARENA_CX, ARENA_CY, ringR, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (cfg.mode === "gauntlet_race") {
    const finishY = ARENA_B - 48;
    ctx.fillStyle = "#22c55e";
    ctx.fillRect(ARENA_L + 10, finishY, ARENA_R - ARENA_L - 20, 40);
    ctx.font = "800 22px system-ui, sans-serif";
    ctx.fillStyle = "#06140a";
    ctx.fillText("FINISH PORTAL", W / 2, finishY + 21);

    for (const bmp of sim.bumpers) {
      ctx.fillStyle = th.accent;
      ctx.beginPath();
      ctx.arc(bmp.x, bmp.y, bmp.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    for (const bar of sim.bars) {
      const x1 = bar.cx - Math.cos(bar.ang) * bar.len;
      const y1 = bar.cy - Math.sin(bar.ang) * bar.len;
      const x2 = bar.cx + Math.cos(bar.ang) * bar.len;
      const y2 = bar.cy + Math.sin(bar.ang) * bar.len;
      ctx.strokeStyle = th.danger;
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  }

  for (const orb of sim.orbs) {
    ctx.fillStyle = orb.kind === "heal" ? "#4ade80" : orb.kind === "rage" ? "#fb7185" : orb.kind === "speed" ? "#fde047" : "#5eead4";
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  for (const sw of sim.shockwaves) {
    const prog = Math.max(0, Math.min(1, 1 - sw.life / 0.42));
    const curR = sw.r + (sw.maxR - sw.r) * prog;
    ctx.strokeStyle = sw.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(sw.x, sw.y, curR, 0, Math.PI * 2);
    ctx.stroke();
  }

  const alive = sim.fighters.filter((f) => f.alive);
  for (const f of alive) {
    if (cfg.trails && f.trail.length > 2) {
      f.trail.forEach((pt, idx) => {
        ctx.fillStyle = f.color + "55";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, f.radius * 0.32 * ((idx + 1) / f.trail.length), 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    const img = state.flagImages.get(f.code);
    if (img && img.complete && img.naturalWidth > 0) {
      const scale = Math.max((f.radius * 2) / img.naturalWidth, (f.radius * 2) / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      ctx.drawImage(img, f.x - dw / 2, f.y - dh / 2, dw, dh);
    } else {
      ctx.fillStyle = f.color;
      ctx.fillRect(f.x - f.radius, f.y - f.radius, f.radius * 2, f.radius * 2);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 20px system-ui";
      ctx.fillText(f.code, f.x, f.y);
    }
    ctx.restore();

    ctx.strokeStyle = f.isBoss ? "#ffd03c" : f.flash > 0.15 ? "#ffffff" : "#0e0e18";
    ctx.lineWidth = f.isBoss ? 6 : 4;
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
    ctx.stroke();

    if (cfg.cartoon_eyes) {
      const ey = f.y - f.radius * 0.14;
      [-0.26, 0.26].forEach((ox) => {
        const ex = f.x + f.radius * ox;
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(ex, ey, f.radius * 0.13, f.radius * 0.18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(ex, ey, f.radius * 0.07, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    if (cfg.mode === "blade_duel") {
      const bx = f.x + Math.cos(f.bladeAngle) * (f.radius + 24);
      const by = f.y + Math.sin(f.bladeAngle) * (f.radius + 24);
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(f.x, f.y);
      ctx.lineTo(bx, by);
      ctx.stroke();
      ctx.fillStyle = "#e2e8f0";
      ctx.strokeStyle = "#ef4444";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(bx, by, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.font = "800 19px system-ui, sans-serif";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#000000";
    const ly = Math.min(ARENA_B - 20, f.y + f.radius + 18);
    const lbl = f.wins > 0 ? `${f.name.toUpperCase()} (${f.wins}W)` : f.name.toUpperCase();
    ctx.strokeText(lbl, f.x, ly);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(lbl, f.x, ly);

    if (cfg.mode !== "gauntlet_race") {
      const bw = 124;
      const bx0 = Math.max(ARENA_L + 6, Math.min(ARENA_R - bw - 6, f.x - bw / 2));
      const by0 = Math.max(ARENA_T + 6, f.y - f.radius - 18);
      const frac = Math.max(0, Math.min(1, f.hp / f.maxHp));
      ctx.fillStyle = "#272736";
      ctx.fillRect(bx0, by0, bw, 10);
      ctx.fillStyle = frac > 0.45 ? "#22c55e" : frac > 0.22 ? "#f59e0b" : "#ef4444";
      ctx.fillRect(bx0, by0, bw * frac, 10);
    }
  }

  for (const p of sim.particles) {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const cf of sim.confetti) {
    ctx.fillStyle = cf.color;
    ctx.fillRect(cf.x, cf.y, 8, 8);
  }

  for (const pop of sim.popups) {
    ctx.font = "900 22px system-ui, sans-serif";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#000000";
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, pop.y);
  }

  let bannerText = `ROUND ${sim.roundNum} | ${cfg.infinity_loop ? "∞ LOOP" : `Q:${sim.challengerQueue.length}`} | ${String(Math.floor(sim.sec)).padStart(2, "0")}s`;
  let bannerColor = "#ffffff";
  if (sim.sec < 1.5) {
    bannerText = sim.sec < 1.1 ? "3... 2... 1..." : "ROUND 1 FIGHT!";
    bannerColor = "#38bdf8";
  } else if (sim.grandChampion) {
    bannerText = `CHAMPION: ${sim.grandChampion.name.toUpperCase()}!`;
    bannerColor = "#4ade80";
  } else if (sim.winner) {
    bannerText = cfg.tournament_loop ? `${sim.winner.name.toUpperCase()} -> NEXT ROUND!` : `${sim.winner.name.toUpperCase()} WINS!`;
    bannerColor = "#4ade80";
  } else if (sim.sec < sim.roundPauseUntil) {
    bannerText = `ROUND ${sim.roundNum} | FIGHT!`;
    bannerColor = "#38bdf8";
  } else if (sim.sec - sim.roundStartSec > 11 && cfg.mode !== "gauntlet_race") {
    bannerText = `R${sim.roundNum} SUDDEN DEATH! | ${String(Math.floor(sim.sec)).padStart(2, "0")}s`;
    bannerColor = "#fb7185";
  }

  ctx.font = "900 32px system-ui, sans-serif";
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#000000";
  ctx.strokeText(bannerText, W / 2, 195);
  ctx.fillStyle = bannerColor;
  ctx.fillText(bannerText, W / 2, 195);

  ctx.restore();

  el("hud-phase").textContent = sim.grandChampion ? "CHAMPION" : sim.winner ? "NEXT ROUND" : `ROUND ${sim.roundNum}`;
  el("hud-timer").textContent = `${String(Math.floor(sim.sec)).padStart(2, "0")}s • ${cfg.infinity_loop ? "∞ LOOP" : `${cfg.duration}s`}`;
}

function updateTelemetryUI() {
  const list = el("telemetry-list");
  if (!state.sim || !list) return;
  list.innerHTML = "";
  for (const f of state.sim.fighters) {
    const isWin = state.sim.winner === f || state.sim.grandChampion === f;
    const row = document.createElement("div");
    row.className = `telemetry-row${f.alive ? "" : " dead"}`;
    const pct = Math.max(0, Math.min(100, Math.round((f.hp / f.maxHp) * 100)));
    const statusTxt = isWin ? "WIN!" : f.alive ? `${Math.ceil(f.hp)} HP` : "K.O.";
    const streak = f.wins > 0 ? ` • ${f.wins}W` : "";
    row.innerHTML = `
      <img src="/api/flags/${f.code}.png" onerror="this.src='https://flagcdn.com/w320/${f.code.toLowerCase()}.png'" alt="${f.code}">
      <div class="telemetry-meta">
        <div class="telemetry-name">
          <span>${f.name}${f.isBoss ? " (BOSS)" : ""}${streak}</span>
          <span>${statusTxt}</span>
        </div>
        <div class="hp-track"><div class="hp-fill" style="width:${pct}%"></div></div>
      </div>
      <span>${f.kills} KO</span>
    `;
    list.appendChild(row);
  }
}

function renderModeButtons() {
  const grid = el("mode-grid");
  if (!grid || !state.meta) return;
  grid.innerHTML = "";
  for (const m of state.meta.modes) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `mode-btn${state.config.mode === m.id ? " active" : ""}`;
    btn.textContent = m.name;
    btn.addEventListener("click", () => {
      state.config.mode = m.id;
      renderModeButtons();
      initSimulation();
    });
    grid.appendChild(btn);
  }
}

function renderCountryControls() {
  const roster = el("selected-roster");
  const grid = el("country-grid");
  if (!roster || !grid || !state.meta) return;
  const query = el("country-search").value.trim().toLowerCase();

  el("selected-count").textContent = String(state.config.countries.length);
  roster.innerHTML = "";
  state.config.countries.forEach((code) => {
    const c = getCountryObj(code);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "roster-chip";
    chip.title = "Click to remove";
    chip.innerHTML = `<img src="/api/flags/${code}.png" onerror="this.src='https://flagcdn.com/w320/${code.toLowerCase()}.png'" alt="${code}"><span>${c.name}</span><span aria-hidden="true">×</span>`;
    chip.addEventListener("click", () => {
      if (state.config.countries.length <= 2) return;
      state.config.countries = state.config.countries.filter((x) => x !== code);
      renderCountryControls();
      initSimulation();
    });
    roster.appendChild(chip);
  });

  grid.innerHTML = "";
  state.meta.countries
    .filter((c) => !query || c.name.toLowerCase().includes(query) || c.code.toLowerCase().includes(query))
    .forEach((c) => {
      const sel = state.config.countries.includes(c.code);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `country-chip${sel ? " selected" : ""}`;
      btn.innerHTML = `<img src="/api/flags/${c.code}.png" onerror="this.src='https://flagcdn.com/w320/${c.code.toLowerCase()}.png'" alt="${c.code}"><span>${c.name}</span>`;
      btn.addEventListener("click", () => {
        if (sel) {
          if (state.config.countries.length <= 2) return;
          state.config.countries = state.config.countries.filter((x) => x !== c.code);
        } else {
          state.config.countries.push(c.code);
        }
        renderCountryControls();
        initSimulation();
      });
      grid.appendChild(btn);
    });
}

function syncFormFromConfig() {
  el("input-title").value = state.config.title;
  el("input-subtitle").value = state.config.subtitle;
  if (el("ctrl-theme")) el("ctrl-theme").value = state.config.theme;
  if (el("ctrl-audio_style")) el("ctrl-audio_style").value = state.config.audio_style;
  if (el("ctrl-winner_heal_mode")) el("ctrl-winner_heal_mode").value = state.config.winner_heal_mode;
  if (el("ctrl-seed")) el("ctrl-seed").value = String(state.config.seed);

  const sliders = [
    ["fighters_per_round", (v) => `${v}`],
    ["ball_size", (v) => `${v}px`],
    ["gravity", (v) => `${v}`],
    ["speed_mult", (v) => `${Number(v).toFixed(2)}x`],
    ["bounciness", (v) => `${Number(v).toFixed(2)}`],
    ["start_hp", (v) => `${v}`],
    ["damage_mult", (v) => `${Number(v).toFixed(2)}x`],
    ["bpm", (v) => `${v} BPM`],
    ["bass_boost", (v) => `${Math.round(v * 100)}%`],
    ["music_vol", (v) => `${Math.round(v * 100)}%`],
    ["sfx_vol", (v) => `${Math.round(v * 100)}%`],
    ["duration", (v) => `${v}s`],
  ];
  for (const [key, fmt] of sliders) {
    if (el(`ctrl-${key}`)) {
      el(`ctrl-${key}`).value = String(state.config[key]);
      if (el(`val-${key}`)) el(`val-${key}`).textContent = fmt(state.config[key]);
    }
  }

  [
    "tournament_loop", "infinity_loop", "shrinking_zone", "powerups",
    "cartoon_eyes", "trails", "particles", "screen_shake", "damage_popups",
    "shockwaves", "bass_pulse", "confetti", "sfx_enabled",
  ].forEach((k) => {
    if (el(`ctrl-${k}`)) el(`ctrl-${k}`).checked = Boolean(state.config[k]);
  });

  renderModeButtons();
  renderCountryControls();
}

function bindControls() {
  if (el("input-title")) el("input-title").addEventListener("input", (e) => { state.config.title = e.target.value; });
  if (el("input-subtitle")) el("input-subtitle").addEventListener("input", (e) => { state.config.subtitle = e.target.value; });
  if (el("country-search")) el("country-search").addEventListener("input", renderCountryControls);

  if (el("ctrl-theme")) el("ctrl-theme").addEventListener("change", (e) => { state.config.theme = e.target.value; });
  if (el("ctrl-audio_style")) el("ctrl-audio_style").addEventListener("change", (e) => { state.config.audio_style = e.target.value; });
  if (el("ctrl-winner_heal_mode")) el("ctrl-winner_heal_mode").addEventListener("change", (e) => { state.config.winner_heal_mode = e.target.value; });
  if (el("ctrl-seed")) {
    el("ctrl-seed").addEventListener("change", (e) => {
      state.config.seed = Math.max(1, Number(e.target.value) || 2026);
      initSimulation();
    });
  }
  if (el("btn-reroll-seed")) {
    el("btn-reroll-seed").addEventListener("click", () => {
      state.config.seed = Math.floor(1000 + Math.random() * 90000);
      if (el("ctrl-seed")) el("ctrl-seed").value = String(state.config.seed);
      initSimulation();
    });
  }

  if (el("btn-all-40")) {
    el("btn-all-40").addEventListener("click", () => {
      state.config.countries = state.meta.countries.map((c) => c.code);
      state.config.tournament_loop = true;
      state.config.infinity_loop = true;
      syncFormFromConfig();
      initSimulation();
    });
  }

  if (el("btn-top-16")) {
    el("btn-top-16").addEventListener("click", () => {
      state.config.countries = state.meta.countries.slice(0, 16).map((c) => c.code);
      state.config.tournament_loop = true;
      syncFormFromConfig();
      initSimulation();
    });
  }

  if (el("btn-random-4")) {
    el("btn-random-4").addEventListener("click", () => {
      state.config.countries = [...state.meta.countries].sort(() => Math.random() - 0.5).slice(0, 4).map((c) => c.code);
      renderCountryControls();
      initSimulation();
    });
  }

  if (el("btn-clear-fighters")) {
    el("btn-clear-fighters").addEventListener("click", () => {
      state.config.countries = ["IN", "US", "JP", "BR"];
      renderCountryControls();
      initSimulation();
    });
  }

  if (el("btn-reset-physics")) {
    el("btn-reset-physics").addEventListener("click", () => {
      Object.assign(state.config, {
        ball_size: 165, gravity: 420, speed_mult: 1.0, bounciness: 0.96, start_hp: 100, damage_mult: 1.0,
      });
      syncFormFromConfig();
      initSimulation();
    });
  }

  const sliderMap = [
    ["fighters_per_round", Number, (v) => `${v}`, true],
    ["ball_size", Number, (v) => `${v}px`, true],
    ["gravity", Number, (v) => `${v}`, false],
    ["speed_mult", Number, (v) => `${v.toFixed(2)}x`, false],
    ["bounciness", Number, (v) => `${v.toFixed(2)}`, false],
    ["start_hp", Number, (v) => `${v}`, true],
    ["damage_mult", Number, (v) => `${v.toFixed(2)}x`, false],
    ["bpm", Number, (v) => `${v} BPM`, false],
    ["bass_boost", Number, (v) => `${Math.round(v * 100)}%`, false],
    ["music_vol", Number, (v) => `${Math.round(v * 100)}%`, false],
    ["sfx_vol", Number, (v) => `${Math.round(v * 100)}%`, false],
    ["duration", Number, (v) => `${v}s`, false],
  ];
  for (const [key, parse, fmt, resetSim] of sliderMap) {
    if (el(`ctrl-${key}`)) {
      el(`ctrl-${key}`).addEventListener("input", (e) => {
        const val = parse(e.target.value);
        state.config[key] = val;
        if (el(`val-${key}`)) el(`val-${key}`).textContent = fmt(val);
        if (resetSim) initSimulation();
      });
    }
  }

  [
    ["tournament_loop", true], ["infinity_loop", false], ["shrinking_zone", false],
    ["powerups", false], ["cartoon_eyes", false], ["trails", false],
    ["particles", false], ["screen_shake", false], ["damage_popups", false],
    ["shockwaves", false], ["bass_pulse", false], ["confetti", false], ["sfx_enabled", false],
  ].forEach(([k, resetSim]) => {
    if (el(`ctrl-${k}`)) {
      el(`ctrl-${k}`).addEventListener("change", (e) => {
        state.config[k] = e.target.checked;
        if (resetSim) initSimulation();
      });
    }
  });

  if (el("ctrl-resolution")) {
    el("ctrl-resolution").addEventListener("change", (e) => {
      const parts = e.target.value.split("x").map(Number);
      if (parts.length === 2 && !isNaN(parts[0])) {
        state.config.width = parts[0];
        state.config.height = parts[1];
      }
    });
  }
  if (el("ctrl-fps")) {
    el("ctrl-fps").addEventListener("change", (e) => { state.config.fps = Number(e.target.value); });
  }
  if (el("ctrl-filename")) {
    el("ctrl-filename").addEventListener("input", (e) => { state.config.filename = e.target.value; });
  }

  if (el("btn-play-pause")) {
    el("btn-play-pause").addEventListener("click", () => {
      state.paused = !state.paused;
      el("btn-play-pause").textContent = state.paused ? "Play" : "Pause";
    });
  }
  if (el("btn-restart")) {
    el("btn-restart").addEventListener("click", () => {
      state.paused = false;
      if (el("btn-play-pause")) el("btn-play-pause").textContent = "Pause";
      initSimulation();
    });
  }
  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.playSpeed = Number(btn.dataset.speed);
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
  if (el("btn-live-audio")) {
    el("btn-live-audio").addEventListener("click", () => {
      state.audioOn = !state.audioOn;
      if (state.audioOn) ensureAudioCtx();
      el("btn-live-audio").textContent = state.audioOn ? "Audio: ON" : "Audio: OFF";
    });
  }
  if (el("btn-snapshot")) {
    el("btn-snapshot").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = el("preview-canvas").toDataURL("image/png");
      a.download = `short_snapshot_${Date.now()}.png`;
      a.click();
    });
  }

  if (el("tab-live")) el("tab-live").addEventListener("click", () => switchView("live"));
  if (el("tab-player")) el("tab-player").addEventListener("click", () => switchView("player"));

  if (el("btn-generate-mp4")) el("btn-generate-mp4").addEventListener("click", triggerRender);
  if (el("top-render-btn")) el("top-render-btn").addEventListener("click", triggerRender);
  if (el("btn-refresh-videos")) el("btn-refresh-videos").addEventListener("click", loadVideos);
}

function switchView(which) {
  const isLive = which === "live";
  if (el("tab-live")) {
    el("tab-live").classList.toggle("active", isLive);
    el("tab-live").setAttribute("aria-selected", String(isLive));
  }
  if (el("tab-player")) {
    el("tab-player").classList.toggle("active", !isLive);
    el("tab-player").setAttribute("aria-selected", String(!isLive));
  }
  if (el("live-view")) el("live-view").classList.toggle("hidden", !isLive);
  if (el("transport-bar")) el("transport-bar").classList.toggle("hidden", !isLive);
  if (el("player-view")) el("player-view").classList.toggle("hidden", isLive);
}

function playVideoInStudio(url) {
  switchView("player");
  if (el("player-empty")) el("player-empty").classList.add("hidden");
  const vid = el("mp4-player");
  if (vid) {
    vid.src = url;
    vid.load();
    vid.play().catch(() => {});
  }
}

function addLocalVideoToLibrary(filename, sizeBytes, url) {
  state.localVideos.unshift({ filename, size_bytes: sizeBytes, url });
  renderVideoLibraryUI();
}

function renderVideoLibraryUI() {
  const list = el("video-library");
  if (!list) return;
  const countEl = el("video-count");
  if (countEl) countEl.textContent = String(state.localVideos.length);
  list.innerHTML = "";

  if (state.localVideos.length === 0) {
    list.innerHTML = `<p class="progress-text">No MP4 files generated yet. Click GENERATE REAL MP4 above.</p>`;
    return;
  }

  for (const v of state.localVideos) {
    const mb = (v.size_bytes / (1024 * 1024)).toFixed(2);
    const item = document.createElement("div");
    item.className = "video-item";
    item.innerHTML = `
      <div class="video-item-top">
        <span>${v.filename}</span>
        <span>${mb} MB</span>
      </div>
      <div class="video-item-actions">
        <button type="button" class="btn btn-xs btn-primary play-btn">Play</button>
        <a class="btn btn-xs" href="${v.url}" download="${v.filename}">Download</a>
        <button type="button" class="btn btn-xs btn-danger del-btn">Delete</button>
      </div>
    `;
    item.querySelector(".play-btn").addEventListener("click", () => playVideoInStudio(v.url));
    item.querySelector(".del-btn").addEventListener("click", () => {
      state.localVideos = state.localVideos.filter((x) => x.filename !== v.filename);
      renderVideoLibraryUI();
    });
    list.appendChild(item);
  }
}

async function loadVideos() {
  try {
    const res = await fetch("/api/videos");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.videos)) {
        state.localVideos = data.videos;
      }
    }
  } catch (err) {
    console.warn("Server videos offline, showing local library:", err);
  }
  renderVideoLibraryUI();
}

function recordCanvasClientSide() {
  const btn = el("btn-generate-mp4");
  const topBtn = el("top-render-btn");
  const progressFill = el("render-progress-fill");
  const progressText = el("render-progress-text");

  const canvas = el("preview-canvas");
  if (!canvas) return;

  const fpsVal = state.config.fps || 60;
  const stream = canvas.captureStream ? canvas.captureStream(fpsVal) : canvas.mozCaptureStream ? canvas.mozCaptureStream(fpsVal) : null;

  if (!stream) {
    alert("Canvas video capture is not supported on this browser.");
    if (btn) btn.disabled = false;
    if (topBtn) topBtn.disabled = false;
    return;
  }

  if (state.audioOn) {
    const actx = ensureAudioCtx();
    if (actx) {
      try {
        const dest = actx.createMediaStreamDestination();
        const atrack = dest.stream.getAudioTracks()[0];
        if (atrack) stream.addTrack(atrack);
      } catch (e) {}
    }
  }

  let mimeType = 'video/webm;codecs=vp9,opus';
  if (typeof MediaRecorder !== "undefined" && !MediaRecorder.isTypeSupported(mimeType)) {
    mimeType = 'video/webm';
  }

  let mediaRecorder;
  try {
    mediaRecorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 12000000 });
  } catch (e) {
    try {
      mediaRecorder = new MediaRecorder(stream);
    } catch (err) {
      alert("MediaRecorder not supported on this browser.");
      if (btn) btn.disabled = false;
      if (topBtn) topBtn.disabled = false;
      return;
    }
  }

  const chunks = [];
  mediaRecorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const durSec = state.config.duration || 30;
  const filename = state.config.filename ?
    (state.config.filename.endsWith(".mp4") || state.config.filename.endsWith(".webm") ? state.config.filename : `${state.config.filename}.mp4`)
    : `${state.config.mode}_${Date.now()}.mp4`;

  mediaRecorder.onstop = () => {
    const blob = new Blob(chunks, { type: mediaRecorder.mimeType || 'video/webm' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();

    playVideoInStudio(url);
    addLocalVideoToLibrary(filename, blob.size, url);

    if (btn) btn.disabled = false;
    if (topBtn) topBtn.disabled = false;
    if (el("server-status")) el("server-status").textContent = "Ready";
    if (progressText) progressText.textContent = `✨ Export Completed & Downloaded: ${filename}`;
  };

  initSimulation();
  state.paused = false;
  mediaRecorder.start();

  let elapsed = 0;
  const timer = setInterval(() => {
    elapsed += 0.25;
    const pct = Math.min(100, Math.round((elapsed / durSec) * 100));
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressText) progressText.textContent = `Live Canvas Export: ${Math.floor(elapsed)}s / ${durSec}s (${pct}%)`;

    if (elapsed >= durSec) {
      clearInterval(timer);
      if (mediaRecorder.state === "recording") {
        mediaRecorder.stop();
      }
    }
  }, 250);
}

async function triggerRender() {
  const btn = el("btn-generate-mp4");
  const topBtn = el("top-render-btn");
  if (btn) btn.disabled = true;
  if (topBtn) topBtn.disabled = true;

  const progressWrap = el("render-progress-wrap");
  const progressFill = el("render-progress-fill");
  const progressText = el("render-progress-text");
  if (progressWrap) progressWrap.classList.remove("hidden");
  if (progressFill) progressFill.style.width = "4%";
  if (progressText) progressText.textContent = "Submitting render job...";
  if (el("server-status")) el("server-status").textContent = "Rendering...";

  try {
    const res = await fetch("/api/render", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state.config),
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.job_id) {
        if (state.renderPolling) clearInterval(state.renderPolling);
        state.renderPolling = setInterval(async () => {
          try {
            const sres = await fetch(`/api/render/${data.job_id}`);
            const job = await sres.json();
            if (progressFill) progressFill.style.width = `${job.percent || 5}%`;
            if (progressText) progressText.textContent = `${(job.stage || "RENDERING").toUpperCase()} (${job.frame || 0}/${job.total || 0} frames — ${job.percent || 0}%)`;
            if (job.status === "done") {
              clearInterval(state.renderPolling);
              state.renderPolling = null;
              if (btn) btn.disabled = false;
              if (topBtn) topBtn.disabled = false;
              if (el("server-status")) el("server-status").textContent = "Ready";
              if (progressText) progressText.textContent = `DONE: ${job.result.filename} (${(job.result.size_bytes / 1048576).toFixed(2)} MB) • Winner: ${job.result.winner}`;
              await loadVideos();
              playVideoInStudio(`/outputs/${job.result.filename}`);
            } else if (job.status === "error" || job.status === "failed") {
              clearInterval(state.renderPolling);
              state.renderPolling = null;
              console.warn("Backend job failed, recording canvas client-side instead:", job.error);
              recordCanvasClientSide();
            }
          } catch (err) {
            clearInterval(state.renderPolling);
            state.renderPolling = null;
            recordCanvasClientSide();
          }
        }, 350);
        return;
      }
    }
  } catch (err) {
    console.warn("Backend render endpoint unavailable, recording client-side:", err);
  }

  recordCanvasClientSide();
}

async function boot() {
  try {
    const res = await fetch("/api/meta");
    if (res.ok) {
      state.meta = await res.json();
    } else {
      state.meta = DEFAULT_META;
    }
  } catch (err) {
    console.warn("Backend meta unavailable, using built-in v1.01 meta:", err);
    state.meta = DEFAULT_META;
  }

  const themeSel = el("ctrl-theme");
  if (themeSel) {
    themeSel.innerHTML = "";
    state.meta.themes.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.name;
      themeSel.appendChild(opt);
    });
  }

  const audioSel = el("ctrl-audio_style");
  if (audioSel) {
    audioSel.innerHTML = "";
    state.meta.audio_styles.forEach((a) => {
      const opt = document.createElement("option");
      opt.value = a.id;
      opt.textContent = a.name;
      audioSel.appendChild(opt);
    });
  }

  const presetsBar = el("presets-bar");
  if (presetsBar) {
    presetsBar.innerHTML = "";
    state.meta.presets.forEach((p) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "preset-pill";
      b.textContent = p.label;
      b.addEventListener("click", () => {
        Object.assign(state.config, {
          mode: p.mode,
          countries: [...p.countries],
          title: p.title,
          subtitle: p.subtitle,
          theme: p.theme,
          audio_style: p.audio_style || "phonk",
          bpm: p.bpm || 150,
          tournament_loop: p.tournament_loop ?? true,
          infinity_loop: p.infinity_loop ?? true,
          fighters_per_round: p.fighters_per_round ?? 4,
          bass_boost: p.bass_boost ?? 1.4,
        });
        syncFormFromConfig();
        initSimulation();
        switchView("live");
      });
      presetsBar.appendChild(b);
    });
  }

  syncFormFromConfig();
  bindControls();
  initSimulation();
  await loadVideos();

  let lastTs = performance.now();
  function frameLoop(now) {
    const rawDt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;
    if (!state.paused) {
      stepSim(rawDt * state.playSpeed);
    }
    drawCanvas();
    requestAnimationFrame(frameLoop);
  }
  requestAnimationFrame(frameLoop);
}

boot().catch((err) => {
  if (el("server-status")) el("server-status").textContent = "Boot Error";
  console.error("Boot error:", err);
});

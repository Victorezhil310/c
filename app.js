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

const THEMES = [
  { id: "cyber_neon", name: "Cyber Neon" },
  { id: "magma_pit", name: "Magma Pit" },
  { id: "arctic_ice", name: "Arctic Ice" },
  { id: "gold_championship", name: "Gold Arena" },
  { id: "matrix_grid", name: "Matrix Grid" },
  { id: "synthwave_sunset", name: "Synthwave Sunset" },
  { id: "toxic_slime", name: "Toxic Slime" },
  { id: "galactic_void", name: "Galactic Void" },
  { id: "crimson_dungeon", name: "Crimson Dungeon" },
  { id: "emerald_forest", name: "Emerald Forest" },
  { id: "deep_ocean", name: "Deep Ocean" },
  { id: "hyper_warp", name: "Hyper Warp" },
  { id: "retro_arcade", name: "Retro Arcade" },
  { id: "candy_land", name: "Candy Land" },
  { id: "sakura_bloom", name: "Sakura Bloom" },
  { id: "midnight_city", name: "Midnight City" },
  { id: "solar_flare", name: "Solar Flare" },
  { id: "electric_storm", name: "Electric Storm" },
  { id: "shadow_realm", name: "Shadow Realm" },
  { id: "quantum_grid", name: "Quantum Grid" },
  { id: "rainbow_nebula", name: "Rainbow Nebula" },
  { id: "steampunk_brass", name: "Steampunk Brass" }
];

const MODES = [
  { id: "arena_battle", name: "Flag Arena Battle" },
  { id: "blade_duel", name: "Spinning Blades" },
  { id: "shrinking_ring", name: "Lava Ring Survival" },
  { id: "gauntlet_race", name: "Maze Escape Race" },
  { id: "boss_raid", name: "Titan Boss Raid" },
  { id: "grow_eat", name: "Grow & Eat Chaos" }
];

const PRESETS = [
  { id: "all_40", label: "All 40 Flags ∞ Loop", mode: "arena_battle", theme: "cyber_neon", countries: Object.keys(COUNTRIES).slice(0, 40), title: "WORLD FLAGS TOURNAMENT", subtitle: "WIN = NEXT ROUND!" },
  { id: "india_vs_world", label: "India vs World", mode: "arena_battle", theme: "cyber_neon", countries: ["IN", "US", "JP", "BR", "GB", "FR", "DE", "PK"], title: "INDIA VS WORLD", subtitle: "WHO WILL SURVIVE?" },
  { id: "blade_clash", label: "Spinning Blades", mode: "blade_duel", theme: "magma_pit", countries: ["US", "RU", "CN", "IN", "JP", "KR", "BR", "DE"], title: "BLADE DUEL ARENA", subtitle: "WINNER ADVANCES!" },
  { id: "lava_ring", label: "Lava Ring Survival", mode: "shrinking_ring", theme: "magma_pit", countries: ["FR", "DE", "GB", "IT", "ES", "PT", "NL", "SE"], title: "EURO LAVA SURVIVAL", subtitle: "STAY IN THE CIRCLE!" },
  { id: "gauntlet_escape", label: "Maze Escape Race", mode: "gauntlet_race", theme: "matrix_grid", countries: ["JP", "KR", "IN", "BR", "CA"], title: "ESCAPE THE GAUNTLET", subtitle: "FIRST TO PORTAL WINS!" },
  { id: "titan_boss", label: "Titan Boss Raid", mode: "boss_raid", theme: "gold_championship", countries: ["US", "IN", "PK", "BD", "NP", "LK", "CN", "RU"], title: "GIANT BOSS RAID", subtitle: "CHALLENGERS VS TITAN!" },
  { id: "grow_snowball", label: "Grow & Eat Chaos", mode: "grow_eat", theme: "arctic_ice", countries: ["BR", "AR", "MX", "PT", "ES", "IT", "AU", "NZ"], title: "EAT TO GROW HUGE!", subtitle: "BIGGEST FLAG CRUSHES ALL" }
];

// STATE MANAGEMENT
let state = {
  activePort: null,
  isOnline: false,
  selectedMode: "arena_battle",
  selectedTheme: "cyber_neon",
  selectedCountries: ["IN", "US", "JP", "BR", "GB", "FR", "DE", "PK"],
  title: "WORLD FLAGS TOURNAMENT",
  subtitle: "WIN = ADVANCE TO NEXT ROUND!",
  tournamentLoop: true,
  infinityLoop: true,
  fightersPerRound: 4,
  gravity: 980,
  restitution: 0.75,
  bassBoost: 1.5,
  simRunning: true,
  round: 1
};

// CANVAS ENGINE
const canvas = document.getElementById("stage");
const ctx = canvas.getContext("2d");
let animationFrameId = null;
let fighters = [];

function initPhysics() {
  fighters = state.selectedCountries.slice(0, state.fightersPerRound).map((code, idx) => {
    const angle = (idx / state.fightersPerRound) * Math.PI * 2;
    const radius = 260;
    const isBoss = state.selectedMode === "boss_raid" && idx === 0;
    return {
      code,
      name: COUNTRIES[code]?.name || code,
      color: COUNTRIES[code]?.color || "#38bdf8",
      x: 540 + Math.cos(angle) * radius,
      y: 960 + Math.sin(angle) * radius,
      vx: (Math.random() - 0.5) * 400,
      vy: (Math.random() - 0.5) * 400,
      r: isBoss ? 80 : 45,
      hp: isBoss ? 300 : 100,
      alive: true
    };
  });
}

function updatePhysics(dt) {
  if (!state.simRunning) return;
  const g = state.gravity;
  const e = state.restitution;

  fighters.forEach(f => {
    if (!f.alive) return;
    f.vy += g * dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;

    // Bounce off walls (Circle Arena centered at 540, 960 radius 480)
    const cx = 540, cy = 960, cR = 480;
    const dx = f.x - cx;
    const dy = f.y - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist + f.r > cR) {
      const nx = dx / dist;
      const ny = dy / dist;
      const overlap = (dist + f.r) - cR;
      f.x -= nx * overlap;
      f.y -= ny * overlap;
      const dot = f.vx * nx + f.vy * ny;
      f.vx -= (1 + e) * dot * nx;
      f.vy -= (1 + e) * dot * ny;
    }
  });

  // Ball-to-ball collisions
  for (let i = 0; i < fighters.length; i++) {
    for (let j = i + 1; j < fighters.length; j++) {
      const f1 = fighters[i];
      const f2 = fighters[j];
      if (!f1.alive || !f2.alive) continue;

      const dx = f2.x - f1.x;
      const dy = f2.y - f1.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const minDist = f1.r + f2.r;

      if (dist < minDist) {
        const nx = dx / (dist || 1);
        const ny = dy / (dist || 1);
        const overlap = minDist - dist;
        f1.x -= nx * overlap * 0.5;
        f1.y -= ny * overlap * 0.5;
        f2.x += nx * overlap * 0.5;
        f2.y += ny * overlap * 0.5;

        // Swap velocities
        const kx = f1.vx - f2.vx;
        const ky = f1.vy - f2.vy;
        const p = 2 * (nx * kx + ny * ky) / 2;
        f1.vx -= p * nx;
        f1.vy -= p * ny;
        f2.vx += p * nx;
        f2.vy += p * ny;

        // Grow & Eat mode logic
        if (state.selectedMode === "grow_eat") {
          f1.r = Math.min(110, f1.r + 1.5);
          f2.r = Math.min(110, f2.r + 1.5);
        }
      }
    }
  }
}

function renderCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background
  const grad = ctx.createRadialGradient(540, 960, 50, 540, 960, 700);
  grad.addColorStop(0, "#0e1526");
  grad.addColorStop(1, "#05070d");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Ring Boundary
  ctx.beginPath();
  ctx.arc(540, 960, 480, 0, Math.PI * 2);
  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 8;
  ctx.shadowColor = "#38bdf8";
  ctx.shadowBlur = 15;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Draw Fighters
  fighters.forEach(f => {
    if (!f.alive) return;

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fillStyle = f.color;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();

    // Name label
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px system-ui";
    ctx.textAlign = "center";
    ctx.fillText(f.code, f.x, f.y + 8);
  });
}

let lastTime = performance.now();
function gameLoop(now) {
  const dt = Math.min((now - lastTime) / 1000, 0.033);
  lastTime = now;
  updatePhysics(dt);
  renderCanvas();
  animationFrameId = requestAnimationFrame(gameLoop);
}

// PORT & CONNECTION AUTO-DISCOVERY
const PORTS_TO_CHECK = [8765, 8976];
async function checkServerConnection() {
  const portSelect = document.getElementById("port-select").value;
  const targetPorts = portSelect === "auto" ? PORTS_TO_CHECK : [parseInt(portSelect)];
  let foundPort = null;

  for (const port of targetPorts) {
    try {
      const controller = new AbortController();
      const tid = setTimeout(() => controller.abort(), 1000);
      const res = await fetch(`http://127.0.0.1:${port}/health`, { signal: controller.signal, mode: 'cors' });
      clearTimeout(tid);
      if (res.ok) {
        foundPort = port;
        break;
      }
    } catch (e) {}
  }

  const statusEl = document.getElementById("server-status");
  if (foundPort) {
    state.activePort = foundPort;
    state.isOnline = true;
    statusEl.textContent = `🟢 ONLINE (127.0.0.1:${foundPort})`;
    statusEl.className = "status-pill status-online";
    loadServerVideos();
  } else {
    state.activePort = null;
    state.isOnline = false;
    statusEl.textContent = "🟡 OFFLINE SIMULATOR";
    statusEl.className = "status-pill status-offline";
  }
}

// UI RENDERING & EVENT HANDLERS
function renderPresets() {
  const container = document.getElementById("presets-bar");
  container.innerHTML = PRESETS.map(p => `
    <button class="preset-chip" onclick="applyPreset('${p.id}')">${p.label}</button>
  `).join("");
}

window.applyPreset = function(id) {
  const p = PRESETS.find(x => x.id === id);
  if (!p) return;
  state.selectedMode = p.mode;
  state.selectedTheme = p.theme || "cyber_neon";
  state.selectedCountries = [...p.countries];
  state.title = p.title;
  state.subtitle = p.subtitle;

  document.getElementById("input-title").value = p.title;
  document.getElementById("input-subtitle").value = p.subtitle;
  document.getElementById("overlay-title").textContent = p.title;
  document.getElementById("overlay-sub").textContent = p.subtitle;
  if (document.getElementById("ctrl-theme")) {
    document.getElementById("ctrl-theme").value = state.selectedTheme;
  }

  renderModes();
  renderCountryGrid();
  renderSelectedRoster();
  initPhysics();
};

function renderModes() {
  const container = document.getElementById("mode-grid");
  container.innerHTML = MODES.map(m => `
    <div class="mode-card ${state.selectedMode === m.id ? 'active' : ''}" onclick="selectMode('${m.id}')">
      <div class="mode-title">${m.name}</div>
    </div>
  `).join("");
}

window.selectMode = function(id) {
  state.selectedMode = id;
  renderModes();
  initPhysics();
};

function renderThemes() {
  const select = document.getElementById("ctrl-theme");
  if (!select) return;
  select.innerHTML = THEMES.map(t => `
    <option value="${t.id}">${t.name}</option>
  `).join("");
  select.value = state.selectedTheme;
}

function renderCountryGrid(filter = "") {
  const container = document.getElementById("country-grid");
  const entries = Object.entries(COUNTRIES).filter(([code, item]) =>
    code.toLowerCase().includes(filter.toLowerCase()) || item.name.toLowerCase().includes(filter.toLowerCase())
  );

  container.innerHTML = entries.map(([code, item]) => {
    const selected = state.selectedCountries.includes(code);
    return `
      <div class="country-card ${selected ? 'selected' : ''}" onclick="toggleCountry('${code}')">
        <div>${item.name}</div>
      </div>
    `;
  }).join("");
}

window.toggleCountry = function(code) {
  const idx = state.selectedCountries.indexOf(code);
  if (idx >= 0) {
    if (state.selectedCountries.length > 2) state.selectedCountries.splice(idx, 1);
  } else {
    state.selectedCountries.push(code);
  }
  renderSelectedRoster();
  renderCountryGrid();
  initPhysics();
};

function renderSelectedRoster() {
  const container = document.getElementById("selected-roster");
  document.getElementById("selected-count").textContent = state.selectedCountries.length;
  container.innerHTML = state.selectedCountries.map(code => `
    <span class="roster-chip">${COUNTRIES[code]?.name || code}</span>
  `).join("");
}

// SERVER RENDER EXPORT
async function exportMP4() {
  if (!state.isOnline) {
    alert("Python server is currently offline!\nTo export MP4, start RUN_VIRAL_SHORTS_STUDIO.bat and make sure server status is ONLINE.");
    return;
  }

  const modal = document.getElementById("render-modal");
  const modalProgress = document.getElementById("modal-progress");
  const modalPercent = document.getElementById("modal-percent");
  const modalDesc = document.getElementById("modal-desc");
  const closeBtn = document.getElementById("modal-close-btn");

  modal.classList.remove("hidden");
  closeBtn.classList.add("hidden");
  modalProgress.style.width = "0%";
  modalPercent.textContent = "0%";
  modalDesc.textContent = "Submitting render job to Python backend engine...";

  const resMode = document.getElementById("ctrl-resolution") ? document.getElementById("ctrl-resolution").value : "4k";
  const fpsValue = document.getElementById("ctrl-fps") ? parseInt(document.getElementById("ctrl-fps").value) : 120;

  let width = 2160, height = 3840;
  if (resMode === "720p") { width = 720; height = 1280; }
  else if (resMode === "1080p") { width = 1080; height = 1920; }
  else if (resMode === "4k") { width = 2160; height = 3840; }
  else if (resMode === "8k") { width = 4320; height = 7680; }
  else if (resMode === "16k") { width = 8640; height = 15360; }

  const payload = {
    countries: state.selectedCountries,
    mode: state.selectedMode,
    theme: state.selectedTheme,
    title: state.title,
    subtitle: state.subtitle,
    tournament_loop: state.tournamentLoop,
    infinity_loop: state.infinityLoop,
    fighters_per_round: state.fightersPerRound,
    gravity: state.gravity,
    restitution: state.restitution,
    bass_boost: state.bassBoost,
    fps: fpsValue,
    width: width,
    height: height
  };

  try {
    const res = await fetch(`http://127.0.0.1:${state.activePort}/api/render`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const job = await res.json();
    pollRenderJob(job.job_id);
  } catch (e) {
    modalDesc.textContent = "Failed to submit render job: " + e.message;
    closeBtn.classList.remove("hidden");
  }
}

async function pollRenderJob(jobId) {
  const modalProgress = document.getElementById("modal-progress");
  const modalPercent = document.getElementById("modal-percent");
  const modalDesc = document.getElementById("modal-desc");
  const closeBtn = document.getElementById("modal-close-btn");

  const interval = setInterval(async () => {
    try {
      const res = await fetch(`http://127.0.0.1:${state.activePort}/api/render/${jobId}`);
      const data = await res.json();

      if (data.status === "processing") {
        const pct = Math.round(data.progress * 100);
        modalProgress.style.width = pct + "%";
        modalPercent.textContent = pct + "%";
        modalDesc.textContent = `Rendering frames: ${data.step} (${pct}%)`;
      } else if (data.status === "done") {
        clearInterval(interval);
        modalProgress.style.width = "100%";
        modalPercent.textContent = "100%";
        modalDesc.innerHTML = `
          <div style="margin-top: 8px;">
            <p style="color: #4ade80; font-weight: bold; margin-bottom: 12px;">✨ MP4 Render Complete!</p>
            <a href="http://127.0.0.1:${state.activePort}/outputs/${data.filename}?download=1" download="${data.filename}" class="btn btn-primary" style="display:inline-block; margin-right: 8px; text-decoration: none;">⬇️ Download MP4</a>
            <a href="http://127.0.0.1:${state.activePort}/outputs/${data.filename}" target="_blank" class="btn btn-secondary" style="display:inline-block; text-decoration: none;">▶️ Watch Video</a>
          </div>
        `;
        closeBtn.classList.remove("hidden");
        loadServerVideos();
      } else if (data.status === "failed") {
        clearInterval(interval);
        modalDesc.textContent = "Render Error: " + data.error;
        closeBtn.classList.remove("hidden");
      }
    } catch (e) {
      clearInterval(interval);
      modalDesc.textContent = "Connection lost during render.";
      closeBtn.classList.remove("hidden");
    }
  }, 1000);
}

async function loadServerVideos() {
  if (!state.isOnline) return;
  try {
    const res = await fetch(`http://127.0.0.1:${state.activePort}/api/videos`);
    const data = await res.json();
    const container = document.getElementById("video-list");
    document.getElementById("video-count").textContent = data.videos.length;

    if (data.videos.length === 0) {
      container.innerHTML = `<p class="empty-text">No videos exported yet. Click <strong>Export MP4</strong> to create your first short!</p>`;
      return;
    }

    container.innerHTML = data.videos.map(v => `
      <div class="video-item">
        <strong>${v.filename}</strong>
        <span>Size: ${(v.size_bytes / (1024 * 1024)).toFixed(1)} MB</span>
        <div style="display: flex; gap: 6px; margin-top: 4px;">
          <a href="http://127.0.0.1:${state.activePort}${v.url}?download=1" download="${v.filename}" class="btn btn-xs btn-primary" style="text-decoration:none;">⬇️ Download</a>
          <a href="http://127.0.0.1:${state.activePort}${v.url}" target="_blank" class="btn btn-xs btn-secondary" style="text-decoration:none;">▶️ Watch</a>
        </div>
      </div>
    `).join("");
  } catch (e) {}
}

// ATTACH EVENT LISTENERS
document.getElementById("btn-export-mp4").addEventListener("click", exportMP4);
document.getElementById("modal-close-btn").addEventListener("click", () => {
  document.getElementById("render-modal").classList.add("hidden");
});
document.getElementById("btn-sim-restart").addEventListener("click", initPhysics);
document.getElementById("btn-sim-toggle").addEventListener("click", (e) => {
  state.simRunning = !state.simRunning;
  e.target.textContent = state.simRunning ? "⏸ Pause Sim" : "▶ Resume Sim";
});
document.getElementById("btn-refresh-videos").addEventListener("click", loadServerVideos);
document.getElementById("port-select").addEventListener("change", checkServerConnection);

if (document.getElementById("ctrl-theme")) {
  document.getElementById("ctrl-theme").addEventListener("change", (e) => {
    state.selectedTheme = e.target.value;
  });
}

document.getElementById("ctrl-fighters_per_round").addEventListener("input", (e) => {
  state.fightersPerRound = parseInt(e.target.value);
  document.getElementById("val-fighters_per_round").textContent = e.target.value;
  initPhysics();
});

document.getElementById("input-title").addEventListener("input", (e) => {
  state.title = e.target.value;
  document.getElementById("overlay-title").textContent = e.target.value;
});
document.getElementById("input-subtitle").addEventListener("input", (e) => {
  state.subtitle = e.target.value;
  document.getElementById("overlay-sub").textContent = e.target.value;
});

document.getElementById("country-search").addEventListener("input", (e) => {
  renderCountryGrid(e.target.value);
});

document.getElementById("btn-all-40").addEventListener("click", () => {
  state.selectedCountries = Object.keys(COUNTRIES).slice(0, 100);
  renderSelectedRoster();
  renderCountryGrid();
  initPhysics();
});
document.getElementById("btn-top-16").addEventListener("click", () => {
  state.selectedCountries = Object.keys(COUNTRIES).slice(0, 16);
  renderSelectedRoster();
  renderCountryGrid();
  initPhysics();
});
document.getElementById("btn-random-4").addEventListener("click", () => {
  const keys = Object.keys(COUNTRIES);
  state.selectedCountries = [...keys].sort(() => 0.5 - Math.random()).slice(0, 8);
  renderSelectedRoster();
  renderCountryGrid();
  initPhysics();
});
document.getElementById("btn-clear-fighters").addEventListener("click", () => {
  state.selectedCountries = ["IN", "US"];
  renderSelectedRoster();
  renderCountryGrid();
  initPhysics();
});

// INITIALIZE APP
renderPresets();
renderModes();
renderThemes();
renderCountryGrid();
renderSelectedRoster();
initPhysics();
requestAnimationFrame(gameLoop);

setInterval(checkServerConnection, 2000);
checkServerConnection();

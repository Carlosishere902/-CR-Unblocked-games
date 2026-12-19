const FAVORITES_KEY = 'arcadevault_favorites_v1';
const RECENT_KEY = 'arcadevault_recent_v1';
const HERO_BANNER_SRC = './src/assets/images/arcade_hero_banner_1797554259270.jpg';

const ICONS = {
  play: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  heart: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  heartFilled: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
  back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
  reload: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>',
  maximize: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>',
  minimize: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" x2="21" y1="10" y2="3"/><line x1="3" x2="10" y1="21" y2="14"/></svg>',
  close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
  check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
  gamepad: '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>',
};

function readStorageArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorageArray(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getGeometricCoverSvg(coverStyle, title) {
  switch (coverStyle) {
    case 'minesweeper':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <pattern id="ms-grid" width="44" height="44" patternUnits="userSpaceOnUse" x="24" y="18">
              <rect width="38" height="38" rx="6" fill="#1e293b" stroke="#334155" stroke-width="1.5" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="#0b1120" />
          <rect x="24" y="18" width="352" height="264" fill="url(#ms-grid)" />
          <rect x="68" y="62" width="38" height="38" rx="6" fill="#0f172a" stroke="#1e293b" />
          <text x="87" y="88" text-anchor="middle" fill="#38bdf8" font-size="20" font-weight="800" font-family="monospace">1</text>
          <rect x="112" y="62" width="38" height="38" rx="6" fill="#0f172a" stroke="#1e293b" />
          <text x="131" y="88" text-anchor="middle" fill="#10b981" font-size="20" font-weight="800" font-family="monospace">2</text>
          <rect x="156" y="62" width="38" height="38" rx="6" fill="#292524" stroke="#f59e0b" stroke-width="2" />
          <path d="M170 71 v20 M170 71 l14 6 l-14 6" stroke="#f59e0b" stroke-width="2.5" fill="#f59e0b" />
          <rect x="112" y="106" width="38" height="38" rx="6" fill="#0f172a" stroke="#1e293b" />
          <text x="131" y="132" text-anchor="middle" fill="#f87171" font-size="20" font-weight="800" font-family="monospace">3</text>
          <rect x="200" y="150" width="38" height="38" rx="6" fill="#7f1d1d" stroke="#ef4444" stroke-width="1.5" />
          <circle cx="219" cy="169" r="9" fill="#f8fafc" />
          <path d="M219 156 v26 M206 169 h26" stroke="#f8fafc" stroke-width="2.5" />
        </svg>`;
    case 'flappy':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <rect width="400" height="300" fill="#0f172a" />
          <circle cx="320" cy="64" r="24" fill="#1e293b" />
          <rect x="110" y="0" width="46" height="90" fill="#10b981" />
          <rect x="105" y="78" width="56" height="14" rx="3" fill="#34d399" />
          <rect x="110" y="195" width="46" height="105" fill="#10b981" />
          <rect x="105" y="195" width="56" height="14" rx="3" fill="#34d399" />
          <rect x="260" y="0" width="46" height="125" fill="#059669" />
          <rect x="255" y="113" width="56" height="14" rx="3" fill="#10b981" />
          <rect x="260" y="230" width="46" height="70" fill="#059669" />
          <rect x="255" y="230" width="56" height="14" rx="3" fill="#10b981" />
          <circle cx="195" cy="148" r="20" fill="#f59e0b" />
          <circle cx="203" cy="142" r="5" fill="#fef3c7" />
          <polygon points="213,147 228,152 213,157" fill="#fb7185" />
          <rect x="0" y="282" width="400" height="18" fill="#1e293b" />
        </svg>`;
    case 'dino':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <rect width="400" height="300" fill="#0f172a" />
          <path d="M0 220 Q120 180 240 220 T400 210 L400 300 L0 300 Z" fill="#131c2e" />
          <line x1="0" y1="235" x2="400" y2="235" stroke="#334155" stroke-width="2" />
          <rect x="76" y="170" width="42" height="65" rx="8" fill="#f59e0b" />
          <rect x="104" y="180" width="8" height="8" rx="2" fill="#0b1120" />
          <rect x="220" y="188" width="24" height="47" rx="5" fill="#ef4444" />
          <rect x="275" y="172" width="26" height="63" rx="5" fill="#ef4444" />
          <rect x="315" y="112" width="44" height="22" rx="6" fill="#38bdf8" />
        </svg>`;
    case 'pong':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <rect width="400" height="300" fill="#0f172a" />
          <line x1="200" y1="16" x2="200" y2="284" stroke="#334155" stroke-width="3" stroke-dasharray="10 10" />
          <rect x="28" y="88" width="14" height="92" rx="7" fill="#38bdf8" />
          <rect x="358" y="128" width="14" height="92" rx="7" fill="#f59e0b" />
          <circle cx="228" cy="142" r="10" fill="#f8fafc" />
          <line x1="150" y1="166" x2="215" y2="146" stroke="#475569" stroke-width="2" stroke-dasharray="4 4" />
        </svg>`;
    case 'memory': {
      let cells = '';
      for (let col = 0; col < 4; col += 1) {
        for (let row = 0; row < 3; row += 1) {
          const x = 44 + col * 82;
          const y = 34 + row * 80;
          const active = (col === 1 && row === 1) || (col === 2 && row === 1);
          const matched = col === 0 && row === 0;
          const fill = matched ? '#064e3b' : active ? '#131c2e' : '#1e293b';
          const stroke = matched ? '#10b981' : active ? '#f59e0b' : '#334155';
          cells += `<rect x="${x}" y="${y}" width="68" height="68" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2" />`;
          if (active) {
            cells += `<polygon points="${x + 34},${y + 18} ${x + 50},${y + 34} ${x + 34},${y + 50} ${x + 18},${y + 34}" fill="#f59e0b" />`;
          }
          if (matched) {
            cells += `<circle cx="${x + 34}" cy="${y + 34}" r="13" fill="#34d399" />`;
          }
        }
      }
      return `<svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true"><rect width="400" height="300" fill="#0f172a" />${cells}</svg>`;
    }
    case 'basketball':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="neon-court-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.22" />
              <stop offset="65%" stop-color="#a855f7" stop-opacity="0.08" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#neon-court-glow)" />
          <rect x="28" y="24" width="344" height="252" rx="10" fill="#0b1126" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.7" />
          <line x1="200" y1="24" x2="200" y2="276" stroke="#a855f7" stroke-width="2" stroke-opacity="0.65" />
          <circle cx="200" cy="150" r="48" fill="none" stroke="#a855f7" stroke-width="2" stroke-opacity="0.75" />
          <rect x="28" y="92" width="64" height="116" fill="none" stroke="#2d3b6b" stroke-width="2" />
          <rect x="308" y="92" width="64" height="116" fill="none" stroke="#2d3b6b" stroke-width="2" />
          <circle cx="200" cy="150" r="35" fill="#f97316" stroke="#22d3ee" stroke-width="2.5" />
          <path d="M165 150 H235 M200 115 V185" stroke="#050816" stroke-width="2.5" />
          <path d="M175 126 Q200 150 175 174 M225 126 Q200 150 225 174" fill="none" stroke="#050816" stroke-width="2.5" />
        </svg>`;
    case 'bonk':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="bonk-glow" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stop-color="#a855f7" stop-opacity="0.28" />
              <stop offset="60%" stop-color="#22d3ee" stop-opacity="0.1" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#bonk-glow)" />
          <rect x="44" y="210" width="312" height="22" rx="11" fill="#141c38" stroke="#2d3b6b" stroke-width="2" />
          <line x1="200" y1="88" x2="200" y2="196" stroke="#22d3ee" stroke-width="2" stroke-dasharray="6 6" stroke-opacity="0.55" />
          <circle cx="152" cy="144" r="38" fill="#22d3ee" stroke="#050816" stroke-width="4" />
          <circle cx="152" cy="144" r="46" fill="none" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.45" />
          <circle cx="248" cy="144" r="38" fill="#a855f7" stroke="#050816" stroke-width="4" />
          <circle cx="248" cy="144" r="46" fill="none" stroke="#f472b6" stroke-width="2" stroke-opacity="0.5" />
          <circle cx="200" cy="144" r="10" fill="#f1f5f9" />
          <path d="M200 118 L200 130 M200 158 L200 170 M184 128 L192 136 M216 128 L208 136" stroke="#67e8f9" stroke-width="2.5" stroke-linecap="round" />
        </svg>`;
    case 'soccer':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="soccer-glow" cx="50%" cy="52%" r="55%">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.24" />
              <stop offset="55%" stop-color="#10b981" stop-opacity="0.14" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#soccer-glow)" />
          <rect x="34" y="34" width="332" height="232" rx="14" fill="#091521" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.55" />
          <line x1="200" y1="34" x2="200" y2="266" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.4" />
          <circle cx="200" cy="150" r="44" fill="none" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.45" />
          <rect x="34" y="96" width="54" height="108" fill="none" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.4" />
          <rect x="312" y="96" width="54" height="108" fill="none" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.4" />
          <circle cx="200" cy="150" r="24" fill="#f1f5f9" stroke="#0b1126" stroke-width="3" />
          <polygon points="200,136 211,144 207,157 193,157 189,144" fill="#0b1126" />
          <path d="M200 136 L200 126 M211 144 L222 141 M207 157 L213 168 M193 157 L187 168 M189 144 L178 141" stroke="#0b1126" stroke-width="2.5" stroke-linecap="round" />
        </svg>`;
    case 'freekick':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="fk-glow" cx="52%" cy="46%" r="55%">
              <stop offset="0%" stop-color="#a855f7" stop-opacity="0.26" />
              <stop offset="55%" stop-color="#22d3ee" stop-opacity="0.14" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#fk-glow)" />
          <rect x="78" y="64" width="244" height="114" rx="4" fill="#0b1126" fill-opacity="0.65" stroke="#f1f5f9" stroke-width="4" />
          <line x1="78" y1="92" x2="322" y2="92" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.28" />
          <line x1="78" y1="120" x2="322" y2="120" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.28" />
          <line x1="78" y1="148" x2="322" y2="148" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.28" />
          <line x1="126" y1="64" x2="126" y2="178" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.28" />
          <line x1="175" y1="64" x2="175" y2="178" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.28" />
          <line x1="225" y1="64" x2="225" y2="178" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.28" />
          <line x1="274" y1="64" x2="274" y2="178" stroke="#22d3ee" stroke-width="1" stroke-opacity="0.28" />
          <circle cx="282" cy="96" r="18" fill="none" stroke="#a855f7" stroke-width="3" stroke-dasharray="6 4" />
          <path d="M138 242 Q196 150 278 100" fill="none" stroke="#22d3ee" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 8" />
          <circle cx="136" cy="242" r="22" fill="#f1f5f9" stroke="#0b1126" stroke-width="3" />
          <polygon points="136,229 146,236 142,248 130,248 126,236" fill="#0b1126" />
        </svg>`;
    case 'run3':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="run3-glow" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.32" />
              <stop offset="55%" stop-color="#a855f7" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#run3-glow)" />
          <circle cx="58" cy="52" r="2" fill="#f1f5f9" fill-opacity="0.7" />
          <circle cx="332" cy="48" r="2" fill="#67e8f9" fill-opacity="0.8" />
          <circle cx="364" cy="212" r="1.5" fill="#f1f5f9" fill-opacity="0.6" />
          <circle cx="42" cy="238" r="1.5" fill="#a855f7" fill-opacity="0.8" />
          <polygon points="0,0 148,112 148,176 0,300" fill="#111936" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.5" />
          <polygon points="400,0 252,112 252,176 400,300" fill="#111936" stroke="#a855f7" stroke-width="2" stroke-opacity="0.5" />
          <polygon points="0,300 148,176 252,176 400,300" fill="#192448" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.65" />
          <polygon points="0,0 148,112 252,112 400,0" fill="#0b1126" stroke="#2d3b6b" stroke-width="1.5" />
          <rect x="148" y="112" width="104" height="64" fill="#050816" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.8" />
          <line x1="92" y1="222" x2="308" y2="222" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.45" />
          <line x1="126" y1="194" x2="274" y2="194" stroke="#a855f7" stroke-width="2" stroke-opacity="0.45" />
          <rect x="190" y="182" width="20" height="24" rx="8" fill="#cbd5e1" />
          <circle cx="200" cy="172" r="11" fill="#e2e8f0" />
          <rect x="195" y="169" width="4" height="4" rx="1" fill="#050816" />
          <rect x="202" y="169" width="4" height="4" rx="1" fill="#050816" />
        </svg>`;
    case 'footballlegends':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="fl-glow" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.22" />
              <stop offset="50%" stop-color="#22d3ee" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#fl-glow)" />
          <rect x="0" y="218" width="400" height="82" fill="#0e2a29" />
          <line x1="0" y1="218" x2="400" y2="218" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.55" />
          <rect x="18" y="110" width="42" height="108" fill="none" stroke="#f1f5f9" stroke-width="3" stroke-opacity="0.7" />
          <rect x="340" y="110" width="42" height="108" fill="none" stroke="#f1f5f9" stroke-width="3" stroke-opacity="0.7" />
          <circle cx="132" cy="158" r="24" fill="#22d3ee" stroke="#050816" stroke-width="3" />
          <rect x="116" y="180" width="32" height="38" rx="8" fill="#1e3a8a" stroke="#22d3ee" stroke-width="2" />
          <circle cx="268" cy="158" r="24" fill="#f43f5e" stroke="#050816" stroke-width="3" />
          <rect x="252" y="180" width="32" height="38" rx="8" fill="#7f1d1d" stroke="#f43f5e" stroke-width="2" />
          <circle cx="200" cy="112" r="20" fill="#f1f5f9" stroke="#0b1126" stroke-width="3" />
          <polygon points="200,101 209,107 206,118 194,118 191,107" fill="#0b1126" />
          <path d="M168 122 L148 134 M232 122 L252 134" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 5" />
        </svg>`;
    case 'smashkarts':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="sk-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.28" />
              <stop offset="55%" stop-color="#a855f7" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#sk-glow)" />
          <path d="M24 220 Q200 185 376 220" fill="none" stroke="#22d3ee" stroke-width="3" stroke-opacity="0.45" />
          <path d="M24 238 Q200 205 376 238" fill="none" stroke="#a855f7" stroke-width="2" stroke-dasharray="10 10" stroke-opacity="0.5" />
          <polygon points="118,176 282,176 300,206 100,206" fill="#1e293b" stroke="#22d3ee" stroke-width="2" />
          <rect x="132" y="138" width="136" height="42" rx="14" fill="#ef4444" stroke="#050816" stroke-width="3" />
          <rect x="168" y="114" width="64" height="34" rx="14" fill="#f59e0b" stroke="#050816" stroke-width="3" />
          <rect x="190" y="122" width="32" height="14" rx="4" fill="#050816" />
          <circle cx="136" cy="204" r="24" fill="#0b1126" stroke="#22d3ee" stroke-width="4" />
          <circle cx="136" cy="204" r="9" fill="#22d3ee" />
          <circle cx="264" cy="204" r="24" fill="#0b1126" stroke="#22d3ee" stroke-width="4" />
          <circle cx="264" cy="204" r="9" fill="#22d3ee" />
          <polygon points="88,162 126,154 114,174" fill="#f59e0b" />
          <polygon points="292,130 330,118 320,144" fill="#22d3ee" fill-opacity="0.85" />
          <circle cx="330" cy="112" r="10" fill="#a855f7" stroke="#f1f5f9" stroke-width="2" />
        </svg>`;
    case 'basketrandom':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="br-glow" cx="50%" cy="46%" r="58%">
              <stop offset="0%" stop-color="#f97316" stop-opacity="0.28" />
              <stop offset="55%" stop-color="#22d3ee" stop-opacity="0.14" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#br-glow)" />
          <rect x="0" y="226" width="400" height="74" fill="#172038" />
          <line x1="0" y1="226" x2="400" y2="226" stroke="#f97316" stroke-width="2" stroke-opacity="0.55" />
          <rect x="40" y="92" width="12" height="134" fill="#475569" />
          <rect x="34" y="76" width="18" height="58" rx="4" fill="#f1f5f9" />
          <rect x="52" y="114" width="38" height="7" rx="3" fill="#f97316" />
          <rect x="348" y="92" width="12" height="134" fill="#475569" />
          <rect x="348" y="76" width="18" height="58" rx="4" fill="#f1f5f9" />
          <rect x="310" y="114" width="38" height="7" rx="3" fill="#22d3ee" />
          <g transform="rotate(-18 148 182)">
            <circle cx="148" cy="144" r="14" fill="#22d3ee" />
            <rect x="136" y="160" width="24" height="44" rx="7" fill="#38bdf8" />
            <line x1="158" y1="168" x2="184" y2="128" stroke="#38bdf8" stroke-width="9" stroke-linecap="round" />
          </g>
          <g transform="rotate(14 252 178)">
            <circle cx="252" cy="140" r="14" fill="#a855f7" />
            <rect x="240" y="156" width="24" height="44" rx="7" fill="#f43f5e" />
            <line x1="242" y1="164" x2="218" y2="124" stroke="#f43f5e" stroke-width="9" stroke-linecap="round" />
          </g>
          <circle cx="200" cy="96" r="22" fill="#f97316" stroke="#050816" stroke-width="3" />
          <path d="M178 96 h44 M200 74 v44" stroke="#050816" stroke-width="2.5" />
        </svg>`;
    case 'chess':
      return `
        <svg viewBox="0 0 400 300" class="game-cover-svg" aria-hidden="true">
          <defs>
            <radialGradient id="chess-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.22" />
              <stop offset="55%" stop-color="#a855f7" stop-opacity="0.14" />
              <stop offset="100%" stop-color="#050816" stop-opacity="0" />
            </radialGradient>
            <pattern id="chess-board" width="56" height="56" patternUnits="userSpaceOnUse" x="88" y="38">
              <rect width="56" height="56" fill="#0f172a" />
              <rect width="28" height="28" fill="#1e293b" />
              <rect x="28" y="28" width="28" height="28" fill="#1e293b" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="#050816" />
          <rect width="400" height="300" fill="url(#chess-glow)" />
          <rect x="88" y="38" width="224" height="224" rx="10" fill="url(#chess-board)" stroke="#22d3ee" stroke-width="2" stroke-opacity="0.55" />
          <g transform="translate(158, 90)">
            <path d="M22 108 h40 l-6 -42 h-28 z" fill="#f1f5f9" stroke="#050816" stroke-width="3" />
            <rect x="16" y="106" width="52" height="12" rx="4" fill="#f1f5f9" stroke="#050816" stroke-width="3" />
            <rect x="24" y="54" width="36" height="12" rx="4" fill="#22d3ee" stroke="#050816" stroke-width="2.5" />
            <circle cx="42" cy="40" r="14" fill="#f1f5f9" stroke="#050816" stroke-width="3" />
            <path d="M42 12 v18 M34 20 h16" stroke="#22d3ee" stroke-width="5" stroke-linecap="round" />
          </g>
        </svg>`;
    default:
      return `
        <div style="width:100%;height:100%;background:linear-gradient(135deg,#080d1e,#141c38);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:16px;text-align:center;">
          ${ICONS.gamepad}
          <span style="font-size:13px;font-weight:600;color:#e2e8f0;">${escapeHtml(title)}</span>
        </div>`;
  }
}

const state = {
  baseGames: [],
  loading: true,
  loadError: '',
  navSection: 'all',
  searchQuery: '',
  activeGameId: null,
  reloadKey: 0,
  favorites: readStorageArray(FAVORITES_KEY),
  recentIds: readStorageArray(RECENT_KEY),
  showJsonModal: false,
  copiedJson: false,
  isFullscreen: false,
};

const appRoot = document.getElementById('app');
let nativeFullscreenActive = false;

function getNativeFullscreenElement() {
  return (
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    null
  );
}

function buildIframeAllow(rawAllow) {
  const base = rawAllow && String(rawAllow).trim() ? String(rawAllow).trim() : 'fullscreen *; autoplay *; gamepad *';
  const parts = base
    .split(';')
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      if (p.toLowerCase() === 'fullscreen') return 'fullscreen *';
      if (p.toLowerCase() === 'autoplay') return 'autoplay *';
      if (p.toLowerCase() === 'gamepad') return 'gamepad *';
      return p;
    });
  if (!parts.some((p) => p.toLowerCase().startsWith('fullscreen'))) {
    parts.unshift('fullscreen *');
  }
  if (!parts.some((p) => p.toLowerCase().startsWith('autoplay'))) {
    parts.push('autoplay *');
  }
  if (!parts.some((p) => p.toLowerCase().startsWith('gamepad'))) {
    parts.push('gamepad *');
  }
  return parts.join('; ');
}

function syncFullscreenUI() {
  const stage = document.getElementById('player-stage');
  const btn = document.querySelector('[data-role="fullscreen-btn"]');
  if (stage) {
    stage.classList.toggle('is-fullscreen', state.isFullscreen);
  }
  document.body.classList.toggle('player-fullscreen', state.isFullscreen && Boolean(stage));
  if (btn) {
    btn.setAttribute('aria-pressed', state.isFullscreen ? 'true' : 'false');
    btn.innerHTML = `${state.isFullscreen ? ICONS.minimize : ICONS.maximize} ${state.isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}`;
  }
}

async function exitFullscreenMode() {
  state.isFullscreen = false;
  nativeFullscreenActive = false;
  syncFullscreenUI();
  const nativeEl = getNativeFullscreenElement();
  if (nativeEl) {
    try {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        await document.webkitExitFullscreen();
      } else if (document.mozCancelFullScreen) {
        await document.mozCancelFullScreen();
      }
    } catch {
      // Ignore exit errors
    }
  }
}

function normalizeCatalogGames(games, loadedFromPublicDir) {
  return games.map((g) => {
    const src = g?.iframe?.src || '';
    let resolvedSrc = src;
    if (loadedFromPublicDir && src.startsWith('./games/')) {
      resolvedSrc = `./public/games/${src.slice('./games/'.length)}`;
    }

    const thumb = g?.thumbnail || '';
    const resolvedThumb = thumb.startsWith('/src/') ? `.${thumb}` : thumb;

    return {
      ...g,
      thumbnail: resolvedThumb,
      iframe: {
        ...g.iframe,
        src: resolvedSrc,
      },
    };
  });
}

async function loadCatalog() {
  state.loading = true;
  state.loadError = '';
  render();

  try {
    let response = await fetch('./games.json');
    let fromPublic = false;

    if (!response.ok) {
      response = await fetch('./public/games.json');
      fromPublic = true;
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const list = Array.isArray(data.games) ? data.games : [];
    state.baseGames = normalizeCatalogGames(list, fromPublic);
  } catch {
    state.loadError = 'Unable to load games.json. Please verify the JSON catalog is available.';
  } finally {
    state.loading = false;
    render();
  }
}

function getAllGames() {
  return state.baseGames;
}

function getFilteredGames() {
  let list = getAllGames();

  if (state.navSection === 'favorites') {
    list = list.filter((g) => state.favorites.includes(g.id));
  } else if (state.navSection === 'recent') {
    list = state.recentIds
      .map((id) => list.find((g) => g.id === id))
      .filter(Boolean);
  }

  const q = state.searchQuery.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.controls.toLowerCase().includes(q)
    );
  }

  return list;
}

function launchGame(id) {
  exitFullscreenMode();
  state.activeGameId = id;
  state.reloadKey += 1;
  state.recentIds = [id, ...state.recentIds.filter((item) => item !== id)].slice(0, 12);
  writeStorageArray(RECENT_KEY, state.recentIds);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  window.setTimeout(() => {
    document.getElementById('active-game-iframe')?.focus();
  }, 150);
}

function toggleFavorite(id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter((item) => item !== id);
  } else {
    state.favorites = [...state.favorites, id];
  }
  writeStorageArray(FAVORITES_KEY, state.favorites);
  render();
}

function renderPlayer(activeGame) {
  const isFav = state.favorites.includes(activeGame.id);
  return `
    <section class="container player-section" aria-label="Playing ${escapeHtml(activeGame.title)}">
      <div class="player-shell${state.isFullscreen ? ' is-fullscreen' : ''}" id="player-stage">
        <div class="player-toolbar">
          <div class="player-meta-left">
            <button type="button" class="btn btn-secondary" data-action="close-player">
              ${ICONS.back}
              Back to Library
            </button>
            <div class="player-title-wrap">
              <h1 class="player-title">${escapeHtml(activeGame.title)}</h1>
              <p class="player-subtitle">${escapeHtml(activeGame.category)} · ${escapeHtml(activeGame.controls)}</p>
            </div>
          </div>

          <div class="player-actions">
            <button
              type="button"
              class="btn ${isFav ? 'btn-favorite-active' : 'btn-secondary'}"
              data-action="toggle-favorite"
              data-id="${escapeHtml(activeGame.id)}"
              aria-pressed="${isFav ? 'true' : 'false'}"
            >
              ${isFav ? ICONS.heartFilled : ICONS.heart}
              ${isFav ? 'Favorited' : 'Favorite'}
            </button>
            <button type="button" class="btn btn-secondary" data-action="reload-player">
              ${ICONS.reload}
              Reload
            </button>
            <button
              type="button"
              class="btn btn-primary"
              data-action="toggle-fullscreen"
              data-role="fullscreen-btn"
              aria-pressed="${state.isFullscreen ? 'true' : 'false'}"
            >
              ${state.isFullscreen ? ICONS.minimize : ICONS.maximize}
              ${state.isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
          </div>
        </div>

        <div class="player-frame-wrap" data-action="focus-frame">
          <iframe
            id="active-game-iframe"
            class="player-iframe"
            src="${escapeHtml(activeGame.iframe.src)}"
            title="${escapeHtml(activeGame.iframe.title || activeGame.title)}"
            frameborder="${escapeHtml(activeGame.iframe.frameborder || '0')}"
            scrolling="${escapeHtml(activeGame.iframe.scrolling || 'no')}"
            allow="${escapeHtml(buildIframeAllow(activeGame.iframe.allow))}"
            allowfullscreen
            webkitallowfullscreen
            mozallowfullscreen
            ${activeGame.iframe.sandbox ? `sandbox="${escapeHtml(activeGame.iframe.sandbox)}"` : ''}
          ></iframe>
        </div>

        <div class="player-footer-bar">
          <span>Click inside the game frame if keyboard controls do not respond immediately.</span>
        </div>
      </div>
    </section>
  `;
}

function renderHero(featuredGame) {
  return `
    <section class="container hero-section">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="hero-kicker">Unblocked HTML5 Arcade</p>
          <h1 class="hero-title">Instant browser games, powered by a JSON iframe catalog.</h1>
          <p class="hero-desc">
            Every title is stored cleanly as an iframe entry in a single JSON file.
          </p>
          <div class="hero-actions">
            ${
              featuredGame
                ? `<button type="button" class="btn btn-primary btn-lg" data-action="launch-game" data-id="${escapeHtml(featuredGame.id)}">
                    ${ICONS.play}
                    Play ${escapeHtml(featuredGame.title)}
                  </button>`
                : ''
            }
            <button type="button" class="btn btn-secondary btn-lg" data-action="scroll-library">
              Browse Catalog
            </button>
          </div>
        </div>

        <div class="hero-media-col">
          <div class="hero-banner-card">
            <img
              src="${HERO_BANNER_SRC}"
              alt="Retro-modern gaming desk setup"
              referrerpolicy="no-referrer"
              class="hero-banner-img"
              onerror="this.style.display='none';this.nextElementSibling.style.display='block';"
            />
            <div class="hero-banner-fallback" style="display:none;"></div>
            <div class="hero-scrim"></div>
            ${
              featuredGame
                ? `<div class="hero-overlay-content">
                    <div>
                      <p class="hero-spot-title">${escapeHtml(featuredGame.title)}</p>
                      <p class="hero-spot-meta">${escapeHtml(featuredGame.category)} · ${escapeHtml(featuredGame.controls)}</p>
                    </div>
                    <button type="button" class="btn btn-primary" data-action="launch-game" data-id="${escapeHtml(featuredGame.id)}">
                      Launch
                    </button>
                  </div>`
                : ''
            }
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCatalogGrid(filteredGames) {
  if (state.loading) {
    let skeletons = '';
    for (let i = 0; i < 8; i += 1) {
      skeletons += `
        <div class="skeleton-card">
          <div class="skeleton-media"></div>
          <div class="skeleton-body">
            <div class="skeleton-line" style="width:66%;"></div>
            <div class="skeleton-line" style="width:45%;"></div>
            <div class="skeleton-line" style="height:36px;margin-top:8px;"></div>
          </div>
        </div>`;
    }
    return `<div class="games-grid">${skeletons}</div>`;
  }

  if (state.loadError) {
    return `
      <div class="state-card">
        <p class="state-text" style="color:#fda4af;">${escapeHtml(state.loadError)}</p>
        <button type="button" class="btn btn-primary" data-action="retry-load">Retry Loading Catalog</button>
      </div>`;
  }

  if (filteredGames.length === 0) {
    if (getAllGames().length === 0) {
      return `
        <div class="state-card">
          <p class="state-title">No games in catalog</p>
          <p class="state-text">Add game iframe entries to public/games.json to populate the library.</p>
        </div>`;
    }

    const emptyHint =
      state.navSection === 'favorites'
        ? 'Mark games as favorites to keep quick access to them here.'
        : state.navSection === 'recent'
        ? 'Launch any game from the catalog and it will appear here.'
        : 'Try clearing your search term or selecting All categories.';

    return `
      <div class="state-card">
        <p class="state-title">No matching games found</p>
        <p class="state-text">${emptyHint}</p>
        <button type="button" class="btn btn-primary" data-action="reset-filters">Show All Games</button>
      </div>`;
  }

  const cards = filteredGames
    .map((game) => {
      const isFav = state.favorites.includes(game.id);
      const isPlaying = state.activeGameId === game.id;
      const coverHtml = game.thumbnail
        ? `<img
            src="${escapeHtml(game.thumbnail)}"
            alt="${escapeHtml(game.title)} game cover"
            referrerpolicy="no-referrer"
            loading="lazy"
            class="game-cover-img"
            onerror="this.parentNode.innerHTML=window.__fallbackCover('${escapeHtml(game.coverStyle || '')}','${escapeHtml(game.title)}');"
          />`
        : getGeometricCoverSvg(game.coverStyle, game.title);

      return `
        <article class="game-card ${isPlaying ? 'playing' : ''}">
          <button
            type="button"
            class="game-cover-btn"
            data-action="launch-game"
            data-id="${escapeHtml(game.id)}"
            aria-label="Launch ${escapeHtml(game.title)}"
          >
            ${coverHtml}
          </button>

          <div class="game-card-body">
            <div class="game-card-top">
              <h3 class="game-card-title">${escapeHtml(game.title)}</h3>
              <div class="card-icon-actions">
                <button
                  type="button"
                  class="icon-btn ${isFav ? 'favorited' : ''}"
                  data-action="toggle-favorite"
                  data-id="${escapeHtml(game.id)}"
                  aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}"
                >
                  ${isFav ? ICONS.heartFilled : ICONS.heart}
                </button>
              </div>
            </div>

            <div class="game-card-meta">
              <span>${escapeHtml(game.category)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(game.controls)}</span>
            </div>

            <p class="game-card-desc">${escapeHtml(game.description)}</p>

            <button
              type="button"
              class="play-btn ${isPlaying ? 'playing' : ''}"
              data-action="launch-game"
              data-id="${escapeHtml(game.id)}"
            >
              ${isPlaying ? 'Now Playing' : 'Play Game'}
            </button>
          </div>
        </article>`;
    })
    .join('');

  return `<div class="games-grid">${cards}</div>`;
}

function renderModals() {
  let html = '';

  if (state.showJsonModal) {
    const formattedJson = JSON.stringify({ games: getAllGames() }, null, 2);
    html += `
      <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="json-modal-title" data-action="backdrop-close">
        <div class="modal-panel wide">
          <div class="modal-header">
            <div>
              <h2 id="json-modal-title" class="modal-title">games.json Iframe Catalog</h2>
              <p class="modal-subtitle">Every game is stored with its iframe source, sandbox, and embed attributes.</p>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button type="button" class="btn btn-secondary" data-action="copy-json">
                ${state.copiedJson ? ICONS.check : ICONS.copy}
                ${state.copiedJson ? 'Copied' : 'Copy JSON'}
              </button>
              <button type="button" class="btn btn-primary" data-action="download-json">
                ${ICONS.download}
                Download games.json
              </button>
              <button type="button" class="icon-btn" data-action="close-modals" aria-label="Close dialog">
                ${ICONS.close}
              </button>
            </div>
          </div>

          <div class="json-viewer-wrap">
            <pre class="json-pre">${escapeHtml(formattedJson)}</pre>
          </div>
        </div>
      </div>`;
  }

  return html;
}

window.__fallbackCover = getGeometricCoverSvg;

function render() {
  if (!appRoot) return;

  const allGames = getAllGames();
  const activeGame = allGames.find((g) => g.id === state.activeGameId) || null;
  const featuredGame = allGames.find((g) => g.featured) || allGames[0] || null;
  const filteredGames = getFilteredGames();

  const headingLabel =
    state.navSection === 'favorites'
      ? 'Favorite Games'
      : state.navSection === 'recent'
      ? 'Recently Played'
      : 'Game Library';

  appRoot.innerHTML = `
    <div id="top" class="app-shell">
      <header class="site-header">
        <div class="container header-inner">
          <a href="#top" class="brand-wordmark" data-action="go-home">CR's Unblocked Games</a>

          <nav class="primary-nav" aria-label="Primary navigation">
            <button type="button" class="nav-link ${state.navSection === 'all' && !activeGame ? 'active' : ''}" data-action="nav-section" data-section="all">All Games</button>
            <button type="button" class="nav-link ${state.navSection === 'recent' && !activeGame ? 'active' : ''}" data-action="nav-section" data-section="recent">Recently Played</button>
            <button type="button" class="nav-link ${state.navSection === 'favorites' && !activeGame ? 'active' : ''}" data-action="nav-section" data-section="favorites">Favorites</button>
          </nav>

          <button type="button" class="btn btn-primary" data-action="open-json-modal">
            JSON Catalog
          </button>
        </div>
      </header>

      <main class="main-content">
        ${activeGame ? renderPlayer(activeGame) : renderHero(featuredGame)}

        <div class="container mobile-nav">
          <button type="button" class="mobile-nav-btn ${state.navSection === 'all' ? 'active' : ''}" data-action="nav-section" data-section="all">All Games</button>
          <button type="button" class="mobile-nav-btn ${state.navSection === 'recent' ? 'active' : ''}" data-action="nav-section" data-section="recent">Recently Played</button>
          <button type="button" class="mobile-nav-btn ${state.navSection === 'favorites' ? 'active' : ''}" data-action="nav-section" data-section="favorites">Favorites</button>
        </div>

        <section id="library" class="container catalog-section">
          <div class="catalog-toolbar">
            <div class="catalog-heading-group">
              <h2 class="catalog-heading">${headingLabel}</h2>
              <span class="catalog-count">${filteredGames.length} ${filteredGames.length === 1 ? 'game' : 'games'}</span>
            </div>

            <div class="catalog-filters">
              <div class="search-box">
                <span class="search-icon">${ICONS.search}</span>
                <input
                  id="game-search-input"
                  type="search"
                  class="search-input"
                  placeholder="Search games..."
                  aria-label="Search games"
                  value="${escapeHtml(state.searchQuery)}"
                />
              </div>
            </div>
          </div>

          ${renderCatalogGrid(filteredGames)}
        </section>
      </main>

      <footer class="site-footer">
        <div class="container footer-inner">
          <span>CR's Unblocked Games · Pure HTML, CSS, JavaScript & JSON Iframe Catalog</span>
          <div class="footer-links">
            <button type="button" class="footer-link-btn" data-action="open-json-modal">Inspect games.json</button>
          </div>
        </div>
      </footer>

      ${renderModals()}
    </div>
  `;

  const searchInput = document.getElementById('game-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const target = e.target;
      const cursor = target.selectionStart;
      state.searchQuery = target.value;
      render();
      const restored = document.getElementById('game-search-input');
      if (restored) {
        restored.focus();
        if (typeof cursor === 'number') {
          restored.setSelectionRange(cursor, cursor);
        }
      }
    });
  }
}

appRoot?.addEventListener('click', async (e) => {
  const target = e.target;
  const actionEl = target.closest('[data-action]');
  if (!actionEl) return;

  const action = actionEl.getAttribute('data-action');
  if (action === 'backdrop-close' && target !== actionEl) return;

  switch (action) {
    case 'go-home':
      e.preventDefault();
      await exitFullscreenMode();
      state.activeGameId = null;
      state.navSection = 'all';
      render();
      break;
    case 'nav-section':
      await exitFullscreenMode();
      state.activeGameId = null;
      state.navSection = actionEl.getAttribute('data-section') || 'all';
      render();
      break;
    case 'launch-game': {
      const id = actionEl.getAttribute('data-id');
      if (id) launchGame(id);
      break;
    }
    case 'close-player':
      await exitFullscreenMode();
      state.activeGameId = null;
      render();
      break;
    case 'reload-player': {
      const frame = document.getElementById('active-game-iframe');
      if (frame) {
        const src = frame.getAttribute('src');
        frame.setAttribute('src', src || '');
        frame.focus();
      }
      break;
    }
    case 'toggle-fullscreen': {
      const stage = document.getElementById('player-stage');
      if (!stage) break;
      if (state.isFullscreen || getNativeFullscreenElement()) {
        await exitFullscreenMode();
      } else {
        // Apply viewport-fill fullscreen immediately so it always works even when native fullscreen is blocked
        state.isFullscreen = true;
        syncFullscreenUI();
        try {
          if (stage.requestFullscreen) {
            await stage.requestFullscreen();
          } else if (stage.webkitRequestFullscreen) {
            await stage.webkitRequestFullscreen();
          } else if (stage.mozRequestFullScreen) {
            await stage.mozRequestFullScreen();
          }
        } catch {
          // Keep CSS viewport-fill fullscreen active when parent frame or browser blocks native fullscreen
        }
      }
      document.getElementById('active-game-iframe')?.focus();
      break;
    }
    case 'focus-frame':
      document.getElementById('active-game-iframe')?.focus();
      break;
    case 'toggle-favorite': {
      const id = actionEl.getAttribute('data-id');
      if (id) toggleFavorite(id);
      break;
    }
    case 'scroll-library':
      document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' });
      break;
    case 'retry-load':
      loadCatalog();
      break;
    case 'reset-filters':
      state.navSection = 'all';
      state.searchQuery = '';
      render();
      break;
    case 'open-json-modal':
      state.copiedJson = false;
      state.showJsonModal = true;
      render();
      break;
    case 'close-modals':
    case 'backdrop-close':
      state.showJsonModal = false;
      render();
      break;
    case 'copy-json': {
      const formattedJson = JSON.stringify({ games: getAllGames() }, null, 2);
      try {
        await navigator.clipboard.writeText(formattedJson);
        state.copiedJson = true;
        render();
        window.setTimeout(() => {
          state.copiedJson = false;
          render();
        }, 1800);
      } catch {
        // Ignore clipboard errors in restricted frames
      }
      break;
    }
    case 'download-json': {
      const formattedJson = JSON.stringify({ games: getAllGames() }, null, 2);
      const blob = new Blob([formattedJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'games.json';
      a.click();
      URL.revokeObjectURL(url);
      break;
    }
    default:
      break;
  }
});

function handleNativeFullscreenChange() {
  if (getNativeFullscreenElement()) {
    nativeFullscreenActive = true;
    state.isFullscreen = true;
    syncFullscreenUI();
  } else if (nativeFullscreenActive) {
    nativeFullscreenActive = false;
    state.isFullscreen = false;
    syncFullscreenUI();
  }
}

document.addEventListener('fullscreenchange', handleNativeFullscreenChange);
document.addEventListener('webkitfullscreenchange', handleNativeFullscreenChange);
document.addEventListener('mozfullscreenchange', handleNativeFullscreenChange);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.showJsonModal) {
      state.showJsonModal = false;
      render();
    } else if (state.isFullscreen && !getNativeFullscreenElement()) {
      state.isFullscreen = false;
      syncFullscreenUI();
    }
  }
});

loadCatalog();

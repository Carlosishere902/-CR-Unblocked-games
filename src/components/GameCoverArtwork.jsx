import React, { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

function GeometricCover({ coverStyle, title }) {
  switch (coverStyle) {
    case 'minesweeper':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full bg-[#0f172a]" aria-hidden="true">
          <defs>
            <pattern id="ms-grid" width="44" height="44" patternUnits="userSpaceOnUse" x="24" y="18">
              <rect width="38" height="38" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="400" height="300" fill="#0b1120" />
          <rect x="24" y="18" width="352" height="264" fill="url(#ms-grid)" />
          <rect x="68" y="62" width="38" height="38" rx="6" fill="#0f172a" stroke="#1e293b" />
          <text x="87" y="88" textAnchor="middle" fill="#38bdf8" fontSize="20" fontWeight="800" fontFamily="monospace">1</text>
          <rect x="112" y="62" width="38" height="38" rx="6" fill="#0f172a" stroke="#1e293b" />
          <text x="131" y="88" textAnchor="middle" fill="#10b981" fontSize="20" fontWeight="800" fontFamily="monospace">2</text>
          <rect x="156" y="62" width="38" height="38" rx="6" fill="#292524" stroke="#f59e0b" strokeWidth="2" />
          <path d="M170 71 v20 M170 71 l14 6 l-14 6" stroke="#f59e0b" strokeWidth="2.5" fill="#f59e0b" />
          <rect x="112" y="106" width="38" height="38" rx="6" fill="#0f172a" stroke="#1e293b" />
          <text x="131" y="132" textAnchor="middle" fill="#f87171" fontSize="20" fontWeight="800" fontFamily="monospace">3</text>
          <rect x="200" y="150" width="38" height="38" rx="6" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1.5" />
          <circle cx="219" cy="169" r="9" fill="#f8fafc" />
          <path d="M219 156 v26 M206 169 h26" stroke="#f8fafc" strokeWidth="2.5" />
        </svg>
      );

    case 'flappy':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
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
        </svg>
      );

    case 'dino':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#0f172a" />
          <path d="M0 220 Q120 180 240 220 T400 210 L400 300 L0 300 Z" fill="#131c2e" />
          <line x1="0" y1="235" x2="400" y2="235" stroke="#334155" strokeWidth="2" />
          <rect x="76" y="170" width="42" height="65" rx="8" fill="#f59e0b" />
          <rect x="104" y="180" width="8" height="8" rx="2" fill="#0b1120" />
          <rect x="220" y="188" width="24" height="47" rx="5" fill="#ef4444" />
          <rect x="275" y="172" width="26" height="63" rx="5" fill="#ef4444" />
          <rect x="315" y="112" width="44" height="22" rx="6" fill="#38bdf8" />
        </svg>
      );

    case 'pong':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#0f172a" />
          <line x1="200" y1="16" x2="200" y2="284" stroke="#334155" strokeWidth="3" strokeDasharray="10 10" />
          <rect x="28" y="88" width="14" height="92" rx="7" fill="#38bdf8" />
          <rect x="358" y="128" width="14" height="92" rx="7" fill="#f59e0b" />
          <circle cx="228" cy="142" r="10" fill="#f8fafc" />
          <line x1="150" y1="166" x2="215" y2="146" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );

    case 'memory':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#0f172a" />
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => {
              const x = 44 + col * 82;
              const y = 34 + row * 80;
              const active = (col === 1 && row === 1) || (col === 2 && row === 1);
              const matched = col === 0 && row === 0;
              return (
                <g key={`${col}-${row}`}>
                  <rect
                    x={x}
                    y={y}
                    width="68"
                    height="68"
                    rx="10"
                    fill={matched ? '#064e3b' : active ? '#131c2e' : '#1e293b'}
                    stroke={matched ? '#10b981' : active ? '#f59e0b' : '#334155'}
                    strokeWidth="2"
                  />
                  {active && (
                    <polygon
                      points={`${x + 34},${y + 18} ${x + 50},${y + 34} ${x + 34},${y + 50} ${x + 18},${y + 34}`}
                      fill="#f59e0b"
                    />
                  )}
                  {matched && (
                    <circle cx={x + 34} cy={y + 34} r="13" fill="#34d399" />
                  )}
                </g>
              );
            })
          )}
        </svg>
      );

    default:
      return (
        <div className="w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <Gamepad2 className="w-10 h-10 text-amber-400" />
          <span className="text-sm font-semibold text-slate-200 line-clamp-1">{title}</span>
        </div>
      );
  }
}

export function GameCoverArtwork({ title, thumbnail, coverStyle }) {
  const [imgError, setImgError] = useState(false);

  if (thumbnail && !imgError) {
    return (
      <img
        src={thumbnail}
        alt={`${title} game cover`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
      />
    );
  }

  return <GeometricCover coverStyle={coverStyle} title={title} />;
}

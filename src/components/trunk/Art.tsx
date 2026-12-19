// Hand-drawn (SVG/CSS) objects that sit inside the trunk and on the desk.
// Pure presentational components: no state, safe to render on the server.

import Image from "next/image";

const parchment = "#e8dcc0";
const parchmentDark = "#c9b78f";
const gold = "#d4af6a";
const wax = "#8e1f22";

export function IdCardArt({ photo, name }: { photo: string; name: string }) {
  return (
    <div className="relative mx-auto w-[88%] max-w-[230px] -rotate-3 rounded-xl bg-[#efe6cf] p-2.5 shadow-[0_14px_28px_-10px_rgba(0,0,0,.8)]">
      <div className="mb-2 flex items-center justify-between gap-2 rounded-t-md bg-[#6b1d20] px-2 py-1 text-[9px] font-semibold tracking-[0.2em] text-[#f1d79a]">
        <span>STUDENT</span>
        <span>AIML</span>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded bg-[#d9cba8]">
          <Image src={photo} alt="" fill sizes="48px" className="object-cover object-top" />
        </div>
        <div className="min-w-0 space-y-1">
          <p className="font-serif text-[8px] font-bold uppercase leading-tight text-[#2a1a12] sm:text-[10px]">{name.split(" ").map((w) => <span key={w} className="block">{w}</span>)}</p>
          <div className="h-1 w-16 rounded bg-[#2a1a12]/25" />
          <div className="h-1 w-12 rounded bg-[#2a1a12]/20" />
          <div className="flex gap-[2px] pt-1">
            {Array.from({ length: 18 }, (_, i) => (
              <span key={i} className="h-3 bg-[#2a1a12]/70" style={{ width: i % 3 === 0 ? 2 : 1 }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MapArt({ pins }: { pins: number }) {
  const spots = [
    [70, 60], [150, 45], [230, 80], [300, 50], [340, 105], [120, 110], [260, 120],
  ].slice(0, Math.max(1, pins));
  const path = spots.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <svg viewBox="0 0 400 160" className="h-full w-full rotate-1 drop-shadow-[0_14px_14px_rgba(0,0,0,.7)]" aria-hidden>
      <defs>
        <radialGradient id="mapShade" cx="50%" cy="50%" r="70%">
          <stop offset="60%" stopColor={parchment} />
          <stop offset="100%" stopColor={parchmentDark} />
        </radialGradient>
      </defs>
      <path d="M8 10 L60 6 L120 12 L200 5 L280 11 L340 6 L392 12 L388 80 L394 150 L320 154 L240 148 L160 155 L80 149 L10 154 L14 80 Z" fill="url(#mapShade)" />
      {[133, 266].map((x) => <line key={x} x1={x} y1="8" x2={x} y2="152" stroke="#000" strokeOpacity=".08" />)}
      <line x1="10" y1="80" x2="390" y2="80" stroke="#000" strokeOpacity=".06" />
      <path d="M30 130 C 70 100, 90 140, 140 120 S 210 90, 250 135" fill="none" stroke="#6d8f8a" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" />
      <path d={path} fill="none" stroke="#5a3d22" strokeWidth="2" strokeDasharray="5 5" />
      {spots.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="9" fill={wax} />
          <text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#f1d79a">{i + 1}</text>
        </g>
      ))}
      <g transform="translate(360 30)" stroke="#5a3d22" fill="none" strokeWidth="1.2">
        <circle r="14" />
        <path d="M0 -18 L4 0 L0 18 L-4 0 Z" fill="#5a3d22" />
        <text y="-21" textAnchor="middle" fontSize="8" fill="#5a3d22" stroke="none">N</text>
      </g>
    </svg>
  );
}

export function SpellbookArt() {
  return (
    <svg viewBox="0 0 160 190" className="h-full w-full -rotate-6 drop-shadow-[0_16px_14px_rgba(0,0,0,.75)]" aria-hidden>
      <rect x="22" y="12" width="122" height="170" rx="6" fill="#d8ccb0" />
      <rect x="14" y="8" width="126" height="172" rx="6" fill="#1f3a2e" />
      <rect x="14" y="8" width="14" height="172" rx="4" fill="#16291f" />
      <rect x="36" y="22" width="92" height="144" rx="4" fill="none" stroke={gold} strokeOpacity=".7" />
      <rect x="42" y="28" width="80" height="132" rx="3" fill="none" stroke={gold} strokeOpacity=".35" strokeDasharray="2 3" />
      <g transform="translate(82 82)" fill="none" stroke={gold} strokeWidth="1.5">
        <circle r="22" />
        <path d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill={gold} fillOpacity=".25" />
      </g>
      <text x="82" y="136" textAnchor="middle" fontFamily="var(--font-cinzel)" fontSize="13" letterSpacing="3" fill={gold}>SPELLS</text>
      <path d="M110 180 L110 190 L116 185 L122 190 L122 180 Z" fill={wax} />
    </svg>
  );
}

export function ScrollArt() {
  return (
    <svg viewBox="0 0 190 150" className="h-full w-full rotate-3 drop-shadow-[0_14px_12px_rgba(0,0,0,.75)]" aria-hidden>
      <rect x="28" y="22" width="134" height="106" fill={parchment} />
      {[40, 52, 64, 76, 88, 100, 112].map((y, i) => (
        <line key={y} x1="42" y1={y} x2={i % 3 === 2 ? 120 : 148} y2={y} stroke="#5a3d22" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
      ))}
      {[18, 172].map((x) => (
        <g key={x}>
          <rect x={x - 12} y="14" width="24" height="122" rx="12" fill={parchmentDark} />
          <rect x={x - 12} y="14" width="24" height="122" rx="12" fill="url(#scrollRoll)" />
          <rect x={x - 4} y="6" width="8" height="138" rx="3" fill="#5a3d22" />
        </g>
      ))}
      <defs>
        <linearGradient id="scrollRoll" x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".25" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".15" />
          <stop offset="1" stopColor="#000" stopOpacity=".3" />
        </linearGradient>
      </defs>
      <circle cx="132" cy="112" r="13" fill={wax} />
      <circle cx="132" cy="112" r="8" fill="none" stroke="#5c1014" strokeWidth="2" />
    </svg>
  );
}

export function PhotosArt() {
  const frames = [
    { r: -12, x: 18, y: 26, c: "#2c3545" },
    { r: 8, x: 62, y: 14, c: "#3b2c3e" },
    { r: -2, x: 40, y: 40, c: "#24382f" },
  ];
  return (
    <svg viewBox="0 0 180 170" className="h-full w-full drop-shadow-[0_14px_12px_rgba(0,0,0,.75)]" aria-hidden>
      {frames.map((f, i) => (
        <g key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.r} 50 60)`}>
          <rect width="100" height="118" rx="3" fill="#f4efe3" />
          <rect x="8" y="8" width="84" height="82" fill={f.c} />
          <circle cx="50" cy="42" r="12" fill="#fff" fillOpacity=".12" />
          <path d="M8 90 L36 62 L56 78 L72 66 L92 86 L92 90 Z" fill="#fff" fillOpacity=".1" />
        </g>
      ))}
      <text x="90" y="150" textAnchor="middle" fontFamily="var(--font-cinzel)" fontSize="10" letterSpacing="2" fill="#2a1a12">× 6</text>
    </svg>
  );
}

export function LetterArt() {
  return (
    <svg viewBox="0 0 190 140" className="h-full w-full -rotate-6 drop-shadow-[0_14px_12px_rgba(0,0,0,.75)]" aria-hidden>
      <rect x="10" y="16" width="170" height="108" rx="4" fill="#efe6cf" />
      <path d="M10 18 L95 80 L180 18" fill="none" stroke="#b8a57c" strokeWidth="2" />
      <path d="M10 122 L72 66 M180 122 L118 66" stroke="#b8a57c" strokeWidth="1.5" />
      <g transform="translate(95 80)">
        <path d="M0 -20 C 12 -22, 22 -10, 20 2 C 22 14, 8 22, -2 20 C -14 22, -22 10, -20 -2 C -22 -14, -10 -22, 0 -20 Z" fill={wax} />
        <circle r="12" fill="none" stroke="#5c1014" strokeWidth="2" />
        <text y="4.5" textAnchor="middle" fontFamily="var(--font-cinzel)" fontSize="11" fontWeight="700" fill="#5c1014">AG</text>
      </g>
      <text x="22" y="112" fontFamily="var(--font-cinzel)" fontSize="9" letterSpacing="1.5" fill="#5a3d22">OWL POST</text>
    </svg>
  );
}

export function CrystalBallArt() {
  return (
    <svg viewBox="0 0 160 170" className="h-full w-full drop-shadow-[0_14px_14px_rgba(0,0,0,.75)]" aria-hidden>
      <defs>
        <radialGradient id="orb" cx="40%" cy="35%" r="65%">
          <stop offset="0" stopColor="#c9d8ff" stopOpacity=".9" />
          <stop offset=".35" stopColor="#6a5acd" stopOpacity=".7" />
          <stop offset="1" stopColor="#1b1440" stopOpacity=".95" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="72" r="70" fill="#6a5acd" opacity=".18" className="orb-pulse" />
      <path d="M44 128 L116 128 L126 156 L34 156 Z" fill="#8a6a30" />
      <rect x="30" y="152" width="100" height="10" rx="3" fill="#6b5226" />
      <circle cx="80" cy="76" r="54" fill="url(#orb)" />
      <ellipse cx="62" cy="52" rx="16" ry="9" fill="#fff" opacity=".35" transform="rotate(-30 62 52)" />
      <g fill="#f1d79a" className="orb-twinkle">
        <path d="M96 86 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <circle cx="70" cy="96" r="1.6" />
        <circle cx="104" cy="62" r="1.2" />
      </g>
    </svg>
  );
}

/* ---------- Desk props (decorative, hidden on small screens) ---------- */

export function CandleArt() {
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <circle cx="60" cy="60" r="56" fill="#3a2a1a" />
      <circle cx="60" cy="60" r="44" fill="#2a1d12" />
      <circle cx="60" cy="60" r="26" fill="#ece3cc" />
      <circle cx="60" cy="60" r="20" fill="#f6f0dd" />
      <circle cx="60" cy="60" r="6" fill="#ffd27a" className="flame" />
      <circle cx="60" cy="60" r="2.5" fill="#fff6dc" />
    </svg>
  );
}

export function InkwellArt() {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
      <circle cx="58" cy="100" r="40" fill="#141a24" stroke="#3a4558" strokeWidth="4" />
      <circle cx="58" cy="100" r="22" fill="#05070b" />
      <path d="M60 98 C 100 70, 150 30, 192 6 C 160 40, 120 74, 66 104 Z" fill="#e9e2cf" opacity=".9" />
      <path d="M66 102 L 188 10" stroke="#b8a57c" strokeWidth="1.5" />
    </svg>
  );
}

export function BooksArt() {
  const books = [
    { w: 150, c: "#4a1f22", r: -4 },
    { w: 140, c: "#1f3a2e", r: 3 },
    { w: 156, c: "#2b2f4a", r: -1 },
  ];
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      {books.map((b, i) => (
        <g key={i} transform={`rotate(${b.r} 100 100) translate(${100 - b.w / 2} ${40 + i * 6})`}>
          <rect width={b.w} height="120" rx="5" fill="#d8ccb0" />
          <rect width={b.w - 6} height="120" rx="5" fill={b.c} />
          <rect x="10" y="10" width={b.w - 26} height="100" rx="3" fill="none" stroke={gold} strokeOpacity=".4" />
        </g>
      ))}
    </svg>
  );
}

export function WatchArt() {
  return (
    <svg viewBox="0 0 140 170" className="h-full w-full" aria-hidden>
      <path d="M70 30 C 40 10, 20 -10, 0 0" fill="none" stroke="#a98a4c" strokeWidth="3" strokeDasharray="4 3" />
      <circle cx="70" cy="36" r="8" fill="none" stroke="#c9a35c" strokeWidth="4" />
      <circle cx="70" cy="100" r="58" fill="#b8913f" />
      <circle cx="70" cy="100" r="50" fill="#efe6cf" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={70 + Math.sin(a) * 42} y1={100 - Math.cos(a) * 42} x2={70 + Math.sin(a) * 46} y2={100 - Math.cos(a) * 46} stroke="#2a1a12" strokeWidth="2" />;
      })}
      <line x1="70" y1="100" x2="70" y2="66" stroke="#2a1a12" strokeWidth="3" strokeLinecap="round" className="watch-hand" />
      <line x1="70" y1="100" x2="92" y2="108" stroke="#2a1a12" strokeWidth="2" strokeLinecap="round" />
      <circle cx="70" cy="100" r="3" fill="#2a1a12" />
    </svg>
  );
}

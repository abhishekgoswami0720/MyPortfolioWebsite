// The closed lid of the trunk: leather, brass corners, stickers and the wax seal. Server Component.

import Image from "next/image";

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 60 60" className={`absolute h-10 w-10 sm:h-14 sm:w-14 ${className}`} aria-hidden>
      <path d="M0 0 H60 V14 H14 V60 H0 Z" fill="url(#brass)" />
      <circle cx="7" cy="7" r="3" fill="#5c4518" />
      <circle cx="36" cy="7" r="2" fill="#5c4518" />
      <circle cx="7" cy="36" r="2" fill="#5c4518" />
      <defs>
        <linearGradient id="brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2c27a" />
          <stop offset=".5" stopColor="#a8823e" />
          <stop offset="1" stopColor="#6e5222" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Lid({ name, photo }: { name: string; photo: string }) {
  return (
    <div className="lid-leather relative h-full w-full overflow-hidden rounded-[inherit]">
      {/* stitched border */}
      <div className="pointer-events-none absolute inset-3 rounded-[22px] border-2 border-dashed border-[#c9a35c]/25 sm:inset-5" />
      {/* straps */}
      <div className="lid-strap left-[18%]" />
      <div className="lid-strap right-[18%]" />

      <Corner className="left-0 top-0" />
      <Corner className="right-0 top-0 rotate-90" />
      <Corner className="bottom-0 right-0 rotate-180" />
      <Corner className="bottom-0 left-0 -rotate-90" />

      {/* Title, foil-stamped */}
      <div className="absolute inset-x-0 top-[30%] text-center">
        <p className="font-serif text-[10px] tracking-[0.55em] text-[#c9a35c]/80 sm:text-sm">{name.toUpperCase()}&apos;S</p>
        <p className="mt-1 font-serif text-5xl font-bold tracking-wide gold-text drop-shadow-[0_2px_0_rgba(0,0,0,.6)] sm:text-7xl md:text-8xl">Portfolio</p>
        <p className="mt-2 text-[10px] tracking-[0.4em] text-[#c9a35c]/60 sm:text-xs">EST. MATHURA · MMXXVI</p>
      </div>

      {/* Photo sticker */}
      <div className="sticker absolute right-[6%] top-[8%] w-[22%] max-w-[170px] rotate-[8deg]">
        <Image src={photo} alt="" width={640} height={616} priority className="h-auto w-full" />
      </div>

      {/* "Handle with care" label */}
      <div className="sticker absolute bottom-[12%] left-[7%] hidden -rotate-3 rounded-sm border border-dashed border-[#5a3d22]/50 bg-[#efe6cf] px-3 py-2 text-[#2a1a12] sm:block">
        <p className="text-[10px] font-bold tracking-[0.2em]">⚠ HANDLE WITH CARE</p>
        <p className="text-[8px] tracking-[0.2em] text-[#5a3d22]">ENCHANTED GOODS INSIDE</p>
        <div className="mt-1 flex gap-[2px]">
          {Array.from({ length: 26 }, (_, i) => <span key={i} className="h-2.5 bg-[#2a1a12]/80" style={{ width: i % 4 === 0 ? 2 : 1 }} />)}
        </div>
      </div>

      {/* Round stickers */}
      <div className="sticker absolute left-[8%] top-[10%] flex h-14 w-14 rotate-[-12deg] items-center justify-center rounded-full border-[3px] border-[#efe6cf] bg-[#1f3a2e] font-serif text-[11px] font-bold leading-tight text-[#f1d79a] sm:h-20 sm:w-20 sm:text-sm">
        <span className="text-center">AI<br />/ML</span>
      </div>
      <div className="sticker absolute bottom-[14%] right-[9%] hidden h-16 w-16 rotate-[14deg] items-center justify-center rounded-full border-[3px] border-[#efe6cf] bg-[#2b2f4a] text-center text-[9px] font-bold tracking-wider text-[#e9e2cf] sm:flex">
        LET&apos;S<br />COOK
      </div>
      <span className="absolute left-[30%] top-[16%] text-xl text-[#f1d79a]/70" aria-hidden>✦</span>
      <span className="absolute right-[34%] top-[22%] text-sm text-[#f1d79a]/50" aria-hidden>✦</span>

      {/* Wax seal + taped note */}
      <div className="absolute bottom-[10%] left-1/2 flex -translate-x-1/2 flex-col items-center">
        <div className="seal flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20">
          <span className="font-serif text-lg font-bold text-[#5c1014] sm:text-xl">AG</span>
        </div>
        <div className="note mt-3 rotate-[-3deg] px-4 py-1.5 font-serif text-[11px] font-bold tracking-[0.2em] text-[#2a1a12] sm:text-xs">
          TAP THE SEAL TO OPEN
        </div>
      </div>
    </div>
  );
}

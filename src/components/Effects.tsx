"use client";

import { useEffect, useRef } from "react";

// Fixed pseudo-random sparks, so server and client render the same HTML.
const rand = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
};
const sparks = Array.from({ length: 28 }, (_, i) => ({
  left: Math.round(rand(i, 1) * 100),
  delay: Math.round(rand(i, 2) * 14),
  duration: 10 + Math.round(rand(i, 3) * 12),
  size: 1 + Math.round(rand(i, 4) * 2),
}));

/** Background sparks, a soft "Lumos" glow that follows the cursor, and scroll reveals. */
export default function Effects() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (glow.current) {
        glow.current.style.background = `radial-gradient(420px circle at ${e.clientX}px ${e.clientY}px, rgba(212,175,106,0.07), transparent 70%)`;
      }
    };
    window.addEventListener("pointermove", move);

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("shown");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("pointermove", move);
      io.disconnect();
    };
  }, []);

  return (
    <>
      <div className="sparks" aria-hidden>
        {sparks.map((s, i) => (
          <span
            key={i}
            className="spark"
            style={{
              left: `${s.left}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>
      <div ref={glow} className="pointer-events-none fixed inset-0 z-0" aria-hidden />
    </>
  );
}

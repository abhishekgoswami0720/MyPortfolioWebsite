"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

export type TrunkItem = {
  key: string;
  label: string; // section name, e.g. "Projects"
  object: string; // what it is in the trunk, e.g. "Map"
  art: ReactNode;
  cell: string; // grid placement classes
};

export type TrunkPanel = { title: string; subtitle: string; body: ReactNode };

/* The open panel is stored in the URL hash (#projects), so links are shareable and the Back button closes a panel. */
const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const getHash = () => decodeURIComponent(window.location.hash.slice(1));
const getServerHash = () => "";

function clearHash() {
  history.pushState(null, "", window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export default function Trunk({
  lid,
  items,
  panels,
}: {
  lid: ReactNode;
  items: TrunkItem[];
  panels: Record<string, TrunkPanel>;
}) {
  const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
  const active = hash in panels ? hash : null;
  const [opened, setOpened] = useState(false);
  const isOpen = opened || active !== null;

  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const openPanel = useCallback((key: string, trigger?: HTMLElement | null) => {
    lastTrigger.current = trigger ?? null;
    window.location.hash = key;
  }, []);

  const closePanel = useCallback(() => {
    clearHash();
    lastTrigger.current?.focus();
  }, []);

  // While a panel is open: Esc closes it, the page behind can't scroll, focus moves into the panel.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePanel();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, closePanel]);

  const order = items.map((i) => i.key);
  const idx = active ? order.indexOf(active) : -1;
  const prev = idx >= 0 ? items[(idx - 1 + items.length) % items.length] : null;
  const next = idx >= 0 ? items[(idx + 1) % items.length] : null;

  return (
    <>
      <div className={`trunk ${isOpen ? "is-open" : ""}`}>
        {/* Inside of the trunk */}
        <div className="trunk-inside" aria-hidden={!isOpen} inert={!isOpen}>
          <div className="grid h-full grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:grid-rows-2">
            {items.map((it, i) => (
              <button
                key={it.key}
                type="button"
                onClick={(e) => openPanel(it.key, e.currentTarget)}
                className={`trunk-item group ${it.cell}`}
                style={{ "--i": i } as React.CSSProperties}
                aria-label={`${it.label}: open the ${it.object.toLowerCase()}`}
              >
                <span className="trunk-art">{it.art}</span>
                <span className="trunk-tag">
                  <span className="font-serif tracking-[0.18em] text-gold">{it.label}</span>
                  <span className="text-muted"> · {it.object}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Lid */}
        <div className="trunk-lid" aria-hidden={isOpen} inert={isOpen}>
          {lid}
          <button type="button" onClick={() => setOpened(true)} className="absolute inset-0 z-10 cursor-pointer rounded-[inherit]" aria-label="Open the trunk">
            <span className="sr-only">Open the trunk</span>
          </button>
        </div>
      </div>

      <div className="mt-6 flex h-6 justify-center">
        {isOpen && (
          <button type="button" onClick={() => { setOpened(false); if (active) clearHash(); }} className="text-xs tracking-[0.3em] text-muted transition hover:text-gold">
            CLOSE THE TRUNK
          </button>
        )}
      </div>

      {/* Panels: every panel is in the HTML (good for search engines); only the active one is shown */}
      <div className={`panel-backdrop ${active ? "is-shown" : ""}`} onClick={closePanel} aria-hidden />
      {items.map((it) => {
        const p = panels[it.key];
        const shown = active === it.key;
        return (
          <section
            key={it.key}
            id={`panel-${it.key}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`panel-${it.key}-title`}
            hidden={!shown}
            className="panel"
          >
            <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink-2/95 px-6 py-5 backdrop-blur sm:px-8">
              <div>
                <p className="text-[11px] tracking-[0.35em] text-gold-dim">{it.object.toUpperCase()}</p>
                <h2 id={`panel-${it.key}-title`} className="mt-1 font-serif text-2xl tracking-wide sm:text-3xl">{p.title}</h2>
                <p className="mt-1 text-sm italic text-muted">{p.subtitle}</p>
              </div>
              <button
                ref={shown ? closeBtn : undefined}
                type="button"
                onClick={closePanel}
                className="rounded-full border border-line px-3 py-1 text-sm text-muted transition hover:border-gold/50 hover:text-gold"
                aria-label="Close"
              >
                ✕
              </button>
            </header>
            <div className="px-6 py-7 sm:px-8">{p.body}</div>
            {prev && next && (
              <footer className="flex justify-between border-t border-line px-6 py-4 text-sm sm:px-8">
                <button type="button" onClick={() => openPanel(prev.key)} className="text-muted transition hover:text-gold">← {prev.label}</button>
                <button type="button" onClick={() => openPanel(next.key)} className="text-muted transition hover:text-gold">{next.label} →</button>
              </footer>
            )}
          </section>
        );
      })}
    </>
  );
}

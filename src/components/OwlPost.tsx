"use client";

import { useState } from "react";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const field =
  "w-full rounded-md border border-line bg-ink-2/80 px-4 py-3 text-parchment placeholder:text-muted/60 outline-none transition focus:border-gold/60 focus:ring-1 focus:ring-gold/40";

export default function OwlPost() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/owl-post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "The owl got lost. Please try again.");
      form.reset();
      setStatus({ kind: "sent" });
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div className="rounded-lg border border-line bg-ink-2/60 p-8 text-center">
        <p className="font-serif text-2xl gold-text">Your owl has taken flight.</p>
        <p className="mt-2 text-muted">Thanks for writing. I&apos;ll reply soon.</p>
        <button onClick={() => setStatus({ kind: "idle" })} className="mt-6 text-sm text-gold hover:underline">
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required maxLength={100} placeholder="Your name" className={field} aria-label="Your name" />
        <input name="email" type="email" required maxLength={200} placeholder="Your email" className={field} aria-label="Your email" />
      </div>
      <textarea name="message" required minLength={10} maxLength={3000} rows={5} placeholder="Your message…" className={field} aria-label="Message" />
      {/* Honeypot: hidden from people, bots fill it in */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="rounded-md border border-gold/60 bg-gold/10 px-6 py-3 font-serif tracking-widest text-gold transition hover:bg-gold hover:text-ink disabled:opacity-50"
        >
          {status.kind === "sending" ? "Sending…" : "Send Owl"}
        </button>
        {status.kind === "error" && <p className="text-sm text-red-300">{status.message}</p>}
      </div>
    </form>
  );
}

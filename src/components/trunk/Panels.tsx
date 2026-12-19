// Contents of each object's panel. Server Components: no JavaScript is shipped for these,
// except the contact form (OwlPost), which is a Client Component.

import Image from "next/image";
import OwlPost from "@/components/OwlPost";
import {
  about, certificates, education, experience, hackathons, links, profile, projects, skills,
} from "@/lib/content";

const chip = "rounded-full border border-line px-3 py-1 text-sm text-parchment/80";
const h3 = "font-serif text-xs tracking-[0.3em] text-gold";

export function AboutPanel() {
  return (
    <div className="grid gap-8 sm:grid-cols-[180px_1fr]">
      <div className="relative mx-auto aspect-[640/616] w-44 rotate-[-4deg] sm:w-full">
        <Image src={profile.photo} alt={`Photo of ${profile.name}`} fill sizes="200px" className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,.6)]" />
      </div>
      <div>
        <p className="font-serif text-3xl gold-text">{profile.name}</p>
        <p className="mt-1 text-muted">{profile.study}</p>
        <div className="mt-6 space-y-4 leading-relaxed text-parchment/80">
          {about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <dl className="mt-7 grid gap-4 text-sm sm:grid-cols-2">
          <div><dt className="text-muted">Based in</dt><dd className="mt-1">{profile.location}</dd></div>
          <div><dt className="text-muted">Email</dt><dd className="mt-1 break-all"><a href={`mailto:${profile.email}`} className="hover:text-gold">{profile.email}</a></dd></div>
        </dl>
      </div>
    </div>
  );
}

export function SkillsPanel() {
  return (
    <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
      {skills.map((s) => (
        <div key={s.school} className="bg-ink-2 p-5">
          <h3 className={h3}>{s.school.toUpperCase()}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {s.spells.map((sp) => <li key={sp} className={chip}>{sp}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function ProjectsPanel() {
  return (
    <ol className="space-y-5">
      {projects.map((p, i) => (
        <li key={p.name} className="group rounded-lg border border-line bg-ink/60 p-5 transition hover:border-gold/40">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#8e1f22] text-xs font-bold text-[#f1d79a]">{i + 1}</span>
            <h3 className="font-serif text-xl tracking-wide transition group-hover:text-gold">{p.name}</h3>
            <span className="text-sm italic text-muted">{p.oneLiner}</span>
            {p.note && <span className="ml-auto rounded border border-gold/30 px-2 py-0.5 text-[11px] tracking-wider text-gold">{p.note}</span>}
          </div>
          <p className="mt-3 leading-relaxed text-parchment/75">{p.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
            {p.tags.map((t) => <li key={t} className="rounded bg-ink-2 px-2 py-1">{t}</li>)}
          </ul>
          <div className="mt-4 flex gap-5 text-sm">
            <a href={p.repo} target="_blank" rel="noreferrer" className="text-gold hover:underline">Code ↗</a>
            {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="text-gold hover:underline">Live ↗</a>}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Timeline({ rows }: { rows: { when: string; what: string; where: string; detail: string }[] }) {
  return (
    <ol className="relative space-y-7 border-l border-line pl-7">
      {rows.map((t) => (
        <li key={t.what + t.where} className="relative">
          <span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_10px_2px_rgba(212,175,106,0.5)]" />
          <p className="font-serif text-[11px] tracking-[0.25em] text-gold-dim">{t.when.toUpperCase()}</p>
          <h4 className="mt-1 text-lg font-medium">{t.what} <span className="text-muted">· {t.where}</span></h4>
          <p className="mt-1 text-parchment/70">{t.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function ChroniclesPanel() {
  return (
    <div className="space-y-10">
      <div><h3 className={`${h3} mb-5`}>EXPERIENCE</h3><Timeline rows={experience} /></div>
      <div><h3 className={`${h3} mb-5`}>EDUCATION</h3><Timeline rows={education} /></div>
      <div>
        <h3 className={`${h3} mb-5`}>CERTIFICATES</h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {certificates.map((c) => (
            <li key={c.name} className="flex items-center gap-3 rounded-lg border border-line bg-ink/60 p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8e1f22] font-serif text-xs text-[#f1d79a]">✦</span>
              <div><p className="font-medium">{c.name}</p><p className="text-sm text-muted">{c.issuer}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HackathonsPanel() {
  return (
    <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3">
      {hackathons.map((h, i) => (
        <li key={h.name} className="rounded-sm bg-[#f4efe3] p-2 pb-3 shadow-[0_12px_24px_-10px_rgba(0,0,0,.8)]" style={{ rotate: `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg` }}>
          <div className="relative aspect-[4/3] overflow-hidden bg-[#2c3545]">
            {h.photo ? (
              <Image src={h.photo} alt={`${h.name}`} fill sizes="(min-width: 640px) 220px, 45vw" className="object-cover" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-1 text-center text-xs text-[#e9e2cf]/60">
                <span className="text-2xl">📷</span>
                <span>Photo coming soon</span>
              </div>
            )}
          </div>
          <p className="mt-2 px-1 font-serif text-sm font-bold leading-tight text-[#2a1a12]">{h.name}</p>
          {h.project && <p className="px-1 text-xs text-[#5a3d22]">Built: {h.project}</p>}
        </li>
      ))}
    </ul>
  );
}

export function ContactPanel() {
  return (
    <div className="space-y-6">
      <p className="text-parchment/80">
        Have an opportunity, a hackathon team spot or just want to say hi? Send an owl, or write to{" "}
        <a href={`mailto:${profile.email}`} className="break-all text-gold hover:underline">{profile.email}</a>.
      </p>
      <OwlPost />
    </div>
  );
}

export function LinksPanel() {
  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-lg border border-line bg-ink/60 px-5 py-4 transition hover:border-gold/50 hover:shadow-[0_0_30px_-12px_rgba(212,175,106,.5)]">
              <span>
                <span className="block font-serif tracking-wide text-parchment">{l.label}</span>
                <span className="text-sm text-muted">{l.handle}</span>
              </span>
              <span className="text-gold">↗</span>
            </a>
          </li>
        ))}
      </ul>
      {profile.resumeUrl && (
        <a href={profile.resumeUrl} className="mt-6 inline-block text-gold hover:underline">Download résumé →</a>
      )}
    </div>
  );
}

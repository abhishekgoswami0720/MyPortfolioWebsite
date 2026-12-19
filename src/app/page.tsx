import Effects from "@/components/Effects";
import OwlPost from "@/components/OwlPost";
import { about, profile, projects, skills, timeline } from "@/lib/content";

const nav = [
  { href: "#about", label: "About" },
  { href: "#spellbook", label: "Spellbook" },
  { href: "#artifacts", label: "Artifacts" },
  { href: "#chronicles", label: "Chronicles" },
  { href: "#owl-post", label: "Owl Post" },
];

function Section({ id, numeral, title, subtitle, children }: {
  id: string; numeral: string; title: string; subtitle: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="reveal scroll-mt-24 py-24">
      <div className="mb-12 flex items-baseline gap-4">
        <span className="font-serif text-sm text-gold-dim">{numeral}</span>
        <div>
          <h2 className="font-serif text-3xl tracking-wide text-parchment sm:text-4xl">{title}</h2>
          <p className="mt-1 text-sm italic text-muted">{subtitle}</p>
        </div>
        <div className="ml-4 h-px flex-1 bg-gradient-to-r from-line to-transparent" />
      </div>
      {children}
    </section>
  );
}

export default function Home() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  return (
    <>
      <Effects />

      <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-ink/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-serif text-lg tracking-[0.2em] text-gold">{initials}</a>
          <ul className="hidden gap-8 text-sm text-muted sm:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition hover:text-gold">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="flex min-h-screen flex-col justify-center pt-20">
          <p className="mb-6 font-serif text-xs tracking-[0.5em] text-gold-dim">— LUMOS —</p>
          <h1 className="font-serif text-5xl leading-tight sm:text-7xl">
            <span className="gold-text">{profile.name}</span>
          </h1>
          <p className="mt-4 font-serif text-lg tracking-widest text-muted sm:text-xl">{profile.title}</p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-parchment/80">{profile.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#artifacts" className="rounded-md border border-gold/60 bg-gold/10 px-6 py-3 font-serif tracking-widest text-gold transition hover:bg-gold hover:text-ink">
              View my work
            </a>
            <a href="#owl-post" className="rounded-md border border-line px-6 py-3 font-serif tracking-widest text-parchment/80 transition hover:border-gold/50 hover:text-gold">
              Send an owl
            </a>
          </div>
          <a href="#about" className="mt-24 self-start text-xs tracking-[0.4em] text-muted/70 transition hover:text-gold" aria-label="Scroll down">
            SCROLL ↓
          </a>
        </section>

        <Section id="about" numeral="I" title="About" subtitle="The story so far">
          <div className="grid gap-10 md:grid-cols-[1fr_220px]">
            <div className="space-y-5 text-lg leading-relaxed text-parchment/80">
              {about.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <dl className="space-y-4 border-l border-line pl-6 text-sm">
              <div><dt className="text-muted">Based in</dt><dd className="mt-1">{profile.location}</dd></div>
              <div><dt className="text-muted">Email</dt><dd className="mt-1 break-all"><a href={`mailto:${profile.email}`} className="hover:text-gold">{profile.email}</a></dd></div>
              <div><dt className="text-muted">Elsewhere</dt><dd className="mt-1 flex flex-col gap-1">
                {profile.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-gold">{s.label} ↗</a>)}
              </dd></div>
              <div><a href={profile.resumeUrl} className="text-gold hover:underline">Download résumé →</a></div>
            </dl>
          </div>
        </Section>

        <Section id="spellbook" numeral="II" title="Spellbook" subtitle="Skills I've learned to wield">
          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.school} className="bg-ink-2 p-6">
                <h3 className="font-serif text-sm tracking-[0.25em] text-gold">{s.school.toUpperCase()}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.spells.map((sp) => (
                    <li key={sp} className="rounded-full border border-line px-3 py-1 text-sm text-parchment/80">{sp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="artifacts" numeral="III" title="Artifacts" subtitle="Things I've conjured">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className="group flex flex-col rounded-lg border border-line bg-ink-2/60 p-6 transition hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_0_40px_-12px_rgba(212,175,106,0.35)]">
                <h3 className="font-serif text-xl tracking-wide text-parchment transition group-hover:text-gold">{p.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-parchment/70">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2 text-xs text-muted">
                  {p.tags.map((t) => <li key={t} className="rounded bg-ink px-2 py-1">{t}</li>)}
                </ul>
                <div className="mt-5 flex gap-5 text-sm">
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="text-gold hover:underline">Code ↗</a>}
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="text-gold hover:underline">Live ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="chronicles" numeral="IV" title="Chronicles" subtitle="Education & experience">
          <ol className="relative space-y-10 border-l border-line pl-8">
            {timeline.map((t) => (
              <li key={t.what} className="relative">
                <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_10px_2px_rgba(212,175,106,0.5)]" />
                <p className="font-serif text-xs tracking-[0.25em] text-gold-dim">{t.when.toUpperCase()}</p>
                <h3 className="mt-1 text-lg font-medium">{t.what}</h3>
                <p className="text-sm text-muted">{t.where}</p>
                <p className="mt-2 max-w-2xl text-parchment/70">{t.detail}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="owl-post" numeral="V" title="Owl Post" subtitle="Have an opportunity or just want to say hi?">
          <div className="max-w-2xl"><OwlPost /></div>
        </Section>

        <footer className="border-t border-line py-10 text-center text-sm text-muted">
          <p className="font-serif tracking-[0.3em] text-gold-dim">— NOX —</p>
          <p className="mt-3">© {profile.name}. Crafted with code and a little magic.</p>
        </footer>
      </main>
    </>
  );
}

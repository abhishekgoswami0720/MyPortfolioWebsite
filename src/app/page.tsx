import Effects from "@/components/Effects";
import {
  BooksArt, CandleArt, CrystalBallArt, IdCardArt, InkwellArt, LetterArt, MapArt, PhotosArt, ScrollArt, SpellbookArt, WatchArt,
} from "@/components/trunk/Art";
import Lid from "@/components/trunk/Lid";
import {
  AboutPanel, ChroniclesPanel, ContactPanel, HackathonsPanel, LinksPanel, ProjectsPanel, SkillsPanel,
} from "@/components/trunk/Panels";
import Trunk, { type TrunkItem, type TrunkPanel } from "@/components/trunk/Trunk";
import { hackathons, profile, projects } from "@/lib/content";

// Order here = order inside the trunk and in the panel's ← → navigation.
// Desktop grid is 4 columns × 2 rows: the map spans two columns.
const items: TrunkItem[] = [
  { key: "about", label: "About", object: "ID card", cell: "", art: <IdCardArt photo={profile.face} name={profile.name} /> },
  { key: "projects", label: "Projects", object: "Map", cell: "col-span-2 order-first md:order-none", art: <MapArt pins={projects.length} /> },
  { key: "links", label: "Find me", object: "Crystal ball", cell: "", art: <CrystalBallArt /> },
  { key: "skills", label: "Skills", object: "Spellbook", cell: "", art: <SpellbookArt /> },
  { key: "chronicles", label: "Journey", object: "Scroll", cell: "", art: <ScrollArt /> },
  { key: "hackathons", label: "Hackathons", object: "Photographs", cell: "", art: <PhotosArt /> },
  { key: "contact", label: "Contact", object: "Sealed letter", cell: "", art: <LetterArt /> },
];

const panels: Record<string, TrunkPanel> = {
  about: { title: "About me", subtitle: "The student behind the trunk", body: <AboutPanel /> },
  projects: { title: "Projects", subtitle: `${projects.length} places I've built things`, body: <ProjectsPanel /> },
  links: { title: "Find me elsewhere", subtitle: "The crystal ball shows where I am online", body: <LinksPanel /> },
  skills: { title: "Spellbook", subtitle: "Skills from the projects I've built", body: <SkillsPanel /> },
  chronicles: { title: "Journey", subtitle: "Experience, education & certificates", body: <ChroniclesPanel /> },
  hackathons: { title: "Hackathons", subtitle: `${hackathons.length} hackathons, one photo each`, body: <HackathonsPanel /> },
  contact: { title: "Owl Post", subtitle: "Send me a message", body: <ContactPanel /> },
};

const nav = [
  { href: "#about", label: "Profile" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="desk relative min-h-screen overflow-hidden">
      <Effects />

      <header className="relative z-20">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-6">
          <a href="#" className="flex items-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_2px_rgba(212,175,106,.7)]" />
            {profile.name}
          </a>
          <ul className="flex gap-4 text-sm text-muted sm:gap-8">
            {nav.map((n) => <li key={n.href}><a href={n.href} className="transition hover:text-gold">{n.label}</a></li>)}
          </ul>
        </nav>
      </header>

      {/* Desk props around the trunk (decorative) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        <div className="absolute left-[3%] top-[14%] h-28 w-28"><CandleArt /></div>
        <div className="candle-glow absolute left-[-6%] top-[2%] h-[420px] w-[420px]" />
        <div className="absolute bottom-[6%] left-[2%] h-40 w-48 -rotate-12"><InkwellArt /></div>
        <div className="absolute right-[-2%] top-[18%] h-56 w-56 rotate-12"><BooksArt /></div>
        <div className="absolute bottom-[4%] right-[4%] h-40 w-32 rotate-[20deg]"><WatchArt /></div>
      </div>

      <main className="relative z-10 mx-auto max-w-[920px] px-4 pb-10 pt-4 sm:px-6">
        <h1 className="sr-only">{profile.name}: {profile.study}</h1>
        <Trunk lid={<Lid name={profile.name} photo={profile.photo} />} items={items} panels={panels} />
      </main>
    </div>
  );
}

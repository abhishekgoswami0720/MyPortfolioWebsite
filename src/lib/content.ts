// ✨ Edit this file to make the portfolio yours. Every section of the site reads from here.

export const profile = {
  name: "Your Name",
  title: "Student · Developer · Builder",
  tagline: "I turn curiosity into working code. Currently studying and building things for the web.",
  location: "Your City, Country",
  email: "you@example.com",
  resumeUrl: "#", // link to your CV (e.g. a PDF in /public)
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],
};

export const about = [
  "I'm a student who loves learning by building. Most of my time goes into web projects, small tools that solve real problems, and exploring new technologies.",
  "Outside of code, I enjoy reading, long walks, and getting lost in a good fantasy series. I'm looking for internships and opportunities where I can learn fast and ship things that matter.",
];

// "Spellbook": your skills, grouped
export const skills: { school: string; spells: string[] }[] = [
  { school: "Languages", spells: ["JavaScript", "TypeScript", "Python", "Java", "SQL"] },
  { school: "Frontend", spells: ["React", "Next.js", "Tailwind CSS", "HTML & CSS"] },
  { school: "Backend", spells: ["Node.js", "REST APIs", "PostgreSQL", "MongoDB"] },
  { school: "Tools", spells: ["Git & GitHub", "VS Code", "Figma", "Linux"] },
];

// "Artifacts": your projects
export const projects: {
  name: string;
  description: string;
  tags: string[];
  repo?: string;
  live?: string;
}[] = [
  {
    name: "Project One",
    description: "A full-stack web app that does something useful. Describe the problem, what you built and what you learned.",
    tags: ["Next.js", "PostgreSQL", "Tailwind"],
    repo: "https://github.com/",
    live: "#",
  },
  {
    name: "Project Two",
    description: "A tool or script that saved time for you or others. Mention a number if you can (users, speed-up, stars).",
    tags: ["Python", "API"],
    repo: "https://github.com/",
  },
  {
    name: "Project Three",
    description: "A class project, hackathon entry or experiment you're proud of.",
    tags: ["React", "Node.js"],
    repo: "https://github.com/",
  },
];

// "Chronicles": education and experience, newest first
export const timeline: { when: string; what: string; where: string; detail: string }[] = [
  {
    when: "2024 — Present",
    what: "B.Tech / B.Sc in Computer Science",
    where: "Your University",
    detail: "Relevant coursework: Data Structures, Databases, Web Development, Operating Systems.",
  },
  {
    when: "Summer 2025",
    what: "Intern / Freelance / Club Lead",
    where: "Organisation name",
    detail: "One line about what you did and the impact it had.",
  },
  {
    when: "2022 — 2024",
    what: "Higher Secondary",
    where: "Your School",
    detail: "Science stream. Add awards or achievements here.",
  },
];

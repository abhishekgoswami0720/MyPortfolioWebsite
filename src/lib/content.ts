// ✨ All personal content lives here. Components only render it.
// Placeholders are marked TODO, so search for "TODO" to find what's left to fill in.

export const profile = {
  name: "Abhishek Goswami",
  firstName: "Abhishek",
  title: "Title to be decided", // TODO: decide the one-line title
  study: "B.Tech CSE (AI & ML) · GLA University",
  location: "Mathura, Uttar Pradesh",
  email: "abhishekgoswamibarsana27@gmail.com",
  photo: "/me-sticker.png", // background-removed portrait used as a sticker
  face: "/me-face.jpg", // small face crop for the ID card
  resumeUrl: null as string | null, // TODO: add a résumé PDF to /public and set "/resume.pdf"
};

export const links = [
  { label: "GitHub", handle: "abhishekgoswami0720", href: "https://github.com/abhishekgoswami0720" },
  { label: "LinkedIn", handle: "in/abhishekgoswami0720", href: "https://www.linkedin.com/in/abhishekgoswami0720/" },
  { label: "X", handle: "@abhishekg0720", href: "https://x.com/abhishekg0720" },
  { label: "Instagram", handle: "@abhishekgoswami0720", href: "https://www.instagram.com/abhishekgoswami0720/" },
  { label: "LeetCode", handle: "abhishekgoswamii0720", href: "https://leetcode.com/u/abhishekgoswamii0720/" },
];

// TODO: write 2–4 sentences about yourself
export const about = [
  "A few lines about who you are, what you love building, and what you're looking for go here.",
  "A second paragraph for hobbies, interests or what drives you.",
];

// Skills taken from the tech actually used in the projects below
export const skills: { school: string; spells: string[] }[] = [
  { school: "Languages", spells: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { school: "Frontend", spells: ["React", "Next.js", "Tailwind CSS"] },
  { school: "Backend", spells: ["FastAPI", "Flask", "Node.js", "Express", "REST APIs"] },
  { school: "Data & Storage", spells: ["PostgreSQL", "Supabase", "MongoDB", "Redis", "Drizzle ORM"] },
  { school: "AI & ML", spells: ["LangGraph", "Multi-agent systems (Fetch.ai uAgents)", "Azure OpenAI", "scikit-learn", "pandas", "OCR (Tesseract)"] },
  { school: "Tools", spells: ["Playwright", "Git & GitHub", "Docker", "pytest", "Vercel", "Razorpay"] },
];

export type Project = {
  name: string;
  oneLiner: string;
  description: string;
  tags: string[];
  repo: string;
  live?: string;
  note?: string; // e.g. "Hackathon build", "Team project"
};

export const projects: Project[] = [
  {
    name: "InReal",
    oneLiner: "Internships you can trust",
    description:
      "Collects internships from 23 sites into one search and checks every post for scams before you see it: a rule check, a comparison with 49 known scam patterns, and an AI judge that must quote the line that proves a scam. Unclear posts get a second look from a background agent that reads the company's site and searches for scam reports.",
    tags: ["Python", "Flask", "Playwright", "Supabase", "LangGraph"],
    repo: "https://github.com/abhishekgoswami0720/InReal",
  },
  {
    name: "FairView",
    oneLiner: "An AI-powered bias detector for appraisals",
    description:
      "Asks clients to rate each piece of work an engineer delivers, alongside the manager's locked rating. When one manager keeps rating someone far below what clients see, HR gets a Gap Card with every rating behind it, before the appraisal meeting.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "FastAPI", "ML"],
    repo: "https://github.com/abhishekgoswami0720/FairView-An-AI-Powered-Bias-detector",
  },
  {
    name: "OPD Saathi",
    oneLiner: "Next step, right time, on any phone",
    description:
      "Helps patients at crowded public hospitals know where to go next and when their turn is coming, by SMS and voice calls in their own language. Visits can be booked by missed call and IVR in Hindi, so it works even on keypad phones.",
    tags: ["SMS & IVR", "Multilingual voice", "Healthcare"],
    repo: "https://github.com/abhishekgoswami0720/opd-saathi",
    note: "Build for Bharat hackathon",
  },
  {
    name: "Jaanch",
    oneLiner: "Check a job offer before it checks your wallet",
    description:
      "A multi-agent system on Fetch.ai's Agentverse that checks job and internship offers for scams. Paste a message or upload an offer letter and get an explainable risk score, the evidence behind it, and what to do next, including a ready cybercrime complaint.",
    tags: ["Python", "Fetch.ai uAgents", "FastAPI", "scikit-learn", "OCR"],
    repo: "https://github.com/abhishekgoswami0720/jaanch",
    note: "Fetch-A-Thon build",
  },
  {
    name: "VerboX",
    oneLiner: "Guardrails for AI agents' tool calls",
    description:
      "Checks every tool call an AI agent makes against project policies, blocks or holds sensitive calls for human approval, and audits completed actions with an LLM in the background. Ships as a Python SDK with a dashboard.",
    tags: ["Python", "FastAPI", "Next.js", "MongoDB", "Redis", "Azure OpenAI"],
    repo: "https://github.com/PranavJa1n/VerboX",
    note: "Team project",
  },
];

export const education = [
  {
    when: "2025 — 2029", // TODO: confirm years
    what: "B.Tech in Computer Science (AI & ML)",
    where: "GLA University, Mathura",
    detail: "Currently in 2nd year.",
  },
];

export const experience = [
  {
    when: "Present", // TODO: add dates
    what: "Founder",
    where: "Let's Cook",
    detail:
      "Started Let's Cook, a student-run tech community, and built its full-stack website: events, community projects, articles, merch store with Razorpay, Google sign-in and a team portal (Next.js, PostgreSQL, Drizzle).",
  },
  {
    when: "Dates TODO",
    what: "Intern",
    where: "Decode Labs",
    detail: "Completed an internship. TODO: one line on what you worked on.",
  },
  {
    when: "Present", // TODO: add dates
    what: "Content Co-Head",
    where: "STAR Club, GLA University",
    detail: "Leads content for the club. TODO: add a line on impact.",
  },
  {
    when: "Dates TODO",
    what: "Freelance Web Developer",
    where: "Fiverr",
    detail: "Built websites for clients on Fiverr.",
  },
];

export const certificates = [
  { name: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Microsoft" },
  { name: "Introduction to Generative AI", issuer: "AWS" },
];

// 6 hackathons. Drop photos in /public/hackathons/ and set `photo`, e.g. "/hackathons/build-for-bharat.jpg"
export const hackathons: { name: string; project?: string; when?: string; photo?: string; result?: string }[] = [
  { name: "Build for Bharat", project: "OPD Saathi" },
  { name: "Fetch-A-Thon (Fetch.ai)", project: "Jaanch" },
  { name: "Hackathon 3" }, // TODO
  { name: "Hackathon 4" }, // TODO
  { name: "Hackathon 5" }, // TODO
  { name: "Hackathon 6" }, // TODO
];

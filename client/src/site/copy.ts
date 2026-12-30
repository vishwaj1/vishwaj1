import profile from "@/assets/profile-hero.jpg";
import prettyPrompt from "@/assets/projects/pretty-prompt.jpg";
import webTalk from "@/assets/projects/web-talk.png";
import trustPassport from "@/assets/projects/trust-passport.jpg";
import trustPassportResult from "@/assets/projects/trust-passport-result.png";

export const person = {
  name: "Vishwanth Reddy Jakka",
  role: "Forward-Deployed Engineer",
  line: "I sit with the people doing the work. Then I ship the system.",
  photo: profile,
  email: "vishwanthreddy2601@gmail.com",
  linkedin: "https://www.linkedin.com/in/jvvr/",
  github: "https://github.com/vishwaj1",
  calendly: "https://calendly.com/vishwanthreddyjakka/15min",
  /** On the printed card. */
  phone: "+14439922881",
  phoneDisplay: "+1 443 992 2881",
  cardEmail: "hi@vishwanth.dev",
  resume: `${import.meta.env.BASE_URL}VishwanthReddyJakka_SoftwareEngineer.pdf`,
};

type Shot = { src: string; alt: string; caption: string; width: number; height: number };

export type Case = {
  title: string;
  when: string;
  role: string;
  /** Where the story sits on the home page; "back" lands there on a direct visit. Defaults to proof. */
  from?: "proof" | "projects";
  live?: { href: string; text: string };
  image?: Shot;
  sections: readonly { heading: string; body: string; image?: Shot }[];
  stack: string;
};

export const cases = {
  lexsy: {
    title: "Lexsy",
    when: "Jul 2025 — present · Remote",
    role: "Founding engineer, AI platform",
    sections: [
      {
        heading: "The room",
        body: "Lexsy is a legal workspace where startup founders and their lawyers run every matter: incorporation, hiring, SAFEs, equity grants, cofounder stock, NDAs, and offboarding. I joined as the founding engineer and built most of the product before the team grew.",
      },
      {
        heading: "What shipped",
        body: "A founder portal to run the company and a lawyer portal to run the whole practice, on one shared company record now serving about 50 clients. Two role-scoped agents: Ask Lexsy, which knows the founder's company, collects missing facts in conversation, and drafts documents; and a lawyer agent that works across every company that lawyer is assigned.",
      },
      {
        heading: "The gate",
        body: "Behind both agents, a 106-tool internal MCP server and a 13-tool public server unlock actions by role. Agents prepare the work, but only a lawyer can approve, send for signature, or message the client. Models suggest, rules decide, people approve.",
      },
      {
        heading: "What is running",
        body: "Incorporation runs end to end, from state and trademark name checks to the charter, 83(b), option plan, and SS-4. Drafting runs on Word templates with redlines, so lawyers review a diff instead of a full reread. When the last signature lands in Dropbox Sign, the file is filed to the data room and the cap table updates itself. RAG over client data rooms reaches founders only after a lawyer publishes the findings.",
      },
    ],
    stack: "React · TypeScript · Node.js · NestJS · PostgreSQL / Supabase · MCP · RAG · Dropbox Sign · Stripe",
  },
  umbc: {
    title: "UMBC",
    when: "Aug 2023 — May 2025 · Baltimore",
    role: "Software engineer, campus systems",
    sections: [
      {
        heading: "The room",
        body: "Pantry staff and administrators already knew where the work broke. I sat with those constraints: who can request, what is actually on the shelf, and what a bad day looks like at the counter.",
      },
      {
        heading: "What shipped",
        body: "A reservation and inventory platform. React and TypeScript on the front, Node, PostgreSQL, and GraphQL behind it, on AWS. Role-based workflows, authentication, inventory-aware requests, and AI-assisted search and demand insights.",
      },
      {
        heading: "What is running",
        body: "About 3,000 requests a day, with an error rate under 1%. Docker, GitHub Actions, monitoring, and query work brought average API latency from 450 ms to 180 ms.",
      },
    ],
    stack: "React · TypeScript · Node.js · PostgreSQL · GraphQL · AWS",
  },
  polycom: {
    title: "Polycom",
    when: "Apr 2021 — May 2023 · India",
    role: "Software engineer",
    sections: [
      {
        heading: "The room",
        body: "Enterprise scheduling, reporting, and workflow systems. Internal tools for people who already had a way of working and needed it to stop fighting them.",
      },
      {
        heading: "What shipped",
        body: "REST services, data models, and interfaces for scheduling, reporting, and workflow features, with RBAC. I also contributed to a BERT-assisted document classification workflow that suggested categories to reviewers.",
      },
      {
        heading: "What is running",
        body: "Reporting dashboards got 35% faster through query and data-flow work. The classification workflow cut repetitive manual review by 22%.",
      },
    ],
    stack: "React · TypeScript · Node.js · REST · Docker",
  },
  "trust-passport": {
    title: "Trust Passport",
    when: "Dec 2026 · Live pilot on test data",
    role: "Personal project",
    from: "projects",
    live: { href: "https://trust-passport-iota.vercel.app", text: "open the live pilot" },
    image: {
      src: trustPassport,
      alt: "Trust Passport home page: Verify yourself. Share proof, not paperwork. Next to it, a sample passport with a QR code.",
      caption: "the live pilot, with a sample passport",
      width: 1600,
      height: 1000,
    },
    sections: [
      {
        heading: "The problem",
        body: "Indian families already pay private detectives to check a prospective spouse, and it gets harder when one side lives in the US. My first idea included a covert quick scan. The research said it probably had no lawful basis in India and could make the business a data broker in the US, so I dropped it and turned the model around: people verify themselves and choose what to share.",
      },
      {
        heading: "What shipped",
        body: "A person consents to each check: identity, work, education, court records, marital status, immigration, or credit band. The results become a signed, expiring passport with a QR code anyone can scan to check it is genuine, without seeing what is in it. When both families verify, neither passport opens until both are shared. Matchmakers get a REST API, signed webhooks, and a five-tool MCP server for their own AI assistants.",
        image: {
          src: trustPassportResult,
          alt: "A completed passport for an invented person, listing each check, its result, and where it was searched.",
          caption: "what the other family sees. invented person, test data",
          width: 468,
          height: 445,
        },
      },
      {
        heading: "The gate",
        body: "Claude is integrated to compare court records with the person and to advise the analyst. Anything that might be a match goes to a human, who decides. I built the evals around the two costliest mistakes: linking an innocent person to a case, and dismissing a real record.",
      },
      {
        heading: "Under the hood",
        body: "Raw results are encrypted and tied to their own database row, and the app cannot edit or delete the audit log. Traces export only approved fields, to keep personal data out. 650 automated tests pass in CI, including 104 integration tests on real Postgres.",
      },
      {
        heading: "What is running",
        body: "A pilot on free hosting, with no always-on worker and database migrations that run before every deploy. The verification vendors are simulated, so no real personal data goes through it yet.",
      },
    ],
    stack: "TypeScript · Next.js · React · PostgreSQL / Supabase · Drizzle · pg-boss · Claude API · MCP · OpenTelemetry · GitHub Actions · Vercel",
  },
} as const satisfies Record<string, Case>;

export type CaseSlug = keyof typeof cases;

export const doors = [
  {
    name: "Trust Passport",
    line: "Consent-first verification for families arranging marriages across India and the US.",
    href: "/work/trust-passport",
    image: trustPassport,
    fit: "cover",
  },
  {
    name: "Pretty Prompt",
    line: "A workspace that rewrites a prompt, scores it, and keeps the history.",
    href: "https://prettyprompt.vercel.app/",
    image: prettyPrompt,
    fit: "cover",
  },
  {
    name: "Web Talk",
    line: "Say what you want. The browser does the next thing.",
    href: "https://github.com/vishwaj1/Web-Talk",
    image: webTalk,
    fit: "contain",
  },
];

/* ------------------------------------------------------------------ home page */

/** The hook, in three voices. Retone cycles through them; the first is the default. */
export const voices = [
  {
    id: "precise",
    label: "precise",
    line: "I sit with the people doing the work.",
    rest: "Then I ship the system.",
    body: "I'm a forward-deployed engineer. I learn a workflow from the people who live it, then build software they actually use, in production.",
  },
  {
    id: "bold",
    label: "bold",
    line: "Messy workflow in.",
    rest: "Production software out.",
    body: "Bring me the problem nobody has written down yet.",
  },
  {
    id: "human",
    label: "human",
    line: "I learn the job",
    rest: "before I build for it.",
    body: "Most of my best ideas come from watching someone work around a tool.",
  },
] as const;

export const hookShort = { line: "I listen.", rest: "Then I ship." } as const;

export const hookExpanded =
  "At Lexsy, I built most of the legal workspace founders and their lawyers use, now serving about 50 clients. At UMBC, the pantry staff knew the constraints; it now handles 3,000 requests a day. At Polycom, reporting got 35% faster. Listen first, ship second.";

/** How I work: the method, with where each step showed up. */
export const method = [
  {
    step: "sit with the people",
    body: "I start where the work happens, next to the people doing it, before anything is written down.",
    seen: "lexsy · umbc",
  },
  {
    step: "map the real workflow",
    body: "What actually happens, who signs off, where it breaks. The spec comes out of that, not the other way around.",
    seen: "lexsy · polycom",
  },
  {
    step: "ship to production",
    body: "Real users, real data, and a person approving where it matters.",
    seen: "lexsy · umbc",
  },
  {
    step: "measure it",
    body: "If it didn't get faster or simpler for the people using it, it isn't done.",
    seen: "umbc · polycom",
  },
] as const;

/** Proof: one result per place, each with a field note and its full story. */
export const results = [
  {
    slug: "lexsy",
    org: "lexsy.ai",
    when: "2025 — now",
    stat: "106",
    unit: "MCP tools behind two agents",
    line: "Most of a legal workspace for founders and their lawyers, serving about 50 clients. Agents prepare the work; only a lawyer can approve, sign, or message the client.",
    note: "models suggest, rules decide, people approve",
  },
  {
    slug: "umbc",
    org: "umbc pantry",
    when: "2023 — 2025",
    stat: "3,000",
    unit: "requests a day",
    line: "Reservations and inventory for a campus pantry. Error rate under 1%. API latency from 450 ms to 180 ms.",
    note: "the staff already knew the constraints",
  },
  {
    slug: "polycom",
    org: "polycom",
    when: "2021 — 2023",
    stat: "35%",
    unit: "faster reporting dashboards",
    line: "Scheduling, reporting, and workflow systems with RBAC. A BERT-assisted classification workflow cut repetitive manual review by 22%.",
    note: "the pages got out of the way",
  },
] as const;

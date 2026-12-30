import profile from "@/assets/profile-hero.jpg";
import prettyPrompt from "@/assets/projects/pretty-prompt.jpg";
import webTalk from "@/assets/projects/web-talk.png";
import trustPassport from "@/assets/projects/trust-passport.jpg";
import trustPassportResult from "@/assets/projects/trust-passport-result.png";
import unscroll from "@/assets/projects/unscroll.jpg";
import deployDay from "@/assets/projects/deploy-day.jpg";
import studyGuide from "@/assets/projects/study-guide.jpg";
import rafterLoop from "@/assets/projects/rafterloop.jpg";
import rafterLoopHelp from "@/assets/projects/rafterloop-how-we-help.jpg";
import rafterLoopGuide from "@/assets/projects/rafterloop-guide.jpg";
import rafterLoopBlog from "@/assets/projects/rafterloop-blog.jpg";
import rafterLoopBooking from "@/assets/projects/rafterloop-booking.jpg";
import rafterLoopVideos from "@/assets/projects/rafterloop-videos.jpg";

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

export type Shot = { src: string; alt: string; caption?: string; width: number; height: number };

export type StorySection = {
  heading: string;
  body?: string;
  /** Optional list, with a line before it and a paragraph after it. */
  listIntro?: string;
  items?: readonly { lead?: string; text: string }[];
  after?: string;
  image?: Shot;
};

export type StoryLink = { label: string; href: string };

export type Story = {
  title: string;
  when: string;
  role: string;
  /** Projects go back to the home page's projects section; jobs go back to proof. */
  kind?: "project";
  links?: readonly StoryLink[];
  images?: readonly Shot[];
  sections: readonly StorySection[];
  stack: string;
  footnote?: string;
};

const trustPassportLinks: readonly StoryLink[] = [
  { label: "open the live pilot", href: "https://trust-passport-iota.vercel.app" },
];
/** Fixed address: the relay redirects it to the current build. */
const unscrollLinks: readonly StoryLink[] = [
  { label: "download for android (apk)", href: "https://unscroll-relay.vishwanthreddy2601.workers.dev/download" },
];
/** Standalone pages served as they are from client/public. */
const deployDayLinks: readonly StoryLink[] = [
  { label: "play deploy day", href: `${import.meta.env.BASE_URL}deploy-day.html` },
  { label: "open the study guide", href: `${import.meta.env.BASE_URL}study-guide.html` },
];
const rafterLoopLinks: readonly StoryLink[] = [{ label: "open rafterloop.com", href: "https://www.rafterloop.com/" }];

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
        body: "Behind both agents, an internal MCP server of about 20 tools and a 13-tool public server unlock actions by role. Agents prepare the work, but only a lawyer can approve, send for signature, or message the client. Models suggest, rules decide, people approve.",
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
        body: "About 3,000 requests a day, with an error rate under 1%. Profiling and SQL optimization brought average API latency from 450 ms to 180 ms. Releases ship through Docker and GitHub Actions, with monitoring in place.",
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
    stack: "REST services · Data modeling · RBAC · Query optimization · BERT",
  },
  "trust-passport": {
    title: "Trust Passport",
    when: "Dec 2026 · Live pilot on test data",
    role: "Personal project",
    kind: "project",
    links: trustPassportLinks,
    images: [
      {
        src: trustPassport,
        alt: "Trust Passport home page: Verify yourself. Share proof, not paperwork. Next to it, a sample passport with a QR code.",
        caption: "the live pilot, with a sample passport",
        width: 1600,
        height: 1000,
      },
    ],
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
  unscroll: {
    title: "Unscroll",
    when: "Dec 2026",
    role: "Solo project",
    kind: "project",
    links: unscrollLinks,
    images: [
      { src: unscroll, alt: "Three Unscroll screens: setup, the Today clock, and the Rules list", caption: "setup, today, and rules", width: 1400, height: 875 },
    ],
    sections: [
      {
        heading: "The room",
        body: "Most app blockers fail at the moment they matter. When the urge hits, the person who set the limit is the same person who can switch it off with one tap. Unscroll is for adults who want their sleep, focus or evenings back and need a commitment that holds when willpower doesn’t.",
      },
      {
        heading: "What shipped",
        body: "An Android app, an MCP server and a cloud relay that connects the two. You tell Claude what you want back. It looks at your daily usage totals, asks a few questions and suggests one to three rules, each tied to your own reason. The app also works without any AI, with three starter plans for a student in exam season, a developer who scrolls at night and a job seeker.",
        listIntro: "Rules can:",
        items: [
          { text: "Block apps on a schedule, or start a focus session that can’t be ended early." },
          { text: "Cap apps by minutes or by number of opens a day." },
          { text: "Turn off Reels and Shorts while the rest of Instagram and YouTube keeps working." },
          { text: "Block websites in six Android browsers, including Chrome, Firefox and Samsung Internet." },
          { text: "Pause before opening an app, with a short countdown that shows your own reason." },
          { text: "Swap in a calm home screen that lists only the apps you need." },
        ],
        after: "There is room for real life too: a few short breaks a day, each one logged, and a weekly report on how the rules are holding.",
      },
      {
        heading: "The gate",
        body: "Stricter is instant, looser waits. Easing a rule takes a confirmation on the phone and then a delay, 24 hours by default. The phone compares the old and new rules itself and never takes Claude’s word for which is which. If it can’t tell, it treats the change as looser.",
        after: "Claude has 21 MCP tools, and none of them can end a focus session, start a break or skip the delay. So neither a late-night conversation nor a prompt injection can talk its way past a rule. Calls, messages, emergency apps and Settings can never be blocked.",
      },
      {
        heading: "Under the hood",
        items: [
          { lead: "Policy engine", text: "a pure Kotlin module, separate from the Android code, that evaluates schedules and decides stricter or looser. The build fails if its branch coverage drops below 95%." },
          { lead: "Relay", text: "Cloudflare Workers with a Durable Object per phone and OAuth sign-in, so Claude can reach the phone from web, desktop or mobile. Changes are signed with Ed25519 and checked on the phone." },
          { lead: "Backups without accounts", text: "a 12-word recovery code generates the encryption key on the phone. The relay stores only ciphertext it can’t read." },
          { lead: "Health checks", text: "Android can quietly stop background apps, so Unscroll watches for blocks that didn’t fire and shows how to fix the cause." },
          { lead: "Privacy", text: "no accounts and no analytics. Claude sees daily totals per app, never what is inside an app. Blocking feeds and websites needs a separate service that stays off until you turn it on." },
        ],
      },
      {
        heading: "What is running",
        body: "A working pre-release, v0.2.8, with signed releases the app can install as updates. I’ve been testing it on my own Samsung phone. More than 600 automated tests cover the engine, app, MCP server and relay.",
      },
    ],
    stack: "Kotlin · Jetpack Compose · TypeScript · MCP · Cloudflare Workers · Durable Objects · OAuth · GitHub Actions",
  },
  "deploy-day": {
    title: "Deploy Day + Claude FDE study guide",
    when: "2026",
    role: "Independent study project",
    kind: "project",
    links: deployDayLinks,
    images: [
      { src: deployDay, alt: "Deploy Day start screen: Rosa's bakery storefront above a map of the game's six levels", caption: "the game: six clients, six levels", width: 1280, height: 800 },
      { src: studyGuide, alt: "Study guide, module 1: AI capabilities and limitations, with its four properties", caption: "the study guide, module 1", width: 1280, height: 800 },
    ],
    sections: [
      {
        heading: "The problem",
        body: "Anthropic’s free courses for forward deployed engineers take hours of mostly reading, and it’s hard to remember or explain afterwards.",
      },
      {
        heading: "The study guide",
        body: "Five modules cover AI limitations, AI fluency, the Claude Platform, Claude Code, and MCP with agent skills. Each one opens with a plain-language story, then adds quizzes, hands-on tasks, flashcards and a read-aloud mode.",
      },
      {
        heading: "The game",
        body: "In Deploy Day, you’re a new engineer with six clients in one week: a bakery, a dental clinic, a bike shop, a travel agency, a law office and, for the final level, a food bank. In each case you decide what went wrong with the AI’s work, pick the fix, and see what would have happened to the client. Along the way you learn to spot made-up answers, choose models, check API calls, fix agents and connect systems with MCP.",
      },
      {
        heading: "My role",
        body: "I set the concept, audience and format, and built it with Claude.",
      },
    ],
    stack: "HTML · CSS · JavaScript · Browser speech synthesis · Claude",
    footnote: "Independent study project, not affiliated with Anthropic.",
  },
  rafterloop: {
    title: "RafterLoop",
    when: "Nov 2026 — present",
    role: "Founder",
    kind: "project",
    links: rafterLoopLinks,
    images: [
      { src: rafterLoop, alt: "RafterLoop home page on desktop and phone: Keep every roofing job moving", caption: "the live site, on desktop and phone", width: 1600, height: 900 },
      { src: rafterLoopHelp, alt: "RafterLoop page on the problems it fixes, starting with lead intake and callbacks", caption: "what gets stuck, and what might change", width: 1600, height: 1000 },
      { src: rafterLoopGuide, alt: "RafterLoop guide: Choosing Roofing Software, with a worksheet to download", caption: "the software-buying guide and its worksheet", width: 1600, height: 1000 },
      { src: rafterLoopBlog, alt: "RafterLoop blog and updates page listing articles", caption: "articles and short videos", width: 1600, height: 1000 },
      { src: rafterLoopBooking, alt: "RafterLoop booking page: Book a 15-minute roofing operations call", caption: "the booking page", width: 1600, height: 1000 },
    ],
    sections: [
      {
        heading: "The problem",
        body: "In a roofing office, work often stalls when it changes hands. A homeowner replies to an estimate and nobody owns the answer. A signed job reaches production without a shingle color. A finished job waits because billing is missing photos.",
      },
      {
        heading: "The service",
        body: "RafterLoop is a side business for U.S. residential roofing companies. It traces one stuck task with the roofing team, then configures their software, connects their tools or builds what’s missing. The name comes from closing the loop: someone owns the next step, does it and records what happened.",
        listIntro: "It covers four areas:",
        items: [
          { lead: "New leads", text: "one owner, a callback task and a visible due time." },
          { lead: "Estimates", text: "the homeowner’s reply goes to the right person and the task is updated." },
          { lead: "Sales to production", text: "the missing item and its owner show before the crew is scheduled." },
          { lead: "Completion to invoice", text: "approved items carry forward and differences are flagged." },
        ],
      },
      {
        heading: "What I launched",
        body: "I founded the business and took it from idea to live website, directing AI coding agents for much of the build and content production. I set the direction, chose the tools and voice, rejected work that missed the mark, and approved releases.",
        items: [
          { lead: "Website", text: "service pages, a booking page linked to Google Calendar, a contact page, a blog and a guide library." },
          { lead: "Written content", text: "four articles and one software-buying guide, with four downloadable worksheets." },
          { lead: "Video", text: "eight short vertical videos, each published on Facebook, Instagram and YouTube." },
        ],
        image: {
          src: rafterLoopVideos,
          alt: "Stills from four RafterLoop videos, each following a fictional roofing job through one office problem",
          caption: "four of the eight videos. every job is fictional",
          width: 1600,
          height: 900,
        },
      },
      {
        heading: "Under the hood",
        items: [
          { lead: "Site", text: "Next.js 16, React 19 and TypeScript on Vercel. Articles are Markdown files checked against a schema, so no database is needed." },
          { lead: "Draft control", text: "unfinished articles appear only on private previews and stay out of the live site, sitemap and RSS feed." },
          { lead: "Contact form", text: "checks input with Zod, blocks requests from other sites, traps bots and limits repeat submissions." },
          { lead: "Social posting tool", text: "a GitHub Actions workflow for Buffer with a dry-run mode, a required approval and a record that guards against duplicate posts." },
        ],
      },
      {
        heading: "Where it stands",
        body: "The site and content are live, and the business is at the validation stage, with no client yet. I’m preparing direct outreach to roofing companies in Charlotte, NC, to learn which problem they would pay to fix and win a first paid project.",
      },
    ],
    stack: "Next.js 16 · React 19 · TypeScript · Zod · Vitest · Vercel · GitHub Actions · Buffer · HyperFrames · AI coding agents",
  },
} as const satisfies Record<string, Story>;

export type CaseSlug = keyof typeof cases;

/** Projects with a full story at /work/:slug, shown above the doors. */
export const builds: readonly {
  slug: CaseSlug;
  name: string;
  when: string;
  stat: string;
  unit: string;
  line: string;
  note: string;
  links?: readonly StoryLink[];
}[] = [
  {
    slug: "trust-passport",
    name: "trust passport",
    when: "2026",
    stat: "650",
    unit: "automated tests behind a live pilot on test data",
    line: "Consent-first verification for families arranging marriages across India and the US. People verify themselves and choose what to share, in a signed, expiring passport.",
    note: "share proof, not paperwork",
    links: trustPassportLinks,
  },
  {
    slug: "unscroll",
    name: "unscroll",
    when: "2026",
    stat: "24h",
    unit: "wait before any rule gets looser",
    line: "An Android app that turns a conversation with Claude into phone rules the device enforces on its own, even offline. Stricter changes apply at once; looser ones wait.",
    note: "claude proposes, the phone decides",
    links: unscrollLinks,
  },
  {
    slug: "deploy-day",
    name: "deploy day + claude fde study guide",
    when: "2026",
    stat: "7",
    unit: "free Claude Academy courses, condensed into five modules",
    line: "An interactive way to learn forward deployed engineering with Claude. The study guide condenses the courses, and the six-level browser game lets beginners practice the job: catching AI mistakes, writing briefs, checking API calls, fixing agents and connecting systems.",
    note: "made it up, missing context, out of date, or good to ship?",
    links: deployDayLinks,
  },
  {
    slug: "rafterloop",
    name: "rafterloop",
    when: "2026 — now",
    stat: "4",
    unit: "roofing office handoffs, from new lead to invoice",
    line: "A side business offering custom systems for roofing companies. I took it from idea to live website, with a booking page, practical guides, free worksheets and short videos about the office tasks that slow roofing jobs down.",
    note: "someone owns the next step",
    links: rafterLoopLinks,
  },
];

export const doors = [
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
    stat: "~20",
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

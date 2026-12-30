import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { Copy } from "lucide-react";
import { builds, cases, doors, hookExpanded, hookShort, method, person, results, voices, type Story } from "./copy";
import { Gallery } from "./gallery";
import agentMarkdown from "./agent.md?raw";
import { track } from "./hi-data";
import { boxActive, boxSecondary, Closing, ContactButton, label, mono, sans, serif } from "./ui";

type View = "human" | "agent";
type Mode = "short" | "voice" | "expand";

function readView(): View {
  try {
    return new URLSearchParams(window.location.search).get("view") === "agent" ? "agent" : "human";
  } catch {
    return "human";
  }
}

/** A field note: the kind of line you scribble while sitting with a team. */
function FieldNote({ children, className = "" }: { children: string; className?: string }) {
  return (
    <p
      className={`border-l border-[#d4845a]/60 pl-3 text-[1.2rem] italic leading-snug text-[#d4845a] ${className}`}
      style={serif}
    >
      “{children}”
    </p>
  );
}

/** Two-way switch. Keeps ?view=agent in the URL so the AI version can be shared. */
function ViewSwitch({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  const option = (v: View, text: string) => (
    <button
      type="button"
      role="radio"
      aria-checked={view === v}
      onClick={() => onChange(v)}
      className={`${mono} flex min-h-[40px] items-center gap-1.5 whitespace-nowrap px-2.5 text-[12px] lowercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4845a] ${
        view === v ? "bg-[#1f1c18] text-[#f3efe6]" : "text-[#8a847a] hover:text-[#c9c2b5]"
      }`}
    >
      <span aria-hidden>{view === v ? "●" : "○"}</span>
      {text}
    </button>
  );
  return (
    <div role="radiogroup" aria-label="Read this page" className="flex border border-[#3a352f]">
      {option("human", "for people")}
      {option("agent", "for your ai")}
    </div>
  );
}

const navLink = `${mono} inline-flex min-h-[44px] items-center px-2 text-[13px] lowercase text-[#c9c2b5] hover:text-[#f3efe6] hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4845a]`;

export default function Home() {
  const reduced = useReducedMotion() ?? false;
  const [view, setView] = useState<View>(readView);
  const [tone, setTone] = useState(0);
  const [mode, setMode] = useState<Mode>("voice");
  const [copied, setCopied] = useState(false);
  const voice = voices[tone];

  useEffect(() => {
    document.title = "Vishwanth Reddy Jakka · Forward-deployed engineer";
  }, []);

  function changeView(next: View) {
    setView(next);
    setCopied(false);
    track("view_switched", { view: next });
    try {
      const url = new URL(window.location.href);
      if (next === "agent") url.searchParams.set("view", "agent");
      else url.searchParams.delete("view");
      window.history.replaceState(null, "", url);
    } catch {
      /* URL update is a convenience only */
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  async function copyMarkdown() {
    try {
      await navigator.clipboard.writeText(agentMarkdown);
      setCopied(true);
      track("agent_copied");
    } catch {
      setCopied(false);
    }
  }

  /** First tap from shorten/expand returns to the current voice; taps after that cycle voices. */
  function retone() {
    if (mode === "voice") setTone((n) => (n + 1) % voices.length);
    setMode("voice");
  }

  const onLinkedIn = () => track("linkedin_clicked", { page: "home" });
  const onCalendly = () => track("calendly_clicked", { page: "home" });
  const fade = (delay = 0) => ({
    initial: reduced ? false : ({ opacity: 0, y: 12 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.25, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  const headline = mode === "short" ? hookShort : mode === "expand" ? voices[0] : voice;
  const body = mode === "short" ? null : mode === "expand" ? hookExpanded : voice.body;

  return (
    <div style={{ ...sans, color: "#f3efe6" }} className="min-h-[100svh] overflow-x-clip bg-[#0c0b09]">
      {/* Top bar: name, sections as plain text, then the switch and the two actions */}
      <header className="sticky top-0 z-40 border-b border-[#2a2622] bg-[#0c0b09]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-[max(1rem,env(safe-area-inset-left))] py-2 sm:px-8">
          <div className="flex items-center gap-2">
            <a
              href="#top"
              className={`${mono} inline-flex min-h-[44px] items-center whitespace-nowrap text-[14px] lowercase text-[#f3efe6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4845a]`}
              aria-label="Vishwanth Reddy, back to top"
            >
              <span>
                vishwanth<span className="hidden sm:inline"> reddy</span>
              </span>
            </a>
            <nav className="ml-4 hidden items-center lg:flex" aria-label="Sections">
              <a href="#method" className={navLink}>how i work</a>
              <a href="#proof" className={navLink}>proof</a>
              <a href="#projects" className={navLink}>projects</a>
              <a href="#contact" className={navLink}>contact</a>
            </nav>
          </div>
          <div className="flex items-center gap-1.5">
            <ViewSwitch view={view} onChange={changeView} />
            <ContactButton kind="resume" className="hidden whitespace-nowrap px-3 md:inline-flex" />
            <ContactButton kind="linkedin" primary text="connect" onClick={onLinkedIn} className="hidden whitespace-nowrap px-3 md:inline-flex" />
          </div>
        </div>
      </header>

      {view === "agent" ? (
        <main className="mx-auto max-w-3xl px-[max(1rem,env(safe-area-inset-left))] pb-[max(3rem,env(safe-area-inset-bottom))] pt-8 sm:px-8">
          <p className={label}>~/vishwanth · this page, written for an ai to read</p>
          <pre className={`${mono} mt-5 whitespace-pre-wrap break-words text-[14px] leading-[1.7] text-[#d9d3c7] sm:text-[15px]`}>
            {agentMarkdown}
          </pre>
          <div className="mt-8 flex flex-wrap gap-2">
            <button type="button" onClick={() => void copyMarkdown()} className={`${copied ? boxActive : boxSecondary} w-full sm:w-auto`}>
              <Copy className="h-4 w-4" aria-hidden />
              {copied ? "copied" : "copy for your ai"}
            </button>
            <a href={`${import.meta.env.BASE_URL}llms.txt`} target="_blank" rel="noreferrer" className={`${boxSecondary} w-full sm:w-auto`}>
              open /llms.txt ↗
            </a>
          </div>
          <p role="status" className={`${label} mt-3 min-h-[1.25rem]`}>
            {copied ? "copied. paste it into chatgpt or claude." : ""}
          </p>
        </main>
      ) : (
        <main id="top" className="mx-auto max-w-6xl px-[max(1.125rem,env(safe-area-inset-left))] pb-[max(3rem,env(safe-area-inset-bottom))] sm:px-8">
          {/* Hero: name first, then the hook you can rewrite */}
          <section className="grid gap-8 pb-14 pt-8 sm:grid-cols-[1.5fr_1fr] sm:items-center sm:gap-10 sm:pt-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-14 lg:pb-20 lg:pt-16">
            <div>
              <motion.div {...fade(0)}>
                <h1 className="text-[1.75rem] font-medium leading-tight tracking-[-0.01em] text-[#f6f1e7] sm:text-[2rem]">
                  {person.name}
                </h1>
                <p className={`${label} mt-1 text-[13px]`}>forward-deployed engineer</p>
              </motion.div>

              {/* Toolbar sits above the text, so it never moves however long the text gets. */}
              <div className="mt-6 flex flex-wrap gap-1.5" role="group" aria-label="Rewrite this introduction">
                <button type="button" onClick={() => setMode("short")} className={mode === "short" ? boxActive : boxSecondary} aria-pressed={mode === "short"}>
                  shorten
                </button>
                <button type="button" onClick={retone} className={mode === "voice" ? boxActive : boxSecondary} aria-pressed={mode === "voice"}>
                  {/* All labels share one cell, so the button keeps the width of the longest and "expand" never shifts. */}
                  <span className="grid">
                    {voices.map((v) => (
                      <span key={v.id} aria-hidden={v.id !== voice.id} className={`[grid-area:1/1] ${v.id === voice.id ? "" : "invisible"}`}>
                        retone · {v.label}
                      </span>
                    ))}
                  </span>
                </button>
                <button type="button" onClick={() => setMode("expand")} className={mode === "expand" ? boxActive : boxSecondary} aria-pressed={mode === "expand"}>
                  expand
                </button>
              </div>

              <motion.p
                key={`${mode}-${headline.line}`}
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                aria-live="polite"
                className="mt-6 max-w-3xl text-[clamp(2.75rem,11.5vw,5.4rem)] leading-[1.04] tracking-[-0.01em] text-[#f6f1e7] sm:text-[clamp(2.75rem,6.6vw,5.4rem)]"
                style={serif}
              >
                {headline.line} <i className="text-[#d4845a]">{headline.rest}</i>
              </motion.p>
              <div className="mt-6 h-px w-14 bg-[#d4845a]" />
              {body && (
                <motion.p
                  key={mode === "expand" ? "expand" : voice.id}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="mt-5 max-w-xl text-[17px] leading-relaxed text-[#c9c2b5] sm:text-lg"
                >
                  {body}
                </motion.p>
              )}

              <div className="mt-7 flex flex-wrap gap-2">
                <ContactButton kind="linkedin" primary onClick={onLinkedIn} className="w-full whitespace-nowrap sm:w-auto sm:px-6" />
                <ContactButton kind="resume" className="w-full sm:w-auto" />
              </div>
              <Link
                href="/hi?ref=home"
                onClick={() => track("business_door_clicked", { page: "home" })}
                className={`${mono} mt-5 inline-flex min-h-[44px] items-center text-[13px] lowercase text-[#c9c2b5] underline underline-offset-4 hover:text-[#f3efe6]`}
              >
                Run a business? See how I can help →
              </Link>
            </div>

            <motion.figure {...fade(0.08)} className="w-full">
              <img
                src={person.photo}
                alt={person.name}
                width={800}
                height={1000}
                decoding="async"
                className="aspect-[5/4] w-full object-cover object-[center_30%] sm:aspect-[4/5] sm:object-[center_20%]"
              />
              <figcaption className={`${label} mt-2 flex justify-between`}>
                <span>vishwanth reddy</span>
                <span>field portrait</span>
              </figcaption>
            </motion.figure>
          </section>

          {/* How I work: the method is the signature */}
          <section id="method" className="scroll-mt-20 border-t border-[#2a2622] pt-8" aria-labelledby="method-h">
            <h2 id="method-h" className={label}>
              how i work
            </h2>
            <ol className="mt-5 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {method.map((item, index) => (
                <li key={item.step}>
                  <p className={`${mono} text-[13px] lowercase text-[#d4845a]`}>0{index + 1}</p>
                  <h3 className="mt-1 text-[1.9rem] leading-tight text-[#f6f1e7]" style={serif}>
                    {item.step}
                  </h3>
                  <p className="mt-2 max-w-md text-[16px] leading-relaxed text-[#c9c2b5]">{item.body}</p>
                  <p className={`${label} mt-2`}>seen at {item.seen}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-xl text-[1.5rem] leading-[1.2] text-[#f6f1e7]" style={serif}>
              I'm most useful where engineers work <i className="text-[#d4845a]">next to the people they build for.</i>
            </p>
          </section>

          {/* Proof: one result per place, each with a field note and its full story */}
          <section id="proof" className="mt-14 scroll-mt-20 border-t border-[#2a2622] pt-8" aria-labelledby="proof-h">
            <h2 id="proof-h" className={label}>
              proof
            </h2>
            <div className="mt-4 grid gap-px bg-[#2a2622] md:grid-cols-3">
              {results.map((result, index) => (
                <article key={result.slug} className="flex flex-col bg-[#0c0b09] py-6 md:px-6 md:first:pl-0 md:last:pr-0">
                  <p className={`${label} flex flex-wrap justify-between gap-x-3 gap-y-1`}>
                    <span className="whitespace-nowrap text-[#d4845a]">
                      0{index + 1} · {result.org}
                    </span>
                    <span className="whitespace-nowrap">{result.when}</span>
                  </p>
                  <p className="mt-3 text-[3.5rem] leading-none text-[#f6f1e7]" style={serif}>
                    {result.stat}
                  </p>
                  <p className="mt-1 text-[15px] text-[#a39e93]">{result.unit}</p>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#c9c2b5]">{result.line}</p>
                  <FieldNote className="mt-4">{result.note}</FieldNote>
                  <Link href={`/work/${result.slug}`} className={`${boxSecondary} mt-5 self-start`}>
                    read the full story →
                  </Link>
                </article>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="mt-14 scroll-mt-20 border-t border-[#2a2622] pt-8" aria-labelledby="projects-h">
            <h2 id="projects-h" className={label}>
              projects
            </h2>
            {/* Projects with a full story */}
            <div className="mt-4 divide-y divide-[#2a2622]">
              {builds.map((build) => {
                const shots = (cases[build.slug] as Story).images;
                return (
                  <article key={build.slug} className="grid gap-x-12 gap-y-6 py-8 first:pt-0 md:grid-cols-2">
                    <div className="min-w-0">
                      <p className={`${label} flex flex-wrap gap-x-3 gap-y-1`}>
                        <span className="text-[#d4845a]">{build.name}</span>
                        <span>{build.when}</span>
                      </p>
                      <p className="mt-3 text-[3.5rem] leading-none text-[#f6f1e7]" style={serif}>
                        {build.stat}
                      </p>
                      <p className="mt-1 text-[15px] text-[#a39e93]">{build.unit}</p>
                      <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#c9c2b5]">{build.line}</p>
                      <FieldNote className="mt-4">{build.note}</FieldNote>
                      <div className="mt-5 flex flex-wrap gap-2">
                        <Link href={`/work/${build.slug}`} className={boxSecondary}>
                          read the full story →
                        </Link>
                        {build.links?.map((link) => (
                          <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={boxSecondary}>
                            {link.label} ↗
                          </a>
                        ))}
                      </div>
                    </div>
                    {shots && <Gallery images={shots} name={build.name} />}
                  </article>
                );
              })}
            </div>
            <h3 className={`${label} mt-4 border-t border-[#2a2622] pt-8`}>earlier projects</h3>
            <div className="mt-5 grid gap-8 md:grid-cols-2">
              {doors.map((door) => (
                <a
                  key={door.name}
                  href={door.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4845a]"
                >
                  <span className="block aspect-[16/10] overflow-hidden border border-[#2a2622] bg-[#16140f]">
                    <img
                      src={door.image}
                      alt={`${door.name} screenshot`}
                      width={1400}
                      height={875}
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full transition duration-500 group-hover:scale-[1.02] ${
                        door.fit === "contain" ? "object-contain p-5" : "object-cover object-top"
                      }`}
                    />
                  </span>
                  <span className="mt-3 block text-[1.75rem] leading-tight" style={serif}>
                    {door.name} <span className="text-[#a39e93]">↗</span>
                  </span>
                  <span className="mt-1 block max-w-md text-[16px] leading-relaxed text-[#c9c2b5]">{door.line}</span>
                </a>
              ))}
            </div>
          </section>

          <div className="mt-14">
            <Closing education onLinkedIn={onLinkedIn} onCalendly={onCalendly} />
          </div>

          <footer className={`${label} mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-[#2a2622] pt-5`}>
            <span>vishwanth.dev</span>
            <button type="button" onClick={() => changeView("agent")} className="min-h-[44px] underline underline-offset-4 hover:text-[#f3efe6]">
              read it as your ai would
            </button>
          </footer>
        </main>
      )}
    </div>
  );
}

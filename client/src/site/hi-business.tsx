/**
 * /hi — where the printed business card's QR lands (vishwanth.dev/hi?ref=card).
 *
 * The card promises: "Tell me what slows your business down. I'll fix it." and
 * "Scan for a free 15-min call + 3 things you can automate." This page keeps
 * that promise first: one amber action (book the call), plain-language
 * outcomes for a non-technical owner, proof, and a no-call way to reach out.
 * Recruiter links live in the footer.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { CalendarDays, Mail, MessageSquare, Phone } from "lucide-react";
import { ContactButton, boxSecondary, sans, serif as display } from "./ui";
import photoSmall from "@/assets/profile-sm.jpg";
import { person } from "./copy";
import { backendEnabled, looksProfane, submitLead, track } from "./hi-data";

const SITE_URL = "https://vishwanth.dev/hi";
const monoCls = "font-['IBM_Plex_Mono',ui-monospace,monospace]";
const label = `${monoCls} text-[12px] lowercase tracking-[0.06em]`;
const field =
  "mt-2 block w-full rounded-none border border-white/20 bg-transparent px-4 py-3 text-base text-[#f3efe6] placeholder:text-[#f3efe6]/40 focus:border-[#f3efe6] focus:outline-none";
const primary = `flex min-h-[56px] w-full items-center justify-center gap-2 bg-[#d4845a] px-4 text-[14px] font-medium lowercase ${monoCls} text-[#1a120b] active:bg-[#e0956b] hover:bg-[#e0956b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3efe6]`;
const secondary = `flex min-h-[52px] w-full items-center justify-center gap-2 border border-white/25 px-4 text-[13px] lowercase ${monoCls} active:bg-white/10 hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4845a]`;

const OUTCOMES: { title: string; body: string }[] = [
  { title: "Never miss a customer", body: "Calls, texts and messages answered right away, even after hours." },
  { title: "A calendar that fills itself", body: "Booking, reminders and rescheduling without the back-and-forth." },
  { title: "Leads that don’t go cold", body: "Every inquiry followed up, so fewer people slip away." },
  { title: "Paperwork done for you", body: "Invoices, forms and data entry handled, with you checking the result." },
  { title: "Your numbers in one place", body: "Spreadsheets, orders and reports pulled together automatically." },
  { title: "Software built for how you work", body: "A small app or internal tool when off-the-shelf doesn’t fit." },
];

const STEPS: { title: string; body: string }[] = [
  { title: "You talk, I listen", body: "Walk me through a normal week and where the time goes." },
  { title: "I show you 3 things", body: "Three things you could automate, with what each would save you." },
  { title: "You decide", body: "If one is worth doing, I send a one-page plan with a fixed price. If AI isn\u2019t the right fix, I\u2019ll tell you. Either way, you keep the ideas." },
];

const TRUST: string[] = [
  "Fixed price before any work starts. Most first fixes take days, not months.",
  "We start small, with one problem, so you see results fast.",
  "Nothing runs without your OK. You can see and stop anything it does.",
  "Your data stays yours, in tools you already use where possible.",
];

export default function HiBusiness() {
  const reduced = useReducedMotion() ?? false;
  const givenName = person.name.split(" ")[0];
  const [source, setSource] = useState("direct");
  const [ctaInView, setCtaInView] = useState(true);
  const [typing, setTyping] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Lead form
  const [problem, setProblem] = useState("");
  const [firstName, setFirstName] = useState("");
  const [contact, setContact] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [shareNote, setShareNote] = useState("");

  useEffect(() => {
    const previous = document.title;
    document.title = "Vishwanth · Tell me what slows your business down";
    const ref = new URLSearchParams(window.location.search).get("ref")?.slice(0, 40) || "direct";
    setSource(ref);
    track("hi_view", { ref });
    if (ref === "card") track("card_scan", { ref });
    return () => {
      document.title = previous;
    };
  }, []);

  // Sticky bar shows once the main button has scrolled away, and hides while typing.
  useEffect(() => {
    const node = ctaRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setCtaInView(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && (el.tagName === "INPUT" || el.tagName === "TEXTAREA");
    const onIn = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  // Calendly keeps utm_* on the booking, so bookings can be counted by where they came from.
  const bookHref = `${person.calendly}?utm_source=${encodeURIComponent(source)}&utm_medium=hi`;
  const onBook = (where: string) => track("calendly_clicked", { page: "hi", where, ref: source });
  const smsHref = `sms:${person.phone}?&body=${encodeURIComponent(source === "card" ? `Hi ${givenName}, I got your card. ` : `Hi ${givenName}, `)}`;
  const mailHref = `mailto:${person.cardEmail}?subject=${encodeURIComponent(source === "card" ? "Got your card" : "Hi Vishwanth")}&body=${encodeURIComponent(
    "Hi Vishwanth,\n\nWhat's slowing my business down:\n\n",
  )}`;

  async function onLeadSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    const text = problem.trim();
    const reach = contact.trim();
    if (!text || reach.length < 3) {
      setError("Add what's slowing you down and a phone number or email so I can reply.");
      return;
    }
    if (looksProfane(text) || looksProfane(firstName)) {
      setError("Let's keep it friendly. Try rewording that.");
      return;
    }
    setError("");
    setSending(true);
    const ok = await submitLead({ problem: text, firstName, contact: reach, source });
    setSending(false);
    if (!ok) {
      setError("That didn't send. Check your connection, or text or email me instead.");
      return;
    }
    track("lead_submitted", { ref: source });
    setSent(true);
  }

  async function onShare() {
    track("share_clicked", { page: "hi", ref: source });
    const text = `${givenName} builds simple AI tools and custom software for businesses. Free 15-min call:`;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: `${givenName} · AI engineer`, text, url: SITE_URL });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${SITE_URL}`);
      setShareNote("Link copied. Paste it anywhere.");
    } catch (caught) {
      if (caught instanceof DOMException && caught.name === "AbortError") return;
      setShareNote(`Copy this link: ${SITE_URL}`);
    }
  }

  const fade = (delay: number) => ({
    initial: reduced ? false : ({ opacity: 0, y: 10 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.22, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div style={{ ...sans, color: "#f3efe6" }} className="min-h-[100svh] overflow-x-clip bg-[#0c0b09]">
      <main className="mx-auto w-full max-w-[640px] px-[max(1.25rem,env(safe-area-inset-left))] pb-[calc(7rem+env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] sm:pt-12">
        {/* Who this is: a face and a plain title */}
        <motion.header {...fade(0)} className="flex items-center gap-3 text-[14px] leading-5">
          <img
            src={photoSmall}
            width={40}
            height={40}
            alt={`Photo of ${givenName}`}
            decoding="async"
            fetchPriority="high"
            className="h-10 w-10 shrink-0 rounded-full object-cover"
          />
          <p className="min-w-0 opacity-90">
            {person.name} <span className="opacity-60">·</span> <span className="opacity-80">AI Engineer</span>
          </p>
        </motion.header>

        {/* The promise, same words as the card */}
        <motion.section {...fade(0.06)} className="mt-8" aria-labelledby="hi-title">
          <p className={`${label} text-[#a39e93]`}>{source === "card" ? "Hi, you got my card" : "Hi, nice to meet you"}</p>
          <h1 id="hi-title" className="mt-3 text-[2.5rem] leading-[1.06] tracking-[-0.01em] text-[#f6f1e7] sm:text-[3.25rem]" style={display}>
            Tell me what slows your business down. <i className="text-[#d4845a]">I’ll fix it.</i>
          </h1>
          <p className="mt-4 text-[18px] leading-relaxed text-[#c9c2b5]">
            From a simple automation to custom software built just for you, using AI where it actually helps.
          </p>
        </motion.section>

        {/* The one action */}
        <motion.div {...fade(0.12)} ref={ctaRef} className="mt-7">
          <a href={bookHref} target="_blank" rel="noreferrer" onClick={() => onBook("hero")} className={primary}>
            <CalendarDays className="h-4 w-4" aria-hidden /> book a free 15-min call ↗
          </a>
          <p className="mt-3 text-[15px] leading-snug text-[#c9c2b5]">
            I’ll show you 3 things you can automate. No pitch, no pressure.
          </p>
          <p className="mt-2 text-[14px] leading-snug text-[#a39e93]">
            I built the AI system behind <Link href="/work/lexsy" className="underline underline-offset-4 hover:text-[#f3efe6]">Lexsy</Link>, used by about 50 companies.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a href={smsHref} onClick={() => track("text_clicked", { ref: source })} className={secondary}>
              <MessageSquare className="h-4 w-4" aria-hidden /> text me
            </a>
            <a href={mailHref} onClick={() => track("email_clicked", { page: "hi", ref: source })} className={secondary}>
              <Mail className="h-4 w-4" aria-hidden /> email me
            </a>
          </div>
        </motion.div>

        {/* How the call works */}
        <section className="mt-14 border-t border-white/15 pt-6" aria-labelledby="hi-call">
          <p id="hi-call" className={`${label} text-[#a39e93]`}>
            The free call
          </p>
          <ol className="mt-5 space-y-5">
            {STEPS.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-3">
                <span className="text-[1.75rem] leading-none text-[#d4845a]" style={display} aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <p className="text-[1.375rem] leading-tight text-[#f6f1e7]" style={display}>
                    {step.title}
                  </p>
                  <p className="mt-1 text-[16px] leading-relaxed text-[#c9c2b5]">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Outcomes in plain words */}
        <section className="mt-14 border-t border-white/15 pt-6" aria-labelledby="hi-help">
          <p id="hi-help" className={`${label} text-[#a39e93]`}>
            What I can do for you
          </p>
          <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {OUTCOMES.map((o) => (
              <li key={o.title} className="py-3.5">
                <p className="text-[1.25rem] leading-tight text-[#f6f1e7]" style={display}>
                  {o.title}
                </p>
                <p className="mt-1 text-[15px] leading-snug text-[#c9c2b5]">{o.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[17px] leading-relaxed text-[#c9c2b5]">
            Something else? <span className="text-[#f3efe6]">If it eats your time, I can probably fix it.</span> Tell me on the call.
          </p>
        </section>

        {/* Proof and trust */}
        <section className="mt-14 border-t border-white/15 pt-6" aria-labelledby="hi-proof">
          <p id="hi-proof" className={`${label} text-[#a39e93]`}>
            Recent work
          </p>
          <p className="mt-4 text-[1.5rem] leading-[1.2] text-[#f6f1e7]" style={display}>
            I built the AI system behind Lexsy, a legal workspace now serving about 50 companies.
          </p>
          <p className="mt-3 text-[16px] leading-relaxed text-[#c9c2b5]">
            The AI does the prep work: it gathers details, drafts documents and files signed paperwork. A lawyer approves every step that
            matters. I build the same way for small and growing businesses.
          </p>
          <Link href="/work/lexsy" className={`${monoCls} mt-2 inline-flex min-h-[44px] items-center text-[13px] lowercase underline underline-offset-4 opacity-80 hover:opacity-100`}>
            Read how it works
          </Link>

          <p className={`${label} mt-8 text-[#a39e93]`}>You stay in control</p>
          <ul className="mt-3 space-y-3">
            {TRUST.map((t) => (
              <li key={t} className="grid grid-cols-[1.25rem_1fr] gap-2 text-[16px] leading-relaxed text-[#c9c2b5]">
                <span className="text-[#d4845a]" aria-hidden>
                  ✓
                </span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Not ready to call */}
        <section className="mt-14 border-t border-white/15 pt-6" aria-labelledby="hi-lead">
          <p id="hi-lead" className={`${label} text-[#a39e93]`}>
            Not ready for a call?
          </p>
          <p className="mt-3 text-[1.5rem] leading-[1.2] text-[#f6f1e7]" style={display}>
            Tell me what’s slowing you down. I’ll reply with an idea or two.
          </p>
          <AnimatePresence mode="wait" initial={false}>
            {sent ? (
              <motion.div
                key="sent"
                role="status"
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 border border-[#f3efe6] px-4 py-5"
              >
                <p className="text-2xl leading-snug" style={display}>
                  Got it{firstName.trim() ? `, ${firstName.trim()}` : ""}. Thank you.
                </p>
                <p className="mt-2 text-[16px] leading-relaxed text-[#c9c2b5]">I’ll get back to you within a day.</p>
              </motion.div>
            ) : backendEnabled ? (
              <motion.form key="form" onSubmit={onLeadSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label htmlFor="lead-problem" className={`${label} text-[#a39e93]`}>
                    What’s slowing your business down?
                  </label>
                  <textarea
                    id="lead-problem"
                    name="problem"
                    rows={3}
                    maxLength={1000}
                    required
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    placeholder="e.g. We miss calls when we’re busy, and invoices take my whole Sunday."
                    className={`${field} resize-y`}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="lead-name" className={`${label} text-[#a39e93]`}>
                      First name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      name="first_name"
                      maxLength={60}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      autoComplete="given-name"
                      autoCapitalize="words"
                      className={field}
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-contact" className={`${label} text-[#a39e93]`}>
                      Phone or email
                    </label>
                    <input
                      id="lead-contact"
                      type="text"
                      name="contact"
                      maxLength={120}
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      className={field}
                    />
                  </div>
                </div>
                <p className="text-sm leading-snug opacity-60">Only used to reply to you. Never shared or shown.</p>
                <button
                  type="submit"
                  disabled={sending}
                  className={`min-h-[52px] w-full bg-[#f3efe6] px-6 py-3 text-[13px] font-medium lowercase ${monoCls} text-[#0c0b09] active:bg-white disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4845a]`}
                >
                  {sending ? "Sending…" : "Send"}
                </button>
                {error && (
                  <p role="alert" className="text-base leading-snug">
                    {error}
                  </p>
                )}
              </motion.form>
            ) : (
              <motion.div key="fallback" className="mt-5 grid grid-cols-2 gap-2">
                <a href={smsHref} className={secondary}>
                  <MessageSquare className="h-4 w-4" aria-hidden /> text me
                </a>
                <a href={mailHref} className={secondary}>
                  <Mail className="h-4 w-4" aria-hidden /> email me
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Pass it on */}
        <section className="mt-14 border-t border-white/15 pt-6" aria-label="Pass it on">
          <p className={`${label} text-[#a39e93]`}>Pass it on</p>
          <p className="mt-3 text-[1.5rem] leading-[1.2]" style={display}>
            Know someone who’s always busy? Send them this.
          </p>
          <button type="button" onClick={onShare} className={`${secondary} mt-4`}>
            Share this page
          </button>
          {shareNote && (
            <p role="status" className="mt-3 break-words text-sm leading-snug opacity-75">
              {shareNote}
            </p>
          )}
        </section>

        {/* Other ways, for recruiters and the curious */}
        <section className="mt-14 border-t border-white/15 pt-6" aria-label="More about me">
          <p className={`${label} text-[#a39e93]`}>More about me</p>
          <p className="mt-3 text-[16px] leading-relaxed text-[#c9c2b5]">
            Software engineer with 5+ years building production systems, working with businesses anywhere.
          </p>
          <nav className="mt-4 grid grid-cols-2 gap-2" aria-label="More ways to reach me">
            <ContactButton kind="linkedin" text="linkedin" className="w-full whitespace-nowrap" onClick={() => track("linkedin_clicked", { page: "hi", ref: source })} />
            <ContactButton kind="resume" className="w-full whitespace-nowrap" />
            <ContactButton kind="github" className="w-full whitespace-nowrap" />
            <a href={`tel:${person.phone}`} onClick={() => track("call_clicked", { ref: source })} aria-label={`Call ${person.phoneDisplay}`} className={`${boxSecondary} w-full whitespace-nowrap`}>
              <Phone className="h-4 w-4 shrink-0" aria-hidden />
              <span>call me</span>
            </a>
          </nav>
        </section>

        <footer className="mt-6 border-t border-white/10 pt-2">
          <Link href="/" className={`inline-flex min-h-[44px] items-center ${label} opacity-70 hover:opacity-100`}>
            See the main site
          </Link>
        </footer>
      </main>

      {/* Sticky bar: the same one action, once the hero button has scrolled away. */}
      <AnimatePresence>
        {!ctaInView && !typing && (
          <motion.div
            key="bar"
            initial={reduced ? false : { y: "100%" }}
            animate={{ y: 0 }}
            exit={reduced ? { opacity: 0 } : { y: "100%" }}
            transition={{ duration: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0c0b09]/95 px-[max(1.25rem,env(safe-area-inset-left))] pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur"
          >
            <a
              href={bookHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => onBook("sticky")}
              className={`${primary} mx-auto max-w-[640px]`}
            >
              <CalendarDays className="h-4 w-4" aria-hidden /> book a free 15-min call ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

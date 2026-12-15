// notify-lead: sends each new /hi lead to Vishwanth on Telegram.
//
// Called by a database trigger after every insert into public.leads. It ignores
// the request body: it reads leads that haven't been sent yet with the service
// role, sends them, and stamps notified_at. So calling it from outside can only
// re-send real, unsent leads, never arbitrary text.
//
// Deploy with verify_jwt = false (the trigger calls it without a key).
// Secrets (Supabase > Edge Functions > Secrets): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

Deno.serve(async () => {
  const token = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const chatId = Deno.env.get("TELEGRAM_CHAT_ID");
  if (!token || !chatId) {
    console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID secret");
    return new Response(JSON.stringify({ ok: false, error: "missing secrets" }), { status: 500 });
  }

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });

  const { data: leads, error } = await db
    .from("leads")
    .select("id, problem, first_name, contact, source, created_at")
    .is("notified_at", null)
    .order("created_at", { ascending: true })
    .limit(10);
  if (error) {
    console.error("Read leads failed", error.message);
    return new Response(JSON.stringify({ ok: false }), { status: 500 });
  }

  let sent = 0;
  for (const lead of leads ?? []) {
    const when = new Date(lead.created_at).toLocaleString("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
    });
    const fromCard = lead.source === "card";
    const text = [
      `\u{1F514} <b>New lead${fromCard ? " from your card" : ""}</b>`,
      "",
      `<b>${escape(lead.first_name || "Someone")}</b>: “${escape(lead.problem)}”`,
      "",
      `Contact: ${escape(lead.contact)}`,
      `Source: ${escape(lead.source || "direct")} · ${when}`,
    ].join("\n");

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML", disable_web_page_preview: true }),
    });
    if (!res.ok) {
      console.error("Telegram send failed", res.status, await res.text());
      continue; // stays unsent; the next lead's trigger retries it
    }
    await db.from("leads").update({ notified_at: new Date().toISOString() }).eq("id", lead.id);
    sent++;
  }

  return new Response(JSON.stringify({ ok: true, sent }), { headers: { "Content-Type": "application/json" } });
});

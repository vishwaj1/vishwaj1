-- Ping the notify-lead edge function after every new lead (it sends a Telegram message).
create extension if not exists pg_net with schema extensions;

alter table public.leads add column if not exists notified_at timestamptz;

create or replace function public.leads_notify() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
begin
  perform net.http_post(
    url := 'https://pvtmfvvabvytxwxfwikn.supabase.co/functions/v1/notify-lead',
    body := '{}'::jsonb,
    headers := '{"Content-Type": "application/json"}'::jsonb,
    timeout_milliseconds := 20000
  );
  return new;
end $$;

revoke all on function public.leads_notify() from public, anon, authenticated;

drop trigger if exists leads_notify on public.leads;
create trigger leads_notify after insert on public.leads
  for each row execute function public.leads_notify();

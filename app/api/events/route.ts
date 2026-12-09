import { createClient } from "@supabase/supabase-js";

// This endpoint accepts event *names only*, never field contents or user identifiers.
// Uses the public Supabase key solely to call a restricted SECURITY DEFINER RPC.
const TYPES = new Set([
  "form_started",
  "draft_saved",
  "draft_restored",
  "submission_succeeded",
  "submission_failed",
]);
const KEY = /^fs_pk_[0-9a-f]{32}$/;
const FORM = /^[A-Za-z][A-Za-z0-9_:-]{0,79}$/;

function allowedOrigin(origin: string | null): { origin: string; hostname: string } | null {
  if (!origin || origin.length > 350) return null;
  try {
    const url = new URL(origin);
    if (url.origin !== origin || url.username || url.password) return null;
    const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
    if (url.protocol !== "https:" && !(local && url.protocol === "http:")) return null;
    return { origin: url.origin, hostname: url.hostname.toLowerCase() };
  } catch {
    return null;
  }
}

function headers(origin?: string) {
  return {
    "Cache-Control": "no-store",
    "Vary": "Origin",
    ...(origin ? { "Access-Control-Allow-Origin": origin } : {}),
  };
}

export function OPTIONS(request: Request) {
  const origin = allowedOrigin(request.headers.get("origin"));
  if (!origin) return new Response(null, { status: 403, headers: headers() });
  return new Response(null, {
    status: 204,
    headers: {
      ...headers(origin.origin),
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "300",
    },
  });
}

export async function POST(request: Request) {
  const origin = allowedOrigin(request.headers.get("origin"));
  if (!origin) return Response.json({ ok: false }, { status: 403, headers: headers() });

  try {
    if (Number(request.headers.get("content-length")) > 512) {
      return Response.json({ ok: false }, { status: 413, headers: headers(origin.origin) });
    }
    const raw = await request.text();
    if (raw.length > 512) {
      return Response.json({ ok: false }, { status: 413, headers: headers(origin.origin) });
    }
    const body: unknown = JSON.parse(raw);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ ok: false }, { status: 400, headers: headers(origin.origin) });
    }
    const payload = body as Record<string, unknown>;
    if (
      Object.keys(payload).length !== 3 ||
      typeof payload.projectKey !== "string" || !KEY.test(payload.projectKey) ||
      typeof payload.formKey !== "string" || !FORM.test(payload.formKey) ||
      typeof payload.eventType !== "string" || !TYPES.has(payload.eventType)
    ) {
      return Response.json({ ok: false }, { status: 400, headers: headers(origin.origin) });
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
    if (!url || !key) return Response.json({ ok: false }, { status: 503, headers: headers(origin.origin) });
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    });
    const { data, error } = await supabase.rpc("record_form_event", {
      p_public_key: payload.projectKey,
      p_form_key: payload.formKey,
      p_event_type: payload.eventType,
      p_origin_host: origin.hostname,
    });

    if (error) {
      console.error("[FormSaver] Event ingestion failed:", error.code);
      return Response.json({ ok: false }, { status: 503, headers: headers(origin.origin) });
    }
    if (data !== true) {
      return Response.json({ ok: false }, { status: 403, headers: headers(origin.origin) });
    }

    return Response.json({ ok: true }, { status: 202, headers: headers(origin.origin) });
  } catch {
    return Response.json({ ok: false }, { status: 400, headers: headers(origin.origin) });
  }
}

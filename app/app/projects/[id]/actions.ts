"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const HOST = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)(?:\.(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?))*$/;

export async function updateProjectDomain(input: {
  id: string;
  domain: string;
}): Promise<{ ok: true; domain: string } | { ok: false; error: string }> {
  if (!UUID.test(input.id)) return { ok: false, error: "Invalid project." };

  let hostname: string;
  try {
    const value = input.domain.trim();
    const url = new URL(value.includes("://") ? value : "https://" + value);
    if (
      !["https:", "http:"].includes(url.protocol) ||
      url.username || url.password || url.search || url.hash || url.pathname !== "/" ||
      !url.hostname || url.hostname.length > 253
    ) {
      return { ok: false, error: "Enter a hostname such as example.com." };
    }
    hostname = url.hostname.toLowerCase();
    if (!HOST.test(hostname)) return { ok: false, error: "Enter a valid website hostname." };
  } catch {
    return { ok: false, error: "Enter a valid website hostname." };
  }

  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) return { ok: false, error: "Please sign in." };

  const { data, error } = await supabase
    .from("projects")
    .update({ domain: hostname })
    .eq("id", input.id)
    .eq("user_id", user.id)
    .eq("platform", "Web")
    .select("id")
    .maybeSingle();

  if (error) return { ok: false, error: error.message };
  if (!data) return { ok: false, error: "Website project not found." };

  revalidatePath("/app/projects");
  revalidatePath("/app/projects/" + input.id);
  return { ok: true, domain: hostname };
}

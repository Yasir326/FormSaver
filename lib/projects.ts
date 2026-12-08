import { createClient } from "@/lib/supabase/server";

export type ProjectRow = {
  id: string;
  name: string;
  domain: string | null;
  platform: "Web" | "Mobile";
  status: string;
  created_at: string;
  forms: number;
};

export async function listProjects(): Promise<ProjectRow[]> {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("You must be signed in to view projects.");
  }

  const { data, error } = await supabase
    .from("projects")
    .select("id, name, domain, platform, status, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((project) => ({
    id: project.id,
    name: project.name,
    domain: project.domain,
    platform: project.platform as "Web" | "Mobile",
    status: project.status,
    created_at: project.created_at,
    forms: 0,
  }));
}

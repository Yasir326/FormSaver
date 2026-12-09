import { notFound, redirect } from "next/navigation";
import ProjectDetails from "@/components/formsaver/ProjectDetails";
import { createClient } from "@/lib/supabase/server";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!UUID_PATTERN.test(id)) notFound();

  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) redirect("/auth/login");

  const { data: project, error } = await supabase
    .from("projects")
    .select("id, name, domain, platform, status, created_at, public_key")
    .eq("id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    throw new Error(`Unable to load project. Make sure the public-key migration is applied: ${error.message}`);
  }

  if (!project) notFound();

  const baseUrl = (
    process.env.FORMSAVER_PUBLIC_URL ||
    (process.env.NODE_ENV === "production"
      ? "https://formsaver.net"
      : "http://localhost:3000")
  ).replace(/\/+$/, "");

  return <ProjectDetails project={project} baseUrl={baseUrl} />;
}

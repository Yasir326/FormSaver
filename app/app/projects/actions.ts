"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type CreateProjectInput = {
  name: string;
  domain?: string;
  platform: "Web" | "Mobile";
};

export type CreateProjectResult =
  | { ok: true }
  | { ok: false; error: string };

export async function createProject(
  input: CreateProjectInput,
): Promise<CreateProjectResult> {
  const name = input.name.trim();
  if (!name) {
    return { ok: false, error: "Project name is required." };
  }

  if (input.platform !== "Web" && input.platform !== "Mobile") {
    return { ok: false, error: "Choose a valid platform." };
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return { ok: false, error: "You must be signed in to create a project." };
    }

    const { error } = await supabase.from("projects").insert({
      user_id: user.id,
      name,
      domain: input.domain?.trim() || null,
      platform: input.platform,
      status: "Pending",
    });

    if (error) {
      return { ok: false, error: error.message };
    }

    revalidatePath("/app/projects");
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error:
        error instanceof Error ? error.message : "Could not create project.",
    };
  }
}

import { createClient } from "@/lib/supabase/server";

export type EventTotals = {
  started: number;
  saved: number;
  restored: number;
  succeeded: number;
  failed: number;
};

export type DailyCounts = EventTotals & { date: string };
export type FormCounts = EventTotals & {
  projectId: string;
  projectName: string;
  formKey: string;
};
export type AnalyticsSnapshot = {
  totals: EventTotals;
  daily: DailyCounts[];
  forms: FormCounts[];
  activeProjects: number;
  activeForms: number;
  errorMessage?: string;
};

const emptyTotals = (): EventTotals => ({
  started: 0, saved: 0, restored: 0, succeeded: 0, failed: 0,
});

function emptySnapshot(errorMessage: string): AnalyticsSnapshot {
  const now = new Date();
  const todayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return {
    totals: emptyTotals(),
    daily: Array.from({ length: 7 }, (_, index) => ({
      ...emptyTotals(),
      date: new Date(todayUTC - (6 - index) * 86400000).toISOString().slice(0, 10),
    })),
    forms: [],
    activeProjects: 0,
    activeForms: 0,
    errorMessage,
  };
}

type AggregateRow = {
  project_id: string;
  project_name: string;
  form_key: string;
  event_type: string;
  event_day: string;
  event_count: number | string;
};

const types: Record<string, keyof EventTotals> = {
  form_started: "started",
  draft_saved: "saved",
  draft_restored: "restored",
  submission_succeeded: "succeeded",
  submission_failed: "failed",
};

export async function getAnalytics(): Promise<AnalyticsSnapshot> {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) throw new Error("Please sign in to view analytics.");

  const { data, error } = await supabase.rpc("get_form_event_counts", { p_days: 7 });
  if (error) {
    console.error("[FormSaver] Analytics fetch failed:", error.code);
    return emptySnapshot("Analytics is unavailable. Apply the form event analytics migration in Supabase and check the database connection.");
  }

  const totals = emptyTotals();
  const forms = new Map<string, FormCounts>();
  const days = new Map<string, DailyCounts>();
  const projectIds = new Set<string>();

  for (const raw of (data ?? []) as AggregateRow[]) {
    const type = types[raw.event_type];
    const count = Number(raw.event_count);
    if (!type || !Number.isSafeInteger(count) || count < 0) continue;

    const date = String(raw.event_day).slice(0, 10);
    const id = raw.project_id + ":" + raw.form_key;
    const form = forms.get(id) ?? {
      ...emptyTotals(),
      projectId: raw.project_id,
      projectName: raw.project_name,
      formKey: raw.form_key,
    };
    form[type] += count;
    forms.set(id, form);
    projectIds.add(raw.project_id);
    totals[type] += count;

    const daily = days.get(date) ?? { ...emptyTotals(), date };
    daily[type] += count;
    days.set(date, daily);
  }

  // Show the last seven UTC dates, including empty dates.
  const daily: DailyCounts[] = [];
  const now = new Date();
  const todayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date(todayUTC - offset * 86400000).toISOString().slice(0, 10);
    daily.push(days.get(date) ?? { ...emptyTotals(), date });
  }

  return {
    totals,
    daily,
    forms: [...forms.values()].sort((a, b) =>
      b.started + b.restored + b.succeeded - (a.started + a.restored + a.succeeded)
    ),
    activeProjects: projectIds.size,
    activeForms: forms.size,
  };
}

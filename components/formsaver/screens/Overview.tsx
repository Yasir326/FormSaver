"use client";

import RealAnalytics from "@/components/formsaver/RealAnalytics";
import type { AnalyticsSnapshot } from "@/lib/analytics";

export default function Overview({ snapshot }: { snapshot: AnalyticsSnapshot }) {
  return <RealAnalytics snapshot={snapshot} mode="overview" />;
}

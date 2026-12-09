import Analytics from "@/components/formsaver/screens/Analytics";
import { getAnalytics } from "@/lib/analytics";

export default async function AnalyticsPage() {
  const snapshot = await getAnalytics();
  return <Analytics snapshot={snapshot} />;
}

import Overview from "@/components/formsaver/screens/Overview";
import { getAnalytics } from "@/lib/analytics";

export default async function DashboardHome() {
  const snapshot = await getAnalytics();
  return <Overview snapshot={snapshot} />;
}

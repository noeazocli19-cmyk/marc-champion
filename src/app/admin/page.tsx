import { AdminPanel } from "@/components/portfolio/admin-panel";
import { hasAdminSession } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authenticated = await hasAdminSession();
  return <AdminPanel authenticated={authenticated} />;
}

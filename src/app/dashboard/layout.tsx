import { redirect } from "next/navigation";
import { getServerSession } from "@/lib/auth";
import { DashboardNav } from "@/components/dashboard/nav";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession();
  if (!session) redirect("/login");

  return (
    <div className="min-h-screen">
      <DashboardNav />
      <main className="lg:pl-64 min-h-screen">
        <div className="p-6 lg:p-10">{children}</div>
      </main>
    </div>
  );
}

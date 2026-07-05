import { ReactNode } from "react";
import { redirect } from "next/navigation";

import { getAuthenticatedUser } from "@/lib/server/auth";
import { PortalSidebar } from "@/components/layout/portal-sidebar";

export const dynamic = "force-dynamic";

export default async function PortalLayout({ children }: { children: ReactNode }) {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen bg-background">
      <PortalSidebar user={user} />
      <main className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-7xl px-6 py-8">{children}</div>
      </main>
    </div>
  );
}

import React from "react";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/auth";
import { readCmsStore } from "@/lib/cms-store";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Console | Helping Hands CMS",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    redirect("/admin/login");
  }

  const store = await readCmsStore();
  return <AdminDashboardClient initialData={store} username={session.username ?? "admin"} />;
}

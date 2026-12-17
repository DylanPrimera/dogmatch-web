import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { requireMe } from "@/lib/require-me";
import { AdminShell } from "./ui/admin-shell";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const { me, error } = await requireMe();
  if (error) return <ApiErrorPanel error={error} />;
  if (me.role !== "ADMIN") notFound();
  return <AdminShell>{children}</AdminShell>;
}

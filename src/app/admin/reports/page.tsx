import type { Metadata } from "next";
import { getReports } from "@/actions/admin/get-reports";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { ReportsAdmin } from "./ui/reports-admin";

export const metadata: Metadata = { title: "Admin · Reportes" };

export default async function AdminReportsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const [open, resolved] = await Promise.all([getReports("OPEN"), getReports("RESOLVED")]);
  if (!open.ok) return <ApiErrorPanel error={open.error} />;
  if (!resolved.ok) return <ApiErrorPanel error={resolved.error} />;
  return <ReportsAdmin status={status === "resolved" ? "RESOLVED" : "OPEN"} initialOpen={open.data} initialResolved={resolved.data} />;
}

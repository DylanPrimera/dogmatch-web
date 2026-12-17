import type { Metadata } from "next";
import { getVerificationQueue } from "@/actions/admin/get-verification-queue";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { VerificationAdmin } from "./ui/verification-admin";

export const metadata: Metadata = { title: "Admin · Verificación" };

export default async function AdminVerificationPage() {
  const queue = await getVerificationQueue();
  if (!queue.ok) return <ApiErrorPanel error={queue.error} />;
  return <VerificationAdmin initialQueue={queue.data} />;
}

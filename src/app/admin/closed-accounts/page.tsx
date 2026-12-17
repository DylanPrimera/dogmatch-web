import type { Metadata } from "next";
import { getClosedAccounts } from "@/actions/admin/get-closed-accounts";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { ClosedList } from "./ui/closed-list";

export const metadata: Metadata = { title: "Admin · Cuentas cerradas" };

export default async function AdminClosedAccountsPage() {
  const accounts = await getClosedAccounts();
  if (!accounts.ok) return <ApiErrorPanel error={accounts.error} />;
  return <ClosedList initialAccounts={accounts.data} />;
}

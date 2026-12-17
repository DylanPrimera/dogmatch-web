import type { Metadata } from "next";
import { connection } from "next/server";
import { AuthShell } from "@/components/ui/auth-shell/auth-shell";
import { supportEmail } from "@/config/support";
import { ClosedAccountPanel } from "./ui/closed-account-panel";

export const metadata: Metadata = { title: "Cuenta cerrada" };

export default async function AccountClosedPage() {
  await connection();
  return (
    <AuthShell>
      <ClosedAccountPanel supportEmail={supportEmail()} />
    </AuthShell>
  );
}

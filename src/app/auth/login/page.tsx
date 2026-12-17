import { auth } from "@clerk/nextjs/server";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/ui/auth-shell/auth-shell";
import { AuthForm } from "../ui/auth-form";

export const metadata: Metadata = { title: "Entrar" };

export default async function LoginPage() {
  const { userId } = await auth();
  if (userId) redirect("/discover");
  return (
    <AuthShell
      headRight={
        <Link href="/auth/register" className="text-[15px] font-semibold text-ink underline">
          Crear cuenta
        </Link>
      }
    >
      <div className="mx-auto w-full max-w-md">
        <AuthForm mode="signin" />
      </div>
    </AuthShell>
  );
}

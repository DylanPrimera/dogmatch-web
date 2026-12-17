import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";
import { AuthShell } from "@/components/ui/auth-shell/auth-shell";

export const metadata: Metadata = { title: "Entrar" };

export default function ContinueSignInPage() {
  return (
    <AuthShell>
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <SignIn
          routing="path"
          path="/auth/login/continue"
          signUpUrl="/auth/register"
          fallbackRedirectUrl="/discover"
        />
      </div>
    </AuthShell>
  );
}

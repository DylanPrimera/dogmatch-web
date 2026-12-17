import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";
import { AuthShell } from "@/components/ui/auth-shell/auth-shell";

export const metadata: Metadata = { title: "Verifica tu correo" };

export default function VerifySignUpPage() {
  return (
    <AuthShell>
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <SignUp
          routing="path"
          path="/auth/register/verify"
          signInUrl="/auth/login"
          fallbackRedirectUrl="/onboarding/legal"
        />
      </div>
    </AuthShell>
  );
}

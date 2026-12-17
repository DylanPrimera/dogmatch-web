import { AuthenticateWithRedirectCallback } from "@clerk/nextjs";

export default function SsoCallbackPage() {
  return (
    <AuthenticateWithRedirectCallback
      signInFallbackRedirectUrl="/discover"
      signUpFallbackRedirectUrl="/onboarding/legal"
      continueSignUpUrl="/auth/register/verify/continue"
    />
  );
}

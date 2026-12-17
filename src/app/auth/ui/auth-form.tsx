"use client";

import { useSignIn, useSignUp } from "@clerk/nextjs";
import { IconEye, IconEyeOff } from "@tabler/icons-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { FieldError, FieldHint, FieldLabel } from "@/components/ui/field/field";
import { Notice } from "@/components/ui/notice/notice";
import { authErrorsFor, authMessages, clerkErrorCodes, isValidEmail, type AuthErrors, type AuthMode } from "./clerk-errors";
import { GoogleButton } from "./google-button";

const afterSignUpPath = "/onboarding/legal";
const afterSignInPath = "/discover";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const { signUp } = useSignUp();
  const { signIn } = useSignIn();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<AuthErrors>({});
  const [pending, setPending] = useState(false);
  const isSignup = mode === "signup";

  function go(path: string, decorateUrl: (url: string) => string = (url) => url) {
    const url = decorateUrl(path);
    if (url.startsWith("http")) window.location.href = url;
    else router.push(url);
  }

  async function continueWithGoogle() {
    setPending(true);
    const params = { strategy: "oauth_google" as const, redirectCallbackUrl: "/auth/sso-callback" };
    const { error } = isSignup
      ? await signUp.sso({ ...params, redirectUrl: afterSignUpPath })
      : await signIn.sso({ ...params, redirectUrl: afterSignInPath });
    if (error) {
      setErrors({ form: authMessages.generic });
      setPending(false);
    }
  }

  async function submitSignup() {
    const { error } = await signUp.password({ emailAddress: email.trim(), password });
    if (error) return setErrors(authErrorsFor("signup", clerkErrorCodes(error)));
    if (signUp.status === "complete") {
      await signUp.finalize({ navigate: ({ decorateUrl }) => go(afterSignUpPath, decorateUrl) });
      return;
    }
    if (signUp.unverifiedFields.includes("email_address")) return go("/auth/register/verify/verify-email-address");
    go("/auth/register/verify/continue");
  }

  async function submitSignin() {
    const { error } = await signIn.password({ emailAddress: email.trim(), password });
    if (error) return setErrors(authErrorsFor("signin", clerkErrorCodes(error)));
    if (signIn.status === "complete") {
      await signIn.finalize({ navigate: ({ decorateUrl }) => go(afterSignInPath, decorateUrl) });
      return;
    }
    go("/auth/login/continue/factor-two");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setErrors(isSignup ? { email: authMessages.invalidEmail } : { form: authMessages.wrongCredentials });
      return;
    }
    setErrors({});
    setPending(true);
    try {
      if (isSignup) await submitSignup();
      else await submitSignin();
    } catch {
      setErrors({ form: authMessages.generic });
    } finally {
      setPending(false);
    }
  }

  const passwordInvalid = Boolean(errors.password) || (!isSignup && Boolean(errors.form));

  return (
    <div className="card p-6 sm:p-8">
      {isSignup ? (
        <div>
          <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">Crea tu cuenta</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">Es gratis. Entra con Google o con tu correo.</p>
        </div>
      ) : (
        <div>
          <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">Entra a DogMatch</h1>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-2">Con Google o con el correo de tu cuenta.</p>
        </div>
      )}

      <GoogleButton onClick={continueWithGoogle} disabled={pending} />

      <div className="my-6 flex items-center gap-3 text-sm text-ink-2">
        <hr aria-hidden="true" className="m-0 h-px flex-1 border-0 bg-line-strong" />
        o con tu correo
        <hr aria-hidden="true" className="m-0 h-px flex-1 border-0 bg-line-strong" />
      </div>

      {errors.form ? (
        <Notice tone="error" className="mb-5">
          {errors.form}
        </Notice>
      ) : null}

      <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
        <div>
          <FieldLabel htmlFor="auth-email">Correo</FieldLabel>
          <input
            id="auth-email"
            name="email"
            type="email"
            className="field"
            autoComplete="email"
            inputMode="email"
            placeholder="nombre@correo.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "auth-email-msg" : undefined}
          />
          {errors.email ? <FieldError id="auth-email-msg">{errors.email}</FieldError> : null}
        </div>
        <div>
          <FieldLabel htmlFor="auth-pass">Contraseña</FieldLabel>
          <div className="relative">
            <input
              id="auth-pass"
              name="password"
              type={showPassword ? "text" : "password"}
              className="field pr-14"
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={passwordInvalid ? true : undefined}
              aria-describedby={errors.password ? "auth-pass-msg" : undefined}
            />
            <button
              type="button"
              className="absolute right-1 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-ink-2 hover:bg-ivory"
              aria-label={showPassword ? "Ocultar la contraseña" : "Mostrar la contraseña"}
              onClick={() => setShowPassword((value) => !value)}
            >
              {showPassword ? <IconEyeOff className="size-5" aria-hidden="true" /> : <IconEye className="size-5" aria-hidden="true" />}
            </button>
          </div>
          {errors.password ? <FieldError id="auth-pass-msg">{errors.password}</FieldError> : null}
          {!isSignup ? (
            <FieldHint>
              <Link href="/auth/login/continue" className="font-semibold text-ink underline">
                Olvidé mi contraseña
              </Link>
            </FieldHint>
          ) : null}
        </div>
        {isSignup ? <div id="clerk-captcha" /> : null}
        <button type="submit" className="btn btn-primary w-full" disabled={pending}>
          {isSignup ? "Crear cuenta" : "Entrar"}
        </button>
      </form>

      {isSignup ? (
        <p className="mt-6 text-center text-[15px] text-ink-2">
          ¿Ya tienes cuenta?{" "}
          <Link href="/auth/login" className="font-semibold text-ink underline">
            Entrar
          </Link>
        </p>
      ) : (
        <p className="mt-6 text-center text-[15px] text-ink-2">
          ¿Aún no tienes cuenta?{" "}
          <Link href="/auth/register" className="font-semibold text-ink underline">
            Crear cuenta
          </Link>
        </p>
      )}
    </div>
  );
}

"use client";

import { IconArrowLeft, IconArrowRight, IconChevronDown } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { updateMe } from "@/actions/users/update-me";
import { Notice } from "@/components/ui/notice/notice";
import { onboardingPaths } from "@/config/onboarding";
import { queryKeys } from "@/lib/query-keys";
import { errorMessage } from "@/utils/error-messages";

type Consent = "adult" | "terms" | "internationalTransfer";

const missingMessage = errorMessage("LEGAL_ACCEPTANCE_REQUIRED");

export function LegalForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [checked, setChecked] = useState<Record<Consent, boolean>>({ adult: false, terms: false, internationalTransfer: false });
  const [error, setError] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: updateMe,
    onSuccess: (result) => {
      if (!result.ok) {
        setError(errorMessage(result.error.code));
        return;
      }
      queryClient.setQueryData(queryKeys.me, result.data);
      router.push(onboardingPaths[result.data.onboardingStep]);
    },
    onError: () => setError(errorMessage("INTERNAL_ERROR")),
  });

  function toggle(consent: Consent, value: boolean) {
    setChecked((current) => ({ ...current, [consent]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!checked.adult || !checked.terms || !checked.internationalTransfer) {
      setError(missingMessage);
      return;
    }
    setError(null);
    mutation.mutate({ acceptLegal: checked });
  }

  const invalid = (consent: Consent) => (error === missingMessage && !checked[consent] ? true : undefined);

  return (
    <>
      {error ? (
        <Notice tone="error" className="mt-5">
          {error}
        </Notice>
      ) : null}
      <form onSubmit={handleSubmit} className="mt-6 grid gap-3" noValidate>
        <label className="consent">
          <input type="checkbox" aria-invalid={invalid("adult")} aria-labelledby="consent-adult-title" aria-describedby="consent-adult-desc" name="adult" checked={checked.adult} onChange={(event) => toggle("adult", event.target.checked)} />
          <span>
            <span id="consent-adult-title" className="block font-semibold">Tengo 18 años o más</span>
            <span id="consent-adult-desc" className="mt-0.5 block text-ink-2">DogMatch es solo para personas mayores de edad.</span>
          </span>
        </label>
        <label className="consent">
          <input type="checkbox" aria-invalid={invalid("terms")} aria-labelledby="consent-terms-title" aria-describedby="consent-terms-desc" name="terms" checked={checked.terms} onChange={(event) => toggle("terms", event.target.checked)} />
          <span>
            <span id="consent-terms-title" className="block font-semibold">
              Acepto los{" "}
              <Link href="/terms" className="underline">
                Términos de uso
              </Link>{" "}
              y la{" "}
              <Link href="/privacy" className="underline">
                Política de tratamiento de datos
              </Link>
            </span>
            <span id="consent-terms-desc" className="mt-0.5 block text-ink-2">
              Autorizo el tratamiento de mis datos personales (Ley 1581 de 2012) para operar la app.
            </span>
          </span>
        </label>
        <label className="consent">
          <input
            type="checkbox"
            aria-invalid={invalid("internationalTransfer")}
            aria-labelledby="consent-international-title"
            aria-describedby="consent-international-desc"
            name="international"
            checked={checked.internationalTransfer}
            onChange={(event) => toggle("internationalTransfer", event.target.checked)}
          />
          <span>
            <span id="consent-international-title" className="block font-semibold">Autorizo expresamente el tratamiento de mis datos fuera de Colombia</span>
            <span id="consent-international-desc" className="mt-0.5 block text-ink-2">
              Algunos proveedores que usamos (autenticación, archivos, hosting y correo) pueden tratar tus datos en otros países.
            </span>
          </span>
        </label>
        <details className="disclosure rounded-xl border border-line bg-paper px-4 py-3 text-[15px]">
          <summary className="flex cursor-pointer items-center justify-between gap-3 font-semibold">
            Qué proveedores tratan datos fuera de Colombia
            <IconChevronDown className="size-5 shrink-0 text-ink-2" aria-hidden="true" />
          </summary>
          <p className="mt-2 leading-relaxed text-ink-2">
            Clerk (acceso a la cuenta), Cloudinary (fotos y documentos), Vercel y Railway (servidores) y Resend (correo).
          </p>
        </details>
        <div className="mt-3 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <Link href="/auth/register" className="btn btn-secondary">
            <IconArrowLeft className="size-5 shrink-0" aria-hidden="true" />
            Atrás
          </Link>
          <button type="submit" className="btn btn-primary" disabled={mutation.isPending}>
            Aceptar y continuar
            <IconArrowRight className="size-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </form>
    </>
  );
}

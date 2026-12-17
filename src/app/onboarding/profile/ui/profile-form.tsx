"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { updateMe } from "@/actions/users/update-me";
import { Notice } from "@/components/ui/notice/notice";
import { onboardingPaths } from "@/config/onboarding";
import type { Me, Municipality, UpdateMeInput } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";
import { errorMessage } from "@/utils/error-messages";
import { nationalNumber } from "@/utils/whatsapp";
import { LocationToggle, type LocationValue } from "./location-toggle";
import { MunicipalityCombobox } from "./municipality-combobox";
import { WhatsappField } from "@/components/users/whatsapp-field/whatsapp-field";

const municipalityRequired = errorMessage("MUNICIPALITY_NOT_FOUND");

export function ProfileForm({ me }: { me: Me }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [municipality, setMunicipality] = useState<Municipality | null>(me.municipality);
  const [locationEnabled, setLocationEnabled] = useState(me.hasLocation);
  const [location, setLocation] = useState<LocationValue | undefined>(undefined);
  const [whatsapp, setWhatsapp] = useState(nationalNumber(me.whatsappNumber));
  const [municipalityError, setMunicipalityError] = useState<string | null>(null);
  const [whatsappError, setWhatsappError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: updateMe,
    onSuccess: (result) => {
      if (!result.ok) {
        const { code } = result.error;
        if (code === "WHATSAPP_INVALID") setWhatsappError(code);
        else if (code === "MUNICIPALITY_NOT_FOUND") setMunicipalityError(municipalityRequired);
        else setFormError(errorMessage(code));
        return;
      }
      queryClient.setQueryData(queryKeys.me, result.data);
      router.push(onboardingPaths[result.data.onboardingStep]);
    },
    onError: () => setFormError(errorMessage("INTERNAL_ERROR")),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setWhatsappError(null);
    setFormError(null);
    if (!municipality) {
      setMunicipalityError(municipalityRequired);
      return;
    }
    setMunicipalityError(null);
    const input: UpdateMeInput = {
      municipalityCode: municipality.code,
      whatsappNumber: whatsapp.trim() === "" ? null : whatsapp,
    };
    if (location !== undefined) input.location = location;
    mutation.mutate(input);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-6" noValidate>
      {formError ? <Notice tone="error">{formError}</Notice> : null}
      <MunicipalityCombobox value={municipality} onChange={setMunicipality} error={municipalityError} />
      <LocationToggle
        enabled={locationEnabled}
        onChange={(value, enabled) => {
          setLocation(value);
          setLocationEnabled(enabled);
        }}
      />
      <WhatsappField value={whatsapp} onChange={setWhatsapp} errorCode={whatsappError} />
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Link href={onboardingPaths.LEGAL} className="btn btn-secondary">
          <IconArrowLeft className="size-5 shrink-0" aria-hidden="true" />
          Atrás
        </Link>
        <button type="submit" className="btn btn-primary" disabled={mutation.isPending}>
          Continuar
          <IconArrowRight className="size-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

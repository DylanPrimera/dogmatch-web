"use client";

import { IconCurrentLocation, IconPhoneOff } from "@tabler/icons-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { updateMe } from "@/actions/users/update-me";
import { MunicipalityCombobox } from "@/app/onboarding/profile/ui/municipality-combobox";
import { FieldError, FieldHint } from "@/components/ui/field/field";
import { Notice } from "@/components/ui/notice/notice";
import type { Me, Municipality, UpdateMeInput } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";
import { errorMessage } from "@/utils/error-messages";
import { nationalNumber } from "@/utils/whatsapp";

type LocationValue = { latitude: number; longitude: number } | null;

const municipalityRequired = errorMessage("MUNICIPALITY_NOT_FOUND");

export function OwnerDataForm({ me, onSaved }: { me: Me; onSaved: () => void }) {
  const queryClient = useQueryClient();
  const [municipality, setMunicipality] = useState<Municipality | null>(me.municipality);
  const [locationEnabled, setLocationEnabled] = useState(me.hasLocation);
  const [location, setLocation] = useState<LocationValue | undefined>(undefined);
  const [locating, setLocating] = useState(false);
  const [locationFailed, setLocationFailed] = useState(false);
  const [whatsapp, setWhatsapp] = useState(nationalNumber(me.whatsappNumber));
  const [municipalityError, setMunicipalityError] = useState<string | null>(null);
  const [whatsappInvalid, setWhatsappInvalid] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: updateMe,
    onSuccess: (result) => {
      if (!result.ok) {
        const { code } = result.error;
        if (code === "WHATSAPP_INVALID") setWhatsappInvalid(true);
        else if (code === "MUNICIPALITY_NOT_FOUND") setMunicipalityError(municipalityRequired);
        else setFormError(errorMessage(code));
        return;
      }
      queryClient.setQueryData(queryKeys.me, result.data);
      setLocation(undefined);
      onSaved();
    },
    onError: () => setFormError(errorMessage("INTERNAL_ERROR")),
  });

  function activateLocation() {
    if (!("geolocation" in navigator)) {
      setLocationFailed(true);
      return;
    }
    setLocating(true);
    setLocationFailed(false);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        setLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude });
        setLocationEnabled(true);
      },
      () => {
        setLocating(false);
        setLocationFailed(true);
      },
      { enableHighAccuracy: false, maximumAge: 600_000, timeout: 15_000 },
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setWhatsappInvalid(false);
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
    <section aria-labelledby="owner-title" className="card p-5 lg:p-6">
      <h2 id="owner-title" className="text-xl font-bold tracking-[-0.02em]">
        Tus datos
      </h2>
      <form onSubmit={handleSubmit} className="mt-5 grid gap-6" noValidate>
        {formError ? <Notice tone="error">{formError}</Notice> : null}
        <MunicipalityCombobox
          value={municipality}
          onChange={setMunicipality}
          error={municipalityError}
          showHint={false}
        />
        <div className="rounded-xl border border-line bg-paper p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-base font-bold">
                <IconCurrentLocation className="size-5 shrink-0 text-accent-ink" aria-hidden="true" />
                Ubicación
              </p>
              <p className="mt-0.5 text-sm leading-snug text-ink-2">
                Punto aproximado de 1 km. Solo mostramos rangos de distancia.
              </p>
            </div>
            <span className="shrink-0">
              {locationEnabled ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setLocation(null);
                    setLocationEnabled(false);
                  }}
                >
                  Desactivar
                </button>
              ) : (
                <button type="button" className="btn btn-secondary btn-sm" onClick={activateLocation} disabled={locating}>
                  Activar
                </button>
              )}
            </span>
          </div>
          {locationFailed ? (
            <Notice className="mt-3">No pudimos obtener tu ubicación. Puedes continuar sin ella.</Notice>
          ) : null}
        </div>
        <div>
          <label htmlFor="p-wa" className="field-label">
            WhatsApp <span className="font-normal text-ink-2">(opcional)</span>
          </label>
          <div className="flex gap-2">
            <span className="flex min-h-12 items-center rounded-xl border border-line-strong bg-ivory px-3.5 text-base font-semibold text-ink">
              +57
            </span>
            <input
              id="p-wa"
              name="whatsapp"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              className="field"
              placeholder="300 123 4567"
              value={whatsapp}
              onChange={(event) => setWhatsapp(event.target.value)}
              aria-invalid={whatsappInvalid ? true : undefined}
              aria-describedby="p-wa-msg"
            />
          </div>
          {whatsappInvalid ? (
            <FieldError id="p-wa-msg">Revisa el número: debe tener 10 dígitos.</FieldError>
          ) : (
            <FieldHint id="p-wa-msg">
              Se muestra a otro dueño solo si los dos aceptan compartirlo dentro de un match. Si lo quitas, se oculta en
              todos tus matches.
            </FieldHint>
          )}
          <button
            type="button"
            className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline"
            onClick={() => {
              setWhatsapp("");
              setWhatsappInvalid(false);
            }}
          >
            <IconPhoneOff className="size-5 shrink-0" aria-hidden="true" />
            Quitar mi número
          </button>
        </div>
        <button type="submit" className="btn btn-primary w-full sm:w-auto sm:self-start" disabled={mutation.isPending}>
          Guardar cambios
        </button>
      </form>
    </section>
  );
}

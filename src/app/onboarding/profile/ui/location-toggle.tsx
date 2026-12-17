"use client";

import { IconCircleCheck, IconCurrentLocation } from "@tabler/icons-react";
import { useState } from "react";
import { Notice } from "@/components/ui/notice/notice";

export type LocationValue = { latitude: number; longitude: number } | null;

interface LocationToggleProps {
  enabled: boolean;
  onChange: (value: LocationValue, enabled: boolean) => void;
}

export function LocationToggle({ enabled, onChange }: LocationToggleProps) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  function requestLocation() {
    if (!("geolocation" in navigator)) {
      setFailed(true);
      return;
    }
    setPending(true);
    setFailed(false);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setPending(false);
        onChange({ latitude: position.coords.latitude, longitude: position.coords.longitude }, true);
      },
      () => {
        setPending(false);
        setFailed(true);
      },
      { enableHighAccuracy: false, maximumAge: 600_000, timeout: 15_000 },
    );
  }

  return (
    <section aria-labelledby="loc-title" className="rounded-xl border border-line bg-paper p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="loc-title" className="flex items-center gap-2 text-base font-bold">
            <IconCurrentLocation className="size-5 shrink-0 text-accent-ink" aria-hidden="true" />
            Ubicación aproximada
          </h2>
          <p className="mt-1 text-sm leading-snug text-ink-2">
            Opcional. Con tu ubicación ordenamos los perros por distancia. Guardamos un punto redondeado a 1 km y solo
            mostramos rangos, nunca tu ubicación exacta.
          </p>
        </div>
      </div>
      {enabled ? (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-moss-soft px-3 py-2 text-[15px] font-semibold text-moss">
          <span className="flex items-center gap-2">
            <IconCircleCheck className="size-5 shrink-0" aria-hidden="true" />
            Ubicación activada
          </span>
          <button type="button" className="min-h-11 px-2 text-sm font-semibold underline" onClick={() => onChange(null, false)}>
            Desactivar
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-secondary btn-sm mt-3" onClick={requestLocation} disabled={pending}>
          <IconCurrentLocation className="size-[18px] shrink-0" aria-hidden="true" />
          Usar mi ubicación
        </button>
      )}
      {failed ? (
        <Notice className="mt-3">No pudimos obtener tu ubicación. Puedes continuar sin ella.</Notice>
      ) : null}
    </section>
  );
}

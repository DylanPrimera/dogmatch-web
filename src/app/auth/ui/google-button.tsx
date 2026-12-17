"use client";

import { IconBrandGoogle } from "@tabler/icons-react";

export function GoogleButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" className="btn btn-secondary mt-6 w-full" onClick={onClick} disabled={disabled}>
      <IconBrandGoogle className="size-5 shrink-0" aria-hidden="true" />
      Continuar con Google
    </button>
  );
}

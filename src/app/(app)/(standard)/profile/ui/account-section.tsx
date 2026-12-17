"use client";

import { useClerk } from "@clerk/nextjs";
import { IconLogout, IconTrash } from "@tabler/icons-react";
import { useState } from "react";
import { SessionSignOutButton } from "@/components/auth/session-sign-out-button/session-sign-out-button";
import { DeleteAccountSheet } from "./delete-account-sheet";

export function AccountSection() {
  const { signOut } = useClerk();
  const [open, setOpen] = useState(false);
  return (
    <section aria-labelledby="account-title" className="card p-5 lg:p-6">
      <h2 id="account-title" className="text-xl font-bold tracking-[-0.02em]">
        Cuenta
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
        Si eliminas tu cuenta se borran tu perfil, tus perros y sus fotos, tus documentos, tus likes y tus mensajes.
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <SessionSignOutButton className="w-full sm:w-auto">
          <IconLogout className="size-5 shrink-0" aria-hidden="true" />
          Cerrar sesión
        </SessionSignOutButton>
        <button
          type="button"
          className="btn btn-secondary w-full border-accent-hover text-accent-hover sm:w-auto"
          onClick={() => setOpen(true)}
        >
          <IconTrash className="size-5 shrink-0" aria-hidden="true" />
          Eliminar mi cuenta
        </button>
      </div>
      {open ? <DeleteAccountSheet onClose={() => setOpen(false)} onDeleted={() => void signOut({ redirectUrl: "/" })} /> : null}
    </section>
  );
}

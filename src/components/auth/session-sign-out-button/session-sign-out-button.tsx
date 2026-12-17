"use client";

import type { ReactNode } from "react";
import { useSignOutToLogin } from "@/components/auth/use-sign-out-to-login/use-sign-out-to-login";

interface SessionSignOutButtonProps {
  className?: string;
  children?: ReactNode;
}

export function SessionSignOutButton({ className, children = "Cerrar sesión" }: SessionSignOutButtonProps) {
  const { pending, signOutToLogin } = useSignOutToLogin();
  return (
    <button type="button" className={className ? `btn btn-secondary ${className}` : "btn btn-secondary"} disabled={pending} onClick={signOutToLogin}>
      {children}
    </button>
  );
}

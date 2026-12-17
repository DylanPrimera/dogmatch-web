"use client";

import { useClerk } from "@clerk/nextjs";
import { useState } from "react";

export const signOutRedirectUrl = "/auth/login";

export function useSignOutToLogin() {
  const { signOut } = useClerk();
  const [pending, setPending] = useState(false);

  function signOutToLogin() {
    setPending(true);
    void signOut({ redirectUrl: signOutRedirectUrl });
  }

  return { pending, signOutToLogin };
}

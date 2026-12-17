"use client";

import { useClerk } from "@clerk/nextjs";
import { useEffect, useRef } from "react";

export function AutoSignOut() {
  const { signOut } = useClerk();
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void signOut({ redirectUrl: "/auth/login" });
  }, [signOut]);
  return (
    <output className="block text-[15px] leading-relaxed text-ink-2">
      Cerrando tu sesión…
    </output>
  );
}

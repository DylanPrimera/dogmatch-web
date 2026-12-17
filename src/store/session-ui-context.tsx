"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

interface SessionUiValue {
  openSheetId: string | null;
  openSheet: (id: string) => void;
  closeSheet: () => void;
}

const SessionUiContext = createContext<SessionUiValue | null>(null);

export function SessionUiProvider({ children }: { children: ReactNode }) {
  const [openSheetId, setOpenSheetId] = useState<string | null>(null);
  const value = useMemo(
    () => ({ openSheetId, openSheet: setOpenSheetId, closeSheet: () => setOpenSheetId(null) }),
    [openSheetId],
  );
  return <SessionUiContext.Provider value={value}>{children}</SessionUiContext.Provider>;
}

export function useSessionUi(): SessionUiValue {
  const value = useContext(SessionUiContext);
  if (!value) throw new Error("useSessionUi must be used inside SessionUiProvider");
  return value;
}

"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Breed, Sex } from "@/interfaces/dogs";

export interface DogDraft {
  name: string;
  breed: Breed;
  sex: Sex;
  birthDate: string;
  bio: string;
}

export interface DraftPhoto {
  publicId: string;
  previewUrl: string;
}

interface OnboardingDraftValue {
  dog: DogDraft | null;
  photos: DraftPhoto[];
  setDog: (dog: DogDraft) => void;
  setPhotos: (photos: DraftPhoto[]) => void;
}

const OnboardingDraftContext = createContext<OnboardingDraftValue | null>(null);

export function OnboardingDraftProvider({
  children,
  initialDog = null,
  initialPhotos = [],
}: {
  children: ReactNode;
  initialDog?: DogDraft | null;
  initialPhotos?: DraftPhoto[];
}) {
  const [dog, setDog] = useState<DogDraft | null>(initialDog);
  const [photos, setPhotos] = useState<DraftPhoto[]>(initialPhotos);
  const value = useMemo<OnboardingDraftValue>(() => ({ dog, photos, setDog, setPhotos }), [dog, photos]);
  return <OnboardingDraftContext.Provider value={value}>{children}</OnboardingDraftContext.Provider>;
}

export function useOnboardingDraft(): OnboardingDraftValue {
  const value = useContext(OnboardingDraftContext);
  if (!value) throw new Error("useOnboardingDraft must be used inside OnboardingDraftProvider");
  return value;
}

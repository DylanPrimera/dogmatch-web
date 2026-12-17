"use client";

import { useRouter } from "next/navigation";
import type { DogFlow } from "@/config/dog-flows";
import type { Breed } from "@/interfaces/dogs";
import { useOnboardingDraft } from "@/store/onboarding-draft-context";
import { DogForm } from "./dog-form";

export function DogStep({ breeds, flow }: { breeds: Breed[]; flow: DogFlow }) {
  const router = useRouter();
  const { dog, setDog } = useOnboardingDraft();
  return (
    <DogForm
      breeds={breeds}
      initial={dog}
      backHref={flow.backFromForm}
      onSubmit={(draft) => {
        setDog(draft);
        router.push(flow.photosPath);
      }}
    />
  );
}

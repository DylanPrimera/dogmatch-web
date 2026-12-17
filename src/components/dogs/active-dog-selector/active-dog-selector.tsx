"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { setActiveDog } from "@/actions/users/set-active-dog";
import { DogSelector } from "@/components/dogs/dog-selector/dog-selector";
import { Notice } from "@/components/ui/notice/notice";
import type { Dog } from "@/interfaces/dogs";
import { queryKeys } from "@/lib/query-keys";
import { errorMessage } from "@/utils/error-messages";

interface ActiveDogSelectorProps {
  dogs: Dog[];
  activeDogId: string;
}

export function ActiveDogSelector({ dogs, activeDogId }: ActiveDogSelectorProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (dogId: string) => {
      const result = await setActiveDog(dogId);
      if (!result.ok) throw new Error(result.error.code);
      return result.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.me });
      await queryClient.invalidateQueries({ queryKey: queryKeys.myDogs });
      router.refresh();
    },
  });
  return (
    <div className="grid w-full gap-2 sm:w-auto">
      <DogSelector dogs={dogs} activeDogId={activeDogId} onSelect={(dogId) => mutation.mutate(dogId)} />
      {mutation.error ? <Notice tone="error">{errorMessage(mutation.error.message)}</Notice> : null}
    </div>
  );
}

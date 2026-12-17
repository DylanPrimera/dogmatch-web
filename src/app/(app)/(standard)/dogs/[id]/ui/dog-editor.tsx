"use client";

import { useQuery } from "@tanstack/react-query";
import { getDog } from "@/actions/dogs/get-dog";
import type { Breed, Dog } from "@/interfaces/dogs";
import type { Municipality } from "@/interfaces/user";
import { queryKeys } from "@/lib/query-keys";
import { DogEditForm } from "./dog-edit-form";
import { DogPhotosEditor } from "./dog-photos-editor";

interface DogEditorProps {
  dog: Dog;
  breeds: Breed[];
  municipality: Municipality | null;
}

export function DogEditor({ dog: initialDog, breeds, municipality }: DogEditorProps) {
  const { data: dog } = useQuery({
    queryKey: queryKeys.dog(initialDog.id),
    queryFn: async () => {
      const result = await getDog(initialDog.id);
      return result.ok ? result.data : initialDog;
    },
    initialData: initialDog,
  });
  return (
    <div className="grid gap-8">
      <DogPhotosEditor dog={dog} />
      <DogEditForm key={dog.id} dog={dog} breeds={breeds} municipality={municipality} />
    </div>
  );
}

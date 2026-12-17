"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { addDogPhoto } from "@/actions/dogs/add-dog-photo";
import { removeDogPhoto } from "@/actions/dogs/remove-dog-photo";
import { PhotoGrid, type GridFailure } from "@/app/onboarding/photos/ui/photo-grid";
import { Notice } from "@/components/ui/notice/notice";
import type { Dog } from "@/interfaces/dogs";
import { uploadToCloudinary } from "@/lib/cloudinary-upload";
import { queryKeys } from "@/lib/query-keys";
import { errorMessage } from "@/utils/error-messages";
import { isSupportedPhoto } from "@/utils/photo-format";
import { megabytesLabel } from "@/utils/file-size";

const maxPhotos = 6;
const maxAddTiles = 2;

export function DogPhotosEditor({ dog }: { dog: Dog }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);
  const [failures, setFailures] = useState<GridFailure[]>([]);
  const [busy, setBusy] = useState(false);

  function applyDog(updated: Dog) {
    queryClient.setQueryData(queryKeys.dog(updated.id), updated);
    void queryClient.invalidateQueries({ queryKey: queryKeys.myDogs });
    router.refresh();
  }

  const removeMutation = useMutation({
    mutationFn: (photoId: string) => removeDogPhoto(dog.id, photoId),
    onSuccess: (result) => {
      if (!result.ok) {
        setError(errorMessage(result.error.code));
        return;
      }
      applyDog(result.data);
    },
    onError: () => setError(errorMessage("INTERNAL_ERROR")),
  });

  async function handleAdd(files: File[]) {
    const [file] = files;
    if (!file || dog.photos.length >= maxPhotos) return;
    setError(null);
    setFailures([]);
    if (!(await isSupportedPhoto(file))) {
      setFailures([{ key: file.name, sizeLabel: megabytesLabel(file.size) }]);
      setError(`La foto «${file.name}» no se subió. ${errorMessage("FILE_TYPE_NOT_ALLOWED")}`);
      return;
    }
    setBusy(true);
    try {
      const uploaded = await uploadToCloudinary(file, "DOG_PHOTO");
      if ("errorCode" in uploaded) {
        setFailures([{ key: file.name, sizeLabel: megabytesLabel(file.size) }]);
        setError(
          uploaded.errorCode === "FILE_TOO_LARGE"
            ? `La foto «${file.name}» pesa ${megabytesLabel(file.size)} y no se subió. El máximo es 10 MB por foto.`
            : `La foto «${file.name}» no se subió. ${errorMessage(uploaded.errorCode)}`,
        );
        return;
      }
      const result = await addDogPhoto(dog.id, uploaded.publicId);
      if (!result.ok) {
        setError(errorMessage(result.error.code));
        return;
      }
      applyDog(result.data);
    } catch {
      setError(errorMessage("INTERNAL_ERROR"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="photos-title" className="card p-5 lg:p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="photos-title" className="text-xl font-bold tracking-[-0.02em]">
          Fotos
        </h2>
        <p className="text-sm text-ink-2">{dog.photos.length} de 6</p>
      </div>
      <p className="mt-1 text-sm leading-snug text-ink-2">
        Mínimo 2 y máximo 6 fotos. Cada foto pesa hasta 10 MB. La primera es la principal.
      </p>
      {error ? (
        <Notice tone="error" className="mt-4">
          {error}
        </Notice>
      ) : null}
      <div className="mt-4">
        <PhotoGrid
          photos={dog.photos.map((photo, index) => ({
            key: photo.id,
            url: photo.url,
            alt: index === 0 ? `${dog.name}, foto principal` : `${dog.name}, foto ${index + 1}`,
          }))}
          failures={failures}
          addTiles={Math.min(maxAddTiles, maxPhotos - dog.photos.length)}
          removeButtonClassName="size-8"
          showPrincipal={false}
          multipleFirst={false}
          disabled={busy || removeMutation.isPending}
          onAdd={(files) => void handleAdd(files)}
          onRemove={(photoId) => {
            setError(null);
            setFailures([]);
            removeMutation.mutate(photoId);
          }}
        />
      </div>
    </section>
  );
}

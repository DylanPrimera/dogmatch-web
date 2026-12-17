import type { Metadata } from "next";
import { PhotosStep } from "@/app/onboarding/photos/ui/photos-step";
import { newDogFlow } from "@/config/dog-flows";

export const metadata: Metadata = { title: "Agregar perro · Fotos" };

export default function NewDogPhotosPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="card step-enter p-6 sm:p-8">
        <PhotosStep flow={newDogFlow} />
      </div>
    </div>
  );
}

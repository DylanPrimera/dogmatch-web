import type { Metadata } from "next";
import { getBreeds } from "@/actions/breeds/get-breeds";
import { DogStep } from "@/app/onboarding/dog/ui/dog-step";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { newDogFlow } from "@/config/dog-flows";

export const metadata: Metadata = { title: "Agregar perro" };

export default async function NewDogPage() {
  const breeds = await getBreeds();
  if (!breeds.ok) return <ApiErrorPanel error={breeds.error} />;
  return (
    <div className="mx-auto max-w-2xl">
      <div className="card step-enter p-6 sm:p-8">
        <h1 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-headline">Agregar perro</h1>
        <DogStep breeds={breeds.data} flow={newDogFlow} />
      </div>
    </div>
  );
}

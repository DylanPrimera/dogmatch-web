import type { Metadata } from "next";
import { VerificationStep } from "@/app/onboarding/verification/ui/verification-step";
import { newDogFlow } from "@/config/dog-flows";

export const metadata: Metadata = { title: "Agregar perro · Verificación" };

export default function NewDogVerificationPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="card step-enter p-6 sm:p-8">
        <VerificationStep flow={newDogFlow} />
      </div>
    </div>
  );
}

import { IconPlus } from "@tabler/icons-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBreeds } from "@/actions/breeds/get-breeds";
import { getMyDogs } from "@/actions/dogs/get-my-dogs";
import { getDocuments } from "@/actions/verification/get-documents";
import { ApiErrorPanel } from "@/components/ui/api-error-panel/api-error-panel";
import { supportEmail } from "@/config/support";
import { requireMe } from "@/lib/require-me";
import { DogEditor } from "./ui/dog-editor";
import { VerificationSection } from "./ui/verification-section";

export const metadata: Metadata = { title: "Perfil del perro" };

export default async function DogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [{ me, error }, dogs, breeds] = await Promise.all([requireMe(), getMyDogs(), getBreeds()]);
  if (error) return <ApiErrorPanel error={error} />;
  if (!dogs.ok) return <ApiErrorPanel error={dogs.error} />;
  if (!breeds.ok) return <ApiErrorPanel error={breeds.error} />;
  const dog = dogs.data.find((candidate) => candidate.id === id);
  if (!dog) notFound();
  const documents = await getDocuments(dog.id);
  if (!documents.ok) return <ApiErrorPanel error={documents.error} />;

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-[1.75rem] font-bold leading-none tracking-[-0.03em] lg:text-[2.25rem]">Mis perros</h1>
      <nav aria-label="Mis perros" className="mt-5 flex flex-wrap gap-2">
        {dogs.data.map((candidate) => {
          const current = candidate.id === dog.id;
          const cover = candidate.photos[0];
          return (
            <Link
              key={candidate.id}
              href={`/dogs/${candidate.id}`}
              aria-current={current ? "page" : undefined}
              className={
                current
                  ? "flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-accent py-1.5 pl-1.5 pr-4 text-[15px] font-semibold text-on-accent no-underline"
                  : "flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-line-strong bg-card py-1.5 pl-1.5 pr-4 text-[15px] font-semibold text-ink no-underline hover:border-ink"
              }
            >
              <span className="size-9 overflow-hidden rounded-full bg-line">
                {cover ? (
                  <Image src={cover.url} alt="" width={72} height={72} unoptimized className="size-full object-cover" />
                ) : null}
              </span>
              {candidate.name}
            </Link>
          );
        })}
        <Link
          href="/dogs/new"
          className="flex size-12 shrink-0 items-center justify-center rounded-full border border-dashed border-line-strong text-ink no-underline hover:border-ink"
        >
          <IconPlus className="size-5" aria-hidden="true" />
          <span className="sr-only">Agregar perro</span>
        </Link>
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-10">
        <DogEditor dog={dog} breeds={breeds.data} municipality={me.municipality} />
        <VerificationSection dogId={dog.id} initialDocuments={documents.data} verification={dog.verification} supportEmail={supportEmail()} />
      </div>
    </div>
  );
}

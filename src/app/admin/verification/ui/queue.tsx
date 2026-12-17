import { IconAlertTriangle, IconClock } from "@tabler/icons-react";
import Image from "next/image";
import type { VerificationQueueItem } from "@/interfaces/verification";
import { documentTypeLabel } from "@/utils/document-file";
import { waitingLabel } from "@/utils/moderation-dates";

interface QueueProps {
  items: VerificationQueueItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function Queue({ items, selectedId, onSelect }: QueueProps) {
  return (
    <section aria-labelledby="queue-title">
      <h2 id="queue-title" className="sr-only">
        Cola de revisión
      </h2>
      <ul className="grid gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              aria-current={item.id === selectedId ? "true" : undefined}
              onClick={() => onSelect(item.id)}
              className="match-row flex w-full items-center gap-3 rounded-xl border border-line bg-card p-3 text-left"
            >
              <span className="size-12 shrink-0 overflow-hidden rounded-full bg-line">
                {item.dog.photoUrl ? (
                  <Image src={item.dog.photoUrl} alt="" width={96} height={96} unoptimized className="size-full object-cover" />
                ) : null}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-base font-bold text-ink">
                  {item.dog.name} · {item.dog.breedName}
                </span>
                <span className="block text-sm text-ink-2">
                  {documentTypeLabel(item.type)}
                  {item.format === "PDF" ? " · PDF" : ""}
                </span>
                {item.overTarget ? (
                  <span className="mt-1 flex items-center gap-1.5 text-[13px] font-semibold text-accent-hover">
                    <IconAlertTriangle className="size-4 shrink-0" aria-hidden="true" />
                    {waitingLabel(item.hoursWaiting)} · pasó el objetivo
                  </span>
                ) : (
                  <span className="mt-1 flex items-center gap-1.5 text-[13px] text-ink-2">
                    <IconClock className="size-4 shrink-0" aria-hidden="true" />
                    {waitingLabel(item.hoursWaiting)}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[13px] text-ink-2">Los más antiguos primero.</p>
    </section>
  );
}

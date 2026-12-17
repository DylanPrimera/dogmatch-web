import { IconLock } from "@tabler/icons-react";

export function LockedFieldsNotice({ dogName }: { dogName: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-ivory px-4 py-3 sm:col-span-2">
      <IconLock className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden="true" />
      <p className="text-[15px] leading-snug text-ink">
        <span className="font-semibold">{dogName} tiene matches.</span>{" "}
        <span className="text-ink-2">Por eso la raza, el sexo y la fecha de nacimiento ya no se pueden cambiar.</span>
      </p>
    </div>
  );
}

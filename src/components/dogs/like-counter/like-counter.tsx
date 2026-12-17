import { LikesIcon } from "@/components/ui/icons";

interface LikeCounterProps {
  remaining: number;
  limit: number;
  compact?: boolean;
}

export function LikeCounter({ remaining, limit, compact = false }: LikeCounterProps) {
  if (compact) {
    return (
      <p className="mt-1 flex items-center gap-1.5 text-sm text-ink">
        <LikesIcon className="size-4 shrink-0 text-accent-ink" />
        <span className="font-semibold">
          {remaining} de {limit}
        </span>{" "}
        <span className="text-ink-2">
          likes hoy<span className="block">entre todos tus perros</span>
        </span>
      </p>
    );
  }
  return (
    <div className="flex items-center gap-2 text-[15px] text-ink">
      <LikesIcon className="size-5 shrink-0 text-accent-ink" />
      <p>
        <span className="font-semibold">
          {remaining} de {limit}
        </span>{" "}
        <span className="text-ink-2">
          likes hoy<span className="block">entre todos tus perros</span>
        </span>
      </p>
    </div>
  );
}

import { VerifiedIcon } from "@/components/ui/icons";
import type { VerificationKind } from "@/interfaces/discovery";
import { verificationLabel } from "@/utils/dog-labels";

interface VerifiedBadgeProps {
  kinds: VerificationKind[];
  short?: boolean;
  className?: string;
}

export function VerifiedBadge({ kinds, short = false, className }: VerifiedBadgeProps) {
  const label = verificationLabel(kinds);
  const classes = className ? `badge badge-verified ${className}` : "badge badge-verified";
  if (short) {
    return (
      <span className={classes}>
        <VerifiedIcon className="size-4 shrink-0" />
        <span>
          {label}
          <span className="sr-only"> verificado</span>
        </span>
      </span>
    );
  }
  return (
    <span className={classes}>
      <VerifiedIcon className="size-4 shrink-0" />
      Verificado · {label}
    </span>
  );
}

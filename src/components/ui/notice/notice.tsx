import { IconAlertCircle, IconCircleCheck, IconInfoCircle } from "@tabler/icons-react";
import type { ReactNode } from "react";

type Tone = "info" | "error" | "success";

function NoticeIcon({ tone }: { tone: Tone }) {
  if (tone === "error") return <IconAlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />;
  if (tone === "success") return <IconCircleCheck className="mt-0.5 size-5 shrink-0 text-moss" aria-hidden="true" />;
  return <IconInfoCircle className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden="true" />;
}

export function Notice({
  tone = "info",
  children,
  className,
  id,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  const classes = ["notice", tone === "error" ? "notice--error" : "", className ?? ""].filter(Boolean).join(" ");
  const role = tone === "error" ? "alert" : tone === "success" ? "status" : undefined;
  return (
    <p id={id} className={classes} role={role}>
      <NoticeIcon tone={tone} />
      <span>{children}</span>
    </p>
  );
}

import { IconAlertTriangle } from "@tabler/icons-react";
import type { ReportQueueItem, ReportStatus } from "@/interfaces/moderation";
import { dayMonth, waitingLabel } from "@/utils/moderation-dates";
import { reportReasonLabel } from "@/utils/report-reasons";

interface ReportsQueueProps {
  status: ReportStatus;
  items: ReportQueueItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function When({ item, status }: { item: ReportQueueItem; status: ReportStatus }) {
  if (status === "RESOLVED") return <span className="text-[13px] text-ink-2">{item.resolvedAt ? dayMonth(item.resolvedAt) : ""}</span>;
  if (item.overTarget) {
    return (
      <span className="flex items-center gap-1 text-[13px] font-semibold text-accent-hover">
        <IconAlertTriangle className="size-4 shrink-0" aria-hidden="true" />
        {waitingLabel(item.hoursWaiting)}
      </span>
    );
  }
  return <span className="text-[13px] text-ink-2">{waitingLabel(item.hoursWaiting)}</span>;
}

export function ReportsQueue({ status, items, selectedId, onSelect }: ReportsQueueProps) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item.id}>
          <button
            type="button"
            aria-current={item.id === selectedId ? "true" : undefined}
            onClick={() => onSelect(item.id)}
            className="match-row block w-full rounded-xl border border-line bg-card p-3 text-left"
          >
            <span className="flex items-center justify-between gap-2">
              <span className="text-base font-bold text-ink">{item.reportedLabel}</span>
              <When item={item} status={status} />
            </span>
            <span className="mt-0.5 block text-sm text-ink-2">{reportReasonLabel(item.reason)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

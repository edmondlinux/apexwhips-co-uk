import {
  Ban,
  CheckCircle2,
  Circle,
  PauseCircle,
  Package,
  Truck,
} from 'lucide-react';
import type { PublicStatusHistoryEntry, ShipmentStatus } from '@/lib/shipments/types';
import { shipmentStatusLabels } from '@/lib/shipments/types';
import { LocalDateTime } from '@/components/shipments/LocalDateTime';

const STATUS_ICONS: Record<ShipmentStatus, typeof Package> = {
  created: Package,
  in_transit: Truck,
  onhold: PauseCircle,
  delivered: CheckCircle2,
  cancelled: Ban,
};

export function StatusTimeline({ history }: { history: PublicStatusHistoryEntry[] }) {
  if (!history.length) {
    return (
      <div className="rounded-md border border-border bg-card p-6 text-center text-sm font-bold text-muted-foreground">
        No status updates yet.
      </div>
    );
  }

  return (
    <ol className="space-y-0">
      {history.map((entry, index) => {
        const Icon = STATUS_ICONS[entry.status] ?? Circle;
        const isLatest = index === 0;
        const isLast = index === history.length - 1;

        return (
          <li key={`${entry.status}-${entry.occurredAt}`} className="relative flex gap-4 pb-8 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute left-[15px] top-9 h-[calc(100%-2.25rem)] w-0.5 bg-muted"
              />
            )}
            <span
              className={`relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                isLatest
                  ? entry.status === 'cancelled' || entry.status === 'onhold'
                    ? 'border-foreground bg-primary/10 text-foreground'
                    : 'border-foreground bg-primary/10 text-foreground'
                  : 'border-border bg-card text-muted-foreground'
              }`}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
            </span>
            <div className="pt-0.5">
              <p className={`text-sm font-semibold ${isLatest ? 'text-foreground' : 'text-foreground'}`}>
                {shipmentStatusLabels[entry.status]}
              </p>
              <time dateTime={entry.occurredAt} className="mt-0.5 block text-xs font-bold text-muted-foreground">
                <LocalDateTime iso={entry.occurredAt} variant="datetime" />
              </time>
              {entry.note && (
                <p className="mt-1.5 text-sm font-medium leading-6 text-muted-foreground">{entry.note}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

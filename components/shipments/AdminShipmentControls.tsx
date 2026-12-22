'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { AlertCircle, CheckCircle2, LoaderCircle, RadioTower } from 'lucide-react';
import {
  addShipmentStatusUpdateAction,
  type ShipmentActionState,
} from '@/app/buy/reviews/admin/shipments/actions';
import {
  AUTO_HOLD_ELIGIBLE_STATUSES,
  shipmentStatuses,
  shipmentStatusLabels,
} from '@/lib/shipments/types';
import type { PublicShipment } from '@/lib/shipments/types';
import { StatusTimeline } from '@/components/shipments/StatusTimeline';
import { LocalDateTime } from '@/components/shipments/LocalDateTime';

const initialState: ShipmentActionState = { status: 'idle', message: '' };
const inputClassName =
  'mt-2 w-full rounded-xl border border-ink-700 bg-ink-850 px-4 py-3 text-base text-ink-50 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/25';

function AutomationStatus({ shipment }: { shipment: PublicShipment }) {
  const eligible = AUTO_HOLD_ELIGIBLE_STATUSES.includes(shipment.currentStatus);

  if (!eligible) {
    return <span className="text-ink-400">Automation cancelled by manual update</span>;
  }

  if (!shipment.autoTransitionAt && !shipment.autoHoldAt) {
    return <span className="text-ink-400">No automation configured — stays &ldquo;Created&rdquo; until updated manually</span>;
  }

  if (shipment.autoTransitionAt && !shipment.autoTransitionTriggered) {
    return (
      <span>
        Auto-transit at <LocalDateTime iso={shipment.autoTransitionAt} />
        {shipment.autoHoldAt && (
          <>
            , then auto-hold at <LocalDateTime iso={shipment.autoHoldAt} /> if untouched
          </>
        )}
      </span>
    );
  }

  if (shipment.autoHoldTriggered) {
    return <span className="text-brand-500">Auto-hold already triggered</span>;
  }

  if (shipment.autoHoldAt) {
    return (
      <span>
        Auto-hold at <LocalDateTime iso={shipment.autoHoldAt} />
      </span>
    );
  }

  return <span className="text-ink-400">Automation complete</span>;
}

function UpdateButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-brand-500 px-4 text-xs font-black uppercase tracking-widest text-ink-50 transition hover:bg-brand-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? (
        <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
      ) : (
        <RadioTower aria-hidden="true" className="h-4 w-4" />
      )}
      {pending ? 'Publishing…' : 'Publish status update'}
    </button>
  );
}

export function AdminShipmentControls({ shipment }: { shipment: PublicShipment }) {
  const [state, formAction] = useActionState(addShipmentStatusUpdateAction, initialState);

  return (
    <article className="rounded-[1.5rem] border border-ink-700 bg-ink-850 p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-brand-500">
            {shipmentStatusLabels[shipment.currentStatus]}
          </p>
          <h2 className="mt-1 text-lg font-black tracking-tight text-ink-50">{shipment.customerName}</h2>
          <p className="text-sm font-bold text-ink-400">
            {shipment.product} · {shipment.destinationTown}
            {shipment.carrier ? ` · ${shipment.carrier}` : ''}
          </p>
          <p className="mt-0.5 text-xs font-bold text-ink-400">{shipment.customerEmail}</p>
          <p className="mt-2 text-xs font-bold text-ink-400">
            ETA {shipment.etaMinutes} {shipment.etaMinutes === 1 ? 'min' : 'mins'}
            {' · '}
            <AutomationStatus shipment={shipment} />
          </p>
        </div>
        <span className="break-all rounded-lg bg-ink-800 px-3 py-1.5 font-mono text-xs font-bold text-ink-300">
          {shipment.trackingId}
        </span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="text-sm font-black uppercase tracking-wider text-ink-400">Timeline</h3>
          <div className="mt-4">
            <StatusTimeline history={shipment.statusHistory} />
          </div>
        </div>

        <form action={formAction} className="border-t border-ink-700 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <input type="hidden" name="trackingId" value={shipment.trackingId} />
          <h3 className="text-sm font-black uppercase tracking-wider text-ink-400">Add status update</h3>

          <label htmlFor={`status-${shipment.trackingId}`} className="mt-4 block text-sm font-extrabold text-ink-50">
            New status
          </label>
          <select
            id={`status-${shipment.trackingId}`}
            name="status"
            required
            defaultValue={shipment.currentStatus}
            className={inputClassName}
          >
            {shipmentStatuses.map((status) => (
              <option key={status} value={status}>
                {shipmentStatusLabels[status]}
              </option>
            ))}
          </select>

          <label htmlFor={`note-${shipment.trackingId}`} className="mt-4 block text-sm font-extrabold text-ink-50">
            Customer-facing note
          </label>
          <textarea
            id={`note-${shipment.trackingId}`}
            name="note"
            rows={3}
            required
            minLength={2}
            maxLength={500}
            placeholder="e.g. Handed to courier, arriving within the hour."
            className={`${inputClassName} resize-y`}
          />

          <UpdateButton />

          {state.status !== 'idle' && (
            <div
              role={state.status === 'success' ? 'status' : 'alert'}
              aria-live="polite"
              className={`mt-3 flex items-start gap-2 rounded-xl border p-3 text-sm font-bold ${
                state.status === 'success'
                  ? 'border-success/40 bg-success/10 text-success'
                  : 'border-danger/40 bg-danger/10 text-danger'
              }`}
            >
              {state.status === 'success' ? (
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              {state.message}
            </div>
          )}
        </form>
      </div>
    </article>
  );
}

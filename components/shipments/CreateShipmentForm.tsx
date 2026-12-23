'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { AlertCircle, CheckCircle2, LoaderCircle, PackagePlus } from 'lucide-react';
import {
  createShipmentAction,
  type ShipmentActionState,
} from '@/app/buy/reviews/admin/shipments/actions';
import { AUTO_HOLD_MAX_MINUTES, AUTO_HOLD_MIN_MINUTES } from '@/lib/shipments/types';

const initialState: ShipmentActionState = { status: 'idle', message: '' };
const autoHoldOptions = Array.from(
  { length: AUTO_HOLD_MAX_MINUTES - AUTO_HOLD_MIN_MINUTES + 1 },
  (_, index) => AUTO_HOLD_MIN_MINUTES + index
);
const inputClassName =
  'mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground outline-none transition focus:border-foreground focus:ring-4 focus:ring-ring/25';

const commonProductOptions = [
  '1 SmartWhip',
  '2 SmartWhip',
  '3 SmartWhip',
  '4 SmartWhip',
  '5 SmartWhip',
  '1 Crate SmartWhip',
  '2 Crates SmartWhip',
];

function CreateButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-xs font-black uppercase tracking-widest text-primary-foreground transition hover:bg-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30 disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? (
        <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
      ) : (
        <PackagePlus aria-hidden="true" className="h-4 w-4" />
      )}
      {pending ? 'Creating…' : 'Create shipment'}
    </button>
  );
}

export function CreateShipmentForm({ trackingId }: { trackingId: string }) {
  const [state, formAction] = useActionState(createShipmentAction, initialState);

  return (
    <form action={formAction} className="rounded-[1.5rem] border border-border bg-card p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-black tracking-tight text-foreground">Create a shipment</h2>
          <p className="mt-1 text-sm font-medium text-muted-foreground">
            Adds a new tracking record and starts the customer timeline at &ldquo;Created&rdquo;.
          </p>
        </div>
        <div className="rounded-xl bg-secondary px-4 py-2 text-right">
          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Tracking ID</p>
          <p className="font-mono text-sm font-black text-foreground">{trackingId}</p>
        </div>
      </div>
      <input type="hidden" name="trackingId" value={trackingId} />

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="text-sm font-extrabold text-foreground">
            Customer name
          </label>
          <input id="customerName" name="customerName" type="text" required maxLength={80} className={inputClassName} />
        </div>
        <div>
          <label htmlFor="customerEmail" className="text-sm font-extrabold text-foreground">
            Customer email
          </label>
          <input
            id="customerEmail"
            name="customerEmail"
            type="email"
            required
            maxLength={254}
            placeholder="customer@example.com"
            className={inputClassName}
          />
        </div>
        <div>
          <label htmlFor="destinationTown" className="text-sm font-extrabold text-foreground">
            Delivery town / city
          </label>
          <input id="destinationTown" name="destinationTown" type="text" required maxLength={80} className={inputClassName} />
        </div>
        <div>
          <label htmlFor="product" className="text-sm font-extrabold text-foreground">
            Product
          </label>
          <input
            id="product"
            name="product"
            type="text"
            required
            maxLength={80}
            list="product-options"
            autoComplete="off"
            placeholder="e.g. 2 SmartWhip"
            className={inputClassName}
          />
          <datalist id="product-options">
            {commonProductOptions.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </div>
        <div>
          <label htmlFor="carrier" className="text-sm font-extrabold text-foreground">
            Carrier <span className="font-medium text-muted-foreground">(optional)</span>
          </label>
          <input id="carrier" name="carrier" type="text" maxLength={80} placeholder="e.g. In-house courier" className={inputClassName} />
        </div>
        <div>
          <label htmlFor="etaMinutes" className="text-sm font-extrabold text-foreground">
            ETA (minutes)
          </label>
          <input
            id="etaMinutes"
            name="etaMinutes"
            type="number"
            required
            min={1}
            max={999}
            step={1}
            placeholder="e.g. 20"
            className={inputClassName}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="flex min-h-11 items-center gap-3 rounded-xl border border-border bg-card px-4 py-3">
            <input
              id="autoTransitionEnabled"
              name="autoTransitionEnabled"
              type="checkbox"
              defaultChecked
              className="h-5 w-5 rounded border-input text-foreground focus:ring-ring/30"
            />
            <span className="text-sm font-extrabold text-foreground">
              Auto-move to &ldquo;In Transit&rdquo; after 1 minute
            </span>
          </label>
          <p className="mt-2 text-xs font-medium leading-5 text-muted-foreground">
            Uncheck this to leave the shipment sitting in &ldquo;Created&rdquo; until you update it yourself.
          </p>
        </div>
        <div>
          <label htmlFor="autoHoldAfterMinutes" className="text-sm font-extrabold text-foreground">
            Auto-hold delay <span className="font-medium text-muted-foreground">(optional)</span>
          </label>
          <select
            id="autoHoldAfterMinutes"
            name="autoHoldAfterMinutes"
            defaultValue=""
            className={inputClassName}
          >
            <option value="">No auto-hold</option>
            {autoHoldOptions.map((minutes) => (
              <option key={minutes} value={minutes}>
                {minutes} {minutes === 1 ? 'minute' : 'minutes'}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs font-medium leading-5 text-muted-foreground">
            Leave as &ldquo;No auto-hold&rdquo; to skip automatic holds entirely. Otherwise, this delay starts
            counting once the shipment enters &ldquo;In Transit&rdquo; (or from creation, if auto-transit above is
            unchecked). If it&apos;s still unresolved after that, it&apos;s placed on hold and the customer is
            emailed.
          </p>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="initialNote" className="text-sm font-extrabold text-foreground">
          Note to customer <span className="font-medium text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="initialNote"
          name="initialNote"
          rows={2}
          maxLength={500}
          placeholder="Shown on the customer tracking page for this first update."
          className={`${inputClassName} resize-y`}
        />
      </div>

      <CreateButton />

      {state.status !== 'idle' && (
        <div
          role={state.status === 'success' ? 'status' : 'alert'}
          aria-live="polite"
          className={`mt-4 flex items-start gap-2 rounded-xl border p-3 text-sm font-bold ${
            state.status === 'success'
              ? 'border-success/40 bg-success/10 text-success'
              : 'border-destructive/40 bg-destructive/10 text-destructive'
          }`}
        >
          {state.status === 'success' ? (
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          )}
          <span>
            {state.message}
            {state.trackingId && (
              <>
                {' '}
                Tracking link:{' '}
                <span className="break-all font-mono text-xs">/track/{state.trackingId}</span>
              </>
            )}
          </span>
        </div>
      )}
    </form>
  );
}

'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { AlertCircle, CheckCircle2, LoaderCircle, MessageSquareReply, Trash2 } from 'lucide-react';
import {
  deleteReview,
  replyToReview,
  type AdminActionState,
} from '@/app/buy/reviews/admin/actions';
import type { PublicReview } from '@/lib/reviews/types';

const initialState: AdminActionState = { status: 'idle', message: '' };
const inputClassName =
  'mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground outline-none transition focus:border-foreground focus:ring-4 focus:ring-ring/25';

function ActionMessage({ state }: { state: AdminActionState }) {
  if (state.status === 'idle') return null;
  const success = state.status === 'success';

  return (
    <div
      role={success ? 'status' : 'alert'}
      aria-live="polite"
      className={`mt-3 flex items-start gap-2 rounded-xl border p-3 text-sm font-bold ${
        success
          ? 'border-success/40 bg-success/10 text-success'
          : 'border-destructive/40 bg-destructive/10 text-destructive'
      }`}
    >
      {success ? (
        <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      ) : (
        <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      )}
      {state.message}
    </div>
  );
}

function ReplyButton({ updating }: { updating: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition hover:bg-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30 disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? (
        <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
      ) : (
        <MessageSquareReply aria-hidden="true" className="h-4 w-4" />
      )}
      {pending ? 'Saving…' : updating ? 'Update public reply' : 'Publish public reply'}
    </button>
  );
}

function DeleteButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-destructive/70 px-4 text-xs font-semibold uppercase tracking-widest text-foreground transition hover:bg-destructive/80 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-destructive/30 disabled:cursor-wait disabled:opacity-60"
    >
      {pending ? (
        <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 aria-hidden="true" className="h-4 w-4" />
      )}
      {pending ? 'Removing…' : 'Permanently delete review'}
    </button>
  );
}

export function AdminReviewControls({ review }: { review: PublicReview }) {
  const [replyState, replyAction] = useActionState(replyToReview, initialState);
  const [deleteState, deleteAction] = useActionState(deleteReview, initialState);

  return (
    <div className="mt-6 space-y-5 border-t border-border pt-6">
      <form action={replyAction}>
        <input type="hidden" name="publicId" value={review.publicId} />
        <label htmlFor={`reply-${review.publicId}`} className="text-sm font-extrabold text-foreground">
          Public ApexWhips reply
        </label>
        <textarea
          id={`reply-${review.publicId}`}
          name="body"
          minLength={2}
          maxLength={1200}
          rows={4}
          required
          defaultValue={review.adminReply?.body || ''}
          placeholder="Write a clear, professional response that will appear below this review."
          className={`${inputClassName} resize-y`}
        />
        <p className="mt-2 text-xs font-medium text-muted-foreground">
          This is displayed publicly and labelled “ApexWhips response”.
        </p>
        <ReplyButton updating={Boolean(review.adminReply)} />
        <ActionMessage state={replyState} />
      </form>

      <details className="rounded-md border border-destructive/40 bg-destructive/10 p-4">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold uppercase tracking-wider text-destructive focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-destructive/30">
          Delete this review
        </summary>
        <form action={deleteAction} className="mt-3 border-t border-destructive/40 pt-4">
          <input type="hidden" name="publicId" value={review.publicId} />
          <p className="text-sm font-bold leading-6 text-destructive">
            This cannot be undone. The review will be removed, while a content hash, reason, and timestamp remain in the moderation log.
          </p>
          <label htmlFor={`reason-${review.publicId}`} className="mt-4 block text-sm font-extrabold text-foreground">
            Moderation reason
          </label>
          <select
            id={`reason-${review.publicId}`}
            name="reason"
            required
            defaultValue=""
            className={inputClassName}
          >
            <option value="" disabled>Choose a reason</option>
            <option value="offensive-or-abusive">Offensive or abusive content</option>
            <option value="personal-information">Personal information</option>
            <option value="spam-or-fraudulent">Spam or fraudulent content</option>
            <option value="unlawful-or-unsafe">Unlawful or unsafe content</option>
            <option value="not-a-customer-review">Not a customer review</option>
          </select>
          <label htmlFor={`confirm-${review.publicId}`} className="mt-4 block text-sm font-extrabold text-foreground">
            Type DELETE to confirm
          </label>
          <input
            id={`confirm-${review.publicId}`}
            name="confirmation"
            type="text"
            required
            autoComplete="off"
            spellCheck={false}
            className={inputClassName}
          />
          <DeleteButton />
          <ActionMessage state={deleteState} />
        </form>
      </details>
    </div>
  );
}

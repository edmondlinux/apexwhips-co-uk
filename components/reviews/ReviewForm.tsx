'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, LoaderCircle, LockKeyhole, Send } from 'lucide-react';
import { submitReview, type ReviewFormState } from '@/app/buy/reviews/actions';
import { reviewProducts } from '@/lib/reviews/types';

const fieldClassName =
  'mt-2 min-h-12 w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground outline-none transition placeholder:text-muted-foreground focus:border-foreground focus:ring-4 focus:ring-ring/25';
const initialReviewFormState: ReviewFormState = {
  status: 'idle',
  message: '',
};

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;

  return (
    <p className="mt-2 flex items-start gap-1.5 text-sm font-semibold text-destructive">
      <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      {errors[0]}
    </p>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-md bg-secondary px-6 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition hover:bg-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
    >
      {pending ? (
        <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin" />
      ) : (
        <Send aria-hidden="true" className="h-5 w-5" />
      )}
      {pending ? 'Saving review…' : 'Publish my review'}
    </button>
  );
}

export function ReviewForm() {
  const [state, formAction] = useActionState(submitReview, initialReviewFormState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === 'success') {
      formRef.current?.reset();
    }

    if (state.status === 'error') {
      const firstInvalidField = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalidField?.focus();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6" noValidate>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="review-website">Website</label>
        <input id="review-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
        All fields are required
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="review-name" className="text-sm font-extrabold text-foreground">
            Display name
          </label>
          <input
            id="review-name"
            name="displayName"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            placeholder="e.g. Alex M."
            aria-describedby={state.fieldErrors?.displayName ? 'review-name-error' : undefined}
            aria-invalid={Boolean(state.fieldErrors?.displayName)}
            className={fieldClassName}
          />
          <div id="review-name-error">
            <FieldError errors={state.fieldErrors?.displayName} />
          </div>
        </div>

        <div>
          <label htmlFor="review-location" className="text-sm font-extrabold text-foreground">
            Town or city
          </label>
          <input
            id="review-location"
            name="location"
            type="text"
            required
            minLength={2}
            maxLength={80}
            autoComplete="address-level2"
            placeholder="e.g. Manchester"
            aria-describedby="review-location-help"
            aria-invalid={Boolean(state.fieldErrors?.location)}
            className={fieldClassName}
          />
          <p id="review-location-help" className="mt-2 text-xs font-medium text-muted-foreground">
            Please do not enter your full address.
          </p>
          <FieldError errors={state.fieldErrors?.location} />
        </div>

        <div>
          <label htmlFor="review-product" className="text-sm font-extrabold text-foreground">
            Product ordered
          </label>
          <select
            id="review-product"
            name="product"
            required
            defaultValue=""
            aria-invalid={Boolean(state.fieldErrors?.product)}
            className={fieldClassName}
          >
            <option value="" disabled>
              Choose a product
            </option>
            {reviewProducts.map((product) => (
              <option key={product} value={product}>
                {product}
              </option>
            ))}
          </select>
          <FieldError errors={state.fieldErrors?.product} />
        </div>

        <div>
          <label htmlFor="review-rating" className="text-sm font-extrabold text-foreground">
            Overall rating
          </label>
          <select
            id="review-rating"
            name="rating"
            required
            defaultValue=""
            aria-invalid={Boolean(state.fieldErrors?.rating)}
            className={fieldClassName}
          >
            <option value="" disabled>
              Choose 1–5 stars
            </option>
            <option value="5">5 — Excellent</option>
            <option value="4">4 — Good</option>
            <option value="3">3 — Average</option>
            <option value="2">2 — Poor</option>
            <option value="1">1 — Very poor</option>
          </select>
          <FieldError errors={state.fieldErrors?.rating} />
        </div>

        <div>
          <label htmlFor="review-delivery-rating" className="text-sm font-extrabold text-foreground">
            Delivery rating
          </label>
          <select
            id="review-delivery-rating"
            name="deliveryRating"
            required
            defaultValue=""
            aria-invalid={Boolean(state.fieldErrors?.deliveryRating)}
            className={fieldClassName}
          >
            <option value="" disabled>
              Choose 1–5 stars
            </option>
            <option value="5">5 — Excellent</option>
            <option value="4">4 — Good</option>
            <option value="3">3 — Average</option>
            <option value="2">2 — Poor</option>
            <option value="1">1 — Very poor</option>
          </select>
          <FieldError errors={state.fieldErrors?.deliveryRating} />
        </div>

        <fieldset>
          <legend className="text-sm font-extrabold text-foreground">
            Would you recommend us?
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {[
              ['yes', 'Yes'],
              ['no', 'No'],
            ].map(([value, label]) => (
              <label
                key={value}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-border px-4 font-bold text-foreground transition hover:border-foreground has-[:checked]:border-foreground has-[:checked]:bg-primary/10 has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ring/25"
              >
                <input
                  type="radio"
                  name="wouldRecommend"
                  value={value}
                  required={value === 'yes'}
                  aria-invalid={Boolean(state.fieldErrors?.wouldRecommend)}
                  className="h-4 w-4 accent-orange-500"
                />
                {label}
              </label>
            ))}
          </div>
          <FieldError errors={state.fieldErrors?.wouldRecommend} />
        </fieldset>
      </div>

      <div>
        <label htmlFor="review-title" className="text-sm font-extrabold text-foreground">
          Review title
        </label>
        <input
          id="review-title"
          name="title"
          type="text"
          required
          minLength={3}
          maxLength={100}
          placeholder="Sum up your experience"
          aria-invalid={Boolean(state.fieldErrors?.title)}
          className={fieldClassName}
        />
        <FieldError errors={state.fieldErrors?.title} />
      </div>

      <div>
        <label htmlFor="review-body" className="text-sm font-extrabold text-foreground">
          Your experience
        </label>
        <textarea
          id="review-body"
          name="body"
          required
          minLength={20}
          maxLength={1500}
          rows={7}
          placeholder="Tell other customers what went well or what could have been better."
          aria-describedby="review-body-help"
          aria-invalid={Boolean(state.fieldErrors?.body)}
          className={`${fieldClassName} resize-y`}
        />
        <p id="review-body-help" className="mt-2 text-xs font-medium text-muted-foreground">
          Do not include phone numbers, addresses, payment details, or other sensitive information.
        </p>
        <FieldError errors={state.fieldErrors?.body} />
      </div>

      <div className="rounded-md border border-border/50 bg-primary/10 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <LockKeyhole aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-foreground" />
          <div>
            <h3 className="font-semibold uppercase tracking-tight text-foreground">Before you publish</h3>
            <p className="mt-1 text-sm font-medium leading-relaxed text-foreground">
              Submit only a truthful account of your own experience. Reviews are saved in our
              database and customer wording is published as submitted. We do not rewrite reviews,
              but an administrator may remove content that breaks the moderation policy, including
              offensive material, personal information, spam, or content that is not a customer
              review. If you need an order problem resolved, please use{' '}
              <Link href="/live-chat" className="font-extrabold text-foreground underline underline-offset-2">
                Live Chat
              </Link>{' '}
              before posting.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <label className="flex cursor-pointer items-start gap-3 text-sm font-semibold leading-relaxed text-foreground">
            <input
              type="checkbox"
              name="experienceTruth"
              required
              aria-invalid={Boolean(state.fieldErrors?.experienceTruth)}
              className="mt-0.5 h-5 w-5 shrink-0 rounded accent-orange-500"
            />
            I confirm this review describes my own genuine experience.
          </label>
          <FieldError errors={state.fieldErrors?.experienceTruth} />

          <label className="flex cursor-pointer items-start gap-3 text-sm font-semibold leading-relaxed text-foreground">
            <input
              type="checkbox"
              name="publicationConsent"
              required
              aria-invalid={Boolean(state.fieldErrors?.publicationConsent)}
              className="mt-0.5 h-5 w-5 shrink-0 rounded accent-orange-500"
            />
            I understand my display name, town or city, ratings, and review will be published and
            stored as submitted, subject to the moderation policy above.
          </label>
          <FieldError errors={state.fieldErrors?.publicationConsent} />
        </div>
      </div>

      {state.status !== 'idle' && (
        <div
          role={state.status === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={`flex items-start gap-3 rounded-md border p-4 text-sm font-bold ${
            state.status === 'success'
              ? 'border-success/40 bg-success/10 text-success'
              : 'border-destructive/40 bg-destructive/10 text-destructive'
          }`}
        >
          {state.status === 'success' ? (
            <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0" />
          ) : (
            <AlertCircle aria-hidden="true" className="h-5 w-5 shrink-0" />
          )}
          {state.message}
        </div>
      )}

      <SubmitButton />
    </form>
  );
}

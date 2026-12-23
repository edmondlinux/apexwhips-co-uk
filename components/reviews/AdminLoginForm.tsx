'use client';

import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { AlertCircle, Eye, EyeOff, LoaderCircle, LockKeyhole } from 'lucide-react';
import {
  loginReviewAdmin,
  type AdminActionState,
} from '@/app/buy/reviews/admin/actions';

const initialState: AdminActionState = { status: 'idle', message: '' };

function LoginButton({ configured }: { configured: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={!configured || pending}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition hover:bg-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? (
        <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin" />
      ) : (
        <LockKeyhole aria-hidden="true" className="h-5 w-5" />
      )}
      {pending ? 'Signing in…' : 'Sign in'}
    </button>
  );
}

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const [state, formAction] = useActionState(loginReviewAdmin, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div>
        <label htmlFor="review-admin-password" className="text-sm font-extrabold text-foreground">
          Administrator password
        </label>
        <div className="relative mt-2">
          <input
            id="review-admin-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            required
            autoComplete="current-password"
            disabled={!configured}
            aria-invalid={state.status === 'error'}
            aria-describedby={state.status === 'error' ? 'review-admin-error' : 'review-admin-help'}
            className="min-h-12 w-full rounded-xl border border-border bg-card px-4 py-3 pr-14 text-base text-foreground outline-none transition focus:border-foreground focus:ring-4 focus:ring-ring/25 disabled:cursor-not-allowed disabled:bg-secondary"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            disabled={!configured}
            aria-label={showPassword ? 'Hide administrator password' : 'Show administrator password'}
            className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center rounded-r-xl text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Eye aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
        <p id="review-admin-help" className="mt-2 text-xs font-medium leading-5 text-muted-foreground">
          Use the value stored in REVIEWS_ADMIN_PASSWORD. Sessions expire after eight hours.
        </p>
      </div>

      {!configured && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-border/50 bg-primary/10 p-4 text-sm font-bold text-foreground">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          Set REVIEWS_ADMIN_PASSWORD to at least 12 characters, then restart or redeploy the app.
        </div>
      )}

      {state.status === 'error' && (
        <div id="review-admin-error" role="alert" aria-live="polite" className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm font-bold text-destructive">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          {state.message}
        </div>
      )}

      <LoginButton configured={configured} />
    </form>
  );
}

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
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-5 text-sm font-black uppercase tracking-widest text-ink-50 transition hover:bg-brand-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 disabled:cursor-not-allowed disabled:opacity-50"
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
        <label htmlFor="review-admin-password" className="text-sm font-extrabold text-ink-50">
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
            className="min-h-12 w-full rounded-xl border border-ink-700 bg-ink-850 px-4 py-3 pr-14 text-base text-ink-50 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/25 disabled:cursor-not-allowed disabled:bg-ink-800"
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            disabled={!configured}
            aria-label={showPassword ? 'Hide administrator password' : 'Show administrator password'}
            className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center rounded-r-xl text-ink-400 transition hover:text-ink-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-500/25 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {showPassword ? (
              <EyeOff aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Eye aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
        <p id="review-admin-help" className="mt-2 text-xs font-medium leading-5 text-ink-400">
          Use the value stored in REVIEWS_ADMIN_PASSWORD. Sessions expire after eight hours.
        </p>
      </div>

      {!configured && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-brand-700/50 bg-brand-500/10 p-4 text-sm font-bold text-brand-300">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          Set REVIEWS_ADMIN_PASSWORD to at least 12 characters, then restart or redeploy the app.
        </div>
      )}

      {state.status === 'error' && (
        <div id="review-admin-error" role="alert" aria-live="polite" className="flex items-start gap-2 rounded-xl border border-danger/40 bg-danger/10 p-4 text-sm font-bold text-danger">
          <AlertCircle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          {state.message}
        </div>
      )}

      <LoginButton configured={configured} />
    </form>
  );
}

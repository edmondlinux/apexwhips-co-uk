import Link from 'next/link';
import { CircleIcon } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[100dvh]">
      <div className="max-w-md space-y-8 p-4 text-center">
        <div className="flex justify-center">
          <CircleIcon className="size-12 text-brand-500" />
        </div>
        <h1 className="text-4xl font-bold text-ink-50 tracking-tight">
          Page Not Found
        </h1>
        <p className="text-base text-ink-400">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <Link
          href="/"
          className="max-w-48 mx-auto flex justify-center py-2 px-4 border border-ink-600 rounded-full shadow-sm text-sm font-medium text-ink-200 bg-ink-850 hover:bg-ink-850 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

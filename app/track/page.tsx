import type { Metadata } from 'next';
import Link from 'next/link';
import { PackageSearch } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { Footer } from '@/components/layout/Footer';
import { TrackingLookupForm } from '@/components/shipments/TrackingLookupForm';

export const metadata: Metadata = {
  title: 'Track Your Order | ApexWhips',
  description: 'Enter your tracking ID to see live delivery status updates for your ApexWhips order.',
  alternates: { canonical: '/track' },
};

export default function TrackOrderPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/15 selection:text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
          <Logo />
          <Link
            href="/"
            className="rounded-md bg-secondary px-4 py-2 text-xs font-semibold uppercase tracking-widest text-foreground shadow-xl"
          >
            Home
          </Link>
        </div>
      </header>

      <main className="min-h-dvh bg-card px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-md">
          <section className="rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary/15 text-foreground">
              <PackageSearch aria-hidden="true" className="h-6 w-6" />
            </div>
            <h1 className="mt-5 text-3xl font-semibold uppercase tracking-tight text-foreground">
              Track your order
            </h1>
            <p className="mt-3 text-sm font-medium leading-6 text-muted-foreground">
              Enter the tracking ID you were given to see live delivery status updates.
            </p>
            <TrackingLookupForm />
          </section>
        </div>
      </main>

      <Footer variant="compact" />
    </div>
  );
}

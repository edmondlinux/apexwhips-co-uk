import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, LogOut, Truck } from 'lucide-react';
import {
  isReviewAdminAuthenticated,
  isReviewAdminConfigured,
} from '@/lib/reviews/admin-auth';
import { generateTrackingId, getShipmentsPage } from '@/lib/shipments/repository';
import { CreateShipmentForm } from '@/components/shipments/CreateShipmentForm';
import { AdminShipmentControls } from '@/components/shipments/AdminShipmentControls';
import { logoutReviewAdmin } from '@/app/buy/reviews/admin/actions';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Shipment Administration',
  robots: { index: false, follow: false },
};

function pageHref(page: number) {
  return page === 1 ? '/buy/reviews/admin/shipments' : `/buy/reviews/admin/shipments?page=${page}`;
}

interface AdminShipmentsPageProps {
  searchParams: Promise<{ page?: string | string[] }>;
}

export default async function AdminShipmentsPage({ searchParams }: AdminShipmentsPageProps) {
  const configured = isReviewAdminConfigured();
  const authenticated = configured && (await isReviewAdminAuthenticated());

  if (!authenticated) {
    redirect('/buy/reviews/admin');
  }

  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const parsedPage = Number.parseInt(rawPage || '1', 10);
  const requestedPage = Number.isFinite(parsedPage) ? parsedPage : 1;
  const data = await getShipmentsPage(requestedPage);
  const nextTrackingId = generateTrackingId();

  return (
    <div className="min-h-dvh bg-card px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/buy/reviews/admin"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Review administration
        </Link>

        <header className="mt-6 rounded-lg bg-muted p-6 text-foreground sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Private workspace</p>
              <h1 className="mt-2 flex items-center gap-2 text-3xl font-semibold uppercase tracking-tight sm:text-4xl">
                <Truck aria-hidden="true" className="h-8 w-8 text-foreground" /> Shipment administration
              </h1>
              <p className="mt-3 max-w-2xl text-sm font-medium leading-6 text-muted-foreground">
                Create shipments and publish status updates that appear on the customer tracking timeline.
              </p>
            </div>
            <form action={logoutReviewAdmin}>
              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-semibold uppercase tracking-widest text-foreground transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20 sm:w-auto"
              >
                <LogOut aria-hidden="true" className="h-4 w-4" /> Sign out
              </button>
            </form>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm font-bold text-muted-foreground">
            <span>{data.total} tracked {data.total === 1 ? 'shipment' : 'shipments'}</span>
          </div>
        </header>

        <div className="mt-8">
          <CreateShipmentForm trackingId={nextTrackingId} />
        </div>

        <section className="mt-8 space-y-6" aria-label="Tracked shipments">
          {data.shipments.length ? (
            data.shipments.map((shipment) => (
              <AdminShipmentControls key={shipment.trackingId} shipment={shipment} />
            ))
          ) : (
            <div className="rounded-md border border-border bg-card p-8 text-center font-bold text-muted-foreground">
              No shipments yet.
            </div>
          )}
        </section>

        {data.totalPages > 1 && (
          <nav aria-label="Admin shipment pages" className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {Array.from({ length: data.totalPages }, (_, index) => index + 1).map((page) => (
              <Link
                key={page}
                href={pageHref(page)}
                aria-current={page === data.currentPage ? 'page' : undefined}
                aria-label={`Admin shipment page ${page}`}
                className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl border text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25 ${
                  page === data.currentPage
                    ? 'border-foreground bg-primary text-white'
                    : 'border-border bg-card text-foreground hover:border-foreground hover:text-foreground'
                }`}
              >
                {page}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, PackageX } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { Footer } from '@/components/layout/Footer';
import { getShipmentByTrackingId } from '@/lib/shipments/repository';
import { AUTO_HOLD_ELIGIBLE_STATUSES, shipmentStatusLabels } from '@/lib/shipments/types';
import { StatusTimeline } from '@/components/shipments/StatusTimeline';
import { LocalDateTime } from '@/components/shipments/LocalDateTime';
import { LiveEta } from '@/components/shipments/LiveEta';

function computeEtaIso(createdAtIso: string, etaMinutes: number) {
  return new Date(new Date(createdAtIso).getTime() + etaMinutes * 60_000).toISOString();
}

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Order Tracking | ApexWhips',
  robots: { index: false, follow: false },
};

interface TrackingPageProps {
  params: Promise<{ trackingId: string }>;
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/15 selection:text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
          <Logo />
          <Link
            href="/"
            className="rounded-md bg-secondary px-4 py-2 text-xs font-black uppercase tracking-widest text-foreground shadow-xl"
          >
            Home
          </Link>
        </div>
      </header>
      <main>{children}</main>
      <Footer variant="compact" />
    </div>
  );
}

export default async function TrackingPage({ params }: TrackingPageProps) {
  const { trackingId } = await params;
  const normalizedId = trackingId.trim().toUpperCase();
  const shipment = /^AP[0-9]{5}$/.test(normalizedId)
    ? await getShipmentByTrackingId(normalizedId)
    : null;

  if (!shipment) {
    return (
      <PageShell>
        <div className="min-h-dvh bg-card px-4 py-12 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-md">
            <Link
              href="/track"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-black text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Try another tracking ID
            </Link>
            <section className="mt-6 rounded-lg border border-border bg-card p-6 text-center shadow-sm sm:p-8">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-md bg-destructive/15 text-destructive">
                <PackageX aria-hidden="true" className="h-6 w-6" />
              </div>
              <h1 className="mt-5 text-2xl font-black uppercase tracking-tight text-foreground">
                Shipment not found
              </h1>
              <p className="mt-3 text-sm font-medium leading-6 text-muted-foreground">
                We couldn&apos;t find an order with that tracking ID. Double-check the link and try again.
              </p>
            </section>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="min-h-dvh bg-card px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/track"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-black text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Track another order
          </Link>

          <section className="mt-6 rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-foreground">
              {shipmentStatusLabels[shipment.currentStatus]}
            </p>
            <h1 className="mt-2 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Hi {shipment.customerName}, here&apos;s your order status
            </h1>
            <p className="mt-2 text-sm font-bold text-muted-foreground">
              {shipment.product} · Delivering to {shipment.destinationTown}
            </p>
            {AUTO_HOLD_ELIGIBLE_STATUSES.includes(shipment.currentStatus) && (
              <p className="mt-1 text-sm font-bold text-foreground">
                Estimated arrival:{' '}
                {shipment.currentStatus === 'created' ? (
                  <LiveEta etaMinutes={shipment.etaMinutes} serverNowMs={Date.now()} />
                ) : (
                  <LocalDateTime iso={computeEtaIso(shipment.createdAt, shipment.etaMinutes)} />
                )}
              </p>
            )}

            <div className="mt-8">
              <StatusTimeline history={shipment.statusHistory} />
            </div>
          </section>
        </div>
      </div>
    </PageShell>
  );
}

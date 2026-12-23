import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { buttonClassName } from '@/components/ui/button';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { PRICES } from '@/constants';

const NAV = [
  { label: 'Shop', href: '/shop' },
  { label: 'Products', href: '/buy' },
  { label: 'Wholesale', href: '/buy/wholesale' },
  { label: 'Delivery', href: '/buy/delivery' },
  { label: 'Track', href: '/track' },
];

/**
 * Sticky site header. One component for every route, so the chrome never
 * drifts between the homepage, the buy guides and the 500+ town pages — which
 * is how the old build ended up with three different logo lockups.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="container-nav flex h-16 items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <p className="hidden text-sm text-muted-foreground sm:block">
            From <span className="font-medium text-foreground">{PRICES.single}</span>
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName({ asLink: true })}
          >
            Order now
          </a>
        </div>
      </div>
    </header>
  );
}

import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { Logo } from '@/components/layout/Logo';
import { LIVE_CHAT_PATH } from '@/lib/jivo';

const NAV = [
  { label: 'Shop', href: '/shop' },
  { label: 'Products', href: '/buy' },
  { label: 'Wholesale', href: '/buy/wholesale' },
  { label: 'Delivery', href: '/buy/delivery' },
  { label: 'Track', href: '/track' },
];

export default function BuyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ink-900">
      <header className="sticky top-0 z-50 border-b border-ink-800 bg-ink-900/85 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-4 sm:h-20">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-bold uppercase tracking-[0.18em] text-ink-400 transition-colors duration-150 hover:text-brand-500"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent"
          >
            Order now
          </a>
        </div>
      </header>

      <main id="main">{children}</main>

      <Footer variant="compact" />
    </div>
  );
}

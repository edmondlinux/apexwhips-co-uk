'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  ShoppingBag,
  MessageCircle,
  X,
  Menu,
  PackageSearch,
  Star,
  Truck,
} from 'lucide-react';
import { LIVE_CHAT_PATH } from '@/lib/jivo';

const navItems = [
  { label: 'Home', icon: Home, href: '/' },
  { label: 'Shop', icon: ShoppingBag, href: '/shop' },
  { label: 'Track', icon: PackageSearch, href: '/track' },
];

const quickAccessLinks = [
  { label: 'Reviews', icon: Star, href: '/buy/reviews' },
  { label: 'Delivery', icon: Truck, href: '/buy/delivery' },
  { label: 'Wholesale', icon: PackageSearch, href: '/buy/wholesale' },
];

export function FloatingBottomNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close on Escape — a dismissible overlay must be keyboard-dismissible.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-muted/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="floating-nav-panel"
        className={`fixed bottom-24 left-1/2 z-50 w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 transition-all duration-300 ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <div className="surface-raised flex flex-col gap-3 p-3">
          <div className="flex items-center gap-2 overflow-x-auto">
            {quickAccessLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? undefined : -1}
                className="chip shrink-0 transition-colors duration-150 hover:border-foreground hover:text-foreground"
              >
                <item.icon className="h-3.5 w-3.5" aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hairline" />

          <div className="grid grid-cols-4 gap-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? undefined : -1}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[60px] flex-col items-center justify-center gap-1.5 rounded-md px-2 py-2.5 transition-colors duration-150 ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    {item.label}
                  </span>
                </Link>
              );
            })}

            <a
              href={LIVE_CHAT_PATH}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              tabIndex={open ? undefined : -1}
              className="flex min-h-[60px] flex-col items-center justify-center gap-1.5 rounded-md px-2 py-2.5 text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Chat</span>
            </a>
          </div>
        </div>
      </div>

      <div className="pb-safe fixed bottom-0 left-1/2 z-50 -translate-x-1/2">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="floating-nav-panel"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="mb-2 flex h-14 items-center gap-3 rounded-full border border-border bg-secondary/95 px-6 text-foreground shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-foreground"
        >
          {open ? (
            <>
              <X className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-widest">Close</span>
            </>
          ) : (
            <>
              <Menu className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-widest">Menu</span>
              <span className="ml-1 flex gap-1" aria-hidden="true">
                <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
                <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
                <span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
              </span>
            </>
          )}
        </button>
      </div>
    </>
  );
}

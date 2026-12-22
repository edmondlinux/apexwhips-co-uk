import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 flex flex-wrap items-center gap-x-1.5 text-[11px] font-bold uppercase tracking-widest text-ink-400"
    >
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <ChevronRight className="h-3 w-3 text-ink-300" />}
          {item.href ? (
            <Link
              href={item.href}
              className="-mx-1.5 inline-flex min-h-[44px] items-center rounded px-1.5 transition-colors duration-150 hover:text-brand-500"
            >
              {item.label}
            </Link>
          ) : (
            <span className="text-ink-300">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

import Link from 'next/link';
import { MapPin, ShieldCheck, Truck, Clock } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';

interface NearbyLink {
  name: string;
  href: string;
}

interface FooterProps {
  variant?: 'full' | 'compact' | 'town';
  townName?: string;
  nearbyLocations?: NearbyLink[];
}

const SHOP_LINKS = [
  { label: 'Shop All Products', href: '/shop' },
  { label: 'Buy SmartWhip', href: '/buy/smartwhip' },
  { label: 'Wholesale Cases', href: '/buy/wholesale' },
  { label: 'Nitrous Oxide', href: '/buy/nitrous-oxide' },
  { label: 'FastGas', href: '/buy/fast-gas' },
  { label: 'Cream Chargers', href: '/buy/cream-chargers' },
];

const GUIDE_LINKS = [
  { label: 'Compare Products', href: '/buy/compare' },
  { label: 'Delivery Info', href: '/buy/delivery' },
  { label: 'How to Use a Cream Whipper', href: '/buy/how-to-use-a-cream-whipper' },
  { label: 'Is SmartWhip Legal?', href: '/buy/is-smartwhip-legal' },
  { label: 'Customer Reviews', href: '/buy/reviews' },
  { label: 'Track Your Order', href: '/track' },
];

const UK_LOCATIONS = [
  { name: 'London', href: '/towns/london' },
  { name: 'Manchester', href: '/towns/manchester' },
  { name: 'Birmingham', href: '/towns/birmingham' },
  { name: 'Glasgow', href: '/towns/glasgow' },
  { name: 'Liverpool', href: '/towns/liverpool' },
  { name: 'Bristol', href: '/towns/bristol' },
  { name: 'Edinburgh', href: '/towns/edinburgh' },
  { name: 'Cardiff', href: '/towns/cardiff' },
];

const ASSURANCES = [
  { icon: Truck, label: 'UK-wide dispatch' },
  { icon: Clock, label: '24/7 ordering' },
  { icon: ShieldCheck, label: 'TÜV certified' },
];

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="mb-5 text-eyebrow uppercase text-inverse-muted">
        {title}
      </p>
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="-mx-2 flex min-h-11 items-center rounded-md px-2 text-sm text-inverse-subtle transition-colors duration-150 hover:text-background"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ variant = 'compact', townName, nearbyLocations }: FooterProps) {
  const isFull = variant === 'full';

  return (
    <footer
      className={`border-t border-border bg-foreground text-inverse ${
        isFull ? 'pt-20 pb-10' : 'pt-16 pb-8'
      }`}
    >
      <div className="container-content">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-b border-border-inverse pb-12 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Logo className="mb-5" inverse />
            <p className="max-w-xs text-sm leading-relaxed text-inverse-subtle">
              The UK&apos;s trade supplier of SmartWhip, FastGas and Cream Deluxe — food-grade
              N<sub>2</sub>O for professional kitchens, dispatched nationwide.
            </p>

            <ul className="mt-6 space-y-2.5">
              {ASSURANCES.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5 text-xs text-inverse-subtle">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-background" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <FooterLinkColumn title="Shop" links={SHOP_LINKS} />
          <FooterLinkColumn title="Guides" links={GUIDE_LINKS} />
          <FooterLinkColumn title="Popular Locations" links={UK_LOCATIONS.map((l) => ({ label: l.name, href: l.href }))} />
        </div>

        {nearbyLocations && nearbyLocations.length > 0 && (
          <div className="border-b border-border-inverse py-8">
            <p className="mb-4 flex items-center gap-2 text-eyebrow uppercase text-inverse-muted">
              <MapPin className="h-3 w-3 text-background" aria-hidden="true" />
              Also serving near {townName}
            </p>
            <div className="flex flex-wrap gap-2">
              {nearbyLocations.map((loc) => (
                <Link
                  key={loc.href}
                  href={loc.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-border-inverse px-3 text-xs text-inverse-subtle transition-colors duration-150 hover:border-background hover:text-background"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Legal position stated plainly — this is a controlled product in the UK. */}
        <div className="border-b border-border-inverse py-8">
          <p className="max-w-3xl text-xs leading-relaxed text-inverse-muted">
            ApexWhips supplies nitrous oxide canisters for lawful culinary and catering use
            only, such as charging professional cream whippers. We do not sell to anyone under
            18, and we do not supply for inhalation or any recreational purpose. Misuse of
            nitrous oxide is a criminal offence in the UK and can cause serious, lasting harm.
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-center sm:flex-row sm:text-left">
          <p className="text-eyebrow uppercase text-inverse-muted">
            © {new Date().getFullYear()} ApexWhips{townName ? ` — ${townName}` : ' UK'}
          </p>
          <p className="text-eyebrow uppercase text-inverse-muted">
            Order via live chat — no account needed
          </p>
        </div>
      </div>
    </footer>
  );
}

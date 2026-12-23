import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  ChefHat,
  Snowflake,
  ListChecks,
  AlertTriangle,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd } from '@/lib/buy-seo';

export const metadata: Metadata = {
  title: 'How To Use A Cream Whipper With SmartWhip | Step-By-Step Guide',
  description:
    'How to charge a cream whipper with SmartWhip, FastGas or Cream Deluxe — step-by-step instructions, safety tips, and culinary uses beyond whipped cream.',
  alternates: {
    canonical: '/buy/how-to-use-a-cream-whipper',
  },
  keywords: [
    'how to use a cream whipper',
    'how to use smartwhip',
    'how does a cream whipper work',
    'how to charge a cream dispenser',
  ],
  openGraph: {
    title: 'How To Use A Cream Whipper With SmartWhip | Step-By-Step Guide',
    description: 'How to charge a cream whipper with SmartWhip, FastGas or Cream Deluxe — step-by-step instructions and safety tips.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const steps = [
  { title: 'Chill everything first', text: 'Use well-chilled double cream (or your base liquid) and a chilled whipper for the best texture and stability.' },
  { title: 'Fill the whipper', text: 'Pour your liquid into the whipper canister, staying below the fill line marked on the body — overfilling stops it working properly.' },
  { title: 'Seal and attach the charger', text: 'Screw the head on securely, then load one N2O charger into the charger holder/sleeve until you hear it pierce and release.' },
  { title: 'Shake and rest', text: 'Shake the whipper vigorously 4–5 times to fully mix the gas through the liquid, then let it rest briefly in the fridge if not using immediately.' },
  { title: 'Dispense', text: 'Hold the whipper upside down and squeeze the lever gently to dispense — a short burst gives more control than one long press.' },
];

const faqs = [
  {
    q: 'How many chargers do I need per litre of cream?',
    a: 'As a general guide, one 8g charger is typically used per 0.5–1 litre in a standard whipper. High-capacity canisters like a 640g SmartWhip are designed for continuous professional use rather than a fixed per-litre ratio — your whipper or regulator manual will confirm the correct charge rate for your specific setup.',
  },
  {
    q: 'Why is my whipped cream coming out watery or thin?',
    a: 'This is usually caused by using warm cream, overfilling the canister above the fill line, or not shaking thoroughly enough after charging. Chilling your cream and whipper beforehand makes the biggest difference.',
  },
  {
    q: 'Can I reuse a cream charger?',
    a: 'No. Each nitrous oxide charger is single-use — once pierced and the gas released, it cannot be recharged or reused. Empty canisters should be disposed of responsibly (most are recyclable steel).',
  },
  {
    q: 'What else can I make with a cream whipper besides whipped cream?',
    a: 'Professional kitchens use cream whippers for foams, mousses, flavoured infusions (spirits, oils, syrups), aerated sauces and espumas — the gas aerates and pressurises any suitable liquid base, not just cream.',
  },
  {
    q: 'Is it safe to use cream chargers at home?',
    a: 'Yes, when used as intended: only with a proper cream whipper (never a makeshift device), following the fill line, and always for food preparation. Keep chargers away from children, store them upright in a cool place, and never heat or puncture a canister outside of a whipper.',
  },
];

export default function HowToUseCreamWhipperPage() {
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'How To Use A Cream Whipper', path: '/buy/how-to-use-a-cream-whipper' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Buying Guide', href: '/buy' },
            { label: 'How To Use A Cream Whipper' },
          ]}
        />

        {/* ── HERO ── */}
        <div className="relative mb-14 sm:mb-16 max-w-3xl">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/15 blur-[100px] rounded-full -z-10 opacity-50" />
          <div className="inline-flex items-center gap-1.5 bg-primary/10 text-foreground border border-border/40 rounded-full px-3 py-1.5 text-[11px] font-black uppercase tracking-widest mb-6">
            <ChefHat className="h-3.5 w-3.5" />
            Step-By-Step Guide
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
            HOW TO USE A <br />
            <span className="text-foreground italic">CREAM WHIPPER</span>
          </h1>
          <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
            Charging a cream whipper properly is the difference between perfect, stable
            whipped cream and a watery mess. Here is how professional kitchens do it.
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary text-primary-foreground rounded-md px-8 h-14 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl w-full sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Order Chargers via Live Chat
          </a>
        </div>

        {/* ── STEPS ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Step By Step
          </h2>
          <div className="space-y-4">
            {steps.map((step, i) => (
              <div key={step.title} className="flex gap-4 sm:gap-6 bg-card border border-border rounded-[1.5rem] p-6 sm:p-8 shadow-sm">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-black text-sm shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h3 className="font-black text-foreground uppercase tracking-tight text-base sm:text-lg mb-1.5">{step.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground font-medium leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── BEYOND WHIPPED CREAM ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <div className="flex items-start gap-4 sm:gap-6">
            <div className="bg-primary rounded-md p-4 shrink-0 hidden sm:block">
              <ListChecks className="h-6 w-6 text-foreground" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
                Beyond Whipped Cream
              </h2>
              <p className="text-muted-foreground font-medium leading-relaxed max-w-3xl mb-4">
                A cream whipper is a general-purpose aeration and infusion tool — professional
                kitchens use it well beyond dessert toppings:
              </p>
              <ul className="space-y-2 list-disc pl-5 text-muted-foreground font-medium">
                <li>Flavoured foams and espumas for plating</li>
                <li>Rapid infusions — spirits, oils, syrups and stocks</li>
                <li>Aerated sauces and mousses</li>
                <li>Carbonated fruit and cocktail garnishes</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── SAFETY NOTE ── */}
        <section className="mb-16 sm:mb-20">
          <div className="flex items-start gap-4 bg-card border border-border rounded-[1.5rem] p-6 sm:p-8 shadow-sm">
            <AlertTriangle className="h-6 w-6 text-foreground shrink-0 mt-0.5" />
            <div>
              <h3 className="font-black text-foreground uppercase tracking-tight text-base mb-2">Safety First</h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                Only ever use food-grade chargers in a proper cream whipper — never a makeshift
                device, and never inhale directly from a charger or whipper. Store canisters
                upright in a cool place, keep them away from children, and dispose of empty
                canisters responsibly. Cream chargers are intended solely for food preparation.
              </p>
            </div>
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Snowflake, label: 'Chill First', sub: 'Cream & whipper' },
            { icon: ShieldCheck, label: 'Food-Grade Only', sub: 'TUV certified N2O' },
            { icon: ChefHat, label: 'Pro Technique', sub: 'Used in real kitchens' },
          ].map((item, i) => (
            <div key={i} className="bg-card border border-border rounded-md p-5 sm:p-6 text-center">
              <item.icon className="h-6 w-6 text-foreground mx-auto mb-3" />
              <div className="text-xs font-black uppercase tracking-widest text-foreground">{item.label}</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* ── FAQ ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Cream Whipper FAQs
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-card rounded-md border border-border open:border-border/50 open:shadow-sm transition-colors"
                open={i === 0}
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-black uppercase tracking-tight text-foreground text-sm sm:text-base marker:content-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronRight className="h-4 w-4 text-foreground shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="text-muted-foreground font-medium leading-relaxed text-sm px-5 sm:px-6 pb-5 sm:pb-6">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── RELATED GUIDES ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6">
            Related Guides
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/buy/smartwhip" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              SmartWhip <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/compare" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Compare Brands <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/cream-chargers" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Cream Chargers <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="bg-secondary rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Need chargers to try this?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Orders are placed via Live Chat only. Tell us what you need, and we&apos;ll confirm
            pricing and ETA right there.
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary text-primary-foreground rounded-md px-10 h-14 sm:h-16 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] w-full sm:w-auto max-w-xs mx-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Order via Live Chat
          </a>
        </div>
      </div>
    </>
  );
}

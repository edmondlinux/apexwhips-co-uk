import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  Scale,
  BadgeCheck,
  FileCheck,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd } from '@/lib/buy-seo';

export const metadata: Metadata = {
  title: 'Is SmartWhip Legal in the UK? | Nitrous Oxide Law Explained',
  description:
    'Is it legal to buy SmartWhip or cream chargers in the UK? A clear explanation of nitrous oxide law, the legitimate culinary exemption, and how ApexWhips stays compliant.',
  alternates: {
    canonical: '/buy/is-smartwhip-legal',
  },
  keywords: [
    'is smartwhip legal',
    'are smart whips illegal',
    'is nitrous oxide legal uk',
    'is it legal to buy cream chargers',
    'nitrous oxide law uk',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Is SmartWhip Legal in the UK? | Nitrous Oxide Law Explained',
    description: 'A clear explanation of UK nitrous oxide law, the legitimate culinary exemption, and how ApexWhips stays compliant.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const faqs = [
  {
    q: 'Is SmartWhip / nitrous oxide legal in the UK?',
    a: 'Nitrous oxide is a Class C controlled drug under UK law, and since 8 November 2023 it has been illegal to possess it with intent to inhale it for a psychoactive effect, or to supply it for that purpose. However, legitimate uses remain lawful and unaffected, including catering, food production, medicine, dentistry and industrial/engineering use. ApexWhips supplies exclusively for legitimate culinary use.',
  },
  {
    q: 'Can I get in trouble for buying cream chargers?',
    a: 'Buying cream chargers for genuine culinary use — making whipped cream, mousses, foams or infusions — is lawful. The law targets possession or supply intended for recreational inhalation, not the legitimate food-service and home-cooking use our products are sold for.',
  },
  {
    q: 'What is food-grade N2O (E942)?',
    a: 'Nitrous oxide used as a food propellant is registered as food additive E942, approved for use in food production under UK and EU food safety regulation. Food-grade N2O meets strict purity requirements (typically 99.5%+ purity) that are separate from — and stricter than — general industrial-grade gas.',
  },
  {
    q: 'How does ApexWhips verify orders are for legitimate use?',
    a: 'Every order is confirmed by a real member of our team via Live Chat before it is dispatched, as part of our standard compliance process. We sell exclusively for legitimate culinary and catering use and expect every customer to use our products accordingly.',
  },
  {
    q: 'Is this page legal advice?',
    a: 'No. This page is general information to help customers understand the law as it relates to our products, not legal advice. If you need advice on a specific situation, consult a qualified solicitor or refer to official UK Government guidance.',
  },
];

export default function IsSmartWhipLegalPage() {
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'Is SmartWhip Legal?', path: '/buy/is-smartwhip-legal' },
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
            { label: 'Is SmartWhip Legal?' },
          ]}
        />

        {/* ── HERO ── */}
        <div className="relative mb-14 sm:mb-16 max-w-3xl">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/15 blur-[100px] rounded-full -z-10 opacity-50" />
          <div className="inline-flex items-center gap-1.5 bg-primary/10 text-foreground border border-border/40 rounded-full px-3 py-1.5 text-[11px] font-black uppercase tracking-widest mb-6">
            <Scale className="h-3.5 w-3.5" />
            Compliance Information
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
            IS SMARTWHIP <br />
            <span className="text-foreground italic">LEGAL IN THE UK?</span>
          </h1>
          <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
            Short answer: yes, for legitimate culinary use — and that is the only use we sell
            for. Here is what the law actually says, and how we make sure of it.
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary text-primary-foreground rounded-md px-8 h-14 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl w-full sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Ask Us via Live Chat
          </a>
        </div>

        {/* ── THE LAW, EXPLAINED ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            The Law, In Plain English
          </h2>
          <div className="space-y-4 text-muted-foreground font-medium leading-relaxed max-w-3xl">
            <p>
              Since 8 November 2023, nitrous oxide has been classed as a Class C controlled
              drug in the UK. It is illegal to possess nitrous oxide with intent to wrongfully
              inhale it for a psychoactive effect, and illegal to supply it to someone else for
              that purpose.
            </p>
            <p>
              That change was aimed squarely at recreational misuse — it did not remove the
              long-standing exemptions for legitimate uses, which remain lawful. These include
              catering and food production, medicine, dentistry, and industrial or engineering
              applications. Nitrous oxide used as a food propellant is separately recognised as
              food additive <strong>E942</strong>, approved for use in food production under UK
              and EU food safety regulation.
            </p>
            <p>
              ApexWhips sells exclusively into that legitimate culinary exemption — for making
              whipped cream, mousses, foams and infusions in professional kitchens and at home.
              We do not sell, market, or knowingly supply for any other purpose.
            </p>
          </div>
        </section>

        {/* ── HOW WE STAY COMPLIANT ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            How We Stay Compliant
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { icon: BadgeCheck, title: 'Verified in Live Chat', text: 'Every order is confirmed by a real person before dispatch — not an automated checkout.' },
              { icon: ShieldCheck, title: '18+, Culinary Use Only', text: 'We sell exclusively for legitimate culinary and catering use, to adults.' },
              { icon: FileCheck, title: 'Food-Grade Stock Only', text: 'Every canister is TUV certified, food-grade N2O (E942) — nothing else.' },
            ].map((item) => (
              <div key={item.title} className="bg-card border border-border rounded-[1.5rem] p-6 sm:p-8 shadow-sm">
                <item.icon className="h-7 w-7 text-foreground mb-4" />
                <h3 className="font-black text-foreground uppercase tracking-tight text-base mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Legal FAQs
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
          <p className="text-xs text-muted-foreground font-medium mt-6 max-w-3xl">
            This page is provided for general information only and does not constitute legal
            advice. For guidance on a specific situation, consult a qualified solicitor or
            refer to official UK Government guidance on nitrous oxide.
          </p>
        </section>

        {/* ── RELATED GUIDES ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6">
            Related Guides
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/buy/nitrous-oxide" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Nitrous Oxide (N2O) <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/reviews" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Reviews <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Buying Guide <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="bg-secondary rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Have more questions?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Our team is available 24/7 via Live Chat for any compliance or ordering questions.
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary text-primary-foreground rounded-md px-10 h-14 sm:h-16 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] w-full sm:w-auto max-w-xs mx-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Ask Us via Live Chat
          </a>
        </div>
      </div>
    </>
  );
}

import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  FlaskConical,
  Leaf,
  Mail,
  Package,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { StoreLink } from '../context/RouterContext';

export function SciencePage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs font-medium text-[#556258]"
      >
        <StoreLink to="/" className="hover:text-[#1B3320]">
          Home
        </StoreLink>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#1B3320]">
          Vet Science &amp; Materials
        </span>
      </nav>

      <div className="rounded-3xl border border-[#1B3320]/10 bg-[#F4F7F2] p-7 sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4ECE0] px-3 py-1 text-xs font-bold text-[#1B3320]">
          <FlaskConical className="h-3.5 w-3.5 text-[#4A6B36]" aria-hidden="true" />
          PAWORA Lab Standards
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#1B3320] sm:text-4xl">
          Engineered With Veterinary Behaviorists for Zero-Compromise Safety
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#556258] sm:text-base">
          Cheap pet toys often leach phthalates, splinter into sharp shards, or
          wear down tooth enamel. Every PAWORA toy is stress-tested for bite
          cycle endurance and formulated strictly with food-contact materials.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            icon: Leaf,
            title: '100% Virgin Hevea Rubber',
            body: 'Harvested from natural rubber trees without synthetic plasticizers, BPA, PVC, or lead.',
          },
          {
            icon: ShieldCheck,
            title: 'Shore 75A Bite Tested',
            body: 'Dual-density geometry flexes gently against canine molars while resisting punctures.',
          },
          {
            icon: CheckCircle2,
            title: 'USDA Organic Botanicals',
            body: 'Heirloom catnip, silvervine, and cold-pressed salmon oil infusions with zero synthetic sprays.',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#1B3320]/10 bg-white p-6 shadow-xs"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E4ECE0] text-[#1B3320]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-lg font-extrabold text-[#1B3320]">
                {card.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#556258]">
                {card.body}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <StoreLink
          to="/collections/all"
          className="inline-flex rounded-xl bg-[#1B3320] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#25462C]"
        >
          Explore Lab-Certified Toys
        </StoreLink>
      </div>
    </section>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [trackingResult, setTrackingResult] = useState<string | null>(null);

  const handleSupportSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleTrackOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!orderNumber.trim()) return;
    setTrackingResult(
      `Order ${orderNumber.trim().toUpperCase()} is in transit via PAWORA Express Air — estimated delivery within 3–6 business days.`,
    );
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs font-medium text-[#556258]"
      >
        <StoreLink to="/" className="hover:text-[#1B3320]">
          Home
        </StoreLink>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#1B3320]">
          Contact &amp; Order Tracker
        </span>
      </nav>

      <h1 className="text-3xl font-extrabold text-[#1B3320] sm:text-4xl">
        PAWORA Play Experts &amp; Order Support
      </h1>
      <p className="mt-2 text-sm text-[#556258] sm:text-base">
        Need help choosing the right chew size, tracking a parcel, or claiming a
        30-day Happy Tail swap? We respond within 4 business hours.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Track Order */}
        <div className="rounded-2xl border border-[#1B3320]/10 bg-[#F8F9F6] p-6">
          <div className="flex items-center gap-2.5">
            <Package className="h-5 w-5 text-[#4A6B36]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#1B3320]">
              Track Your Order
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#556258]">
            Enter your PAWORA order ID (e.g., #PAW-4092) for live status.
          </p>

          <form onSubmit={handleTrackOrder} className="mt-4 space-y-3">
            <input
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="#PAW-4092"
              aria-label="Order ID"
              className="w-full rounded-xl border border-[#1B3320]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#1B3320] focus:outline-none"
            />
            <button
              type="submit"
              className="w-full cursor-pointer rounded-xl bg-[#1B3320] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#25462C]"
            >
              Check Dispatch Status
            </button>
          </form>

          {trackingResult && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-[#4A6B36]/25 bg-[#E4ECE0]/70 p-3 text-xs font-semibold text-[#1B3320]"
            >
              {trackingResult}
            </div>
          )}
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-[#1B3320]/10 bg-white p-6 shadow-xs">
          <div className="flex items-center gap-2.5">
            <Mail className="h-5 w-5 text-[#4A6B36]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#1B3320]">
              Message a Play Specialist
            </h2>
          </div>

          {submitted ? (
            <div
              role="status"
              className="mt-4 rounded-xl bg-[#E4ECE0] p-4 text-sm font-semibold text-[#1B3320]"
            >
              Thanks for reaching out! Our pet care team has received your note
              and will reply shortly.
            </div>
          ) : (
            <form onSubmit={handleSupportSubmit} className="mt-4 space-y-3">
              <input
                type="email"
                required
                placeholder="Your email address"
                aria-label="Your email address"
                className="w-full rounded-xl border border-[#1B3320]/15 px-3.5 py-2.5 text-sm focus:border-[#1B3320] focus:outline-none"
              />
              <textarea
                rows={3}
                required
                placeholder="Tell us your pet's breed, weight, or order question..."
                aria-label="Your message"
                className="w-full rounded-xl border border-[#1B3320]/15 px-3.5 py-2.5 text-sm focus:border-[#1B3320] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-[#4A6B36] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1B3320]"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function PolicyPage({
  kind,
}: {
  readonly kind: 'shipping' | 'returns';
}) {
  const isShipping = kind === 'shipping';
  const Icon = isShipping ? Truck : RotateCcw;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs font-medium text-[#556258]"
      >
        <StoreLink to="/" className="hover:text-[#1B3320]">
          Home
        </StoreLink>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#1B3320]">
          {isShipping ? 'Shipping Policy' : '30-Day Returns & Guarantee'}
        </span>
      </nav>

      <div className="rounded-3xl border border-[#1B3320]/10 bg-white p-7 shadow-xs sm:p-10">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E4ECE0] text-[#1B3320]">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-3xl font-extrabold text-[#1B3320]">
          {isShipping
            ? 'Tracked Express Shipping & Dispatch'
            : '30-Day Happy Tail Guarantee & Easy Returns'}
        </h1>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#556258]">
          {isShipping ? (
            <>
              <p>
                All PAWORA orders are quality-inspected, sanitized, and
                dispatched within 24 business hours. Orders totaling{' '}
                <strong className="text-[#1B3320]">₹999 or more</strong> qualify
                automatically for FREE Express Tracked Shipping.
              </p>
              <p>
                Metro deliveries typically arrive within 3–5 business days, and
                pan-India / international warehouse deliveries arrive within
                7–14 business days with live SMS &amp; email tracking links.
              </p>
            </>
          ) : (
            <>
              <p>
                Every PAWORA enrichment toy is backed by our{' '}
                <strong className="text-[#1B3320]">
                  30-Day Happy Tail Guarantee
                </strong>
                . If your dog or cat isn&apos;t engaged, or you selected the
                wrong size, reach out within 30 days of delivery.
              </p>
              <p>
                We offer one-click size upgrades, replacements, or full refunds
                to your original payment method with zero restocking fees.
              </p>
            </>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <StoreLink
            to="/collections/all"
            className="rounded-xl bg-[#1B3320] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#25462C]"
          >
            Continue Shopping
          </StoreLink>
          <StoreLink
            to="/pages/contact"
            className="rounded-xl border border-[#1B3320]/20 px-5 py-2.5 text-sm font-bold text-[#1B3320] transition hover:bg-[#F4F7F2]"
          >
            Contact Support
          </StoreLink>
        </div>
      </div>
    </section>
  );
}

export function NotFoundPage({ path }: { readonly path: string }) {
  return (
    <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <span className="inline-block rounded-full bg-[#E4ECE0] px-3 py-1 text-xs font-bold text-[#1B3320]">
        404 • Trail Not Found
      </span>
      <h1 className="mt-3 text-3xl font-extrabold text-[#1B3320]">
        We couldn&apos;t sniff out that page
      </h1>
      <p className="mt-2 text-sm text-[#556258]">
        The path <code className="font-mono text-[#1B3320]">{path}</code>{' '}
        doesn&apos;t match an active storefront page.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <StoreLink
          to="/"
          className="rounded-xl bg-[#1B3320] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#25462C]"
        >
          Back to Home Page
        </StoreLink>
        <StoreLink
          to="/collections/all"
          className="rounded-xl border border-[#1B3320]/20 bg-white px-5 py-3 text-sm font-bold text-[#1B3320] transition hover:bg-[#F4F7F2]"
        >
          Browse All Toys
        </StoreLink>
      </div>
    </section>
  );
}

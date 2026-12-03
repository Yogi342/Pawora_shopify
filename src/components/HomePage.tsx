import { ArrowRight, Brain, CheckCircle2, Flame, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { StoreLink } from '../context/RouterContext';
import { STORE_PRODUCTS } from '../data/products';
import type { ProductNode } from '../types/shopify';
import { ProductDetailPage } from './ProductDetailPage';
import { ProductGrid } from './ProductGrid';
import { RevealOnScroll } from './RevealOnScroll';
import { ReviewsSection } from './ReviewsSection';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  readonly flagshipProduct: ProductNode;
}

const PLAY_STYLES = [
  {
    id: 'chewer',
    title: 'The Chewer',
    subtitle: 'Heavy-duty natural rubber & dental grooves',
    href: '/collections/chewer',
    badge: 'Power Chewers',
    icon: ShieldCheck,
  },
  {
    id: 'thinker',
    title: 'The Thinker',
    subtitle: 'Wobble slow feeders & cognitive IQ puzzles',
    href: '/collections/thinker',
    badge: 'Mental IQ',
    icon: Brain,
  },
  {
    id: 'chaser',
    title: 'The Chaser',
    subtitle: 'Motion-sensor cat balls & active hunt toys',
    href: '/collections/chaser',
    badge: 'Active Play',
    icon: Flame,
  },
  {
    id: 'sniffer',
    title: 'The Sniffer',
    subtitle: 'Botanical fleece nosework & calming mats',
    href: '/collections/sniffer',
    badge: 'Anxiety Relief',
    icon: Sparkles,
  },
] as const;

export function HomePage({ flagshipProduct }: HomePageProps) {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F7F2] via-[#F8F9F6] to-white pb-10 pt-8 sm:pb-14 sm:pt-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="animate-fade-up min-w-0 space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1B3320]/12 bg-white px-3.5 py-1.5 text-xs font-bold text-[#1B3320] shadow-xs">
              <Sparkles className="animate-float-gentle h-3.5 w-3.5 text-[#E5A93C]" aria-hidden="true" />
              <span>Vet-Approved Pet Enrichment &amp; Calming Gear</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.1] text-[#1B3320] sm:text-5xl">
              Turn Lonely Hours Into{' '}
              <span className="text-[#4A6B36]">Tail-Wagging Joy</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#556258] sm:text-lg">
              Pets spend 8+ hours waiting every day. PAWORA engineers non-toxic,
              food-grade chew toys, IQ slow feeders, and calming enrichment
              that banish anxiety and spark daily happiness.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <StoreLink
                to="/collections/all"
                className="btn-shine inline-flex items-center gap-2 rounded-xl bg-[#1B3320] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(27,51,32,0.2)] transition hover:bg-[#25462C] active:scale-[0.98]"
              >
                <span>Shop All Enrichment</span>
                <ArrowRight className="h-4 w-4 text-[#E5A93C]" aria-hidden="true" />
              </StoreLink>

              <StoreLink
                to={`/products/${flagshipProduct.handle}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[#1B3320]/20 bg-white px-5 py-3.5 text-sm font-bold text-[#1B3320] transition hover:border-[#1B3320] hover:bg-[#E4ECE0]/50"
              >
                <span>View #1 Best Seller</span>
              </StoreLink>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-[#556258]">
              <span className="inline-flex items-center gap-1.5 text-[#1B3320]">
                <span className="flex text-[#E5A93C]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                4.9 / 5 (18,400+ Happy Pets)
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4A6B36]" aria-hidden="true" />
                Free Shipping ₹999+
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#4A6B36]" aria-hidden="true" />
                30-Day Guarantee
              </span>
            </div>
          </div>

          <div
            style={{ animationDelay: '120ms' }}
            className="animate-fade-up min-w-0 lg:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#1B3320]/10 bg-[#E4ECE0] shadow-[0_20px_50px_rgba(27,51,32,0.12)]">
              <SafeImage
                src={flagshipProduct.featuredImage.url}
                fallbackSrc="/pawora-video-poster-3.jpg"
                alt="Happy dog enjoying PAWORA vet-approved enrichment toy"
                width={900}
                height={675}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/40 bg-white/92 p-3.5 shadow-lg backdrop-blur-md">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A6B36]">
                    Vet-Recommended Starter
                  </p>
                  <p className="truncate text-sm font-extrabold text-[#1B3320]">
                    {flagshipProduct.title}
                  </p>
                </div>
                <StoreLink
                  to={`/products/${flagshipProduct.handle}`}
                  className="shrink-0 rounded-xl bg-[#1B3320] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#25462C]"
                >
                  Shop Now
                </StoreLink>
              </div>
            </div>
          </div>
        </div>

        {/* Play Style Category Cards */}
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {PLAY_STYLES.map((style, idx) => {
              const Icon = style.icon;
              return (
                <RevealOnScroll key={style.id} delayMs={idx * 70}>
                  <StoreLink
                    to={style.href}
                    className="group flex h-full items-start gap-3.5 rounded-2xl border border-[#1B3320]/10 bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#4A6B36] hover:shadow-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E4ECE0] text-[#1B3320] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#1B3320] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A6B36]">
                        {style.badge}
                      </span>
                      <h2 className="text-sm font-extrabold text-[#1B3320]">
                        {style.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#556258]">
                        {style.subtitle}
                      </p>
                    </div>
                  </StoreLink>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flagship Product Spotlight (Full CRO PDP) */}
      <div className="border-t border-[#1B3320]/8 bg-white">
        <ProductDetailPage product={flagshipProduct} headingLevel="h2" />
      </div>

      {/* Full Enrichment Catalog Grid */}
      <ProductGrid
        products={STORE_PRODUCTS}
        activeProductId={flagshipProduct.id}
      />

      {/* Social Proof */}
      <ReviewsSection />
    </>
  );
}

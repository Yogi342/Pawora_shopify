import { CheckCircle2, Star } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface ReviewItem {
  readonly id: string;
  readonly author: string;
  readonly initials: string;
  readonly cityAndPet: string;
  readonly quote: string;
  readonly verifiedProduct: string;
}

const REVIEWS: readonly ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Aanya Kapoor',
    initials: 'AK',
    cityAndPet: 'Mumbai • Mom to Leo (Golden Retriever)',
    quote:
      'Leo usually destroys rubber toys in 15 minutes. The Power-Chew Bone in Wild Salmon kept him calmly occupied while I took 3 work calls—zero splintering after 2 months.',
    verifiedProduct: 'Power-Chew™ Dental Bone (Large)',
  },
  {
    id: 'rev-2',
    author: 'Rohan Malhotra',
    initials: 'RM',
    cityAndPet: 'Bengaluru • Dad to Maya (Indoor Persian)',
    quote:
      'SmartBite completely transformed Maya’s evening zoomies. She chases the organic catnip ball for 20 minutes and sleeps soundly through the night.',
    verifiedProduct: 'SmartBite™ Auto-Rolling Cat Ball',
  },
  {
    id: 'rev-3',
    author: 'Pooja Sharma',
    initials: 'PS',
    cityAndPet: 'Delhi • Mom to Bruno & Kiki',
    quote:
      'We grabbed the Buy 2 & Save 15% bundle on the IQ Tumbler and added the Salmon Training Bites inside the cart drawer. Best enrichment upgrade we have bought.',
    verifiedProduct: 'IQ Treat Tumbler Slow Feeder',
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-block rounded-full bg-[#E4ECE0] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1B3320]">
            4.9 / 5 Average • 18,400+ Happy Pets
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#1B3320] sm:text-3xl">
            Trusted by Pet Parents Across India
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {REVIEWS.map((review, idx) => (
            <RevealOnScroll key={review.id} delayMs={idx * 90} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#1B3320]/10 bg-[#F8F9F6] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div>
                <div
                  className="mb-3 flex items-center gap-0.5 text-[#E5A93C]"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#1C241D]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-[#1B3320]/10 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1B3320] text-xs font-bold text-white">
                    {review.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#1B3320]">
                      <span className="truncate">{review.author}</span>
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#4A6B36]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="truncate text-xs text-[#556258]">
                      {review.cityAndPet}
                    </p>
                  </div>
                </div>
                <p className="mt-2 text-[11px] font-semibold text-[#4A6B36]">
                  Verified: {review.verifiedProduct}
                </p>
              </div>
            </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

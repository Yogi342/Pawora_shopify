import { useState } from 'react';
import type { PetPlayStyle, ProductNode } from '../types/shopify';
import { ProductCard } from './ProductCard';
import { RevealOnScroll } from './RevealOnScroll';

interface ProductGridProps {
  readonly products: readonly ProductNode[];
  readonly activeProductId?: string;
}

type FilterStyle = 'all' | PetPlayStyle;

const FILTER_TABS: readonly { readonly id: FilterStyle; readonly label: string }[] = [
  { id: 'all', label: 'All Enrichment' },
  { id: 'chewer', label: 'Heavy Chewers' },
  { id: 'thinker', label: 'IQ & Slow Feeders' },
  { id: 'chaser', label: 'Active Chasers' },
  { id: 'sniffer', label: 'Nosework & Calming' },
];

export function ProductGrid({
  products,
  activeProductId,
}: ProductGridProps) {
  const [filter, setFilter] = useState<FilterStyle>('all');

  const filteredProducts =
    filter === 'all'
      ? products
      : products.filter((product) => product.playStyle === filter);

  return (
    <section
      id="catalog"
      className="border-t border-[#1B3320]/8 bg-[#F8F9F6] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#E4ECE0] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1B3320]">
              Shop by Play Style
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-[#1B3320] sm:text-3xl">
              Vet-Approved Enrichment Collection
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-[#556258]">
              Open any toy page to configure Size, Flavor, and Bundle savings,
              or Quick Add straight to your Play Box.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter products by play style"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    isSelected
                      ? 'bg-[#1B3320] text-white shadow-xs'
                      : 'border border-[#1B3320]/12 bg-white text-[#556258] hover:border-[#4A6B36] hover:text-[#1B3320]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product, idx) => (
            <RevealOnScroll key={product.id} delayMs={idx * 75} className="h-full">
              <ProductCard
                product={product}
                isActive={product.id === activeProductId}
              />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

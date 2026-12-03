import { useMemo, useState } from 'react';
import { StoreLink, useRouter } from '../context/RouterContext';
import { filterProductsByCategory } from '../data/products';
import { parseMoneyAmount } from '../utils/formatMoney';
import { parseProductMetafields, unwrapConnection } from '../utils/shopifyHelpers';
import { ProductCard } from './ProductCard';

interface CollectionPageProps {
  readonly category: string;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const CATEGORY_META: Readonly<
  Record<string, { readonly title: string; readonly subtitle: string }>
> = {
  all: {
    title: 'All Pet Enrichment Gear',
    subtitle:
      'Every vet-approved chew toy, IQ slow feeder, motion cat ball, and calming snuffle mat in our catalog.',
  },
  dogs: {
    title: 'Dog Enrichment & Chew Toys',
    subtitle:
      'Built from Shore 75A natural Hevea rubber and nosework textiles for heavy chewers and eager learners.',
  },
  cats: {
    title: 'Cat Hunter & Catnip Toys',
    subtitle:
      'Motion-activated chase balls, organic catnip teasers, and solo foraging puzzles for indoor cats.',
  },
  chewer: {
    title: 'Power Chewer Toys',
    subtitle:
      'Dental ridges and natural tree rubber engineered to absorb high jaw torque safely.',
  },
  thinker: {
    title: 'IQ Puzzles & Slow Feeders',
    subtitle:
      'Mental enrichment tumblers that slow gulping and reduce boredom.',
  },
  chaser: {
    title: 'Active Chase & Motion Toys',
    subtitle:
      'USB-C rechargeable motion toys that awaken healthy sprint-and-pounce instincts.',
  },
  sniffer: {
    title: 'Nosework & Calming Mats',
    subtitle:
      'Machine-washable fleece foraging gardens proven to calm nervous pets.',
  },
};

const COLLECTION_PILLS = [
  { slug: 'all', label: 'Shop All' },
  { slug: 'dogs', label: 'Dog Toys' },
  { slug: 'cats', label: 'Cat Toys' },
  { slug: 'chewer', label: 'Heavy Chewers' },
  { slug: 'thinker', label: 'IQ Puzzles' },
  { slug: 'chaser', label: 'Active Chasers' },
  { slug: 'sniffer', label: 'Snuffle Mats' },
] as const;

function parseSortOption(value: string): SortOption {
  if (
    value === 'featured' ||
    value === 'price-asc' ||
    value === 'price-desc' ||
    value === 'rating'
  ) {
    return value;
  }
  return 'featured';
}

export function CollectionPage({ category }: CollectionPageProps) {
  const { navigate } = useRouter();
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const normalizedKey = category.toLowerCase();
  const meta = CATEGORY_META[normalizedKey] ?? {
    title: `Collection: ${category}`,
    subtitle: 'Vet-approved canine and feline enrichment toys.',
  };

  const products = useMemo(() => {
    const base = [...filterProductsByCategory(normalizedKey)];

    if (sortBy === 'price-asc') {
      base.sort((a, b) => {
        const aVar = unwrapConnection(a.variants)[0];
        const bVar = unwrapConnection(b.variants)[0];
        return (
          (aVar ? parseMoneyAmount(aVar.price) : 0) -
          (bVar ? parseMoneyAmount(bVar.price) : 0)
        );
      });
    } else if (sortBy === 'price-desc') {
      base.sort((a, b) => {
        const aVar = unwrapConnection(a.variants)[0];
        const bVar = unwrapConnection(b.variants)[0];
        return (
          (bVar ? parseMoneyAmount(bVar.price) : 0) -
          (aVar ? parseMoneyAmount(aVar.price) : 0)
        );
      });
    } else if (sortBy === 'rating') {
      base.sort(
        (a, b) =>
          parseProductMetafields(b).rating - parseProductMetafields(a).rating,
      );
    }

    return base;
  }, [normalizedKey, sortBy]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs font-medium text-[#556258]"
      >
        <StoreLink to="/" className="hover:text-[#1B3320]">
          Home
        </StoreLink>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#1B3320]">{meta.title}</span>
      </nav>

      <div className="rounded-3xl border border-[#1B3320]/10 bg-[#F4F7F2] p-6 sm:p-8">
        <span className="inline-block rounded-full bg-[#E4ECE0] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1B3320]">
          {products.length} Vet-Approved Items
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-[#1B3320] sm:text-4xl">
          {meta.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#556258] sm:text-base">
          {meta.subtitle}
        </p>

        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#1B3320]/10 pt-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2">
            {COLLECTION_PILLS.map((pill) => {
              const isActive =
                normalizedKey === pill.slug ||
                (normalizedKey === '' && pill.slug === 'all');
              return (
                <button
                  key={pill.slug}
                  type="button"
                  onClick={() => navigate(`/collections/${pill.slug}`)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    isActive
                      ? 'bg-[#1B3320] text-white shadow-xs'
                      : 'border border-[#1B3320]/12 bg-white text-[#556258] hover:border-[#4A6B36] hover:text-[#1B3320]'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="collection-sort"
              className="text-xs font-semibold text-[#556258]"
            >
              Sort by:
            </label>
            <select
              id="collection-sort"
              value={sortBy}
              onChange={(e) => setSortBy(parseSortOption(e.target.value))}
              className="rounded-xl border border-[#1B3320]/15 bg-white px-3 py-2 text-xs font-bold text-[#1B3320] focus:border-[#1B3320] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#1B3320]/10 bg-[#F8F9F6] p-10 text-center">
          <h2 className="text-lg font-extrabold text-[#1B3320]">
            No products matched this collection
          </h2>
          <p className="mt-1 text-sm text-[#556258]">
            Explore our complete enrichment collection instead.
          </p>
          <StoreLink
            to="/collections/all"
            className="mt-4 inline-flex rounded-xl bg-[#1B3320] px-5 py-2.5 text-sm font-bold text-white"
          >
            View All Enrichment Gear
          </StoreLink>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} isActive={false} />
          ))}
        </div>
      )}
    </section>
  );
}

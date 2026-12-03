import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { StoreLink } from '../context/RouterContext';
import { STORE_PRODUCTS } from '../data/products';
import type { PurchaseOptionId, SubscriptionFrequency } from '../types/cart';
import type { ProductNode } from '../types/shopify';
import {
  calculateDiscountPercent,
  formatCurrency,
  parseMoneyAmount,
} from '../utils/formatMoney';
import {
  calculatePlanPrice,
  findVariantByOptions,
  getInitialSelectedOptions,
  parseProductMetafields,
  unwrapConnection,
} from '../utils/shopifyHelpers';
import { BundleSelector } from './BundleSelector';
import { ProductAccordions } from './ProductAccordions';
import { ProductCard } from './ProductCard';
import { ReviewsSection } from './ReviewsSection';
import { SafeImage } from './SafeImage';
import { StickyAddToCartBar } from './StickyAddToCartBar';
import { TrustStrip } from './TrustStrip';
import { VariantSwatches } from './VariantSwatches';

interface ProductDetailPageProps {
  readonly product: ProductNode;
  readonly showRelated?: boolean;
  readonly headingLevel?: 'h1' | 'h2';
}

export function ProductDetailPage({
  product,
  showRelated = false,
  headingLevel = 'h1',
}: ProductDetailPageProps) {
  const { addItem } = useCart();

  const variants = useMemo(
    () => unwrapConnection(product.variants),
    [product.variants],
  );
  const galleryImages = useMemo(
    () => unwrapConnection(product.images),
    [product.images],
  );
  const metafields = useMemo(() => parseProductMetafields(product), [product]);

  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >(() => getInitialSelectedOptions(product));
  const [selectedPlan, setSelectedPlan] = useState<PurchaseOptionId>('bundle2');
  const [subscriptionFrequency, setSubscriptionFrequency] =
    useState<SubscriptionFrequency>('30-days');
  const [quantityMultiplier, setQuantityMultiplier] = useState<number>(1);
  const [activeImageUrl, setActiveImageUrl] = useState<string>(
    product.featuredImage.url,
  );
  const [justAddedFeedback, setJustAddedFeedback] = useState<boolean>(false);

  const mainAtcRef = useRef<HTMLDivElement | null>(null);

  // Reset state cleanly when user switches to a different product in the catalog
  useEffect(() => {
    setSelectedOptions(getInitialSelectedOptions(product));
    setSelectedPlan('bundle2');
    setSubscriptionFrequency('30-days');
    setQuantityMultiplier(1);
    setActiveImageUrl(product.featuredImage.url);
    setJustAddedFeedback(false);
  }, [product]);

  const activeVariant = useMemo(
    () => findVariantByOptions(product, selectedOptions),
    [product, selectedOptions],
  );

  // Sync hero image when active variant has a distinct image
  useEffect(() => {
    if (activeVariant.image.url) {
      setActiveImageUrl(activeVariant.image.url);
    }
  }, [activeVariant]);

  const baseUnitAmount = parseMoneyAmount(activeVariant.price);
  const compareAtUnitAmount = activeVariant.compareAtPrice
    ? parseMoneyAmount(activeVariant.compareAtPrice)
    : null;
  const currencyCode = activeVariant.price.currencyCode;

  const planPricing = useMemo(
    () => calculatePlanPrice(baseUnitAmount, selectedPlan),
    [baseUnitAmount, selectedPlan],
  );

  const finalTotalAmount = planPricing.totalPrice * quantityMultiplier;
  const totalUnitsAdded = planPricing.unitCount * quantityMultiplier;
  const effectiveCompareTotal =
    (compareAtUnitAmount !== null && compareAtUnitAmount > planPricing.unitPrice
      ? compareAtUnitAmount
      : baseUnitAmount) * totalUnitsAdded;

  const retailDiscountPct = calculateDiscountPercent(
    baseUnitAmount,
    compareAtUnitAmount,
  );
  const HeadingTag = headingLevel;

  const handleSelectOption = (optionName: string, value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: value,
    }));
  };

  const handleAddToCart = () => {
    if (!activeVariant.availableForSale) return;

    addItem({
      productId: product.id,
      productHandle: product.handle,
      productTitle: product.title,
      variantId: activeVariant.id,
      variantTitle: activeVariant.title,
      selectedOptions: activeVariant.selectedOptions,
      baseUnitAmount,
      compareAtUnitAmount,
      currencyCode,
      quantity: totalUnitsAdded,
      purchaseOption: selectedPlan,
      subscriptionFrequency:
        selectedPlan === 'subscribe' ? subscriptionFrequency : undefined,
      image: activeVariant.image,
      openDrawerOnAdd: true,
    });

    setJustAddedFeedback(true);
    window.setTimeout(() => setJustAddedFeedback(false), 1600);
  };

  const planSummaryText =
    selectedPlan === 'bundle2'
      ? 'Buy 2 & Save 15%'
      : selectedPlan === 'subscribe'
        ? `Sub & Save 20% (${subscriptionFrequency})`
        : 'Standard Pack';

  return (
    <section
      id="pdp-showcase"
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12"
      aria-label="Featured Product Detail"
    >
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[#556258]"
      >
        <StoreLink to="/" className="hover:text-[#1B3320]">
          Home
        </StoreLink>
        <span aria-hidden="true">/</span>
        <StoreLink to="/collections/all" className="hover:text-[#1B3320]">
          {product.productType}
        </StoreLink>
        <span aria-hidden="true">/</span>
        <span className="truncate font-semibold text-[#1B3320]">
          {product.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Media Gallery */}
        <div className="min-w-0 lg:col-span-6">
          <div className="lg:sticky lg:top-24">
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#1B3320]/10 bg-[#F8F9F6] shadow-[0_12px_32px_rgba(27,51,32,0.07)]">
              <SafeImage
                src={activeImageUrl}
                alt={activeVariant.image.altText || product.title}
                width={900}
                height={900}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />

              {/* Floating Vet-Approved Badge */}
              <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-xs font-bold text-[#1B3320] shadow-sm backdrop-blur-sm">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-[#4A6B36]"
                  aria-hidden="true"
                />
                <span>Vet-Approved &amp; Non-Toxic</span>
              </div>

              {product.badge && (
                <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-[#1B3320] px-3 py-1.5 text-xs font-bold text-[#E5A93C] shadow-sm">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>{product.badge}</span>
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
                {galleryImages.map((img) => {
                  const isActive = activeImageUrl === img.url;
                  return (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => setActiveImageUrl(img.url)}
                      aria-label={`View image: ${img.altText}`}
                      className={`aspect-square cursor-pointer overflow-hidden rounded-xl border-2 bg-[#F8F9F6] transition ${
                        isActive
                          ? 'border-[#1B3320] ring-2 ring-[#1B3320]/15'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <SafeImage
                        src={img.url}
                        alt={img.altText}
                        width={img.width}
                        height={img.height}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: High-Converting Buy Box */}
        <div className="min-w-0 space-y-5 lg:col-span-6">
          {/* Status + Rating */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4ECE0] px-3 py-1 text-xs font-bold text-[#1B3320]">
              <span className="relative flex h-2 w-2">
                {activeVariant.availableForSale && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4A6B36] opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4A6B36]" />
              </span>
              {activeVariant.availableForSale
                ? `In Stock (${activeVariant.quantityAvailable} left)`
                : 'Temporarily Sold Out'}
            </span>

            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1C241D]">
              <div className="flex items-center text-[#E5A93C]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-bold text-[#1B3320]">
                {metafields.rating.toFixed(1)}
              </span>
              <a
                href="#reviews"
                className="text-[#556258] underline-offset-2 hover:underline"
              >
                ({metafields.reviewCount} reviews)
              </a>
            </div>
          </div>

          {/* Title & Subtitle */}
          <div>
            <HeadingTag className="text-2xl font-extrabold leading-tight text-[#1B3320] sm:text-3xl">
              {product.title}
            </HeadingTag>
            <p className="mt-1.5 text-sm leading-relaxed text-[#556258] sm:text-base">
              {product.subtitle}
            </p>
          </div>

          {/* Live Price Display */}
          <div className="flex flex-wrap items-baseline gap-2.5 rounded-xl bg-[#F8F9F6] px-4 py-3">
            <span className="text-2xl font-extrabold text-[#1B3320] sm:text-3xl">
              {formatCurrency(finalTotalAmount, currencyCode)}
            </span>
            {effectiveCompareTotal > finalTotalAmount && (
              <span className="text-base font-medium text-[#556258] line-through">
                {formatCurrency(effectiveCompareTotal, currencyCode)}
              </span>
            )}
            {(retailDiscountPct > 0 || planPricing.discountRate > 0) && (
              <span className="rounded-full bg-[#E07A5F]/15 px-2.5 py-0.5 text-xs font-extrabold text-[#c45538]">
                {planPricing.discountRate > 0
                  ? `Extra ${Math.round(planPricing.discountRate * 100)}% Off`
                  : `Save ${retailDiscountPct}%`}
              </span>
            )}
            <span className="ml-auto text-xs font-semibold text-[#556258]">
              {totalUnitsAdded > 1
                ? `${totalUnitsAdded} units • ${formatCurrency(planPricing.unitPrice, currencyCode)}/ea`
                : (activeVariant.weightLabel ?? '')}
            </span>
          </div>

          {/* Quick Benefit Bullets */}
          {metafields.benefits.length > 0 && (
            <ul className="space-y-1.5">
              {metafields.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2 text-xs font-medium text-[#1C241D] sm:text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#4A6B36]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Variant Swatches (Size & Flavor) */}
          <VariantSwatches
            options={product.options}
            variants={variants}
            selectedOptions={selectedOptions}
            onSelectOption={handleSelectOption}
          />

          {/* Purchase / Bundle Selector */}
          <BundleSelector
            baseUnitAmount={baseUnitAmount}
            currencyCode={currencyCode}
            selectedPlan={selectedPlan}
            subscriptionFrequency={subscriptionFrequency}
            onSelectPlan={setSelectedPlan}
            onChangeFrequency={setSubscriptionFrequency}
          />

          {/* Main Add to Cart Row (Observed for Mobile Sticky Bar) */}
          <div ref={mainAtcRef} className="flex items-stretch gap-3 pt-1">
            <div className="inline-flex items-center rounded-xl border border-[#1B3320]/15 bg-[#F8F9F6] px-1">
              <button
                type="button"
                onClick={() =>
                  setQuantityMultiplier((prev) => Math.max(1, prev - 1))
                }
                className="flex h-11 w-9 cursor-pointer items-center justify-center text-[#1B3320] transition hover:text-[#4A6B36]"
                aria-label="Decrease set quantity"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="min-w-[28px] text-center text-sm font-extrabold text-[#1B3320]">
                {quantityMultiplier}
              </span>
              <button
                type="button"
                onClick={() =>
                  setQuantityMultiplier((prev) => Math.min(10, prev + 1))
                }
                className="flex h-11 w-9 cursor-pointer items-center justify-center text-[#1B3320] transition hover:text-[#4A6B36]"
                aria-label="Increase set quantity"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              disabled={!activeVariant.availableForSale}
              onClick={handleAddToCart}
              className="btn-shine flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B3320] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(27,51,32,0.22)] transition hover:bg-[#25462C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
            >
              <ShoppingBag
                className="h-4 w-4 text-[#E5A93C]"
                aria-hidden="true"
              />
              <span>
                {!activeVariant.availableForSale
                  ? 'Sold Out — Try Another Size/Flavor'
                  : justAddedFeedback
                    ? 'Added to Play Box ✓'
                    : `Add to Cart • ${formatCurrency(finalTotalAmount, currencyCode)}`}
              </span>
            </button>
          </div>

          {/* Compact Trust Strip */}
          <TrustStrip />

          {/* Clean Collapsible Accordions */}
          <ProductAccordions metafields={metafields} />
        </div>
      </div>

      {/* Related Products & Reviews (Shown on standalone Product Pages) */}
      {showRelated && (
        <>
          <div className="mt-16 border-t border-[#1B3320]/10 pt-10">
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-xl font-extrabold text-[#1B3320] sm:text-2xl">
                Pair With Other Enrichment Favorites
              </h2>
              <StoreLink
                to="/collections/all"
                className="text-xs font-bold text-[#4A6B36] hover:text-[#1B3320]"
              >
                View All &rarr;
              </StoreLink>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {STORE_PRODUCTS.filter((p) => p.id !== product.id)
                .slice(0, 3)
                .map((related) => (
                  <ProductCard
                    key={related.id}
                    product={related}
                    isActive={false}
                  />
                ))}
            </div>
          </div>

          <div className="mt-12 border-t border-[#1B3320]/10">
            <ReviewsSection />
          </div>
        </>
      )}

      {/* Mobile Sticky Add-to-Cart Bar */}
      <StickyAddToCartBar
        targetRef={mainAtcRef}
        productTitle={product.title}
        variantTitle={activeVariant.title}
        planSummary={planSummaryText}
        priceAmount={finalTotalAmount}
        currencyCode={currencyCode}
        availableForSale={activeVariant.availableForSale}
        onAddToCart={handleAddToCart}
      />
    </section>
  );
}

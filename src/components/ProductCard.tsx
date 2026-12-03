import { Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { StoreLink } from '../context/RouterContext';
import type { ProductNode } from '../types/shopify';
import {
  calculateDiscountPercent,
  formatMoneyV2,
  parseMoneyAmount,
} from '../utils/formatMoney';
import { parseProductMetafields, unwrapConnection } from '../utils/shopifyHelpers';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  readonly product: ProductNode;
  readonly isActive: boolean;
}

export function ProductCard({ product, isActive }: ProductCardProps) {
  const { addItem } = useCart();
  const variants = unwrapConnection(product.variants);
  const defaultVariant =
    variants.find((variant) => variant.availableForSale) ?? variants[0];
  const metafields = parseProductMetafields(product);

  if (!defaultVariant) return null;

  const baseAmount = parseMoneyAmount(defaultVariant.price);
  const compareAtAmount = defaultVariant.compareAtPrice
    ? parseMoneyAmount(defaultVariant.compareAtPrice)
    : null;
  const discountPct = calculateDiscountPercent(baseAmount, compareAtAmount);
  const productUrl = `/products/${product.handle}`;

  const handleQuickAdd = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    addItem({
      productId: product.id,
      productHandle: product.handle,
      productTitle: product.title,
      variantId: defaultVariant.id,
      variantTitle: defaultVariant.title,
      selectedOptions: defaultVariant.selectedOptions,
      baseUnitAmount: baseAmount,
      compareAtUnitAmount: compareAtAmount,
      currencyCode: defaultVariant.price.currencyCode,
      quantity: 1,
      purchaseOption: 'single',
      image: defaultVariant.image,
      openDrawerOnAdd: true,
    });
  };

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(27,51,32,0.1)] ${
        isActive
          ? 'border-[#1B3320] ring-2 ring-[#1B3320]/15'
          : 'border-[#1B3320]/10'
      }`}
    >
      <StoreLink
        to={productUrl}
        className="relative aspect-square w-full overflow-hidden bg-[#F8F9F6] text-left"
        aria-label={`View ${product.title}`}
      >
        <SafeImage
          src={product.featuredImage.url}
          alt={product.featuredImage.altText}
          width={product.featuredImage.width}
          height={product.featuredImage.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-[#1B3320] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#E5A93C]">
              {product.badge}
            </span>
          )}
          {discountPct > 0 && (
            <span className="rounded-full bg-[#E4ECE0] px-2.5 py-1 text-[10px] font-bold text-[#1B3320]">
              -{discountPct}%
            </span>
          )}
        </div>
      </StoreLink>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-bold text-[#1B3320]">
            <Star
              className="h-3.5 w-3.5 fill-[#E5A93C] text-[#E5A93C]"
              aria-hidden="true"
            />
            {metafields.rating.toFixed(1)}
            <span className="font-medium text-[#556258]">
              ({metafields.reviewCount})
            </span>
          </span>
          <span className="rounded-full bg-[#F4F7F2] px-2 py-0.5 text-[11px] font-semibold text-[#4A6B36]">
            {product.petAudience}
          </span>
        </div>

        <StoreLink to={productUrl} className="text-left">
          <h3 className="line-clamp-2 text-sm font-extrabold text-[#1B3320] transition group-hover:text-[#4A6B36] sm:text-base">
            {product.title}
          </h3>
        </StoreLink>

        <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-[#556258]">
          {product.subtitle}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#1B3320]/8 pt-3">
          <div>
            <span className="text-base font-extrabold text-[#1B3320]">
              {formatMoneyV2(defaultVariant.price)}
            </span>
            {defaultVariant.compareAtPrice && (
              <span className="ml-1.5 text-xs text-[#556258] line-through">
                {formatMoneyV2(defaultVariant.compareAtPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#E4ECE0] px-3 py-2 text-xs font-bold text-[#1B3320] transition hover:bg-[#1B3320] hover:text-white active:scale-95"
            aria-label={`Quick add ${product.title} to cart`}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

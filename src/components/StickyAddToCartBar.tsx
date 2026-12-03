import { useEffect, useState, type RefObject } from 'react';
import { ShoppingBag } from 'lucide-react';
import type { CurrencyCode } from '../types/shopify';
import { formatCurrency } from '../utils/formatMoney';

interface StickyAddToCartBarProps {
  readonly targetRef: RefObject<HTMLDivElement | null>;
  readonly productTitle: string;
  readonly variantTitle: string;
  readonly planSummary: string;
  readonly priceAmount: number;
  readonly currencyCode: CurrencyCode;
  readonly availableForSale: boolean;
  readonly onAddToCart: () => void;
}

export function StickyAddToCartBar({
  targetRef,
  productTitle,
  variantTitle,
  planSummary,
  priceAmount,
  currencyCode,
  availableForSale,
  onAddToCart,
}: StickyAddToCartBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(false);
    const targetElement = targetRef.current;
    if (!targetElement) return;

    const updateFromBounds = () => {
      const rect = targetElement.getBoundingClientRect();
      setIsVisible(rect.bottom < 0);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const scrolledPast =
          !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        setIsVisible(scrolledPast);
      },
      {
        root: null,
        threshold: 0,
      },
    );

    observer.observe(targetElement);
    window.addEventListener('scroll', updateFromBounds, { passive: true });
    updateFromBounds();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateFromBounds);
    };
  }, [targetRef, productTitle]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#1B3320]/12 bg-white/95 px-4 py-3 shadow-[0_-10px_30px_rgba(27,51,32,0.12)] backdrop-blur-md transition-all duration-300 md:hidden ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0'
      }`}
      aria-hidden={!isVisible}
    >
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-extrabold text-[#1B3320]">
            {productTitle}
          </p>
          <p className="truncate text-[11px] font-medium text-[#556258]">
            {variantTitle} • {planSummary}
          </p>
        </div>

        <button
          type="button"
          disabled={!availableForSale}
          onClick={onAddToCart}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#1B3320] px-4 py-2.5 text-xs font-bold text-white shadow-md transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ShoppingBag className="h-3.5 w-3.5 text-[#E5A93C]" aria-hidden="true" />
          <span>
            {availableForSale
              ? `Add • ${formatCurrency(priceAmount, currencyCode)}`
              : 'Sold Out'}
          </span>
        </button>
      </div>
    </div>
  );
}

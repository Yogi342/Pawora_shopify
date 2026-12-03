import { Check, Plus, Sparkles } from 'lucide-react';
import type { CartUpsellItem } from '../types/cart';
import { formatMoneyV2 } from '../utils/formatMoney';
import { SafeImage } from './SafeImage';

interface CartUpsellCardProps {
  readonly upsell: CartUpsellItem;
  readonly isAdded: boolean;
  readonly onAdd: (upsell: CartUpsellItem) => void;
}

export function CartUpsellCard({
  upsell,
  isAdded,
  onAdd,
}: CartUpsellCardProps) {
  return (
    <div className="rounded-xl border border-[#1B3320]/12 bg-[#F4F7F2] p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#4A6B36]">
          <Sparkles className="h-3 w-3 text-[#E5A93C]" aria-hidden="true" />
          Complete Your Pet&apos;s Play Box
        </span>
        <span className="rounded-full bg-[#E4ECE0] px-2 py-0.5 text-[10px] font-semibold text-[#1B3320]">
          {upsell.badge}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="aspect-square h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-[#1B3320]/10 bg-white">
          <SafeImage
            src={upsell.image.url}
            alt={upsell.image.altText}
            width={upsell.image.width}
            height={upsell.image.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-[#1B3320]">
            {upsell.title}
          </p>
          <p className="truncate text-xs text-[#556258]">{upsell.subtitle}</p>
          <div className="mt-1 flex items-center gap-1.5">
            <span className="text-sm font-extrabold text-[#1B3320]">
              {formatMoneyV2(upsell.price)}
            </span>
            <span className="text-xs text-[#556258] line-through">
              {formatMoneyV2(upsell.compareAtPrice)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onAdd(upsell)}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold transition-all active:scale-95 ${
            isAdded
              ? 'border border-[#4A6B36]/30 bg-[#E4ECE0] text-[#1B3320] hover:bg-[#d5e3cf]'
              : 'bg-[#1B3320] text-white shadow-sm hover:bg-[#25462C]'
          }`}
          aria-label={`Add ${upsell.title} to cart`}
        >
          {isAdded ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#4A6B36]" aria-hidden="true" />
              <span>Add +1</span>
            </>
          ) : (
            <>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

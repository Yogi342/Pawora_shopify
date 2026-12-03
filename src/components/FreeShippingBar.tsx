import { CheckCircle2, Sparkles, Truck } from 'lucide-react';
import type { CurrencyCode } from '../types/shopify';
import { formatCurrency } from '../utils/formatMoney';

interface FreeShippingBarProps {
  readonly amountRemaining: number;
  readonly progressPct: number;
  readonly hasFreeShipping: boolean;
  readonly threshold: number;
  readonly currencyCode: CurrencyCode;
}

export function FreeShippingBar({
  amountRemaining,
  progressPct,
  hasFreeShipping,
  threshold,
  currencyCode,
}: FreeShippingBarProps) {
  return (
    <div
      className={`rounded-xl border px-4 py-3 transition-colors duration-300 ${
        hasFreeShipping
          ? 'animate-celebrate-pop border-[#4A6B36]/30 bg-[#E4ECE0]/70'
          : 'border-[#1B3320]/10 bg-[#F8F9F6]'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-medium sm:text-sm">
        {hasFreeShipping ? (
          <div className="flex items-center gap-2 font-semibold text-[#1B3320]">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1B3320] text-[#E5A93C]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>
              Congrats! You&apos;ve unlocked{' '}
              <strong className="font-bold text-[#4A6B36]">
                FREE Tracked Shipping
              </strong>{' '}
              🎉
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-[#1C241D]">
            <Truck
              className="h-4 w-4 shrink-0 text-[#4A6B36]"
              aria-hidden="true"
            />
            <span>
              Add{' '}
              <strong className="font-bold text-[#1B3320]">
                {formatCurrency(amountRemaining, currencyCode)}
              </strong>{' '}
              more for <strong className="font-semibold">FREE Shipping</strong>
            </span>
          </div>
        )}

        {hasFreeShipping ? (
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-[#4A6B36]"
            aria-hidden="true"
          />
        ) : (
          <span className="shrink-0 text-[11px] font-semibold text-[#556258]">
            {formatCurrency(threshold, currencyCode)} goal
          </span>
        )}
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full bg-[#1B3320]/10"
        aria-hidden="true"
      >
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            hasFreeShipping
              ? 'bg-gradient-to-r from-[#4A6B36] via-[#1B3320] to-[#E5A93C]'
              : 'bg-gradient-to-r from-[#8A9E75] to-[#4A6B36]'
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  );
}

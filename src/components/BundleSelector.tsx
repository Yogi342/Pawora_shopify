import { Check, RefreshCw } from 'lucide-react';
import { PURCHASE_PLAN_OPTIONS } from '../data/products';
import type { PurchaseOptionId, SubscriptionFrequency } from '../types/cart';
import type { CurrencyCode } from '../types/shopify';
import { formatCurrency } from '../utils/formatMoney';
import { calculatePlanPrice } from '../utils/shopifyHelpers';

interface BundleSelectorProps {
  readonly baseUnitAmount: number;
  readonly currencyCode: CurrencyCode;
  readonly selectedPlan: PurchaseOptionId;
  readonly subscriptionFrequency: SubscriptionFrequency;
  readonly onSelectPlan: (plan: PurchaseOptionId) => void;
  readonly onChangeFrequency: (freq: SubscriptionFrequency) => void;
}

export function BundleSelector({
  baseUnitAmount,
  currencyCode,
  selectedPlan,
  subscriptionFrequency,
  onSelectPlan,
  onChangeFrequency,
}: BundleSelectorProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-[#1B3320]">
          Select Bundle &amp; Save
        </span>
        <span className="text-xs font-semibold text-[#4A6B36]">
          Instant cart discount applied
        </span>
      </div>

      <div
        className="space-y-2.5"
        role="radiogroup"
        aria-label="Purchase options"
      >
        {PURCHASE_PLAN_OPTIONS.map((plan) => {
          const isSelected = selectedPlan === plan.id;
          const pricing = calculatePlanPrice(baseUnitAmount, plan.id);

          return (
            <div
              key={plan.id}
              onClick={() => onSelectPlan(plan.id)}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPlan(plan.id);
                }
              }}
              className={`relative cursor-pointer rounded-xl border p-3.5 transition-all ${
                isSelected
                  ? 'border-[#1B3320] bg-[#F4F7F2] shadow-sm ring-2 ring-[#1B3320]/15'
                  : 'border-[#1B3320]/14 bg-white hover:border-[#4A6B36]/60'
              }`}
            >
              {plan.badge && (
                <span
                  className={`absolute -top-2.5 right-3 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-xs ${
                    plan.id === 'bundle2'
                      ? 'bg-[#E5A93C] text-[#122215]'
                      : 'bg-[#1B3320] text-white'
                  }`}
                >
                  {plan.badge}
                </span>
              )}

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? 'border-[#1B3320] bg-[#1B3320] text-white'
                        : 'border-[#1B3320]/30 bg-white'
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>

                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-bold text-[#1B3320]">
                        {plan.label}
                      </span>
                      {pricing.savingsAmount > 0 && (
                        <span className="rounded-md bg-[#E4ECE0] px-1.5 py-0.5 text-[11px] font-bold text-[#4A6B36]">
                          Save {formatCurrency(pricing.savingsAmount, currencyCode)}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#556258]">
                      {plan.sublabel}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className="text-sm font-extrabold text-[#1B3320] sm:text-base">
                    {formatCurrency(pricing.totalPrice, currencyCode)}
                  </div>
                  {pricing.compareTotal > pricing.totalPrice && (
                    <div className="text-xs text-[#556258] line-through">
                      {formatCurrency(pricing.compareTotal, currencyCode)}
                    </div>
                  )}
                  {plan.unitCount > 1 && (
                    <div className="text-[11px] font-semibold text-[#4A6B36]">
                      {formatCurrency(pricing.unitPrice, currencyCode)} / ea
                    </div>
                  )}
                </div>
              </div>

              {plan.id === 'subscribe' && isSelected && (
                <div
                  className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#1B3320]/10 pt-2.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B3320]">
                    <RefreshCw
                      className="h-3.5 w-3.5 text-[#4A6B36]"
                      aria-hidden="true"
                    />
                    Delivery Cadence
                  </span>

                  <div className="inline-flex rounded-lg border border-[#1B3320]/15 bg-white p-0.5">
                    {(['30-days', '60-days'] as const).map((freq) => (
                      <button
                        key={freq}
                        type="button"
                        onClick={() => onChangeFrequency(freq)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-bold transition ${
                          subscriptionFrequency === freq
                            ? 'bg-[#1B3320] text-white'
                            : 'text-[#556258] hover:text-[#1B3320]'
                        }`}
                      >
                        {freq === '30-days' ? 'Every 30 Days' : 'Every 60 Days'}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

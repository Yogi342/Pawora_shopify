import { useState } from 'react';
import { ChevronDown, Info, Leaf, Truck } from 'lucide-react';
import type { ParsedProductMetafields } from '../types/shopify';

interface ProductAccordionsProps {
  readonly metafields: ParsedProductMetafields;
}

type AccordionKey = 'details' | 'ingredients' | 'shipping';

export function ProductAccordions({ metafields }: ProductAccordionsProps) {
  const [openKey, setOpenKey] = useState<AccordionKey | null>('details');

  const toggle = (key: AccordionKey) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <div className="divide-y divide-[#1B3320]/10 rounded-xl border border-[#1B3320]/12 bg-white">
      {/* 1. Details */}
      <div>
        <button
          type="button"
          onClick={() => toggle('details')}
          aria-expanded={openKey === 'details'}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#F8F9F6]"
        >
          <span className="flex items-center gap-2.5 text-sm font-bold text-[#1B3320]">
            <Info className="h-4 w-4 text-[#4A6B36]" aria-hidden="true" />
            Details &amp; Engineering Specs
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#556258] transition-transform duration-200 ${
              openKey === 'details' ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <div
          className={`grid transition-all duration-300 ease-out ${
            openKey === 'details'
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-3 px-4 pb-4 text-sm leading-relaxed text-[#556258]">
              <p>{metafields.detailsCopy}</p>
              {metafields.specs.length > 0 && (
                <dl className="grid grid-cols-1 gap-2 rounded-lg bg-[#F8F9F6] p-3 sm:grid-cols-2">
                  {metafields.specs.map((spec) => (
                    <div key={spec.label}>
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-[#556258]">
                        {spec.label}
                      </dt>
                      <dd className="text-xs font-bold text-[#1B3320]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Ingredients & Materials */}
      <div>
        <button
          type="button"
          onClick={() => toggle('ingredients')}
          aria-expanded={openKey === 'ingredients'}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#F8F9F6]"
        >
          <span className="flex items-center gap-2.5 text-sm font-bold text-[#1B3320]">
            <Leaf className="h-4 w-4 text-[#4A6B36]" aria-hidden="true" />
            Ingredients &amp; Pet-Safe Materials
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#556258] transition-transform duration-200 ${
              openKey === 'ingredients' ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <div
          className={`grid transition-all duration-300 ease-out ${
            openKey === 'ingredients'
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-2.5 px-4 pb-4 text-sm leading-relaxed text-[#556258]">
              <p>{metafields.ingredientsCopy}</p>
              {metafields.ingredientsHighlights.length > 0 && (
                <ul className="space-y-1.5 text-xs font-medium text-[#1C241D]">
                  {metafields.ingredientsHighlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4A6B36]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Shipping & Guarantee */}
      <div>
        <button
          type="button"
          onClick={() => toggle('shipping')}
          aria-expanded={openKey === 'shipping'}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#F8F9F6]"
        >
          <span className="flex items-center gap-2.5 text-sm font-bold text-[#1B3320]">
            <Truck className="h-4 w-4 text-[#4A6B36]" aria-hidden="true" />
            Shipping &amp; 30-Day Guarantee
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[#556258] transition-transform duration-200 ${
              openKey === 'shipping' ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <div
          className={`grid transition-all duration-300 ease-out ${
            openKey === 'shipping'
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-2 px-4 pb-4 text-sm leading-relaxed text-[#556258]">
              <p>{metafields.shippingCopy}</p>
              <p className="rounded-lg bg-[#E4ECE0]/60 px-3 py-2 text-xs font-semibold text-[#1B3320]">
                {metafields.guaranteeCopy}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

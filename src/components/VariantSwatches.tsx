import type { ProductOption, ProductVariant } from '../types/shopify';

interface VariantSwatchesProps {
  readonly options: readonly ProductOption[];
  readonly variants: readonly ProductVariant[];
  readonly selectedOptions: Readonly<Record<string, string>>;
  readonly onSelectOption: (optionName: string, value: string) => void;
}

const FLAVOR_COLOR_MAP: Readonly<Record<string, string>> = {
  'Wild Salmon': '#E07A5F',
  'Peanut Butter': '#C88D48',
  'Fresh Mint': '#4A6B36',
  'Organic Catnip': '#6E8F4E',
  'Silvervine Blend': '#8A9E75',
  'Starter Kibble Pack': '#B88958',
  'Freeze-Dried Salmon Pack': '#E07A5F',
  'Forest Sage': '#4A6B36',
  'Terracotta Meadow': '#E07A5F',
};

export function VariantSwatches({
  options,
  variants,
  selectedOptions,
  onSelectOption,
}: VariantSwatchesProps) {
  const isValueAvailable = (optionName: string, value: string): boolean => {
    const candidateOptions: Record<string, string> = {
      ...selectedOptions,
      [optionName]: value,
    };

    const matchingVariant = variants.find((variant) =>
      variant.selectedOptions.every(
        (opt) => candidateOptions[opt.name] === opt.value,
      ),
    );
    return matchingVariant ? matchingVariant.availableForSale : true;
  };

  return (
    <div className="space-y-4">
      {options.map((option) => {
        const activeValue = selectedOptions[option.name] ?? option.values[0] ?? '';

        return (
          <div key={option.id}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="font-semibold text-[#1C241D]">
                {option.name}:{' '}
                <span className="font-bold text-[#1B3320]">{activeValue}</span>
              </span>
              {option.name === 'Size' && (
                <span className="text-xs font-medium text-[#4A6B36]">
                  Vet sizing guide inside Details
                </span>
              )}
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label={option.name}
            >
              {option.values.map((value) => {
                const isSelected = activeValue === value;
                const available = isValueAvailable(option.name, value);
                const swatchColor = FLAVOR_COLOR_MAP[value];

                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => onSelectOption(option.name, value)}
                    className={`relative inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                      isSelected
                        ? 'border-[#1B3320] bg-[#1B3320] text-white shadow-sm ring-2 ring-[#1B3320]/20'
                        : available
                          ? 'border-[#1B3320]/15 bg-white text-[#1C241D] hover:border-[#4A6B36] hover:bg-[#F4F7F2]'
                          : 'border-dashed border-[#1B3320]/20 bg-[#F8F9F6] text-[#556258] opacity-70 hover:border-[#1B3320]/35'
                    }`}
                  >
                    {swatchColor && (
                      <span
                        className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                          isSelected ? 'border-white/70' : 'border-black/15'
                        }`}
                        style={{ backgroundColor: swatchColor }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{value}</span>
                    {!available && (
                      <span className="text-[10px] font-semibold uppercase tracking-wide opacity-80">
                        (Out)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

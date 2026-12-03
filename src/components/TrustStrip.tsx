import { RotateCcw, ShieldCheck, Truck } from 'lucide-react';

export function TrustStrip() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: 'Vet-Approved',
      subtitle: 'Non-toxic & BPA-free',
    },
    {
      icon: Truck,
      title: 'Fast Tracked Shipping',
      subtitle: 'Free above ₹999',
    },
    {
      icon: RotateCcw,
      title: '30-Day Guarantee',
      subtitle: 'Happy Tail promise',
    },
  ] as const;

  return (
    <div
      className="grid grid-cols-3 gap-2 rounded-xl border border-[#1B3320]/10 bg-[#F8F9F6] p-3"
      aria-label="Store guarantees"
    >
      {pillars.map((pillar) => {
        const Icon = pillar.icon;
        return (
          <div
            key={pillar.title}
            className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-2.5 sm:text-left"
          >
            <div className="mb-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E4ECE0] text-[#1B3320] sm:mb-0">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-bold leading-tight text-[#1B3320] sm:text-xs">
                {pillar.title}
              </div>
              <div className="mt-0.5 hidden text-[11px] text-[#556258] sm:block">
                {pillar.subtitle}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

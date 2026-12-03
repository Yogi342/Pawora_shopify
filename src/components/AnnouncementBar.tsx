const MESSAGES = [
  'FREE Express Tracked Shipping on orders ₹999+',
  '100% Vet-Approved, BPA-Free & Natural Hevea Rubber',
  '30-Day Happy Tail Guarantee • Free Size Swaps',
  'Subscribe & Save 20% or Bundle 2 & Save 15%',
] as const;

export function AnnouncementBar() {
  return (
    <div
      id="top"
      className="overflow-hidden bg-[#1B3320] py-2 text-xs font-semibold tracking-wide text-white"
    >
      <div className="animate-pawora-marquee">
        {[...MESSAGES, ...MESSAGES].map((message, index) => (
          <span
            key={`${message}-${index}`}
            className="inline-flex shrink-0 items-center gap-4 px-5"
          >
            <span>{message}</span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#E5A93C]"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

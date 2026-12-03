import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { StoreLink, useRouter } from '../context/RouterContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/collections/all', label: 'Shop All' },
  { to: '/collections/dogs', label: 'Dog Toys' },
  { to: '/collections/cats', label: 'Cat Toys' },
  { to: '/pages/science', label: 'Vet Science' },
  { to: '/pages/contact', label: 'Track & Contact' },
] as const;

export function Header() {
  const { totalQuantity, openCart } = useCart();
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[#1B3320]/10 bg-white/94 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#1B3320] transition hover:bg-[#F4F7F2] md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <StoreLink
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex shrink-0 items-center focus:outline-none"
            aria-label="PAWORA Home"
          >
            <img
              src="/pawora-brand-logo.png"
              alt="PAWORA"
              width={144}
              height={32}
              loading="eager"
              decoding="async"
              className="h-7 w-auto object-contain mix-blend-multiply sm:h-9"
            />
          </StoreLink>
        </div>

        <nav
          className="hidden items-center gap-6 text-sm font-semibold text-[#1C241D] md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.to === '/'
                ? pathname === '/' || pathname === '/index.html'
                : pathname.startsWith(link.to);
            return (
              <StoreLink
                key={link.to}
                to={link.to}
                className={`transition ${
                  isActive
                    ? 'font-bold text-[#1B3320] underline decoration-[#E5A93C] decoration-2 underline-offset-8'
                    : 'text-[#556258] hover:text-[#1B3320]'
                }`}
              >
                {link.label}
              </StoreLink>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            openCart();
          }}
          className="relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1B3320]/15 bg-[#F8F9F6] px-3.5 py-2 text-xs font-bold text-[#1B3320] transition hover:border-[#1B3320] hover:bg-[#E4ECE0] sm:text-sm"
          aria-label={`Open shopping cart with ${totalQuantity} items`}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span className="hidden sm:inline">Play Box</span>
          <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1B3320] px-1.5 text-[11px] font-extrabold text-white">
            {totalQuantity}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#1B3320]/10 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.to === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.to);
              return (
                <StoreLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-bold transition ${
                    isActive
                      ? 'bg-[#E4ECE0] text-[#1B3320]'
                      : 'text-[#1C241D] hover:bg-[#F8F9F6]'
                  }`}
                >
                  {link.label}
                </StoreLink>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

import { useState } from 'react';
import { LogIn, Menu, ShoppingBag, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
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
  const { user, isAuthenticated, openAuthModal } = useAuth();
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const firstName = user?.fullName.split(' ')[0] ?? 'Account';

  return (
    <header className="sticky top-0 z-30 border-b border-[#1B3320]/10 bg-white/94 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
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
              className="h-7 w-auto object-contain mix-blend-multiply transition-transform duration-200 hover:scale-[1.02] sm:h-9"
            />
          </StoreLink>
        </div>

        <nav
          className="hidden items-center gap-5 text-sm font-semibold text-[#1C241D] lg:gap-6 md:flex"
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

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <StoreLink
              to="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#4A6B36]/25 bg-[#E4ECE0]/70 px-3 py-2 text-xs font-bold text-[#1B3320] transition hover:bg-[#E4ECE0]"
              aria-label="Open member account"
            >
              <User className="h-3.5 w-3.5 text-[#4A6B36]" aria-hidden="true" />
              <span className="hidden sm:inline">Hi, {firstName}</span>
            </StoreLink>
          ) : (
            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-2 text-xs font-bold text-[#1B3320] transition hover:bg-[#F4F7F2]"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('signup')}
                className="cursor-pointer rounded-full bg-[#E4ECE0] px-3 py-2 text-xs font-bold text-[#1B3320] transition hover:bg-[#1B3320] hover:text-white"
              >
                Sign Up
              </button>
            </div>
          )}

          {!isAuthenticated && (
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1B3320]/15 bg-[#F8F9F6] text-[#1B3320] transition hover:bg-[#E4ECE0] sm:hidden"
              aria-label="Sign in or create account"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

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
            <span
              key={totalQuantity}
              className="animate-badge-pop flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#1B3320] px-1.5 text-[11px] font-extrabold text-white"
            >
              {totalQuantity}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="animate-fade-in border-t border-[#1B3320]/10 bg-white px-4 py-3 md:hidden"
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

            <div className="mt-2 border-t border-[#1B3320]/10 pt-2">
              {isAuthenticated ? (
                <StoreLink
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-[#E4ECE0]/70 px-3 py-2.5 text-sm font-bold text-[#1B3320]"
                >
                  <User className="h-4 w-4" aria-hidden="true" />
                  <span>My Account ({firstName})</span>
                </StoreLink>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal('login');
                    }}
                    className="cursor-pointer rounded-xl border border-[#1B3320]/15 py-2.5 text-xs font-bold text-[#1B3320]"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal('signup');
                    }}
                    className="cursor-pointer rounded-xl bg-[#1B3320] py-2.5 text-xs font-bold text-white"
                  >
                    Create Account
                  </button>
                </div>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

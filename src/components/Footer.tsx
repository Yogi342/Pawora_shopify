import { useState, type FormEvent } from 'react';
import { StoreLink } from '../context/RouterContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#122215] pb-24 pt-12 text-[#B4C4B6] md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <StoreLink to="/" className="inline-block" aria-label="PAWORA Home">
              <img
                src="/pawora-brand-logo-white.png"
                alt="PAWORA"
                width={153}
                height={32}
                loading="lazy"
                decoding="async"
                className="h-8 w-auto object-contain sm:h-9"
              />
            </StoreLink>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#B4C4B6]">
              Vet-approved dog &amp; cat enrichment gear crafted from natural
              food-grade materials to banish boredom and calm separation anxiety.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Shop Toys
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <StoreLink to="/collections/all" className="hover:text-white">
                  All Enrichment
                </StoreLink>
              </li>
              <li>
                <StoreLink to="/collections/dogs" className="hover:text-white">
                  Dog Toys
                </StoreLink>
              </li>
              <li>
                <StoreLink to="/collections/cats" className="hover:text-white">
                  Cat Toys
                </StoreLink>
              </li>
              <li>
                <StoreLink to="/collections/thinker" className="hover:text-white">
                  IQ Puzzles
                </StoreLink>
              </li>
              <li>
                <StoreLink to="/collections/sniffer" className="hover:text-white">
                  Snuffle Mats
                </StoreLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Care &amp; Trust
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <StoreLink to="/account" className="hover:text-white">
                  My Account &amp; Orders
                </StoreLink>
              </li>
              <li>
                <StoreLink to="/pages/science" className="hover:text-white">
                  Vet Science
                </StoreLink>
              </li>
              <li>
                <StoreLink to="/pages/contact" className="hover:text-white">
                  Track Order &amp; Contact
                </StoreLink>
              </li>
              <li>
                <StoreLink to="/policies/shipping" className="hover:text-white">
                  Shipping Policy
                </StoreLink>
              </li>
              <li>
                <StoreLink to="/policies/returns" className="hover:text-white">
                  30-Day Guarantee
                </StoreLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Join the Pack • ₹100 Off First Box
            </h3>
            <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for newsletter"
                className="min-w-0 flex-1 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-[#E5A93C] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-xl bg-[#E5A93C] px-4 py-2.5 text-sm font-extrabold text-[#122215] transition hover:bg-[#f0b954]"
              >
                Join
              </button>
            </form>
            {subscribed && (
              <p
                role="status"
                className="mt-2 text-xs font-semibold text-[#E4ECE0]"
              >
                Welcome to PAWORA! Use code PLAYFIRST at checkout.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#8DA190] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} PAWORA Pet Enrichment. Built for
            Shopify Storefront API &amp; Vercel.
          </p>
          <p>Free Tracked Shipping ₹999+ • 30-Day Happy Tail Guarantee</p>
        </div>
      </div>
    </footer>
  );
}

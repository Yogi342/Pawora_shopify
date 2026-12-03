import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  LogOut,
  Package,
  PawPrint,
  ShoppingBag,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { StoreLink } from '../context/RouterContext';
import type { PetTypePreference } from '../types/auth';
import { formatCurrency } from '../utils/formatMoney';

export function AccountPage() {
  const {
    user,
    orders,
    isAuthenticated,
    openAuthModal,
    logout,
    updatePetProfile,
  } = useAuth();
  const { openCart, totalQuantity } = useCart();

  const [petName, setPetName] = useState(user?.petName ?? '');
  const [petType, setPetType] = useState<PetTypePreference>(
    user?.petType ?? 'dog',
  );
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isAuthenticated || !user) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="animate-fade-up rounded-3xl border border-[#1B3320]/12 bg-[#F8F9F6] p-8 shadow-sm sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E4ECE0] text-[#1B3320]">
            <PawPrint className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#1B3320] sm:text-3xl">
            Your PAWORA Member Portal
          </h1>
          <p className="mt-2 text-sm text-[#556258]">
            Sign in or create a free account to save your pet&apos;s play
            profile, view past orders, and manage Subscribe &amp; Save boxes.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="cursor-pointer rounded-xl bg-[#1B3320] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#25462C]"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="cursor-pointer rounded-xl border border-[#1B3320]/20 bg-white px-6 py-3 text-sm font-bold text-[#1B3320] transition hover:bg-[#E4ECE0]/50"
            >
              Create Account
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleSaveProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updatePetProfile(petName || user.petName, petType);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs font-medium text-[#556258]"
      >
        <StoreLink to="/" className="hover:text-[#1B3320]">
          Home
        </StoreLink>
        <span aria-hidden="true">/</span>
        <span className="font-semibold text-[#1B3320]">Member Account</span>
      </nav>

      {/* Header Banner */}
      <div className="animate-fade-up flex flex-col justify-between gap-4 rounded-3xl border border-[#1B3320]/10 bg-[#F4F7F2] p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#1B3320] text-[#E5A93C]">
            <UserCheck className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4A6B36]">
              PAWORA Pack Member
            </span>
            <h1 className="text-2xl font-extrabold text-[#1B3320] sm:text-3xl">
              Welcome, {user.fullName}
            </h1>
            <p className="text-xs font-medium text-[#556258]">{user.email}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={openCart}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#1B3320]/15 bg-white px-4 py-2.5 text-xs font-bold text-[#1B3320] transition hover:bg-[#E4ECE0]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Play Box ({totalQuantity})</span>
          </button>

          <button
            type="button"
            onClick={logout}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E07A5F]/30 bg-white px-4 py-2.5 text-xs font-bold text-[#9e3d24] transition hover:bg-[#E07A5F]/10"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Pet Play Profile */}
        <div className="rounded-2xl border border-[#1B3320]/10 bg-white p-6 shadow-xs lg:col-span-5">
          <div className="flex items-center gap-2">
            <PawPrint className="h-5 w-5 text-[#4A6B36]" aria-hidden="true" />
            <h2 className="text-lg font-extrabold text-[#1B3320]">
              Pet Play Profile
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#556258]">
            Tailors size and enrichment recommendations for your companion.
          </p>

          <form onSubmit={handleSaveProfile} className="mt-4 space-y-3.5">
            <div>
              <label
                htmlFor="account-petname"
                className="mb-1 block text-xs font-bold text-[#1B3320]"
              >
                Pet&apos;s Name
              </label>
              <input
                id="account-petname"
                type="text"
                value={petName || user.petName}
                onChange={(e) => setPetName(e.target.value)}
                className="w-full rounded-xl border border-[#1B3320]/15 bg-[#F8F9F6] px-3.5 py-2.5 text-sm focus:border-[#1B3320] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="account-pettype"
                className="mb-1 block text-xs font-bold text-[#1B3320]"
              >
                Companion Type
              </label>
              <select
                id="account-pettype"
                value={petType}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === 'dog' || v === 'cat' || v === 'both') {
                    setPetType(v);
                  }
                }}
                className="w-full rounded-xl border border-[#1B3320]/15 bg-[#F8F9F6] px-3.5 py-2.5 text-sm font-semibold text-[#1B3320] focus:border-[#1B3320] focus:bg-white focus:outline-none"
              >
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="both">Dog &amp; Cat</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-xl bg-[#1B3320] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#25462C]"
            >
              Save Pet Profile
            </button>

            {savedNotice && (
              <p
                role="status"
                className="flex items-center gap-1.5 text-xs font-semibold text-[#4A6B36]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Saved {petName || user.petName}&apos;s enrichment profile!
              </p>
            )}
          </form>
        </div>

        {/* Order History */}
        <div className="rounded-2xl border border-[#1B3320]/10 bg-white p-6 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-[#4A6B36]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#1B3320]">
                Order History ({orders.length})
              </h2>
            </div>
            <StoreLink
              to="/collections/all"
              className="text-xs font-bold text-[#4A6B36] hover:text-[#1B3320]"
            >
              Shop More Toys &rarr;
            </StoreLink>
          </div>

          {orders.length === 0 ? (
            <div className="mt-6 rounded-xl bg-[#F8F9F6] p-6 text-center">
              <p className="text-sm font-bold text-[#1B3320]">
                No orders placed yet
              </p>
              <p className="mt-1 text-xs text-[#556258]">
                Checkout from your Play Box to see tracked orders appear here.
              </p>
              <StoreLink
                to="/collections/all"
                className="mt-4 inline-flex rounded-xl bg-[#1B3320] px-4 py-2 text-xs font-bold text-white"
              >
                Browse Bestsellers
              </StoreLink>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#1B3320]/10 bg-[#F8F9F6] p-4 sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-[#1B3320]">
                        {order.orderNumber}
                      </span>
                      <span className="rounded-full bg-[#E4ECE0] px-2.5 py-0.5 text-[11px] font-bold text-[#1B3320]">
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#1C241D]">
                      {order.summaryTitle}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#556258]">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}{' '}
                      • {order.itemCount} item{order.itemCount > 1 ? 's' : ''}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="text-base font-extrabold text-[#1B3320]">
                      {formatCurrency(order.totalAmount, order.currencyCode)}
                    </div>
                    <StoreLink
                      to="/pages/contact"
                      className="text-xs font-bold text-[#4A6B36] hover:underline"
                    >
                      Track Parcel
                    </StoreLink>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

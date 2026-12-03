import { useEffect, useState } from 'react';
import {
  Lock,
  Minus,
  Plus,
  RefreshCw,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { StoreLink } from '../context/RouterContext';
import { CART_UPSELL_ITEMS } from '../data/products';
import { formatCurrency } from '../utils/formatMoney';
import { CartUpsellCard } from './CartUpsellCard';
import { FreeShippingBar } from './FreeShippingBar';
import { SafeImage } from './SafeImage';

function getPlanLabel(
  purchaseOption: 'single' | 'bundle2' | 'subscribe',
  frequency?: '30-days' | '60-days',
): string | null {
  if (purchaseOption === 'bundle2') {
    return 'Buy 2 & Save 15%';
  }
  if (purchaseOption === 'subscribe') {
    return `Subscribe & Save 20% • ${frequency === '60-days' ? 'Every 60 days' : 'Every 30 days'}`;
  }
  return null;
}

export function CartDrawer() {
  const {
    items,
    isOpen,
    totalQuantity,
    subtotal,
    totalSavings,
    currencyCode,
    freeShippingThreshold,
    amountToFreeShipping,
    freeShippingProgressPct,
    hasFreeShipping,
    addUpsellItem,
    updateQuantity,
    removeItem,
    clearCart,
    closeCart,
    isUpsellInCart,
  } = useCart();
  const { isAuthenticated, openAuthModal, recordOrder } = useAuth();

  const [confirmedOrderNumber, setConfirmedOrderNumber] = useState<string | null>(
    null,
  );

  useEffect(() => {
    if (!isOpen) {
      setConfirmedOrderNumber(null);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeCart]);

  const activeUpsell =
    CART_UPSELL_ITEMS.find((candidate) => !isUpsellInCart(candidate.variantId)) ??
    CART_UPSELL_ITEMS[0];

  const handleCheckout = () => {
    if (items.length === 0) return;
    const leadTitle = items[0]?.productTitle ?? 'PAWORA Enrichment Box';
    const summaryTitle =
      items.length > 1
        ? `${leadTitle} + ${items.length - 1} more`
        : leadTitle;

    const created = recordOrder({
      itemCount: totalQuantity,
      totalAmount: subtotal,
      currencyCode,
      summaryTitle,
    });

    clearCart();
    setConfirmedOrderNumber(created.orderNumber);
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen
          ? 'pointer-events-auto opacity-100'
          : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#122215]/55 backdrop-blur-[2px]"
        onClick={closeCart}
      />

      {/* Slide-Over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        className={`fixed inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1B3320]/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E4ECE0] text-[#1B3320]">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-[#1B3320]">
                Your Play Box ({totalQuantity})
              </h2>
              <p className="text-xs text-[#556258]">
                Vet-approved enrichment • 30-day guarantee
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#556258] transition hover:bg-[#F4F7F2] hover:text-[#1B3320]"
            aria-label="Close cart drawer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="border-b border-[#1B3320]/10 px-5 py-3">
          <FreeShippingBar
            amountRemaining={amountToFreeShipping}
            progressPct={freeShippingProgressPct}
            hasFreeShipping={hasFreeShipping}
            threshold={freeShippingThreshold}
            currencyCode={currencyCode}
          />
        </div>

        {/* Line Items */}
        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4F7F2] text-[#4A6B36]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-[#1B3320]">
                Your cart is waiting for tail wags
              </h3>
              <p className="mt-1 max-w-xs text-sm text-[#556258]">
                Add a vet-approved chew toy, puzzle feeder, or treat below to
                unlock free tracked shipping.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-5 cursor-pointer rounded-xl bg-[#1B3320] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#25462C]"
              >
                Explore Enrichment Gear
              </button>
            </div>
          ) : (
            items.map((item) => {
              const planLabel = getPlanLabel(
                item.purchaseOption,
                item.subscriptionFrequency,
              );
              const lineTotal = item.effectiveUnitAmount * item.quantity;
              const lineCompareTotal =
                item.compareAtUnitAmount !== null &&
                item.compareAtUnitAmount > item.effectiveUnitAmount
                  ? item.compareAtUnitAmount * item.quantity
                  : item.baseUnitAmount > item.effectiveUnitAmount
                    ? item.baseUnitAmount * item.quantity
                    : null;

              return (
                <div
                  key={item.key}
                  className="flex gap-3.5 rounded-xl border border-[#1B3320]/10 bg-white p-3 shadow-[0_2px_10px_rgba(27,51,32,0.04)]"
                >
                  <div className="aspect-square h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F8F9F6]">
                    <SafeImage
                      src={item.image.url}
                      alt={item.image.altText}
                      width={item.image.width}
                      height={item.image.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#1B3320]">
                          {item.productTitle}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="shrink-0 cursor-pointer rounded-md p-1 text-[#556258] transition hover:bg-[#F8F9F6] hover:text-[#E07A5F]"
                          aria-label={`Remove ${item.productTitle} from cart`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs text-[#556258]">
                        {item.variantTitle}
                      </p>

                      {planLabel && (
                        <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#E4ECE0] px-2 py-0.5 text-[11px] font-semibold text-[#1B3320]">
                          {item.purchaseOption === 'subscribe' && (
                            <RefreshCw
                              className="h-3 w-3 text-[#4A6B36]"
                              aria-hidden="true"
                            />
                          )}
                          {planLabel}
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center rounded-lg border border-[#1B3320]/15 bg-[#F8F9F6]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#1B3320] transition hover:bg-[#E4ECE0]"
                          aria-label={`Decrease quantity of ${item.productTitle}`}
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span
                          className="min-w-[26px] text-center text-xs font-bold text-[#1B3320]"
                          aria-label="Item quantity"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#1B3320] transition hover:bg-[#E4ECE0]"
                          aria-label={`Increase quantity of ${item.productTitle}`}
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <div className="text-sm font-extrabold text-[#1B3320]">
                          {formatCurrency(lineTotal, item.currencyCode)}
                        </div>
                        {lineCompareTotal !== null && (
                          <div className="text-[11px] text-[#556258] line-through">
                            {formatCurrency(lineCompareTotal, item.currencyCode)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* 1-Click In-Cart Upsell */}
        {activeUpsell && (
          <div className="border-t border-[#1B3320]/10 px-5 py-3">
            <CartUpsellCard
              upsell={activeUpsell}
              isAdded={isUpsellInCart(activeUpsell.variantId)}
              onAdd={addUpsellItem}
            />
          </div>
        )}

        {/* Footer */}
        <div className="border-t border-[#1B3320]/10 bg-[#F8F9F6] px-5 py-4">
          {totalSavings > 0 && (
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#4A6B36]">
              <span>Bundle &amp; Member Savings</span>
              <span>−{formatCurrency(totalSavings, currencyCode)}</span>
            </div>
          )}

          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-[#556258]">
              Subtotal
            </span>
            <span className="text-xl font-extrabold text-[#1B3320]">
              {formatCurrency(subtotal, currencyCode)}
            </span>
          </div>

          {confirmedOrderNumber && (
            <div
              role="status"
              className="animate-celebrate-pop mb-3 rounded-xl border border-[#4A6B36]/30 bg-[#E4ECE0] px-3.5 py-2.5 text-xs font-semibold text-[#1B3320]"
            >
              <p>
                Order <strong>{confirmedOrderNumber}</strong> confirmed! 🎉
              </p>
              {isAuthenticated ? (
                <StoreLink
                  to="/account"
                  onClick={closeCart}
                  className="mt-1 inline-block font-bold text-[#4A6B36] underline"
                >
                  View in My Account &rarr;
                </StoreLink>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    openAuthModal('signup');
                  }}
                  className="mt-1 cursor-pointer font-bold text-[#4A6B36] underline"
                >
                  Create an account to save &amp; track orders &rarr;
                </button>
              )}
            </div>
          )}

          <button
            type="button"
            disabled={items.length === 0}
            onClick={handleCheckout}
            className="btn-shine flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1B3320] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#25462C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Lock className="h-4 w-4 text-[#E5A93C]" aria-hidden="true" />
            <span>
              Checkout Securely • {formatCurrency(subtotal, currencyCode)}
            </span>
          </button>

          <p className="mt-2.5 text-center text-[11px] font-medium text-[#556258]">
            UPI • Cards • Cash on Delivery • 30-Day Happy Tail Guarantee
          </p>
        </div>
      </aside>
    </div>
  );
}

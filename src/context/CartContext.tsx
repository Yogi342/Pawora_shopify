import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  FREE_SHIPPING_THRESHOLD,
  STORE_CURRENCY_CODE,
} from '../data/products';
import type {
  AddToCartPayload,
  CartContextValue,
  CartLineItem,
  CartUpsellItem,
  PurchaseOptionId,
  SubscriptionFrequency,
} from '../types/cart';
import type { SelectedOption, ShopifyImage } from '../types/shopify';
import { parseMoneyAmount } from '../utils/formatMoney';
import { getPurchaseDiscountRate } from '../utils/shopifyHelpers';

const STORAGE_KEY = 'pawora_headless_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isPurchaseOption(value: unknown): value is PurchaseOptionId {
  return value === 'single' || value === 'bundle2' || value === 'subscribe';
}

function isSubscriptionFrequency(value: unknown): value is SubscriptionFrequency {
  return value === '30-days' || value === '60-days';
}

function isShopifyImage(value: unknown): value is ShopifyImage {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.url === 'string' &&
    typeof value.altText === 'string' &&
    typeof value.width === 'number' &&
    typeof value.height === 'number'
  );
}

function isSelectedOptionArray(value: unknown): value is SelectedOption[] {
  if (!Array.isArray(value)) return false;
  return value.every(
    (entry) =>
      isRecord(entry) &&
      typeof entry.name === 'string' &&
      typeof entry.value === 'string',
  );
}

function isValidCartLineItem(value: unknown): value is CartLineItem {
  if (!isRecord(value)) return false;
  const freq = value.subscriptionFrequency;
  const freqValid = freq === undefined || isSubscriptionFrequency(freq);
  const compareAt = value.compareAtUnitAmount;
  const compareAtValid =
    compareAt === null ||
    (typeof compareAt === 'number' && Number.isFinite(compareAt));

  return (
    typeof value.key === 'string' &&
    typeof value.productId === 'string' &&
    typeof value.productHandle === 'string' &&
    typeof value.productTitle === 'string' &&
    typeof value.variantId === 'string' &&
    typeof value.variantTitle === 'string' &&
    isSelectedOptionArray(value.selectedOptions) &&
    typeof value.baseUnitAmount === 'number' &&
    Number.isFinite(value.baseUnitAmount) &&
    typeof value.effectiveUnitAmount === 'number' &&
    Number.isFinite(value.effectiveUnitAmount) &&
    compareAtValid &&
    (value.currencyCode === 'INR' || value.currencyCode === 'USD') &&
    typeof value.quantity === 'number' &&
    Number.isInteger(value.quantity) &&
    value.quantity > 0 &&
    isPurchaseOption(value.purchaseOption) &&
    freqValid &&
    typeof value.discountRate === 'number' &&
    Number.isFinite(value.discountRate) &&
    isShopifyImage(value.image)
  );
}

function loadStoredCart(): CartLineItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartLineItem);
  } catch {
    return [];
  }
}

function buildLineKey(
  variantId: string,
  purchaseOption: PurchaseOptionId,
  subscriptionFrequency?: SubscriptionFrequency,
): string {
  return `${variantId}::${purchaseOption}::${subscriptionFrequency ?? 'none'}`;
}

export function CartProvider({ children }: { readonly children: ReactNode }) {
  const [items, setItems] = useState<CartLineItem[]>(() => loadStoredCart());
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [lastAddedKey, setLastAddedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [items]);

  const addItem = useCallback((payload: AddToCartPayload) => {
    const discountRate = getPurchaseDiscountRate(payload.purchaseOption);
    const effectiveUnitAmount = Math.round(
      payload.baseUnitAmount * (1 - discountRate),
    );
    const freq =
      payload.purchaseOption === 'subscribe'
        ? (payload.subscriptionFrequency ?? '30-days')
        : undefined;
    const key = buildLineKey(payload.variantId, payload.purchaseOption, freq);
    const safeQuantity = Math.max(1, Math.min(99, Math.round(payload.quantity)));

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === key);
      if (existingIndex === -1) {
        const nextLine: CartLineItem = {
          key,
          productId: payload.productId,
          productHandle: payload.productHandle,
          productTitle: payload.productTitle,
          variantId: payload.variantId,
          variantTitle: payload.variantTitle,
          selectedOptions: payload.selectedOptions,
          baseUnitAmount: payload.baseUnitAmount,
          effectiveUnitAmount,
          compareAtUnitAmount: payload.compareAtUnitAmount,
          currencyCode: payload.currencyCode,
          quantity: safeQuantity,
          purchaseOption: payload.purchaseOption,
          subscriptionFrequency: freq,
          discountRate,
          image: payload.image,
        };
        return [...prev, nextLine];
      }

      return prev.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: Math.min(99, item.quantity + safeQuantity) }
          : item,
      );
    });

    setLastAddedKey(key);
    if (payload.openDrawerOnAdd !== false) {
      setIsOpen(true);
    }
  }, []);

  const addUpsellItem = useCallback(
    (upsell: CartUpsellItem) => {
      const baseAmount = parseMoneyAmount(upsell.price);
      const compareAt = parseMoneyAmount(upsell.compareAtPrice);
      addItem({
        productId: upsell.productId,
        productHandle: upsell.productHandle,
        productTitle: upsell.title,
        variantId: upsell.variantId,
        variantTitle: upsell.petFit,
        selectedOptions: [{ name: 'Pack', value: upsell.petFit }],
        baseUnitAmount: baseAmount,
        compareAtUnitAmount: compareAt > baseAmount ? compareAt : null,
        currencyCode: upsell.price.currencyCode,
        quantity: 1,
        purchaseOption: 'single',
        image: upsell.image,
        openDrawerOnAdd: true,
      });
    },
    [addItem],
  );

  const updateQuantity = useCallback((key: string, nextQuantity: number) => {
    setItems((prev) => {
      if (nextQuantity <= 0) {
        return prev.filter((item) => item.key !== key);
      }
      const clamped = Math.min(99, Math.round(nextQuantity));
      const target = prev.find((item) => item.key === key);
      if (!target) return prev;

      // Prevent keeping a 2-pack bundle discount if quantity drops below 2
      if (target.purchaseOption === 'bundle2' && clamped < 2) {
        const singleKey = buildLineKey(target.variantId, 'single');
        const withoutTarget = prev.filter((item) => item.key !== key);
        const existingSingle = withoutTarget.find(
          (item) => item.key === singleKey,
        );

        if (existingSingle) {
          return withoutTarget.map((item) =>
            item.key === singleKey
              ? { ...item, quantity: Math.min(99, item.quantity + clamped) }
              : item,
          );
        }

        const downgraded: CartLineItem = {
          ...target,
          key: singleKey,
          purchaseOption: 'single',
          discountRate: 0,
          effectiveUnitAmount: target.baseUnitAmount,
          quantity: clamped,
        };
        return [...withoutTarget, downgraded];
      }

      return prev.map((item) =>
        item.key === key ? { ...item, quantity: clamped } : item,
      );
    });
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const isUpsellInCart = useCallback(
    (variantId: string) =>
      items.some((item) => item.variantId === variantId),
    [items],
  );

  const derived = useMemo(() => {
    let totalQuantity = 0;
    let subtotal = 0;
    let totalCompareAt = 0;

    for (const item of items) {
      totalQuantity += item.quantity;
      subtotal += item.effectiveUnitAmount * item.quantity;
      const referenceCompare =
        item.compareAtUnitAmount !== null &&
        item.compareAtUnitAmount > item.effectiveUnitAmount
          ? item.compareAtUnitAmount
          : item.baseUnitAmount;
      totalCompareAt += referenceCompare * item.quantity;
    }

    const totalSavings = Math.max(0, totalCompareAt - subtotal);
    const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const freeShippingProgressPct = Math.min(
      100,
      Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100),
    );
    const hasFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;

    return {
      totalQuantity,
      subtotal,
      totalCompareAt,
      totalSavings,
      amountToFreeShipping,
      freeShippingProgressPct,
      hasFreeShipping,
    };
  }, [items]);

  const value: CartContextValue = useMemo(
    () => ({
      items,
      isOpen,
      lastAddedKey,
      totalQuantity: derived.totalQuantity,
      subtotal: derived.subtotal,
      totalCompareAt: derived.totalCompareAt,
      totalSavings: derived.totalSavings,
      currencyCode: STORE_CURRENCY_CODE,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      amountToFreeShipping: derived.amountToFreeShipping,
      freeShippingProgressPct: derived.freeShippingProgressPct,
      hasFreeShipping: derived.hasFreeShipping,
      addItem,
      addUpsellItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
      isUpsellInCart,
    }),
    [
      items,
      isOpen,
      lastAddedKey,
      derived,
      addItem,
      addUpsellItem,
      updateQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
      isUpsellInCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return ctx;
}

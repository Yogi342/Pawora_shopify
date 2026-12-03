import type { CurrencyCode, MoneyV2, SelectedOption, ShopifyImage } from './shopify';

export type PurchaseOptionId = 'single' | 'bundle2' | 'subscribe';

export type SubscriptionFrequency = '30-days' | '60-days';

export interface PurchasePlanOption {
  readonly id: PurchaseOptionId;
  readonly label: string;
  readonly badge?: string;
  readonly sublabel: string;
  readonly unitCount: number;
  readonly discountRate: number;
}

export interface CartLineItem {
  readonly key: string;
  readonly productId: string;
  readonly productHandle: string;
  readonly productTitle: string;
  readonly variantId: string;
  readonly variantTitle: string;
  readonly selectedOptions: readonly SelectedOption[];
  readonly baseUnitAmount: number;
  readonly effectiveUnitAmount: number;
  readonly compareAtUnitAmount: number | null;
  readonly currencyCode: CurrencyCode;
  readonly quantity: number;
  readonly purchaseOption: PurchaseOptionId;
  readonly subscriptionFrequency?: SubscriptionFrequency;
  readonly discountRate: number;
  readonly image: ShopifyImage;
}

export interface CartUpsellItem {
  readonly id: string;
  readonly productId: string;
  readonly productHandle: string;
  readonly variantId: string;
  readonly title: string;
  readonly subtitle: string;
  readonly badge: string;
  readonly petFit: string;
  readonly price: MoneyV2;
  readonly compareAtPrice: MoneyV2;
  readonly image: ShopifyImage;
}

export interface AddToCartPayload {
  readonly productId: string;
  readonly productHandle: string;
  readonly productTitle: string;
  readonly variantId: string;
  readonly variantTitle: string;
  readonly selectedOptions: readonly SelectedOption[];
  readonly baseUnitAmount: number;
  readonly compareAtUnitAmount: number | null;
  readonly currencyCode: CurrencyCode;
  readonly quantity: number;
  readonly purchaseOption: PurchaseOptionId;
  readonly subscriptionFrequency?: SubscriptionFrequency;
  readonly image: ShopifyImage;
  readonly openDrawerOnAdd?: boolean;
}

export interface CartContextValue {
  readonly items: readonly CartLineItem[];
  readonly isOpen: boolean;
  readonly lastAddedKey: string | null;
  readonly totalQuantity: number;
  readonly subtotal: number;
  readonly totalCompareAt: number;
  readonly totalSavings: number;
  readonly currencyCode: CurrencyCode;
  readonly freeShippingThreshold: number;
  readonly amountToFreeShipping: number;
  readonly freeShippingProgressPct: number;
  readonly hasFreeShipping: boolean;
  readonly addItem: (payload: AddToCartPayload) => void;
  readonly addUpsellItem: (upsell: CartUpsellItem) => void;
  readonly updateQuantity: (key: string, nextQuantity: number) => void;
  readonly removeItem: (key: string) => void;
  readonly clearCart: () => void;
  readonly openCart: () => void;
  readonly closeCart: () => void;
  readonly toggleCart: () => void;
  readonly isUpsellInCart: (variantId: string) => boolean;
}

import type {
  Connection,
  Metafield,
  ParsedProductMetafields,
  ProductNode,
  ProductVariant,
} from '../types/shopify';
import type { PurchaseOptionId } from '../types/cart';

export function unwrapConnection<TNode>(connection: Connection<TNode>): readonly TNode[] {
  return connection.edges.map((edge) => edge.node);
}

export function getMetafieldValue(
  metafields: readonly Metafield[],
  key: string,
  fallback = '',
): string {
  const match = metafields.find((field) => field.key === key);
  return match ? match.value : fallback;
}

function parseJsonStringArray(raw: string): readonly string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

function parseJsonSpecList(
  raw: string,
): readonly { readonly label: string; readonly value: string }[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is { label: string; value: string } =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Record<string, unknown>).label === 'string' &&
        typeof (item as Record<string, unknown>).value === 'string',
    );
  } catch {
    return [];
  }
}

export function parseProductMetafields(product: ProductNode): ParsedProductMetafields {
  const { metafields } = product;

  const ratingRaw = Number.parseFloat(getMetafieldValue(metafields, 'rating', '4.9'));
  const reviewCountRaw = Number.parseInt(
    getMetafieldValue(metafields, 'review_count', '184'),
    10,
  );

  return {
    rating: Number.isFinite(ratingRaw) ? ratingRaw : 4.9,
    reviewCount: Number.isFinite(reviewCountRaw) ? reviewCountRaw : 184,
    benefits: parseJsonStringArray(getMetafieldValue(metafields, 'benefits_json')),
    detailsCopy: getMetafieldValue(
      metafields,
      'details_copy',
      product.description,
    ),
    specs: parseJsonSpecList(getMetafieldValue(metafields, 'specs_json')),
    ingredientsCopy: getMetafieldValue(
      metafields,
      'ingredients_copy',
      'Crafted from 100% food-grade natural rubber and certified non-toxic botanicals.',
    ),
    ingredientsHighlights: parseJsonStringArray(
      getMetafieldValue(metafields, 'ingredients_highlights_json'),
    ),
    shippingCopy: getMetafieldValue(
      metafields,
      'shipping_copy',
      'Dispatched within 24 hours with live SMS & WhatsApp tracking. Arrives in 3–5 business days locally or 7–14 days internationally.',
    ),
    guaranteeCopy: getMetafieldValue(
      metafields,
      'guarantee_copy',
      'Backed by our 30-Day Happy Tail Guarantee — free replacement or full refund if your pet is not thrilled.',
    ),
  };
}

export function findVariantByOptions(
  product: ProductNode,
  selectedOptions: Readonly<Record<string, string>>,
): ProductVariant {
  const variants = unwrapConnection(product.variants);
  const exact = variants.find((variant) =>
    variant.selectedOptions.every(
      (option) => selectedOptions[option.name] === option.value,
    ),
  );
  if (exact) return exact;

  const firstAvailable = variants.find((variant) => variant.availableForSale);
  return firstAvailable ?? (variants[0] as ProductVariant);
}

export function getInitialSelectedOptions(
  product: ProductNode,
): Record<string, string> {
  const variants = unwrapConnection(product.variants);
  const firstVariant =
    variants.find((variant) => variant.availableForSale) ?? variants[0];
  const initial: Record<string, string> = {};

  if (firstVariant) {
    for (const option of firstVariant.selectedOptions) {
      initial[option.name] = option.value;
    }
  }
  return initial;
}

export function getPurchaseDiscountRate(option: PurchaseOptionId): number {
  switch (option) {
    case 'bundle2':
      return 0.15;
    case 'subscribe':
      return 0.2;
    case 'single':
      return 0;
  }
}

export function getPurchaseUnitCount(option: PurchaseOptionId): number {
  return option === 'bundle2' ? 2 : 1;
}

export function calculatePlanPrice(
  baseUnitAmount: number,
  option: PurchaseOptionId,
): {
  readonly unitPrice: number;
  readonly totalPrice: number;
  readonly compareTotal: number;
  readonly savingsAmount: number;
  readonly discountRate: number;
  readonly unitCount: number;
} {
  const discountRate = getPurchaseDiscountRate(option);
  const unitCount = getPurchaseUnitCount(option);
  const unitPrice = Math.round(baseUnitAmount * (1 - discountRate));
  const totalPrice = unitPrice * unitCount;
  const compareTotal = baseUnitAmount * unitCount;
  const savingsAmount = Math.max(0, compareTotal - totalPrice);

  return {
    unitPrice,
    totalPrice,
    compareTotal,
    savingsAmount,
    discountRate,
    unitCount,
  };
}

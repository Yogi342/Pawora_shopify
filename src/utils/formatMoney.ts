import type { CurrencyCode, MoneyV2 } from '../types/shopify';

export function parseMoneyAmount(money: MoneyV2 | number | string): number {
  if (typeof money === 'number') {
    return Number.isFinite(money) ? money : 0;
  }
  const raw = typeof money === 'string' ? money : money.amount;
  const parsed = Number.parseFloat(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function formatCurrency(
  amount: number,
  currencyCode: CurrencyCode = 'INR',
): string {
  const rounded = Math.round(amount);
  return new Intl.NumberFormat(currencyCode === 'INR' ? 'en-IN' : 'en-US', {
    style: 'currency',
    currency: currencyCode,
    maximumFractionDigits: 0,
  }).format(rounded);
}

export function formatMoneyV2(money: MoneyV2): string {
  return formatCurrency(parseMoneyAmount(money), money.currencyCode);
}

export function calculateDiscountPercent(
  priceAmount: number,
  compareAtAmount: number | null,
): number {
  if (compareAtAmount === null || compareAtAmount <= priceAmount || compareAtAmount <= 0) {
    return 0;
  }
  return Math.round(((compareAtAmount - priceAmount) / compareAtAmount) * 100);
}

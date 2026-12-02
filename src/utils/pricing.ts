import type { CartItem, Currency, Review } from '../types/restaurant';

export const UZS_PER_USD = 12700;
export const DELIVERY_FEE_UZS = 4000;
export const FREE_DELIVERY_THRESHOLD_UZS = 120000;

export function convertUzsToUsd(amountUzs: number, rate: number = UZS_PER_USD): number {
  if (!Number.isFinite(amountUzs) || amountUzs <= 0 || rate <= 0) {
    return 0;
  }
  return Math.round((amountUzs / rate) * 100) / 100;
}

export function formatUzs(amountUzs: number): string {
  const safe = Math.max(0, Math.round(amountUzs));
  return `${safe.toLocaleString('en-US')} UZS`;
}

export function formatUsd(amountUzs: number, rate: number = UZS_PER_USD): string {
  const usd = convertUzsToUsd(amountUzs, rate);
  return `$${usd.toFixed(2)}`;
}

export function formatPricePair(
  amountUzs: number,
  primaryCurrency: Currency,
  rate: number = UZS_PER_USD
): { primary: string; secondary: string } {
  const uzsText = formatUzs(amountUzs);
  const usdText = formatUsd(amountUzs, rate);
  if (primaryCurrency === 'USD') {
    return { primary: usdText, secondary: uzsText };
  }
  return { primary: uzsText, secondary: usdText };
}

export function calculateCartTotals(
  items: CartItem[],
  freeThresholdUzs: number = FREE_DELIVERY_THRESHOLD_UZS,
  baseDeliveryFeeUzs: number = DELIVERY_FEE_UZS
): {
  itemCount: number;
  subtotalUzs: number;
  deliveryFeeUzs: number;
  totalUzs: number;
  isFreeDelivery: boolean;
} {
  const subtotalUzs = items.reduce(
    (sum, item) => sum + Math.max(0, item.priceUzs) * Math.max(0, item.quantity),
    0
  );
  const itemCount = items.reduce((sum, item) => sum + Math.max(0, item.quantity), 0);
  if (itemCount === 0 || subtotalUzs === 0) {
    return {
      itemCount: 0,
      subtotalUzs: 0,
      deliveryFeeUzs: 0,
      totalUzs: 0,
      isFreeDelivery: false,
    };
  }
  const isFreeDelivery = subtotalUzs >= freeThresholdUzs;
  const deliveryFeeUzs = isFreeDelivery ? 0 : baseDeliveryFeeUzs;
  return {
    itemCount,
    subtotalUzs,
    deliveryFeeUzs,
    totalUzs: subtotalUzs + deliveryFeeUzs,
    isFreeDelivery,
  };
}

export function calculateAverageRating(reviews: Pick<Review, 'rating'>[]): {
  average: number;
  count: number;
} {
  if (reviews.length === 0) {
    return { average: 4.9, count: 0 };
  }
  const sum = reviews.reduce((acc, r) => acc + Math.min(5, Math.max(1, r.rating)), 0);
  return {
    average: Math.round((sum / reviews.length) * 10) / 10,
    count: reviews.length,
  };
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'BC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

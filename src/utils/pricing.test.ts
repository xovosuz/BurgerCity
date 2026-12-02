import test from 'node:test';
import assert from 'node:assert/strict';
import {
  UZS_PER_USD,
  convertUzsToUsd,
  formatPricePair,
  calculateCartTotals,
  calculateAverageRating,
  getInitials,
} from './pricing';

test('convertUzsToUsd converts UZS to USD rounded to 2 decimals', () => {
  assert.equal(convertUzsToUsd(UZS_PER_USD), 1);
  assert.equal(convertUzsToUsd(28000, 12700), 2.2);
  assert.equal(convertUzsToUsd(0), 0);
});

test('formatPricePair swaps primary and secondary currency correctly', () => {
  const uzsPrimary = formatPricePair(55000, 'UZS', 12700);
  assert.equal(uzsPrimary.primary, '55,000 UZS');
  assert.equal(uzsPrimary.secondary, '$4.33');

  const usdPrimary = formatPricePair(55000, 'USD', 12700);
  assert.equal(usdPrimary.primary, '$4.33');
  assert.equal(usdPrimary.secondary, '55,000 UZS');
});

test('calculateCartTotals handles empty cart, delivery fee, and free threshold', () => {
  const empty = calculateCartTotals([]);
  assert.equal(empty.itemCount, 0);
  assert.equal(empty.totalUzs, 0);

  const regular = calculateCartTotals([
    { itemId: 'gam-burger', name: 'Gam Burger', priceUzs: 28000, quantity: 2, image: '' },
  ]);
  assert.equal(regular.itemCount, 2);
  assert.equal(regular.subtotalUzs, 56000);
  assert.equal(regular.deliveryFeeUzs, 4000);
  assert.equal(regular.totalUzs, 60000);
  assert.equal(regular.isFreeDelivery, false);

  const free = calculateCartTotals([
    { itemId: 'big-chiz', name: 'Big Chizburger', priceUzs: 55000, quantity: 3, image: '' },
  ]);
  assert.equal(free.subtotalUzs, 165000);
  assert.equal(free.deliveryFeeUzs, 0);
  assert.equal(free.totalUzs, 165000);
  assert.equal(free.isFreeDelivery, true);
});

test('calculateAverageRating clamps and averages ratings', () => {
  const res = calculateAverageRating([{ rating: 5 }, { rating: 4 }, { rating: 5 }]);
  assert.equal(res.average, 4.7);
  assert.equal(res.count, 3);
});

test('getInitials extracts 1-2 uppercase initials', () => {
  assert.equal(getInitials('Azizbek M.'), 'AM');
  assert.equal(getInitials('Malika'), 'MA');
  assert.equal(getInitials(''), 'BC');
});

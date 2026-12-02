import { useState, type FormEvent } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import type { CartItem, Currency, PaymentMethod } from '../types/restaurant';
import type { Translations } from '../data/i18n';
import { calculateCartTotals, formatPricePair } from '../utils/pricing';
import { FoodImage } from './FoodImage';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
  currency: Currency;
  cart: CartItem[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearCart: () => void;
  onSubmitOrder: (payload: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    paymentMethod: PaymentMethod;
    note?: string;
  }) => void;
  onGoToMenu: () => void;
}

const PAYMENT_OPTIONS: PaymentMethod[] = ['cash', 'click', 'payme', 'debit'];

export function CheckoutModal({
  isOpen,
  onClose,
  t,
  currency,
  cart,
  onUpdateQty,
  onClearCart,
  onSubmitOrder,
  onGoToMenu,
}: CheckoutModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('click');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('+998 ');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const totals = calculateCartTotals(cart);
  const subtotalPair = formatPricePair(totals.subtotalUzs, currency);
  const deliveryPair = formatPricePair(totals.deliveryFeeUzs, currency);
  const totalPair = formatPricePair(totals.totalUzs, currency);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || customerPhone.replace(/\D/g, '').length < 9 || !deliveryAddress.trim()) {
      setError(t.checkout.validationError);
      return;
    }
    setError('');
    onSubmitOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      paymentMethod,
      note: note.trim() || undefined,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="bg-[#FAF7F0] dark:bg-[#161311] w-full sm:max-w-lg max-h-[90vh] rounded-t-3xl sm:rounded-3xl shadow-2xl border border-stone-200 dark:border-stone-800 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 bg-white dark:bg-[#1D1A17] border-b border-stone-200 dark:border-stone-800">
          <h2 id="checkout-modal-title" className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">
            {t.checkout.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-5">
          {cart.length === 0 ? (
            <div className="py-10 text-center space-y-4">
              <p className="text-sm text-stone-600 dark:text-stone-300">{t.orders.emptyOrders}</p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToMenu();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#F5B700] text-[#1C1917] font-bold text-sm hover:bg-[#E5A900] transition-colors cursor-pointer"
              >
                {t.orders.goToMenu}
              </button>
            </div>
          ) : (
            <>
              {/* Selected items */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                    {t.checkout.itemsLabel} ({totals.itemCount})
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {t.menu.clearCart}
                  </button>
                </div>
                <div className="bg-white dark:bg-[#1D1A17] rounded-2xl border border-stone-200 dark:border-stone-800 divide-y divide-stone-100 dark:divide-stone-800">
                  {cart.map((item) => {
                    const pricePair = formatPricePair(item.priceUzs * item.quantity, currency);
                    return (
                      <div key={item.itemId} className="p-3 flex items-center gap-3">
                        <FoodImage
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-xl shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">{item.name}</p>
                          <p className="text-xs text-stone-600 dark:text-stone-300 tabular-nums font-mono">
                            {pricePair.primary} · {pricePair.secondary}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.itemId, -1)}
                            aria-label={`Decrease ${item.name}`}
                            className="w-8 h-8 rounded-lg bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 flex items-center justify-center text-[#1C1917] dark:text-[#F5F2EB] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.itemId, 1)}
                            aria-label={`Increase ${item.name}`}
                            className="w-8 h-8 rounded-lg bg-[#FEF3C7] dark:bg-[#F5B700] hover:bg-[#F5B700] flex items-center justify-center text-[#1C1917] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Totals */}
              <div className="bg-white dark:bg-[#1D1A17] rounded-2xl border border-stone-200 dark:border-stone-800 p-4 space-y-2 text-sm">
                <div className="flex justify-between text-stone-600 dark:text-stone-300">
                  <span>{t.checkout.subtotal}</span>
                  <span className="tabular-nums font-mono font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    {subtotalPair.primary} ({subtotalPair.secondary})
                  </span>
                </div>
                <div className="flex justify-between text-stone-600 dark:text-stone-300">
                  <span>{t.checkout.delivery}</span>
                  <span className="tabular-nums font-mono font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    {totals.isFreeDelivery ? t.checkout.free : deliveryPair.primary}
                  </span>
                </div>
                <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex justify-between items-baseline">
                  <span className="font-bold text-[#1C1917] dark:text-[#F5F2EB]">{t.checkout.total}</span>
                  <div className="text-right">
                    <span className="font-display text-lg font-extrabold text-[#1C1917] dark:text-[#F5B700] tabular-nums">
                      {totalPair.primary}
                    </span>
                    <span className="ml-1.5 text-xs text-stone-500 dark:text-stone-400 font-mono tabular-nums">
                      ({totalPair.secondary})
                    </span>
                  </div>
                </div>
              </div>

              {/* Checkout Form */}
              <form id="checkout-order-form" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <span className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
                    {t.checkout.paymentTitle}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {PAYMENT_OPTIONS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          paymentMethod === method
                            ? 'bg-[#1C1917] dark:bg-[#F5B700] text-[#F5B700] dark:text-[#1C1917] border-[#1C1917] dark:border-[#F5B700]'
                            : 'bg-white dark:bg-[#1D1A17] text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:border-stone-400 dark:hover:border-stone-500'
                        }`}
                      >
                        {t.checkout.paymentMethods[method]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-name" className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      {t.checkout.nameLabel}
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={t.checkout.namePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                    />
                  </div>
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                      {t.checkout.phoneLabel}
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={t.checkout.phonePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.checkout.addressLabel}
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder={t.checkout.addressPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                  />
                </div>

                <div>
                  <label htmlFor="checkout-note" className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    {t.checkout.noteLabel}
                  </label>
                  <input
                    id="checkout-note"
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.checkout.notePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl px-3 py-2">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[48px] py-3 rounded-xl bg-[#F5B700] hover:bg-[#E5A900] text-[#1C1917] font-bold text-sm shadow-sm transition-colors cursor-pointer"
                >
                  {t.checkout.submitOrder} · {totalPair.primary}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

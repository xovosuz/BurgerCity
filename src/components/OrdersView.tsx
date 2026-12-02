import { ArrowRight, CheckCircle2, RefreshCw, ShoppingBag } from 'lucide-react';
import type { CartItem, Currency, Order, OrderStatus } from '../types/restaurant';
import type { Translations } from '../data/i18n';
import { ASSETS } from '../data/menuData';
import { calculateCartTotals, formatPricePair } from '../utils/pricing';
import { FoodImage } from './FoodImage';

interface OrdersViewProps {
  t: Translations;
  currency: Currency;
  cart: CartItem[];
  orders: Order[];
  onAdvanceOrderStatus: (orderId: string) => void;
  onReorder: (items: CartItem[]) => void;
  onOpenCheckout: () => void;
  onGoToMenu: () => void;
}

const PROGRESS_WIDTH: Record<OrderStatus, string> = {
  preparing: 'w-1/3',
  delivering: 'w-2/3',
  delivered: 'w-full',
};

export function OrdersView({
  t,
  currency,
  cart,
  orders,
  onAdvanceOrderStatus,
  onReorder,
  onOpenCheckout,
  onGoToMenu,
}: OrdersViewProps) {
  const activeOrders = orders.filter((o) => o.status !== 'delivered');
  const pastOrders = orders.filter((o) => o.status === 'delivered');
  const cartTotals = calculateCartTotals(cart);
  const cartTotalPair = formatPricePair(cartTotals.totalUzs, currency);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
        {t.orders.pageTitle}
      </h1>

      {/* Pending Cart Callout */}
      {cartTotals.itemCount > 0 && (
        <section className="bg-[#FEF9E6] dark:bg-[#2A2212] border border-[#F5B700]/50 dark:border-[#F5B700]/35 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#F5B700] text-[#1C1917] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">{t.orders.cartReadyTitle}</p>
              <p className="text-xs text-stone-600 dark:text-stone-300 tabular-nums">
                {cartTotals.itemCount} {t.menu.cartBarItems} · {cartTotalPair.primary} ({cartTotalPair.secondary})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCheckout}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#1C1917] dark:bg-[#F5B700] text-[#F5B700] dark:text-[#1C1917] font-bold text-xs sm:text-sm hover:bg-stone-800 dark:hover:bg-[#E5A900] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.orders.openCheckout} →
          </button>
        </section>
      )}

      {/* Active Orders */}
      {activeOrders.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">
            {t.orders.activeOrderTitle}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeOrders.map((order) => {
              const totalPair = formatPricePair(order.totalUzs, currency);
              const feePair = formatPricePair(order.deliveryFeeUzs, currency);
              const firstImg = order.items[0]?.image ?? ASSETS.burgerPhoto;

              return (
                <article
                  key={order.id}
                  className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <FoodImage
                        src={firstImg}
                        alt={t.brandName}
                        className="w-14 h-14 rounded-xl shrink-0"
                      />
                      <div>
                        <h3 className="font-display text-base font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
                          {t.brandName}
                        </h3>
                        <p className="text-xs text-stone-500 dark:text-stone-400">
                          {t.orders.orderPrefix} {order.orderNumber} · {order.createdAt}
                        </p>
                        <p className="font-display text-sm font-extrabold text-[#92400E] dark:text-[#F5B700] tabular-nums mt-0.5">
                          {totalPair.primary}{' '}
                          <span className="font-mono text-xs font-normal text-stone-500 dark:text-stone-400">
                            ({totalPair.secondary})
                          </span>
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-bold bg-[#F5B700] text-[#1C1917] px-2.5 py-1 rounded-lg whitespace-nowrap">
                      {t.orders.steps[order.status]}
                    </span>
                  </div>

                  {/* Itemized breakdown */}
                  <div className="space-y-1.5 text-xs sm:text-sm border-t border-stone-100 dark:border-stone-800 pt-3">
                    {order.items.map((item) => {
                      const linePair = formatPricePair(item.priceUzs * item.quantity, currency);
                      return (
                        <div key={item.itemId} className="flex justify-between gap-2 text-stone-700 dark:text-stone-200">
                          <span>
                            {item.name} ×{item.quantity}
                          </span>
                          <span className="font-mono font-semibold tabular-nums">
                            {linePair.primary}
                          </span>
                        </div>
                      );
                    })}
                    <div className="flex justify-between gap-2 text-stone-500 dark:text-stone-400">
                      <span>{t.orders.deliveryFeeLabel}</span>
                      <span className="font-mono tabular-nums">
                        {order.deliveryFeeUzs === 0 ? t.checkout.free : feePair.primary}
                      </span>
                    </div>
                  </div>

                  {/* 3-step Progress Bar */}
                  <div className="space-y-2 pt-1">
                    <div className="grid grid-cols-3 text-[11px] font-semibold">
                      <span className={order.status === 'preparing' ? 'text-[#92400E] dark:text-[#F5B700] font-bold' : 'text-stone-500 dark:text-stone-400'}>
                        {t.orders.steps.preparing}
                      </span>
                      <span
                        className={`text-center ${
                          order.status === 'delivering' ? 'text-[#92400E] dark:text-[#F5B700] font-bold' : 'text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {t.orders.steps.delivering}
                      </span>
                      <span
                        className={`text-right ${
                          order.status === 'delivered' ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {t.orders.steps.delivered}
                      </span>
                    </div>
                    <div className="h-2 w-full bg-stone-100 dark:bg-stone-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-[#F5B700] rounded-full transition-all duration-300 ${PROGRESS_WIDTH[order.status]}`}
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAdvanceOrderStatus(order.id)}
                    className="w-full min-h-[40px] py-2 px-3 rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] hover:bg-stone-100 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#B45309] dark:text-[#F5B700]" aria-hidden="true" />
                    {t.orders.advanceStatus}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Order History */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">{t.orders.historyTitle}</h2>

        {orders.length === 0 ? (
          <div className="bg-white/95 dark:bg-[#1D1A17]/95 border border-stone-200 dark:border-stone-800 rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm text-stone-600 dark:text-stone-300">{t.orders.emptyOrders}</p>
            <button
              type="button"
              onClick={onGoToMenu}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5B700] text-[#1C1917] font-bold text-sm cursor-pointer"
            >
              {t.orders.goToMenu}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {pastOrders.map((order) => {
              const totalPair = formatPricePair(order.totalUzs, currency);
              const firstImg = order.items[0]?.image ?? ASSETS.burgerPhoto;
              const itemsText = order.items.map((i) => `${i.name} ×${i.quantity}`).join(', ');

              return (
                <article
                  key={order.id}
                  className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 space-y-3 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <FoodImage
                        src={firstImg}
                        alt={t.brandName}
                        className="w-12 h-12 rounded-xl shrink-0"
                      />
                      <div className="min-w-0">
                        <h3 className="font-display text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">
                          {t.brandName} · {order.orderNumber}
                        </h3>
                        <p className="text-xs text-stone-500 dark:text-stone-400">{order.createdAt}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
                      {t.orders.steps.delivered}
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2">{itemsText}</p>

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <div>
                      <span className="font-display text-base font-extrabold text-[#1C1917] dark:text-[#F5B700] tabular-nums">
                        {totalPair.primary}
                      </span>
                      <span className="ml-1.5 text-xs font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                        ({totalPair.secondary})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onReorder(order.items)}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F5B700] hover:bg-[#E5A900] text-[#1C1917] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      {t.orders.reorderBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

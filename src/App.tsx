import { useEffect, useMemo, useState } from 'react';
import type {
  CartItem,
  Currency,
  Language,
  MenuItem,
  Order,
  OrderStatus,
  PaymentMethod,
  Reservation,
  Review,
  TabId,
  ThemeMode,
} from './types/restaurant';
import { LANGUAGE_LABELS, TRANSLATIONS } from './data/i18n';
import {
  ASSETS,
  INITIAL_ORDERS,
  INITIAL_RESERVATIONS,
  MENU_ITEMS,
  getInitialReviews,
} from './data/menuData';
import { calculateAverageRating, calculateCartTotals, getInitials } from './utils/pricing';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { BookingView } from './components/BookingView';
import { OrdersView } from './components/OrdersView';
import { ReviewsView } from './components/ReviewsView';
import { CheckoutModal } from './components/CheckoutModal';

const STORAGE_KEYS = {
  lang: 'bc_lang_v1',
  currency: 'bc_currency_v1',
  cart: 'bc_cart_v1',
  orders: 'bc_orders_v1',
  bookings: 'bc_bookings_v1',
  reviews: 'bc_reviews_v1',
  theme: 'bc_theme_v1',
};

const LANGUAGES: Language[] = ['uz', 'ru', 'en', 'hi', 'ph'];

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [language, setLanguage] = useState<Language>(() => loadJson(STORAGE_KEYS.lang, 'uz'));
  const [currency, setCurrency] = useState<Currency>(() => loadJson(STORAGE_KEYS.currency, 'UZS'));
  const [cart, setCart] = useState<CartItem[]>(() => loadJson(STORAGE_KEYS.cart, []));
  const [orders, setOrders] = useState<Order[]>(() => loadJson(STORAGE_KEYS.orders, INITIAL_ORDERS));
  const [reservations, setReservations] = useState<Reservation[]>(() =>
    loadJson(STORAGE_KEYS.bookings, INITIAL_RESERVATIONS)
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    loadJson(STORAGE_KEYS.reviews, getInitialReviews())
  );
  const [theme, setTheme] = useState<ThemeMode>(() => loadJson(STORAGE_KEYS.theme, 'light'));
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(language));
      window.localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
      window.localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(reservations));
      window.localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
      window.localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [language, currency, cart, orders, reservations, reviews, theme]);

  const t = TRANSLATIONS[language];
  const cartTotals = useMemo(() => calculateCartTotals(cart), [cart]);
  const ratingStats = useMemo(() => calculateAverageRating(reviews), [reviews]);
  const popularItems = useMemo(() => MENU_ITEMS.filter((i) => i.popular).slice(0, 4), []);
  const activeOrdersCount = useMemo(
    () => orders.filter((o) => o.status !== 'delivered').length,
    [orders]
  );

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.itemId === item.id);
      if (existing) {
        return prev.map((c) =>
          c.itemId === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          itemId: item.id,
          name: item.name,
          priceUzs: item.priceUzs,
          quantity: 1,
          image: item.image,
        },
      ];
    });
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.itemId === itemId ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const handleSubmitOrder = (payload: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    paymentMethod: PaymentMethod;
    note?: string;
  }) => {
    const totals = calculateCartTotals(cart);
    if (totals.itemCount === 0) return;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const orderNum = `#${Math.floor(7850 + Math.random() * 2000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: `${hh}:${mm}`,
      status: 'preparing',
      items: cart,
      deliveryFeeUzs: totals.deliveryFeeUzs,
      totalUzs: totals.totalUzs,
      paymentMethod: payload.paymentMethod,
      customerName: payload.customerName,
      customerPhone: payload.customerPhone,
      deliveryAddress: payload.deliveryAddress,
      note: payload.note,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    setActiveTab('orders');
  };

  const handleAdvanceOrderStatus = (orderId: string) => {
    const nextMap: Record<OrderStatus, OrderStatus> = {
      preparing: 'delivering',
      delivering: 'delivered',
      delivered: 'delivered',
    };
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextMap[o.status] } : o))
    );
  };

  const handleReorder = (items: CartItem[]) => {
    setCart(items.map((i) => ({ ...i })));
    setIsCheckoutOpen(true);
  };

  const handleCreateReservation = (
    payload: Omit<Reservation, 'id' | 'bookingCode' | 'createdAt'>
  ): Reservation => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const created: Reservation = {
      ...payload,
      id: `res-${Date.now()}`,
      bookingCode: `BC-${Math.floor(100 + Math.random() * 899)}`,
      createdAt: `${hh}:${mm}`,
    };
    setReservations((prev) => [created, ...prev]);
    return created;
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddReview = (payload: {
    author: string;
    rating: number;
    comment: string;
    gifUrl?: string;
    gifLabel?: string;
  }) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: payload.author,
      initials: getInitials(payload.author),
      rating: payload.rating,
      comment: payload.comment,
      createdAt: `${hh}:${mm}`,
      helpfulCount: 0,
      gifUrl: payload.gifUrl,
      gifLabel: payload.gifLabel,
      verified: true,
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const handleToggleHelpful = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => {
        if (r.id !== reviewId) return r;
        const already = Boolean(r.helpfulByUser);
        return {
          ...r,
          helpfulByUser: !already,
          helpfulCount: already ? Math.max(0, r.helpfulCount - 1) : r.helpfulCount + 1,
        };
      })
    );
  };

  const handleNavigate = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Food-themed atmospheric background photo + warm readable scrim */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${ASSETS.bgFoodTable})` }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 pointer-events-none bg-[#FAF7F0]/68 dark:bg-[#12100E]/82 backdrop-blur-[1px] transition-colors"
      />

      <Header
        t={t}
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        language={language}
        onChangeLanguage={setLanguage}
        currency={currency}
        onChangeCurrency={setCurrency}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        cartCount={cartTotals.itemCount}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Mobile & Tablet Language Bar (scrolls naturally, keeps sticky chrome <= 15%) */}
      <div className="lg:hidden border-b border-stone-200/70 dark:border-stone-800 bg-white/75 dark:bg-[#161311]/85 backdrop-blur-xs transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1" role="group" aria-label="Language selector">
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  language === lang
                    ? 'bg-[#F5B700] text-[#1C1917]'
                    : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                }`}
              >
                {LANGUAGE_LABELS[lang]}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400 whitespace-nowrap">
            {t.header.rateInfo}
          </span>
        </div>
      </div>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-5 pb-24 md:pb-10">
        {activeTab === 'home' && (
          <HomeView
            t={t}
            language={language}
            currency={currency}
            popularItems={popularItems}
            cart={cart}
            averageRating={ratingStats.average}
            reviewCount={ratingStats.count}
            latestReview={reviews[0]}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'menu' && (
          <MenuView
            t={t}
            language={language}
            currency={currency}
            items={MENU_ITEMS}
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateQty}
            onOpenCheckout={() => setIsCheckoutOpen(true)}
          />
        )}

        {activeTab === 'orders' && (
          <OrdersView
            t={t}
            currency={currency}
            cart={cart}
            orders={orders}
            onAdvanceOrderStatus={handleAdvanceOrderStatus}
            onReorder={handleReorder}
            onOpenCheckout={() => setIsCheckoutOpen(true)}
            onGoToMenu={() => handleNavigate('menu')}
          />
        )}

        {activeTab === 'booking' && (
          <BookingView
            t={t}
            reservations={reservations}
            onCreateReservation={handleCreateReservation}
            onCancelReservation={handleCancelReservation}
          />
        )}

        {activeTab === 'reviews' && (
          <ReviewsView
            t={t}
            language={language}
            reviews={reviews}
            onAddReview={handleAddReview}
            onToggleHelpful={handleToggleHelpful}
          />
        )}
      </main>

      <BottomNav
        t={t}
        activeTab={activeTab}
        onSelectTab={handleNavigate}
        activeOrdersCount={activeOrdersCount}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        t={t}
        currency={currency}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onClearCart={() => setCart([])}
        onSubmitOrder={handleSubmitOrder}
        onGoToMenu={() => handleNavigate('menu')}
      />
    </div>
  );
}

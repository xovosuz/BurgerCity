import { useMemo, useState } from 'react';
import { Minus, Plus, Search, ShoppingBag } from 'lucide-react';
import type { CartItem, Currency, Language, MenuCategory, MenuItem } from '../types/restaurant';
import type { Translations } from '../data/i18n';
import { calculateCartTotals, formatPricePair } from '../utils/pricing';
import { FoodImage } from './FoodImage';

interface MenuViewProps {
  t: Translations;
  language: Language;
  currency: Currency;
  items: MenuItem[];
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onOpenCheckout: () => void;
}

const CATEGORIES: MenuCategory[] = ['all', 'burgers', 'lavash', 'drinks'];

export function MenuView({
  t,
  language,
  currency,
  items,
  cart,
  onAddToCart,
  onUpdateQty,
  onOpenCheckout,
}: MenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('all');
  const [query, setQuery] = useState('');

  const getQty = (id: string) => cart.find((c) => c.itemId === id)?.quantity ?? 0;

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const inName = item.name.toLowerCase().includes(q);
      const inAliases = item.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false;
      const inDesc = item.description[language].toLowerCase().includes(q);
      return inName || inAliases || inDesc;
    });
  }, [items, selectedCategory, query, language]);

  const burgers = filteredItems.filter((i) => i.category === 'burgers');
  const lavashes = filteredItems.filter((i) => i.category === 'lavash');
  const drinks = filteredItems.filter((i) => i.category === 'drinks');

  const totals = calculateCartTotals(cart);
  const totalPair = formatPricePair(totals.totalUzs, currency);

  const renderSection = (title: string, sectionItems: MenuItem[]) => {
    if (sectionItems.length === 0) return null;
    return (
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-5 rounded-full bg-[#B45309] dark:bg-[#F5B700]" aria-hidden="true" />
            <h2 className="font-display text-lg font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">{title}</h2>
          </div>
          <span className="text-xs font-medium text-stone-500 dark:text-stone-400 tabular-nums">
            {sectionItems.length} {t.menu.itemsCount}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sectionItems.map((item) => {
            const pair = formatPricePair(item.priceUzs, currency);
            const qty = getQty(item.id);
            return (
              <article
                key={item.id}
                className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-3.5 flex items-center gap-3.5 shadow-xs"
              >
                <FoodImage
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">
                      {item.name}
                    </h3>
                    {item.tag && (
                      <span className="text-[11px] font-semibold text-[#92400E] dark:text-[#FCD34D] shrink-0">
                        {item.tag[language]}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300 line-clamp-2">{item.description[language]}</p>

                  <div className="pt-1 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm sm:text-base font-extrabold text-[#1C1917] dark:text-[#F5B700] tabular-nums">
                        {pair.primary}
                      </p>
                      <p className="text-[11px] font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                        ≈ {pair.secondary}
                      </p>
                    </div>

                    {qty > 0 ? (
                      <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-800 rounded-xl p-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease ${item.name}`}
                          className="w-8 h-8 rounded-lg bg-white dark:bg-stone-700 hover:bg-stone-50 dark:hover:bg-stone-600 flex items-center justify-center text-[#1C1917] dark:text-[#F5F2EB] shadow-2xs cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase ${item.name}`}
                          className="w-8 h-8 rounded-lg bg-[#92400E] dark:bg-[#F5B700] hover:bg-[#78350F] dark:hover:bg-[#E5A900] text-white dark:text-[#1C1917] flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FEF3C7] dark:bg-[#3A2D12] hover:bg-[#F5B700] dark:hover:bg-[#F5B700] text-[#1C1917] dark:text-[#FDE68A] dark:hover:text-[#1C1917] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.menu.addBtn}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-5">
      {/* Golden Menu Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-[#B45309] via-[#CA8A04] to-[#EAB308] dark:from-[#78350F] dark:via-[#92400E] dark:to-[#B45309] text-white p-5 sm:p-6 shadow-sm">
        <p className="text-xs font-semibold text-amber-100">{t.menu.bannerHours}</p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
          {t.menu.bannerTitle}
        </h1>
        <p className="text-xs sm:text-sm text-amber-50/95 mt-1 max-w-2xl">{t.menu.bannerSub}</p>
      </section>

      {/* Search & Category Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#3F2A0B] dark:bg-[#F5B700] text-white dark:text-[#1C1917] shadow-xs'
                    : 'bg-white dark:bg-[#1D1A17] border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-600'
                }`}
              >
                {t.menu.categories[cat]}
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-64 shrink-0">
          <Search
            className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t.menu.searchPlaceholder}
            placeholder={t.menu.searchPlaceholder}
            className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#1D1A17] border border-stone-200 dark:border-stone-800 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
          />
        </div>
      </div>

      {/* Menu Sections */}
      {filteredItems.length === 0 ? (
        <div className="bg-white dark:bg-[#1D1A17] border border-stone-200 dark:border-stone-800 rounded-2xl p-8 text-center text-sm text-stone-600 dark:text-stone-300">
          {t.menu.noResults}
        </div>
      ) : (
        <div className="space-y-6">
          {renderSection(t.menu.burgersHeading, burgers)}
          {renderSection(t.menu.lavashHeading, lavashes)}
          {renderSection(t.menu.drinksHeading, drinks)}
        </div>
      )}

      {/* Inline Checkout Summary Bar (avoids exceeding mobile sticky height cap) */}
      {totals.itemCount > 0 && (
        <section className="bg-[#1C1917] dark:bg-[#26221E] border border-transparent dark:border-stone-700 text-white rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-3">
            <span className="relative w-11 h-11 rounded-xl bg-stone-800 flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5 text-[#F5B700]" aria-hidden="true" />
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#F5B700] text-[#1C1917] text-xs font-mono font-extrabold flex items-center justify-center">
                {totals.itemCount}
              </span>
            </span>
            <div>
              <p className="text-xs text-stone-300">
                {totals.itemCount} {t.menu.cartBarItems}
              </p>
              <p className="font-display text-lg font-extrabold tabular-nums">
                {totalPair.primary}{' '}
                <span className="text-xs font-mono font-normal text-[#F5B700]">
                  ({totalPair.secondary})
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCheckout}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F5B700] hover:bg-[#E5A900] text-[#1C1917] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.menu.checkoutBtn} →
          </button>
        </section>
      )}
    </div>
  );
}

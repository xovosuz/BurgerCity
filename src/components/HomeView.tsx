import {
  Baby,
  CalendarCheck,
  Car,
  Clock,
  CreditCard,
  MapPin,
  MessageSquareHeart,
  Minus,
  Plus,
  Sparkles,
  Star,
  Truck,
  User,
  Users,
  Utensils,
  Wine,
  Bath,
} from 'lucide-react';
import type { CartItem, Currency, Language, MenuItem, Review, TabId } from '../types/restaurant';
import type { Translations } from '../data/i18n';
import { ASSETS, DEAL_OF_THE_DAY } from '../data/menuData';
import { formatPricePair } from '../utils/pricing';
import { FoodImage } from './FoodImage';

interface HomeViewProps {
  t: Translations;
  language: Language;
  currency: Currency;
  popularItems: MenuItem[];
  cart: CartItem[];
  averageRating: number;
  reviewCount: number;
  latestReview?: Review;
  onAddToCart: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onNavigate: (tab: TabId) => void;
}

export function HomeView({
  t,
  language,
  currency,
  popularItems,
  cart,
  averageRating,
  reviewCount,
  latestReview,
  onAddToCart,
  onUpdateQty,
  onNavigate,
}: HomeViewProps) {
  const getQty = (id: string) => cart.find((c) => c.itemId === id)?.quantity ?? 0;
  const dealPrice = formatPricePair(DEAL_OF_THE_DAY.priceUzs, currency);
  const dealQty = getQty(DEAL_OF_THE_DAY.id);

  const featureCards = [
    { icon: User, label: t.features.popularityLabel, value: t.features.popularityValue },
    { icon: Wine, label: t.features.offeringsLabel, value: t.features.offeringsValue },
    { icon: Bath, label: t.features.amenitiesLabel, value: t.features.amenitiesValue },
    { icon: Sparkles, label: t.features.atmosphereLabel, value: t.features.atmosphereValue },
    { icon: Users, label: t.features.crowdLabel, value: t.features.crowdValue },
    { icon: CreditCard, label: t.features.paymentsLabel, value: t.features.paymentsValue },
    { icon: Baby, label: t.features.childrenLabel, value: t.features.childrenValue },
    { icon: Car, label: t.features.parkingLabel, value: t.features.parkingValue },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-3xl overflow-hidden bg-white dark:bg-[#1D1A17] border border-stone-200/80 dark:border-stone-800 shadow-sm">
        <div className="relative h-72 sm:h-80 lg:h-96">
          <FoodImage
            src={ASSETS.heroInterior}
            alt="Burger City interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />

          <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-medium text-white">
            <span className="bg-black/55 backdrop-blur-sm px-2.5 py-1.5 rounded-xl whitespace-nowrap shrink-0">
              {t.hero.openNow}
            </span>
            <span className="inline-flex items-center gap-1 bg-black/55 backdrop-blur-sm px-2.5 py-1.5 rounded-xl min-w-0 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#F5B700] shrink-0" aria-hidden="true" />
              <span className="truncate">{t.hero.locationShort}</span>
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight [text-wrap:balance]">
                {t.hero.headline}
              </h1>
              <p className="text-xs sm:text-sm text-stone-200 line-clamp-2">
                {t.hero.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="inline-flex items-center gap-1.5 bg-white dark:bg-[#1D1A17] text-[#1C1917] dark:text-[#F5F2EB] border border-transparent dark:border-stone-700 px-3 py-2 rounded-xl font-bold text-sm shadow-sm">
                <Star className="w-4 h-4 text-[#E5A900] fill-[#F5B700]" aria-hidden="true" />
                <span className="tabular-nums">{averageRating.toFixed(1)}</span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#F5B700] hover:bg-[#E5A900] text-[#1C1917] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.hero.ctaMenu}
              </button>
            </div>
          </div>
        </div>

        {/* Clean Metadata Strip */}
        <div className="px-4 py-3 bg-white dark:bg-[#1D1A17] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-stone-700 dark:text-stone-200 border-t border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-1.5 font-medium">
            <Clock className="w-4 h-4 text-[#B45309] dark:text-[#F5B700]" aria-hidden="true" />
            <span className="tabular-nums">{t.hero.hours}</span>
          </div>
          <span aria-hidden="true" className="text-stone-300 dark:text-stone-700 hidden sm:inline">·</span>
          <div className="flex items-center gap-1.5 font-medium">
            <Truck className="w-4 h-4 text-[#B45309] dark:text-[#F5B700]" aria-hidden="true" />
            <span>{t.hero.deliveryTime}</span>
          </div>
          <span aria-hidden="true" className="text-stone-300 dark:text-stone-700 hidden sm:inline">·</span>
          <div className="font-mono font-semibold text-xs text-stone-600 dark:text-stone-300">
            UZS / USD · {t.header.rateInfo}
          </div>
        </div>
      </section>

      {/* Quick Actions (3 cards) */}
      <section className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={() => onNavigate('menu')}
          className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs hover:bg-amber-50/90 dark:hover:bg-[#26221E] border border-stone-200/80 dark:border-stone-800 rounded-2xl p-3 sm:p-4 text-center flex flex-col items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer shadow-sm"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#F5C518] text-[#1C1917] flex items-center justify-center">
            <Utensils className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 max-w-full">
            <p className="font-display text-xs sm:text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">
              {t.quickActions.menuTitle}
            </p>
            <p className="text-[10px] sm:text-[11px] text-stone-500 dark:text-stone-400 truncate">
              {t.quickActions.menuSub}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('booking')}
          className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs hover:bg-stone-50 dark:hover:bg-[#26221E] border border-stone-200/80 dark:border-stone-800 rounded-2xl p-3 sm:p-4 text-center flex flex-col items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer shadow-sm"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-stone-100 dark:bg-stone-800 text-[#1C1917] dark:text-[#F5F2EB] flex items-center justify-center">
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 max-w-full">
            <p className="font-display text-xs sm:text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">
              {t.quickActions.bookTitle}
            </p>
            <p className="text-[10px] sm:text-[11px] text-stone-500 dark:text-stone-400 truncate">
              {t.quickActions.bookSub}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('reviews')}
          className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs hover:bg-stone-50 dark:hover:bg-[#26221E] border border-stone-200/80 dark:border-stone-800 rounded-2xl p-3 sm:p-4 text-center flex flex-col items-center gap-1.5 sm:gap-2 transition-colors cursor-pointer shadow-sm"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-stone-100 dark:bg-stone-800 text-[#1C1917] dark:text-[#F5F2EB] flex items-center justify-center">
            <MessageSquareHeart className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 max-w-full">
            <p className="font-display text-xs sm:text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] truncate">
              {t.quickActions.reviewsTitle}
            </p>
            <p className="text-[10px] sm:text-[11px] text-stone-500 dark:text-stone-400 truncate">
              {reviewCount}+ {t.quickActions.reviewsSub}
            </p>
          </div>
        </button>
      </section>

      {/* Deal of the Day + Desktop split with Book Table CTA */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <div className="lg:col-span-2 bg-[#FEF9E6] dark:bg-[#2A2212]/95 border border-[#F5B700]/45 dark:border-[#F5B700]/35 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-[#92400E] dark:text-[#FCD34D] tracking-wide">{t.home.dealBadge}</span>
            <span className="text-[#1C1917] dark:text-[#FDE68A] font-mono bg-[#F5B700]/30 dark:bg-[#F5B700]/20 px-2.5 py-0.5 rounded-md">
              {t.home.dealDiscount}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <FoodImage
              src={DEAL_OF_THE_DAY.image}
              alt={DEAL_OF_THE_DAY.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl shrink-0"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
                {t.home.dealTitle}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 line-clamp-2">
                {DEAL_OF_THE_DAY.description[language]}
              </p>
              <div className="pt-1 flex items-baseline gap-2">
                <span className="font-display text-base sm:text-lg font-extrabold text-[#1C1917] dark:text-[#F5B700] tabular-nums">
                  {dealPrice.primary}
                </span>
                <span className="text-xs font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                  ({dealPrice.secondary})
                </span>
              </div>
            </div>

            {dealQty > 0 ? (
              <div className="flex items-center gap-1.5 bg-white dark:bg-[#1D1A17] border border-stone-200 dark:border-stone-700 rounded-xl p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onUpdateQty(DEAL_OF_THE_DAY.id, -1)}
                  aria-label={`Remove ${DEAL_OF_THE_DAY.name}`}
                  className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-stone-100 dark:hover:bg-stone-800 text-[#1C1917] dark:text-[#F5F2EB] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-5 text-center text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] tabular-nums">{dealQty}</span>
                <button
                  type="button"
                  onClick={() => onUpdateQty(DEAL_OF_THE_DAY.id, 1)}
                  aria-label={`Add ${DEAL_OF_THE_DAY.name}`}
                  className="w-8 h-8 rounded-lg bg-[#F5B700] text-[#1C1917] flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onAddToCart(DEAL_OF_THE_DAY)}
                aria-label={`Add ${DEAL_OF_THE_DAY.name}`}
                className="w-11 h-11 rounded-full bg-[#F5B700] hover:bg-[#E5A900] text-[#1C1917] flex items-center justify-center shadow-xs shrink-0 transition-colors cursor-pointer"
              >
                <Plus className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Table booking callout */}
        <div className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="w-11 h-11 rounded-xl bg-[#FEF3C7] dark:bg-[#3A2D12] text-[#92400E] dark:text-[#FCD34D] flex items-center justify-center shrink-0">
              <CalendarCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                {t.home.bookBannerTitle}
              </h2>
              <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">{t.home.bookBannerSub}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('booking')}
            className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#F5B700] hover:bg-[#E5A900] text-[#1C1917] font-bold text-sm transition-colors cursor-pointer"
          >
            {t.home.bookBannerBtn}
          </button>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
            {t.home.popularTitle}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="text-sm font-semibold text-stone-700 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-[#F5B700] cursor-pointer"
          >
            {t.home.seeAll} →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {popularItems.map((item) => {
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
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="font-display text-sm sm:text-base font-extrabold text-[#1C1917] dark:text-[#F5B700] tabular-nums">
                        {pair.primary}
                      </span>
                      <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                        ({pair.secondary})
                      </span>
                    </div>

                    {qty > 0 ? (
                      <div className="flex items-center gap-1 bg-stone-100 dark:bg-stone-800 rounded-xl p-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Remove ${item.name}`}
                          className="w-8 h-8 rounded-lg bg-white dark:bg-stone-700 flex items-center justify-center text-[#1C1917] dark:text-[#F5F2EB] shadow-2xs cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-[#1C1917] dark:text-[#F5F2EB] tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Add ${item.name}`}
                          className="w-8 h-8 rounded-lg bg-[#F5B700] flex items-center justify-center text-[#1C1917] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-stone-100 dark:bg-stone-800 hover:bg-[#F5B700] dark:hover:bg-[#F5B700] text-[#1C1917] dark:text-[#F5F2EB] dark:hover:text-[#1C1917] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

      {/* Requested Restaurant Features & Atmosphere Grid (8 traits) */}
      <section className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
            {t.home.featuresTitle}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-300 mt-0.5">{t.home.featuresSubtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {featureCards.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.label}
                className="rounded-2xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200/70 dark:border-stone-700/80 p-3.5 flex flex-col gap-2"
              >
                <span className="w-8 h-8 rounded-xl bg-[#FEF3C7] dark:bg-[#3A2D12] text-[#92400E] dark:text-[#FCD34D] flex items-center justify-center">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400">{feat.label}</p>
                  <p className="text-xs sm:text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB] mt-0.5">
                    {feat.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Latest Guest Review Snippet */}
      {latestReview && (
        <section className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-stone-100 dark:bg-stone-800 font-display font-bold text-sm text-[#1C1917] dark:text-[#F5F2EB] flex items-center justify-center">
                {latestReview.initials}
              </span>
              <div>
                <p className="text-sm font-bold text-[#1C1917] dark:text-[#F5F2EB]">{latestReview.author}</p>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {t.home.latestReviewTitle} · {latestReview.createdAt}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5" aria-label={`${latestReview.rating} / 5`}>
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < latestReview.rating
                      ? 'text-[#E5A900] fill-[#F5B700]'
                      : 'text-stone-300 dark:text-stone-600'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">"{latestReview.comment}"</p>
        </section>
      )}
    </div>
  );
}

import { Flame, Moon, ShoppingBag, Sun } from 'lucide-react';
import type { Currency, Language, TabId, ThemeMode } from '../types/restaurant';
import { LANGUAGE_LABELS, type Translations } from '../data/i18n';

interface HeaderProps {
  t: Translations;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  currency: Currency;
  onChangeCurrency: (currency: Currency) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCheckout: () => void;
}

const LANGUAGES: Language[] = ['uz', 'ru', 'en', 'hi', 'ph'];
const TABS: TabId[] = ['home', 'menu', 'orders', 'booking', 'reviews'];

export function Header({
  t,
  activeTab,
  onSelectTab,
  language,
  onChangeLanguage,
  currency,
  onChangeCurrency,
  theme,
  onToggleTheme,
  cartCount,
  onOpenCheckout,
}: HeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/92 dark:bg-[#161311]/92 backdrop-blur-md border-b border-stone-200/80 dark:border-stone-800 transition-colors">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3 md:gap-8">
        {/* Zone 1: Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A900] rounded-lg py-1 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-xl bg-[#F5B700] text-[#1C1917] flex items-center justify-center shadow-sm">
            <Flame className="w-4 h-4 fill-current" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-[#1C1917] dark:text-[#F5F2EB]">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectTab(tab)}
                className={`relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1C1917] dark:text-[#F5F2EB]'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white'
                }`}
              >
                {t.nav[tab]}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#E5A900]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language (lg+), Currency, Theme Toggle, Cart CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="hidden lg:flex items-center bg-stone-200/70 dark:bg-stone-800 rounded-lg p-0.5"
          >
            {LANGUAGES.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeLanguage(lang)}
                className={`px-2 py-1 text-[11px] font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === lang
                    ? 'bg-[#F5B700] text-[#1C1917] shadow-xs'
                    : 'text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white'
                }`}
              >
                {LANGUAGE_LABELS[lang]}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Currency"
            className="flex items-center bg-stone-200/70 dark:bg-stone-800 rounded-lg p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeCurrency('UZS')}
              className={`px-2 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                currency === 'UZS'
                  ? 'bg-white dark:bg-stone-700 text-[#1C1917] dark:text-[#F5F2EB] shadow-xs'
                  : 'text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              UZS
            </button>
            <button
              type="button"
              onClick={() => onChangeCurrency('USD')}
              className={`px-2 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                currency === 'USD'
                  ? 'bg-white dark:bg-stone-700 text-[#1C1917] dark:text-[#F5F2EB] shadow-xs'
                  : 'text-stone-600 dark:text-stone-300 hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              USD
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-stone-200/70 dark:bg-stone-800 hover:bg-stone-300/70 dark:hover:bg-stone-700 text-[#1C1917] dark:text-[#F5B700] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCheckout}
            aria-label={`${t.menu.checkoutBtn} (${cartCount})`}
            className="relative min-h-[40px] min-w-[40px] px-3 py-1.5 rounded-xl bg-[#1C1917] dark:bg-[#F5B700] text-white dark:text-[#1C1917] text-xs font-semibold flex items-center gap-1.5 hover:bg-stone-800 dark:hover:bg-[#E5A900] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 text-[#F5B700] dark:text-[#1C1917]" aria-hidden="true" />
            <span className="tabular-nums font-mono">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

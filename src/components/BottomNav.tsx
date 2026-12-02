import { CalendarCheck, Home, MessageSquareHeart, ReceiptText, Utensils } from 'lucide-react';
import type { TabId } from '../types/restaurant';
import type { Translations } from '../data/i18n';

interface BottomNavProps {
  t: Translations;
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  activeOrdersCount: number;
}

export function BottomNav({
  t,
  activeTab,
  onSelectTab,
  activeOrdersCount,
}: BottomNavProps) {
  const items: Array<{ id: TabId; label: string; icon: typeof Home; badge?: number }> = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'menu', label: t.nav.menu, icon: Utensils },
    { id: 'orders', label: t.nav.orders, icon: ReceiptText, badge: activeOrdersCount },
    { id: 'booking', label: t.nav.booking, icon: CalendarCheck },
    { id: 'reviews', label: t.nav.reviews, icon: MessageSquareHeart },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-[60px] bg-white/95 dark:bg-[#161311]/95 backdrop-blur-md border-t border-stone-200 dark:border-stone-800 px-1 transition-colors"
    >
      <div className="grid grid-cols-5 h-full max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-2xl my-1 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#1C1917] dark:text-[#F5F2EB] font-bold'
                  : 'text-stone-600 dark:text-stone-400 hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
              }`}
            >
              <div
                className={`relative w-9 h-7 rounded-full flex items-center justify-center transition-colors ${
                  isActive ? 'bg-[#F5C518] text-[#1C1917] shadow-xs' : ''
                }`}
              >
                <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                {item.badge && item.badge > 0 ? (
                  <span className="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#1C1917] dark:bg-white text-[#F5C518] dark:text-[#1C1917] text-[10px] font-mono font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className="text-[10px] leading-tight truncate max-w-full px-0.5">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

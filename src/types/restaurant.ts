export type Language = 'uz' | 'ru' | 'en' | 'hi' | 'ph';

export type Currency = 'UZS' | 'USD';

export type ThemeMode = 'light' | 'dark';

export type TabId = 'home' | 'menu' | 'orders' | 'booking' | 'reviews';

export type MenuCategory = 'all' | 'burgers' | 'lavash' | 'drinks';

export type PaymentMethod = 'cash' | 'click' | 'payme' | 'debit';

export type OrderStatus = 'preparing' | 'delivering' | 'delivered';

export type GuestOption = '1' | '2-4' | '5+';

export type SeatingZone = 'main' | 'window' | 'terrace';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
  hi: string;
  ph: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  name: string;
  aliases?: string[];
  description: LocalizedText;
  priceUzs: number;
  image: string;
  tag?: LocalizedText;
  popular?: boolean;
}

export interface CartItem {
  itemId: string;
  name: string;
  priceUzs: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  deliveryFeeUzs: number;
  totalUzs: number;
  paymentMethod: PaymentMethod;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  note?: string;
}

export interface Reservation {
  id: string;
  bookingCode: string;
  dateLabel: string;
  dateIso: string;
  time: string;
  guests: GuestOption;
  zone: SeatingZone;
  kidsChair: boolean;
  quietArea: boolean;
  customerName: string;
  customerPhone: string;
  createdAt: string;
}

export interface GifOption {
  id: string;
  label: LocalizedText;
  dataUrl: string;
}

export interface Review {
  id: string;
  author: string;
  initials: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpfulCount: number;
  helpfulByUser?: boolean;
  gifUrl?: string;
  gifLabel?: string;
  photoUrl?: string;
  serviceTag?: LocalizedText;
  verified?: boolean;
}

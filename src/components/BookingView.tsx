import { useState, type FormEvent } from 'react';
import {
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Sofa,
  Star,
  Trash2,
  User,
  Users,
  Trees,
  SquareSplitHorizontal,
} from 'lucide-react';
import type { GuestOption, Reservation, SeatingZone } from '../types/restaurant';
import type { Translations } from '../data/i18n';
import { ASSETS } from '../data/menuData';
import { FoodImage } from './FoodImage';

interface BookingViewProps {
  t: Translations;
  reservations: Reservation[];
  onCreateReservation: (payload: Omit<Reservation, 'id' | 'bookingCode' | 'createdAt'>) => Reservation;
  onCancelReservation: (id: string) => void;
}

const TIME_SLOTS = ['12:00', '14:00', '18:30', '20:00'];

export function BookingView({
  t,
  reservations,
  onCreateReservation,
  onCancelReservation,
}: BookingViewProps) {
  const dateOptions = [
    { key: 'today', label: t.booking.days.today, dateText: '15 Noy', iso: '2026-11-15' },
    { key: 'tomorrow', label: t.booking.days.tomorrow, dateText: '16 Noy', iso: '2026-11-16' },
    { key: 'dayAfter', label: t.booking.days.dayAfter, dateText: '17 Noy', iso: '2026-11-17' },
    { key: 'weekend', label: t.booking.days.weekend, dateText: '18 Noy', iso: '2026-11-18' },
  ];

  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [selectedTime, setSelectedTime] = useState('18:30');
  const [guests, setGuests] = useState<GuestOption>('2-4');
  const [zone, setZone] = useState<SeatingZone>('main');
  const [kidsChair, setKidsChair] = useState(false);
  const [quietArea, setQuietArea] = useState(true);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('+998 ');
  const [error, setError] = useState('');
  const [justBooked, setJustBooked] = useState<Reservation | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || customerPhone.replace(/\D/g, '').length < 9) {
      setError(t.booking.validationError);
      return;
    }
    setError('');
    const chosenDate = dateOptions[selectedDateIdx] ?? dateOptions[0];
    const created = onCreateReservation({
      dateLabel: `${chosenDate.label} (${chosenDate.dateText})`,
      dateIso: chosenDate.iso,
      time: selectedTime,
      guests,
      zone,
      kidsChair,
      quietArea,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
    });
    setJustBooked(created);
    setCustomerName('');
    setCustomerPhone('+998 ');
  };

  const guestOptions: Array<{ id: GuestOption; label: string; icon: typeof User }> = [
    { id: '1', label: t.booking.guests.one, icon: User },
    { id: '2-4', label: t.booking.guests.twoToFour, icon: Users },
    { id: '5+', label: t.booking.guests.fivePlus, icon: Users },
  ];

  const zoneOptions: Array<{ id: SeatingZone; label: string; icon: typeof Sofa }> = [
    { id: 'main', label: t.booking.zones.main, icon: Sofa },
    { id: 'window', label: t.booking.zones.window, icon: SquareSplitHorizontal },
    { id: 'terrace', label: t.booking.zones.terrace, icon: Trees },
  ];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold text-[#1C1917] dark:text-[#F5F2EB]">
          {t.booking.pageTitle}
        </h1>
      </div>

      {/* Restaurant Banner + Address */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-stretch">
        <div className="lg:col-span-3 space-y-3">
          <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-stone-200/80 dark:border-stone-800 shadow-xs">
            <FoodImage
              src={ASSETS.heroInterior}
              alt="Burger City dining hall"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 bg-[#F5B700] text-[#1C1917] text-xs font-bold px-2.5 py-1 rounded-lg">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.booking.availableBadge}
                </span>
                <p className="font-display text-xl font-extrabold text-white mt-1.5">
                  {t.brandName}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 bg-black/55 backdrop-blur-xs text-white text-xs font-bold px-2.5 py-1.5 rounded-lg">
                <Star className="w-3.5 h-3.5 text-[#F5B700] fill-[#F5B700]" aria-hidden="true" />
                4.9
              </span>
            </div>
          </div>

          <div className="bg-[#FEF3C7]/80 dark:bg-[#2A2212] border border-[#F5B700]/40 dark:border-[#F5B700]/30 rounded-2xl p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#1C1917] dark:text-[#F5F2EB]">
            <MapPin className="w-4 h-4 text-[#B45309] dark:text-[#F5B700] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="font-bold">{t.booking.addressPrefix}</strong> {t.booking.addressText}
            </p>
          </div>
        </div>

        {/* Active / Confirmed Bookings Summary on Desktop right column */}
        <div className="lg:col-span-2 bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-xs">
          <div className="space-y-3">
            <h2 className="font-display text-base font-bold text-[#1C1917] dark:text-[#F5F2EB]">
              {t.booking.myBookingsTitle} ({reservations.length})
            </h2>
            {reservations.length === 0 ? (
              <p className="text-xs text-stone-500 dark:text-stone-400">{t.booking.footerNote}</p>
            ) : (
              <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {reservations.map((res) => (
                  <div
                    key={res.id}
                    className="rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200/70 dark:border-stone-700/80 p-3 flex items-start justify-between gap-2"
                  >
                    <div className="space-y-0.5 text-xs">
                      <p className="font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                        {res.bookingCode} · {res.dateLabel} · {res.time}
                      </p>
                      <p className="text-stone-600 dark:text-stone-300">
                        {res.customerName} · {res.guests} · {t.booking.zones[res.zone]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCancelReservation(res.id)}
                      aria-label={`${t.booking.cancelBooking} ${res.bookingCode}`}
                      className="p-1.5 rounded-lg text-stone-500 dark:text-stone-400 hover:text-rose-700 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          {justBooked && (
            <div
              role="status"
              className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 p-3 text-xs text-emerald-900 dark:text-emerald-200 font-semibold"
            >
              {t.booking.confirmedTitle} ({justBooked.bookingCode} · {justBooked.time})
            </div>
          )}
        </div>
      </div>

      {/* 5-Step Reservation Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Step 1: Date & Time */}
          <div className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#F5B700] text-[#1C1917] text-xs font-extrabold flex items-center justify-center">
                  1
                </span>
                {t.booking.step1Title}
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400 font-mono">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                10:00 - 23:00
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {dateOptions.map((d, idx) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setSelectedDateIdx(idx)}
                  className={`py-2 px-1.5 rounded-xl text-center border transition-colors cursor-pointer ${
                    selectedDateIdx === idx
                      ? 'bg-[#F5B700] border-[#F5B700] text-[#1C1917]'
                      : 'bg-[#FAF7F0] dark:bg-[#26221E] border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500'
                  }`}
                >
                  <span className="block text-[11px] font-medium">{d.label}</span>
                  <span className="block text-xs font-bold mt-0.5 tabular-nums">{d.dateText}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedTime(slot)}
                  className={`min-h-[40px] rounded-xl text-xs sm:text-sm font-bold border tabular-nums transition-colors cursor-pointer ${
                    selectedTime === slot
                      ? 'bg-[#F5B700] border-[#F5B700] text-[#1C1917]'
                      : 'bg-[#FAF7F0] dark:bg-[#26221E] border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:border-stone-400 dark:hover:border-stone-500'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2 & 3: Guests & Zone */}
          <div className="space-y-4">
            <div className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
              <h2 className="font-display text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#F5B700] text-[#1C1917] text-xs font-extrabold flex items-center justify-center">
                  2
                </span>
                {t.booking.step2Title}
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {guestOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = guests === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGuests(opt.id)}
                      className={`py-2.5 px-2 rounded-xl border flex flex-col items-center gap-1 text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FEF9E6] dark:bg-[#2A2212] border-[#F5B700] text-[#1C1917] dark:text-[#F5F2EB]'
                          : 'bg-[#FAF7F0] dark:bg-[#26221E] border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? 'text-[#B45309] dark:text-[#F5B700]' : 'text-stone-500 dark:text-stone-400'}`} />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
              <h2 className="font-display text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#F5B700] text-[#1C1917] text-xs font-extrabold flex items-center justify-center">
                  3
                </span>
                {t.booking.step3Title}
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {zoneOptions.map((opt) => {
                  const Icon = opt.icon;
                  const active = zone === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setZone(opt.id)}
                      className={`py-2.5 px-2 rounded-xl border flex flex-col items-center gap-1 text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FEF9E6] dark:bg-[#2A2212] border-[#F5B700] text-[#1C1917] dark:text-[#F5F2EB]'
                          : 'bg-[#FAF7F0] dark:bg-[#26221E] border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-400 dark:hover:border-stone-500'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? 'text-[#B45309] dark:text-[#F5B700]' : 'text-stone-500 dark:text-stone-400'}`} />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Step 4: Amenities */}
          <div className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
            <h2 className="font-display text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F5B700] text-[#1C1917] text-xs font-extrabold flex items-center justify-center">
                4
              </span>
              {t.booking.step4Title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB] cursor-pointer">
                <input
                  type="checkbox"
                  checked={kidsChair}
                  onChange={(e) => setKidsChair(e.target.checked)}
                  className="sr-only"
                />
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                    kidsChair ? 'bg-[#F5B700] border-[#F5B700]' : 'bg-white dark:bg-stone-800 border-stone-300 dark:border-stone-600'
                  }`}
                >
                  {kidsChair && <Check className="w-3.5 h-3.5 text-[#1C1917]" />}
                </span>
                <span>{t.booking.amenities.kidsChair}</span>
              </label>

              <label className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB] cursor-pointer">
                <input
                  type="checkbox"
                  checked={quietArea}
                  onChange={(e) => setQuietArea(e.target.checked)}
                  className="sr-only"
                />
                <span
                  className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                    quietArea ? 'bg-[#F5B700] border-[#F5B700]' : 'bg-white dark:bg-stone-800 border-stone-300 dark:border-stone-600'
                  }`}
                >
                  {quietArea && <Check className="w-3.5 h-3.5 text-[#1C1917]" />}
                </span>
                <span>{t.booking.amenities.quietArea}</span>
              </label>
            </div>
          </div>

          {/* Step 5: Contact Details */}
          <div className="bg-white/95 dark:bg-[#1D1A17]/95 backdrop-blur-xs border border-stone-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
            <h2 className="font-display text-sm sm:text-base font-bold text-[#1C1917] dark:text-[#F5F2EB] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#F5B700] text-[#1C1917] text-xs font-extrabold flex items-center justify-center">
                5
              </span>
              {t.booking.step5Title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="booking-name" className="sr-only">
                  {t.booking.nameLabel}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.booking.nameLabel}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                />
              </div>
              <div className="relative">
                <label htmlFor="booking-phone" className="sr-only">
                  {t.booking.phoneLabel}
                </label>
                <Phone
                  className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="booking-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+998 90 987 65 43"
                  className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-xl bg-[#FAF7F0] dark:bg-[#26221E] border border-stone-200 dark:border-stone-700 text-sm text-[#1C1917] dark:text-[#F5F2EB] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#F5B700]"
                />
              </div>
            </div>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-xs font-semibold text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <div className="space-y-2 text-center">
          <button
            type="submit"
            className="w-full min-h-[48px] py-3 rounded-2xl bg-[#F5B700] hover:bg-[#E5A900] text-[#1C1917] font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
            {t.booking.submitBtn}
          </button>
          <p className="text-xs text-stone-500 dark:text-stone-400">{t.booking.footerNote}</p>
        </div>
      </form>
    </div>
  );
}

import type { Language } from '../types/restaurant';

export interface Translations {
  brandName: string;
  nav: {
    home: string;
    menu: string;
    orders: string;
    booking: string;
    reviews: string;
  };
  header: {
    rateInfo: string;
  };
  hero: {
    openNow: string;
    hours: string;
    deliveryTime: string;
    locationShort: string;
    headline: string;
    subtitle: string;
    ctaMenu: string;
    ctaBook: string;
  };
  quickActions: {
    menuTitle: string;
    menuSub: string;
    bookTitle: string;
    bookSub: string;
    reviewsTitle: string;
    reviewsSub: string;
  };
  home: {
    dealBadge: string;
    dealDiscount: string;
    dealTitle: string;
    dealDesc: string;
    popularTitle: string;
    seeAll: string;
    featuresTitle: string;
    featuresSubtitle: string;
    latestReviewTitle: string;
    bookBannerTitle: string;
    bookBannerSub: string;
    bookBannerBtn: string;
  };
  features: {
    popularityLabel: string;
    popularityValue: string;
    offeringsLabel: string;
    offeringsValue: string;
    amenitiesLabel: string;
    amenitiesValue: string;
    atmosphereLabel: string;
    atmosphereValue: string;
    crowdLabel: string;
    crowdValue: string;
    paymentsLabel: string;
    paymentsValue: string;
    childrenLabel: string;
    childrenValue: string;
    parkingLabel: string;
    parkingValue: string;
  };
  menu: {
    bannerHours: string;
    bannerTitle: string;
    bannerSub: string;
    searchPlaceholder: string;
    categories: {
      all: string;
      burgers: string;
      lavash: string;
      drinks: string;
    };
    burgersHeading: string;
    lavashHeading: string;
    drinksHeading: string;
    itemsCount: string;
    addBtn: string;
    noResults: string;
    cartBarItems: string;
    checkoutBtn: string;
    clearCart: string;
  };
  checkout: {
    title: string;
    itemsLabel: string;
    subtotal: string;
    delivery: string;
    free: string;
    total: string;
    paymentTitle: string;
    paymentMethods: {
      cash: string;
      click: string;
      payme: string;
      debit: string;
    };
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    noteLabel: string;
    notePlaceholder: string;
    submitOrder: string;
    validationError: string;
  };
  orders: {
    pageTitle: string;
    activeOrderTitle: string;
    orderPrefix: string;
    deliveryFeeLabel: string;
    steps: {
      preparing: string;
      delivering: string;
      delivered: string;
    };
    advanceStatus: string;
    historyTitle: string;
    reorderBtn: string;
    emptyOrders: string;
    goToMenu: string;
    cartReadyTitle: string;
    openCheckout: string;
  };
  booking: {
    pageTitle: string;
    availableBadge: string;
    addressPrefix: string;
    addressText: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    step4Title: string;
    step5Title: string;
    days: {
      today: string;
      tomorrow: string;
      dayAfter: string;
      weekend: string;
    };
    guests: {
      one: string;
      twoToFour: string;
      fivePlus: string;
    };
    zones: {
      main: string;
      window: string;
      terrace: string;
    };
    amenities: {
      kidsChair: string;
      quietArea: string;
    };
    nameLabel: string;
    phoneLabel: string;
    submitBtn: string;
    footerNote: string;
    confirmedTitle: string;
    myBookingsTitle: string;
    cancelBooking: string;
    validationError: string;
  };
  reviews: {
    pageTitle: string;
    summaryTitle: string;
    basedOn: string;
    leaveReviewTitle: string;
    fastBadge: string;
    yourRating: string;
    authorLabel: string;
    authorPlaceholder: string;
    commentPlaceholder: string;
    addGifBtn: string;
    removeGifBtn: string;
    submitBtn: string;
    gifModalTitle: string;
    gifPresetsTab: string;
    gifUrlTab: string;
    gifUploadLabel: string;
    gifUrlPlaceholder: string;
    applyGifUrl: string;
    invalidGifError: string;
    listTitle: string;
    sortBest: string;
    sortNewest: string;
    helpful: string;
    validationError: string;
  };
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  uz: 'UZ',
  ru: 'RU',
  en: 'EN',
  hi: 'HI',
  ph: 'PH',
};

export const TRANSLATIONS: Record<Language, Translations> = {
  uz: {
    brandName: 'Burger City',
    nav: {
      home: 'Asosiy',
      menu: 'Menyu',
      orders: 'Buyurtmalar',
      booking: 'Band qilish',
      reviews: 'Sharhlar',
    },
    header: {
      rateInfo: '1 USD = 12,700 UZS',
    },
    hero: {
      openNow: 'Ochiq · Buyurtma bering',
      hours: '10:00 – 23:00',
      deliveryTime: '~25 daq',
      locationShort: 'Xovos tumani, Xovos City',
      headline: 'Shinam muhit & mazali burgerlar',
      subtitle: 'Yangi pishirilgan burgerlar, tandir lavashlar va issiq xod-doklar bir necha daqiqada dasturxoningizda.',
      ctaMenu: 'Taomnomani ko‘rish',
      ctaBook: 'Joy band qilish',
    },
    quickActions: {
      menuTitle: 'Taomnoma',
      menuSub: 'Burger & Lavashlar',
      bookTitle: 'Joy band qilish',
      bookSub: 'Stol bronlash',
      reviewsTitle: 'Sharhlar',
      reviewsSub: '5 yulduzli fikrlar',
    },
    home: {
      dealBadge: 'Kun taklifi',
      dealDiscount: '-20%',
      dealTitle: 'Gam Burger Combo Max',
      dealDesc: 'Shirali mol go‘shti kotleti, qarsildoq fri kartoshka va muzdek ichimlik',
      popularTitle: 'Mashhur taomlar',
      seeAll: 'Barchasi',
      featuresTitle: 'Restoran qulayliklari va muhit',
      featuresSubtitle: 'Burger City mehmonlari uchun yaratilgan barcha sharoitlar',
      latestReviewTitle: 'So‘nggi mijoz fikri',
      bookBannerTitle: 'Bugunga stol kerakmi?',
      bookBannerSub: 'Navbatsiz o‘tirish uchun oldindan band qiling',
      bookBannerBtn: 'Band qilish',
    },
    features: {
      popularityLabel: 'Ommabopligi',
      popularityValue: 'Yolg‘iz ovqatlanish',
      offeringsLabel: 'Takliflar',
      offeringsValue: 'Spirtli ichimliklar',
      amenitiesLabel: 'Qulayliklar',
      amenitiesValue: 'Hojatxona',
      atmosphereLabel: 'Muhit',
      atmosphereValue: 'Odatiy · Shinam',
      crowdLabel: 'Tashrif buyuruvchilar',
      crowdValue: 'Guruhlar uchun',
      paymentsLabel: 'To‘lovlar',
      paymentsValue: 'Debet kartalar',
      childrenLabel: 'Bolalar',
      childrenValue: 'Bolalar uchun yaxshi',
      parkingLabel: 'Avtoturargoh',
      parkingValue: 'Ko‘chada bepul',
    },
    menu: {
      bannerHours: 'Ish vaqti: 10:00 – 23:00',
      bannerTitle: 'Burger City Menyusi',
      bannerSub: 'Eng mazali burgerlar, sersuv lavashlar va tetiklashtiruvchi ichimliklar',
      searchPlaceholder: 'Taom nomini qidiring...',
      categories: {
        all: 'Barchasi',
        burgers: 'Burgerlar & Xod-Dok',
        lavash: 'Lavashlar',
        drinks: 'Ichimliklar',
      },
      burgersHeading: 'Burgerlar & Xod-Dok',
      lavashHeading: 'Lavashlar',
      drinksHeading: 'Ichimliklar',
      itemsCount: 'ta taom',
      addBtn: '+ Qo‘shish',
      noResults: 'So‘rov bo‘yicha taom topilmadi.',
      cartBarItems: 'ta taom tanlandi',
      checkoutBtn: 'Buyurtma berish',
      clearCart: 'Tozalash',
    },
    checkout: {
      title: 'Onlayn buyurtmani rasmiylashtirish',
      itemsLabel: 'Tanlangan taomlar',
      subtotal: 'Taomlar narxi',
      delivery: 'Kuryer xizmati',
      free: 'Bepul',
      total: 'Jami to‘lov',
      paymentTitle: 'To‘lov usuli',
      paymentMethods: {
        cash: 'Naqd',
        click: 'Click',
        payme: 'Payme',
        debit: 'Debet karta',
      },
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Alisher Navro‘zov',
      phoneLabel: 'Telefon raqamingiz',
      phonePlaceholder: '+998 90 123 45 67',
      addressLabel: 'Yetkazib berish manzili',
      addressPlaceholder: 'Xovos tumani, ko‘cha va uy raqami',
      noteLabel: 'Izoh (ixtiyoriy)',
      notePlaceholder: 'Sous yoki qo‘shimcha istaklar...',
      submitOrder: 'Buyurtmani tasdiqlash',
      validationError: 'Iltimos, ism, telefon raqami va manzilni to‘liq kiriting.',
    },
    orders: {
      pageTitle: 'Buyurtmalarim',
      activeOrderTitle: 'Faol buyurtma',
      orderPrefix: 'Buyurtma',
      deliveryFeeLabel: 'Kuryer xizmati',
      steps: {
        preparing: 'Tayyorlanmoqda',
        delivering: 'Kuryer yo‘lda',
        delivered: 'Yetkazildi',
      },
      advanceStatus: 'Holatni yangilash',
      historyTitle: 'Tarix',
      reorderBtn: 'Qayta buyurtma qilish',
      emptyOrders: 'Hozircha buyurtmalar tarixi bo‘sh.',
      goToMenu: 'Menyuga o‘tish',
      cartReadyTitle: 'Savatdagi buyurtmangiz',
      openCheckout: 'Rasmiylashtirish',
    },
    booking: {
      pageTitle: 'Joy band qilish',
      availableBadge: 'Joylar mavjud',
      addressPrefix: 'Manzil:',
      addressText: 'Xovos tumani, Xovos City taraf, 1-Sonli sport maktabiga bormasdan.',
      step1Title: 'Sana va Vaqt',
      step2Title: 'Mehmonlar soni',
      step3Title: 'Stol zonasi',
      step4Title: 'Qulayliklar',
      step5Title: 'Aloqa ma’lumotlari',
      days: {
        today: 'Bugun',
        tomorrow: 'Ertaga',
        dayAfter: 'Indinga',
        weekend: 'Dam olish',
      },
      guests: {
        one: '1 kishi',
        twoToFour: '2-4 kishi',
        fivePlus: '5+ kishi',
      },
      zones: {
        main: 'Asosiy zal',
        window: 'Deraza yoni',
        terrace: 'Terrassa',
      },
      amenities: {
        kidsChair: 'Bolalar o‘rindig‘i',
        quietArea: 'Tinch hudud',
      },
      nameLabel: 'Ismingiz',
      phoneLabel: 'Telefon raqamingiz',
      submitBtn: 'Stolni band qilish',
      footerNote: 'Bron qilish bepul va tasdiqlash kodi darhol beriladi',
      confirmedTitle: 'Stolingiz muvaffaqiyatli band qilindi!',
      myBookingsTitle: 'Mening band qilgan stollarim',
      cancelBooking: 'Bekor qilish',
      validationError: 'Iltimos, ismingiz va telefon raqamingizni kiriting.',
    },
    reviews: {
      pageTitle: 'Sharhlar',
      summaryTitle: 'Mijozlar bahosi',
      basedOn: 'ta real sharhlar asosida',
      leaveReviewTitle: 'Sharh qoldirish',
      fastBadge: 'Tezkor',
      yourRating: 'Bahongiz:',
      authorLabel: 'Ismingiz',
      authorPlaceholder: 'Ismingizni kiriting',
      commentPlaceholder: 'Taassurotlaringizni yozing...',
      addGifBtn: 'GIF qo‘shish',
      removeGifBtn: 'GIFni olib tashlash',
      submitBtn: 'Yuborish',
      gifModalTitle: 'Sharhga GIF tanlang',
      gifPresetsTab: 'Tayyor GIFlar',
      gifUrlTab: 'Havola / Fayl',
      gifUploadLabel: 'Qurilmadan GIF yuklash',
      gifUrlPlaceholder: 'https://.../animatsiya.gif',
      applyGifUrl: 'Biriktirish',
      invalidGifError: 'To‘g‘ri GIF havolasi yoki faylini tanlang.',
      listTitle: 'Sharhlar',
      sortBest: 'Eng saralari',
      sortNewest: 'Eng yangilari',
      helpful: 'Foydali',
      validationError: 'Iltimos, kamida 1 yulduzcha bering va fikringizni yoki GIF qo‘shing.',
    },
  },
  ru: {
    brandName: 'Burger City',
    nav: {
      home: 'Главная',
      menu: 'Меню',
      orders: 'Заказы',
      booking: 'Бронь',
      reviews: 'Отзывы',
    },
    header: {
      rateInfo: '1 USD = 12,700 UZS',
    },
    hero: {
      openNow: 'Открыто · Закажите сейчас',
      hours: '10:00 – 23:00',
      deliveryTime: '~25 мин',
      locationShort: 'Хавасский р-н, Хавас Сити',
      headline: 'Уютная атмосфера и сочные бургеры',
      subtitle: 'Свежие бургеры, тандырный лаваш и королевские хот-доги с быстрой доставкой к вашему столу.',
      ctaMenu: 'Открыть меню',
      ctaBook: 'Забронировать стол',
    },
    quickActions: {
      menuTitle: 'Меню',
      menuSub: 'Бургеры и Лаваш',
      bookTitle: 'Бронь стола',
      bookSub: 'Выбор зоны',
      reviewsTitle: 'Отзывы',
      reviewsSub: 'Оценка гостей',
    },
    home: {
      dealBadge: 'Блюдо дня',
      dealDiscount: '-20%',
      dealTitle: 'Gam Burger Combo Max',
      dealDesc: 'Сочная котлета из говядины, хрустящий картофель фри и прохладный напиток',
      popularTitle: 'Популярные блюда',
      seeAll: 'Все блюда',
      featuresTitle: 'Удобства и атмосфера',
      featuresSubtitle: 'Всё, что нужно для комфортного отдыха в Burger City',
      latestReviewTitle: 'Свежий отзыв гостя',
      bookBannerTitle: 'Нужен столик на сегодня?',
      bookBannerSub: 'Забронируйте заранее, чтобы не ждать в очереди',
      bookBannerBtn: 'Забронировать',
    },
    features: {
      popularityLabel: 'Популярно для',
      popularityValue: 'Обед в одиночку',
      offeringsLabel: 'Предложения',
      offeringsValue: 'Алкогольные напитки',
      amenitiesLabel: 'Удобства',
      amenitiesValue: 'Туалет',
      atmosphereLabel: 'Атмосфера',
      atmosphereValue: 'Непринуждённо · Уютно',
      crowdLabel: 'Посетители',
      crowdValue: 'Для компаний',
      paymentsLabel: 'Оплата',
      paymentsValue: 'Дебетовые карты',
      childrenLabel: 'Для детей',
      childrenValue: 'Подходит для детей',
      parkingLabel: 'Парковка',
      parkingValue: 'Бесплатно на улице',
    },
    menu: {
      bannerHours: 'Режим работы: 10:00 – 23:00',
      bannerTitle: 'Меню Burger City',
      bannerSub: 'Фирменные бургеры, ароматный лаваш и освежающие напитки',
      searchPlaceholder: 'Поиск по меню...',
      categories: {
        all: 'Все',
        burgers: 'Бургеры и Хот-Доги',
        lavash: 'Лаваш',
        drinks: 'Напитки',
      },
      burgersHeading: 'Бургеры и Хот-Доги',
      lavashHeading: 'Лаваш',
      drinksHeading: 'Напитки',
      itemsCount: 'блюд',
      addBtn: '+ Добавить',
      noResults: 'По вашему запросу ничего не найдено.',
      cartBarItems: 'блюд выбрано',
      checkoutBtn: 'Оформить',
      clearCart: 'Очистить',
    },
    checkout: {
      title: 'Оформление онлайн-заказа',
      itemsLabel: 'Выбранные блюда',
      subtotal: 'Сумма заказа',
      delivery: 'Доставка курьером',
      free: 'Бесплатно',
      total: 'Итого к оплате',
      paymentTitle: 'Способ оплаты',
      paymentMethods: {
        cash: 'Наличные',
        click: 'Click',
        payme: 'Payme',
        debit: 'Дебетовая карта',
      },
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Алишер Наврузов',
      phoneLabel: 'Телефон',
      phonePlaceholder: '+998 90 123 45 67',
      addressLabel: 'Адрес доставки',
      addressPlaceholder: 'Улица, дом, ориентир',
      noteLabel: 'Комментарий',
      notePlaceholder: 'Пожелания к заказу...',
      submitOrder: 'Подтвердить заказ',
      validationError: 'Пожалуйста, укажите имя, телефон и адрес доставки.',
    },
    orders: {
      pageTitle: 'Мои заказы',
      activeOrderTitle: 'Активный заказ',
      orderPrefix: 'Заказ',
      deliveryFeeLabel: 'Доставка',
      steps: {
        preparing: 'Готовится',
        delivering: 'Курьер в пути',
        delivered: 'Доставлен',
      },
      advanceStatus: 'Обновить статус',
      historyTitle: 'История заказов',
      reorderBtn: 'Повторить заказ',
      emptyOrders: 'История заказов пока пуста.',
      goToMenu: 'Перейти в меню',
      cartReadyTitle: 'Ваш текущий выбор в корзине',
      openCheckout: 'Оформить заказ',
    },
    booking: {
      pageTitle: 'Бронирование стола',
      availableBadge: 'Есть свободные места',
      addressPrefix: 'Адрес:',
      addressText: 'Хавасский район, сторона Хавас Сити, не доезжая до спортшколы №1.',
      step1Title: 'Дата и время',
      step2Title: 'Количество гостей',
      step3Title: 'Зона зала',
      step4Title: 'Дополнительно',
      step5Title: 'Контактные данные',
      days: {
        today: 'Сегодня',
        tomorrow: 'Завтра',
        dayAfter: 'Послезавтра',
        weekend: 'Выходные',
      },
      guests: {
        one: '1 гость',
        twoToFour: '2-4 гостя',
        fivePlus: '5+ гостей',
      },
      zones: {
        main: 'Основной зал',
        window: 'У окна',
        terrace: 'Терраса',
      },
      amenities: {
        kidsChair: 'Детский стульчик',
        quietArea: 'Тихая зона',
      },
      nameLabel: 'Имя',
      phoneLabel: 'Номер телефона',
      submitBtn: 'Забронировать стол',
      footerNote: 'Бронирование бесплатное, код подтверждения приходит сразу',
      confirmedTitle: 'Ваш стол успешно забронирован!',
      myBookingsTitle: 'Ваши бронирования',
      cancelBooking: 'Отменить',
      validationError: 'Пожалуйста, введите имя и номер телефона.',
    },
    reviews: {
      pageTitle: 'Отзывы',
      summaryTitle: 'Рейтинг гостей',
      basedOn: 'реальных отзывов',
      leaveReviewTitle: 'Оставить отзыв',
      fastBadge: 'Быстро',
      yourRating: 'Ваша оценка:',
      authorLabel: 'Ваше имя',
      authorPlaceholder: 'Введите ваше имя',
      commentPlaceholder: 'Поделитесь впечатлениями...',
      addGifBtn: 'Добавить GIF',
      removeGifBtn: 'Убрать GIF',
      submitBtn: 'Отправить',
      gifModalTitle: 'Выберите GIF к отзыву',
      gifPresetsTab: 'Готовые GIF',
      gifUrlTab: 'Ссылка / Файл',
      gifUploadLabel: 'Загрузить GIF с устройства',
      gifUrlPlaceholder: 'https://.../reaction.gif',
      applyGifUrl: 'Прикрепить',
      invalidGifError: 'Укажите корректную ссылку или файл GIF.',
      listTitle: 'Отзывы',
      sortBest: 'Лучшие',
      sortNewest: 'Сначала новые',
      helpful: 'Полезно',
      validationError: 'Поставьте оценку и напишите отзыв или выберите GIF.',
    },
  },
  en: {
    brandName: 'Burger City',
    nav: {
      home: 'Home',
      menu: 'Menu',
      orders: 'Orders',
      booking: 'Reserve',
      reviews: 'Reviews',
    },
    header: {
      rateInfo: '1 USD = 12,700 UZS',
    },
    hero: {
      openNow: 'Open · Order Now',
      hours: '10:00 – 23:00',
      deliveryTime: '~25 min',
      locationShort: 'Khovos District, Khovos City',
      headline: 'Cozy atmosphere & handcrafted burgers',
      subtitle: 'Freshly grilled burgers, tandir lavash wraps, and royal hot-dogs delivered warm to your table or door.',
      ctaMenu: 'Explore Menu',
      ctaBook: 'Book a Table',
    },
    quickActions: {
      menuTitle: 'Menu',
      menuSub: 'Burgers & Lavash',
      bookTitle: 'Book a Table',
      bookSub: 'Reserve Seating',
      reviewsTitle: 'Reviews',
      reviewsSub: '5-Star Ratings',
    },
    home: {
      dealBadge: 'Deal of the Day',
      dealDiscount: '-20%',
      dealTitle: 'Gam Burger Combo Max',
      dealDesc: 'Juicy beef patty, crispy golden fries, and chilled craft soda',
      popularTitle: 'Popular Dishes',
      seeAll: 'View All',
      featuresTitle: 'Amenities & Atmosphere',
      featuresSubtitle: 'Everything waiting for you at Burger City',
      latestReviewTitle: 'Latest Guest Review',
      bookBannerTitle: 'Need a table today?',
      bookBannerSub: 'Reserve ahead to skip the wait',
      bookBannerBtn: 'Reserve Now',
    },
    features: {
      popularityLabel: 'Popular for',
      popularityValue: 'Solo dining',
      offeringsLabel: 'Offerings',
      offeringsValue: 'Alcoholic drinks',
      amenitiesLabel: 'Amenities',
      amenitiesValue: 'Restroom',
      atmosphereLabel: 'Atmosphere',
      atmosphereValue: 'Casual · Cozy',
      crowdLabel: 'Crowd',
      crowdValue: 'Great for groups',
      paymentsLabel: 'Payments',
      paymentsValue: 'Debit cards',
      childrenLabel: 'Children',
      childrenValue: 'Good for kids',
      parkingLabel: 'Parking',
      parkingValue: 'Free street parking',
    },
    menu: {
      bannerHours: 'Open daily: 10:00 – 23:00',
      bannerTitle: 'Burger City Menu',
      bannerSub: 'Signature burgers, tandir lavash wraps, and refreshing drinks',
      searchPlaceholder: 'Search dishes...',
      categories: {
        all: 'All',
        burgers: 'Burgers & Hot-Dogs',
        lavash: 'Lavash',
        drinks: 'Drinks',
      },
      burgersHeading: 'Burgers & Hot-Dogs',
      lavashHeading: 'Lavash Wraps',
      drinksHeading: 'Drinks',
      itemsCount: 'items',
      addBtn: '+ Add',
      noResults: 'No dishes match your search.',
      cartBarItems: 'items selected',
      checkoutBtn: 'Order Now',
      clearCart: 'Clear',
    },
    checkout: {
      title: 'Complete Your Order',
      itemsLabel: 'Selected Items',
      subtotal: 'Subtotal',
      delivery: 'Courier Delivery',
      free: 'Free',
      total: 'Total Due',
      paymentTitle: 'Payment Method',
      paymentMethods: {
        cash: 'Cash',
        click: 'Click',
        payme: 'Payme',
        debit: 'Debit Card',
      },
      nameLabel: 'Full Name',
      namePlaceholder: 'Alisher Navrozov',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+998 90 123 45 67',
      addressLabel: 'Delivery Address',
      addressPlaceholder: 'Street, building, landmark',
      noteLabel: 'Order Note (optional)',
      notePlaceholder: 'Extra sauce or gate code...',
      submitOrder: 'Place Order',
      validationError: 'Please enter your name, phone number, and delivery address.',
    },
    orders: {
      pageTitle: 'My Orders',
      activeOrderTitle: 'Active Order',
      orderPrefix: 'Order',
      deliveryFeeLabel: 'Delivery Fee',
      steps: {
        preparing: 'Preparing',
        delivering: 'On the Way',
        delivered: 'Delivered',
      },
      advanceStatus: 'Advance Status',
      historyTitle: 'Order History',
      reorderBtn: 'Reorder',
      emptyOrders: 'No orders yet.',
      goToMenu: 'Browse Menu',
      cartReadyTitle: 'Items in Your Cart',
      openCheckout: 'Checkout',
    },
    booking: {
      pageTitle: 'Reserve a Table',
      availableBadge: 'Tables Available',
      addressPrefix: 'Address:',
      addressText: 'Khovos District, Khovos City side, before Sports School #1.',
      step1Title: 'Date & Time',
      step2Title: 'Party Size',
      step3Title: 'Seating Zone',
      step4Title: 'Preferences',
      step5Title: 'Contact Details',
      days: {
        today: 'Today',
        tomorrow: 'Tomorrow',
        dayAfter: 'In 2 Days',
        weekend: 'Weekend',
      },
      guests: {
        one: '1 guest',
        twoToFour: '2-4 guests',
        fivePlus: '5+ guests',
      },
      zones: {
        main: 'Main Hall',
        window: 'By Window',
        terrace: 'Terrace',
      },
      amenities: {
        kidsChair: 'Kids High Chair',
        quietArea: 'Quiet Area',
      },
      nameLabel: 'Your Name',
      phoneLabel: 'Phone Number',
      submitBtn: 'Confirm Reservation',
      footerNote: 'Free booking with instant confirmation code',
      confirmedTitle: 'Your table is reserved!',
      myBookingsTitle: 'Confirmed Reservations',
      cancelBooking: 'Cancel',
      validationError: 'Please enter your name and phone number.',
    },
    reviews: {
      pageTitle: 'Reviews',
      summaryTitle: 'Guest Rating',
      basedOn: 'verified guest reviews',
      leaveReviewTitle: 'Write a Review',
      fastBadge: 'Quick',
      yourRating: 'Your Rating:',
      authorLabel: 'Your Name',
      authorPlaceholder: 'Enter your name',
      commentPlaceholder: 'Share your experience...',
      addGifBtn: 'Attach GIF',
      removeGifBtn: 'Remove GIF',
      submitBtn: 'Submit',
      gifModalTitle: 'Choose a GIF for your review',
      gifPresetsTab: 'Animated GIFs',
      gifUrlTab: 'GIF Link / File',
      gifUploadLabel: 'Upload GIF from device',
      gifUrlPlaceholder: 'https://.../reaction.gif',
      applyGifUrl: 'Attach',
      invalidGifError: 'Please enter a valid GIF URL or choose a file.',
      listTitle: 'Reviews',
      sortBest: 'Top Rated',
      sortNewest: 'Newest',
      helpful: 'Helpful',
      validationError: 'Please select a star rating and add a comment or GIF.',
    },
  },
  hi: {
    brandName: 'Burger City',
    nav: {
      home: 'होम',
      menu: 'मेनू',
      orders: 'ऑर्डर',
      booking: 'बुकिंग',
      reviews: 'समीक्षाएं',
    },
    header: {
      rateInfo: '1 USD = 12,700 UZS',
    },
    hero: {
      openNow: 'खुला है · अभी ऑर्डर करें',
      hours: '10:00 – 23:00',
      deliveryTime: '~25 मिनट',
      locationShort: 'खोवोस जिला, खोवोस सिटी',
      headline: 'आरामदायक माहौल और स्वादिष्ट बर्गर',
      subtitle: 'ताज़ा ग्रिल्ड बर्गर, तंदूर लवाश और रॉयल हॉट-डॉग कुछ ही मिनटों में आपके पास।',
      ctaMenu: 'मेनू देखें',
      ctaBook: 'टेबल बुक करें',
    },
    quickActions: {
      menuTitle: 'मेनू',
      menuSub: 'बर्गर और लवाश',
      bookTitle: 'टेबल बुकिंग',
      bookSub: 'सीट चुनें',
      reviewsTitle: 'समीक्षाएं',
      reviewsSub: '5-स्टार रेटिंग',
    },
    home: {
      dealBadge: 'आज का खास ऑफर',
      dealDiscount: '-20%',
      dealTitle: 'Gam Burger Combo Max',
      dealDesc: 'जूसी बीफ पैटी, क्रिस्पी फ्राइज़ और ठंडा ड्रिंक',
      popularTitle: 'लोकप्रिय व्यंजन',
      seeAll: 'सभी देखें',
      featuresTitle: 'सुविधाएं और माहौल',
      featuresSubtitle: 'Burger City में आपके आराम के लिए हर सुविधा',
      latestReviewTitle: 'ताज़ा ग्राहक समीक्षा',
      bookBannerTitle: 'क्या आज के लिए टेबल चाहिए?',
      bookBannerSub: 'बिना इंतज़ार किए बैठने के लिए पहले से बुक करें',
      bookBannerBtn: 'बुक करें',
    },
    features: {
      popularityLabel: 'लोकप्रिय',
      popularityValue: 'अकेले भोजन के लिए',
      offeringsLabel: 'पेशकश',
      offeringsValue: 'मादक पेय उपलब्ध',
      amenitiesLabel: 'सुविधाएं',
      amenitiesValue: 'शौचालय',
      atmosphereLabel: 'माहौल',
      atmosphereValue: 'कैज़ुअल · आरामदायक',
      crowdLabel: 'मेहमान',
      crowdValue: 'समूहों के लिए बढ़िया',
      paymentsLabel: 'भुगतान',
      paymentsValue: 'डेबिट कार्ड',
      childrenLabel: 'बच्चे',
      childrenValue: 'बच्चों के लिए उपयुक्त',
      parkingLabel: 'पार्किंग',
      parkingValue: 'सड़क पर मुफ्त पार्किंग',
    },
    menu: {
      bannerHours: 'समय: 10:00 – 23:00',
      bannerTitle: 'Burger City मेनू',
      bannerSub: 'स्वादिष्ट बर्गर, लवाश और ताज़गी भरे पेय',
      searchPlaceholder: 'व्यंजन खोजें...',
      categories: {
        all: 'सभी',
        burgers: 'बर्गर और हॉट-डॉग',
        lavash: 'लवाश',
        drinks: 'पेय पदार्थ',
      },
      burgersHeading: 'बर्गर और हॉट-डॉग',
      lavashHeading: 'लवाश',
      drinksHeading: 'पेय पदार्थ',
      itemsCount: 'व्यंजन',
      addBtn: '+ जोड़ें',
      noResults: 'कोई व्यंजन नहीं मिला।',
      cartBarItems: 'आइटम चुने गए',
      checkoutBtn: 'ऑर्डर करें',
      clearCart: 'साफ़ करें',
    },
    checkout: {
      title: 'ऑनलाइन ऑर्डर पूरा करें',
      itemsLabel: 'चुने गए व्यंजन',
      subtotal: 'कुल राशि',
      delivery: 'डिलीवरी शुल्क',
      free: 'मुफ़्त',
      total: 'देय कुल राशि',
      paymentTitle: 'भुगतान का तरीका',
      paymentMethods: {
        cash: 'नकद',
        click: 'Click',
        payme: 'Payme',
        debit: 'डेबिट कार्ड',
      },
      nameLabel: 'आपका नाम',
      namePlaceholder: 'Alisher Navrozov',
      phoneLabel: 'फ़ोन नंबर',
      phonePlaceholder: '+998 90 123 45 67',
      addressLabel: 'डिलीवरी पता',
      addressPlaceholder: 'सड़क, मकान नंबर',
      noteLabel: 'नोट (वैकल्पिक)',
      notePlaceholder: 'अतिरिक्त सॉस या निर्देश...',
      submitOrder: 'ऑर्डर कन्फर्म करें',
      validationError: 'कृपया नाम, फ़ोन नंबर और डिलीवरी पता दर्ज करें।',
    },
    orders: {
      pageTitle: 'मेरे ऑर्डर',
      activeOrderTitle: 'सक्रिय ऑर्डर',
      orderPrefix: 'ऑर्डर',
      deliveryFeeLabel: 'डिलीवरी शुल्क',
      steps: {
        preparing: 'तैयार हो रहा है',
        delivering: 'रास्ते में',
        delivered: 'डिलीवर हो गया',
      },
      advanceStatus: 'स्थिति अपडेट करें',
      historyTitle: 'ऑर्डर इतिहास',
      reorderBtn: 'फिर से ऑर्डर करें',
      emptyOrders: 'अभी तक कोई ऑर्डर नहीं।',
      goToMenu: 'मेनू देखें',
      cartReadyTitle: 'कार्ट में आपके व्यंजन',
      openCheckout: 'चेकआउट',
    },
    booking: {
      pageTitle: 'टेबल बुक करें',
      availableBadge: 'सीटें उपलब्ध हैं',
      addressPrefix: 'पता:',
      addressText: 'खोवोस जिला, खोवोस सिटी रोड, स्पोर्ट्स स्कूल #1 से पहले।',
      step1Title: 'तारीख और समय',
      step2Title: 'मेहमानों की संख्या',
      step3Title: 'सीटिंग ज़ोन',
      step4Title: 'विशेष सुविधाएं',
      step5Title: 'संपर्क जानकारी',
      days: {
        today: 'आज',
        tomorrow: 'कल',
        dayAfter: 'परसों',
        weekend: 'सप्ताहांत',
      },
      guests: {
        one: '1 व्यक्ति',
        twoToFour: '2-4 व्यक्ति',
        fivePlus: '5+ व्यक्ति',
      },
      zones: {
        main: 'मुख्य हॉल',
        window: 'खिड़की के पास',
        terrace: 'टेरेस',
      },
      amenities: {
        kidsChair: 'बच्चों की कुर्सी',
        quietArea: 'शांत क्षेत्र',
      },
      nameLabel: 'नाम',
      phoneLabel: 'फ़ोन नंबर',
      submitBtn: 'टेबल बुक करें',
      footerNote: 'मुफ्त बुकिंग और तुरंत कन्फर्मेशन कोड',
      confirmedTitle: 'आपका टेबल बुक हो गया है!',
      myBookingsTitle: 'मेरी बुकिंग्स',
      cancelBooking: 'रद्द करें',
      validationError: 'कृपया अपना नाम और फ़ोन नंबर दर्ज करें।',
    },
    reviews: {
      pageTitle: 'समीक्षाएं',
      summaryTitle: 'ग्राहक रेटिंग',
      basedOn: 'सत्यापित समीक्षाओं पर आधारित',
      leaveReviewTitle: 'समीक्षा लिखें',
      fastBadge: 'त्वरित',
      yourRating: 'आपकी रेटिंग:',
      authorLabel: 'आपका नाम',
      authorPlaceholder: 'अपना नाम लिखें',
      commentPlaceholder: 'अपना अनुभव लिखें...',
      addGifBtn: 'GIF जोड़ें',
      removeGifBtn: 'GIF हटाएं',
      submitBtn: 'भेजें',
      gifModalTitle: 'समीक्षा के लिए GIF चुनें',
      gifPresetsTab: 'तैयार GIF',
      gifUrlTab: 'लिंक / फ़ाइल',
      gifUploadLabel: 'डिवाइस से GIF अपलोड करें',
      gifUrlPlaceholder: 'https://.../reaction.gif',
      applyGifUrl: 'जोड़ें',
      invalidGifError: 'कृपया सही GIF लिंक या फ़ाइल चुनें।',
      listTitle: 'समीक्षाएं',
      sortBest: 'शीर्ष रेटेड',
      sortNewest: 'नवीनतम',
      helpful: 'उपयोगी',
      validationError: 'कृपया स्टार रेटिंग चुनें और समीक्षा या GIF जोड़ें।',
    },
  },
  ph: {
    brandName: 'Burger City',
    nav: {
      home: 'Home',
      menu: 'Menu',
      orders: 'Orders',
      booking: 'Pa-reserve',
      reviews: 'Reviews',
    },
    header: {
      rateInfo: '1 USD = 12,700 UZS',
    },
    hero: {
      openNow: 'Bukas · Umorder Na',
      hours: '10:00 – 23:00',
      deliveryTime: '~25 min',
      locationShort: 'Khovos District, Khovos City',
      headline: 'Maaliwalas na lugar at masarap na burger',
      subtitle: 'Bagong ihaw na burger, tandir lavash, at royal hot-dog na mabilis ihahatid sa inyo.',
      ctaMenu: 'Tingnan ang Menu',
      ctaBook: 'Magpa-reserve',
    },
    quickActions: {
      menuTitle: 'Menu',
      menuSub: 'Burger at Lavash',
      bookTitle: 'Pa-reserve',
      bookSub: 'Pumili ng Mesa',
      reviewsTitle: 'Reviews',
      reviewsSub: '5-Star na Rating',
    },
    home: {
      dealBadge: 'Alok Ngayon',
      dealDiscount: '-20%',
      dealTitle: 'Gam Burger Combo Max',
      dealDesc: 'Makatas na beef patty, malutong na fries, at malamig na inumin',
      popularTitle: 'Sikat na Pagkain',
      seeAll: 'Lahat',
      featuresTitle: 'Mga Pasilidad at Atmospera',
      featuresSubtitle: 'Lahat ng naghihintay sa inyo sa Burger City',
      latestReviewTitle: 'Pinakabagong Review',
      bookBannerTitle: 'Kailangan ng mesa ngayon?',
      bookBannerSub: 'Magpa-reserve nang maaga para hindi na pumila',
      bookBannerBtn: 'Magpa-reserve',
    },
    features: {
      popularityLabel: 'Sikat para sa',
      popularityValue: 'Pagkain nang mag-isa',
      offeringsLabel: 'Mga Alok',
      offeringsValue: 'May inuming may alkohol',
      amenitiesLabel: 'Pasilidad',
      amenitiesValue: 'Palikuran (CR)',
      atmosphereLabel: 'Atmospera',
      atmosphereValue: 'Kaswal · Maaliwalas',
      crowdLabel: 'Bisita',
      crowdValue: 'Mainam sa grupo',
      paymentsLabel: 'Bayad',
      paymentsValue: 'Debit cards',
      childrenLabel: 'Mga Bata',
      childrenValue: 'Pambata / Kid-friendly',
      parkingLabel: 'Paradahan',
      parkingValue: 'Libreng parking sa kalye',
    },
    menu: {
      bannerHours: 'Bukas araw-araw: 10:00 – 23:00',
      bannerTitle: 'Menu ng Burger City',
      bannerSub: 'Masarap na burger, mainit na lavash, at malamig na inumin',
      searchPlaceholder: 'Maghanap ng pagkain...',
      categories: {
        all: 'Lahat',
        burgers: 'Burger at Hot-Dog',
        lavash: 'Lavash',
        drinks: 'Inumin',
      },
      burgersHeading: 'Burger at Hot-Dog',
      lavashHeading: 'Lavash',
      drinksHeading: 'Mga Inumin',
      itemsCount: 'pagkain',
      addBtn: '+ Idagdag',
      noResults: 'Walang nahanap na pagkain.',
      cartBarItems: 'napiling pagkain',
      checkoutBtn: 'Umorder',
      clearCart: 'Burahin',
    },
    checkout: {
      title: 'Kumpirmahin ang Order',
      itemsLabel: 'Mga Napili',
      subtotal: 'Subtotal',
      delivery: 'Bayad sa Delivery',
      free: 'Libre',
      total: 'Kabuuang Bayad',
      paymentTitle: 'Paraan ng Bayad',
      paymentMethods: {
        cash: 'Cash',
        click: 'Click',
        payme: 'Payme',
        debit: 'Debit Card',
      },
      nameLabel: 'Pangalan',
      namePlaceholder: 'Alisher Navrozov',
      phoneLabel: 'Numero ng Telepono',
      phonePlaceholder: '+998 90 123 45 67',
      addressLabel: 'Address ng Delivery',
      addressPlaceholder: 'Kalye, bahay, palatandaan',
      noteLabel: 'Paalala (opsyonal)',
      notePlaceholder: 'Dagdag na sauce o bilin...',
      submitOrder: 'Ipasa ang Order',
      validationError: 'Pakilagay ang pangalan, numero, at address ng delivery.',
    },
    orders: {
      pageTitle: 'Mga Order Ko',
      activeOrderTitle: 'Kasalukuyang Order',
      orderPrefix: 'Order',
      deliveryFeeLabel: 'Bayad sa Delivery',
      steps: {
        preparing: 'Inihahanda',
        delivering: 'Papunta Na',
        delivered: 'Naihatid Na',
      },
      advanceStatus: 'I-update ang Status',
      historyTitle: 'Nakaraang Order',
      reorderBtn: 'Umorder Muli',
      emptyOrders: 'Wala pang mga order.',
      goToMenu: 'Tingnan ang Menu',
      cartReadyTitle: 'Nasa Cart Mo Ngayon',
      openCheckout: 'Mag-checkout',
    },
    booking: {
      pageTitle: 'Magpa-reserve ng Mesa',
      availableBadge: 'May Bakanteng Mesa',
      addressPrefix: 'Address:',
      addressText: 'Khovos District, banda ng Khovos City, bago ang Sports School #1.',
      step1Title: 'Petsa at Oras',
      step2Title: 'Bilang ng Bisita',
      step3Title: 'Lugar ng Mesa',
      step4Title: 'Dagdag na Hiling',
      step5Title: 'Impormasyon sa Pakikipag-ugnayan',
      days: {
        today: 'Ngayon',
        tomorrow: 'Bukas',
        dayAfter: 'Sa Makalawa',
        weekend: 'Weekend',
      },
      guests: {
        one: '1 tao',
        twoToFour: '2-4 tao',
        fivePlus: '5+ tao',
      },
      zones: {
        main: 'Main Hall',
        window: 'Tabi ng Bintana',
        terrace: 'Terrace',
      },
      amenities: {
        kidsChair: 'Upuan ng Bata',
        quietArea: 'Tahimik na Lugar',
      },
      nameLabel: 'Pangalan',
      phoneLabel: 'Numero ng Telepono',
      submitBtn: 'Kumpirmahin ang Mesa',
      footerNote: 'Libreng magpa-reserve at may instant confirmation code',
      confirmedTitle: 'Naka-reserve na ang iyong mesa!',
      myBookingsTitle: 'Mga Nakumpirmang Mesa',
      cancelBooking: 'Kanselahin',
      validationError: 'Pakilagay ang iyong pangalan at numero ng telepono.',
    },
    reviews: {
      pageTitle: 'Mga Review',
      summaryTitle: 'Rating ng mga Bisita',
      basedOn: 'tunay na review',
      leaveReviewTitle: 'Mag-iwan ng Review',
      fastBadge: 'Mabilis',
      yourRating: 'Iyong Rating:',
      authorLabel: 'Pangalan',
      authorPlaceholder: 'Ilagay ang iyong pangalan',
      commentPlaceholder: 'Ibahagi ang iyong karanasan...',
      addGifBtn: 'Magdagdag ng GIF',
      removeGifBtn: 'Alisin ang GIF',
      submitBtn: 'Ipadala',
      gifModalTitle: 'Pumili ng GIF para sa review',
      gifPresetsTab: 'Mga GIF',
      gifUrlTab: 'Link / File',
      gifUploadLabel: 'Mag-upload ng GIF mula sa device',
      gifUrlPlaceholder: 'https://.../reaction.gif',
      applyGifUrl: 'Ilakip',
      invalidGifError: 'Maglagay ng tamang GIF link o pumili ng file.',
      listTitle: 'Mga Review',
      sortBest: 'Pinakamataas',
      sortNewest: 'Pinakabago',
      helpful: 'Nakatulong',
      validationError: 'Pumili ng star rating at maglagay ng komento o GIF.',
    },
  },
};

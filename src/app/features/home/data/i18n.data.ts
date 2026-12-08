export type SiteLang = 'ar' | 'en';

export interface UiCopy {
  readonly announcementBar: string;
  readonly brandAr: string;
  readonly brandEn: string;
  readonly navCollection: string;
  readonly navFinder: string;
  readonly navAbout: string;
  readonly navHome: string;
  readonly menuLabel: string;
  readonly langSwitchLabel: string;
  readonly cartLabel: string;
  readonly heroEyebrow: string;
  readonly heroMark: string;
  readonly heroTitle: string;
  readonly heroLead: string;
  readonly heroCtaPrimary: string;
  readonly heroCtaSecondary: string;
  readonly featuredEyebrow: string;
  readonly featuredTitle: string;
  readonly featuredViewAll: string;
  readonly guaranteeEyebrow: string;
  readonly guaranteeTitle: string;
  readonly guaranteeBody: string;
  readonly guaranteeBadge1: string;
  readonly guaranteeBadge2: string;
  readonly guaranteeBadge3: string;
  readonly guaranteeCta: string;
  readonly splitFinderEyebrow: string;
  readonly splitFinderTitle: string;
  readonly splitFinderBody: string;
  readonly splitFinderCta: string;
  readonly splitAboutEyebrow: string;
  readonly splitAboutTitle: string;
  readonly splitAboutBody: string;
  readonly splitAboutCta: string;
  readonly collectionEyebrow: string;
  readonly collectionTitle: string;
  readonly collectionLead: string;
  readonly lineAll: string;
  readonly lineWestern: string;
  readonly lineEastern: string;
  readonly seasonAll: string;
  readonly seasonSummer: string;
  readonly seasonWinter: string;
  readonly seasonAged: string;
  readonly startsFrom: string;
  readonly previewBtn: string;
  readonly emptyFilter: string;
  readonly resetFilter: string;
  readonly backToCollection: string;
  readonly galleryBottleLabel: string;
  readonly galleryNotesLabel: string;
  readonly detailStory: string;
  readonly detailSuits: string;
  readonly detailOccasions: string;
  readonly detailPerformance: string;
  readonly detailLongevity: string;
  readonly detailSillage: string;
  readonly detailPyramid: string;
  readonly noteTop: string;
  readonly noteTopTime: string;
  readonly noteHeart: string;
  readonly noteHeartTime: string;
  readonly noteBase: string;
  readonly noteBaseTime: string;
  readonly selectSize: string;
  readonly deliveryNote: string;
  readonly detailGuarantee: string;
  readonly addToCart: string;
  readonly atelierPlaque: string;
  readonly touchNotesHint: string;
  readonly relatedTitle: string;
  readonly finderEyebrow: string;
  readonly finderTitle: string;
  readonly finderLead: string;
  readonly finderStepOf: string;
  readonly finderPrev: string;
  readonly finderNext: string;
  readonly finderRestart: string;
  readonly finderPersonaLabel: string;
  readonly finderTopMatch: string;
  readonly finderAltMatch: string;
  readonly finderMatchSuffix: string;
  readonly finderWhyTitle: string;
  readonly finderPreviewCta: string;
  readonly aboutEyebrow: string;
  readonly aboutTitle: string;
  readonly aboutP1: string;
  readonly aboutP2: string;
  readonly aboutP3: string;
  readonly pillar1Title: string;
  readonly pillar1Body: string;
  readonly pillar2Title: string;
  readonly pillar2Body: string;
  readonly pillar3Title: string;
  readonly pillar3Body: string;
  readonly packagingEyebrow: string;
  readonly packagingTitle: string;
  readonly packagingBody: string;
  readonly faqEyebrow: string;
  readonly faqTitle: string;
  readonly conciergeHeading: string;
  readonly whatsappCta: string;
  readonly waitlistLabel: string;
  readonly waitlistPlaceholder: string;
  readonly waitlistSubmit: string;
  readonly waitlistError: string;
  readonly waitlistSuccess: string;
  readonly cartTitle: string;
  readonly cartEmpty: string;
  readonly cartSampleIncluded: string;
  readonly checkoutNameLabel: string;
  readonly checkoutNamePlaceholder: string;
  readonly checkoutPhoneLabel: string;
  readonly checkoutPhonePlaceholder: string;
  readonly checkoutAddressLabel: string;
  readonly checkoutAddressPlaceholder: string;
  readonly checkoutPaymentLabel: string;
  readonly paymentCod: string;
  readonly paymentInstapay: string;
  readonly checkoutValidationError: string;
  readonly cartReservedTitle: string;
  readonly cartReservedDesc: string;
  readonly orderCodeLabel: string;
  readonly orderEtaLabel: string;
  readonly orderNewOrderBtn: string;
  readonly deliveryRegionLabel: string;
  readonly freeShippingRemainingPrefix: string;
  readonly freeShippingRemainingSuffix: string;
  readonly freeShippingUnlocked: string;
  readonly instapayHelper: string;
  readonly cartSubtotalLabel: string;
  readonly cartDeliveryLabel: string;
  readonly cartFreeLabel: string;
  readonly cartTotalLabel: string;
  readonly cartCheckoutBtn: string;
  readonly sizeUnit: string;
  readonly currency: string;
  readonly footerCopy: string;
  readonly closeLabel: string;
}

export const UI_COPY: Record<SiteLang, UiCopy> = {
  ar: {
    announcementBar: 'عيّنة 2 مل مجانية مع كل طلب للتجربة قبل الفتح · توصيل مجاني فوق 900 ج.م',
    brandAr: 'وقار',
    brandEn: 'WAQAR',
    navCollection: 'المجموعة',
    navFinder: 'مستشار العطور',
    navAbout: 'عن وقار',
    navHome: 'الرئيسية',
    menuLabel: 'القائمة',
    langSwitchLabel: 'EN',
    cartLabel: 'السلة',
    heroEyebrow: 'دار وقار للعطور',
    heroMark: 'وقار',
    heroTitle: 'عطورٌ تروي حضورك قبل الكلام',
    heroLead: 'باقة منتقاة من أرقى العطور العالمية والعود المعتّق بزيوت صافية وثبات يدوم.',
    heroCtaPrimary: 'اكتشف المجموعة',
    heroCtaSecondary: 'مستشار العطور',
    featuredEyebrow: 'الأكثر اختيارًا',
    featuredTitle: 'توقيعات الدار',
    featuredViewAll: 'تصفح التشكيلة الكاملة',
    guaranteeEyebrow: 'ضمان وقار الذهبي',
    guaranteeTitle: 'جرّب العطر بالعيّنة قبل أن تفتح الزجاجة',
    guaranteeBody:
      'نرفق مع كل طلب عيّنة اختبار مجانية 2 مل من نفس العطر. اختبر الرائحة والثبات على بشرتك أولًا، وإذا لم تناسبك يمكنك استرجاع العبوة الأساسية مغلقة بكل سهولة.',
    guaranteeBadge1: 'عيّنة 2 مل مجانية مع الطلب',
    guaranteeBadge2: 'الدفع عند الاستلام + المعاينة',
    guaranteeBadge3: 'استرجاع مضمون خلال 7 أيام',
    guaranteeCta: 'اقرأ سياسة الجودة والأسئلة الشائعة',
    splitFinderEyebrow: 'استشارة شخصية',
    splitFinderTitle: 'اكتشف شخصيتك العطرية',
    splitFinderBody:
      'أربعة أسئلة سريعة تحلل أجواءك ومناسباتك لترشح لك العطر الأقرب لذائقتك بنسبة تطابق دقيقة.',
    splitFinderCta: 'ابدأ الاختبار',
    splitAboutEyebrow: 'فلسفة الدار',
    splitAboutTitle: 'عن وقار',
    splitAboutBody:
      'دار عطور تبدأ بوعد بسيط: زيوت نقية، قوارير بأحجام مرنة، وحضور هادئ يليق بكل مناسبة.',
    splitAboutCta: 'اقرأ قصتنا',
    collectionEyebrow: 'المجموعة الكاملة',
    collectionTitle: 'اختيارات الدار',
    collectionLead: 'صفِّ المجموعة حسب الخط العطري أو الموسم، وافتح أي عطر لمعاينة قصته وأحجامه.',
    lineAll: 'الكل',
    lineWestern: 'عالمي',
    lineEastern: 'شرقي',
    seasonAll: 'كل المواسم',
    seasonSummer: 'صيفي',
    seasonWinter: 'شتوي',
    seasonAged: 'معتّقة',
    startsFrom: 'ابتداءً من',
    previewBtn: 'معاينة العطر',
    emptyFilter: 'لا توجد عطور تجمع هذين التصنيفين معًا.',
    resetFilter: 'عرض الكل',
    backToCollection: 'العودة إلى المجموعة',
    galleryBottleLabel: 'القارورة',
    galleryNotesLabel: 'المكونات والجو',
    detailStory: 'الطابع والقصة',
    detailSuits: 'لمن صُمم هذا العطر',
    detailOccasions: 'أوقات التألق',
    detailPerformance: 'الأداء والثبات',
    detailLongevity: 'الثبات',
    detailSillage: 'الفوحان',
    detailPyramid: 'تدرّج الرائحة عبر الساعات',
    noteTop: 'الافتتاحية',
    noteTopTime: '0 – 15 دقيقة',
    noteHeart: 'القلب',
    noteHeartTime: '1 – 4 ساعات',
    noteBase: 'القاعدة',
    noteBaseTime: '4 – 12+ ساعة',
    selectSize: 'اختر حجم القارورة',
    deliveryNote: 'التوصيل خلال 2–4 أيام عمل · ابتداءً من 60 ج.م (مجاني فوق 900 ج.م)',
    detailGuarantee: 'يشمل الطلب عيّنة 2 مل مجانية للتجربة قبل فض تغليف العبوة · الدفع عند الاستلام',
    addToCart: 'أضف إلى السلة',
    atelierPlaque: 'توقيع وقار',
    touchNotesHint: 'مرّر أو افتح لمعاينة المكونات',
    relatedTitle: 'عطور أخرى قد تروق لك',
    finderEyebrow: 'نظام التوصية',
    finderTitle: 'مستشار العطور',
    finderLead: 'أجب عن أربعة أسئلة قصيرة لنحسب لك نسبة التطابق مع كل عطر في مجموعة وقار.',
    finderStepOf: 'من',
    finderPrev: 'السابق',
    finderNext: 'التالي',
    finderRestart: 'إعادة التقييم',
    finderPersonaLabel: 'بصمتك العطرية',
    finderTopMatch: 'الترشيح الأول لك',
    finderAltMatch: 'خيار بديل مقترح',
    finderMatchSuffix: 'تطابق',
    finderWhyTitle: 'لماذا يناسب اختياراتك',
    finderPreviewCta: 'معاينة العطر',
    aboutEyebrow: 'عن وقار',
    aboutTitle: 'فخامة تبدأ من النقاء والاتزان',
    aboutP1:
      'انطلقت «وقار» لتعيد تقديم عطور التركيب بأسلوب هادئ وراقٍ: بعيدًا عن العبوات التقليدية، مع تركيز كامل على نقاء الزيت العطري وثبات الأثر.',
    aboutP2:
      'نؤمن أن التميّز لا يحتاج إلى ضجيج. لذلك ننتقي ستة توقيعات فقط تجمع أشهر الخطوط العالمية وأعمق خلطات العود الشرقي المعتّق بأحجام واضحة.',
    aboutP3:
      'كل قارورة تُعبّأ وتُغلّف بعناية لتصل إليك جاهزة للاستخدام اليومي أو الإهداء بتجربة توصيل منظمة.',
    pillar1Title: 'زيوت نقية وكحول طبي',
    pillar1Body: 'كحول إيثيلي طبي نقي 96% وزيوت مستوردة لا تترك أثرًا أو بقعًا على الملابس.',
    pillar2Title: 'أحجام مرنة وواضحة',
    pillar2Body: 'تتوفر العطور بأحجام 30 و50 و100 مل لتختار ما يلائم استخدامك.',
    pillar3Title: 'توصيل ومعاينة وأمان',
    pillar3Body: 'توصيل خلال 2–4 أيام عمل مع الدفع عند الاستلام وعينة اختبار 2 مل مجانية.',
    packagingEyebrow: 'التغليف والعيّنة المجانية',
    packagingTitle: 'تغليف داكن يحفظ النقاء + عيّنة اختبار مجانية',
    packagingBody:
      'تصل كل طلبية داخل علبة وقار السوداء المحكمة، وبجانبها عيّنة 2 مل مستقلة لتختبر ثبات العطر قبل فتح العبوة الأساسية.',
    faqEyebrow: 'الشفافية الكاملة',
    faqTitle: 'الأسئلة الشائعة',
    conciergeHeading: 'تحتاج مساعدة في الاختيار؟',
    whatsappCta: 'تحدث مع مستشار وقار',
    waitlistLabel: 'القائمة الخاصة لإطلاقات الدار',
    waitlistPlaceholder: 'name@example.com',
    waitlistSubmit: 'اشتراك',
    waitlistError: 'يرجى إدخال بريد إلكتروني صحيح.',
    waitlistSuccess: 'تم تسجيل بريدك في القائمة الخاصة بنجاح.',
    cartTitle: 'السلة وإتمام الطلب',
    cartEmpty: 'السلة فارغة حاليًا. اختر أي عطر من المجموعة لمعاينته وإضافته هنا.',
    cartSampleIncluded: 'شامل عيّنة اختبار 2 مل مجانية مع كل عطر',
    checkoutNameLabel: 'الاسم بالكامل',
    checkoutNamePlaceholder: 'مثال: أحمد محمود',
    checkoutPhoneLabel: 'رقم الموبايل (واتساب)',
    checkoutPhonePlaceholder: '010xxxxxxxx',
    checkoutAddressLabel: 'العنوان بالتفصيل',
    checkoutAddressPlaceholder: 'المحافظة، الحي، الشارع، رقم العقار',
    checkoutPaymentLabel: 'طريقة الدفع',
    paymentCod: 'الدفع عند الاستلام (مع المعاينة)',
    paymentInstapay: 'InstaPay / محفظة إلكترونية',
    checkoutValidationError: 'يرجى كتابة الاسم، رقم موبايل مصري صحيح (11 رقمًا)، والعنوان بالتفصيل.',
    cartReservedTitle: 'تم استلام طلبك المبدئي بنجاح',
    cartReservedDesc: 'سيتم التواصل معك هاتفيًا وعبر واتساب لتأكيد الموعد قبل خروج المندوب.',
    orderCodeLabel: 'رقم الطلب',
    orderEtaLabel: 'مدة التوصيل المتوقعة: خلال 2–4 أيام عمل',
    orderNewOrderBtn: 'متابعة التصفح',
    deliveryRegionLabel: 'منطقة التوصيل',
    freeShippingRemainingPrefix: 'متبقي',
    freeShippingRemainingSuffix: 'للحصول على توصيل مجاني',
    freeShippingUnlocked: 'مبروك! طلبك مؤهل للتوصيل المجاني',
    instapayHelper: 'ستصلك بيانات التحويل عبر InstaPay على واتساب فور تأكيد الطلب — دون دفع مسبق الآن.',
    cartSubtotalLabel: 'إجمالي العطور',
    cartDeliveryLabel: 'التوصيل',
    cartFreeLabel: 'مجاني',
    cartTotalLabel: 'الإجمالي النهائي',
    cartCheckoutBtn: 'تأكيد الطلب',
    sizeUnit: 'مل',
    currency: 'ج.م',
    footerCopy: '© 2026 دار وقار للعطور · القاهرة، مصر',
    closeLabel: 'إغلاق',
  },
  en: {
    announcementBar: 'Free 2ml tester vial with every order · Complimentary delivery over 900 EGP',
    brandAr: 'وقار',
    brandEn: 'WAQAR',
    navCollection: 'Collection',
    navFinder: 'Scent Finder',
    navAbout: 'About',
    navHome: 'Home',
    menuLabel: 'Menu',
    langSwitchLabel: 'عربي',
    cartLabel: 'Cart',
    heroEyebrow: 'Waqar Perfumery',
    heroMark: 'WAQAR',
    heroTitle: 'Scents That Speak Before Words',
    heroLead:
      'A curated collection of pure compounded oils balancing iconic global signatures with aged Arabian oud.',
    heroCtaPrimary: 'Explore Collection',
    heroCtaSecondary: 'Scent Finder',
    featuredEyebrow: 'Signature Selection',
    featuredTitle: 'House Favorites',
    featuredViewAll: 'View Complete Collection',
    guaranteeEyebrow: 'The Waqar Guarantee',
    guaranteeTitle: 'Test With Our Free 2ml Vial Before Unsealing',
    guaranteeBody:
      'Every order arrives with a complimentary 2ml matching sample. Wear it on skin first—if it does not suit you, return the sealed full bottle within 7 days.',
    guaranteeBadge1: 'Free 2ml Tester Included',
    guaranteeBadge2: 'Cash on Delivery & Inspection',
    guaranteeBadge3: '7-Day Sealed Return Policy',
    guaranteeCta: 'Read Quality & FAQ',
    splitFinderEyebrow: 'Olfactory Consultation',
    splitFinderTitle: 'Discover Your Scent Profile',
    splitFinderBody:
      'Four calm prompts score your climate, occasion, mood, and presence to match your signature fragrance.',
    splitFinderCta: 'Start Consultation',
    splitAboutEyebrow: 'The House',
    splitAboutTitle: 'About Waqar',
    splitAboutBody:
      'An emerging house built on pure aromatic oils, transparent bottle sizing, and quiet dignity.',
    splitAboutCta: 'Read Our Story',
    collectionEyebrow: 'Complete Lineup',
    collectionTitle: 'The Waqar Collection',
    collectionLead: 'Filter by fragrance line or season, then open any bottle to explore its story and sizes.',
    lineAll: 'All',
    lineWestern: 'International',
    lineEastern: 'Oriental',
    seasonAll: 'All Seasons',
    seasonSummer: 'Summer',
    seasonWinter: 'Winter',
    seasonAged: 'Aged & Deep',
    startsFrom: 'From',
    previewBtn: 'Preview Scent',
    emptyFilter: 'No scents match both filters together.',
    resetFilter: 'Show All',
    backToCollection: 'Back to Collection',
    galleryBottleLabel: 'The Flacon',
    galleryNotesLabel: 'Notes & Mood',
    detailStory: 'Character & Story',
    detailSuits: 'Who It Suits',
    detailOccasions: 'Ideal Occasions',
    detailPerformance: 'Performance',
    detailLongevity: 'Longevity',
    detailSillage: 'Sillage',
    detailPyramid: 'Scent Evolution Timeline',
    noteTop: 'Opening',
    noteTopTime: '0 – 15 Mins',
    noteHeart: 'Heart',
    noteHeartTime: '1 – 4 Hours',
    noteBase: 'Dry-Down',
    noteBaseTime: '4 – 12+ Hours',
    selectSize: 'Select Bottle Size',
    deliveryNote: 'Delivery in 2–4 business days · From 60 EGP (Free over 900 EGP)',
    detailGuarantee: 'Includes free 2ml tester vial before opening full bottle · Cash on delivery',
    addToCart: 'Add to Cart',
    atelierPlaque: 'WAQAR ATELIER',
    touchNotesHint: 'Open to explore full scent notes',
    relatedTitle: 'Complementary Scents',
    finderEyebrow: 'Recommendation Engine',
    finderTitle: 'Scent Finder',
    finderLead: 'Answer four short prompts so our scoring model ranks your closest matches.',
    finderStepOf: 'of',
    finderPrev: 'Back',
    finderNext: 'Next',
    finderRestart: 'Retake Quiz',
    finderPersonaLabel: 'Your Olfactory Profile',
    finderTopMatch: 'Top Match',
    finderAltMatch: 'Complementary Alternative',
    finderMatchSuffix: 'Match',
    finderWhyTitle: 'Why This Fits Your Profile',
    finderPreviewCta: 'Preview Scent',
    aboutEyebrow: 'About Waqar',
    aboutTitle: 'Luxury Rooted in Purity & Restraint',
    aboutP1:
      'Waqar was founded to elevate compounded perfumery—moving away from generic bottles toward pure aromatic oils and thoughtful composition.',
    aboutP2:
      'True luxury needs no noise. We curate six timeless international and aged Arabian profiles offered in clear 30, 50, and 100 ml sizes.',
    aboutP3:
      'Every bottle is prepared fresh to order and presented with understated elegance, backed by transparent nationwide delivery.',
    pillar1Title: 'Pure Oils & Medical Alcohol',
    pillar1Body: '96% pure medical-grade ethanol and imported oils that never stain fabrics.',
    pillar2Title: 'Honest Sizing',
    pillar2Body: 'Available in 30, 50, and 100 ml bottles priced transparently by volume.',
    pillar3Title: 'Safe Delivery & Inspection',
    pillar3Body: '2–4 day delivery with Cash on Delivery and a complimentary 2ml tester vial.',
    packagingEyebrow: 'Presentation & Guarantee',
    packagingTitle: 'Protective Dark Glass + Free 2ml Tester Vial',
    packagingBody:
      'Every order ships in our protective matte-black box paired with a separate 2ml glass tester so you can wear-test first without unsealing the full bottle.',
    faqEyebrow: 'Full Transparency',
    faqTitle: 'Frequently Asked Questions',
    conciergeHeading: 'Need help choosing?',
    whatsappCta: 'Ask Waqar Concierge',
    waitlistLabel: 'Private Release Dispatch',
    waitlistPlaceholder: 'name@example.com',
    waitlistSubmit: 'Join',
    waitlistError: 'Please enter a valid email address.',
    waitlistSuccess: 'Subscribed to our private dispatch.',
    cartTitle: 'Cart & Checkout',
    cartEmpty: 'Your cart is empty. Open any fragrance preview to choose a size and add it here.',
    cartSampleIncluded: 'Free 2ml tester vial included with every bottle',
    checkoutNameLabel: 'Full Name',
    checkoutNamePlaceholder: 'e.g. Ahmed Mahmoud',
    checkoutPhoneLabel: 'Mobile Number (WhatsApp)',
    checkoutPhonePlaceholder: '010xxxxxxxx',
    checkoutAddressLabel: 'Detailed Address',
    checkoutAddressPlaceholder: 'City, district, street, building',
    checkoutPaymentLabel: 'Payment Method',
    paymentCod: 'Cash on Delivery (with inspection)',
    paymentInstapay: 'InstaPay / Mobile Wallet',
    checkoutValidationError: 'Please provide your name, a valid 11-digit Egyptian mobile, and detailed address.',
    cartReservedTitle: 'Order Request Recorded',
    cartReservedDesc: 'Our concierge will confirm via phone or WhatsApp prior to courier dispatch.',
    orderCodeLabel: 'Order Reference',
    orderEtaLabel: 'Estimated delivery: 2–4 business days',
    orderNewOrderBtn: 'Continue Exploring',
    deliveryRegionLabel: 'Delivery Area',
    freeShippingRemainingPrefix: 'Add',
    freeShippingRemainingSuffix: 'more for complimentary delivery',
    freeShippingUnlocked: 'Unlocked: Complimentary delivery applies to your order',
    instapayHelper: 'InstaPay transfer details arrive via WhatsApp once confirmed—no prepayment required now.',
    cartSubtotalLabel: 'Subtotal',
    cartDeliveryLabel: 'Delivery',
    cartFreeLabel: 'Free',
    cartTotalLabel: 'Grand Total',
    cartCheckoutBtn: 'Confirm Order',
    sizeUnit: 'ml',
    currency: 'EGP',
    footerCopy: '© 2026 Waqar Perfumery · Cairo, Egypt',
    closeLabel: 'Close',
  },
};

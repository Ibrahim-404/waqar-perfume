import { SiteLang } from './i18n.data';

export type PerfumeLine = 'all' | 'western' | 'eastern';

export type PerfumeSeason = 'all' | 'summer' | 'winter' | 'aged';

export type FinderClimate = 'hot' | 'mild' | 'cold' | 'formal-night';

export type FinderOccasion = 'work' | 'daily' | 'formal' | 'evening';

export type FinderMood = 'aquatic' | 'spicy-wood' | 'warm-amber' | 'aged-oud';

export type FinderPresence = 'intimate' | 'balanced' | 'bold';

export type VolumeMl = 30 | 50 | 100;

export interface LocalizedText {
  readonly ar: string;
  readonly en: string;
}

export interface PerfumeItem {
  readonly id: string;
  readonly slug: string;
  readonly indexCode: string;
  readonly line: Exclude<PerfumeLine, 'all'>;
  readonly season: Exclude<PerfumeSeason, 'all'>;
  readonly climates: readonly FinderClimate[];
  readonly occasionsList: readonly FinderOccasion[];
  readonly moods: readonly FinderMood[];
  readonly presence: FinderPresence;
  readonly longevityScore: number;
  readonly sillageScore: number;
  readonly image: string;
  readonly atmosphereImage: string;
  readonly name: LocalizedText;
  readonly lineLabel: LocalizedText;
  readonly seasonLabel: LocalizedText;
  readonly hook: LocalizedText;
  readonly story: LocalizedText;
  readonly suitsWho: LocalizedText;
  readonly occasions: LocalizedText;
  readonly longevity: LocalizedText;
  readonly sillage: LocalizedText;
  readonly prices: Record<VolumeMl, number>;
  readonly notes: {
    readonly top: LocalizedText;
    readonly heart: LocalizedText;
    readonly base: LocalizedText;
  };
}

export interface DeliveryRegion {
  readonly id: string;
  readonly label: LocalizedText;
  readonly feeEgp: number;
}

export interface FinderProfile {
  readonly climate: FinderClimate;
  readonly occasion: FinderOccasion;
  readonly mood: FinderMood;
  readonly presence: FinderPresence;
}

export interface ScoredRecommendation {
  readonly perfume: PerfumeItem;
  readonly matchPercent: number;
  readonly personaTitle: LocalizedText;
  readonly reasons: readonly LocalizedText[];
}

export const VOLUME_OPTIONS: readonly VolumeMl[] = [30, 50, 100];

export const FREE_DELIVERY_THRESHOLD_EGP = 900;

export const DELIVERY_REGIONS: readonly DeliveryRegion[] = [
  { id: 'cairo-giza', label: { ar: 'القاهرة والجيزة', en: 'Cairo & Giza' }, feeEgp: 60 },
  { id: 'alex-delta', label: { ar: 'الإسكندرية والدلتا', en: 'Alexandria & Delta' }, feeEgp: 75 },
  { id: 'canal-upper', label: { ar: 'مدن القناة والصعيد', en: 'Canal & Upper Egypt' }, feeEgp: 95 },
];

export const WAQAR_PERFUMES: readonly PerfumeItem[] = [
  {
    id: 'cool-water',
    slug: 'cool-water',
    indexCode: '01',
    line: 'western',
    season: 'summer',
    climates: ['hot', 'mild'],
    occasionsList: ['daily', 'work'],
    moods: ['aquatic'],
    presence: 'intimate',
    longevityScore: 3,
    sillageScore: 3,
    image: '/images/scent-aquatic.jpg',
    atmosphereImage: '/images/mood-aquatic-notes.jpg',
    name: { ar: 'كول ووتر', en: 'Cool Water' },
    lineLabel: { ar: 'عالمي', en: 'International' },
    seasonLabel: { ar: 'صيفي منعش', en: 'Fresh Summer' },
    hook: {
      ar: 'انتعاش بحري نقي بنفحات النعناع واللافندر.',
      en: 'Crisp marine clarity layered with mint and lavender.',
    },
    story: {
      ar: 'يفتتح بموجة باردة من نسيم البحر والنعناع الأخضر، ثم يستقر بهدوء على خشب الصندل والمسك الأبيض ليمنحك إحساسًا نظيفًا غير مزعج طوال النهار.',
      en: 'Opens with an icy wave of sea breeze and crushed mint before resting cleanly on sandalwood and white musk for effortless daytime clarity.',
    },
    suitsWho: {
      ar: 'لمحبي البساطة والانتعاش الهادئ، وأجواء الصباح والعمل الحار.',
      en: 'Made for lovers of clean minimalism, active days, and bright summer mornings.',
    },
    occasions: {
      ar: 'الأجواء الحارة · العمل الصباحي · المشاوير اليومية · بعد الرياضة',
      en: 'Hot afternoons · Morning office · Daily errands · Post-workout',
    },
    longevity: { ar: '6 – 8 ساعات', en: '6 – 8 Hours' },
    sillage: { ar: 'هادئ ومنعش', en: 'Light & Crisp' },
    prices: { 30: 220, 50: 320, 100: 490 },
    notes: {
      top: { ar: 'نسيم البحر · نعناع · لافندر', en: 'Sea Water · Mint · Lavender' },
      heart: { ar: 'خشب الصندل · ياسمين · إبرة الراعي', en: 'Sandalwood · Jasmine · Geranium' },
      base: { ar: 'مسك أبيض · خشب الأرز · عنبر', en: 'White Musk · Cedarwood · Amber' },
    },
  },
  {
    id: 'bleu-de-chanel',
    slug: 'bleu-de-chanel',
    indexCode: '02',
    line: 'western',
    season: 'summer',
    climates: ['mild', 'hot', 'cold'],
    occasionsList: ['work', 'formal', 'daily'],
    moods: ['aquatic', 'spicy-wood'],
    presence: 'balanced',
    longevityScore: 4,
    sillageScore: 4,
    image: '/images/scent-bleu.jpg',
    atmosphereImage: '/images/mood-aquatic-notes.jpg',
    name: { ar: 'بلو دو شانيل', en: 'Bleu de Chanel' },
    lineLabel: { ar: 'عالمي', en: 'International' },
    seasonLabel: { ar: 'صيفي · رسمي', en: 'Versatile Classic' },
    hook: {
      ar: 'توازن متزن بين الحمضيات والزنجبيل وخشب الصندل.',
      en: 'Measured poise balancing citrus zest, ginger, and incense.',
    },
    story: {
      ar: 'ينطلق بانتعاش الجريب فروت والنعناع ثم يتحول بسلاسة إلى قلب دافئ من الزنجبيل وجوزة الطيب فوق قاعدة أنيقة من البخور والأرز.',
      en: 'Starts with sparkling grapefruit and cool mint, transitioning into warm ginger and nutmeg anchored by refined incense and cedar.',
    },
    suitsWho: {
      ar: 'للشخصية العملية والذوق الرسمي الباحث عن عطر واحد يليق بالصباح والمساء.',
      en: 'Tailored for disciplined professionals who want one signature from boardroom to dinner.',
    },
    occasions: {
      ar: 'اجتماعات العمل · المقابلات الرسمية · العشاء الهادئ',
      en: 'Executive meetings · Formal interviews · Smart dinners',
    },
    longevity: { ar: '8 – 10 ساعات', en: '8 – 10 Hours' },
    sillage: { ar: 'متوازن وأنيق', en: 'Balanced & Polished' },
    prices: { 30: 250, 50: 360, 100: 550 },
    notes: {
      top: { ar: 'جريب فروت · ليمون · نعناع', en: 'Grapefruit · Lemon · Mint' },
      heart: { ar: 'زنجبيل · جوزة الطيب · ياسمين', en: 'Ginger · Nutmeg · Jasmine' },
      base: { ar: 'بخور · خشب الصندل · نجيل الهند', en: 'Incense · Sandalwood · Vetiver' },
    },
  },
  {
    id: 'sauvage',
    slug: 'sauvage',
    indexCode: '03',
    line: 'western',
    season: 'winter',
    climates: ['cold', 'mild'],
    occasionsList: ['evening', 'daily', 'work'],
    moods: ['spicy-wood'],
    presence: 'bold',
    longevityScore: 5,
    sillageScore: 5,
    image: '/images/scent-spice.jpg',
    atmosphereImage: '/images/mood-spice-notes.jpg',
    name: { ar: 'سوفاج', en: 'Sauvage' },
    lineLabel: { ar: 'عالمي', en: 'International' },
    seasonLabel: { ar: 'شتوي · فواح', en: 'Crisp & Bold' },
    hook: {
      ar: 'برغموت حاد وفلفل سيتشوان مع أثر عنبري واضح.',
      en: 'Magnetic Calabrian bergamot, crushed pepper, and ambroxan.',
    },
    story: {
      ar: 'عطر واثق ومباشر؛ يندفع ببرغموت كالابريا الممزوج بالفلفل الأسود، ويستقر على أمبروكسان دافئ يملأ الأجواء الباردة بثبات ممتد.',
      en: 'Direct and assertive: sharp bergamot collides with cracked black pepper over a commanding ambroxan and cedar backbone.',
    },
    suitsWho: {
      ar: 'للشخصية الجريئة التي تفضل حضورًا لافتًا وفوحانًا واضحًا في المكان.',
      en: 'Built for confident personalities seeking unmistakable projection and effortless appeal.',
    },
    occasions: {
      ar: 'الأمسيات الباردة · السهرات · الخروجات المسائية',
      en: 'Cool evenings · Nights out · Social gatherings',
    },
    longevity: { ar: '10 – 12 ساعة', en: '10 – 12 Hours' },
    sillage: { ar: 'قوي ولافت', en: 'Strong & Projecting' },
    prices: { 30: 250, 50: 360, 100: 550 },
    notes: {
      top: { ar: 'برغموت كالابريا · فلفل أسود', en: 'Calabrian Bergamot · Black Pepper' },
      heart: { ar: 'لافندر · فلفل سيتشوان · باتشولي', en: 'Lavender · Sichuan Pepper · Patchouli' },
      base: { ar: 'أمبروكسان · خشب الأرز · لابدانوم', en: 'Ambroxan · Cedar · Labdanum' },
    },
  },
  {
    id: 'baccarat-rouge',
    slug: 'baccarat-rouge-540',
    indexCode: '04',
    line: 'western',
    season: 'winter',
    climates: ['cold', 'formal-night'],
    occasionsList: ['evening', 'formal'],
    moods: ['warm-amber'],
    presence: 'bold',
    longevityScore: 5,
    sillageScore: 5,
    image: '/images/scent-amber.jpg',
    atmosphereImage: '/images/mood-saffron-amber.jpg',
    name: { ar: 'باكاراه روج 540', en: 'Baccarat Rouge 540' },
    lineLabel: { ar: 'عالمي', en: 'International' },
    seasonLabel: { ar: 'شتوي · فاخر', en: 'Luminous Winter' },
    hook: {
      ar: 'زعفران دافئ وعنبر أبيض في هالة بلورية فاخرة.',
      en: 'Warm saffron and crystalline amberwood with golden radiance.',
    },
    story: {
      ar: 'كيمياء عطرية نادرة تجمع خيوط الزعفران والياسمين مع دفء العنبر الخشبي وراتنج التنوب، لتمنحك هالة دافئة تتوهج في برودة الشتاء.',
      en: 'A luminous alchemy of saffron, jasmine, and warm amberwood floating over resinous cedar—crafted to bloom in cool night air.',
    },
    suitsWho: {
      ar: 'للجنسين (Unisex) وعشاق العطور الفاخرة الدافئة ذات الطابع المختلف.',
      en: 'Unisex icon for collectors drawn to radiant, sweet-amber sophistication.',
    },
    occasions: {
      ar: 'المناسبات الكبرى · الأفراح · سهرات الشتاء · الإهداء الراقي',
      en: 'Galas & weddings · Winter nights · Signature gifting',
    },
    longevity: { ar: '12+ ساعة', en: '12+ Hours' },
    sillage: { ar: 'واسع ومتوهج', en: 'Radiant & Memorable' },
    prices: { 30: 280, 50: 400, 100: 620 },
    notes: {
      top: { ar: 'زعفران · ياسمين مصري', en: 'Saffron · Egyptian Jasmine' },
      heart: { ar: 'عنبر خشبي · أمبرغريس', en: 'Amberwood · Ambergris' },
      base: { ar: 'راتنج التنوب · خشب الأرز', en: 'Fir Resin · Cedarwood' },
    },
  },
  {
    id: 'oud-wood',
    slug: 'oud-wood',
    indexCode: '05',
    line: 'eastern',
    season: 'aged',
    climates: ['cold', 'mild', 'formal-night'],
    occasionsList: ['formal', 'work', 'evening'],
    moods: ['aged-oud', 'spicy-wood'],
    presence: 'balanced',
    longevityScore: 5,
    sillageScore: 4,
    image: '/images/scent-oud.jpg',
    atmosphereImage: '/images/mood-spice-notes.jpg',
    name: { ar: 'عود وود', en: 'Oud Wood' },
    lineLabel: { ar: 'شرقي', en: 'Oriental' },
    seasonLabel: { ar: 'معتّقة · وقور', en: 'Aged & Refined' },
    hook: {
      ar: 'عود ناعم مدخّن مع الهيل وخشب الصندل بوقار هادئ.',
      en: 'Smoky aged oud softened by cardamom and creamy sandalwood.',
    },
    story: {
      ar: 'تفسير عصري للعود الشرقي بدون أي حدة؛ يلتقي العود المعتّق بخشب الورد والهيل والفانيليا والتونكا في توازن أرستقراطي هادئ.',
      en: 'An understated, velvet-smooth expression of aged oud harmonized with cardamom, rosewood, sandalwood, and warm tonka bean.',
    },
    suitsWho: {
      ar: 'لمن يبحث عن هيبة العود برصانة تناسب العمل واللقاءات الرفيعة.',
      en: 'Ideal for discerning tastes wanting quiet oriental authority in work or evening settings.',
    },
    occasions: {
      ar: 'الاجتماعات المهمة · المجالس الرسمية · أمسيات الخريف والشتاء',
      en: 'Executive gatherings · Formal receptions · Autumn & winter evenings',
    },
    longevity: { ar: '10 – 12 ساعة', en: '10 – 12 Hours' },
    sillage: { ar: 'متزن وعميق', en: 'Dignified & Deep' },
    prices: { 30: 290, 50: 420, 100: 650 },
    notes: {
      top: { ar: 'خشب الورد · هيل · فلفل', en: 'Rosewood · Cardamom · Pepper' },
      heart: { ar: 'عود معتّق · خشب الصندل · نجيل الهند', en: 'Aged Oud · Sandalwood · Vetiver' },
      base: { ar: 'تونكا · عنبر · فانيليا', en: 'Tonka Bean · Amber · Vanilla' },
    },
  },
  {
    id: 'oud-ispahan',
    slug: 'oud-ispahan',
    indexCode: '06',
    line: 'eastern',
    season: 'aged',
    climates: ['formal-night', 'cold'],
    occasionsList: ['evening', 'formal'],
    moods: ['aged-oud', 'warm-amber'],
    presence: 'bold',
    longevityScore: 5,
    sillageScore: 5,
    image: '/images/scent-ispahan.jpg',
    atmosphereImage: '/images/mood-saffron-amber.jpg',
    name: { ar: 'عود أصفهان', en: 'Oud Ispahan' },
    lineLabel: { ar: 'شرقي', en: 'Oriental' },
    seasonLabel: { ar: 'معتّقة · ملكي', en: 'Royal Aged' },
    hook: {
      ar: 'ورد دمشقي ولُبان فوق قاعدة عميقة من العود المعتّق.',
      en: 'Damask rose and frankincense anchored in deep aged oud.',
    },
    story: {
      ar: 'عطر شرقي معتّق عميق الأثر؛ يتعانق فيه الورد الدمشقي المخملي مع دخان اللبان والباتشولي والعود ليترك بصمة ملكية طويلة الثبات.',
      en: 'Ceremonial and enduring: velvety Damask rose intertwines with sacred frankincense, patchouli, and resinous aged oud.',
    },
    suitsWho: {
      ar: 'لعشاق العطور الشرقية الأصيلة والأمسيات الشتوية والمناسبات الاحتفالية.',
      en: 'Crafted for true lovers of regal Arabian rose-oud blends and grand evenings.',
    },
    occasions: {
      ar: 'الأعياد والمناسبات الرسمية · الأعراس · الليالي الشتوية',
      en: 'Festive celebrations · Weddings · Cold winter nights',
    },
    longevity: { ar: '14+ ساعة', en: '14+ Hours' },
    sillage: { ar: 'قوي وممتد', en: 'Majestic & Enduring' },
    prices: { 30: 280, 50: 400, 100: 620 },
    notes: {
      top: { ar: 'لابدانوم · زعفران', en: 'Labdanum · Saffron' },
      heart: { ar: 'ورد دمشقي · باتشولي · لُبان', en: 'Damask Rose · Patchouli · Frankincense' },
      base: { ar: 'عود معتّق · خشب الصندل · عنبر', en: 'Aged Oud · Sandalwood · Amber' },
    },
  },
];

const PERSONA_BY_MOOD: Record<FinderMood, LocalizedText> = {
  aquatic: { ar: 'صفاء الحضور النهاري', en: 'The Sunlit Minimalist' },
  'spicy-wood': { ar: 'الجاذبية العصرية الواثقة', en: 'The Tailored Modernist' },
  'warm-amber': { ar: 'دفء الأمسيات المتوهجة', en: 'The Nocturnal Icon' },
  'aged-oud': { ar: 'الوقار الشرقي الأصيل', en: 'The Royal Connoisseur' },
};

export function rankScentsForProfile(profile: FinderProfile): readonly ScoredRecommendation[] {
  const personaTitle = PERSONA_BY_MOOD[profile.mood];
  const scored = WAQAR_PERFUMES.map((perfume) => {
    let score = 38;
    const reasons: LocalizedText[] = [];

    if (perfume.moods.includes(profile.mood)) {
      score += 28;
      reasons.push({
        ar: `يتطابق مع ذائقتك في الخط العطري (${perfume.notes.heart.ar}).`,
        en: `Matches your olfactory mood (${perfume.notes.heart.en}).`,
      });
    }

    if (perfume.climates.includes(profile.climate)) {
      score += 16;
      reasons.push({
        ar: `موزون للأجواء المختارة (${perfume.seasonLabel.ar}).`,
        en: `Balanced for your chosen climate (${perfume.seasonLabel.en}).`,
      });
    }

    if (perfume.occasionsList.includes(profile.occasion)) {
      score += 12;
      reasons.push({
        ar: `ملائم لمناسباتك الأساسية (${perfume.occasions.ar.split('·')[0].trim()}).`,
        en: `Tailored to your occasion (${perfume.occasions.en.split('·')[0].trim()}).`,
      });
    }

    if (perfume.presence === profile.presence) {
      score += 6;
      reasons.push({
        ar: `يمنحك مستوى الحضور المطلوب بثبات ${perfume.longevity.ar}.`,
        en: `Delivers your desired presence with ${perfume.longevity.en} longevity.`,
      });
    }

    if (reasons.length === 0) {
      reasons.push({
        ar: `خيار متزن يجمع ${perfume.notes.top.ar} مع ثبات ${perfume.longevity.ar}.`,
        en: `A balanced signature blending ${perfume.notes.top.en}.`,
      });
    }

    return {
      perfume,
      matchPercent: Math.min(99, score),
      personaTitle,
      reasons,
    };
  });

  return [...scored].sort((a, b) => b.matchPercent - a.matchPercent);
}

export const FEATURED_SLUGS: readonly string[] = [
  'cool-water',
  'baccarat-rouge-540',
  'oud-ispahan',
];

export function getFeaturedScents(): readonly PerfumeItem[] {
  return WAQAR_PERFUMES.filter((p) => FEATURED_SLUGS.includes(p.slug));
}

export function getPerfumeBySlug(slug: string | null): PerfumeItem | undefined {
  if (!slug) {
    return undefined;
  }
  return WAQAR_PERFUMES.find((item) => item.slug === slug);
}

export function getComplementaryScents(currentId: string): readonly PerfumeItem[] {
  return WAQAR_PERFUMES.filter((item) => item.id !== currentId).slice(0, 2);
}

export interface FaqItem {
  readonly id: string;
  readonly question: LocalizedText;
  readonly answer: LocalizedText;
}

export const WAQAR_FAQS: readonly FaqItem[] = [
  {
    id: 'sample-guarantee',
    question: {
      ar: 'كيف أطمئن لرائحة العطر قبل فتح العبوة؟',
      en: 'How can I be sure about the scent before unsealing the bottle?',
    },
    answer: {
      ar: 'نرفق عيّنة اختبار 2 مل مجانية من نفس العطر مع كل طلب. جرّب العيّنة على بشرتك وملابسك أولًا؛ إذا لم تعجبك يمكنك إرجاع الزجاجة الأساسية مقفولة خلال 7 أيام واسترداد قيمتها.',
      en: 'Every order includes a complimentary 2ml matching tester vial. Test it on your skin first; if it is not for you, return the sealed full bottle within 7 days.',
    },
  },
  {
    id: 'alcohol-stains',
    question: {
      ar: 'هل المذيب آمن على البشرة وهل يترك بقعًا على الملابس؟',
      en: 'Is the formula safe on skin and will it stain fabrics?',
    },
    answer: {
      ar: 'نستخدم كحولًا إيثيليًا طبيًا نقيًا بتركيز 96% وزيوتًا عطرية صافية بدون إضافات رخيصة. عند الرش من مسافة 15 سم يتبخر بسلاسة ولا يترك بقعًا على الملابس.',
      en: 'We blend imported pure oils with 96% medical-grade ethanol. Sprayed from 15 cm, it evaporates cleanly without staining fabrics.',
    },
  },
  {
    id: 'bottle-packaging',
    question: {
      ar: 'هل الزجاجة والتغليف كما يظهران في الصور؟',
      en: 'Do the bottle and packaging match the site visuals?',
    },
    answer: {
      ar: 'نعم، تُعبأ العطور في زجاجات داكنة بغطاء ذهبي لحماية الزيت من الضوء، وتصلك داخل بوكس وقار الأسود وبجانبه العيّنة المجانية 2 مل، مع اختلاف طبيعي في ارتفاع القارورة بين 30 و50 و100 مل.',
      en: 'Yes—each scent arrives in a UV-protective dark glass flacon inside our matte-black presentation box alongside the separate 2ml tester vial.',
    },
  },
  {
    id: 'payment-delivery',
    question: {
      ar: 'ما طرق الدفع المتاحة وكم يستغرق التوصيل؟',
      en: 'What payment methods are accepted and how fast is delivery?',
    },
    answer: {
      ar: 'يتوفر الدفع عند الاستلام (كاش مع إتاحة معاينة البوكس قبل الدفع) أو عبر InstaPay، ويصل الطلب خلال 2–4 أيام عمل لجميع المحافظات (توصيل مجاني فوق 900 ج.م).',
      en: 'Choose Cash on Delivery (with courier box inspection) or InstaPay. Delivery takes 2–4 business days across Egypt and is complimentary above 900 EGP.',
    },
  },
  {
    id: 'longevity-expectations',
    question: {
      ar: 'كم يدوم ثبات العطر على الجلد والملابس؟',
      en: 'How long do the fragrances last on skin and fabric?',
    },
    answer: {
      ar: 'يدوم من 6 إلى 8 ساعات في العطور الصيفية المنعشة مثل كول ووتر، ومن 10 إلى 14 ساعة في العطور الشتوية والعود المعتّق مثل باكاراه وعود أصفهان.',
      en: 'Fresh summer signatures last 6–8 hours, while warm winter and aged oud blends deliver 10–14 hours with strong fabric retention.',
    },
  },
];

export function getLocalized(text: LocalizedText, lang: SiteLang): string {
  return text[lang];
}

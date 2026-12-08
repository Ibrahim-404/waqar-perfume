# وثيقة التصور الشامل وخطة التنفيذ — منصة دار «وقار» (`WAQAR`) للعطور الفاخرة

**الإصدار:** 1.0 (المرحلة التأسيسية — Day-Zero Launch Blueprint)  
**مسار المشروع:** `d:\perfume-ui`  
**النطاق التنفيذي للمرحلة الأولى:** تنفيذ صفحة رئيسية (`HomePage` على المسار `/`) مختصرة وعصرية بتجربة `3D` تفاعلية مع التمرير (`Scroll`) + اختبارات `Playwright`، بينما يُوثَّق الموقع الكامل ولوحة التحكم (`Dashboard`) كتخطيط معماري وتعاقدي جاهز للتنفيذ المرحلي دون بناء مساراتهما في هذه المرحلة.

---

## الفهرس التنفيذي

1. [هوية العلامة التجارية واستراتيجية اليوم صفر (Brand Identity & Day-Zero Strategy)](#1-هوية-العلامة-التجارية-واستراتيجية-اليوم-صفر-brand-identity--day-zero-strategy)
2. [معمارية الموقع الكاملة (Complete Website Architecture: Target State vs. Phase 1)](#2-معمارية-الموقع-الكاملة-complete-website-architecture-target-state-vs-phase-1)
3. [معمارية لوحة التحكم (Complete Dashboard Architecture — Planning Only)](#3-معمارية-لوحة-التحكم-complete-dashboard-architecture--planning-only)
4. [نماذج البيانات وعقود الواجهات البرمجية (Data Models & API Contracts)](#4-نماذج-البيانات-وعقود-الواجهات-البرمجية-data-models--api-contracts)
5. [خارطة الطريق المرحلية للتنفيذ (Phased Delivery Roadmap: Phase 1–4)](#5-خارطة-الطريق-المرحلية-للتنفيذ-phased-delivery-roadmap-phase-14)
6. [الحزمة التقنية والأداء وبوابات الجودة (Technical Stack, Performance & Quality Gates)](#6-الحزمة-التقنية-والأداء-وبوابات-الجودة-technical-stack-performance--quality-gates)

---

## 1. هوية العلامة التجارية واستراتيجية اليوم صفر (`Brand Identity & Day-Zero Strategy`)

### 1.1 التموضع الاستراتيجي للعلامة (`Brand Positioning`)
تنطلق علامة **«وقار» (`WAQAR`)** بوصفها دار عطور عربية فاخرة في مرحلتها التأسيسية الأولى، تتبنى فلسفة **الفخامة الهادئة (`Quiet Arabic Luxury`)** بعيدًا عن الصخب الدعائي التقليدي، وترتكز على ثلاثة أعمدة:
1. **التعتيق الحرفي البطيء (`Artisanal Maceration`)**: التركيز على نضج الزيوت العطرية النادرة (الزعفران، الورد الطائفي، البخور، العود الكمبودي، والعنبر) بتركيزات عالية (`Extrait de Parfum`).
2. **الإصدارات المرقمة المحدودة (`Limited Numbered Editions`)**: إطلاق دفعات صغيرة (`BatchRelease`) تحمل رقم التشغيلة وعدد القوارير المحدود بدل الإنتاج التجاري الواسع، مما يرفع القيمة الاقتنائية ويبرر آلية **القائمة الخاصة (`Private Waitlist`)** في يوم الإطلاق الأول.
3. **الحضور البصري المعاصر (`Editorial Digital Flagship`)**: تقديم واجهة رقمية بمستوى الدور العالمية تعتمد على المساحات السلبية المتزنة، والتباين اللوني العميق، وحركة `3D` سينمائية مقترنة بالتمرير تمنح الزائر إحساسًا ملموسًا بالقارورة قبل توفر التصوير الفوتوغرافي التجاري.

### 1.2 نظام الرموز البصرية (`Visual Design Tokens`)
تعتمد الواجهة على نظام تصميم مخصص (`Custom SCSS Tokens` في `src/styles.scss`) يجمع بين فخامة حجر الأوبسيديان وبريق الذهب المصقول ودفء العاج والعنبر، مع دعم كامل لاتجاه اللغة العربية (`dir="rtl"`, `lang="ar"`) ولمسات لاتينية رصينة لهوية `WAQAR`:

| الرمز الدلالي (`Token`) | القيمة اللونية (`Hex / RGBA`) | الاستخدام الوظيفي والجمالي |
|---|---|---|
| `--bg-obsidian` | `#0B0A09` | الخلفية الرئيسية الداكنة (`Obsidian Canvas`) لإبراز إضاءة القارورة والعنبر |
| `--bg-obsidian-elevated` / `--bg-glass` | `#14110E` / `rgba(18, 15, 12, 0.72)` | البطاقات التحريرية الزجاجية، الشريط العلوي المثبت (`Sticky Header`)، وخلفيات التعتيم (`Scrims`) |
| `--gold` | `#C8A46B` | الذهب المصقول (`Brushed Champagne Gold`) للعناوين الفرعية، الحواف، وشريط التقدم (`Scroll Hairline`) |
| `--gold-dim` | `rgba(200, 164, 107, 0.24)` | الفواصل الدقيقة (`Hairline Borders`) وإطارات الإدخال |
| `--ivory` | `#F4EFE6` | العاج الدافئ (`Warm Ivory`) للنصوص الأساسية عالية التباين (`WCAG AA+`) |
| `--ivory-muted` | `rgba(244, 239, 230, 0.74)` | النصوص التفسيرية، التسميات التوضيحية، وتفاصيل المكونات العطرية |
| `--amber` | `#8C4E1B` | العنبر العميق (`Deep Amber`) للقلب السائل داخل القارورة وتدرجات التوهج وحالات التركيز الدافئة |

**الخطوط المحلية بدون تحميل خارجي (`Zero-Network Typography Stack`)**:
- **الخط العربي وواجهة الاستخدام (`--font-arabic`)**: `'Geeza Pro', 'Noto Naskh Arabic', 'Tahoma', 'Segoe UI', system-ui, sans-serif`
- **خط العرض والأرقام والعلامة اللاتينية (`--font-display`)**: `'Didot', 'Bodoni MT', 'Georgia', 'Times New Roman', serif`

> **سبب معماري**: الامتناع عن تحميل خطوط أو صور عبر شبكات CDN خارجية يضمن في المرحلة الأولى سرعة تحميل فورية (`0` طلبات شبكة فاشلة، `0` أخطاء CORS/Offline) وتشغيلًا حتميًا (`Deterministic`) في اختبارات `Playwright`.

### 1.3 استراتيجية اليوم صفر (`Day-Zero Asset Strategy`) ومسار الترقية للأصول الإنتاجية
نظرًا لأن العلامة في بدايتها ولا تتوفر لديها حاليًا ملفات `CAD/GLTF` نهائية للقارورة أو جلسات تصوير استوديو (`Studio Photography`) أو خادم خلفي (`Backend API`)، تُعتمد استراتيجية **«الجاهزية الإجرائية القابلة للاستبدال» (`Procedural-to-Production Migration Path`)**:

1. **التمثيل ثلاثي الأبعاد الإجرائي (`Procedural 3D Assembly`)**:
   - بناء قارورة «وقار» برمجيًا بالكامل عبر `Three.js` (`BottleStage`): قاعدة وزجاج ثقيل بحواف مشطوفة (`Beveled Flacon`)، قلب عنبري داخلي متوهج، عنق وبخاخ بلون الذهب المصقول، وغطاء مغناطيسي أسود مطعّم بحلقة ذهبية، مع منصة عاكسة داكنة وجزيئات غبار ذهبي منشأة عبر `CanvasTexture` وإضاءة استوديو ثلاثية النقاط مع انعكاسات بيئية عبر `PMREMGenerator`.
   - توفير وضع احتياطي حتمي (`data-render-mode="fallback"`) يعتمد على أسطح CSS فاخرة عندما تغيب بيئة WebGL (مثل `jsdom` في اختبارات الوحدة).
2. **المحتوى التمهيدي المحكوم (`Curated Founding Copy`)**:
   - استخدام نصوص عربية رصينة وموجزة للإصدار التأسيسي `01` (`Extrait de Parfum · 100 مل`) بدون حشو تسويقي أو وعود مخزونية وهمية، مع نموذج قائمة انتظار يعمل محليًا بتحقق فوري (`Client-side Validation`) دون إرسال طلبات لشبكة غير موجودة بعد.
3. **مسار الترقية النظيف للأصول الحقيقية (`Zero-Rewrite Migration Path`)**:
   - عزل مصدر المشهد عبر عقد بيانات موحد (`SceneAssetConfig`) يحدد `renderStrategy: 'procedural' | 'gltf-draco'`.
   - عند توفر ملف `.glb` مضغوط بـ `DRACO` وخريطة إضاءة `.hdr/.exr` في المرحلة الرابعة، يتم تحميلها داخل `BottleStage` خلف نفس واجهة `computeScrollChoreography(progress)` ونفس سمات المراقبة (`data-scroll-progress`, `data-bottle-rotation-y`, `data-camera-z`) دون تعديل منطق التمرير أو هيكل الصفحة.
   - بالمثل، تتحول حقول `BottleStage` والبطاقات لاحقًا لقراءة صور `AVIF/WebP` من مسار الأصول أو `CDN` الخاص بالعلامة عبر واجهات `Fragrance` المعرفة في القسم 4.

---

## 2. معمارية الموقع الكاملة (`Complete Website Architecture: Target State vs. Phase 1`)

### 2.1 مقارنة نطاق المرحلة الأولى مقابل الحالة المستهدفة

| المسار (`Route`) | المكون المستهدف (`Component`) | الحالة في المرحلة 1 (`Phase 1`) | الوظيفة والمحتوى |
|---|---|---|---|
| `/` | `HomePage` (`src/app/features/home/home-page/`) | **مُنفَّذ بالكامل (`Implemented`)** | واجهة افتتاحية مختصرة من 4 مقاطع مع منصة `3D` متفاعلة بالتمرير وقائمة الانتظار الخاصة (`#early-access`) |
| `/heritage` | `HeritagePage` | **مخطط للمرحلة 2 (`Planned`)** | قصة دار «وقار»، فلسفة التعتيق، الجدول الزمني للنضج العطري، ومصادر المواد الخام |
| `/collection` | `CollectionPage` | **مخطط للمرحلة 2 (`Planned`)** | استعراض الإصدارات العطرية، التصفية حسب العائلة العطرية والتركيز، ومعاينة سريعة |
| `/collection/:slug` | `FragranceDetailPage` | **مخطط للمرحلة 2 (`Planned`)** | مستكشف الهرم العطري (`Olfactory Pyramid`)، مؤشرات الثبات والفوحان (`Sillage & Longevity`)، ومعاينة `3D` تفاعلية للقارورة |
| `/concierge` | `ConciergePage` | **مخطط للمرحلة 2–3 (`Planned`)** | خدمة الاستشارة الخاصة، حجز الدفعات المحدودة، وتخصيص النقش (`Engraving`) |
| `/bag` | `BagCheckoutPage` | **مخطط للمرحلة 3 (`Planned`)** | حقيبة الحجز المسبق (`Pre-Order Bag`)، حساب الضرائب والشحن المبرد، وبوابة الدفع |

> **قيد حاسم للمرحلة الأولى**: يقتصر التطبيق الفعلي حاليًا على المسار `/` فقط. لا يحتوي الشريط العلوي (`<header class="top-bar">`) على أي روابط ميتة أو مسارات غير مبنية؛ إذ يرتبط زر الدعوة الوحيد (`القائمة الخاصة`) بالمرساة الداخلية `#early-access` داخل نفس الصفحة لضمان صفر أخطاء `404` أو تنقلات معطلة.

### 2.2 البنية التفصيلية للصفحة الرئيسية (`/` — Phase 1 Implemented Contract)

تُبنى صفحة `HomePage` كسرد تحريري مضغوط فوق طبقة عرض `3D` مستمرة (`<app-bottle-stage>`):

1. **الشريط العلوي المثبت (`<header class="top-bar">`)**:
   - شعار العلامة الثنائي (`وقار` / `WAQAR`).
   - مؤشر خطي رفيع لتقدم التمرير (`Scroll Progress Hairline`) متزامن مع `ScrollProgressService`.
   - رابط داخلي وحيد (`href="#early-access"`) بعنوان «القائمة الخاصة».
2. **منصة العرض الثلاثية الأبعاد (`<app-bottle-stage data-testid="bottle-stage">`)**:
   - طبقة خلفية ثابتة/لاصقة (`Sticky/Fixed Viewport Stage`) تستجيب لحظيًا لقيمة التمرير المنعّمة `smoothedProgress ∈ [0, 1]`.
   - تتوضع القارورة في سطح المكتب (`width >= 768px`) بتوازن بصري يحترم القراءة اليمينية (`RTL`) مع طبقات تظليل متدرجة (`Gradient Scrims`) لحفظ وضوح النص، وتتمركز في الجوال (`width < 768px`، مثل `390px–767px`) بمقياس مضبوط يمنع أي قص أو تجاوز أفقي.
3. **المقطع الأول — الاستهلال (`data-testid="section-hero"`)**:
   - العنوان الرئيسي: «وقار — حضورٌ يسبق الكلام».
   - العنوان الفرعي التمهيدي: «دار وقار للعطور النادرة · الإصدار التأسيسي 01».
   - موجه بصري هادئ للتمرير لاستكشاف التكوين العطري.
4. **المقطع الثاني — الهرم العطري (`data-testid="section-notes"`)**:
   - ثلاث وقفات عطرية مركزة ومتناغمة مع لحظة ارتفاع غطاء القارورة (`Cap Reveal Beat` عند `progress ∈ [0.30, 0.70]`):
     - **المقدمة**: زعفران وبرغموت داكن.
     - **القلب**: ورد طائفي وبخور.
     - **القاعدة**: عود كمبودي وعنبر.
5. **المقطع الثالث — الإصدار التأسيسي والحرفية (`data-testid="section-edition"`)**:
   - بيان تأسيسي مختصر حول التعتيق البطيء والقوارير المرقمة والمعاينة التفاعلية للإصدار الأول.
   - ثلاث مواصفات تقنية بارزة: `100 مل` · `Extrait de Parfum` · `إصدار محدود`.
6. **المقطع الرابع — القائمة الخاصة والتذييل (`data-testid="section-waitlist"`, `#early-access`)**:
   - نموذج تسجيل بريدي مصمم بالكامل بـ `SCSS` مخصص، يتحقق من صحة البريد إلكترونيًا على مستوى العميل (`Client-side`) ويُظهر حالة تأكيد فورية أنيقة دون طلبات شبكة في المرحلة الأولى.
   - تذييل بسيط يحمل حقوق دار «وقار».

### 2.3 الصفحات المخططة للمرحلتين الثانية والثالثة (`Target State Specification`)
- **`/heritage` (`HeritagePage`)**: خط زمني تفاعلي لمراحل التخمير والتعتيق (من 6 إلى 18 شهرًا)، خريطة مصدرية غير تجارية لمناطق الزعفران والورد الطائفي والعود، ومعرض صور استوديو عالية الدقة عند توفرها.
- **`/collection` و `/collection/:slug`**: شبكة عرض محدودة (3–5 عطور تأسيسية فقط حفاظًا على الندرة)، وصفحة تفاصيل توفر أزرار تبديل الكاميرا (`360°`, `Cap Detail`, `Elixir Core`)، وبيانات الدفعة (`BatchRelease`)، وحالة التوفر (`Upcoming`, `WaitlistOnly`, `Available`, `SoldOut`).
- **`/concierge` و `/bag`**: تدفق طلب مسبق (`PreOrder`) من 3 خطوات (اختيار السعة والدفعة -> نقش الاسم أو الأحرف الأولى بالخط العربي/اللاتيني -> عنوان الشحن والدفع الإلكتروني).

---

## 3. معمارية لوحة التحكم (`Complete Dashboard Architecture — Planning Only`)

> **تنبيه حوكمة ونطاق**: لوحة التحكم غير مُنفَّذة تشغيليًا أو موجهة عبر `Router` في المرحلة الأولى. الملفات الموجودة مسبقًا في `src/app/dashboard/` (`dashboard.ts`, `dashboard.html`, `dashboard.scss`, `dashboard.spec.ts`) هي مجرد نواة أولية غير مربوطة بالمسارات (`Unrouted Stub`) يتم إصلاح أخطائها البرمجية في المرحلة الأولى لأغراض نظافة البناء (`Build Hygiene`) فقط، على أن يبدأ بناؤها الفعلي في المرحلة الثالثة.

تتكون لوحة إدارة «وقار» (`Waqar Atelier Console`) من خمس وحدات معمارية متكاملة:

### 3.1 وحدة المؤشرات التنفيذية (`Executive KPI Overview`)
- **قمع تحويل القائمة الخاصة (`Waitlist Conversion Funnel`)**: إجمالي المسجلين، نسبة تفعيل الدعوات الخاصة، ومعدل التحول إلى طلب مسبق مدفوع.
- **مؤشرات تفاعل الـ `3D` عبر التمرير (`3D Scroll Engagement Telemetry`)**: متوسط عمق التمرير (`Average Max Scroll Progress`)، نسبة الوصول إلى مقطع الهرم العطري (`progress >= 0.45`) وإلى مقطع القائمة الخاصة (`progress >= 0.90`)، ومعدل تفعيل وضع `WebGL` مقابل `Fallback` حسب الأجهزة.
- **إيرادات الدفعات المسبقة (`Pre-Order Revenue`)**: صافي الحجوزات حسب الإصدار والسعة والعملة.

### 3.2 وحدة إدارة العطور والتشغيلات (`Fragrance & Batch Inventory`)
- إدارة بطاقات العطور (`SKU`, `slug`, الاسم العربي والإنجليزي، التركيز `concentration`, السعة بالمليلتر `volumeMl`, وصف الهرم العطري `OlfactoryLayer[]`).
- إدارة التشغيلات المرقمة (`BatchRelease`): رقم التشغيلة (`batchCode` مثل `WQR-B01-2026`)، تاريخ التعبئة والنضج، السقف الإجمالي للقوارير (`totalUnits`)، الوحدات المحجوزة (`reservedUnits`)، والوحدات المتبقية، مع قفل تلقائي للحجز عند نفاد التشغيلة.

### 3.3 وحدة الطلبات وطوابير الاستشارة الخاصة (`Orders & Concierge Requests Queue`)
- **طابور القائمة الخاصة (`Waitlist Queue`)**: فرز المسجلين، إصدار رموز دعوة محدودة الصلاحية (`Invite Token`)، وتتبع حالة الإشعار (`pending`, `invited`, `converted`, `archived`).
- **إدارة الحجوزات المسبقة (`Pre-Order Fulfillment`)**: مراجعة طلبات النقش المخصص (`engravingText`)، تحديث حالات التجهيز (`pending_payment`, `confirmed`, `engraving`, `dispatched`, `delivered`)، وربط أرقام التتبع.

### 3.4 استوديو المحتوى والأصول الثلاثية الأبعاد (`CMS & 3D Asset Studio`)
- **محول استراتيجية العرض (`SceneAssetConfig` Controller)**: التبديل الآمن بين الوضع الإجرائي (`procedural`) ووضع النماذج الجاهزة (`gltf-draco`) لكل إصدار دون الحاجة لنشر كود جديد (`Zero-Deploy Asset Cutover`).
- **ضبط الإضاءة والبيئة**: تعديل شدة إضاءة الحافة الذهبية (`rimLightIntensity`)، ولون السائل العنبري، ورابط خريطة `HDRI`، مع معاينة حية قبل النشر.
- **نشر المحتوى التحريري**: إدارة النصوص العربية والإنجليزية للمقاطع، وإدراج صور الاستوديو المعتمدة بصيغ `AVIF/WebP`.

### 3.5 صلاحيات الوصول وسجل التدقيق (`RBAC & Audit Trail`)
- **الأدوار الوظيفية (`Role-Based Access Control`)**:
  - `Admin`: صلاحيات كاملة تشمل الإعدادات الأمنية، نشر الأصول، وإدارة المستخدمين.
  - `Curator`: تحرير المحتوى العطري، الهرم العطري، وضبط إضاءة/نصوص استوديو الـ `3D` بدون صلاحيات مالية.
  - `Operations`: إدارة المخزون الفعلي للتشغيلات، طابور القائمة الخاصة، وتنفيذ الطلبات والشحن.
- **سجل التدقيق غير القابل للتعديل (`Immutable Audit Trail`)**: تسجيل كل عملية تعديل على الأسعار، أرصدة التشغيلات، أو تفعيل نماذج `GLTF` مع الطابع الزمني وهوية المنفذ والقيمة قبل وبعد التغيير.

---

## 4. نماذج البيانات وعقود الواجهات البرمجية (`Data Models & API Contracts`)

### 4.1 نماذج البيانات الأساسية (`Core TypeScript Schemas`)

```typescript
export type ConcentrationType =
  | 'Extrait de Parfum'
  | 'Eau de Parfum Intense'
  | 'Attar Oil';

export interface OlfactoryLayer {
  tier: 'top' | 'heart' | 'base';
  labelAr: string;
  labelEn: string;
  notesAr: string[];
  notesEn: string[];
  intensityWeight: number; // 1..100 for sensory telemetry visualization
}

export interface SceneAssetConfig {
  id: string;
  fragranceId: string;
  renderStrategy: 'procedural' | 'gltf-draco';
  gltfUrl?: string;
  dracoDecoderPath?: string;
  hdriEnvUrl?: string;
  liquidColorHex: string;   // Day-Zero default: '#8C4E1B'
  capColorHex: string;      // Day-Zero default: '#0B0A09'
  collarColorHex: string;   // Day-Zero default: '#C8A46B'
  rimLightIntensity: number;
  initialRotationY: number;
  updatedAt: string;
}

export interface BatchRelease {
  id: string;
  fragranceId: string;
  batchCode: string;        // e.g. 'WQR-01-2026'
  macerationMonths: number;
  bottledAt: string;        // ISO-8601 date
  totalUnits: number;
  reservedUnits: number;
  availableUnits: number;
  unitPriceSar: number;
  status: 'macerating' | 'waitlist_only' | 'open_preorder' | 'exhausted';
}

export interface Fragrance {
  id: string;
  slug: string;
  sku: string;
  nameAr: string;
  nameEn: string;
  editionLabelAr: string;   // e.g. 'الإصدار التأسيسي 01'
  concentration: ConcentrationType;
  volumeMl: number;
  descriptionAr: string;
  descriptionEn: string;
  olfactoryPyramid: OlfactoryLayer[];
  activeBatchId: string;
  sceneConfig: SceneAssetConfig;
  heroImageUrl?: string;    // Optional in Day-Zero; required when studio photography ships
  isPublished: boolean;
}

export interface WaitlistEntry {
  id: string;
  email: string;
  locale: 'ar' | 'en';
  fragranceSlug: string;
  sourceSection: 'home-waitlist' | 'concierge';
  maxScrollProgress?: number; // 0..1 telemetry captured at signup
  status: 'pending' | 'invited' | 'converted' | 'archived';
  inviteToken?: string;
  createdAt: string;
}

export interface PreOrder {
  id: string;
  orderNumber: string;      // e.g. 'WQR-ORD-00042'
  fragranceId: string;
  batchId: string;
  batchSerialNumber?: number; // Numbered bottle allocation (1..totalUnits)
  customerName: string;
  customerEmail: string;
  quantity: number;
  engravingText?: string;   // Max 16 chars
  totalAmountSar: number;
  currency: 'SAR' | 'AED' | 'USD';
  paymentStatus: 'unpaid' | 'authorized' | 'paid' | 'refunded';
  fulfillmentStatus: 'queued' | 'engraving' | 'packed' | 'dispatched' | 'delivered';
  createdAt: string;
}
```

### 4.2 خريطة نقاط النهاية البرمجية (`REST API Contract — /api/v1/*`)

| المجموعة | المسار (`Endpoint`) | الطريقة (`Method`) | الصلاحية (`Auth`) | الوصف المختصر والمدخلات/المخرجات |
|---|---|---|---|---|
| **العطور العامة** | `/api/v1/fragrances` | `GET` | `Public` | إرجاع قائمة العطور المنشورة (`Fragrance[]`) مع ملخص التشغيلة النشطة (`BatchRelease`) |
| **العطور العامة** | `/api/v1/fragrances/:slug` | `GET` | `Public` | إرجاع التفاصيل الكاملة لعطر محدد، الهرم العطري، وإعدادات المشهد (`SceneAssetConfig`) |
| **القائمة الخاصة** | `/api/v1/waitlist` | `POST` | `Public (Rate-Limited)` | تسجيل بريد إلكتروني جديد (`{ email, locale, fragranceSlug, maxScrollProgress }`) وإرجاع `201 Created` (أو تعامل متكافئ `Idempotent` عند التكرار) |
| **القائمة الخاصة** | `/api/v1/waitlist/verify/:token` | `GET` | `Public` | التحقق من صلاحية رمز الدعوة الخاصة قبل السماح بالطلب المسبق |
| **الطلبات المسبقة** | `/api/v1/orders` | `POST` | `Public + InviteToken` | إنشاء طلب حجز مسبق (`PreOrder`) مرتبط بـ `batchId` مع حجز ذري (`Atomic Decrement`) للوحدات المتاحة |
| **الطلبات المسبقة** | `/api/v1/orders/:orderNumber` | `GET` | `Signed Order Token` | تتبع حالة الطلب المسبق والنقش والشحن |
| **إدارة المخزون** | `/api/v1/admin/fragrances` | `POST` / `PATCH` | `RBAC: Admin, Curator` | إنشاء أو تعديل بيانات العطر والهرم العطري |
| **إدارة التشغيلات** | `/api/v1/admin/batches` | `POST` / `PATCH` | `RBAC: Admin, Operations` | فتح تشغيلة جديدة أو تعديل حالة التوفر والوحدات |
| **إدارة القائمة** | `/api/v1/admin/waitlist` | `GET` / `POST` | `RBAC: Admin, Operations` | استعراض المسجلين وإرسال دفعات الدعوات (`POST .../invite`) |
| **إدارة الطلبات** | `/api/v1/admin/orders` | `GET` / `PATCH` | `RBAC: Admin, Operations` | تحديث حالة النقش والشحن وتأكيد التسليم |
| **استوديو 3D** | `/api/v1/admin/scene-assets/:fragranceId` | `PUT` | `RBAC: Admin, Curator` | تحديث `SceneAssetConfig` (التبديل إلى `gltf-draco` وضبط الإضاءة) مع تسجيل حدث في `AuditTrail` |
| **التقارير والتدقيق** | `/api/v1/admin/kpis` & `/api/v1/admin/audit-logs` | `GET` | `RBAC: Admin` | قراءة مؤشرات الأداء التنفيذية وسجل التدقيق غير القابل للتعديل |

---

## 5. خارطة الطريق المرحلية للتنفيذ (`Phased Delivery Roadmap: Phase 1–4`)

صُممت خارطة الطريق بحيث تعكس واقع علامة ناشئة تبدأ بتحقق سريع من الهوية والطلب الفعلي قبل الاستثمار في البنية الخلفية أو الإنتاج المرئي المكلف:

| المرحلة | النطاق الأساسي (`Scope`) | المخرجات الفنية والتجارية | معيار الجاهزية للانتقال (`Exit Gate`) |
|---|---|---|---|
| **المرحلة 1 (الحالية): التأسيس والإطلاق المبدئي (`MVP Home & Verification`)** | صفحة `/` فقط + وثيقة الخطة + إصلاح الملفات المبدئية العالقة | 1. وثيقة التصور والخطة (`docs/WAQAR_CONCEPT_AND_IMPLEMENTATION_PLAN.md`).<br>2. محرك تمرير مخصص (`ScrollProgressService`) + مشهد قارورة إجرائي (`BottleStage` عبر `Three.js`) بوضع احتياطي آمن.<br>3. صفحة `HomePage` بـ 4 مقاطع باللغة العربية `RTL` ونموذج انتظار محلي.<br>4. تغطية اختبارات الوحدة (`Vitest`) والتحقق الشامل بـ `Playwright` على سطح المكتب والجوال. | اجتياز `npm run build` ضمن ميزانيات الحجم، و`ng test --watch=false`، و`npm run test:e2e` بنسبة 100% بدون أخطاء وحدة تحكم أو تجاوز أفقي. |
| **المرحلة 2: التفاعل الخلفي والتصوير الفوتوغرافي (`Waitlist API & Collection`)** | ربط قاعدة بيانات قائمة الانتظار + صفحات السرد والمجموعة + تصوير استوديو حقيقي | 1. تفعيل `POST /api/v1/waitlist` مع حماية ضد الإغراق (`Rate Limiting`) ورسائل تأكيد بريدية.<br>2. بناء مسارات `/heritage` و`/collection` و`/collection/:slug`.<br>3. إدخال صور استوديو عالية الدقة (`AVIF/WebP`) للإصدار الأول مع الحفاظ على القارورة الإجرائية التفاعلية. | نجاح تسجيل البريد في قاعدة البيانات، واجتياز `Lighthouse Performance >= 90` واختبارات المسارات الجديدة. |
| **المرحلة 3: لوحة التحكم والتجارة المحدودة (`Dashboard MVP & Pre-Order Checkout`)** | تفعيل وحدة الإدارة والطلبات المسبقة | 1. تفعيل التوجيه الآمن لمسار `/dashboard` (واستبدال النواة المؤقتة `src/app/dashboard/` بالوحدات الخمس).<br>2. تطبيق نظام الصلاحيات (`RBAC`) وسجل التدقيق.<br>3. إطلاق مساري `/concierge` و`/bag` مع الحجز الذري للتشغيلات (`BatchRelease`) وربط بوابة الدفع والشحن. | اختبار دورة الطلب المسبق كاملة من الدعوة وحتى الخصم الذري من مخزون التشغيلة وإصدار رقم القارورة. |
| **المرحلة 4: الواقعية الفائقة والتوسع العالمي (`Photorealistic GLTF/HDRI & Bilingual SSR`)** | أصول `3D` حقيقية من الـ `CAD` + تعدد اللغات + تصيير الخادم (`SSR`) | 1. تفعيل `renderStrategy: 'gltf-draco'` مع خرائط `HDRI` حقيقية عبر `SceneAssetConfig` دون كسر حركة التمرير.<br>2. دعم ثنائي اللغة الكامل (`ar` / `en`) مع تبديل ديناميكي للاتجاه `RTL/LTR`.<br>3. تفعيل Angular SSR والتخزين المؤقت الطرفي (`Edge Caching`) لتحسين الفهرسة والظهور الأولي (`LCP`). | ثبات معدل الإطارات (`>= 50 FPS`) على الأجهزة المتوسطة مع نماذج `DRACO`، وتغطية كاملة لاختبارات `AR/EN`. |

---

## 6. الحزمة التقنية والأداء وبوابات الجودة (`Technical Stack, Performance & Quality Gates`)

### 6.1 المعمارية التقنية والالتزام بالقيود الصارمة
- **إطار الواجهة (`Frontend Core`)**: Angular `^21.2.0` بمعمارية المكونات المستقلة (`Standalone Components`)، ومجمع `@angular/build:application`، ولغة TypeScript `~5.9.2` بتفعيل `strict: true` و`strictTemplates: true`.
- **التصميم (`Custom Styling`)**: ملفات `SCSS` مكتوبة يدويًا بالكامل وفق الرموز البصرية المحددة في القسم `1.2`؛ **يُحظر تمامًا** استخدام أي مكتبات واجهات أو أطر CSS جاهزة (مثل Bootstrap, Tailwind CSS, Angular Material, PrimeNG, NG-ZORRO).
- **محرك التمرير المخصص (`Custom Scroll Engine`)**:
  - تنفيذ `ScrollProgressService` داخليًا (`src/app/core/scroll/scroll-progress.service.ts`) ليعمل خارج منطقة التغيير (`NgZone.runOutsideAngular`) عبر مستمعات `passive` للتمرير وتغيير الحجم.
  - استخدام تنعيم أسي مرتبط بفارق الزمن (`Delta-Time Clamped Exponential Damping`: `dt = min((now - last) / 1000, 0.05)` و`alpha = 1 - exp(-lambda * dt)`) مع التثبيت التام (`Snap`) عند الاقتراب من الهدف (`|target - current| < 0.0005`) لضمان سلاسة بصرية دون وضع `scroll-behavior: smooth` في CSS الذي يعيق دقة التمرير البرمجي.
  - **يُحظر تمامًا** استخدام Lenis أو Locomotive Scroll أو ScrollTrigger أو استيراد `gsap` داخل `HomePage` أو `BottleStage`.
- **محرك الـ `3D` المخصص (`Custom Three.js Lifecycle & Fallback`)**:
  - استخدام `three ^0.187.0` مباشرة بدون أغلفة جاهزة (`angular-three`, `model-viewer`, Spline).
  - تحميل `three` ديناميكيًا عبر `await import('three')` داخل `BottleStage` لفصل مكتبة الـ `3D` في حزمة مؤجلة (`Lazy Chunk`) والحفاظ على الحزمة الابتدائية خفيفة.
  - فحص توفر `webgl2` / `webgl` على عنصر `<canvas>` مسبقًا قبل إنشاء `WebGLRenderer`: في حال غياب السياق (مثل بيئة `jsdom` أو تعطيل WebGL) ينتقل المكون بهدوء إلى وضع `'fallback'` (`data-render-mode="fallback"`) مع الاستمرار في تحديث سمات التمرير والحركة بدون رمي استثناءات أو تسجيل أخطاء وحدة تحكم.
  - التنظيف الكامل عند `ngOnDestroy()`: ضبط علم `destroyed = true` (لحماية التحميل غير المتزامن)، إلغاء `requestAnimationFrame`، فصل `ResizeObserver`، وتحرير كافة `BufferGeometry` و`Material` و`Texture` و`PMREMGenerator` و`WebGLRenderer`.

### 6.2 ميزانيات الحزم والأداء (`Bundle Budgets` — `angular.json`)
- **الحزمة الابتدائية (`initial`)**: حد التحذير `500kB` وحد الخطأ `1MB`. بفضل التحميل الكسول لمكتبة `three` وغياب مكتبات الواجهة الثقيلة، يبقى حجم `initial` أقل من `500kB` بدون أي تحذيرات بناء.
- **أنماط كل مكون (`anyComponentStyle`)**: حد التحذير `4kB` وحد الخطأ `8kB`. تُجمع القواعد المشتركة والمتغيرات في `src/styles.scss` بينما تبقى ملفات `.scss` الخاصة بالمكونات خفيفة ومضغوطة تحت `4kB`.
- **زمن التسوية والاستجابة (`Determinism & Responsiveness`)**: عدم الاعتماد على أي أصول شبكية خارجية يضمن زمن تحميل حتمي وصفر طلبات فاشلة عبر الشبكة.

### 6.3 بوابات الجودة والتحقق الآلي (`Verification & CI Gates`)

| البوابة (`Gate`) | الأمر التنفيذي (`Command`) | معايير الاجتياز الإلزامية (`Pass Criteria`) |
|---|---|---|
| **1. التحقق من البناء والميزانيات** | `$env:CI="true"; npm run build` | رمز خروج `0`، توليد `dist/perfume-ui/browser/`، صفر أخطاء TypeScript/Template، وبقاء `initial < 500kB` و`anyComponentStyle < 4kB` |
| **2. اختبارات الوحدة (`Vitest`)** | `npx ng test --watch=false` | رمز خروج `0` في بيئة `jsdom`، واجتياز اختبارات الدالة الصرفة `computeScrollChoreography`، و`ScrollProgressService`، و`BottleStage` (بوضع `fallback` وتحديث السمات مع التمرير)، و`HomePage`، والملفات التأسيسية المصلحة |
| **3. التحقق الشامل (`Playwright E2E`)** | `npm run test:e2e` | بناء النسخة الإنتاجية وخدمتها محليًا على `http://127.0.0.1:4173` وتشغيل اختبارات Chromium مع WebGL (`SwiftShader`) على مقاسي **Desktop (`1440x900`)** و**Mobile (`390x844`)** للتحقق من:<br>1. صفر `console.error`، صفر `pageerror`، وصفر طلبات فاشلة (`status >= 400`).<br>2. تهيئة `<canvas>` ثلاثي الأبعاد (`data-render-mode="webgl"`, `data-ready="true"`) وتباين فعلي غير فارغ في وحدات البكسل.<br>3. تغير قيم `data-scroll-progress` و`data-bottle-rotation-y` و`data-camera-z` وصورة البكسلات الفعلية للـ `<canvas>` عند التمرير بين `0%` و`~45%` و`~90%`.<br>4. ظهور محتوى «وقار» والأقسام الأربعة بسلامة تامة مع `scrollWidth <= clientWidth` (صفر تجاوز أفقي).<br>5. عمل نموذج القائمة الخاصة `#early-access` حتى حالة التأكيد بدون أخطاء. |

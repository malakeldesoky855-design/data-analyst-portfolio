export type Lang = 'en' | 'ar';

export interface DashboardPage {
  id: string;
  tabLabel: { en: string; ar: string };
  title: { en: string; ar: string };
  caption: { en: string; ar: string };
  imageSrc: string;
  imageAlt: { en: string; ar: string };
  thumbStyle: 'bars' | 'horizontal' | 'split' | 'sales';
}

export interface ProjectItem {
  id: string;
  index: string;
  fileName: string;
  kicker: { en: string; ar: string };
  title: { en: string; ar: string };
  tools: string;
  summaryCaption: { en: string; ar: string };
  kpis: { value: string; label: { en: string; ar: string } }[];
  insights: { en: string[]; ar: string[] };
  modeling: { en: string[]; ar: string[] };
  pages: DashboardPage[];
}

export interface CertificateItem {
  id: string;
  index: string;
  date: { en: string; ar: string };
  title: { en: string; ar: string };
  issuer: { en: string; ar: string };
  description: { en: string; ar: string };
  badgeCode: string;
  accentColor: string;
  imageSrc: string;
}

export const PORTRAIT_SRC = '/assets/aistudio/WhatsApp_Image_2026-12-04_at_2.28.31_AM_a01455c4.jpeg';
export const BENHA_LOGO_SRC = '/assets/aistudio/download_3bc8d1b9.png';

export const PROFILE = {
  email: 'malakeldesoky855@gmail.com',
  linkedin: 'https://www.linkedin.com/in/malak-eldesoky',
  location: { en: 'Benha, Egypt', ar: 'بنها، مصر' },
};

export const SECTIONS = [
  { id: 'home', code: 'DA 001', index: '01/08', label: { en: 'Home', ar: 'الرئيسية' } },
  { id: 'about', code: 'DA 002', index: '02/08', label: { en: 'About Me', ar: 'نبذة عني' } },
  { id: 'education', code: 'DA 003', index: '03/08', label: { en: 'Education & Certs', ar: 'التعليم والشهادات' } },
  { id: 'skills', code: 'DA 004', index: '04/08', label: { en: 'Skills', ar: 'المهارات' } },
  { id: 'services', code: 'DA 005', index: '05/08', label: { en: 'Services', ar: 'الخدمات' } },
  { id: 'projects', code: 'DA 006', index: '06/08', label: { en: 'Projects', ar: 'المشاريع' } },
  { id: 'testimonials', code: 'DA 007', index: '07/08', label: { en: 'Client Reviews', ar: 'آراء العملاء' } },
  { id: 'contact', code: 'DA 008', index: '08/08', label: { en: 'Contact', ar: 'تواصل معي' } },
] as const;

export const HERO_METRICS = [
  {
    value: '20K+',
    label: {
      en: 'Insurance Claims Modeled (25.01B)',
      ar: 'مطالبة تأمين طبي محللة (25.01 مليار)',
    },
  },
  {
    value: '6',
    label: {
      en: 'MENA Markets Analyzed (47.22% Margin)',
      ar: 'أسواق عربية محللة (هامش ربح 47.22%)',
    },
  },
  {
    value: '3',
    label: {
      en: 'Credentials (Orient AI · Cisco · ITIDA)',
      ar: 'شهادات وتدريبات (Orient AI · Cisco · ITIDA)',
    },
  },
  {
    value: 'End-to-End',
    label: {
      en: 'Power BI · DAX · Star Schema · SQL',
      ar: 'Power BI · DAX · Star Schema · SQL',
    },
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'orient-ai',
    index: '01',
    date: { en: 'Sep 8 – Oct 8, 2026', ar: '8 سبتمبر – 8 أكتوبر 2026' },
    title: {
      en: 'AI Department Internship Certificate',
      ar: 'شهادة تدريب بقسم الذكاء الاصطناعي',
    },
    issuer: {
      en: 'Orient Insurance (Al Futtaim Group)',
      ar: 'أورينت للتأمين (مجموعة الفطيم)',
    },
    description: {
      en: 'Completed corporate internship in the AI Department at Orient Insurance Company Egypt, recognized for initiative and improving service standards.',
      ar: 'إتمام تدريب عملي في قسم الذكاء الاصطناعي بشركة أورينت للتأمين مصر، مع إشادة بالمبادرة وتحسين معايير الخدمة.',
    },
    badgeCode: 'ORIENT · AI',
    accentColor: '#0f2942',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_2.23.47_AM_3750e0af.jpeg',
  },
  {
    id: 'cisco-ds',
    index: '02',
    date: { en: '25 Jul 2026', ar: '25 يوليو 2026' },
    title: {
      en: 'Introduction to Data Science',
      ar: 'مقدمة في علم البيانات',
    },
    issuer: {
      en: 'Cisco Networking Academy · ELCC',
      ar: 'أكاديمية سيسكو للشبكات · ELCC',
    },
    description: {
      en: 'Offered by E-Learning Competence Center (ELCC Academy) & MCIT through the Cisco Networking Academy program.',
      ar: 'مقدمة من مركز الكفاءة للتعلم الإلكتروني (ELCC) ووزارة الاتصالات من خلال برنامج أكاديمية سيسكو للشبكات.',
    },
    badgeCode: 'CISCO · DS',
    accentColor: '#168aad',
    imageSrc: '/assets/aistudio/1784995826391_c8a2386a.jpg',
  },
  {
    id: 'itida-camp',
    index: '03',
    date: { en: 'Certificate of Completion', ar: 'شهادة إتمام تدريب' },
    title: {
      en: 'Data Analysis Camp',
      ar: 'معسكر تحليل البيانات',
    },
    issuer: {
      en: 'ITIDA · TIEC · Creativa · Right Solutions',
      ar: 'إيتيدا · TIEC · كرياتيفا · Right Solutions',
    },
    description: {
      en: 'Intensive hands-on Data Analysis Camp covering data preparation, exploratory analysis, KPI design, and dashboard storytelling.',
      ar: 'معسكر عملي مكثف في تحليل البيانات شمل تنظيف البيانات، التحليل الاستكشافي، تصميم مؤشرات الأداء، وبناء لوحات المعلومات.',
    },
    badgeCode: 'ITIDA · DA',
    accentColor: '#9c6d42',
    imageSrc: '/assets/aistudio/1777389113056_e6fcd14c.jpg',
  },
];

export const SKILLS = [
  {
    iconId: 'powerbi' as const,
    category: { en: 'BI & Dashboards', ar: 'ذكاء الأعمال' },
    title: { en: 'Power BI', ar: 'Power BI' },
  },
  {
    iconId: 'dax' as const,
    category: { en: 'Metrics & KPIs', ar: 'المعادلات ومؤشرات الأداء' },
    title: { en: 'DAX', ar: 'DAX' },
  },
  {
    iconId: 'powerquery' as const,
    category: { en: 'ETL & Data Modeling', ar: 'تجهيز ونمذجة البيانات' },
    title: { en: 'Power Query & Star Schema', ar: 'Power Query و Star Schema' },
  },
  {
    iconId: 'python' as const,
    category: { en: 'Programming & EDA', ar: 'البرمجة وتحليل البيانات' },
    title: { en: 'Python', ar: 'Python' },
  },
  {
    iconId: 'sql' as const,
    category: { en: 'Databases & Queries', ar: 'قواعد البيانات والاستعلام' },
    title: { en: 'SQL', ar: 'SQL' },
  },
  {
    iconId: 'excel' as const,
    category: { en: 'Spreadsheets', ar: 'جداول البيانات' },
    title: { en: 'Microsoft Excel', ar: 'Microsoft Excel' },
  },
];

export const SOFT_SKILLS = [
  {
    index: '01',
    iconId: 'presentation' as const,
    title: {
      en: 'Data Storytelling & Presentation',
      ar: 'سرد البيانات والعرض التنفيذي',
    },
  },
  {
    index: '02',
    iconId: 'target' as const,
    title: {
      en: 'Business Requirement Gathering',
      ar: 'فهم متطلبات العمل',
    },
  },
  {
    index: '03',
    iconId: 'lightbulb' as const,
    title: {
      en: 'Analytical Problem-Solving',
      ar: 'حل المشكلات التحليلي',
    },
  },
  {
    index: '04',
    iconId: 'handshake' as const,
    title: {
      en: 'Cross-Functional Collaboration & Initiative',
      ar: 'التعاون بين الفرق والمبادرة',
    },
  },
  {
    index: '05',
    iconId: 'users' as const,
    title: {
      en: 'Teamwork',
      ar: 'العمل الجماعي (Teamwork)',
    },
  },
];

export interface ClientReview {
  id: string;
  name: string;
  role: string;
  organization: string;
  projectType: string;
  rating: number;
  quote: string;
  date: string;
  verifiedSource?: string;
}

export const VERIFIED_ENDORSEMENT: {
  en: ClientReview;
  ar: ClientReview;
} = {
  en: {
    id: 'orient-endorsement',
    name: 'Senior Vice President – HR & Admin',
    role: 'AI Department Internship Evaluation',
    organization: 'Orient Insurance Company – Egypt (Al Futtaim Group)',
    projectType: 'Corporate AI Department Internship',
    rating: 5,
    quote:
      'Malak Ahmed Abdulrahman is well mannered; she is very pleasant to have as part of the team. During that period, Malak Ahmed Abdulrahman displayed an initiative to learn and improve upon the service standard of Al Futtaim Group.',
    date: 'October 8, 2026',
    verifiedSource: 'Official Internship Certificate',
  },
  ar: {
    id: 'orient-endorsement',
    name: 'نائب الرئيس الأول – الموارد البشرية والإدارة',
    role: 'تقييم التدريب بقسم الذكاء الاصطناعي',
    organization: 'شركة أورينت للتأمين – مصر (مجموعة الفطيم)',
    projectType: 'تدريب عملي بقسم الذكاء الاصطناعي',
    rating: 5,
    quote:
      'أظهرت ملك أحمد عبد الرحمن خلقاً رفيعاً وتعاوناً مميزاً ضمن فريق العمل، كما أبدت مبادرة واضحة للتعلم والمساهمة في تحسين معايير الخدمة داخل مجموعة الفطيم.',
    date: '8 أكتوبر 2026',
    verifiedSource: 'شهادة التدريب الرسمية',
  },
};

export const SERVICES = [
  {
    index: '01',
    title: {
      en: 'Interactive Power BI Dashboards',
      ar: 'لوحات Power BI تفاعلية',
    },
    description: {
      en: 'Transform spreadsheets and databases into intuitive, filterable dashboards that track revenue, profit, fraud, or operational KPIs in real time.',
      ar: 'تحويل جداول البيانات وقواعد البيانات إلى لوحات تحكم تفاعلية لمتابعة الإيرادات والأرباح والمخاطر ومؤشرات الأداء لحظياً.',
    },
  },
  {
    index: '02',
    title: {
      en: 'Data Cleaning & Star Schema Modeling',
      ar: 'تنظيف البيانات وبناء نموذج Star Schema',
    },
    description: {
      en: 'Turn inconsistent raw records into reliable, well-structured Fact & Dimension data models ready for accurate reporting.',
      ar: 'تنظيم السجلات غير المتجانسة وتحويلها إلى نماذج بيانات موثوقة (Fact & Dimension) جاهزة للتقارير الدقيقة.',
    },
  },
  {
    index: '03',
    title: {
      en: 'Performance & Fraud Insights',
      ar: 'تحليل الأداء واكتشاف الاحتيال',
    },
    description: {
      en: 'Uncover high-performing markets, return bottlenecks, risk anomalies, and growth opportunities backed by clear numbers.',
      ar: 'استكشاف الأسواق الأعلى أداءً، أسباب المرتجعات، أنماط الاحتيال والمخاطر، وفرص النمو المدعومة بالأرقام.',
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'health-insurance',
    index: '01',
    fileName: 'Health_Insurance_Fraud.pbix',
    kicker: {
      en: '01 · 3-Page Power BI Report · 2020–2025',
      ar: '01 · تقرير Power BI من 3 صفحات · 2020–2025',
    },
    title: {
      en: 'Health Insurance Claims & Fraud Analysis',
      ar: 'تحليل مطالبات التأمين الصحي واكتشاف الاحتيال',
    },
    tools: 'Power BI · Power Query · Star Schema · DAX',
    summaryCaption: {
      en: 'Switch between the 3 Power BI report pages below or click Inspect for full-resolution view.',
      ar: 'تصفّح صفحات التقرير الثلاث بالأسفل أو اضغط على معاينة لعرض اللوحة بالحجم الكامل.',
    },
    kpis: [
      { value: '20K', label: { en: 'Claims', ar: 'مطالبة' } },
      { value: '25.01B', label: { en: 'Total Value', ar: 'إجمالي المطالبات' } },
      { value: '25%', label: { en: 'Fraud Rate', ar: 'معدل الاحتيال' } },
      { value: '24.95B', label: { en: 'Net Payout', ar: 'صافي المدفوعات' } },
    ],
    insights: {
      en: [
        '25.01bn total claims analyzed across 20K records, uncovering 6.48bn in fraudulent claims (~5K claims, 1.30M avg).',
        'Cardiology & Orthopedics showed the highest fraud rate at 81% each (1,063 and 1,007 fraudulent claims).',
        'Specialist Offices recorded a 50% fraud rate (vs. 16–17% elsewhere) and the highest claim volume (5.9bn).',
        'Inpatient recorded the lowest fraud rate (14%); age group 65+ led total claims (27.68%) and fraud count (1,365).',
      ],
      ar: [
        'تحليل مطالبات بقيمة 25.01 مليار عبر 20 ألف سجل، وكشف 6.48 مليار مطالبات احتيالية (~5 آلاف مطالبة بمتوسط 1.30 مليون).',
        'تخصصا القلب والعظام سجّلا أعلى معدل احتيال بنسبة 81% لكل منهما (1,063 و1,007 مطالبة احتيالية).',
        'عيادات الأخصائيين سجّلت معدل احتيال 50% (مقابل 16–17% لباقي المزودين) وأعلى حجم مطالبات (5.9 مليار).',
        'الأقسام الداخلية (Inpatient) سجلت أقل معدل احتيال (14%)؛ والفئة العمرية 65+ تصدرت المطالبات (27.68%) وعدد حالات الاحتيال (1,365).',
      ],
    },
    modeling: {
      en: [
        'Designed a clean Star Schema linking Fact_Claims with Date, Service_Type, Provider, and Patient Age Group dimension tables.',
        'Built dynamic DAX measures for Fraud Rate %, Net Insurance Payout, Avg Fraudulent Claim Amount, and Avg Claims per Provider.',
        'Structured 3 focused report pages: Claims Financial Performance, Fraud Analysis, and Provider Performance with interactive slicers.',
      ],
      ar: [
        'تصميم نموذج Star Schema يربط جدول المطالبات الرئيسي بجداول الأبعاد (التاريخ، نوع الخدمة، مقدم الخدمة، الفئة العمرية).',
        'بناء معادلات DAX ديناميكية لحساب نسبة الاحتيال، صافي المدفوعات، متوسط المطالبة الاحتيالية، ومتوسط المسافة والمطالبات لكل مزود.',
        'تنظيم التقرير في 3 صفحات متخصصة: الأداء المالي للمطالبات، تحليل الاحتيال، وأداء مقدمي الخدمة مع فلاتر تفاعلية.',
      ],
    },
    pages: [
      {
        id: 'financial',
        tabLabel: { en: '1. Financial', ar: '1. الأداء المالي' },
        title: { en: 'Claims Financial Performance', ar: 'الأداء المالي للمطالبات' },
        caption: {
          en: 'Page 1: Claims Financial Performance — 25.01bn claims volume across 20K records (2020–2025)',
          ar: 'الصفحة 1: الأداء المالي للمطالبات — إجمالي 25.01 مليار عبر 20 ألف مطالبة (2020–2025)',
        },
        imageSrc: '/assets/aistudio/1796339750079_image_1382c204.png',
        imageAlt: {
          en: 'Power BI Claims Financial Performance dashboard showing 20K claims, 25.01bn claim amount, 25% fraud rate, 24.95bn net payout, and trends by year, admission, service type, and age group',
          ar: 'لوحة Power BI للأداء المالي للمطالبات تظهر 20 ألف مطالبة وإجمالي 25.01 مليار ومعدل احتيال 25%',
        },
        thumbStyle: 'bars',
      },
      {
        id: 'fraud',
        tabLabel: { en: '2. Fraud', ar: '2. تحليل الاحتيال' },
        title: { en: 'Fraud Analysis', ar: 'تحليل الاحتيال' },
        caption: {
          en: 'Page 2: Fraud Analysis — 6.48bn fraudulent claims across 5K cases, specialty & provider breakdown',
          ar: 'الصفحة 2: تحليل الاحتيال — 6.48 مليار مطالبات احتيالية عبر 5 آلاف حالة وتوزيعها حسب التخصص ونوع المزود',
        },
        imageSrc: '/assets/aistudio/1796339778217_image_b51d8e1f.png',
        imageAlt: {
          en: 'Power BI Fraud Analysis dashboard showing 25% fraud rate, 6.48bn fraudulent claims, 5K count, 1.30M avg, and breakdown by specialty, service type, provider type, and age group',
          ar: 'لوحة Power BI لتحليل الاحتيال تظهر 6.48 مليار مطالبات احتيالية ونسبة الاحتيال حسب التخصص والخدمة',
        },
        thumbStyle: 'horizontal',
      },
      {
        id: 'providers',
        tabLabel: { en: '3. Providers', ar: '3. أداء المزودين' },
        title: { en: 'Provider Performance', ar: 'أداء مقدمي الخدمة' },
        caption: {
          en: 'Page 3: Provider Performance — 13K providers, 1.93M avg claim per provider, city & distance metrics',
          ar: 'الصفحة 3: أداء مقدمي الخدمة — 13 ألف مزود بمتوسط 1.93 مليون لكل مزود وتوزيع المدن والمسافات',
        },
        imageSrc: '/assets/aistudio/1796339803863_image_7b84e9f4.png',
        imageAlt: {
          en: 'Power BI Provider Performance dashboard showing 13K providers, 10.02 avg previous claims, 1.93M avg claim amount, city curve, and provider type breakdown',
          ar: 'لوحة Power BI لأداء مقدمي الخدمة تظهر 13 ألف مزود ومتوسط المطالبات وتوزيع المدن',
        },
        thumbStyle: 'split',
      },
    ],
  },
  {
    id: 'sales-mena',
    index: '02',
    fileName: 'Sales_Performance_MENA.pbix',
    kicker: {
      en: '02 · Executive Sales BI · 6 Arab Countries',
      ar: '02 · لوحة مبيعات تنفيذية · 6 دول عربية',
    },
    title: {
      en: 'Sales Performance Dashboard',
      ar: 'لوحة تحليل أداء المبيعات (MENA)',
    },
    tools: 'Power BI · DAX · Data Modeling',
    summaryCaption: {
      en: 'Interactive Sales Dashboard — 6 KPI cards, 6 visual breakdowns, and Year, Category & Country slicers',
      ar: 'لوحة المبيعات التفاعلية — 6 بطاقات KPI و6 رسوم تحليلية مع فلاتر السنة والفئة والدولة',
    },
    kpis: [
      { value: '601K', label: { en: 'Total Sales', ar: 'إجمالي المبيعات' } },
      { value: '283.62K', label: { en: 'Total Profit', ar: 'إجمالي الربح' } },
      { value: '47.22%', label: { en: 'Profit Margin', ar: 'هامش الربح' } },
      { value: '6.94%', label: { en: 'Return Rate', ar: 'معدل المرتجعات' } },
    ],
    insights: {
      en: [
        '601K total sales and 283.62K profit with a 47.22% profit margin across 900 orders (667.37 AOV).',
        'Egypt led all markets at 210K (~35% of sales); Road Bike 500 was the #1 product (190K), followed by Mountain Bike 700 (185K).',
        'Retail led segments at 360K while Online was only 53K — highlighting a clear digital growth opportunity.',
        'Saudi Arabia had the highest return rate (8.66%) vs. Qatar lowest (5.23%) across the 6 MENA markets.',
      ],
      ar: [
        'إجمالي مبيعات 601K وأرباح 283.62K بهامش ربح 47.22% عبر 900 طلب (متوسط قيمة الطلب 667.37).',
        'مصر تصدرت الأسواق بقيمة 210K (~35% من المبيعات)؛ ومنتج Road Bike 500 احتل المركز الأول (190K) يليه Mountain Bike 700 (185K).',
        'قطاع التجزئة (Retail) حقق 360K مقابل 53K فقط للمبيعات الإلكترونية (Online) — فرصة واضحة للنمو الرقمي.',
        'السعودية سجلت أعلى معدل مرتجعات (8.66%) مقابل قطر الأقل (5.23%) بين الدول الست.',
      ],
    },
    modeling: {
      en: [
        'Modeled orders, returns, products, customer segments, and MENA geography into a clean Star Schema.',
        'Created DAX measures for Profit Margin %, Return Rate %, YoY Monthly Sales comparison (2023 vs. 2024), and Average Order Value.',
        'Designed a unified dark executive canvas with Year/Quarter, Product Category, and Country slicers.',
      ],
      ar: [
        'نمذجة جداول الطلبات والمرتجعات والمنتجات والقطاعات والدول في هيكل Star Schema منظم.',
        'كتابة معادلات DAX لحساب هامش الربح %، معدل المرتجعات %، مقارنة المبيعات الشهرية بين 2023 و2024، ومتوسط قيمة الطلب.',
        'تصميم واجهة تنفيذية داكنة موحدة مع فلاتر السنة والربع السنوي والفئة والدولة.',
      ],
    },
    pages: [
      {
        id: 'sales-overview',
        tabLabel: { en: 'Sales Overview', ar: 'نظرة عامة على المبيعات' },
        title: { en: 'Sales Performance Dashboard', ar: 'لوحة أداء المبيعات' },
        caption: {
          en: 'Sales Performance Dashboard — 601K Sales, 283.62K Profit, 47.22% Margin across 6 MENA countries',
          ar: 'لوحة أداء المبيعات — مبيعات 601K وأرباح 283.62K وهامش ربح 47.22% عبر 6 دول عربية',
        },
        imageSrc: '/assets/aistudio/1796339722387_image_fccfc8dc.png',
        imageAlt: {
          en: 'Power BI Sales Performance Dashboard showing 601K total sales, 283.62K profit, 900 orders, 47.22% margin, 6.94% return rate, and breakdowns by month, category, product, segment, and country',
          ar: 'لوحة Power BI لأداء المبيعات تظهر 601K مبيعات وإجمالي أرباح 283.62K عبر 6 دول عربية',
        },
        thumbStyle: 'sales',
      },
    ],
  },
];

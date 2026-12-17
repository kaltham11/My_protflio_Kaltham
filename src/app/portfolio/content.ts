/**
 * All the text of the portfolio, in English and Arabic.
 * To change anything on the site, edit it here.
 */
export type Lang = 'en' | 'ar';

export const links = {
  email: 'Kaltham.aldifai@gmail.com',
  phone: '+968 7849 9961',
  phoneHref: 'tel:+96878499961',
  linkedin: 'https://www.linkedin.com/in/kaltham-al-difai-b941b8249',
  github: 'https://github.com/kaltham11',
  cv: 'Kaltham_Al-Defai_CV.pdf',
};

export interface Featured {
  kind: 'console';
  repo?: string;
  badge: string;
  title: string;
  text: string;
  points: string[];
  tags: string[];
}
export interface WebProject {
  title: string;
  text: string;
  tags: string[];
  /** File name in /public/projects without .webp. Leave '' to show a placeholder until a screenshot exists. */
  image: string;
  /** Leave '' until the project is deployed: the "Live site" button is hidden. */
  live: string;
  /** Leave '' when the code is not public: the "Code" link is hidden. */
  repo: string;
}

const web = (en: boolean): WebProject[] => [
  { title: en ? 'FreshCart – E-commerce Store' : 'FreshCart – متجر إلكتروني', text: en ? 'A full Angular shop: products, categories and brands with pagination, cart, wishlist, checkout and order history, plus sign-up, login and password reset with route guards.' : 'متجر كامل بـ Angular: منتجات وأقسام وعلامات تجارية مع ترقيم الصفحات، وسلة ومفضلة وإتمام الطلب وسجل الطلبات، مع تسجيل ودخول واستعادة كلمة المرور وحماية الصفحات.', tags: ['Angular', 'TypeScript', 'REST API', 'Tailwind'], image: 'ecommerce', live: 'https://ecommerceapp-pied-phi.vercel.app/home', repo: 'https://github.com/kaltham11/E_commerce_app' },
  { title: en ? 'Social App – Posts & Profiles' : 'Social App – منصة تواصل اجتماعي', text: en ? 'An Angular social network: a news feed with posts and comments, user profiles, notifications and full authentication with guards and an HTTP interceptor.' : 'شبكة تواصل اجتماعي بـ Angular: صفحة منشورات مع التعليقات، وملفات شخصية للمستخدمين، وإشعارات، وتسجيل دخول كامل مع حماية الصفحات وInterceptor.', tags: ['Angular', 'TypeScript', 'REST API', 'Tailwind'], image: 'social', live: 'https://social-app-woad-delta.vercel.app/#/login', repo: 'https://github.com/kaltham11/social-app' },
  { title: en ? 'COSMOS – Space Dashboard' : 'COSMOS – لوحة الفضاء', text: en ? 'Live NASA picture of the day, upcoming rocket launches and planet profiles from 3 APIs.' : 'صورة اليوم من ناسا، ومواعيد إطلاق الصواريخ القادمة، وبطاقات الكواكب من 3 واجهات API.', tags: ['JavaScript', 'NASA API', 'Tailwind'], image: 'cosmos', live: 'https://cosmos-space-dashboard-beta.vercel.app', repo: 'https://github.com/kaltham11/COSMOS---Space-Dashboard' },
  { title: en ? 'NutriPlan – Nutrition Tracker' : 'NutriPlan – متابعة التغذية', text: en ? 'Recipe search, barcode food lookup and a daily calorie & macro log.' : 'بحث عن الوصفات، والبحث عن المنتجات بالباركود، وسجل يومي للسعرات والعناصر الغذائية.', tags: ['JavaScript', 'REST API', 'localStorage'], image: 'nutriplan', live: 'https://nutriplan-web-nu.vercel.app', repo: 'https://github.com/kaltham11/Nutriplan-web' },
  { title: en ? 'Kanban – Task Manager' : 'Kanban – إدارة المهام', text: en ? 'TypeScript board with priorities, due dates and validation.' : 'لوحة مهام بـ TypeScript فيها أولويات ومواعيد تسليم وتحقق من البيانات.', tags: ['TypeScript', 'Tailwind'], image: 'kanban', live: 'https://kanban-task-manager-blush.vercel.app', repo: 'https://github.com/kaltham11/Kanban-Task-Manager' },
  { title: en ? 'Adasa – Photography Blog' : 'عدسة – مدونة تصوير', text: en ? 'Arabic RTL Angular blog with routing and dynamic article pages.' : 'مدونة عربية بـ Angular فيها تنقل بين الصفحات وصفحات مقالات ديناميكية.', tags: ['Angular', 'Router', 'RTL'], image: 'adasa', live: 'https://adasa-website.vercel.app', repo: 'https://github.com/kaltham11/adasa_website' },
  { title: en ? 'QuizMaster – Trivia Game' : 'QuizMaster – لعبة أسئلة', text: en ? 'Timed trivia from the Open Trivia DB API with a top-10 board.' : 'أسئلة بوقت محدد من Open Trivia DB مع قائمة أفضل 10 نتائج.', tags: ['JavaScript', 'API'], image: 'quiz', live: 'https://quiz-app-design-eight.vercel.app', repo: 'https://github.com/kaltham11/Quiz-App-Design' },
  { title: en ? "What's For Dinner – Recipe Generator" : 'ماذا على العشاء؟ – مولّد وصفات', text: en ? 'A random recipe on every click, with tabs for ingredients, steps, nutrition and chef tips.' : 'وصفة عشوائية مع كل ضغطة، مع تبويبات للمكوّنات والخطوات والقيم الغذائية ونصائح الطاهي.', tags: ['JavaScript', 'Bootstrap', 'DOM'], image: 'dinner', live: 'https://dinner-website.vercel.app', repo: 'https://github.com/kaltham11/Dinner_website' },
  { title: en ? 'Mudabbir – Personal Finance Dashboard' : 'مدبّر – لوحة إدارة الأموال', text: en ? 'An Arabic (RTL) money-management dashboard: balance, income and expenses cards, recent transactions with categories and status, activity feed, monthly bills and quick actions.' : 'لوحة عربية لإدارة الأموال: بطاقات الرصيد والدخل والمصروفات، وجدول المعاملات الأخيرة بالفئات والحالة، والأنشطة الحديثة، والفواتير الشهرية، وإجراءات سريعة.', tags: ['HTML', 'CSS', 'RTL', 'Responsive'], image: 'mudabbir', live: 'https://mudabbir-website.vercel.app', repo: 'https://github.com/kaltham11/mudabbir-website' },
  { title: en ? 'Clarity – Digital Agency Website' : 'Clarity – موقع شركة حلول رقمية', text: en ? 'A landing page for a digital-solutions company with a services mega-menu, stats, services, technology, testimonials, FAQ and contact sections.' : 'صفحة تعريفية لشركة حلول رقمية فيها قائمة خدمات منسدلة، وأرقام وإحصائيات، وأقسام للخدمات والتقنيات وآراء العملاء والأسئلة الشائعة والتواصل.', tags: ['HTML', 'CSS', 'Bootstrap', 'Responsive'], image: 'clarity', live: 'https://gaming-website-a3rf.vercel.app', repo: 'https://github.com/kaltham11/Gaming-website' },
  { title: en ? 'The UX Review – Editorial Magazine' : 'The UX Review – مجلة إلكترونية', text: en ? 'A bold, brutalist-style magazine landing page, built pixel-by-pixel and fully responsive.' : 'صفحة مجلة بتصميم جريء، منفّذة بدقة ومتجاوبة مع كل الشاشات.', tags: ['HTML', 'CSS', 'Responsive'], image: 'uxreview', live: 'https://kaltham-web-c48-sat-tue-4-pm-online.vercel.app', repo: 'https://github.com/kaltham11/-Kaltham-Web-C48-Sat-Tue-4PM-Online---968-78499961-Assignment-4-The-UX-Review-' },
  { title: en ? 'ContactHub – Contact Manager' : 'ContactHub – إدارة جهات الاتصال', text: en ? 'Full CRUD contacts with regex validation, groups and favorites.' : 'إضافة وتعديل وحذف جهات الاتصال مع التحقق من المدخلات والمجموعات والمفضلة.', tags: ['JavaScript', 'CRUD'], image: 'contacts', live: 'https://curd-contacts.vercel.app', repo: 'https://github.com/kaltham11/Curd-Contacts' },
];

export const tech = [
  ['Java', '#e76f00', 'J'], ['Spring Boot', '#6db33f', 'SB'], ['Angular', '#dd0031', 'A'], ['TypeScript', '#3178c6', 'TS'],
  ['JavaScript', '#e8b400', 'JS'], ['HTML / CSS', '#e44d26', '<>'], ['Tailwind', '#38bdf8', 'TW'], ['MySQL', '#00758f', 'My'], ['SQL', '#336791', 'SQL'],
  ['Python', '#3776ab', 'Py'], ['GIS', '#2f9e8f', 'GIS'], ['Git', '#f05032', 'G'],
] as const;

export const content = {
  en: {
    dir: 'ltr',
    nav: { home: 'Home', about: 'About', services: 'Services', skills: 'Skills', work: 'Work', experience: 'Experience', contact: 'Contact', talk: "Let's Talk", switch: 'ع', switchTitle: 'العربية' },
    brand: 'Kaltham Al-Difai', brandRole: 'Full-Stack Developer',
    hero: {
      hi: "HELLO, I'M", name: 'Kaltham Al-Difai', role: 'Full-Stack Developer',
      text: 'Computer Engineering graduate building end-to-end web and mobile applications — from Spring Boot REST APIs and MySQL databases to clean, responsive Angular interfaces.',
      work: 'View My Work', cv: 'Download CV', at: 'Trained & studied at',
      places: ['Telecommunications Regulatory Authority', 'University of Nizwa', 'Ministry of Information'],
      now: '9', nowText: 'months of full-stack training at TRA', gpaText: 'GPA · Computer Engineering', scroll: 'Scroll',
    },
    about: {
      eyebrow: 'About me', title: 'Building end-to-end, from database to interface.',
      stats: [['9', 'Months training'], ['12+', 'Projects built'], ['12', 'Live websites'], ['AR·EN', 'Languages']],
      p1: 'Motivated Full-Stack Developer with hands-on experience in Java Spring Boot, Angular, REST APIs and database design. I build complete web and mobile applications, integrate frontend and backend systems, and care about performance.',
      p2: 'I write clean, maintainable code, enjoy solving complex problems, and like working in teams that ship real products.',
      cv: 'Read my CV',
    },
    services: {
      eyebrow: 'What I do', title: 'Services I Offer',
      items: [
        ['⚙️', '#efecff', 'Backend Development', 'RESTful APIs with Java Spring Boot, authentication, validation and clean backend architecture.'],
        ['🖥️', '#e9f1ff', 'Frontend Development', 'Responsive Angular interfaces with TypeScript, Tailwind CSS and reusable components.'],
        ['🗄️', '#eaf8f1', 'Database Design', 'MySQL schemas, data modeling and query optimization for reliable data.'],
        ['🔗', '#fff1ea', 'API & System Integration', 'Connecting frontends and backends through REST APIs, and integrating external services and data.'],
      ],
    },
    skills: { eyebrow: 'Tools & skills', title: 'Technologies I Use' },
    work: {
      eyebrow: 'My projects', title: 'Selected Work', all: 'View all on GitHub', code: 'Code', live: 'Live site', fe: 'Front-End', be: 'Back-End', feSub: 'Interfaces, dashboards and apps built with Angular, TypeScript and JavaScript — all live.', beSub: 'Server-side logic and object-oriented design with Java.',
      gis: { badge: 'Client project · GIS', title: 'Oman Telecom Infrastructure Map', client: 'Telecommunications Regulatory Authority (TRA)', text: 'An interactive GIS platform for the telecom sector that brings Oman’s infrastructure layers onto one map, so companies can check a site before applying for a new tower or for fiber-optic digging.', points: ['Infrastructure layers: fiber routes, telecom towers, electricity, water, residential areas, cemeteries and more', 'Helps operators spot conflicts and plan tower sites and fiber routes', 'Online services for telecom companies in one platform'], tags: ['GIS', 'Interactive maps', 'Geospatial data', 'Full-Stack'], private: 'Private client project — the code and data are confidential.' },
      featured: [
        { kind: 'console', badge: 'Back-End · Java', title: 'MediCore – Hospital Management System', text: 'A console-based Java application to manage patients, doctors, nurses, departments, appointments and medical records.', points: ['Object-oriented design with inheritance and interfaces', 'Service classes for each part of the hospital', 'Appointments and medical records management', 'Clean, organised Java structure'], tags: ['Java', 'OOP', 'Inheritance', 'Interfaces'], repo: 'https://github.com/kaltham11/TRA-OOP-project' },
      ] as Featured[],
      web: web(true),
      mock: { layers: 'Layers', layerNames: ['Fiber routes', 'Telecom towers', 'Electricity', 'Water network', 'Residential areas', 'Cemeteries'], request: '+ New tower site request', site: 'Proposed tower site', siteText: 'Nearest fiber 120 m · No conflicts', board: 'TaskFlow · Manager view', today: 'Today', cols: ['TO DO · 4', 'IN PROGRESS · 3', 'DONE · 6'], ai: 'AI daily report', aiText: 'Team completed 6 tasks · 2 are at risk', alert: '⚠ Gas level high — go to Point B', sensors: ['NodeMCU · Sensor 03', 'Cloud · live sync', 'Alert sent · 0.4s'] },
    },
    process: {
      eyebrow: 'My process', title: 'How I Build',
      steps: [['Analyze', 'Understand the requirements and the users.'], ['Design', 'Plan the database, API endpoints and screens.'], ['Build', 'Spring Boot backend and Angular frontend.'], ['Test', 'Validate data, debug and optimize performance.'], ['Deploy', 'Ship it, then keep improving.']],
    },
    experience: {
      eyebrow: 'Experience & education', title: 'My Journey',
      items: [
        ['9 months · Muscat', 'Full-Stack Development Trainee', 'Telecommunications Regulatory Authority', ['Built RESTful APIs with Java Spring Boot', 'Integrated Angular interfaces with backend systems', 'Full lifecycle: analysis, database design, coding, testing, deployment', 'Designed SQL structures and backend validation']],
        ['5 months combined', 'IT & Technical Support Trainee', 'Sinaw Hospital · Directorate General of Education, Nizwa · Ministry of Information', ['Troubleshooting and system maintenance', 'Hardware configuration, network setup and diagnostics', 'Cybersecurity awareness and reliability']],
        ['Graduated 2022', 'B.Sc. Computer Engineering', 'University of Nizwa', ['Final project: IoT-based safe assembly points with alert system', 'Certificate: Computer Maintenance (Ministry of Higher Education)', 'Arabic native · English very good']],
      ] as [string, string, string, string[]][],
    },
    contact: {
      eyebrow: "Let's connect", title: 'Have a role or project in mind? Let’s build something together.',
      email: 'Email', phone: 'Phone', linkedin: 'LinkedIn', location: 'Location', place: 'Muscat, Oman',
      boxTitle: 'Open to full-stack & front-end roles', boxText: 'The quickest way to reach me is by email or LinkedIn. My CV has all the details.',
      emailBtn: 'Email me', cvBtn: 'Download CV',
    },
    footer: '© 2026 Kaltham Al-Difai · Full-Stack Developer · Oman',
  },
  ar: {
    dir: 'rtl',
    nav: { home: 'الرئيسية', about: 'عني', services: 'خدماتي', skills: 'المهارات', work: 'أعمالي', experience: 'الخبرة', contact: 'تواصل', talk: 'لنتحدث', switch: 'EN', switchTitle: 'English' },
    brand: 'كلثم الدفاعي', brandRole: 'مطوّرة Full-Stack',
    hero: {
      hi: 'مرحباً، أنا', name: 'كلثم الدفاعي', role: 'مطوّرة Full-Stack',
      text: 'خرّيجة هندسة حاسوب، أبني تطبيقات ويب وجوال متكاملة — من واجهات REST بـ Spring Boot وقواعد بيانات MySQL إلى واجهات Angular نظيفة ومتجاوبة.',
      work: 'شاهد أعمالي', cv: 'تحميل السيرة الذاتية', at: 'تدرّبت ودرست في',
      places: ['هيئة تنظيم الاتصالات', 'جامعة نزوى', 'وزارة الإعلام'],
      now: '9', nowText: 'أشهر تدريب Full-Stack في هيئة تنظيم الاتصالات', gpaText: 'المعدل · هندسة الحاسوب', scroll: 'مرّر للأسفل',
    },
    about: {
      eyebrow: 'نبذة عني', title: 'أبني المنتج كاملاً، من قاعدة البيانات إلى الواجهة.',
      stats: [['9', 'أشهر تدريب'], ['12+', 'مشاريع منجزة'], ['12', 'مواقع منشورة'], ['ع·EN', 'اللغات']],
      p1: 'مطوّرة Full-Stack لديّ خبرة عملية في Java Spring Boot وAngular وواجهات REST وتصميم قواعد البيانات. أبني تطبيقات ويب وجوال متكاملة، وأربط الواجهات الأمامية بالأنظمة الخلفية، وأهتم بالأداء.',
      p2: 'أكتب كوداً نظيفاً وسهل الصيانة، وأستمتع بحل المشكلات المعقدة، وأحب العمل ضمن فرق تطلق منتجات حقيقية.',
      cv: 'اقرأ سيرتي الذاتية',
    },
    services: {
      eyebrow: 'ماذا أقدّم', title: 'خدماتي',
      items: [
        ['⚙️', '#efecff', 'تطوير الأنظمة الخلفية', 'واجهات REST بـ Java Spring Boot، وتسجيل الدخول، والتحقق من البيانات، وبنية خلفية نظيفة.'],
        ['🖥️', '#e9f1ff', 'تطوير الواجهات الأمامية', 'واجهات Angular متجاوبة بـ TypeScript وTailwind CSS ومكوّنات قابلة لإعادة الاستخدام.'],
        ['🗄️', '#eaf8f1', 'تصميم قواعد البيانات', 'جداول MySQL ونمذجة البيانات وتحسين الاستعلامات.'],
        ['🔗', '#fff1ea', 'ربط الواجهات والأنظمة', 'ربط الواجهات الأمامية بالأنظمة الخلفية عبر واجهات REST، ودمج الخدمات والبيانات الخارجية.'],
      ],
    },
    skills: { eyebrow: 'الأدوات والمهارات', title: 'التقنيات التي أستخدمها' },
    work: {
      eyebrow: 'مشاريعي', title: 'أعمالي', all: 'كل المشاريع على GitHub', code: 'الكود', live: 'الموقع', fe: 'الواجهات الأمامية', be: 'الأنظمة الخلفية', feSub: 'واجهات ولوحات وتطبيقات مبنية بـ Angular وTypeScript وJavaScript — وكلها منشورة.', beSub: 'منطق الخادم والتصميم الكائني بلغة Java.',
      gis: { badge: 'مشروع لجهة حكومية · GIS', title: 'خريطة البنية التحتية للاتصالات في عُمان', client: 'هيئة تنظيم الاتصالات', text: 'منصة GIS تفاعلية لقطاع الاتصالات تجمع طبقات البنية التحتية في عُمان على خريطة واحدة، لتتمكّن الشركات من فحص الموقع قبل التقديم على برج جديد أو أعمال حفر الألياف البصرية.', points: ['طبقات البنية التحتية: الألياف البصرية، أبراج الاتصالات، الكهرباء، المياه، المناطق السكنية، المقابر وغيرها', 'تساعد الشركات على اكتشاف التعارضات والتخطيط لمواقع الأبراج ومسارات الألياف', 'خدمات إلكترونية لشركات الاتصالات في منصة واحدة'], tags: ['GIS', 'خرائط تفاعلية', 'بيانات جغرافية', 'Full-Stack'], private: 'مشروع خاص بالجهة — الكود والبيانات سرّية.' },
      featured: [
        { kind: 'console', badge: 'Back-End · Java', title: 'MediCore – نظام إدارة مستشفى', text: 'تطبيق Java يعمل من الطرفية لإدارة المرضى والأطباء والممرضين والأقسام والمواعيد والسجلات الطبية.', points: ['تصميم كائني باستخدام الوراثة والواجهات', 'كلاسات خدمات لكل جزء من المستشفى', 'إدارة المواعيد والسجلات الطبية', 'هيكلة Java نظيفة ومنظّمة'], tags: ['Java', 'OOP', 'Inheritance', 'Interfaces'], repo: 'https://github.com/kaltham11/TRA-OOP-project' },
      ] as Featured[],
      web: web(false),
      mock: { layers: 'الطبقات', layerNames: ['الألياف البصرية', 'أبراج الاتصالات', 'الكهرباء', 'شبكة المياه', 'المناطق السكنية', 'المقابر'], request: '+ طلب موقع برج جديد', site: 'موقع برج مقترح', siteText: 'أقرب ألياف 120 م · لا تعارض', board: 'TaskFlow · عرض المدير', today: 'اليوم', cols: ['للتنفيذ · 4', 'قيد التنفيذ · 3', 'منجزة · 6'], ai: 'تقرير يومي بالذكاء الاصطناعي', aiText: 'أنجز الفريق 6 مهام · مهمتان متأخرتان', alert: '⚠ ارتفاع الغاز — توجّه إلى النقطة B', sensors: ['NodeMCU · حساس 03', 'السحابة · مزامنة فورية', 'أُرسل التنبيه · 0.4 ث'] },
    },
    process: {
      eyebrow: 'طريقة عملي', title: 'كيف أبني',
      steps: [['التحليل', 'أفهم المتطلبات والمستخدمين.'], ['التصميم', 'أخطط لقاعدة البيانات والواجهات والشاشات.'], ['البناء', 'نظام خلفي بـ Spring Boot وواجهة Angular.'], ['الاختبار', 'أتحقق من البيانات وأصلح الأخطاء وأحسّن الأداء.'], ['الإطلاق', 'أطلقه ثم أواصل التحسين.']],
    },
    experience: {
      eyebrow: 'الخبرة والتعليم', title: 'رحلتي',
      items: [
        ['9 أشهر · مسقط', 'متدرّبة تطوير Full-Stack', 'هيئة تنظيم الاتصالات', ['بناء واجهات REST بـ Java Spring Boot', 'ربط واجهات Angular بالأنظمة الخلفية', 'دورة التطوير كاملة: تحليل، تصميم قواعد بيانات، برمجة، اختبار، إطلاق', 'تصميم جداول SQL والتحقق من البيانات']],
        ['5 أشهر إجمالاً', 'متدرّبة دعم فني وتقنية معلومات', 'مستشفى سناو · المديرية العامة للتربية والتعليم بنزوى · وزارة الإعلام', ['حل المشكلات التقنية وصيانة الأنظمة', 'تجهيز الأجهزة وإعداد الشبكات والتشخيص', 'التوعية بالأمن السيبراني وموثوقية الأنظمة']],
        ['تخرّجت 2022', 'بكالوريوس هندسة الحاسوب', 'جامعة نزوى', ['مشروع التخرّج: نقاط تجمّع آمنة مع نظام تنبيه بإنترنت الأشياء', 'شهادة صيانة الحاسوب (وزارة التعليم العالي)', 'العربية لغة أم · الإنجليزية جيد جداً']],
      ] as [string, string, string, string[]][],
    },
    contact: {
      eyebrow: 'لنتواصل', title: 'عندك وظيفة أو مشروع؟ لنبنِ شيئاً معاً.',
      email: 'البريد', phone: 'الهاتف', linkedin: 'لينكدإن', location: 'الموقع', place: 'مسقط، عُمان',
      boxTitle: 'متاحة لوظائف Full-Stack والواجهات الأمامية', boxText: 'أسرع طريقة للتواصل معي عبر البريد الإلكتروني أو لينكدإن. وكل التفاصيل في سيرتي الذاتية.',
      emailBtn: 'راسلني', cvBtn: 'تحميل السيرة الذاتية',
    },
    footer: '© 2026 كلثم الدفاعي · مطوّرة Full-Stack · عُمان',
  },
};

export type Content = (typeof content)['en'];

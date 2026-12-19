export type Locale = "uz" | "ru" | "en";

export interface ProjectItem {
  id: string;
  title: string;
  category: "web" | "telegram" | "backend";
  tags: string[];
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  accent: string;
  uz: {
    subtitle: string;
    description: string;
    details: string;
    role: string;
  };
  ru: {
    subtitle: string;
    description: string;
    details: string;
    role: string;
  };
  en: {
    subtitle: string;
    description: string;
    details: string;
    role: string;
  };
}

export const PROFILE = {
  brand: "ABBOSDEV.UZ",
  domain: "abbosdev.uz",
  fullName: "Abbosbek Karimboyev",
  telegramHandle: "@kar1mboyev01",
  telegramUrl: "https://t.me/kar1mboyev01",
  email: "karimboyevabbos5@gmail.com",
  instagramHandle: "@kar1mboyev01",
  instagramUrl: "https://instagram.com/kar1mboyev01",
  avatarPath: "/avatar.jpg",
};

export const SKILLS = [
  { name: "Python", group: "Backend", level: "Core" },
  { name: "Django", group: "Framework", level: "Web & Admin" },
  { name: "FastAPI", group: "API", level: "Async REST" },
  { name: "aiogram", group: "Telegram", level: "Bot Framework" },
  { name: "PostgreSQL", group: "Database", level: "Relational" },
  { name: "Git", group: "Workflow", level: "Version Control" },
  { name: "REST API", group: "Architecture", level: "JSON / Auth" },
  { name: "Telegram API", group: "Bots", level: "Webhooks / Payments" },
  { name: "AI / Vibe Coding", group: "Workflow", level: "Fast MVP" },
  { name: "SQLite", group: "Database", level: "Lightweight" },
  { name: "Next.js / React", group: "Frontend", level: "UI / Tailwind" },
  { name: "Docker", group: "DevOps", level: "Containers" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "mms-market",
    title: "MMS Market",
    category: "web",
    tags: ["Vibe Coding", "AI Studio", "E-Commerce", "Web Platform"],
    featured: true,
    liveUrl: "https://mmsmarket.ai.studio/",
    accent: "from-violet-500/35 via-cyan-500/15 to-transparent",
    uz: {
      subtitle: "Zamonaviy onlayn savdo va marketpleys platformasi",
      description:
        "Tezkor MVP va zamonaviy interfeysga ega onlayn marketpleys loyihasi. Vibe Coding va AI vositalari yordamida qisqa muddatda ishlab chiqilgan.",
      details:
        "MMS Market — mahsulotlarni qulay kataloglash, tezkor qidiruv va zamonaviy UI/UX bilan yaratilgan veb-platforma. Foydalanuvchilar uchun silliq navigatsiya va responsiv dizayn ta'minlangan.",
      role: "Vibe Coder & Full Stack",
    },
    ru: {
      subtitle: "Современная онлайн-платформа и маркетплейс",
      description:
        "Проект онлайн-маркетплейса с современным интерфейсом и быстрым MVP. Разработан в короткие сроки с использованием Vibe Coding и AI-инструментов.",
      details:
        "MMS Market — веб-платформа с удобным каталогом товаров, быстрым поиском и продуманным UI/UX. Обеспечена плавная навигация и адаптивный дизайн.",
      role: "Vibe Coder & Full Stack",
    },
    en: {
      subtitle: "Modern online marketplace web platform",
      description:
        "An online marketplace project featuring a clean modern interface and rapid MVP delivery, built using Vibe Coding and AI-assisted workflows.",
      details:
        "MMS Market is a web platform with structured product cataloging, fast search, and responsive UI/UX crafted for smooth user journeys.",
      role: "Vibe Coder & Full Stack",
    },
  },
  {
    id: "boxram-hot-dog",
    title: "Boxram Hot-Dog",
    category: "web",
    tags: ["HTML5", "CSS3", "JavaScript", "UZ / RU", "Yandex Maps"],
    liveUrl: "https://boxram-hot-dog.vercel.app/",
    githubUrl: "https://github.com/karimboyev01/boxram-hot-dog",
    accent: "from-amber-500/35 via-red-500/20 to-transparent",
    uz: {
      subtitle: "Urganchdagi fast-food maskani uchun ikki tilli landing page",
      description:
        "Boxram Hot-Dog uchun yaratilgan zamonaviy landing page: O'zbekcha/Ruscha til almashtirgich, menyu, foto galereya, WhatsApp/Telegram buyurtma formasi va Yandex Maps integratsiyasi.",
      details:
        "Urganch shahri, Kamolot mahallasidagi tez ovqatlanish maskani uchun maxsus ishlab chiqilgan. Mobil qurilmalarga to'liq mos, SEO optimallashtirilgan va Yandex Maps kartochkasiga ulashga tayyor veb-sayt.",
      role: "Frontend & Vibe Coder",
    },
    ru: {
      subtitle: "Двуязычный лендинг для кафе быстрого питания в Ургенче",
      description:
        "Современный лендинг для Boxram Hot-Dog: переключатель языков UZ/RU, меню, фотогалерея, форма заказа в WhatsApp/Telegram и интеграция Яндекс Карт.",
      details:
        "Разработан для заведения в Ургенче (махалля Камолот). Полная мобильная адаптация, SEO-разметка и готовая интеграция для карточки в Яндекс Картах.",
      role: "Frontend & Vibe Coder",
    },
    en: {
      subtitle: "Bilingual landing page for a fast-food spot in Urgench",
      description:
        "Modern landing page for Boxram Hot-Dog featuring an UZ/RU language switcher, menu showcase, photo gallery, WhatsApp/Telegram order form, and Yandex Maps integration.",
      details:
        "Built for a fast-food spot in Urgench (Kamolot neighborhood). Fully responsive, SEO-ready, and optimized for direct linking from Yandex Maps.",
      role: "Frontend & Vibe Coder",
    },
  },
  {
    id: "aiogram-shop-bot",
    title: "ShopBot Pro (aiogram)",
    category: "telegram",
    tags: ["Python", "aiogram 3", "PostgreSQL", "Telegram Bot"],
    accent: "from-cyan-500/30 via-violet-500/15 to-transparent",
    uz: {
      subtitle: "Telegram ichidagi do'kon va buyurtma boshqaruv boti",
      description:
        "Katalog, savatcha, buyurtma holatini kuzatish va admin panelga ega to'liq avtomatlashtirilgan Telegram savdo boti.",
      details:
        "aiogram 3 va PostgreSQL asosida qurilgan asinxron Telegram bot. Adminlar uchun mahsulot qo'shish, narxlarni yangilash va mijozlarga xabarnoma yuborish imkoniyatlari mavjud.",
      role: "Python Backend Developer",
    },
    ru: {
      subtitle: "Telegram-бот для магазина и управления заказами",
      description:
        "Полностью автоматизированный Telegram-бот с каталогом, корзиной, отслеживанием статусов и админ-панелью.",
      details:
        "Асинхронный Telegram-бот на aiogram 3 и PostgreSQL. Включает управление товарами, обновление цен и рассылку уведомлений клиентам.",
      role: "Python Backend Developer",
    },
    en: {
      subtitle: "Telegram e-commerce & order management bot",
      description:
        "Fully automated Telegram store bot with product catalog, cart, order tracking, and an inline admin dashboard.",
      details:
        "Built with asynchronous aiogram 3 and PostgreSQL. Supports product management, real-time order notifications, and customer broadcasts.",
      role: "Python Backend Developer",
    },
  },
  {
    id: "fastapi-crm-core",
    title: "FastAPI CRM Core",
    category: "backend",
    tags: ["FastAPI", "PostgreSQL", "JWT Auth", "REST API"],
    accent: "from-fuchsia-500/25 via-violet-500/15 to-transparent",
    uz: {
      subtitle: "Kichik bizneslar uchun tezkor REST API backend",
      description:
        "Mijozlar bazasi, buyurtmalar va rolga asoslangan kirish huquqlarini boshqaruvchi yuqori tezlikdagi FastAPI servisi.",
      details:
        "Swagger/OpenAPI hujjatlari, JWT autentifikatsiya, Pydantic validatsiya va PostgreSQL migratsiyalari bilan jihozlangan toza arxitekturali backend.",
      role: "Backend Developer",
    },
    ru: {
      subtitle: "Быстрый REST API бэкенд для малого бизнеса",
      description:
        "Высокопроизводительный сервис на FastAPI для управления клиентской базой, заказами и ролями доступа.",
      details:
        "Чистая архитектура с автодокументацией Swagger/OpenAPI, JWT-аутентификацией, валидацией Pydantic и миграциями PostgreSQL.",
      role: "Backend Developer",
    },
    en: {
      subtitle: "High-speed REST API backend for small businesses",
      description:
        "High-performance FastAPI service managing customer records, orders, and role-based access control.",
      details:
        "Clean architecture featuring Swagger/OpenAPI docs, JWT authentication, Pydantic validation, and PostgreSQL migrations.",
      role: "Backend Developer",
    },
  },
  {
    id: "django-edu-portal",
    title: "Django Course Hub",
    category: "backend",
    tags: ["Django", "PostgreSQL", "Admin Panel", "Python"],
    accent: "from-indigo-500/30 via-cyan-500/15 to-transparent",
    uz: {
      subtitle: "O'quv markazlari uchun kurs va talaba boshqaruv tizimi",
      description:
        "Django ORM va maxsus Admin panel yordamida guruhlar, dars jadvali va to'lovlarni nazorat qiluvchi tizim.",
      details:
        "O'quvchilar davomati, uy vazifalari va oylik to'lovlar hisobini yuritishga mo'ljallangan amaliy Django loyihasi.",
      role: "Python / Django Developer",
    },
    ru: {
      subtitle: "Система управления курсами и студентами",
      description:
        "Система на Django ORM с кастомной админ-панелью для учёта групп, расписания и оплат.",
      details:
        "Практический проект на Django для отслеживания посещаемости, домашних заданий и ежемесячных платежей студентов.",
      role: "Python / Django Developer",
    },
    en: {
      subtitle: "Course and student management system",
      description:
        "Built with Django ORM and a customized admin panel to track student groups, schedules, and payments.",
      details:
        "Practical Django application designed for attendance tracking, homework submissions, and monthly tuition records.",
      role: "Python / Django Developer",
    },
  },
  {
    id: "ai-support-bot",
    title: "AI Consultant Bot",
    category: "telegram",
    tags: ["Python", "aiogram", "AI API", "Automation"],
    accent: "from-violet-500/30 via-fuchsia-500/15 to-transparent",
    uz: {
      subtitle: "Mijozlar savollariga 24/7 javob beruvchi AI Telegram bot",
      description:
        "Biznes ma'lumotlari asosida mijozlarga tezkor javob qaytaradigan va lidlarni menejerga uzatadigan aqlli bot.",
      details:
        "Python va AI API integratsiyasi orqali savollarga kontekstli javob beradi hamda murojaatlarni Telegram guruhga yuboradi.",
      role: "Backend & AI Integrator",
    },
    ru: {
      subtitle: "AI Telegram-бот для поддержки клиентов 24/7",
      description:
        "Умный бот, который отвечает на вопросы по базе знаний компании и передаёт горячие лиды менеджеру.",
      details:
        "Интеграция Python и AI API для контекстных ответов с автоматической пересылкой заявок в Telegram-группу.",
      role: "Backend & AI Integrator",
    },
    en: {
      subtitle: "24/7 AI-powered Telegram customer support bot",
      description:
        "Smart bot that answers customer questions from business knowledge and forwards qualified leads to managers.",
      details:
        "Combines Python and AI API integration for context-aware replies and instant lead routing to Telegram.",
      role: "Backend & AI Integrator",
    },
  },
  {
    id: "vibe-mvp-starter",
    title: "Vibe Landing & MVP Kit",
    category: "web",
    tags: ["Next.js", "Tailwind", "Vibe Coding", "UI/UX"],
    accent: "from-cyan-500/30 via-sky-500/15 to-transparent",
    uz: {
      subtitle: "Startaplar uchun 1–2 kunda tayyor bo'ladigan MVP shablon",
      description:
        "AI vositalari va zamonaviy frontend texnologiyalari yordamida biznes g'oyani tezda ishlaydigan saytga aylantirish.",
      details:
        "Tezkor prototiplash, responsiv dizayn, ko'p tillilik va Telegram orqali ariza qabul qilish tizimi bilan.",
      role: "Vibe Coder",
    },
    ru: {
      subtitle: "MVP-шаблон для стартапов за 1–2 дня",
      description:
        "Быстрое превращение бизнес-идеи в рабочий сайт с помощью AI-инструментов и современного фронтенда.",
      details:
        "Включает быстрое прототипирование, адаптивный дизайн, мультиязычность и приём заявок в Telegram.",
      role: "Vibe Coder",
    },
    en: {
      subtitle: "Rapid 1–2 day MVP & landing kit for startups",
      description:
        "Turning business ideas into live, responsive web products rapidly using AI-assisted Vibe Coding.",
      details:
        "Includes rapid prototyping, responsive dark UI, multi-language support, and direct Telegram lead capture.",
      role: "Vibe Coder",
    },
  },
];

export const TRANSLATIONS = {
  uz: {
    nav: {
      about: "Men haqimda",
      skills: "Ko'nikmalar",
      services: "Xizmatlar",
      projects: "Loyihalar",
      calculator: "Kalkulyator",
      contact: "Aloqa",
      cta: "Bog'lanish",
      cmdHint: "Buyruq paneli",
    },
    hero: {
      badge: "Backend Developer · Vibe Coder",
      headline: "Code. Build. Automate.",
      subtitle:
        "Python, Django, FastAPI va aiogram yordamida ishonchli backend tizimlar hamda Vibe Coding orqali tezkor veb-platformalar va MVP loyihalar yarataman.",
      primaryCta: "Loyihalarim",
      secondaryCta: "Buyurtma berish",
      follow: "Aloqa:",
      avatarHint: "public/avatar.jpg qo'shing",
      stats: [
        { value: "Python", label: "Asosiy yo'nalish (kursda)" },
        { value: "6+", label: "Loyiha va prototiplar" },
        { value: "1–3 kun", label: "Vibe Coding MVP tezligi" },
        { value: "24/7", label: "Aloqa va qo'llab-quvvatlash" },
      ],
    },
    about: {
      num: "01",
      title: "Men haqimda",
      heading: "Python Backend & Vibe Coder",
      bio1: "Men Abbosbek Karimboyev — hozirda Python Backend dasturlash kursida faol tahsil olib, amaliy loyihalar ustida ishlayotgan dasturchiman. Asosiy e'tiborim toza backend arxitekturasi, ma'lumotlar bazasi va Telegram botlar yaratishga qaratilgan.",
      bio2: "An'anaviy dasturlash bilan birga Vibe Coding (AI vositalari bilan tezkor ishlab chiqish) uslubidan foydalanib, g'oyalarni qisqa muddatda ishlaydigan veb-sayt va MVP mahsulotlarga aylantiraman.",
      roles: [
        "Python Backend Developer",
        "Vibe Coder",
        "Django Developer",
        "FastAPI Developer",
        "Telegram Bot Developer",
        "AI Tools Specialist",
      ],
      highlights: [
        "Hozirda Python Backend kursida intensiv o'qish va amaliyot",
        "MMS Market (mmsmarket.ai.studio) loyihasi muallifi",
        "Kichik bot va MVP buyurtmalarini tezkor yetkazib berish",
      ],
      cvButton: "CV / Rezyume",
    },
    skills: {
      num: "02",
      title: "Ko'nikmalar",
      heading: "Texnologiyalar va vositalar",
    },
    services: {
      num: "03",
      title: "Xizmatlar",
      heading: "Nima bilan yordam bera olaman",
      note: "Narxlar texnik topshiriq asosida kelishiladi. Kichik buyurtmalar va MVP loyihalar qisqa muddatda bajariladi.",
      orderCta: "Hisoblash →",
      items: [
        {
          id: "telegram",
          title: "Telegram botlar",
          desc: "aiogram 3 va PostgreSQL asosida do'kon botlar, buyurtma qabul qilish, admin panel va to'lov integratsiyasi.",
          tags: ["aiogram", "PostgreSQL", "Admin Panel"],
        },
        {
          id: "backend",
          title: "Backend API tizimlari",
          desc: "Django va FastAPI yordamida xavfsiz REST API, autentifikatsiya va ma'lumotlar bazasi arxitekturasi.",
          tags: ["Django", "FastAPI", "REST API"],
        },
        {
          id: "vibe",
          title: "Vibe Coding orqali tezkor MVP",
          desc: "AI vositalari yordamida biznesingiz uchun zamonaviy landing page, portfolio yoki startap MVP ni 1–3 kunda yaratish.",
          tags: ["Next.js", "Tailwind", "AI Studio"],
        },
        {
          id: "automation",
          title: "AI integratsiya va avtomatizatsiya",
          desc: "Mijozlar bilan ishlaydigan aqlli AI maslahatchi botlar, ma'lumot yig'ish va kundalik jarayonlarni avtomatlashtirish.",
          tags: ["Python", "AI API", "Automation"],
        },
      ],
    },
    projects: {
      num: "04",
      title: "Loyihalar",
      heading: "Tanlangan ishlar va prototiplar",
      featuredBadge: "Asosiy loyiha",
      searchPlaceholder: "Loyiha nomi yoki texnologiya bo'yicha qidirish...",
      viewCards: "Kartalar",
      viewList: "Ro'yxat",
      quickView: "Tez ko'rish",
      openSite: "Saytni ochish",
      empty: "So'rov bo'yicha loyiha topilmadi.",
      filters: [
        { id: "all", label: "Hammasi" },
        { id: "web", label: "Web / Vibe Coding" },
        { id: "telegram", label: "Telegram Bot" },
        { id: "backend", label: "Backend API" },
      ],
    },
    calculator: {
      num: "05",
      title: "Narx kalkulyatori",
      heading: "Loyiha taxminiy narxi",
      subtitle:
        "Parametrlarni tanlang — taxminiy budjet va muddatni darhol hisoblab, so'rovni Telegramga yuboring.",
      typeLabel: "Loyiha turi",
      complexityLabel: "Murakkablik darajasi",
      extrasLabel: "Qo'shimcha imkoniyatlar",
      estimatePrice: "Taxminiy narx",
      estimateTime: "Taxminiy muddat",
      currency: "mln so'm",
      days: "kun",
      formName: "Ismingiz",
      formContact: "Telegram (@username) yoki telefon",
      formNote: "Loyiha haqida qisqacha (ixtiyoriy)",
      sendTelegram: "Telegramga yuborish",
      copyBrief: "Matnni nusxalash",
      copied: "Nusxalandi!",
      types: [
        { id: "bot", label: "Telegram bot", min: 0.6, max: 1.2, daysMin: 2, daysMax: 5 },
        { id: "landing", label: "Vibe Coding Sayt / MVP", min: 0.8, max: 1.6, daysMin: 2, daysMax: 5 },
        { id: "api", label: "Backend API (Django/FastAPI)", min: 1.2, max: 2.2, daysMin: 4, daysMax: 9 },
        { id: "crm", label: "Mini CRM / Admin tizim", min: 1.8, max: 3.2, daysMin: 7, daysMax: 14 },
      ],
      complexities: [
        { id: "simple", label: "Oddiy", mult: 1, daysAdd: 0 },
        { id: "standard", label: "Standart", mult: 1.4, daysAdd: 3 },
        { id: "pro", label: "Murakkab", mult: 1.9, daysAdd: 7 },
      ],
      extras: [
        { id: "admin", label: "Admin panel", addMin: 0.4, addMax: 0.7, days: 2 },
        { id: "payment", label: "Click / Payme integratsiya", addMin: 0.5, addMax: 0.9, days: 2 },
        { id: "lang", label: "Ko'p tillilik (UZ/RU/EN)", addMin: 0.3, addMax: 0.5, days: 1 },
        { id: "ai", label: "AI API integratsiyasi", addMin: 0.5, addMax: 1.0, days: 2 },
        { id: "deploy", label: "Serverga joylash (Deploy)", addMin: 0.2, addMax: 0.4, days: 1 },
      ],
    },
    contact: {
      num: "06",
      title: "Aloqa",
      heading: "Keling, birga loyiha quramiz",
      subtitle:
        "Telegram bot, Backend API yoki tezkor veb-sayt kerakmi? Menga yozing — g'oyangizni muhokama qilamiz.",
      telegramCta: "Telegram'da yozish",
      emailCta: "Email yuborish",
      cards: [
        { label: "Telegram", value: "@kar1mboyev01" },
        { label: "Email", value: "karimboyevabbos5@gmail.com" },
        { label: "Instagram", value: "@kar1mboyev01" },
        { label: "Joylashuv", value: "O'zbekiston · Remote" },
      ],
    },
    footer: {
      rights: "Barcha huquqlar himoyalangan.",
      top: "Tepaga",
    },
    palette: {
      placeholder: "Bo'lim, loyiha yoki buyruq qidiring...",
      sectionsTitle: "Bo'limlar",
      actionsTitle: "Tezkor amallar",
      openTerminal: "Terminalni ochish (bash)",
      projectsTitle: "Loyihalar",
      noResults: "Hech narsa topilmadi",
    },
    cv: {
      title: "Rezyume / CV",
      print: "Chop etish / PDF saqlash",
      close: "Yopish",
      summaryTitle: "Qisqacha ma'lumot",
      educationTitle: "Ta'lim va Rivojlanish",
      educationItem: "Python Backend Dasturlash kursi (Hozirda tahsil olmoqda)",
      educationDesc:
        "Python asoslari, OOP, Django, FastAPI, PostgreSQL ma'lumotlar bazasi, Git hamda aiogram orqali Telegram botlar yaratish bo'yicha amaliy ta'lim.",
      skillsTitle: "Texnik ko'nikmalar",
      projectsTitle: "Tanlangan loyihalar",
    },
  },
  ru: {
    nav: {
      about: "Обо мне",
      skills: "Навыки",
      services: "Услуги",
      projects: "Проекты",
      calculator: "Калькулятор",
      contact: "Контакты",
      cta: "Связаться",
      cmdHint: "Команды",
    },
    hero: {
      badge: "Backend Developer · Vibe Coder",
      headline: "Code. Build. Automate.",
      subtitle:
        "Создаю надёжные бэкенд-системы на Python, Django, FastAPI и aiogram, а также быстрые веб-платформы и MVP с помощью Vibe Coding.",
      primaryCta: "Мои проекты",
      secondaryCta: "Заказать проект",
      follow: "Связь:",
      avatarHint: "Добавьте public/avatar.jpg",
      stats: [
        { value: "Python", label: "Основной стек (обучение)" },
        { value: "6+", label: "Проектов и прототипов" },
        { value: "1–3 дня", label: "Скорость Vibe Coding MVP" },
        { value: "24/7", label: "На связи для заказов" },
      ],
    },
    about: {
      num: "01",
      title: "Обо мне",
      heading: "Python Backend & Vibe Coder",
      bio1: "Я Аббосбек Каримбоев — сейчас активно обучаюсь на курсе Python Backend разработки и создаю практические проекты. Основной фокус — чистая архитектура бэкенда, базы данных и Telegram-боты.",
      bio2: "Совмещаю классическую разработку с Vibe Coding (быстрая разработка с AI-инструментами), чтобы превращать идеи в рабочие веб-сайты и MVP в сжатые сроки.",
      roles: [
        "Python Backend Developer",
        "Vibe Coder",
        "Django Developer",
        "FastAPI Developer",
        "Telegram Bot Developer",
        "AI Tools Specialist",
      ],
      highlights: [
        "Интенсивное обучение и практика на курсе Python Backend",
        "Автор проекта MMS Market (mmsmarket.ai.studio)",
        "Быстрая разработка Telegram-ботов и веб-MVP",
      ],
      cvButton: "CV / Резюме",
    },
    skills: {
      num: "02",
      title: "Навыки",
      heading: "Технологии и инструменты",
    },
    services: {
      num: "03",
      title: "Услуги",
      heading: "Чем я могу помочь",
      note: "Стоимость обсуждается по ТЗ. Небольшие заказы и MVP выполняются в кратчайшие сроки.",
      orderCta: "Рассчитать →",
      items: [
        {
          id: "telegram",
          title: "Telegram-боты",
          desc: "Боты-магазины, приём заявок, админ-панель и интеграция оплат на базе aiogram 3 и PostgreSQL.",
          tags: ["aiogram", "PostgreSQL", "Admin Panel"],
        },
        {
          id: "backend",
          title: "Backend API системы",
          desc: "Безопасные REST API, авторизация и проектирование баз данных на Django и FastAPI.",
          tags: ["Django", "FastAPI", "REST API"],
        },
        {
          id: "vibe",
          title: "Быстрый MVP через Vibe Coding",
          desc: "Создание современного лендинга, портфолио или MVP для стартапа за 1–3 дня с помощью AI-инструментов.",
          tags: ["Next.js", "Tailwind", "AI Studio"],
        },
        {
          id: "automation",
          title: "AI-интеграция и автоматизация",
          desc: "Умные AI-консультанты в Telegram, парсинг и автоматизация рутинных бизнес-процессов.",
          tags: ["Python", "AI API", "Automation"],
        },
      ],
    },
    projects: {
      num: "04",
      title: "Проекты",
      heading: "Избранные работы и прототипы",
      featuredBadge: "Главный проект",
      searchPlaceholder: "Поиск по названию или технологии...",
      viewCards: "Карточки",
      viewList: "Список",
      quickView: "Подробнее",
      openSite: "Открыть сайт",
      empty: "Проекты по запросу не найдены.",
      filters: [
        { id: "all", label: "Все" },
        { id: "web", label: "Web / Vibe Coding" },
        { id: "telegram", label: "Telegram Боты" },
        { id: "backend", label: "Backend API" },
      ],
    },
    calculator: {
      num: "05",
      title: "Калькулятор",
      heading: "Примерная стоимость проекта",
      subtitle:
        "Выберите параметры — получите ориентировочный бюджет и сроки, затем отправьте заявку в Telegram.",
      typeLabel: "Тип проекта",
      complexityLabel: "Сложность",
      extrasLabel: "Дополнительные опции",
      estimatePrice: "Примерная цена",
      estimateTime: "Примерный срок",
      currency: "млн сум",
      days: "дней",
      formName: "Ваше имя",
      formContact: "Telegram (@username) или телефон",
      formNote: "Кратко о проекте (необязательно)",
      sendTelegram: "Отправить в Telegram",
      copyBrief: "Копировать текст",
      copied: "Скопировано!",
      types: [
        { id: "bot", label: "Telegram-бот", min: 0.6, max: 1.2, daysMin: 2, daysMax: 5 },
        { id: "landing", label: "Vibe Coding Сайт / MVP", min: 0.8, max: 1.6, daysMin: 2, daysMax: 5 },
        { id: "api", label: "Backend API (Django/FastAPI)", min: 1.2, max: 2.2, daysMin: 4, daysMax: 9 },
        { id: "crm", label: "Мини CRM / Админ-система", min: 1.8, max: 3.2, daysMin: 7, daysMax: 14 },
      ],
      complexities: [
        { id: "simple", label: "Простой", mult: 1, daysAdd: 0 },
        { id: "standard", label: "Стандарт", mult: 1.4, daysAdd: 3 },
        { id: "pro", label: "Сложный", mult: 1.9, daysAdd: 7 },
      ],
      extras: [
        { id: "admin", label: "Админ-панель", addMin: 0.4, addMax: 0.7, days: 2 },
        { id: "payment", label: "Оплата Click / Payme", addMin: 0.5, addMax: 0.9, days: 2 },
        { id: "lang", label: "Мультиязычность (UZ/RU/EN)", addMin: 0.3, addMax: 0.5, days: 1 },
        { id: "ai", label: "Интеграция AI API", addMin: 0.5, addMax: 1.0, days: 2 },
        { id: "deploy", label: "Деплой на сервер", addMin: 0.2, addMax: 0.4, days: 1 },
      ],
    },
    contact: {
      num: "06",
      title: "Контакты",
      heading: "Давайте создадим проект вместе",
      subtitle:
        "Нужен Telegram-бот, Backend API или быстрый веб-сайт? Напишите мне — обсудим вашу идею.",
      telegramCta: "Написать в Telegram",
      emailCta: "Отправить Email",
      cards: [
        { label: "Telegram", value: "@kar1mboyev01" },
        { label: "Email", value: "karimboyevabbos5@gmail.com" },
        { label: "Instagram", value: "@kar1mboyev01" },
        { label: "Локация", value: "Узбекистан · Remote" },
      ],
    },
    footer: {
      rights: "Все права защищены.",
      top: "Наверх",
    },
    palette: {
      placeholder: "Поиск разделов, проектов или команд...",
      sectionsTitle: "Разделы",
      actionsTitle: "Быстрые действия",
      openTerminal: "Открыть терминал (bash)",
      projectsTitle: "Проекты",
      noResults: "Ничего не найдено",
    },
    cv: {
      title: "Резюме / CV",
      print: "Печать / Сохранить PDF",
      close: "Закрыть",
      summaryTitle: "О себе",
      educationTitle: "Обучение и развитие",
      educationItem: "Курс Python Backend разработки (в процессе обучения)",
      educationDesc:
        "Практическое изучение Python, ООП, Django, FastAPI, баз данных PostgreSQL, Git и создания Telegram-ботов на aiogram.",
      skillsTitle: "Технические навыки",
      projectsTitle: "Избранные проекты",
    },
  },
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      services: "Services",
      projects: "Projects",
      calculator: "Calculator",
      contact: "Contact",
      cta: "Contact Me",
      cmdHint: "Command Menu",
    },
    hero: {
      badge: "Backend Developer · Vibe Coder",
      headline: "Code. Build. Automate.",
      subtitle:
        "Building reliable backend systems with Python, Django, FastAPI, and aiogram, alongside rapid web platforms and MVPs via Vibe Coding.",
      primaryCta: "View Projects",
      secondaryCta: "Start a Project",
      follow: "Connect:",
      avatarHint: "Add public/avatar.jpg",
      stats: [
        { value: "Python", label: "Core Focus (In Training)" },
        { value: "6+", label: "Projects & Prototypes" },
        { value: "1–3 days", label: "Vibe Coding MVP Speed" },
        { value: "24/7", label: "Available for Inquiries" },
      ],
    },
    about: {
      num: "01",
      title: "About Me",
      heading: "Python Backend & Vibe Coder",
      bio1: "I'm Abbosbek Karimboyev — currently studying in a Python Backend development course while building real-world projects. My core focus is clean backend architecture, databases, and Telegram bots.",
      bio2: "Combining traditional engineering with Vibe Coding (AI-assisted rapid development), I turn ideas into live websites and functional MVPs in record time.",
      roles: [
        "Python Backend Developer",
        "Vibe Coder",
        "Django Developer",
        "FastAPI Developer",
        "Telegram Bot Developer",
        "AI Tools Specialist",
      ],
      highlights: [
        "Currently completing an intensive Python Backend course",
        "Creator of MMS Market (mmsmarket.ai.studio)",
        "Fast turnaround on Telegram bots and web MVPs",
      ],
      cvButton: "CV / Resume",
    },
    skills: {
      num: "02",
      title: "Skills",
      heading: "Tools & Technologies",
    },
    services: {
      num: "03",
      title: "Services",
      heading: "How I Can Help",
      note: "Pricing is tailored to your technical scope. Small orders and MVPs are delivered quickly.",
      orderCta: "Estimate →",
      items: [
        {
          id: "telegram",
          title: "Telegram Bots",
          desc: "E-commerce bots, order workflows, admin panels, and payment integrations powered by aiogram 3 & PostgreSQL.",
          tags: ["aiogram", "PostgreSQL", "Admin Panel"],
        },
        {
          id: "backend",
          title: "Backend API Systems",
          desc: "Secure REST APIs, authentication, and database design using Django and FastAPI.",
          tags: ["Django", "FastAPI", "REST API"],
        },
        {
          id: "vibe",
          title: "Rapid Vibe Coding MVPs",
          desc: "Modern landing pages, portfolios, or startup MVPs shipped in 1–3 days using AI-assisted workflows.",
          tags: ["Next.js", "Tailwind", "AI Studio"],
        },
        {
          id: "automation",
          title: "AI Integration & Automation",
          desc: "24/7 AI assistant bots on Telegram, data pipelines, and workflow automation for businesses.",
          tags: ["Python", "AI API", "Automation"],
        },
      ],
    },
    projects: {
      num: "04",
      title: "Projects",
      heading: "Selected Work & Prototypes",
      featuredBadge: "Featured Project",
      searchPlaceholder: "Search by project name or tech...",
      viewCards: "Cards",
      viewList: "List",
      quickView: "Quick View",
      openSite: "Open Site",
      empty: "No matching projects found.",
      filters: [
        { id: "all", label: "All" },
        { id: "web", label: "Web / Vibe Coding" },
        { id: "telegram", label: "Telegram Bots" },
        { id: "backend", label: "Backend API" },
      ],
    },
    calculator: {
      num: "05",
      title: "Price Calculator",
      heading: "Estimated Project Cost",
      subtitle:
        "Select your project parameters to get an instant budget and timeline estimate, then send it via Telegram.",
      typeLabel: "Project Type",
      complexityLabel: "Complexity",
      extrasLabel: "Additional Features",
      estimatePrice: "Estimated Cost",
      estimateTime: "Estimated Timeline",
      currency: "M UZS",
      days: "days",
      formName: "Your Name",
      formContact: "Telegram (@username) or Phone",
      formNote: "Brief project details (optional)",
      sendTelegram: "Send via Telegram",
      copyBrief: "Copy Brief",
      copied: "Copied!",
      types: [
        { id: "bot", label: "Telegram Bot", min: 0.6, max: 1.2, daysMin: 2, daysMax: 5 },
        { id: "landing", label: "Vibe Coding Site / MVP", min: 0.8, max: 1.6, daysMin: 2, daysMax: 5 },
        { id: "api", label: "Backend API (Django/FastAPI)", min: 1.2, max: 2.2, daysMin: 4, daysMax: 9 },
        { id: "crm", label: "Mini CRM / Admin System", min: 1.8, max: 3.2, daysMin: 7, daysMax: 14 },
      ],
      complexities: [
        { id: "simple", label: "Simple", mult: 1, daysAdd: 0 },
        { id: "standard", label: "Standard", mult: 1.4, daysAdd: 3 },
        { id: "pro", label: "Complex", mult: 1.9, daysAdd: 7 },
      ],
      extras: [
        { id: "admin", label: "Admin Panel", addMin: 0.4, addMax: 0.7, days: 2 },
        { id: "payment", label: "Click / Payme Payments", addMin: 0.5, addMax: 0.9, days: 2 },
        { id: "lang", label: "Multi-language (UZ/RU/EN)", addMin: 0.3, addMax: 0.5, days: 1 },
        { id: "ai", label: "AI API Integration", addMin: 0.5, addMax: 1.0, days: 2 },
        { id: "deploy", label: "Server Deployment", addMin: 0.2, addMax: 0.4, days: 1 },
      ],
    },
    contact: {
      num: "06",
      title: "Contact",
      heading: "Let's Build Something Together",
      subtitle:
        "Need a Telegram bot, Backend API, or a fast web MVP? Reach out and let's discuss your idea.",
      telegramCta: "Message on Telegram",
      emailCta: "Send Email",
      cards: [
        { label: "Telegram", value: "@kar1mboyev01" },
        { label: "Email", value: "karimboyevabbos5@gmail.com" },
        { label: "Instagram", value: "@kar1mboyev01" },
        { label: "Location", value: "Uzbekistan · Remote" },
      ],
    },
    footer: {
      rights: "All rights reserved.",
      top: "Back to top",
    },
    palette: {
      placeholder: "Search sections, projects, or commands...",
      sectionsTitle: "Sections",
      actionsTitle: "Quick Actions",
      openTerminal: "Open Terminal (bash)",
      projectsTitle: "Projects",
      noResults: "No results found",
    },
    cv: {
      title: "Resume / CV",
      print: "Print / Save PDF",
      close: "Close",
      summaryTitle: "Summary",
      educationTitle: "Education & Training",
      educationItem: "Python Backend Development Course (In Progress)",
      educationDesc:
        "Hands-on training in Python, OOP, Django, FastAPI, PostgreSQL databases, Git, and building Telegram bots with aiogram.",
      skillsTitle: "Technical Skills",
      projectsTitle: "Selected Projects",
    },
  },
} as const;

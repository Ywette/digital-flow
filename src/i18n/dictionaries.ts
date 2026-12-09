import type { StoryId } from "@/content/services";

export const LOCALES = ["lv", "en", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string): value is Locale {
  return LOCALES.some((locale) => locale === value);
}

type ServiceCopy = { title: string; description: string; deliverables: string[]; story: string };

export type Dictionary = {
  tagline: string;
  metaDescription: string;
  navigation: {
    label: string;
    footerLabel: string;
    home: string;
    services: string;
    about: string;
    contact: string;
  };
  hero: { title: string; text: string; primary: string; secondary: string };
  services: Record<StoryId, ServiceCopy>;
  process: { label: string; title: string; text: string; stages: { title: string; text: string }[] };
  about: { label: string; title: string; paragraphs: string[]; principles: string[] };
  footerTagline: string;
  launchNotice: { title: string; text: string; dismiss: string };
  charityNote: string;
  closing: { title: string; text: string; cta: string; reserveCall: string; note: string };
  languageLabel: string;
  theme: { toDark: string; toLight: string };
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    tagline: "Web Development, Digital Marketing & Process Automation",
    metaDescription: "Digital Melody builds websites and web apps, automates business processes, and helps companies reach customers through SEO and digital marketing.",
    navigation: {
      label: "Main navigation",
      footerLabel: "Footer navigation",
      home: "Home",
      services: "Services",
      about: "About",
      contact: "Contact",
    },
    hero: {
      title: "Helping businesses work better.",
      text: "We build websites, automate business processes and create digital solutions that help businesses operate smarter, grow faster and connect with their customers.",
      primary: "Explore our services",
      secondary: "Let's talk",
    },
    services: {
      web: {
        title: "Web development",
        description: "Fast, accessible and modern websites and web applications built around your business. We combine thoughtful design with reliable technology to create digital experiences that look exceptional and perform effectively.",
        deliverables: [
          "Business and corporate websites",
          "Landing pages",
          "Custom web applications",
          "E-commerce solutions",
          "Content management systems",
          "Website maintenance and optimisation",
        ],
        story: "One bit becomes a website",
      },
      automation: {
        title: "Process automation",
        description: "Connect your systems, simplify repetitive tasks and reduce manual work. We develop intelligent automation solutions that help your business save time, minimise errors and operate more efficiently.",
        deliverables: [
          "Business process automation",
          "System and API integrations",
          "Automated customer communication",
          "Order and request management",
          "Custom calculators and internal tools",
          "AI-powered automations and assistants",
        ],
        story: "Set it once. It runs forever",
      },
      seo: {
        title: "SEO",
        description: "Make your business easier to discover. We improve your website's technical foundation, content structure and search visibility to help the right customers find your services.",
        deliverables: [
          "Technical SEO",
          "On-page optimisation",
          "Keyword research and strategy",
          "Local SEO",
          "Search performance monitoring",
          "Website structure and content optimisation",
        ],
        story: "From page two to #1",
      },
      ads: {
        title: "Paid advertising",
        description: "Reach the right audience with targeted, measurable advertising campaigns. We combine strategy, creative content and performance analysis to make your advertising budget work more effectively.",
        deliverables: [
          "Google Ads campaigns",
          "Facebook and Instagram advertising",
          "TikTok advertising",
          "Audience targeting",
          "Conversion tracking",
          "Campaign monitoring and optimisation",
        ],
        story: "Lock on to the right people",
      },
      social: {
        title: "Social media",
        description: "Build a consistent and meaningful digital presence. We help businesses communicate with their audiences through relevant content, structured planning and efficient social media management.",
        deliverables: [
          "Social media strategy",
          "Content planning",
          "Visual content creation",
          "Publishing automation",
          "Brand communication",
          "Performance monitoring",
        ],
        story: "One post, endless reach",
      },
      brand: {
        title: "Branding & design",
        description: "Create a visual identity that reflects your business and makes it recognisable. We combine strategic thinking, creativity and user-centred design to build consistent and memorable digital experiences.",
        deliverables: [
          "Visual brand identity",
          "Logo design",
          "UI/UX design",
          "Website and application design",
          "Digital marketing materials",
          "Brand guidelines",
        ],
        story: "Chaos becomes identity",
      },
    },
    process: {
      label: "Our process",
      title: "From idea to impact.",
      text: "A clear, collaborative process that turns business needs into practical digital solutions.",
      stages: [
        { title: "Discover", text: "We listen, understand your business and identify what matters most." },
        { title: "Design", text: "We turn your needs into a clear, practical and thoughtful solution." },
        { title: "Build", text: "We develop and test your solution with a focus on quality and reliability." },
        { title: "Evolve", text: "We support and improve your solution as your business grows." },
      ],
    },
    about: {
      label: "About Digital Melody",
      title: "Technology with purpose.",
      paragraphs: [
        "We bring together technology, design and strategy to make your business work smarter.",
        "We believe digital solutions should simplify your everyday work, create value and support your growth.",
      ],
      principles: [
        "Business-first thinking",
        "Purposeful design",
        "Reliable technology",
        "Smart automation",
        "Lasting partnerships",
      ],
    },
    closing: {
      title: "Let's talk about your project.",
      text: "Have a project in mind, a process you want to improve or an idea you would like to explore? Let's discuss how Digital Melody can help.",
      cta: "Start a project",
      reserveCall: "Reserve a call",
      note: "Tell us what you need. We'll take it from there.",
    },
    footerTagline: "Digital solutions for better ways of working.",
    launchNotice: {
      title: "We’re already open for conversations.",
      text: "Our website is still taking shape. Project conversations are already underway, and if you have something in mind, we’d love to hear about it.",
      dismiss: "Dismiss",
    },
    charityNote: "A part of every project goes to charity.",
    languageLabel: "Language",
    theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode" },
  },

  lv: {
    tagline: "Tīmekļa izstrāde, digitālais mārketings un darbplūsmu automatizācija",
    metaDescription: "Digital Melody izstrādā mājaslapas un tīmekļa lietotnes, automatizē biznesa procesus un palīdz uzņēmumiem sasniegt klientus ar SEO un digitālo mārketingu.",
    navigation: {
      label: "Galvenā navigācija",
      footerLabel: "Kājenes navigācija",
      home: "Sākums",
      services: "Pakalpojumi",
      about: "Par mums",
      contact: "Kontakti",
    },
    hero: {
      title: "Lai bizness ritētu raitāk.",
      text: "Izstrādājam mājaslapas, automatizējam biznesa procesus un veidojam digitālus risinājumus, kas palīdz uzņēmumiem strādāt gudrāk, augt ātrāk un veidot saikni ar klientiem.",
      primary: "Izpētīt pakalpojumus",
      secondary: "Parunāsim",
    },
    services: {
      web: {
        title: "Tīmekļa izstrāde",
        description: "Veidojam modernas, ātras un ērti lietojamas mājaslapas un tīmekļa lietotnes. Pielāgojam tehnoloģijas Jūsu uzņēmuma vajadzībām.",
        deliverables: [
          "Mājaslapas un interneta veikali",
          "Individuāli tīmekļa risinājumi",
          "Satura pārvaldības sistēmas",
          "Uzturēšana un optimizācija",
        ],
        story: "Viens bits kļūst par mājaslapu",
      },
      automation: {
        title: "Darbplūsmu automatizācija",
        description: "Atvieglojam ikdienas darbu, savienojot sistēmas un automatizējot atkārtotus uzdevumus. Mazāk manuāla darba, vairāk laika uzņēmuma attīstībai.",
        deliverables: [
          "Biznesa procesu automatizācija",
          "Sistēmu un API integrācijas",
          "Individuāli biznesa rīki",
          "Mākslīgā intelekta risinājumi",
        ],
        story: "Iestati vienreiz. Darbojas vienmēr",
      },
      seo: {
        title: "SEO",
        description: "Palīdzam Jūsu uzņēmumam kļūt pamanāmākam meklētājprogrammās. Uzlabojam mājaslapas struktūru, saturu un tehnisko kvalitāti.",
        deliverables: [
          "Tehniskais SEO",
          "Atslēgvārdu izpēte",
          "Satura optimizācija",
          "Lokālais SEO un rezultātu analīze",
        ],
        story: "No otrās lapas uz #1",
      },
      ads: {
        title: "Maksas reklāma",
        description: "Palīdzam sasniegt īsto auditoriju ar mērķtiecīgām digitālās reklāmas kampaņām. Koncentrējamies uz izmērāmiem rezultātiem.",
        deliverables: [
          "Google Ads",
          "Meta un TikTok reklāma",
          "Auditorijas atlase",
          "Kampaņu analīze un optimizācija",
        ],
        story: "Mērķē uz īstajiem cilvēkiem",
      },
      social: {
        title: "Sociālie mediji",
        description: "Veidojam pārdomātu un vienotu uzņēmuma klātbūtni sociālajos medijos. Palīdzam uzrunāt auditoriju un veidot ilgtermiņa attiecības.",
        deliverables: [
          "Sociālo mediju stratēģija",
          "Satura plānošana un izveide",
          "Publicēšanas automatizācija",
          "Rezultātu analīze",
        ],
        story: "Viens ieraksts, bezgalīga sasniedzamība",
      },
      brand: {
        title: "Zīmols un dizains",
        description: "Radām vizuālo identitāti, kas atspoguļo Jūsu uzņēmuma būtību. Apvienojam estētiku, funkcionalitāti un pārdomātu lietotāju pieredzi.",
        deliverables: [
          "Zīmola vizuālā identitāte",
          "Logotipu izstrāde",
          "UI/UX dizains",
          "Digitālie dizaina materiāli",
        ],
        story: "Haoss kļūst par identitāti",
      },
    },
    process: {
      label: "Mūsu darba process",
      title: "No idejas līdz rezultātam.",
      text: "Skaidrs un sadarbībā veidots process, kurā uzņēmuma vajadzības pārtop praktiskos digitālos risinājumos.",
      stages: [
        { title: "Izpēte", text: "Ieklausāmies, iepazīstam Jūsu uzņēmumu un izprotam tā vajadzības." },
        { title: "Plānošana", text: "Pārvēršam Jūsu vajadzības pārdomātā un praktiskā risinājumā." },
        { title: "Izstrāde", text: "Izstrādājam un testējam risinājumu, rūpējoties par tā kvalitāti un uzticamību." },
        { title: "Attīstība", text: "Nodrošinām atbalstu un pilnveidojam risinājumu līdz ar Jūsu uzņēmuma izaugsmi." },
      ],
    },
    about: {
      label: "Par Digital Melody",
      title: "Tehnoloģijas ar mērķi.",
      paragraphs: [
        "Apvienojam tehnoloģijas, dizainu un stratēģiju, lai palīdzētu Jūsu uzņēmumam strādāt efektīvāk.",
        "Ticam, ka digitālajiem risinājumiem ir jāatvieglo ikdienas darbs, jārada vērtība un jāveicina izaugsme.",
      ],
      principles: [
        "Uzņēmuma vajadzības pirmajā vietā",
        "Pārdomāts dizains",
        "Uzticamas tehnoloģijas",
        "Gudra automatizācija",
        "Ilgtermiņa sadarbība",
      ],
    },
    closing: {
      title: "Parunāsim par jūsu projektu.",
      text: "Vai jums ir padomā projekts, process, ko vēlaties uzlabot, vai ideja, ko vēlaties izpētīt? Apspriedīsim, kā Digital Melody var palīdzēt.",
      cta: "Sākt projektu",
      reserveCall: "Rezervēt zvanu",
      note: "Pastāstiet, kas jums nepieciešams. Mēs parūpēsimies par nākamajiem soļiem.",
    },
    footerTagline: "Digitāli risinājumi raitākam darbam.",
    launchNotice: {
      title: "Jau tagad varam aprunāties.",
      text: "Mājaslapa vēl top, bet sarunas par jauniem projektiem jau rit. Ja Jums ir padomā kāda ideja, labprāt par to uzzināsim.",
      dismiss: "Aizvērt",
    },
    charityNote: "Daļa no katra projekta ienākumiem tiek ziedota labdarībai.",
    languageLabel: "Valoda",
    theme: { toDark: "Pārslēgt uz tumšo režīmu", toLight: "Pārslēgt uz gaišo režīmu" },
  },

  ru: {
    tagline: "Веб-разработка, цифровой маркетинг и автоматизация рабочих процессов",
    metaDescription: "Digital Melody создаёт сайты и веб-приложения, автоматизирует бизнес-процессы и помогает компаниям привлекать клиентов с помощью SEO и цифрового маркетинга.",
    navigation: {
      label: "Основная навигация",
      footerLabel: "Навигация в подвале",
      home: "Главная",
      services: "Услуги",
      about: "О нас",
      contact: "Контакты",
    },
    hero: {
      title: "Чтобы бизнес работал слаженнее.",
      text: "Мы создаём сайты, автоматизируем бизнес-процессы и разрабатываем цифровые решения, которые помогают компаниям работать эффективнее, быстрее расти и выстраивать отношения с клиентами.",
      primary: "Посмотреть услуги",
      secondary: "Давайте обсудим",
    },
    services: {
      web: {
        title: "Веб-разработка",
        description: "Быстрые, доступные и современные сайты и веб-приложения под задачи вашего бизнеса. Мы сочетаем продуманный дизайн с надёжными технологиями, чтобы создавать привлекательные и эффективные цифровые продукты.",
        deliverables: [
          "Бизнес-сайты и корпоративные сайты",
          "Посадочные страницы",
          "Веб-приложения на заказ",
          "Решения для электронной торговли",
          "Системы управления контентом",
          "Поддержка и оптимизация сайтов",
        ],
        story: "Один бит становится сайтом",
      },
      automation: {
        title: "Автоматизация процессов",
        description: "Свяжите системы, упростите повторяющиеся задачи и сократите объём ручной работы. Мы создаём решения для автоматизации, которые экономят время, уменьшают количество ошибок и помогают работать эффективнее.",
        deliverables: [
          "Автоматизация бизнес-процессов",
          "Интеграции систем и API",
          "Автоматизация общения с клиентами",
          "Управление заказами и заявками",
          "Калькуляторы и внутренние инструменты на заказ",
          "Рабочие процессы и помощники на базе ИИ",
        ],
        story: "Настроил один раз — работает всегда",
      },
      seo: {
        title: "SEO",
        description: "Сделайте свой бизнес заметнее в поиске. Мы улучшаем техническую основу сайта, структуру контента и видимость в поиске, чтобы ваши услуги находили нужные клиенты.",
        deliverables: [
          "Техническое SEO",
          "Оптимизация страниц",
          "Исследование ключевых слов и стратегия",
          "Локальное SEO",
          "Мониторинг показателей в поиске",
          "Оптимизация структуры и контента сайта",
        ],
        story: "Со второй страницы — на #1",
      },
      ads: {
        title: "Платная реклама",
        description: "Привлекайте нужную аудиторию с помощью целевых рекламных кампаний с измеримыми результатами. Мы объединяем стратегию, креатив и анализ эффективности, чтобы рекламный бюджет работал лучше.",
        deliverables: [
          "Кампании в Google Ads",
          "Реклама в Facebook и Instagram",
          "Реклама в TikTok",
          "Настройка таргетинга",
          "Отслеживание конверсий",
          "Мониторинг и оптимизация кампаний",
        ],
        story: "Точно в целевую аудиторию",
      },
      social: {
        title: "Социальные сети",
        description: "Выстраивайте последовательное и содержательное присутствие в интернете. Мы помогаем компаниям общаться с аудиторией с помощью актуального контента, планирования и эффективного ведения соцсетей.",
        deliverables: [
          "Стратегия для социальных сетей",
          "Планирование контента",
          "Создание визуального контента",
          "Автоматизация публикаций",
          "Коммуникация бренда",
          "Мониторинг эффективности",
        ],
        story: "Один пост — бесконечный охват",
      },
      brand: {
        title: "Брендинг и дизайн",
        description: "Создайте визуальную айдентику, которая отражает характер вашего бизнеса и делает его узнаваемым. Мы сочетаем стратегическое мышление, творческий подход и дизайн, ориентированный на пользователя, чтобы создавать цельный и запоминающийся цифровой опыт.",
        deliverables: [
          "Визуальная айдентика бренда",
          "Разработка логотипа",
          "UI/UX-дизайн",
          "Дизайн сайтов и приложений",
          "Материалы для цифрового маркетинга",
          "Руководство по стилю бренда",
        ],
        story: "Хаос становится айдентикой",
      },
    },
    process: {
      label: "Наш подход",
      title: "От идеи к результату.",
      text: "Понятный процесс совместной работы, в котором задачи бизнеса превращаются в практичные цифровые решения.",
      stages: [
        { title: "Изучаем", text: "Знакомимся с вашим бизнесом, его задачами и целями, прежде чем предложить решение." },
        { title: "Проектируем", text: "Определяем подход, структуру и пользовательский опыт с учётом потребностей вашего бизнеса." },
        { title: "Разрабатываем", text: "Создаём, интегрируем и тестируем решение, уделяя внимание качеству, скорости работы и надёжности." },
        { title: "Развиваем", text: "Поддерживаем, улучшаем и оптимизируем решение по мере роста вашего бизнеса." },
      ],
    },
    about: {
      label: "О Digital Melody",
      title: "Технологии со смыслом.",
      paragraphs: [
        "Мы объединяем технологии, дизайн и стратегию, чтобы помочь вашему бизнесу работать эффективнее.",
        "Мы считаем, что цифровые решения должны упрощать повседневную работу, приносить пользу и помогать вашему бизнесу расти.",
      ],
      principles: [
        "Задачи бизнеса на первом месте",
        "Продуманный дизайн",
        "Надёжные технологии",
        "Умная автоматизация",
        "Долгосрочное партнёрство",
      ],
    },
    closing: {
      title: "Обсудим ваш проект.",
      text: "Задумали проект, хотите улучшить процесс или изучить новую идею? Давайте обсудим, чем Digital Melody может помочь.",
      cta: "Начать проект",
      reserveCall: "Забронировать звонок",
      note: "Расскажите, что вам нужно. Мы возьмём на себя следующие шаги.",
    },
    footerTagline: "Цифровые решения для слаженной работы.",
    launchNotice: {
      title: "Мы уже открыты к общению.",
      text: "Мы ещё работаем над сайтом, а обсуждения новых проектов уже идут. Если у вас есть идея, будем рады её обсудить.",
      dismiss: "Закрыть",
    },
    charityNote: "Часть дохода от каждого проекта идёт на благотворительность.",
    languageLabel: "Язык",
    theme: { toDark: "Включить тёмную тему", toLight: "Включить светлую тему" },
  },
};

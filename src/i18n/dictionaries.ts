import type { StoryId } from "@/content/services";

export const LOCALES = ["lv", "en", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

type ServiceCopy = { title: string; description: string; deliverables: string[]; story: string };

export type Dictionary = {
  tagline: string;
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
  charityNote: string;
  closing: { title: string; text: string; cta: string; reserveCall: string; note: string };
  languageLabel: string;
  theme: { toDark: string; toLight: string };
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    tagline: "Web Development, Digital Marketing & Workflow Automation",
    navigation: {
      label: "Main navigation",
      footerLabel: "Footer navigation",
      home: "Home",
      services: "Services",
      about: "About",
      contact: "Contact",
    },
    hero: {
      title: "Making business flow better.",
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
        title: "Workflow automation",
        description: "Connect your systems, simplify repetitive tasks and reduce manual work. We develop intelligent automation solutions that help your business save time, minimise errors and operate more efficiently.",
        deliverables: [
          "Business process automation",
          "System and API integrations",
          "Automated customer communication",
          "Order and request management",
          "Custom calculators and internal tools",
          "AI-powered workflows and assistants",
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
        { title: "Discover", text: "We understand your business, challenges and objectives before recommending a solution." },
        { title: "Design", text: "We define the right approach, structure and user experience around your business needs." },
        { title: "Build", text: "We develop, integrate and test your digital solution with attention to quality, performance and reliability." },
        { title: "Evolve", text: "We provide ongoing support, improvements and optimisation as your business grows." },
      ],
    },
    about: {
      label: "About Digital Flow",
      title: "Technology with purpose.",
      paragraphs: [
        "Digital Flow brings together development, design, automation and digital marketing to create practical solutions for modern businesses.",
        "We believe technology should simplify the way businesses operate, not make it more complicated. Our approach combines technical expertise with thoughtful design and a clear understanding of business needs.",
      ],
      principles: [
        "Business-first thinking",
        "Thoughtful design",
        "Reliable technology",
        "Practical automation",
        "Long-term collaboration",
      ],
    },
    closing: {
      title: "Let's make it flow.",
      text: "Have a project in mind, a process you want to improve or an idea you would like to explore? Let's discuss how Digital Flow can help.",
      cta: "Start a project",
      reserveCall: "Reserve a call",
      note: "Tell us what you need. We'll take it from there.",
    },
    footerTagline: "Digital solutions. Designed to flow.",
    charityNote: "A part of every project goes to charity.",
    languageLabel: "Language",
    theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode" },
  },

  lv: {
    tagline: "Tīmekļa izstrāde, digitālais mārketings un darbplūsmu automatizācija",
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
      text: "Mēs izstrādājam mājaslapas, automatizējam biznesa procesus un veidojam digitālus risinājumus, kas palīdz uzņēmumiem strādāt gudrāk, augt ātrāk un veidot saikni ar klientiem.",
      primary: "Izpētīt pakalpojumus",
      secondary: "Parunāsim",
    },
    services: {
      web: {
        title: "Tīmekļa izstrāde",
        description: "Ātras, pieejamas un mūsdienīgas mājaslapas un tīmekļa lietotnes, kas pielāgotas jūsu uzņēmumam. Apvienojam pārdomātu dizainu ar uzticamām tehnoloģijām, lai radītu pievilcīgus un efektīvus digitālos risinājumus.",
        deliverables: [
          "Uzņēmumu mājaslapas",
          "Mērķlapas",
          "Pielāgotas tīmekļa lietotnes",
          "E-komercijas risinājumi",
          "Satura pārvaldības sistēmas",
          "Mājaslapu uzturēšana un optimizācija",
        ],
        story: "Viens bits kļūst par mājaslapu",
      },
      automation: {
        title: "Darbplūsmu automatizācija",
        description: "Savienojiet sistēmas, vienkāršojiet atkārtotus uzdevumus un samaziniet manuālo darbu. Izstrādājam automatizācijas risinājumus, kas palīdz ietaupīt laiku, mazināt kļūdas un strādāt efektīvāk.",
        deliverables: [
          "Biznesa procesu automatizācija",
          "Sistēmu un API integrācija",
          "Automatizēta saziņa ar klientiem",
          "Pasūtījumu un pieprasījumu pārvaldība",
          "Pielāgoti kalkulatori un iekšējie rīki",
          "Ar MI darbinātas darbplūsmas un asistenti",
        ],
        story: "Iestati vienreiz. Darbojas vienmēr",
      },
      seo: {
        title: "SEO",
        description: "Padariet savu uzņēmumu vieglāk atrodamu. Uzlabojam mājaslapas tehnisko pamatu, satura struktūru un redzamību meklētājos, lai jūsu pakalpojumus atrastu īstie klienti.",
        deliverables: [
          "Tehniskais SEO",
          "Lapu optimizācija",
          "Atslēgvārdu izpēte un stratēģija",
          "Vietējais SEO",
          "Meklēšanas rezultātu veiktspējas uzraudzība",
          "Mājaslapas struktūras un satura optimizācija",
        ],
        story: "No otrās lapas uz #1",
      },
      ads: {
        title: "Maksas reklāma",
        description: "Sasniedziet īsto auditoriju ar mērķētām reklāmas kampaņām, kuru rezultātus var izmērīt. Apvienojam stratēģiju, radošu saturu un rezultātu analīzi, lai efektīvāk izmantotu reklāmas budžetu.",
        deliverables: [
          "Google Ads kampaņas",
          "Reklāma Facebook un Instagram",
          "Reklāma TikTok",
          "Mērķauditorijas atlase",
          "Reklāmguvumu uzskaite",
          "Kampaņu uzraudzība un optimizācija",
        ],
        story: "Mērķē uz īstajiem cilvēkiem",
      },
      social: {
        title: "Sociālie mediji",
        description: "Veidojiet konsekventu un jēgpilnu klātbūtni digitālajā vidē. Palīdzam uzņēmumiem sazināties ar auditoriju, radot atbilstošu saturu, plānojot publikācijas un efektīvi pārvaldot sociālos medijus.",
        deliverables: [
          "Sociālo mediju stratēģija",
          "Satura plānošana",
          "Vizuālā satura veidošana",
          "Publikāciju automatizācija",
          "Zīmola komunikācija",
          "Rezultātu uzraudzība",
        ],
        story: "Viens ieraksts, bezgalīga sasniedzamība",
      },
      brand: {
        title: "Zīmols un dizains",
        description: "Izveidojiet vizuālo identitāti, kas atspoguļo jūsu uzņēmumu un padara to atpazīstamu. Apvienojam stratēģisku domāšanu, radošumu un uz lietotāju vērstu dizainu, lai radītu vienotu un atmiņā paliekošu digitālo pieredzi.",
        deliverables: [
          "Zīmola vizuālā identitāte",
          "Logotipa izstrāde",
          "UI/UX dizains",
          "Mājaslapu un lietotņu dizains",
          "Digitālā mārketinga materiāli",
          "Zīmola vadlīnijas",
        ],
        story: "Haoss kļūst par identitāti",
      },
    },
    process: {
      label: "Mūsu darba process",
      title: "No idejas līdz rezultātam.",
      text: "Skaidrs, uz sadarbību vērsts process, kurā uzņēmuma vajadzības pārtop praktiskos digitālos risinājumos.",
      stages: [
        { title: "Izpēte", text: "Pirms iesakām risinājumu, iepazīstam jūsu uzņēmumu, izaicinājumus un mērķus." },
        { title: "Projektēšana", text: "Izvēlamies piemērotu pieeju un veidojam struktūru un lietotāja pieredzi atbilstoši jūsu uzņēmuma vajadzībām." },
        { title: "Izstrāde", text: "Izstrādājam, integrējam un testējam risinājumu, rūpējoties par kvalitāti, veiktspēju un uzticamību." },
        { title: "Pilnveide", text: "Uzņēmumam augot, nodrošinām pastāvīgu atbalstu un turpinām uzlabot un optimizēt risinājumu." },
      ],
    },
    about: {
      label: "Par Digital Flow",
      title: "Tehnoloģijas ar mērķi.",
      paragraphs: [
        "Digital Flow apvieno izstrādi, dizainu, automatizāciju un digitālo mārketingu, lai radītu praktiskus risinājumus mūsdienu uzņēmumiem.",
        "Mēs uzskatām, ka tehnoloģijām jāatvieglo uzņēmumu darbs. Savā pieejā apvienojam tehniskās zināšanas, pārdomātu dizainu un skaidru izpratni par uzņēmuma vajadzībām.",
      ],
      principles: [
        "Uzņēmuma vajadzības pirmajā vietā",
        "Pārdomāts dizains",
        "Uzticamas tehnoloģijas",
        "Praktiska automatizācija",
        "Ilgtermiņa sadarbība",
      ],
    },
    closing: {
      title: "Lai straume plūst.",
      text: "Vai jums ir padomā projekts, process, ko vēlaties uzlabot, vai ideja, ko vēlaties izpētīt? Apspriedīsim, kā Digital Flow var palīdzēt.",
      cta: "Sākt projektu",
      reserveCall: "Rezervēt zvanu",
      note: "Pastāstiet, kas jums nepieciešams. Mēs parūpēsimies par nākamajiem soļiem.",
    },
    footerTagline: "Digitāli risinājumi raitākam darbam.",
    charityNote: "Daļa no katra projekta ienākumiem tiek ziedota labdarībai.",
    languageLabel: "Valoda",
    theme: { toDark: "Pārslēgt uz tumšo režīmu", toLight: "Pārslēgt uz gaišo režīmu" },
  },

  ru: {
    tagline: "Веб-разработка, цифровой маркетинг и автоматизация рабочих процессов",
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
      label: "О Digital Flow",
      title: "Технологии со смыслом.",
      paragraphs: [
        "Digital Flow объединяет разработку, дизайн, автоматизацию и цифровой маркетинг, чтобы создавать практичные решения для современного бизнеса.",
        "Мы считаем, что технологии должны упрощать работу компаний. В своей работе мы совмещаем техническую экспертизу, продуманный дизайн и ясное понимание задач бизнеса.",
      ],
      principles: [
        "Задачи бизнеса на первом месте",
        "Продуманный дизайн",
        "Надёжные технологии",
        "Практичная автоматизация",
        "Долгосрочное сотрудничество",
      ],
    },
    closing: {
      title: "Запустим поток.",
      text: "Задумали проект, хотите улучшить процесс или изучить новую идею? Давайте обсудим, чем Digital Flow может помочь.",
      cta: "Начать проект",
      reserveCall: "Забронировать звонок",
      note: "Расскажите, что вам нужно. Мы возьмём на себя следующие шаги.",
    },
    footerTagline: "Цифровые решения для слаженной работы.",
    charityNote: "Часть дохода от каждого проекта идёт на благотворительность.",
    languageLabel: "Язык",
    theme: { toDark: "Включить тёмную тему", toLight: "Включить светлую тему" },
  },
};

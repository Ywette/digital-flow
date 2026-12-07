import type { StoryId } from "@/content/services";

export const LOCALES = ["lv", "en", "ru"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

type ServiceCopy = { title: string; description: string; story: string };

export type Dictionary = {
  tagline: string;
  servicesLabel: string;
  services: Record<StoryId, ServiceCopy>;
  closing: { title: string; text: string; cta: string; note: string };
  languageLabel: string;
  theme: { toDark: string; toLight: string };
};

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    tagline: "Web development & digital marketing",
    servicesLabel: "Services",
    services: {
      web: {
        title: "Web development",
        description: "Fast, accessible websites and web apps, built to last.",
        story: "One bit becomes a website",
      },
      automation: {
        title: "Workflow automation",
        description: "Automations that connect your tools and take repetitive work off your plate.",
        story: "Set it once. It runs forever",
      },
      seo: {
        title: "SEO",
        description: "Technical and content SEO that brings the right people to you.",
        story: "From page two to #1",
      },
      ads: {
        title: "Paid advertising",
        description: "Campaigns that find your audience and are measured in revenue.",
        story: "Lock on to the right people",
      },
      social: {
        title: "Social media",
        description: "Content and community that people want to share.",
        story: "One post, endless reach",
      },
      brand: {
        title: "Branding & design",
        description: "Identity and interfaces that make you recognisable at a glance.",
        story: "Chaos becomes identity",
      },
    },
    closing: {
      title: "Let's make it flow.",
      text: "Tell us about your project. We reply within one business day.",
      cta: "Start a project",
      note: "A part of every project goes to charity.",
    },
    languageLabel: "Language",
    theme: { toDark: "Switch to dark mode", toLight: "Switch to light mode" },
  },

  lv: {
    tagline: "Tīmekļa izstrāde un digitālais mārketings",
    servicesLabel: "Pakalpojumi",
    services: {
      web: {
        title: "Tīmekļa izstrāde",
        description: "Ātras, pieejamas mājaslapas un tīmekļa lietotnes, kas kalpo ilgi.",
        story: "Viens bits kļūst par mājaslapu",
      },
      automation: {
        title: "Darbplūsmu automatizācija",
        description: "Automatizācijas, kas savieno jūsu rīkus un atbrīvo jūs no atkārtota darba.",
        story: "Iestati vienreiz. Darbojas vienmēr",
      },
      seo: {
        title: "SEO",
        description: "Tehniskā un satura SEO, kas pie jums atved īstos cilvēkus.",
        story: "No otrās lapas uz #1",
      },
      ads: {
        title: "Maksātā reklāma",
        description: "Kampaņas, kas atrod jūsu auditoriju un tiek mērītas ieņēmumos.",
        story: "Mērķē uz īstajiem cilvēkiem",
      },
      social: {
        title: "Sociālie mediji",
        description: "Saturs un kopiena, ar ko cilvēki vēlas dalīties.",
        story: "Viens ieraksts, bezgalīga sasniedzamība",
      },
      brand: {
        title: "Zīmols un dizains",
        description: "Identitāte un saskarnes, kas padara jūs atpazīstamus no pirmā acu skatiena.",
        story: "Haoss kļūst par identitāti",
      },
    },
    closing: {
      title: "Lai straume plūst.",
      text: "Pastāstiet par savu projektu. Atbildēsim vienas darba dienas laikā.",
      cta: "Sākt projektu",
      note: "Daļa no katra projekta ienākumiem tiek ziedota labdarībai.",
    },
    languageLabel: "Valoda",
    theme: { toDark: "Pārslēgt uz tumšo režīmu", toLight: "Pārslēgt uz gaišo režīmu" },
  },

  ru: {
    tagline: "Веб-разработка и digital-маркетинг",
    servicesLabel: "Услуги",
    services: {
      web: {
        title: "Веб-разработка",
        description: "Быстрые, доступные сайты и веб-приложения, созданные надолго.",
        story: "Один бит становится сайтом",
      },
      automation: {
        title: "Автоматизация процессов",
        description: "Автоматизации, которые связывают ваши инструменты и снимают с вас рутину.",
        story: "Настроил один раз — работает всегда",
      },
      seo: {
        title: "SEO",
        description: "Техническое и контентное SEO, которое приводит к вам нужных людей.",
        story: "Со второй страницы — на #1",
      },
      ads: {
        title: "Платная реклама",
        description: "Кампании, которые находят вашу аудиторию и измеряются выручкой.",
        story: "Точно в целевую аудиторию",
      },
      social: {
        title: "Социальные сети",
        description: "Контент и сообщество, которыми хочется делиться.",
        story: "Один пост — бесконечный охват",
      },
      brand: {
        title: "Брендинг и дизайн",
        description: "Айдентика и интерфейсы, которые узнают с первого взгляда.",
        story: "Хаос становится айдентикой",
      },
    },
    closing: {
      title: "Запустим поток.",
      text: "Расскажите о своём проекте. Мы ответим в течение одного рабочего дня.",
      cta: "Начать проект",
      note: "Часть дохода от каждого проекта идёт на благотворительность.",
    },
    languageLabel: "Язык",
    theme: { toDark: "Включить тёмную тему", toLight: "Включить светлую тему" },
  },
};

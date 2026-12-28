/**
 * ============================================================
 *  HOMELY — ЕДИНЫЙ ФАЙЛ КОНФИГУРАЦИИ САЙТА
 * ============================================================
 *  Здесь и только здесь редактируются:
 *  название компании, контакты, цены, пакеты, услуги,
 *  FAQ, отзывы, автоматизации, бренды, соцсети, SEO.
 *
 *  HTML-страницы генерируются из этого файла скриптом
 *  tools/build-site.js (запуск: node tools/build-site.js).
 *  После правки этого файла — перезапустите сборку.
 *
 *  Инструкция по редактированию — см. README.md
 * ============================================================
 */

const CONFIG = {

  // ---------------------------------------------------------
  // 1. КОМПАНИЯ
  // ---------------------------------------------------------
  company: {
    name: "Homely",
    legalNote: "Homely Smart Systems d.o.o.",
    founded: 2026,
    tagline: {
      ru: "Интеграция умного дома и видеонаблюдения — локально",
      en: "Smart home & CCTV integration, done locally",
      sr: "Integracija pametnog doma i video nadzora, lokalno"
    },
    heroTitle: {
      ru: "Ваш дом, тихо автоматизированный",
      en: "Your home, quietly automated",
      sr: "Vaš dom, tiho automatizovan"
    },
    heroSubtitle: {
      ru: "Проектируем, устанавливаем и обслуживаем локальные системы умного дома и видеонаблюдения для домов и бизнеса по всей Сербии — на открытых стандартах вроде Home Assistant, без привязки к облаку одного производителя.",
      en: "We design, install and support local, privacy-respecting smart home and CCTV systems for homes and businesses across Serbia — built on open standards like Home Assistant, not locked to one manufacturer's cloud.",
      sr: "Projektujemo, instaliramo i održavamo lokalne sisteme pametnog doma i video nadzora za domove i firme širom Srbije — zasnovane na otvorenim standardima poput Home Assistant-a, bez zavisnosti od tuđeg oblaka."
    },
    // Три факта под заголовком на главной
    heroFacts: [
      { title: "Home Assistant", text: { ru: "Мозг — автоматизация и управление", en: "The brain — automation & control", sr: "Mozak — automatizacija i upravljanje" } },
      { title: "Zigbee", text: { ru: "Нервная система — датчики и устройства", en: "The nervous system — sensors & devices", sr: "Nervni sistem — senzori i uređaji" } },
      { title: "Frigate", text: { ru: "Глаза — умная защита", en: "The eyes — intelligent security", sr: "Oči — pametna zaštita" } }
    ]
  },

  // ---------------------------------------------------------
  // 2. КОНТАКТЫ (placeholder — впишите свои)
  // ---------------------------------------------------------
  contact: {
    telegram: "https://t.me/smarthome_soul", // канал; из него можно перейти в чат обсуждения
    email: "nikvladimirovich2@gmail.com",
    addressLine: {
      ru: "Ниш, Сербия",
      en: "Niš, Serbia",
      sr: "Niš, Srbija"
    },
    addressFull: {
      ru: "Ниш, Сербия",
      en: "Niš, Serbia",
      sr: "Niš, Srbija"
    },
    workingHours: {
      ru: "Пн–Сб, 09:00–19:00",
      en: "Mon–Sat, 09:00–19:00",
      sr: "Pon–Sub, 09:00–19:00"
    },
    mapEmbedSrc: "https://www.google.com/maps?q=Ni%C5%A1,+Serbia&output=embed" // карта Ниша; можно заменить на точный адрес
  },

  // ---------------------------------------------------------
  // 3. СОЦСЕТИ И МЕССЕНДЖЕРЫ
  // ---------------------------------------------------------
  social: {
    instagram: "https://www.instagram.com/engineersmarthome?exln=YjV6dHF2bTl1ZHJ0",
    facebook: "https://fb.me/g/kBNzn8M65/JlnvYZSd?ref=share", // ссылка на группу
    telegram: "https://t.me/smarthome_soul",
    youtube: "" // канала пока нет — иконка отображается серой и неактивной
  },

  // ---------------------------------------------------------
  // 4. SEO / OPEN GRAPH ПО СТРАНИЦАМ
  // ---------------------------------------------------------
  seo: {
    siteUrl: "https://homely-smart.netlify.app",
    ogImage: "assets/img/og-cover.svg",
    // Подтверждение владения сайтом в Google Search Console
    googleSiteVerification: "7iob2t19lpfKmrOElSlKmvdwsWTPRnaEz8b1yM8SKlc",
    // Тексты <title> и description для основных страниц.
    // Для страниц услуг и страницы Ниша — см. assets/js/pages-content.js
    pages: {
      index: {
        title: { ru: "Умный дом и видеонаблюдение в Нише и Сербии | Homely", en: "Smart Home & CCTV Installation in Niš, Serbia | Homely", sr: "Pametna kuća i video nadzor u Nišu i Srbiji | Homely" },
        description: {
          ru: "Установка умного дома и видеонаблюдения в Нише и по всей Сербии: умное освещение, камеры, отопление и замки на базе Home Assistant. Работает без интернета, без обязательных подписок.",
          en: "Smart home and CCTV installation in Niš and across Serbia: smart lighting, cameras, heating and locks built on Home Assistant. Works without the internet, no forced subscriptions.",
          sr: "Instalacija pametne kuće i video nadzora u Nišu i Srbiji: pametno osvetljenje, kamere, grejanje i brave na Home Assistant-u. Radi i bez interneta, bez obaveznih pretplata."
        }
      },
      services: {
        title: { ru: "Услуги по умному дому и видеонаблюдению | Homely", en: "Smart home & CCTV services | Homely", sr: "Usluge pametne kuće i video nadzora | Homely" },
        description: {
          ru: "От освещения и климата до контроля доступа и видеонаблюдения — узнайте, какие услуги по умному дому и безопасности Homely проектирует и устанавливает в Нише и Сербии.",
          en: "From lighting and climate to access control and CCTV — explore the smart home and surveillance services Homely designs and installs in Niš and Serbia.",
          sr: "Od osvetljenja i grejanja do kontrole pristupa i video nadzora — pogledajte usluge pametne kuće koje Homely projektuje i ugrađuje u Nišu i Srbiji."
        }
      },
      pricing: {
        title: { ru: "Цены на умный дом и видеонаблюдение — пакеты и прайс-лист | Homely", en: "Smart home & CCTV prices — packages and price list | Homely", sr: "Cene pametne kuće i video nadzora — paketi i cenovnik | Homely" },
        description: {
          ru: "Прозрачные пакеты и подробный прайс-лист на автоматизацию дома и установку видеонаблюдения в Сербии.",
          en: "Transparent packages and a detailed price list for smart home automation and CCTV installation in Serbia.",
          sr: "Koliko košta pametna kuća? Transparentni paketi i detaljan cenovnik za automatizaciju doma i ugradnju video nadzora u Srbiji."
        }
      },
      automations: {
        title: { ru: "Примеры автоматизации умного дома (Home Assistant) | Homely", en: "Smart home automation examples (Home Assistant) | Homely", sr: "Primeri automatizacije pametne kuće (Home Assistant) | Homely" },
        description: {
          ru: "Реальные сценарии автоматизации на Home Assistant: свет по движению, защита от протечек, режим отъезда и многое другое.",
          en: "Real automation scenarios we build on Home Assistant: motion-triggered lighting, leak protection, vacation mode, and more.",
          sr: "Stvarni scenariji automatizacije pametne kuće koje gradimo na Home Assistant-u: osvetljenje na pokret, zaštita od curenja, režim odsustva i drugo."
        }
      },
      contacts: {
        title: { ru: "Контакты — бесплатная консультация по умному дому | Homely", en: "Contact — free smart home consultation | Homely", sr: "Kontakt — besplatna konsultacija za pametnu kuću | Homely" },
        description: {
          ru: "Свяжитесь с Homely в Нише, чтобы получить бесплатную консультацию по умному дому или установке видеонаблюдения.",
          en: "Get in touch with Homely in Niš for a free consultation on smart home or CCTV installation.",
          sr: "Kontaktirajte Homely iz Niša za besplatnu konsultaciju o pametnoj kući ili ugradnji video nadzora."
        }
      },
      faq: {
        title: { ru: "Вопросы и ответы об умном доме и видеонаблюдении | Homely", en: "Smart home & CCTV FAQ | Homely", sr: "Česta pitanja o pametnoj kući i video nadzoru | Homely" },
        description: {
          ru: "Ответы на частые вопросы об автоматизации умного дома и установке видеонаблюдения от Homely.",
          en: "Answers to common questions about smart home automation and CCTV installation with Homely.",
          sr: "Odgovori na česta pitanja o pametnoj kući, automatizaciji i ugradnji video nadzora."
        }
      }
    }
  },

  // ---------------------------------------------------------
  // 5. УСЛУГИ
  // ---------------------------------------------------------
  // id — ключ текста страницы в pages-content.js; slug — адрес страницы услуги
  services: [
    {
      id: "lighting",
      slug: { sr: "pametno-osvetljenje", ru: "umnoe-osveshchenie", en: "smart-lighting" },
      icon: "lightbulb",
      title: { ru: "Умное освещение", en: "Smart lighting", sr: "Pametno osvetljenje" },
      desc: {
        ru: "Сценарное освещение с датчиками движения для каждой комнаты, лестницы и уличной территории.",
        en: "Scene-based and motion-aware lighting for every room, staircase and exterior area.",
        sr: "Osvetljenje po scenama i pokretu za svaku prostoriju, stepenište i eksterijer."
      }
    },
    {
      id: "cctv",
      slug: { sr: "video-nadzor", ru: "videonablyudenie", en: "cctv-video-surveillance" },
      icon: "camera",
      title: { ru: "Видеонаблюдение", en: "CCTV & video surveillance", sr: "Video nadzor" },
      desc: {
        ru: "Системы камер с локальной записью, зонами движения, ночным видением и доступом с телефона.",
        en: "Local-recording camera systems with motion zones, night vision and mobile access.",
        sr: "Sistemi kamera sa lokalnim snimanjem, zonama detekcije, noćnim vidom i pristupom preko telefona."
      }
    },
    {
      id: "climate",
      slug: { sr: "pametno-grejanje-i-klima", ru: "umnoe-otoplenie-i-klimat", en: "smart-heating-climate-control" },
      icon: "thermometer",
      title: { ru: "Климат-контроль", en: "Climate control", sr: "Kontrola klime" },
      desc: {
        ru: "Автоматическое отопление, охлаждение и вентиляция по присутствию, погоде и расписанию.",
        en: "Automated heating, cooling and ventilation based on presence, weather and schedules.",
        sr: "Automatizovano grejanje, hlađenje i ventilacija na osnovu prisustva, vremena i rasporeda."
      }
    },
    {
      id: "access",
      slug: { sr: "kontrola-pristupa", ru: "kontrol-dostupa", en: "access-control" },
      icon: "lock",
      title: { ru: "Контроль доступа", en: "Access control", sr: "Kontrola pristupa" },
      desc: {
        ru: "Умные замки, видеодомофоны и автоматика ворот в единой системе.",
        en: "Smart locks, video intercoms and gate automation integrated into one system.",
        sr: "Pametne brave, video interfoni i automatizacija kapije integrisani u jedan sistem."
      }
    },
    {
      id: "network",
      slug: { sr: "mreza-i-wifi", ru: "set-i-wifi", en: "networking-wifi" },
      icon: "network",
      title: { ru: "Сеть и Wi-Fi", en: "Networking & Wi-Fi", sr: "Mreža i Wi-Fi" },
      desc: {
        ru: "Надёжные проводные и беспроводные сети, правильно рассчитанные под камеры и умные устройства.",
        en: "Reliable wired and wireless networks sized correctly for cameras and smart devices.",
        sr: "Pouzdane žične i bežične mreže dimenzionisane za kamere i pametne uređaje."
      }
    },
    {
      id: "homeassistant",
      slug: { sr: "home-assistant-instalacija", ru: "ustanovka-home-assistant", en: "home-assistant-installation" },
      icon: "shield",
      title: { ru: "Локальная автоматизация", en: "Local-first automation", sr: "Automatizacija bez oblaka" },
      desc: {
        ru: "Логика на базе Home Assistant, которая продолжает работать, даже если пропал интернет.",
        en: "Home Assistant-based logic that keeps working even if your internet goes down.",
        sr: "Logika zasnovana na Home Assistant-u koja radi i kada nestane interneta."
      }
    },
    {
      id: "leak",
      slug: { sr: "zastita-od-curenja-vode", ru: "zashchita-ot-protechek", en: "water-leak-protection" },
      icon: "droplet",
      title: { ru: "Защита от протечек и затопления", en: "Leak & flood protection", sr: "Zaštita od curenja vode" },
      desc: {
        ru: "Датчики воды с автоматическим перекрытием для кухонь, ванных и котельных.",
        en: "Water sensors with automatic shut-off valves for kitchens, bathrooms and boiler rooms.",
        sr: "Senzori vode sa automatskim ventilima za kuhinje, kupatila i kotlarnice."
      }
    },
    {
      id: "support",
      slug: { sr: "odrzavanje-i-podrska", ru: "obsluzhivanie-i-podderzhka", en: "maintenance-support" },
      icon: "wrench",
      title: { ru: "Обслуживание и поддержка", en: "Maintenance & support", sr: "Održavanje i podrška" },
      desc: {
        ru: "Постоянный мониторинг, обновление прошивок и приоритетная поддержка после установки.",
        en: "Ongoing monitoring, firmware updates and priority support after installation.",
        sr: "Kontinuirano praćenje, ažuriranje softvera i prioritetna podrška nakon instalacije."
      }
    }
  ],

  // ---------------------------------------------------------
  // 6. ПАКЕТЫ (PRICING PACKAGES)
  // ---------------------------------------------------------
  packages: [
    {
      id: "starter",
      name: { ru: "Starter", en: "Starter", sr: "Starter" },
      price: 490,
      currency: "€",
      period: { ru: "единоразово", en: "one-time", sr: "jednokratno" },
      highlighted: false,
      description: {
        ru: "Первый шаг к умному дому — освещение и одна точка входа.",
        en: "A first step into a smarter home — lighting and one entry point covered.",
        sr: "Prvi korak ka pametnijem domu — osvetljenje i jedna ulazna tačka."
      },
      features: {
        ru: [
          "До 6 точек умного освещения",
          "1 датчик движения",
          "1 группа умных розеток",
          "Настройка Home Assistant и мобильное приложение",
          "Базовые автоматизации (до 3 сценариев)",
          "2 недели бесплатного устранения неполадок после установки"
        ],
        en: [
          "Up to 6 smart lighting points",
          "1 motion sensor",
          "1 smart plug group",
          "Home Assistant setup & mobile app",
          "Basic automations (up to 3 scenarios)",
          "2 weeks of free fixes after installation"
        ],
        sr: [
          "Do 6 tačaka pametnog osvetljenja",
          "1 senzor pokreta",
          "1 grupa pametnih utičnica",
          "Podešavanje Home Assistant-a i mobilne aplikacije",
          "Osnovne automatizacije (do 3 scenarija)",
          "2 nedelje besplatnog otklanjanja kvarova posle instalacije"
        ]
      }
    },
    {
      id: "home",
      name: { ru: "Home", en: "Home", sr: "Home" },
      price: 1290,
      currency: "€",
      period: { ru: "единоразово", en: "one-time", sr: "jednokratno" },
      highlighted: true,
      description: {
        ru: "Наш самый популярный пакет — автоматизация всего дома с видеонаблюдением.",
        en: "Our most popular package — whole-home automation with CCTV included.",
        sr: "Naš najtraženiji paket — automatizacija celog doma sa video nadzorom."
      },
      features: {
        ru: [
          "Всё из пакета Starter",
          "До 4 камер с локальной записью",
          "Автоматизация климата (до 3 зон)",
          "Датчик протечки на кухне и в ванной",
          "До 10 индивидуальных сценариев автоматизации",
          "1 год удалённого мониторинга и поддержки"
        ],
        en: [
          "Everything in Starter",
          "Up to 4 CCTV cameras with local recording",
          "Climate automation (up to 3 zones)",
          "Leak sensor in kitchen & bathroom",
          "Up to 10 custom automation scenarios",
          "1 year of remote monitoring & support"
        ],
        sr: [
          "Sve iz Starter paketa",
          "Do 4 kamere sa lokalnim snimanjem",
          "Automatizacija klime (do 3 zone)",
          "Senzor curenja u kuhinji i kupatilu",
          "Do 10 prilagođenih scenarija automatizacije",
          "1 godina daljinskog nadzora i podrške"
        ]
      }
    },
    {
      id: "premium",
      name: { ru: "Premium", en: "Premium", sr: "Premium" },
      price: 2690,
      currency: "€",
      period: { ru: "единоразово", en: "one-time", sr: "jednokratno" },
      highlighted: false,
      description: {
        ru: "Покрытие всего объекта — контроль доступа, до 8 камер и неограниченное число сценариев.",
        en: "Full-property coverage — access control, up to 8 cameras and unlimited scenarios.",
        sr: "Potpuna pokrivenost objekta — kontrola pristupa, do 8 kamera i neograničeni scenariji."
      },
      features: {
        ru: [
          "Всё из пакета Home",
          "До 8 камер + видеодомофон",
          "Умные замки и автоматика ворот",
          "Неограниченное число индивидуальных сценариев",
          "Выделенный локальный сервер (без сторонних облаков)",
          "2 года удалённого мониторинга и поддержки"
        ],
        en: [
          "Everything in Home",
          "Up to 8 CCTV cameras + video intercom",
          "Smart locks & gate automation",
          "Unlimited custom automation scenarios",
          "Dedicated local server (no third-party cloud)",
          "2 years of remote monitoring & support"
        ],
        sr: [
          "Sve iz Home paketa",
          "Do 8 kamera + video interfon",
          "Pametne brave i automatizacija kapije",
          "Neograničen broj prilagođenih scenarija",
          "Namenski lokalni server (bez tuđeg oblaka)",
          "2 godine daljinskog nadzora i podrške"
        ]
      }
    }
  ],

  // ---------------------------------------------------------
  // 7. ПОЛНЫЙ ПРАЙС (по категориям)
  // ---------------------------------------------------------
  // id позиции используется на страницах услуг (блок «Okvirne cene»)
  // и в текстах как {{price:id}} — так цена в тексте всегда совпадает с прайсом.
  priceList: [
    {
      category: { ru: "Освещение", en: "Lighting", sr: "Osvetljenje" },
      items: [
        { id: "light-point", name: { ru: "Точка умного освещения (выключатель/лампа)", en: "Smart light point (per switch/bulb)", sr: "Pametna tačka osvetljenja (prekidač/sijalica)" }, price: "35–60", currency: "€" },
        { id: "motion-sensor", name: { ru: "Датчик движения", en: "Motion sensor", sr: "Senzor pokreta" }, price: "25–45", currency: "€" },
        { id: "scene-panel", name: { ru: "Контроллер сцен / умная настенная панель", en: "Scene controller / smart wall panel", sr: "Kontroler scena / pametni panel" }, price: "60–120", currency: "€" }
      ]
    },
    {
      category: { ru: "Видеонаблюдение", en: "CCTV & video surveillance", sr: "Video nadzor" },
      items: [
        { id: "cam-indoor", name: { ru: "Внутренняя камера, с установкой", en: "Indoor camera, installed", sr: "Unutrašnja kamera, instalirana" }, price: "70–110", currency: "€" },
        { id: "cam-outdoor", name: { ru: "Уличная камера (IP66), с установкой", en: "Outdoor camera (IP66), installed", sr: "Spoljna kamera (IP66), instalirana" }, price: "110–180", currency: "€" },
        { id: "nvr", name: { ru: "Настройка локального NVR / хранилища", en: "Local NVR / storage setup", sr: "Lokalni NVR / podešavanje skladišta" }, price: "150–300", currency: "€" }
      ]
    },
    {
      category: { ru: "Климат и датчики", en: "Climate & sensors", sr: "Klima i senzori" },
      items: [
        { id: "thermostat", name: { ru: "Умный термостат / термоголовка", en: "Smart thermostat / TRV", sr: "Pametni termostat / TRV ventil" }, price: "60–100", currency: "€" },
        { id: "temp-sensor", name: { ru: "Датчик температуры и влажности", en: "Temperature & humidity sensor", sr: "Senzor temperature i vlažnosti" }, price: "20–35", currency: "€" },
        { id: "leak-valve", name: { ru: "Датчик протечки + кран с автоперекрытием", en: "Water leak sensor + shut-off valve", sr: "Senzor curenja + zaporni ventil" }, price: "90–160", currency: "€" }
      ]
    },
    {
      category: { ru: "Доступ и сеть", en: "Access & network", sr: "Pristup i mreža" },
      items: [
        { id: "smart-lock", name: { ru: "Умный замок, с установкой", en: "Smart lock, installed", sr: "Pametna brava, instalirana" }, price: "150–260", currency: "€" },
        { id: "intercom", name: { ru: "Видеодомофон", en: "Video intercom", sr: "Video interfon" }, price: "180–320", currency: "€" },
        { id: "network-ap", name: { ru: "Настройка сети (за точку доступа)", en: "Network setup (per access point)", sr: "Podešavanje mreže (po pristupnoj tački)" }, price: "50–90", currency: "€" }
      ]
    },
    {
      category: { ru: "Программное обеспечение и поддержка", en: "Software & support", sr: "Softver i podrška" },
      items: [
        { id: "ha-base", name: { ru: "Базовая настройка Home Assistant", en: "Home Assistant base configuration", sr: "Osnovna konfiguracija Home Assistant-a" }, price: "150", currency: "€" },
        { id: "automation", name: { ru: "Индивидуальный сценарий автоматизации", en: "Custom automation scenario", sr: "Prilagođeni scenario automatizacije" }, price: "20–40", currency: "€" },
        { id: "monitoring", name: { ru: "Ежемесячный удалённый мониторинг", en: "Monthly remote monitoring", sr: "Mesečni daljinski nadzor" }, price: "15", currency: "€" },
        { id: "monitoring-plus", name: { ru: "Расширенная техподдержка, в месяц: мониторинг, ответ в течение рабочего дня, до 1 часа удалённых изменений", en: "Extended technical support, monthly: monitoring, reply within one business day, up to 1 hour of remote changes", sr: "Proširena tehnička podrška, mesečno: nadzor, odgovor u roku od jednog radnog dana, do 1 sat izmena na daljinu" }, price: "35", currency: "€" }
      ]
    }
  ],

  // ---------------------------------------------------------
  // 8. ПРИМЕРЫ АВТОМАТИЗАЦИЙ (для схем)
  // ---------------------------------------------------------
  automations: [
    {
      id: "motion-light-camera",
      title: { ru: "Движение → Свет → Камера → Уведомление", en: "Motion → Light → Camera → Notification", sr: "Pokret → Svetlo → Kamera → Obaveštenje" },
      description: {
        ru: "Ночью движение у входа включает свет на крыльце, запускает запись на ближайшей камере и отправляет push-уведомление на ваш телефон.",
        en: "At night, motion near the entrance turns on the porch light, starts recording on the nearest camera, and sends a push notification to your phone.",
        sr: "Noću, pokret kod ulaza pali svetlo na tremu, pokreće snimanje na najbližoj kameri i šalje push obaveštenje na telefon."
      },
      steps: [
        { icon: "motion", label: { ru: "Обнаружено движение", en: "Motion detected", sr: "Detektovan pokret" } },
        { icon: "lightbulb", label: { ru: "Свет на крыльце включён", en: "Porch light on", sr: "Svetlo na tremu" } },
        { icon: "camera", label: { ru: "Камера пишет", en: "Camera records", sr: "Kamera snima" } },
        { icon: "bell", label: { ru: "Push-уведомление", en: "Push notification", sr: "Push obaveštenje" } }
      ]
    },
    {
      id: "door-light-notification",
      title: { ru: "Дверь → Свет → Уведомление", en: "Door → Light → Notification", sr: "Vrata → Svetlo → Obaveštenje" },
      description: {
        ru: "Открытие входной двери в тёмное время суток автоматически включает свет в прихожей и сообщает вам, что дверь открыли в ваше отсутствие.",
        en: "Opening the front door after dark turns on the hallway light automatically and lets you know the door was opened while you were away.",
        sr: "Otvaranje ulaznih vrata nakon mraka automatski pali svetlo u hodniku i javlja vam da su vrata otvorena dok ste odsutni."
      },
      steps: [
        { icon: "door", label: { ru: "Дверь открыта", en: "Door opened", sr: "Vrata otvorena" } },
        { icon: "lightbulb", label: { ru: "Свет в прихожей включён", en: "Hallway light on", sr: "Svetlo u hodniku" } },
        { icon: "bell", label: { ru: "Уведомление отправлено", en: "Notification sent", sr: "Obaveštenje poslato" } }
      ]
    },
    {
      id: "smoke-alarm-camera",
      title: { ru: "Дым → Сирена → Камера", en: "Smoke → Alarm → Camera", sr: "Dim → Alarm → Kamera" },
      description: {
        ru: "Датчик дыма мгновенно включает сирену, переводит ближайшие камеры в непрерывную запись и обзванивает список экстренных контактов.",
        en: "A smoke sensor immediately triggers the siren, switches nearby cameras to continuous recording, and calls the emergency contact list.",
        sr: "Senzor dima odmah aktivira sirenu, prebacuje obližnje kamere na neprekidno snimanje i poziva listu kontakata za hitne slučajeve."
      },
      steps: [
        { icon: "flame", label: { ru: "Обнаружен дым", en: "Smoke detected", sr: "Detektovan dim" } },
        { icon: "alarm", label: { ru: "Сирена включена", en: "Siren triggered", sr: "Aktivirana sirena" } },
        { icon: "camera", label: { ru: "Камеры пишут", en: "Cameras record", sr: "Kamere snimaju" } }
      ]
    },
    {
      id: "temperature-ac",
      title: { ru: "Температура → Кондиционер / вентилятор", en: "Temperature → AC / Fan", sr: "Temperatura → Klima / Ventilator" },
      description: {
        ru: "Когда температура в комнате выходит за комфортный порог, кондиционер или вентилятор включается автоматически и выключается при достижении заданной температуры.",
        en: "When a room crosses a comfort threshold, the AC or fan switches on automatically and stops once the target temperature is reached.",
        sr: "Kada prostorija pređe prag komfora, klima ili ventilator se automatski uključuju i gase kada se dostigne željena temperatura."
      },
      steps: [
        { icon: "thermometer", label: { ru: "Порог температуры достигнут", en: "Temp. threshold hit", sr: "Dostignut prag temp." } },
        { icon: "fan", label: { ru: "Кондиционер / вентилятор включён", en: "AC / fan turns on", sr: "Klima / ventilator uključeni" } },
        { icon: "check", label: { ru: "Цель достигнута, выключено", en: "Target reached, off", sr: "Cilj dostignut, isključeno" } }
      ]
    },
    {
      id: "vacation-mode",
      title: { ru: "Режим отъезда", en: "Vacation Mode", sr: "Režim odsustva" },
      description: {
        ru: "Когда все уезжают надолго, дом ставится на охрану: свет имитирует присутствие в случайные интервалы, климат переходит в экономичный режим, а камеры — в режим высокой чувствительности.",
        en: "When everyone leaves for an extended trip, the house arms itself: lights simulate presence at random intervals, climate drops to eco mode, and cameras switch to high-sensitivity recording.",
        sr: "Kada svi odu na duži put, kuća se sama aktivira: svetla simuliraju prisustvo u nasumičnim intervalima, klima prelazi u eko režim, a kamere prelaze na snimanje visoke osetljivosti."
      },
      steps: [
        { icon: "suitcase", label: { ru: "Режим отъезда включён", en: "Vacation mode on", sr: "Uključen režim odsustva" } },
        { icon: "lightbulb", label: { ru: "Имитация присутствия", en: "Simulated presence", sr: "Simulirano prisustvo" } },
        { icon: "thermometer", label: { ru: "Экономичный климат", en: "Eco climate", sr: "Eko klima" } },
        { icon: "camera", label: { ru: "Видеонаблюдение высокой чувствительности", en: "High-sensitivity CCTV", sr: "Osetljiviji video nadzor" } }
      ]
    }
  ],

  // ---------------------------------------------------------
  // 9. ПОДДЕРЖИВАЕМЫЕ БРЕНДЫ
  // ---------------------------------------------------------
  brands: [
    { name: "Home Assistant", category: { ru: "Платформа автоматизации", en: "Automation platform", sr: "Platforma automatizacije" } },
    { name: "Shelly", category: { ru: "Выключатели и датчики", en: "Switches & sensors", sr: "Prekidači i senzori" } },
    { name: "Aqara", category: { ru: "Датчики Zigbee", en: "Zigbee sensors", sr: "Zigbee senzori" } },
    { name: "Sonoff", category: { ru: "Реле и розетки", en: "Relays & plugs", sr: "Releji i utičnice" } },
    { name: "Hikvision", category: { ru: "Видеонаблюдение", en: "CCTV", sr: "Video nadzor" } },
    { name: "Dahua", category: { ru: "Видеонаблюдение", en: "CCTV", sr: "Video nadzor" } },
    { name: "Reolink", category: { ru: "Видеонаблюдение", en: "CCTV", sr: "Video nadzor" } },
    { name: "Ubiquiti", category: { ru: "Сеть", en: "Networking", sr: "Mreža" } },
    { name: "Xiaomi", category: { ru: "Датчики и устройства", en: "Sensors & devices", sr: "Senzori i uređaji" } },
    { name: "Zigbee2MQTT", category: { ru: "Мост устройств", en: "Device bridge", sr: "Most za uređaje" } }
  ],

  // ---------------------------------------------------------
  // 11. FAQ
  // ---------------------------------------------------------
  faq: [
    {
      q: { ru: "Нужен ли интернет, чтобы работали автоматизации?", en: "Do I need internet for my automations to work?", sr: "Da li mi je potreban internet da bi automatizacije radile?" },
      a: {
        ru: "Нет. Мы строим систему на Home Assistant, который работает локально в вашем доме, поэтому свет по движению, сигнализация и другие основные автоматизации продолжают работать даже без интернета. Интернет нужен только для удалённого доступа и уведомлений.",
        en: "No. We build on Home Assistant running locally in your home, so motion-activated lights, alarms and other core automations keep working even if your internet connection drops. Internet is only needed for remote access and notifications.",
        sr: "Ne. Gradimo sistem na Home Assistant-u koji radi lokalno u vašem domu, tako da svetla na pokret, alarmi i druge ključne automatizacije nastavljaju da rade i kada nestane interneta. Internet je potreban samo za daljinski pristup i obaveštenja."
      }
    },
    {
      q: { ru: "Будут ли мои данные отправляться в облако производителя?", en: "Will my data be sent to a manufacturer's cloud?", sr: "Da li se moji podaci šalju u oblak proizvođača?" },
      a: {
        ru: "По умолчанию нет. Мы отдаём приоритет устройствам с локальной работой и храним записи камер и логику автоматизации на оборудовании внутри вашего дома. Облачные функции включаются только по вашему желанию.",
        en: "By default, no. We prioritize local-first devices and keep camera footage and automation logic on hardware inside your home. Cloud features are only enabled if you specifically want them.",
        sr: "Podrazumevano ne. Prioritet dajemo uređajima koji rade lokalno i čuvamo snimke kamera i logiku automatizacije na hardveru unutar vašeg doma. Funkcije oblaka se uključuju samo ako to izričito želite."
      }
    },
    {
      q: { ru: "Можно ли добавить устройства позже?", en: "Can I add more devices later?", sr: "Mogu li kasnije dodati još uređaja?" },
      a: {
        ru: "Да. Любая система, которую мы устанавливаем, модульная: можно начать с пакета Starter и в любой момент добавить камеры, датчики или автоматизации без замены уже установленного оборудования.",
        en: "Yes. Every system we install is modular — you can start with a Starter package and add cameras, sensors or automations at any point without replacing existing hardware.",
        sr: "Da. Svaki sistem koji instaliramo je modularan — možete početi sa Starter paketom i u bilo kom trenutku dodati kamere, senzore ili automatizacije bez zamene postojeće opreme."
      }
    },
    {
      q: { ru: "Сколько занимает установка?", en: "How long does installation take?", sr: "Koliko traje instalacija?" },
      a: {
        ru: "Пакет Starter обычно устанавливается за 1 день. Пакеты Home и Premium — как правило, 2–4 дня в зависимости от размера объекта и необходимости прокладки новых кабелей.",
        en: "A Starter package typically takes 1 day. Home and Premium packages usually take 2–4 days depending on property size and whether new cabling is required.",
        sr: "Starter paket obično traje 1 dan. Home i Premium paketi obično traju 2–4 dana, u zavisnosti od veličine objekta i potrebe za novim kablovima."
      }
    },
    {
      q: { ru: "Есть ли поддержка после установки?", en: "Do you offer support after installation?", sr: "Da li nudite podršku nakon instalacije?" },
      a: {
        ru: "Да. Пакет Home включает 1 год удалённого мониторинга и поддержки, Premium — 2 года. В Starter поддержка не входит, только 2 недели бесплатного устранения неполадок после установки: если что-то сломается, исправим. Это не отменяет гарантию на оборудование и ваши права по закону. Пакет технической поддержки можно подключить отдельно: базовый или расширенный, по желанию.",
        en: "Yes. The Home package includes 1 year of remote monitoring and support, Premium 2 years. Starter includes no support, only 2 weeks of free fixes after installation: if something breaks, we fix it. This does not replace the equipment warranty or your statutory rights. A technical support plan, basic or extended, can be added separately if you want it.",
        sr: "Da. Paket Home uključuje 1 godinu daljinskog nadzora i podrške, Premium 2 godine. Starter ne uključuje podršku, samo 2 nedelje besplatnog otklanjanja kvarova posle instalacije: ako se nešto pokvari, popravićemo. To ne menja garanciju na opremu niti vaša zakonska prava. Paket tehničke podrške, osnovni ili prošireni, može se ugovoriti posebno, po želji."
      }
    },
    {
      q: { ru: "Можно ли управлять системой без смартфона?", en: "Can I control the system without a smartphone?", sr: "Mogu li da upravljam sistemom bez pametnog telefona?" },
      a: {
        ru: "Да. Настенные панели, обычные выключатели и голосовые ассистенты можно настроить вместе с мобильным приложением или вместо него.",
        en: "Yes. Wall-mounted panels, physical switches and voice assistants can all be configured alongside or instead of the mobile app.",
        sr: "Da. Zidni paneli, fizički prekidači i glasovni asistenti mogu se podesiti uz mobilnu aplikaciju ili umesto nje."
      }
    }
  ]

};

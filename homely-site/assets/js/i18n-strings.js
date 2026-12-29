/**
 * UI_STRINGS — статичные тексты интерфейса (не данные из CONFIG):
 * навигация, заголовки секций, кнопки, подвал.
 * Подставляются в HTML при сборке скриптом tools/build-site.js.
 */
const UI_STRINGS = {
  nav: {
    home: { ru: "Главная", en: "Home", sr: "Početna" },
    services: { ru: "Услуги", en: "Services", sr: "Usluge" },
    pricing: { ru: "Цены", en: "Pricing", sr: "Cenovnik" },
    automations: { ru: "Автоматизации", en: "Automations", sr: "Automatizacija" },
    faq: { ru: "Вопросы и ответы", en: "FAQ", sr: "Pitanja" },
    contacts: { ru: "Контакты", en: "Contact", sr: "Kontakt" },
    ctaBtn: { ru: "Получить расчёт", en: "Get a quote", sr: "Zatražite ponudu" }
  },
  hero: {
    eyebrow: { ru: "Локальная интеграция умного дома", en: "Local smart home integration", sr: "Lokalna integracija pametnog doma" },
    ctaPrimary: { ru: "Получить бесплатную консультацию", en: "Get a free consultation", sr: "Besplatna konsultacija" },
    ctaSecondary: { ru: "Посмотреть примеры автоматизации", en: "See automation examples", sr: "Pogledajte primere" },
    flowTitle: { ru: "Автоматизация в работе", en: "Live automation", sr: "Automatizacija uživo" },
    flowStatus: { ru: "Работает локально", en: "Running locally", sr: "Radi lokalno" },
    flowLive: { ru: "только что", en: "just now", sr: "upravo sada" }
  },
  brandStrip: {
    label: { ru: "Работаем с оборудованием, которому вы доверяете", en: "Works with the hardware you already trust", sr: "Radi sa hardverom kom već verujete" }
  },
  audience: {
    title: { ru: "Для дома и для бизнеса разные задачи", en: "Homes and businesses need different things", sr: "Dom i firma imaju različite potrebe" },
    homeTitle: { ru: "Квартиры и дома: безопасность и комфорт", en: "Apartments and houses: security and comfort", sr: "Stanovi i kuće: bezbednost i komfor" },
    homeItems: {
      ru: ["Камеры и датчики с уведомлениями на телефон", "Раннее предупреждение о протечке и дыме", "Свет и климат по вашим сценариям"],
      en: ["Cameras and sensors with phone alerts", "Early warning of leaks and smoke", "Lighting and climate that follow your routine"],
      sr: ["Kamere i senzori sa obaveštenjima na telefon", "Rano upozorenje na curenje vode i dim", "Svetlo i klima po vašim navikama"]
    },
    bizTitle: { ru: "Склады, рестораны, офисы: экономия электроэнергии", en: "Warehouses, restaurants, offices: lower electricity use", sr: "Magacini, restorani, kancelarije: ušteda struje" },
    bizItems: {
      ru: ["Свет, отопление и вентиляция по часам работы и присутствию", "Учёт расхода по зонам: видно, что потребляет больше всего", "Оповещение, если оборудование осталось включённым после смены"],
      en: ["Lighting, heating and ventilation follow opening hours and presence", "Consumption metering by zone shows what uses the most", "An alert if equipment is left on after closing"],
      sr: ["Svetlo, grejanje i ventilacija prema radnom vremenu i prisustvu", "Merenje potrošnje po zonama pokazuje šta najviše troši", "Obaveštenje ako uređaji ostanu uključeni posle radnog vremena"]
    }
  },
  supportTeaser: {
    title: { ru: "Боитесь остаться один на один с системой без облака?", en: "Worried about being on your own without a cloud service?", sr: "Brinete da ćete bez clouda ostati sami sa sistemom?" },
    text: {
      ru: "Локальная система не значит «разбирайтесь сами». При необходимости подключаем пакет технической поддержки: следим за системой удалённо, устанавливаем обновления, проверяем резервные копии и помогаем, если что-то перестало работать. Поддержка не обязательна: система работает и без неё.",
      en: "Local doesn't mean you're on your own. If you need it, we offer a technical support plan: we monitor the system remotely, install updates, check backups and help when something stops working. Support is optional: the system runs without it.",
      sr: "Lokalni sistem ne znači da se snalazite sami. Po potrebi nudimo paket tehničke podrške: pratimo sistem na daljinu, instaliramo ažuriranja, proveravamo rezervne kopije i pomažemo kada nešto prestane da radi. Podrška nije obavezna: sistem radi i bez nje."
    },
    btn: { ru: "О поддержке", en: "About support", sr: "O podršci" }
  },
  services: {
    eyebrow: { ru: "Чем мы занимаемся", en: "What we do", sr: "Šta radimo" },
    title: { ru: "Всё, что нужно вашему дому, — в одной системе", en: "Everything your home needs, one system", sr: "Sve što vašem domu treba, jedan sistem" },
    lead: { ru: "Мы проектируем каждую систему под ваш объект, затем устанавливаем, настраиваем и сопровождаем её — никаких типовых шаблонов.", en: "We design each system around your property, then install, configure and support it — no generic templates.", sr: "Svaki sistem projektujemo prema vašem objektu, zatim ga instaliramo, podešavamo i održavamo — bez generičkih šablona." }
  },
  why: {
    eyebrow: { ru: "Почему локально", en: "Why local", sr: "Zašto lokalno" },
    title: { ru: "Почему стоит выбрать локальную открытую систему", en: "Why choose a local, open system", sr: "Zašto izabrati lokalan, otvoren sistem" },
    item1Title: { ru: "Работает без интернета", en: "Works without internet", sr: "Radi bez interneta" },
    item1Text: { ru: "Основные автоматизации работают на локальном Home Assistant в вашем доме — без зависимости от серверов производителя.", en: "Core automations run on a local Home Assistant instance in your home — no dependency on a manufacturer's servers.", sr: "Ključne automatizacije rade na lokalnoj Home Assistant instanci u vašem domu — bez zavisnosti od servera proizvođača." },
    item2Title: { ru: "Ваши данные остаются у вас", en: "Your data stays home", sr: "Vaši podaci ostaju kod vas" },
    item2Text: { ru: "Записи камер и логика автоматизации по умолчанию хранятся на вашем собственном оборудовании.", en: "Camera footage and automation logic are stored on your own hardware by default.", sr: "Snimci kamera i logika automatizacije podrazumevano se čuvaju na vašem sopstvenom hardveru." },
    item3Title: { ru: "Никаких навязанных подписок", en: "No forced subscriptions", sr: "Bez prisilnih pretplata" },
    item3Text: { ru: "Выбирайте устройства любого поддерживаемого бренда — вы не привязаны к приложению или тарифу одного производителя.", en: "Pick devices from any supported brand — you're never locked into one manufacturer's app or plan.", sr: "Birate uređaje bilo kog podržanog brenda — nikada niste vezani za aplikaciju ili plan jednog proizvođača." },
    item4Title: { ru: "Растёт вместе с домом", en: "Grows with your home", sr: "Raste zajedno sa vašim domom" },
    item4Text: { ru: "Добавляйте комнаты, камеры или автоматизации в любое время — система создана, чтобы расширяться, а не заменяться.", en: "Add rooms, cameras or automations any time — the system was built to be extended, not replaced.", sr: "Dodajte sobe, kamere ili automatizacije bilo kada — sistem je napravljen da se proširuje, a ne menja." }
  },
  automationsHome: {
    eyebrow: { ru: "В действии", en: "In action", sr: "U akciji" },
    title: { ru: "Несколько автоматизаций, которые мы делаем чаще всего", en: "A few automations we build often", sr: "Nekoliko automatizacija koje često gradimo" },
    lead: { ru: "Реальные цепочки логики из реальных установок — полный список на странице «Автоматизации».", en: "Real logic chains from real installs — see the full list on the Automations page.", sr: "Stvarni lanci logike iz stvarnih instalacija — pun spisak pogledajte na stranici Automatizacija." },
    cta: { ru: "Посмотреть все примеры автоматизации", en: "See all automation examples", sr: "Pogledajte sve primere automatizacije" }
  },
  social: {
    soon: { ru: "Скоро", en: "Coming soon", sr: "Uskoro" }
  },
  pricingHome: {
    eyebrow: { ru: "Цены", en: "Pricing", sr: "Cene" },
    title: { ru: "Понятные пакеты", en: "Straightforward packages", sr: "Jasni paketi" },
    lead: { ru: "Пакеты для типовых объектов с ценой «от» — итоговая стоимость зависит от выбранных устройств — а также полный прайс-лист для индивидуальных решений.", en: "Packages for common properties with a starting price — the final cost depends on the devices you choose — plus a full price list for custom builds.", sr: "Paketi za tipične objekte sa početnom cenom — konačna cena zavisi od izabranih uređaja — plus pun cenovnik za prilagođena rešenja." },
    from: { ru: "от", en: "from", sr: "od" },
    popular: { ru: "Самый популярный", en: "Most popular", sr: "Najpopularniji" },
    cta: { ru: "Выбрать пакет", en: "Choose package", sr: "Izaberite paket" }
  },
  ctaBand: {
    title: { ru: "Готовы к более тихому и умному дому?", en: "Ready for a quieter, smarter home?", sr: "Spremni za tiši, pametniji dom?" },
    lead: { ru: "Расскажите нам о вашем объекте — в течение 48 часов мы подготовим бесплатное предложение без обязательств.", en: "Tell us about your property and we'll put together a free, no-obligation proposal within 48 hours.", sr: "Recite nam o vašem objektu i pripremićemo besplatnu ponudu bez obaveze u roku od 48 sati." },
    ctaPrimary: { ru: "Запросить предложение", en: "Request a proposal", sr: "Zatražite ponudu" },
    ctaSecondary: { ru: "Написать на почту", en: "Email us directly", sr: "Pišite nam direktno na email" },
    ctaTelegram: { ru: "Написать в Telegram", en: "Message us on Telegram", sr: "Pišite nam na Telegram" }
  },
  follow: {
    title: { ru: "Следите за нашими проектами", en: "Follow our projects", sr: "Pratite naše projekte" },
    leadDefault: { ru: "Реальные установки, советы по Home Assistant и новости — присоединяйтесь к нам в соцсетях.", en: "Real installations, Home Assistant tips and updates — join us on social media.", sr: "Stvarne instalacije, saveti za Home Assistant i novosti — pratite nas na društvenim mrežama." },
    leadServices: { ru: "Смотрите свежие установки и задавайте вопросы об услугах в Instagram и Telegram.", en: "See recent installations and ask about any service on Instagram and Telegram.", sr: "Pogledajte nedavne instalacije i pitajte o bilo kojoj usluzi na Instagramu i Telegramu." },
    leadPricing: { ru: "Вопросы о ценах или устройствах? Спросите в нашем обсуждении в Telegram или посмотрите свежие установки в Instagram.", en: "Questions about prices or devices? Ask in our Telegram discussion or see recent installs on Instagram.", sr: "Pitanja o cenama ili uređajima? Pitajte u našoj Telegram diskusiji ili pogledajte nedavne instalacije na Instagramu." },
    leadAutomations: { ru: "Больше примеров автоматизации, демонстраций и разборов публикуем в Instagram и Telegram.", en: "More automation examples, demos and breakdowns are published on Instagram and Telegram.", sr: "Više primera automatizacije, demonstracija i analiza objavljujemo na Instagramu i Telegramu." },
    leadFaq: { ru: "Не нашли ответ? Спросите в нашем обсуждении в Telegram — оно открыто для всех.", en: "Didn't find your answer? Ask in our Telegram discussion — it's open to everyone.", sr: "Niste našli odgovor? Pitajte u našoj Telegram diskusiji — otvorena je za sve." },
    facebook: { ru: "Группа в Facebook", en: "Facebook group", sr: "Facebook grupa" }
  },
  servicesPage: {
    eyebrow: { ru: "Услуги", en: "Services", sr: "Usluge" },
    title: { ru: "Все уровни современного умного дома", en: "Every layer of a modern smart home", sr: "Svaki sloj savremenog pametnog doma" },
    lead: { ru: "От одного датчика движения до полностью интегрированного объекта — каждую услугу ниже можно заказать отдельно или объединить в одну систему.", en: "From a single motion sensor to a fully integrated property, each service below can stand alone or combine into one system.", sr: "Od jednog senzora pokreta do potpuno integrisanog objekta, svaka usluga ispod može stajati samostalno ili se kombinovati u jedan sistem." },
    processEyebrow: { ru: "Процесс", en: "Process", sr: "Proces" },
    processTitle: { ru: "Как проходит проект", en: "How a project runs", sr: "Kako izgleda projekat" },
    step1Title: { ru: "Бесплатный выезд на объект", en: "Free site visit", sr: "Besplatna poseta objektu" },
    step1Text: { ru: "Мы осматриваем объект, обсуждаем приоритеты и набрасываем систему, которая подходит под ваш образ жизни.", en: "We walk the property, discuss priorities and sketch a system that fits how you actually live.", sr: "Obilazimo objekat, razgovaramo o prioritetima i skiciramo sistem koji odgovara vašem načinu života." },
    step2Title: { ru: "Проект и расчёт", en: "Design & quote", sr: "Projekat i ponuda" },
    step2Text: { ru: "Вы получаете понятное предложение со списком устройств, ценами и сроками — без расплывчатых строк.", en: "You receive a clear proposal with device list, pricing and timeline — no vague line items.", sr: "Dobijate jasnu ponudu sa spiskom uređaja, cenama i rokovima — bez nejasnih stavki." },
    step3Title: { ru: "Установка", en: "Installation", sr: "Instalacija" },
    step3Text: { ru: "Аккуратная проводка, маркировка кабелей и работающая система, которую мы проверяем вместе с вами перед уходом.", en: "Clean cabling, labeled wiring, and a working system tested with you before we leave.", sr: "Uredno kabliranje, obeležena instalacija i sistem testiran zajedno sa vama pre nego što odemo." },
    step4Title: { ru: "Постоянная поддержка", en: "Ongoing support", sr: "Kontinuirana podrška" },
    step4Text: { ru: "Удалённый мониторинг, обновление прошивок и прямая связь с вашим монтажником.", en: "Remote monitoring, firmware updates and a direct line to your installer.", sr: "Daljinski nadzor, ažuriranje softvera i direktna linija sa vašim instalaterom." }
  },
  pricingPage: {
    eyebrow: { ru: "Цены", en: "Pricing", sr: "Cenovnik" },
    title: { ru: "Пакеты и полный прайс-лист", en: "Packages & full price list", sr: "Paketi i pun cenovnik" },
    lead: { ru: "Ниже приведены типичные диапазоны цен в Сербии; они зависят от размера объекта и выбора устройств. Окончательная цена всегда подтверждается после бесплатного выезда на объект.", en: "Prices below are typical ranges in Serbia and depend on property size and device selection. Final pricing is always confirmed after a free site visit.", sr: "Cene ispod su tipični rasponi u Srbiji i zavise od veličine objekta i izbora uređaja. Konačna cena se uvek potvrđuje nakon besplatne posete objektu." },
    priceListTitle: { ru: "Полный прайс-лист", en: "Full price list", sr: "Pun cenovnik" },
    priceListLead: { ru: "Собираете что-то индивидуальное? Вот сколько обычно стоят отдельные компоненты.", en: "Building something custom? Here's what individual components typically cost.", sr: "Gradite nešto prilagođeno? Evo koliko obično koštaju pojedinačne komponente." }
  },
  automationsPage: {
    eyebrow: { ru: "Примеры автоматизации", en: "Automation examples", sr: "Primeri automatizacije" },
    title: { ru: "Логика, которую мы встраиваем в реальные дома", en: "Logic we build into real homes", sr: "Logika koju ugrađujemo u prave domove" },
    lead: { ru: "Каждая схема ниже — упрощённая версия автоматизации, которая сегодня работает в системе, установленной Homely.", en: "Each diagram below is a simplified version of an automation running in a Homely-installed system today.", sr: "Svaki dijagram ispod je pojednostavljena verzija automatizacije koja danas radi u sistemu koji je instalirao Homely." }
  },
  faqPage: {
    eyebrow: { ru: "Вопросы и ответы", en: "FAQ", sr: "Česta pitanja" },
    title: { ru: "Частые вопросы", en: "Frequently asked questions", sr: "Često postavljana pitanja" },
    lead: { ru: "Не нашли ответ? Напишите нам — мы ответим в течение рабочего дня.", en: "Can't find your answer here? Reach out and we'll respond within a business day.", sr: "Ne pronalazite odgovor? Javite nam se i odgovorićemo u roku od jednog radnog dana." }
  },
  contacts: {
    eyebrow: { ru: "Контакты", en: "Contact", sr: "Kontakt" },
    title: { ru: "Поговорим о вашем объекте", en: "Let's talk about your property", sr: "Razgovarajmo o vašem objektu" },
    lead: { ru: "Заполните форму или свяжитесь с нами напрямую — первый шаг обычно это бесплатный выезд на объект без обязательств.", en: "Fill in the form or reach us directly — a free, no-obligation site visit is the usual first step.", sr: "Popunite formular ili nas kontaktirajte direktno — besplatna poseta objektu bez obaveze je uobičajen prvi korak." },
    emailLabel: { ru: "Эл. почта", en: "Email", sr: "Email" },
    addressLabel: { ru: "Адрес", en: "Address", sr: "Adresa" },
    hoursLabel: { ru: "Часы работы", en: "Working hours", sr: "Radno vreme" },
    telegramLabel: { ru: "Telegram", en: "Telegram", sr: "Telegram" },
    telegramAlt: { ru: "Или напишите нам в Telegram", en: "Or message us on Telegram", sr: "Ili nam pišite na Telegram" },
    formTitle: { ru: "Отправьте нам сообщение", en: "Send us a message", sr: "Pošaljite nam poruku" },
    nameLabel: { ru: "Имя и фамилия", en: "Full name", sr: "Ime i prezime" },
    emailFieldLabel: { ru: "Эл. почта", en: "Email", sr: "Email" },
    propertyLabel: { ru: "Тип объекта", en: "Property type", sr: "Tip objekta" },
    messageLabel: { ru: "Что вы ищете?", en: "What are you looking for?", sr: "Šta vam je potrebno?" },
    submitBtn: { ru: "Отправить сообщение", en: "Send message", sr: "Pošaljite poruku" },
    formNote: { ru: "При отправке откроется ваша почтовая программа с готовым письмом к нам — просто нажмите «Отправить».", en: "Sending opens your email app with a pre-filled message to us — just hit send there.", sr: "Slanje otvara vašu email aplikaciju sa unapred popunjenom porukom — samo je pošaljite." },
    formSuccess: { ru: "Открываем вашу почтовую программу. Если она не открылась, напишите нам на почту напрямую.", en: "Opening your email app now. If it didn't open, email us directly instead.", sr: "Otvaramo vašu email aplikaciju. Ako se nije otvorila, pišite nam direktno na email." }
  },
  footer: {
    about: { ru: "Локальная интеграция умного дома и видеонаблюдения для домов и бизнеса по всей Сербии на открытых платформах вроде Home Assistant.", en: "Local smart home and CCTV integration for homes and businesses across Serbia, built on open platforms like Home Assistant.", sr: "Lokalna integracija pametnog doma i video nadzora za domove i firme širom Srbije, zasnovana na otvorenim platformama poput Home Assistant-a." },
    company: { ru: "Компания", en: "Company", sr: "Kompanija" },
    resources: { ru: "Материалы", en: "Resources", sr: "Resursi" },
    getInTouch: { ru: "Связаться с нами", en: "Get in touch", sr: "Kontakt" },
    rights: { ru: "Все права защищены.", en: "All rights reserved.", sr: "Sva prava zadržana." }
  },
  disclaimer: {
    title: { ru: "Информация и цены предварительные", en: "Information and prices are preliminary", sr: "Informacije i cene su okvirne" },
    text: {
      ru: "Все данные и цены на сайте представлены для ознакомления и не являются окончательными. Окончательные данные и цены уточняйте через указанные контакты.",
      en: "All information and prices on this website are for reference only and are not final. Please contact us using the details provided to confirm final information and prices.",
      sr: "Svi podaci i cene na sajtu su informativnog karaktera i nisu konačni. Za konačne podatke i cene obratite nam se putem navedenih kontakata."
    },
    link: { ru: "Связаться с нами", en: "Contact us", sr: "Kontaktirajte nas" }
  },
  error404: {
    eyebrow: { ru: "404", en: "404", sr: "404" },
    title: { ru: "Эта страница ушла офлайн", en: "This page went offline", sr: "Ova stranica je van mreže" },
    lead: { ru: "Как датчик с севшей батарейкой — нужная вам страница не выходит на связь. Давайте вернём вас домой.", en: "Like a sensor with a flat battery — the page you're looking for isn't reporting in. Let's get you back home.", sr: "Kao senzor sa praznom baterijom — stranica koju tražite se ne javlja. Vratimo vas na početnu." },
    cta: { ru: "На главную", en: "Back to homepage", sr: "Nazad na početnu" },
    telegram: { ru: "Спросить в Telegram", en: "Ask us on Telegram", sr: "Pitajte nas na Telegramu" },
    english: { ru: "English version", en: "English version", sr: "English version" },
    russian: { ru: "Русская версия", en: "Русская версия", sr: "Русская версия" }
  },
  servicePage: {
    includesTitle: { ru: "Что входит", en: "What's included", sr: "Šta je uključeno" },
    pricesTitle: { ru: "Типичные цены", en: "Typical prices", sr: "Okvirne cene" },
    pricesLink: { ru: "Посмотреть полный прайс-лист", en: "See the full price list", sr: "Pogledajte pun cenovnik" },
    automationsTitle: { ru: "Примеры того, что можно сделать", en: "Examples of what it can do", sr: "Primeri šta sve može" },
    faqTitle: { ru: "Частые вопросы", en: "Frequently asked questions", sr: "Česta pitanja" },
    otherTitle: { ru: "Другие услуги", en: "Other services", sr: "Ostale usluge" }
  },
  region: {
    homeEyebrow: { ru: "Ниш и окрестности", en: "Niš and surroundings", sr: "Niš i okolina" },
    homeTitle: { ru: "Умный дом в Нише и окрестностях", en: "Smart homes in Niš and the surrounding area", sr: "Pametna kuća u Nišu i okolini" },
    homeLead: { ru: "Мы работаем из Ниша — выезд на объект бесплатный, а поддержка после установки рядом. Для крупных проектов работаем по всей Сербии.", en: "We're based in Niš — the site visit is free and support after installation is close by. For larger projects we work across Serbia.", sr: "Iz Niša smo — obilazak objekta je besplatan, a podrška posle ugradnje je blizu. Za veće projekte radimo i u ostatku Srbije." },
    homeCta: { ru: "Умный дом в Нише", en: "Smart home in Niš", sr: "Pametna kuća u Nišu" },
    servicesTitle: { ru: "Услуги в Нише", en: "Services in Niš", sr: "Usluge u Nišu" },
    footerLink: { ru: "Умный дом в Нише", en: "Smart home Niš", sr: "Pametna kuća Niš" }
  },
  guide: {
    eyebrow: { ru: "Путеводитель по умному дому", en: "Smart home guide", sr: "Vodič kroz pametnu kuću" },
    homeTitle: { ru: "Что такое умный дом и зачем нужен Home Assistant?", en: "What is a smart home, and why Home Assistant?", sr: "Šta je pametna kuća i zašto Home Assistant?" },
    homeLead: { ru: "Для чего нужен умный дом, что такое Home Assistant и честное сравнение локальной системы с облачными сервисами производителей.", en: "What a smart home is for, what Home Assistant is, and an honest comparison of a local system with manufacturers' cloud services.", sr: "Čemu služi pametna kuća, šta je Home Assistant i iskreno poređenje lokalnog sistema sa oblak servisima proizvođača." },
    homeCta: { ru: "Читать путеводитель", en: "Read the guide", sr: "Pročitajte vodič" },
    footerLink: { ru: "Что такое умный дом", en: "What is a smart home", sr: "Šta je pametna kuća" },
    faqTitle: { ru: "Частые вопросы", en: "Frequently asked questions", sr: "Česta pitanja" }
  },
  common: {
    backToTop: { ru: "Наверх", en: "Back to top", sr: "Nazad na vrh" },
    skipToContent: { ru: "Перейти к содержимому", en: "Skip to content", sr: "Preskoči na sadržaj" },
    menu: { ru: "Меню", en: "Menu", sr: "Meni" },
    themeToggle: { ru: "Сменить тему", en: "Toggle theme", sr: "Promeni temu" },
    language: { ru: "Язык", en: "Language", sr: "Jezik" },
    learnMore: { ru: "Подробнее", en: "Learn more", sr: "Saznajte više" },
    breadcrumb: { ru: "Навигационная цепочка", en: "Breadcrumb", sr: "Putanja" },
    whyImgAlt: { ru: "Иллюстрация локального сервера Home Assistant", en: "Local Home Assistant server illustration", sr: "Ilustracija lokalnog Home Assistant servera" },
    propertyPlaceholder: { ru: "Дом / Квартира / Офис", en: "House / Apartment / Office", sr: "Kuća / Stan / Kancelarija" },
    mapTitle: { ru: "Карта — Ниш, Сербия", en: "Map — Niš, Serbia", sr: "Mapa — Niš, Srbija" }
  }
};

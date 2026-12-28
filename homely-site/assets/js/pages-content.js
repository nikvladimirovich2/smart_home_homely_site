/**
 * ============================================================
 *  HOMELY — ТЕКСТЫ СТРАНИЦ УСЛУГ И СТРАНИЦЫ НИША
 * ============================================================
 *  Ключи в `services` совпадают с `id` услуг в config.js.
 *  Адрес страницы задаётся там же (`slug`).
 *
 *  В текстах можно писать {{price:id}} и {{package:id}} —
 *  при сборке это заменяется на цену из config.js
 *  (priceList[].items[].id и packages[].id), так что цены в
 *  текстах не расходятся с прайсом.
 *
 *  После правки — перезапустите сборку: node tools/build-site.js
 * ============================================================
 */

const PAGES_CONTENT = {

  services: {

    // ---------------------------------------------------------
    lighting: {
      title: {
        sr: "Pametno osvetljenje — ugradnja u Nišu i Srbiji | Homely",
        ru: "Установка умного освещения в Нише и Сербии | Homely",
        en: "Smart lighting installation in Niš & Serbia | Homely"
      },
      description: {
        sr: "Pametno osvetljenje za kuće i stanove: scene, svetla na pokret, upravljanje telefonom i prekidačem. Ugradnja na Home Assistant-u, bez obaveznog oblaka. Niš i Srbija.",
        ru: "Умное освещение для домов и квартир: сцены, свет по движению, управление с телефона или настенного выключателя. Установка на Home Assistant, без обязательного облака. Ниш и Сербия.",
        en: "Smart lighting for houses and apartments: scenes, motion-activated lights, control by phone or wall switch. Installed on Home Assistant, no mandatory cloud. Niš and Serbia."
      },
      h1: {
        sr: "Pametno osvetljenje za kuću i stan",
        ru: "Умное освещение для домов и квартир",
        en: "Smart lighting for houses and apartments"
      },
      intro: {
        sr: "Svetla koja se pale kada uđete u prostoriju, gase kada svi izađu i menjaju atmosferu jednim dodirom. Pametno osvetljenje je najčešći prvi korak ka pametnoj kući — i onaj koji se u svakodnevnom životu najviše oseti.",
        ru: "Свет, который включается, когда вы входите, выключается, когда все ушли, и меняет настроение одним касанием. Умное освещение — самый частый первый шаг к умному дому, и именно его вы замечаете каждый день.",
        en: "Lights that turn on when you walk in, switch off when everyone leaves and change the mood with a single tap. Smart lighting is the most common first step towards a smart home — and the one you notice most every day."
      },
      sections: [
        {
          h: { sr: "Kako radi", ru: "Как это работает", en: "How it works" },
          p: {
            sr: [
              "U postojeće razvodne kutije ugrađujemo male pametne releje (najčešće Shelly) ili postojeće prekidače menjamo pametnim modelima. Prekidač na zidu i dalje radi kao i do sada, a svetlom sada možete da upravljate i preko telefona, glasom ili potpuno automatski.",
              "Sve uređaje povezujemo u Home Assistant, koji radi lokalno, u vašem domu. Zato svetla na pokret i scene rade i kada nestane interneta, a reakcija je trenutna jer komande ne idu preko tuđih servera."
            ],
            ru: [
              "Мы устанавливаем небольшие умные реле (обычно Shelly) в существующие монтажные коробки или заменяем выключатели на умные модели. Настенный выключатель работает как раньше, а светом теперь можно управлять ещё и с телефона, голосом или полностью автоматически.",
              "Все устройства подключены к Home Assistant, который работает локально в вашем доме. Поэтому свет по движению и сцены продолжают работать, когда пропадает интернет, а отклик мгновенный: команды не ходят через чужие серверы."
            ],
            en: [
              "We fit small smart relays (usually Shelly) into your existing junction boxes or replace switches with smart models. The wall switch works exactly as before, and you can now also control the light from your phone, by voice or fully automatically.",
              "All devices are connected to Home Assistant, which runs locally in your home. That is why motion lighting and scenes keep working when the internet goes down, and the response is instant because commands don't travel through someone else's servers."
            ]
          }
        },
        {
          h: { sr: "Šta sve može", ru: "Что это умеет", en: "What it can do" },
          p: {
            sr: [
              "Tipični scenariji su svetlo u hodniku i kupatilu koje se noću prigušeno pali na pokret, scena „Film“ koja priguši dnevnu sobu, spoljna rasveta koja se pali u sumrak i gasi u ponoć i jedno dugme kod ulaza koje gasi sva svetla kada izlazite iz kuće.",
              "Na stepeništu i u garaži senzor pokreta zamenjuje traženje prekidača u mraku, a noćno svetlo u dečjoj sobi samo se gasi posle zadatog vremena."
            ],
            ru: [
              "Типичные сценарии: свет в коридоре и ванной включается ночью приглушённо при движении, сцена «Кино» приглушает свет в гостиной, уличное освещение включается в сумерки и выключается в полночь, а одна кнопка у входной двери гасит весь свет, когда вы уходите.",
              "На лестницах и в гаражах датчик движения заменяет поиск выключателя в темноте, а ночник в детской сам выключается через заданное время."
            ],
            en: [
              "Typical scenarios: hallway and bathroom lights that come on dimmed at night when you move, a “Movie” scene that dims the living room, outdoor lighting that switches on at dusk and off at midnight, and one button by the front door that turns off every light when you leave.",
              "On staircases and in garages a motion sensor replaces fumbling for a switch in the dark, and a night light in a child's room turns itself off after a set time."
            ]
          }
        },
        {
          h: { sr: "Novogradnja ili postojeći stan", ru: "Новостройка или существующий дом", en: "New build or existing home" },
          p: {
            sr: [
              "Kod novogradnje i renoviranja osvetljenje je najbolje isplanirati pre malterisanja — tada predviđamo dublje razvodne kutije i nulti provodnik kod prekidača. U postojećim stanovima i kućama većinu posla obavljamo kroz postojeće kutije, bez štemovanja zidova."
            ],
            ru: [
              "В новостройках и при ремонте освещение лучше планировать до штукатурки — тогда мы предусматриваем более глубокие коробки и нейтральный провод в выключателе. В существующих квартирах и домах основная работа делается через имеющиеся коробки, без штробления стен."
            ],
            en: [
              "For new builds and renovations it is best to plan lighting before plastering — that is when we allow for deeper junction boxes and a neutral wire at the switch. In existing apartments and houses most of the work is done through the existing boxes, without chasing walls."
            ]
          }
        }
      ],
      includes: {
        sr: [
          "Obilazak objekta i plan rasporeda svetala i senzora",
          "Ugradnja pametnih releja, prekidača ili panela",
          "Senzori pokreta za hodnike, stepeništa i kupatila",
          "Scene i rasporedi po vašoj želji",
          "Povezivanje u Home Assistant i mobilnu aplikaciju",
          "Obuka za korišćenje i beleške o instalaciji"
        ],
        ru: [
          "Выезд на объект и план расстановки светильников и датчиков",
          "Установка умных реле, выключателей или панелей",
          "Датчики движения для коридоров, лестниц и ванных комнат",
          "Сцены и расписания под ваши предпочтения",
          "Подключение к Home Assistant и мобильному приложению",
          "Инструктаж по системе и заметки по установке"
        ],
        en: [
          "Site visit and a plan for lights and sensors",
          "Installation of smart relays, switches or panels",
          "Motion sensors for hallways, staircases and bathrooms",
          "Scenes and schedules set up to your preferences",
          "Connection to Home Assistant and the mobile app",
          "A walkthrough of the system and installation notes"
        ]
      },
      prices: ["light-point", "motion-sensor", "scene-panel"],
      automations: ["motion-light-camera", "door-light-notification"],
      faq: [
        {
          q: { sr: "Da li moram da menjam postojeće prekidače?", ru: "Нужно ли менять существующие выключатели?", en: "Do I have to replace my existing switches?" },
          a: {
            sr: "Najčešće ne. Pametni relej se ugrađuje iza postojećeg prekidača, pa izgled zida ostaje isti. Prekidače menjamo samo ako želite drugačiji dizajn ili ako u kutiji nema dovoljno mesta.",
            ru: "Обычно нет. Умное реле ставится за существующим выключателем, поэтому стена выглядит так же. Выключатели мы меняем только если вы хотите другой дизайн или в коробке не хватает места.",
            en: "Usually not. The smart relay goes behind your existing switch, so the wall looks the same. We only replace switches if you want a different design or if there isn't enough room in the box."
          }
        },
        {
          q: { sr: "Šta se dešava ako nestane interneta ili Wi-Fi mreže?", ru: "Что будет, если пропадёт интернет или Wi-Fi?", en: "What happens if the internet or Wi-Fi goes down?" },
          a: {
            sr: "Prekidači u svakom slučaju rade normalno. Automatizacije na pokret i scene rade lokalno preko Home Assistant-a, pa nestanak interneta na njih ne utiče — jedino upravljanje van kuće čeka da se internet vrati.",
            ru: "Выключатели всегда работают как обычно. Автоматизации по движению и сцены выполняются локально на Home Assistant, поэтому отключение интернета на них не влияет — только удалённое управление из-за пределов дома ждёт возвращения интернета.",
            en: "Switches always work normally. Motion automations and scenes run locally on Home Assistant, so an internet outage doesn't affect them — only remote control from outside the home waits for the internet to come back."
          }
        },
        {
          q: { sr: "Koliko košta pametno osvetljenje za stan?", ru: "Сколько стоит умное освещение для квартиры?", en: "How much does smart lighting cost for an apartment?" },
          a: {
            sr: "Jedna pametna tačka osvetljenja okvirno košta {{price:light-point}}, a senzor pokreta {{price:motion-sensor}}. Paket Starter (do 6 tačaka osvetljenja, senzor pokreta i osnovne automatizacije) počinje od {{package:starter}}. Tačnu cenu dajemo posle besplatnog obilaska.",
            ru: "Одна точка умного освещения стоит примерно {{price:light-point}}, а датчик движения — {{price:motion-sensor}}. Пакет Starter (до 6 точек освещения, датчик движения и базовые автоматизации) стоит от {{package:starter}}. Точную цену подтверждаем после бесплатного выезда на объект.",
            en: "One smart lighting point costs roughly {{price:light-point}} and a motion sensor {{price:motion-sensor}}. The Starter package (up to 6 lighting points, a motion sensor and basic automations) starts from {{package:starter}}. We confirm the exact price after a free site visit."
          }
        }
      ]
    },

    // ---------------------------------------------------------
    cctv: {
      title: {
        sr: "Video nadzor — ugradnja kamera u Nišu i Srbiji | Homely",
        ru: "Установка видеонаблюдения в Нише и Сербии | Homely",
        en: "CCTV & video surveillance installation in Niš & Serbia | Homely"
      },
      description: {
        sr: "Ugradnja video nadzora za kuće, stanove, zgrade i firme: IP kamere, lokalno snimanje bez pretplate, pregled preko telefona i pametna detekcija ljudi. Niš i Srbija.",
        ru: "Установка видеонаблюдения для домов, квартир, зданий и бизнеса: IP-камеры, локальная запись без подписки, доступ с телефона и умное распознавание людей. Ниш и Сербия.",
        en: "CCTV installation for houses, apartments, buildings and businesses: IP cameras, local recording with no subscription, phone access and smart person detection. Niš and Serbia."
      },
      h1: {
        sr: "Video nadzor za kuće, zgrade i firme",
        ru: "Видеонаблюдение для домов, зданий и бизнеса",
        en: "CCTV and video surveillance for homes, buildings and businesses"
      },
      intro: {
        sr: "Postavljamo sisteme video nadzora sa IP kamerama koji snimaju lokalno — na snimač ili server u vašem objektu, bez mesečne pretplate na oblak. Snimke gledate uživo i unazad preko telefona, a obaveštenje dobijate samo kada je zaista važno.",
        ru: "Мы устанавливаем системы IP-камер с локальной записью — на регистратор или сервер на вашем объекте, без ежемесячной платы за облако. Вы смотрите живое видео и архив с телефона, а уведомления приходят только тогда, когда это действительно важно.",
        en: "We install IP camera systems that record locally — to a recorder or server on your premises, with no monthly cloud subscription. You watch live and recorded footage from your phone, and you only get notified when it actually matters."
      },
      sections: [
        {
          h: { sr: "Lokalno snimanje, bez pretplate", ru: "Локальная запись, без подписки", en: "Local recording, no subscription" },
          p: {
            sr: [
              "Snimci se čuvaju na NVR snimaču ili lokalnom serveru sa diskom odgovarajućeg kapaciteta, koji biramo prema broju kamera i željenom periodu čuvanja. Snimci ne napuštaju vaš objekat ako to sami ne želite, a sistem nastavlja da snima i kada nestane interneta."
            ],
            ru: [
              "Записи хранятся на NVR или локальном сервере с диском, рассчитанным на количество камер и срок хранения. Видео не покидает ваш объект, если вы этого не хотите, а система продолжает запись при отсутствии интернета."
            ],
            en: [
              "Footage is stored on an NVR or a local server with a disk sized for the number of cameras and how long you want to keep recordings. Your footage doesn't leave your property unless you want it to, and the system keeps recording when the internet goes down."
            ]
          }
        },
        {
          h: { sr: "Pametna detekcija umesto lažnih uzbuna", ru: "Умное распознавание вместо ложных тревог", en: "Smart detection instead of false alarms" },
          p: {
            sr: [
              "Obična detekcija pokreta reaguje na senke, kišu i lišće. Zato koristimo detekciju objekata — kamera ili Frigate na lokalnom serveru razlikuje osobu, automobil i životinju, a zone detekcije podešavamo tako da vas sistem obaveštava samo za ulaz, dvorište ili parking, a ne za ulicu ispred kuće.",
              "Kamere povezujemo sa ostatkom pametne kuće: pokret kod ulaza noću može da upali svetlo na tremu i pošalje vam snimak na telefon, a režim odsustva pojačava osetljivost dok niste kod kuće."
            ],
            ru: [
              "Простая детекция движения реагирует на тени, дождь и листья. Поэтому мы используем распознавание объектов: камера или Frigate на локальном сервере отличает человека от автомобиля или животного, а мы настраиваем зоны обнаружения, чтобы вы получали сигналы только о входе, дворе или парковке, а не об улице за забором.",
              "Камеры связаны с остальным умным домом: движение у входа ночью может включить свет на крыльце и отправить клип на телефон, а режим отъезда повышает чувствительность, пока вас нет."
            ],
            en: [
              "Basic motion detection reacts to shadows, rain and leaves. That's why we use object detection — the camera or Frigate on a local server tells a person from a car or an animal, and we set detection zones so you're only alerted about the entrance, yard or parking spot, not the street outside.",
              "Cameras are connected to the rest of the smart home: motion at the entrance at night can switch on the porch light and send a clip to your phone, and vacation mode raises sensitivity while you're away."
            ]
          }
        },
        {
          h: { sr: "Za koga je", ru: "Для кого это", en: "Who it's for" },
          p: {
            sr: [
              "Radimo video nadzor za porodične kuće i vikendice, ulaze i garaže stambenih zgrada, lokale, kancelarije i magacine. Za zgrade predlažemo rešenje u kome stanari imaju pristup samo kamerama zajedničkih prostorija, uz jasna pravila o čuvanju snimaka.",
              "Kamere postavljamo tako da pokrivaju vaš posed, a ne susedne prozore i javnu površinu više nego što je neophodno — to je pitanje privatnosti drugih, ali i propisa o zaštiti podataka o ličnosti."
            ],
            ru: [
              "Мы устанавливаем видеонаблюдение для частных домов и дач, подъездов и гаражей многоквартирных домов, магазинов, офисов и складов. Для зданий предлагаем схему, в которой жильцы получают доступ только к камерам общих зон, с чёткими правилами срока хранения записей.",
              "Камеры мы размещаем так, чтобы они охватывали ваш объект, а не окна соседей и не общественное пространство сверх необходимого — это вопрос и приватности других людей, и правил защиты данных."
            ],
            en: [
              "We install CCTV for family houses and weekend homes, apartment building entrances and garages, shops, offices and warehouses. For buildings we propose a setup where residents can only access cameras covering shared areas, with clear rules on how long footage is kept.",
              "We position cameras to cover your property rather than neighbours' windows or public space beyond what's necessary — that's about other people's privacy as well as data protection rules."
            ]
          }
        }
      ],
      includes: {
        sr: [
          "Obilazak i plan pozicija kamera i uglova snimanja",
          "Unutrašnje i spoljne IP kamere (IP66) sa noćnim snimanjem",
          "Kabliranje, napajanje preko mreže (PoE) i uredna montaža",
          "Snimač (NVR) ili lokalni server sa diskom",
          "Zone detekcije i obaveštenja na telefon",
          "Pregled snimaka uživo i unazad iz aplikacije"
        ],
        ru: [
          "Выезд на объект и план расположения и углов камер",
          "Внутренние и уличные IP-камеры (IP66) с ночным видением",
          "Кабели, питание по Ethernet (PoE) и аккуратный монтаж",
          "Регистратор (NVR) или локальный сервер с хранилищем",
          "Зоны обнаружения и уведомления на телефон",
          "Живое видео и архив в приложении"
        ],
        en: [
          "Site visit and a plan for camera positions and angles",
          "Indoor and outdoor IP cameras (IP66) with night vision",
          "Cabling, Power over Ethernet (PoE) and tidy mounting",
          "A recorder (NVR) or local server with storage",
          "Detection zones and phone notifications",
          "Live and recorded footage in the app"
        ]
      },
      prices: ["cam-indoor", "cam-outdoor", "nvr"],
      automations: ["motion-light-camera", "smoke-alarm-camera"],
      faq: [
        {
          q: { sr: "Koliko dugo se čuvaju snimci?", ru: "Как долго хранятся записи?", en: "How long is footage kept?" },
          a: {
            sr: "Zavisi od broja kamera, rezolucije i veličine diska. Najčešće se podešava čuvanje od 7 do 30 dana uz neprekidno snimanje, ili duže ako se snima samo kada postoji detekcija. Period dogovaramo pre ugradnje.",
            ru: "Это зависит от количества камер, разрешения и размера диска. В большинстве систем хранится от 7 до 30 дней непрерывной записи, а при записи только по событиям — дольше. Срок мы согласовываем до установки.",
            en: "It depends on the number of cameras, the resolution and the disk size. Most setups keep 7 to 30 days of continuous recording, or longer when recording only on detection. We agree on the period before installation."
          }
        },
        {
          q: { sr: "Mogu li da gledam kamere preko telefona?", ru: "Можно ли смотреть камеры с телефона?", en: "Can I watch the cameras on my phone?" },
          a: {
            sr: "Da. Snimke uživo i arhivu gledate iz aplikacije, kod kuće i van nje. Daljinski pristup podešavamo bezbedno, bez izlaganja kamera direktno internetu.",
            ru: "Да. Живое видео и архив доступны в приложении — дома и вне дома. Удалённый доступ настраивается безопасно, без прямого выхода камер в интернет.",
            en: "Yes. You can watch live and recorded footage in the app, at home and away. Remote access is set up securely, without exposing the cameras directly to the internet."
          }
        },
        {
          q: { sr: "Koliko košta video nadzor za kuću?", ru: "Сколько стоит видеонаблюдение для дома?", en: "How much does CCTV for a house cost?" },
          a: {
            sr: "Unutrašnja kamera sa ugradnjom okvirno košta {{price:cam-indoor}}, spoljna {{price:cam-outdoor}}, a snimač sa podešavanjem {{price:nvr}}. Paket Home sa do 4 kamere i lokalnim snimanjem počinje od {{package:home}}.",
            ru: "Внутренняя камера с установкой стоит примерно {{price:cam-indoor}}, уличная — {{price:cam-outdoor}}, а регистратор с настройкой — {{price:nvr}}. Пакет Home с до 4 камерами и локальной записью стоит от {{package:home}}.",
            en: "An indoor camera with installation costs roughly {{price:cam-indoor}}, an outdoor one {{price:cam-outdoor}}, and a recorder with setup {{price:nvr}}. The Home package with up to 4 cameras and local recording starts from {{package:home}}."
          }
        }
      ]
    },

    // ---------------------------------------------------------
    climate: {
      title: {
        sr: "Pametno grejanje i klima — termostati i automatizacija | Homely",
        ru: "Умное отопление и климат-контроль — термостаты и автоматизация | Homely",
        en: "Smart heating & climate control — thermostats and automation | Homely"
      },
      description: {
        sr: "Pametni termostati, termostatske glave za radijatore i automatizacija klime na osnovu prisustva i rasporeda. Prijatna temperatura i manja potrošnja. Niš i Srbija.",
        ru: "Умные термостаты, радиаторные термоголовки и автоматизация кондиционеров по присутствию и расписанию. Комфортная температура и меньше расход энергии. Ниш и Сербия.",
        en: "Smart thermostats, radiator valves and air-conditioning automation based on presence and schedules. A comfortable temperature and lower energy use. Niš and Serbia."
      },
      h1: {
        sr: "Pametno grejanje i upravljanje klimom",
        ru: "Умное отопление и климат-контроль",
        en: "Smart heating and climate control"
      },
      intro: {
        sr: "Grejanje i klima su najveći potrošači energije u većini domova. Kada rade prema rasporedu i prisustvu, umesto ceo dan, kuća je topla kada ste tu, a račun manji kada niste.",
        ru: "Отопление и кондиционирование — главные потребители энергии в большинстве домов. Когда они работают по вашему расписанию и присутствию, а не весь день, в доме тепло, когда вы дома, а счёт меньше, когда вас нет.",
        en: "Heating and air conditioning are the biggest energy users in most homes. When they follow your schedule and presence instead of running all day, the house is warm when you're there and the bill is lower when you're not."
      },
      sections: [
        {
          h: { sr: "Grejanje po prostorijama", ru: "Отопление по комнатам", en: "Room-by-room heating" },
          p: {
            sr: [
              "Na radijatore ugrađujemo pametne termostatske glave (TRV), a u prostorije senzore temperature i vlažnosti. Svaka soba dobija svoj raspored: spavaća soba se zagreva pred spavanje, kancelarija samo radnim danima, a sobe u kojima niko ne boravi drže se na nižoj temperaturi.",
              "Ako imate kotao na gas ili struju ili toplotnu pumpu, pametni termostat u većini slučajeva može da upravlja i samim izvorom grejanja, tako da se kotao ne uključuje kada nijedna prostorija ne traži toplotu."
            ],
            ru: [
              "Мы устанавливаем умные термостатические головки на радиаторы (TRV) и добавляем в комнаты датчики температуры и влажности. У каждой комнаты своё расписание: спальня прогревается перед сном, домашний кабинет — только в будни, а неиспользуемые комнаты поддерживаются прохладнее.",
              "Если у вас газовый или электрический котёл или тепловой насос, умный термостат в большинстве случаев может управлять самим источником тепла, чтобы котёл не включался, когда ни одна комната не требует тепла."
            ],
            en: [
              "We fit smart thermostatic radiator valves (TRVs) and add temperature and humidity sensors to rooms. Each room gets its own schedule: the bedroom warms up before bedtime, the home office only on weekdays, and unused rooms are kept cooler.",
              "If you have a gas or electric boiler or a heat pump, a smart thermostat can in most cases control the heat source itself, so the boiler doesn't fire up when no room is asking for heat."
            ]
          }
        },
        {
          h: { sr: "Klima uređaji i ventilacija", ru: "Кондиционеры и вентиляция", en: "Air conditioning and ventilation" },
          p: {
            sr: [
              "Klima uređaje povezujemo preko infracrvenih kontrolera ili Wi-Fi modula, zavisno od modela. Klima se uključuje kada temperatura pređe zadati prag i gasi kada se postigne željena vrednost ili kada se otvori prozor. Ventilator u kupatilu može da radi prema vlažnosti, a ne samo dok je svetlo upaljeno."
            ],
            ru: [
              "Кондиционеры подключаются через инфракрасные контроллеры или Wi-Fi-модули в зависимости от модели. Кондиционер включается при выходе температуры за порог и выключается при достижении цели или открытии окна. Вентилятор в ванной может работать по влажности, а не только пока горит свет."
            ],
            en: [
              "Air conditioners are connected through infrared controllers or Wi-Fi modules, depending on the model. The AC turns on when the temperature crosses a threshold and off when the target is reached or a window is opened. A bathroom fan can run based on humidity rather than only while the light is on."
            ]
          }
        },
        {
          h: { sr: "Prisustvo i režim odsustva", ru: "Присутствие и режим отсутствия", en: "Presence and away mode" },
          p: {
            sr: [
              "Sistem zna kada niko nije kod kuće — preko telefona ukućana ili senzora prisustva — i prebacuje grejanje u eko režim. Kada krenete kući, grejanje se ponovo uključuje. Tokom dužeg odsustva sistem drži minimalnu temperaturu i štiti instalacije od smrzavanja."
            ],
            ru: [
              "Система знает, когда дома никого нет — по телефонам членов семьи или датчикам присутствия — и переводит отопление в экономичный режим. Когда вы едете домой, отопление снова включается. При длительном отсутствии поддерживается минимальная температура, и трубы защищены от замерзания."
            ],
            en: [
              "The system knows when nobody is home — from household members' phones or presence sensors — and switches heating to eco mode. As you head home, the heating comes back on. During longer absences it keeps a minimum temperature and protects the pipes from freezing."
            ]
          }
        }
      ],
      includes: {
        sr: [
          "Procena sistema grejanja i klima uređaja",
          "Pametne termostatske glave za radijatore",
          "Senzori temperature i vlažnosti po prostorijama",
          "Upravljanje klimom preko IR ili Wi-Fi modula",
          "Rasporedi po prostorijama i režim odsustva",
          "Pregled temperature po prostorijama u aplikaciji"
        ],
        ru: [
          "Оценка вашей системы отопления и кондиционеров",
          "Умные термостатические головки на радиаторы",
          "Датчики температуры и влажности в каждой комнате",
          "Управление кондиционерами через ИК- или Wi-Fi-модули",
          "Расписания по комнатам и режим отсутствия",
          "Обзор температуры по комнатам в приложении"
        ],
        en: [
          "Assessment of your heating system and AC units",
          "Smart thermostatic radiator valves",
          "Temperature and humidity sensors per room",
          "AC control via IR or Wi-Fi modules",
          "Per-room schedules and away mode",
          "Room-by-room temperature overview in the app"
        ]
      },
      prices: ["thermostat", "temp-sensor"],
      automations: ["temperature-ac", "vacation-mode"],
      faq: [
        {
          q: { sr: "Da li pametne termostatske glave odgovaraju mojim radijatorima?", ru: "Подойдут ли умные головки к моим радиаторам?", en: "Will smart valves fit my radiators?" },
          a: {
            sr: "Termostatske glave odgovaraju većini standardnih radijatorskih ventila, uz odgovarajući adapter. Model ventila proveravamo na licu mesta, pre ponude.",
            ru: "Умные радиаторные головки с подходящим адаптером подходят к большинству стандартных радиаторных клапанов. Перед расчётом мы проверяем модель вашего клапана на месте.",
            en: "Smart radiator valves fit most standard radiator valves with the right adapter. We check your valve model on site before quoting."
          }
        },
        {
          q: { sr: "Koliko može da se uštedi?", ru: "Сколько можно сэкономить?", en: "How much can I save?" },
          a: {
            sr: "Ušteda zavisi od objekta, izolacije i navika, pa je ne obećavamo unapred. Najveći efekat daje to što se prazne prostorije više ne greju i što grejanje ne radi dok niko nije kod kuće.",
            ru: "Экономия зависит от объекта, утепления и привычек, поэтому мы не обещаем цифру заранее. Самый большой эффект даёт то, что вы перестаёте отапливать пустые комнаты и дом, пока никого нет.",
            en: "Savings depend on the property, insulation and habits, so we don't promise a number up front. The biggest effect comes from no longer heating empty rooms and not heating the house while nobody is home."
          }
        },
        {
          q: { sr: "Koliko košta pametno grejanje?", ru: "Сколько стоит умное отопление?", en: "How much does smart heating cost?" },
          a: {
            sr: "Pametni termostat ili termostatska glava okvirno košta {{price:thermostat}}, a senzor temperature i vlažnosti {{price:temp-sensor}}. Paket Home uključuje automatizaciju klime za do 3 zone i počinje od {{package:home}}.",
            ru: "Умный термостат или радиаторная головка стоит примерно {{price:thermostat}}, а датчик температуры и влажности — {{price:temp-sensor}}. Пакет Home включает автоматизацию климата до 3 зон и стоит от {{package:home}}.",
            en: "A smart thermostat or radiator valve costs roughly {{price:thermostat}}, and a temperature and humidity sensor {{price:temp-sensor}}. The Home package includes climate automation for up to 3 zones and starts from {{package:home}}."
          }
        }
      ]
    },

    // ---------------------------------------------------------
    access: {
      title: {
        sr: "Pametne brave, video interfoni i automatizacija kapije | Homely",
        ru: "Умные замки, видеодомофоны и автоматика ворот | Homely",
        en: "Smart locks, video intercoms & gate automation | Homely"
      },
      description: {
        sr: "Kontrola pristupa za kuće, zgrade i firme: pametne brave, video interfon, otvaranje kapije i garaže telefonom, privremeni kodovi za goste i majstore. Niš i Srbija.",
        ru: "Контроль доступа для домов, зданий и бизнеса: умные замки, видеодомофон, открытие ворот и гаража с телефона, временные коды для гостей и мастеров. Ниш и Сербия.",
        en: "Access control for homes, buildings and businesses: smart locks, video intercom, opening gates and garages by phone, temporary codes for guests and tradespeople. Niš and Serbia."
      },
      h1: {
        sr: "Kontrola pristupa: pametne brave, interfoni i kapije",
        ru: "Контроль доступа: умные замки, домофоны и ворота",
        en: "Access control: smart locks, intercoms and gates"
      },
      intro: {
        sr: "Ključevi se gube, a kopije dele. Pametna brava, video interfon i automatizovana kapija daju vam pregled ko ulazi i kada, i mogućnost da otvorite vrata i kada niste kod kuće.",
        ru: "Ключи теряются, а копии ходят по рукам. Умный замок, видеодомофон и автоматические ворота показывают, кто и когда входит, и позволяют открыть дверь, даже когда вас нет дома.",
        en: "Keys get lost and copies get handed around. A smart lock, video intercom and automated gate show you who comes in and when, and let you open the door even when you're not home."
      },
      sections: [
        {
          h: { sr: "Pametne brave", ru: "Умные замки", en: "Smart locks" },
          p: {
            sr: [
              "Ugrađujemo pametne brave i cilindre koji se otključavaju kodom, karticom, otiskom prsta ili telefonom, a mehanički ključ ostaje kao rezerva. Gostima, dadilji ili majstoru možete da date privremeni kod koji važi samo određenim danima, a u aplikaciji vidite svako otključavanje."
            ],
            ru: [
              "Мы устанавливаем умные замки и цилиндры, которые открываются по коду, карте, отпечатку пальца или с телефона, а механический ключ остаётся как резервный. Гостю, няне или мастеру можно выдать временный код, действующий только в определённые дни, а каждое открытие видно в приложении."
            ],
            en: [
              "We install smart locks and cylinders that unlock with a code, card, fingerprint or phone, with a mechanical key kept as a backup. You can give guests, a babysitter or a tradesperson a temporary code valid only on certain days, and every unlock shows up in the app."
            ]
          }
        },
        {
          h: { sr: "Video interfon, kapija i garaža", ru: "Видеодомофон, ворота и гараж", en: "Video intercom, gate and garage" },
          p: {
            sr: [
              "Video interfon prikazuje na telefonu ko zvoni, gde god da se nalazite, i omogućava da jednim dodirom otvorite kapiju ili ulazna vrata. Postojeće motore kapije i garažnih vrata najčešće povezujemo pametnim relejem, bez zamene motora.",
              "Kapija može da se otvori automatski kada se vaš automobil približi kući, a sistem vas obaveštava ako garažna vrata ostanu otvorena duže nego što treba."
            ],
            ru: [
              "Видеодомофон показывает на телефоне, кто звонит, где бы вы ни находились, и позволяет открыть ворота или входную дверь одним касанием. Существующие приводы ворот и гаражных дверей обычно можно подключить через умное реле, не меняя сам привод.",
              "Ворота могут открываться автоматически, когда вы подъезжаете к дому, а система сообщит, если гаражная дверь слишком долго остаётся открытой."
            ],
            en: [
              "A video intercom shows who's ringing on your phone wherever you are and lets you open the gate or front door with one tap. Existing gate and garage door motors can usually be connected with a smart relay, without replacing the motor.",
              "The gate can open automatically as your car approaches home, and the system tells you if the garage door has been left open too long."
            ]
          }
        },
        {
          h: { sr: "Bezbednost na prvom mestu", ru: "Безопасность прежде всего", en: "Security first" },
          p: {
            sr: [
              "Bravu biramo prema vratima i nivou zaštite koji vam je potreban, a pristup sistemu, kad god je moguće, podešavamo tako da ne zavisi od servera proizvođača. Kada nestane struje, brave rade na baterije, a mehanički ključ uvek otvara vrata."
            ],
            ru: [
              "Мы подбираем замок под вашу дверь и нужный уровень защиты и, где возможно, настраиваем доступ так, чтобы он не зависел от серверов производителя. При отключении электричества замки работают от батареек, а механический ключ всегда открывает дверь."
            ],
            en: [
              "We choose the lock to suit your door and the level of protection you need, and wherever possible set up access so it doesn't depend on the manufacturer's servers. During a power cut the locks run on batteries, and the mechanical key always opens the door."
            ]
          }
        }
      ],
      includes: {
        sr: [
          "Procena vrata, kapije i postojeće instalacije",
          "Pametna brava ili cilindar sa rezervnim ključem",
          "Video interfon sa prikazom na telefonu",
          "Povezivanje motora kapije i garažnih vrata",
          "Privremeni kodovi i istorija ulazaka",
          "Povezivanje sa svetlima, alarmom i kamerama"
        ],
        ru: [
          "Оценка дверей, ворот и существующей проводки",
          "Умный замок или цилиндр с запасным ключом",
          "Видеодомофон с просмотром на телефоне",
          "Подключение приводов ворот и гаражных дверей",
          "Временные коды и история входов",
          "Интеграция со светом, сигнализацией и камерами"
        ],
        en: [
          "Assessment of doors, gate and existing wiring",
          "Smart lock or cylinder with a backup key",
          "Video intercom with phone view",
          "Connecting gate and garage door motors",
          "Temporary codes and entry history",
          "Integration with lights, alarm and cameras"
        ]
      },
      prices: ["smart-lock", "intercom"],
      automations: ["door-light-notification"],
      faq: [
        {
          q: { sr: "Šta ako se isprazni baterija u bravi?", ru: "Что, если сядет батарейка замка?", en: "What if the lock's battery runs out?" },
          a: {
            sr: "Brava na vreme upozorava na slabu bateriju, a većina modela ima i kontakt za rezervno napajanje spolja ili mehanički ključ, tako da zbog prazne baterije ne ostajete ispred zaključanih vrata.",
            ru: "Замок заранее предупреждает о низком заряде, а у большинства моделей есть внешний контакт аварийного питания или механический ключ, так что севшая батарейка не оставит вас за дверью.",
            en: "The lock warns you about a low battery well in advance, and most models also have an external emergency power contact or a mechanical key, so a flat battery won't leave you locked out."
          }
        },
        {
          q: { sr: "Mogu li da zadržim postojeći interfon u zgradi?", ru: "Можно ли сохранить существующий домофон в доме?", en: "Can I keep my building's existing intercom?" },
          a: {
            sr: "Često da. Zavisi od sistema interfona u zgradi — neke možemo da povežemo tako da poziv stiže na telefon, a za druge predlažemo zamenu. To proveravamo pri obilasku.",
            ru: "Часто да. Это зависит от домофонной системы здания — некоторые можно подключить так, чтобы вызов приходил на ваш телефон, другие мы рекомендуем заменить. Это проверяется во время выезда на объект.",
            en: "Often yes. It depends on the building's intercom system — some can be connected so the call reaches your phone, others we'd recommend replacing. We check this during the site visit."
          }
        },
        {
          q: { sr: "Koliko košta pametna brava?", ru: "Сколько стоит умный замок?", en: "How much does a smart lock cost?" },
          a: {
            sr: "Pametna brava sa ugradnjom okvirno košta {{price:smart-lock}}, a video interfon {{price:intercom}}. Paket Premium uključuje pametne brave, video interfon i automatizaciju kapije i počinje od {{package:premium}}.",
            ru: "Умный замок с установкой стоит примерно {{price:smart-lock}}, а видеодомофон — {{price:intercom}}. Пакет Premium включает умные замки, видеодомофон и автоматику ворот и стоит от {{package:premium}}.",
            en: "A smart lock with installation costs roughly {{price:smart-lock}}, and a video intercom {{price:intercom}}. The Premium package includes smart locks, a video intercom and gate automation and starts from {{package:premium}}."
          }
        }
      ]
    },

    // ---------------------------------------------------------
    network: {
      title: {
        sr: "Mreža i Wi-Fi za pametnu kuću i video nadzor | Homely",
        ru: "Сеть и Wi-Fi для умного дома и видеонаблюдения | Homely",
        en: "Networking & Wi-Fi for smart homes and CCTV | Homely"
      },
      description: {
        sr: "Pouzdana kućna i poslovna mreža: Wi-Fi bez mrtvih zona, kablovi za kamere i odvojena mreža za pametne uređaje. Projektovanje i ugradnja u Nišu i Srbiji.",
        ru: "Надёжные домашние и офисные сети: Wi-Fi без мёртвых зон, кабели для камер и отдельная сеть для умных устройств. Проектирование и установка в Нише и Сербии.",
        en: "Reliable home and business networks: Wi-Fi without dead zones, cabling for cameras and a separate network for smart devices. Design and installation in Niš and Serbia."
      },
      h1: {
        sr: "Mreža i Wi-Fi bez mrtvih zona",
        ru: "Сеть и Wi-Fi без мёртвых зон",
        en: "Networking and Wi-Fi without dead zones"
      },
      intro: {
        sr: "Pametna kuća i video nadzor pouzdani su onoliko koliko je pouzdana mreža na kojoj rade. Ruter od provajdera retko pokriva celu kuću, dvorište i garažu — i retko podnosi desetine uređaja i nekoliko kamera istovremeno.",
        ru: "Умный дом и видеонаблюдение надёжны ровно настолько, насколько надёжна сеть, на которой они работают. Роутер провайдера редко покрывает весь дом, двор и гараж — и редко справляется с десятками устройств и несколькими камерами одновременно.",
        en: "A smart home and CCTV system are only as reliable as the network they run on. An ISP router rarely covers the whole house, yard and garage — and rarely copes with dozens of devices and several cameras at once."
      },
      sections: [
        {
          h: { sr: "Wi-Fi koji pokriva ceo objekat", ru: "Wi-Fi, который покрывает весь объект", en: "Wi-Fi that covers the whole property" },
          p: {
            sr: [
              "Umesto pojačivača signala koji prepolovljavaju brzinu, postavljamo pristupne tačke povezane kablom, na plafon ili zid, raspoređene prema rasporedu prostorija i debljini zidova. Telefon i laptop prelaze sa jedne tačke na drugu bez prekida, a signal stiže i do terase i dvorišta."
            ],
            ru: [
              "Вместо репитеров, которые вдвое режут скорость, мы устанавливаем точки доступа, подключённые кабелем, на потолках или стенах — с учётом планировки и толщины стен. Телефоны и ноутбуки переключаются между ними без обрывов, а сигнал доходит до террасы и двора."
            ],
            en: [
              "Instead of range extenders that halve your speed, we install cable-connected access points on ceilings or walls, placed according to your room layout and wall thickness. Phones and laptops roam between them without dropping, and the signal reaches the terrace and yard."
            ]
          }
        },
        {
          h: { sr: "Kablovi za kamere i uređaje", ru: "Кабели для камер и устройств", en: "Cabling for cameras and devices" },
          p: {
            sr: [
              "Kamere, pristupne tačke i server najbolje rade na kablu. Postavljamo strukturno kabliranje sa obeleženim kablovima i PoE svičem, tako da jedan kabl kameri donosi i mrežu i napajanje. Ormarić sa opremom ostaje uredan i dokumentovan."
            ],
            ru: [
              "Камеры, точки доступа и сервер лучше всего работают по кабелю. Мы прокладываем структурированную кабельную систему с маркировкой и PoE-коммутатором, так что по одному кабелю камера получает и сеть, и питание. Шкаф с оборудованием остаётся аккуратным и задокументированным."
            ],
            en: [
              "Cameras, access points and the server work best on a cable. We install structured cabling with labelled cables and a PoE switch, so a single cable gives a camera both network and power. The equipment cabinet stays tidy and documented."
            ]
          }
        },
        {
          h: { sr: "Odvojena i bezbedna mreža", ru: "Отдельная защищённая сеть", en: "A separate, secure network" },
          p: {
            sr: [
              "Pametne uređaje i kamere smeštamo u posebnu mrežu (VLAN), odvojenu od računara i telefona. Tako jeftin pametni uređaj sa slabom zaštitom ne može da pristupi vašim ličnim podacima, a kamere nisu direktno izložene internetu. Za goste pravimo posebnu Wi-Fi mrežu."
            ],
            ru: [
              "Умные устройства и камеры подключаются к отдельной сети (VLAN), изолированной от компьютеров и телефонов. Так дешёвый гаджет со слабой защитой не доберётся до ваших личных данных, а камеры не выставлены напрямую в интернет. Для гостей — своя Wi-Fi-сеть."
            ],
            en: [
              "Smart devices and cameras go on a separate network (VLAN), isolated from computers and phones. That way a cheap smart gadget with weak security can't reach your personal data, and cameras aren't exposed directly to the internet. Guests get their own Wi-Fi network."
            ]
          }
        }
      ],
      includes: {
        sr: [
          "Merenje signala i plan pokrivenosti",
          "Pristupne tačke (najčešće Ubiquiti) povezane kablom",
          "Strukturno kabliranje i PoE svič",
          "Odvojene mreže za uređaje, kamere i goste",
          "Bezbedan daljinski pristup sistemu",
          "Dokumentacija mreže i lozinki"
        ],
        ru: [
          "Замеры сигнала и план покрытия",
          "Точки доступа с кабельным подключением (обычно Ubiquiti)",
          "Структурированная кабельная система и PoE-коммутатор",
          "Отдельные сети для устройств, камер и гостей",
          "Безопасный удалённый доступ к системе",
          "Документация по сети и паролям"
        ],
        en: [
          "Signal survey and coverage plan",
          "Cable-connected access points (usually Ubiquiti)",
          "Structured cabling and a PoE switch",
          "Separate networks for devices, cameras and guests",
          "Secure remote access to the system",
          "Network and password documentation"
        ]
      },
      prices: ["network-ap"],
      automations: [],
      faq: [
        {
          q: { sr: "Da li mi treba novi internet paket?", ru: "Нужен ли новый тариф на интернет?", en: "Do I need a new internet plan?" },
          a: {
            sr: "Najčešće ne. Problem je obično u pokrivenosti i opremi unutar kuće, a ne u brzini paketa. Postojeći priključak provajdera zadržavamo, a mrežu iza njega gradimo kako treba.",
            ru: "Обычно нет. Проблема, как правило, в покрытии и оборудовании внутри дома, а не в скорости тарифа. Мы сохраняем ваше подключение к провайдеру и грамотно выстраиваем сеть за ним.",
            en: "Usually not. The problem is usually coverage and the equipment inside the house, not the speed of the plan. We keep your existing ISP connection and build the network behind it properly."
          }
        },
        {
          q: { sr: "Može li dobar Wi-Fi bez novih kablova?", ru: "Можно ли получить хороший Wi-Fi без новых кабелей?", en: "Can I get good Wi-Fi without new cables?" },
          a: {
            sr: "Može, uz mesh sistem koji se povezuje bežično, ali je kablovska veza između pristupnih tačaka uvek stabilnija i brža. Kablove često provlačimo kroz postojeće kanale ili spušteni plafon.",
            ru: "Да, с помощью беспроводной mesh-системы, но кабельное соединение между точками доступа всегда стабильнее и быстрее. Кабели мы часто тянем по существующим каналам или над подвесным потолком.",
            en: "Yes, with a wireless mesh system, but a cable link between access points is always more stable and faster. We often run cables through existing conduits or a suspended ceiling."
          }
        },
        {
          q: { sr: "Koliko košta podešavanje mreže?", ru: "Сколько стоит настройка сети?", en: "How much does a network setup cost?" },
          a: {
            sr: "Podešavanje mreže okvirno košta {{price:network-ap}} po pristupnoj tački. Broj tačaka određujemo merenjem signala na licu mesta.",
            ru: "Настройка сети стоит примерно {{price:network-ap}} за точку доступа. Сколько точек нужно, мы определяем замером сигнала на месте.",
            en: "A network setup costs roughly {{price:network-ap}} per access point. We determine how many access points you need by measuring the signal on site."
          }
        }
      ]
    },

    // ---------------------------------------------------------
    homeassistant: {
      title: {
        sr: "Home Assistant instalacija i podešavanje u Srbiji | Homely",
        ru: "Установка и настройка Home Assistant в Сербии | Homely",
        en: "Home Assistant installation & setup in Serbia | Homely"
      },
      description: {
        sr: "Instalacija i podešavanje Home Assistant-a: lokalni server, Zigbee uređaji, automatizacije, kontrolna tabla i daljinski pristup. Pametna kuća koja radi i bez interneta.",
        ru: "Установка и настройка Home Assistant: локальный сервер, устройства Zigbee, автоматизации, дашборды и удалённый доступ. Умный дом, который работает без интернета.",
        en: "Home Assistant installation and setup: local server, Zigbee devices, automations, dashboards and remote access. A smart home that keeps working without the internet."
      },
      h1: {
        sr: "Home Assistant instalacija i podešavanje",
        ru: "Установка и настройка Home Assistant",
        en: "Home Assistant installation and setup"
      },
      intro: {
        sr: "Home Assistant je otvorena platforma koja povezuje uređaje različitih proizvođača u jedan sistem i pokreće automatizacije lokalno, u vašem domu. Na njemu gradimo svaku instalaciju — a podešavamo ga i onima koji već imaju uređaje i žele da sve proradi zajedno.",
        ru: "Home Assistant — открытая платформа, которая объединяет устройства разных производителей в одну систему и выполняет автоматизации локально, у вас дома. На ней построена каждая наша установка, а ещё мы настраиваем её тем, у кого уже есть устройства и кто хочет, чтобы всё работало вместе.",
        en: "Home Assistant is an open platform that brings devices from different manufacturers into one system and runs automations locally, in your home. Every installation we do is built on it — and we also set it up for people who already own devices and want everything to work together."
      },
      sections: [
        {
          h: { sr: "Zašto lokalno", ru: "Почему локально", en: "Why local" },
          p: {
            sr: [
              "Većina pametnih uređaja iz prodavnice radi preko oblaka proizvođača: kada nestane interneta ili proizvođač ugasi servis, aplikacija prestaje da radi. Home Assistant radi na malom serveru u vašem objektu, pa svetla na pokret, alarmi i rasporedi rade i bez interneta, a podaci ostaju kod vas."
            ],
            ru: [
              "Большинство готовых умных устройств работают через облако производителя: когда пропадает интернет или производитель закрывает сервис, приложение перестаёт работать. Home Assistant работает на небольшом сервере у вас на объекте, поэтому свет по движению, сигнализация и расписания работают без интернета, а ваши данные остаются у вас."
            ],
            en: [
              "Most off-the-shelf smart devices run through the manufacturer's cloud: when the internet drops or the manufacturer shuts the service down, the app stops working. Home Assistant runs on a small server on your premises, so motion lights, alarms and schedules work without the internet, and your data stays with you."
            ]
          }
        },
        {
          h: { sr: "Jedan sistem za sve uređaje", ru: "Одна система для всех устройств", en: "One system for every device" },
          p: {
            sr: [
              "Shelly releji, Aqara i Xiaomi senzori, Sonoff utičnice, kamere, klima uređaji i televizori — sve se vidi u jednoj aplikaciji i može da se poveže u zajedničke automatizacije. Zigbee uređaje povezujemo preko Zigbee2MQTT-a, bez posebnog haba za svaki brend."
            ],
            ru: [
              "Реле Shelly, датчики Aqara и Xiaomi, розетки Sonoff, камеры, кондиционеры и телевизоры — всё отображается в одном приложении и связывается в общие автоматизации. Устройства Zigbee подключаются через Zigbee2MQTT, без отдельного хаба для каждого бренда."
            ],
            en: [
              "Shelly relays, Aqara and Xiaomi sensors, Sonoff plugs, cameras, air conditioners and TVs — everything shows up in one app and can be linked into shared automations. Zigbee devices are connected through Zigbee2MQTT, with no separate hub for each brand."
            ]
          }
        },
        {
          h: { sr: "Šta podešavamo", ru: "Что мы настраиваем", en: "What we set up" },
          p: {
            sr: [
              "Instaliramo Home Assistant na namenski uređaj, povezujemo vaše uređaje, pravimo preglednu kontrolnu tablu za telefon i zidni panel i podešavamo automatizacije prema vašim navikama, kao i bezbedan daljinski pristup. Postavljamo i automatske rezervne kopije, da se podešavanja nikada ne izgube.",
              "Ako ste sa Home Assistant-om već počeli sami, možemo da preuzmemo postojeću instalaciju, sredimo je i dodamo ono što nedostaje."
            ],
            ru: [
              "Мы устанавливаем Home Assistant на выделенное оборудование, подключаем ваши устройства, делаем понятный дашборд для телефона и настенной панели, строим автоматизации под ваши привычки и настраиваем безопасный удалённый доступ. Также настраиваем автоматические резервные копии, чтобы ваша конфигурация никогда не пропала.",
              "Если вы уже начали работать с Home Assistant самостоятельно, мы можем взять на себя существующую установку, навести порядок и добавить недостающее."
            ],
            en: [
              "We install Home Assistant on dedicated hardware, connect your devices, build a clear dashboard for your phone and wall panel, and set up automations around your routines along with secure remote access. We also configure automatic backups so your setup is never lost.",
              "If you've already started with Home Assistant yourself, we can take over the existing installation, tidy it up and add what's missing."
            ]
          }
        }
      ],
      includes: {
        sr: [
          "Namenski server za Home Assistant",
          "Zigbee koordinator i povezivanje uređaja (Zigbee2MQTT)",
          "Kontrolna tabla za telefon, tablet ili zidni panel",
          "Automatizacije prema vašim navikama",
          "Bezbedan daljinski pristup i obaveštenja",
          "Automatske rezervne kopije podešavanja"
        ],
        ru: [
          "Выделенный сервер Home Assistant",
          "Координатор Zigbee и подключение устройств (Zigbee2MQTT)",
          "Дашборд для телефона, планшета или настенной панели",
          "Автоматизации под ваши привычки",
          "Безопасный удалённый доступ и уведомления",
          "Автоматические резервные копии конфигурации"
        ],
        en: [
          "Dedicated Home Assistant server",
          "Zigbee coordinator and device pairing (Zigbee2MQTT)",
          "Dashboard for phone, tablet or wall panel",
          "Automations built around your routines",
          "Secure remote access and notifications",
          "Automatic configuration backups"
        ]
      },
      prices: ["ha-base", "automation"],
      automations: ["motion-light-camera", "vacation-mode"],
      faq: [
        {
          q: { sr: "Da li se za Home Assistant plaća pretplata?", ru: "Нужно ли платить подписку за Home Assistant?", en: "Do I have to pay a subscription for Home Assistant?" },
          a: {
            sr: "Ne. Home Assistant je besplatan softver otvorenog koda. Postoji i opciona plaćena usluga Home Assistant Cloud za jednostavniji daljinski pristup, ali nije obavezna — daljinski pristup možemo da podesimo i bez nje.",
            ru: "Нет. Home Assistant — бесплатное программное обеспечение с открытым исходным кодом. Есть необязательный платный сервис Home Assistant Cloud для более простого удалённого доступа, но он не нужен — мы можем настроить удалённый доступ и без него.",
            en: "No. Home Assistant is free, open-source software. There is an optional paid Home Assistant Cloud service for easier remote access, but it isn't required — we can set up remote access without it."
          }
        },
        {
          q: { sr: "Mogu li da zadržim uređaje koje već imam?", ru: "Можно ли оставить уже имеющиеся устройства?", en: "Can I keep the devices I already have?" },
          a: {
            sr: "U većini slučajeva da. Home Assistant podržava hiljade uređaja različitih proizvođača. Pre početka proveravamo vašu opremu i kažemo šta može da se poveže lokalno, a šta samo preko oblaka.",
            ru: "В большинстве случаев да. Home Assistant поддерживает тысячи устройств разных производителей. Перед началом работ мы проверяем ваше оборудование и сообщаем, что можно подключить локально, а что работает только через облако.",
            en: "In most cases, yes. Home Assistant supports thousands of devices from different manufacturers. Before we start we check your equipment and tell you what can be connected locally and what only works through the cloud."
          }
        },
        {
          q: { sr: "Koliko košta podešavanje Home Assistant-a?", ru: "Сколько стоит настройка Home Assistant?", en: "How much does a Home Assistant setup cost?" },
          a: {
            sr: "Osnovna konfiguracija Home Assistant-a košta {{price:ha-base}}, a svaki dodatni prilagođeni scenario automatizacije {{price:automation}}. Podešavanje Home Assistant-a uključeno je u sve pakete.",
            ru: "Базовая конфигурация Home Assistant стоит {{price:ha-base}}, а каждый дополнительный индивидуальный сценарий автоматизации — {{price:automation}}. Настройка Home Assistant входит в каждый пакет.",
            en: "A base Home Assistant configuration costs {{price:ha-base}}, and each additional custom automation scenario {{price:automation}}. Home Assistant setup is included in every package."
          }
        }
      ]
    },

    // ---------------------------------------------------------
    leak: {
      title: {
        sr: "Zaštita od curenja vode — senzori i automatski ventil | Homely",
        ru: "Защита от протечек — датчики и автоматический кран | Homely",
        en: "Water leak protection — sensors and automatic shut-off valve | Homely"
      },
      description: {
        sr: "Senzori curenja vode i motorni ventil koji automatski zatvara dovod vode. Zaštita kuhinje, kupatila, kotlarnice i vikendice od poplave. Ugradnja u Nišu i Srbiji.",
        ru: "Датчики протечки воды и моторизованный кран, который автоматически перекрывает подачу воды. Защита кухонь, ванных, котельных и загородных домов от затопления. Установка в Нише и Сербии.",
        en: "Water leak sensors and a motorised valve that automatically shuts off the water supply. Protects kitchens, bathrooms, boiler rooms and holiday homes from flooding. Installed in Niš and Serbia."
      },
      h1: {
        sr: "Zaštita od curenja vode i poplave",
        ru: "Защита от протечек и затопления",
        en: "Water leak and flood protection"
      },
      intro: {
        sr: "Pukla cev ispod sudopere ili crevo veš-mašine mogu za nekoliko sati da unište parket, nameštaj i plafon komšije ispod. Senzor curenja sa automatskim ventilom zatvara vodu za nekoliko sekundi — i kada niste kod kuće.",
        ru: "Прорванная труба под раковиной или лопнувший шланг стиральной машины за несколько часов могут испортить пол, мебель и потолок у соседей снизу. Датчик протечки с автоматическим краном перекрывает воду за секунды — даже когда вас нет дома.",
        en: "A burst pipe under the sink or a split washing machine hose can ruin floors, furniture and the ceiling of the neighbour below within hours. A leak sensor with an automatic valve shuts off the water within seconds — even when you're not home."
      },
      sections: [
        {
          h: { sr: "Kako radi", ru: "Как это работает", en: "How it works" },
          p: {
            sr: [
              "Male bežične senzore postavljamo na mesta gde voda najčešće curi: ispod sudopere, veš-mašine i mašine za sudove, bojlera, kotla i u kupatilu. Na glavni dovod vode ugrađujemo motorni ventil. Kada senzor oseti vodu, ventil se zatvara, oglašava se sirena, a vi dobijate obaveštenje na telefon."
            ],
            ru: [
              "Мы размещаем небольшие беспроводные датчики там, где протечки обычно начинаются: под раковиной, у стиральной и посудомоечной машин, у водонагревателя и котла, в ванной. Моторизованный кран устанавливается на основной подаче воды. Когда датчик обнаруживает воду, кран закрывается, звучит сирена, а на телефон приходит уведомление."
            ],
            en: [
              "We place small wireless sensors where leaks usually start: under the sink, washing machine and dishwasher, by the water heater and boiler, and in the bathroom. A motorised valve is fitted on the main water supply. When a sensor detects water the valve closes, a siren sounds and you get a notification on your phone."
            ]
          }
        },
        {
          h: { sr: "Vikendice i stanovi za izdavanje", ru: "Загородные дома и аренда", en: "Holiday homes and rentals" },
          p: {
            sr: [
              "Najveća šteta nastaje kada niko nije tu da primeti curenje. U vikendicama i stanovima za izdavanje sistem može i da zatvori vodu automatski kada objekat ostane prazan, i da prati temperaturu kako bi vas zimi upozorio na opasnost od smrzavanja cevi."
            ],
            ru: [
              "Самый большой ущерб случается, когда рядом никого нет. В загородных домах и сдаваемых квартирах система может также автоматически перекрывать воду, когда объект пуст, и следить за температурой, предупреждая об угрозе замерзания труб зимой."
            ],
            en: [
              "The worst damage happens when nobody is there to notice. In holiday homes and rental flats the system can also shut off the water automatically when the property is empty, and monitor temperature to warn you about the risk of frozen pipes in winter."
            ]
          }
        },
        {
          h: { sr: "Radi i bez interneta", ru: "Работает без интернета", en: "Works without the internet" },
          p: {
            sr: [
              "Senzori i ventil komuniciraju lokalno preko Home Assistant-a, pa zaštita radi i kada nestane interneta. Sistem redovno proverava baterije senzora i na vreme vam javlja kada neku treba zameniti."
            ],
            ru: [
              "Датчики и кран общаются локально через Home Assistant, поэтому защита работает, даже когда нет интернета. Система регулярно проверяет батарейки датчиков и заранее сообщает, когда одну нужно заменить."
            ],
            en: [
              "Sensors and the valve talk locally through Home Assistant, so protection works even when the internet is down. The system checks sensor batteries regularly and tells you in good time when one needs replacing."
            ]
          }
        }
      ],
      includes: {
        sr: [
          "Procena mesta sa rizikom od curenja",
          "Bežični senzori curenja vode",
          "Motorni ventil na glavnom dovodu vode",
          "Sirena i obaveštenje na telefon",
          "Automatsko zatvaranje vode u režimu odsustva",
          "Praćenje baterija i ispravnosti senzora"
        ],
        ru: [
          "Оценка мест риска протечек",
          "Беспроводные датчики протечки воды",
          "Моторизованный кран на основной подаче воды",
          "Сирена и уведомление на телефон",
          "Автоматическое перекрытие в режиме отсутствия",
          "Контроль заряда батареек и состояния датчиков"
        ],
        en: [
          "Assessment of leak-risk spots",
          "Wireless water leak sensors",
          "Motorised valve on the main water supply",
          "Siren and phone notification",
          "Automatic shut-off in away mode",
          "Battery and sensor health monitoring"
        ]
      },
      prices: ["leak-valve"],
      automations: ["vacation-mode"],
      faq: [
        {
          q: { sr: "Da li za ugradnju ventila treba vodoinstalater?", ru: "Нужен ли сантехник, чтобы установить кран?", en: "Do I need a plumber to fit the valve?" },
          a: {
            sr: "Motorni ventil se najčešće postavlja na postojeći ventil glavnog dovoda. Ako je potrebna izmena cevi, radove usklađujemo sa vodoinstalaterom, a ventil sami povezujemo i podešavamo.",
            ru: "Моторизованный кран обычно ставится на существующий основной запорный кран. Если нужно изменить трубопровод, мы согласуем работы с сантехником, а подключение и настройку крана делаем сами.",
            en: "The motorised valve is usually mounted on the existing main shut-off valve. If the pipework needs changing, we coordinate with a plumber, and we connect and configure the valve ourselves."
          }
        },
        {
          q: { sr: "Šta ako senzor javi lažnu uzbunu?", ru: "Что, если датчик даст ложную тревогу?", en: "What if a sensor raises a false alarm?" },
          a: {
            sr: "Senzori reaguju samo na direktan dodir sa vodom, pa su lažne uzbune retke. Posle provere ventil se ponovo otvara iz aplikacije ili ručno.",
            ru: "Датчики реагируют только на прямой контакт с водой, поэтому ложные тревоги редки. После проверки вы открываете кран из приложения или вручную.",
            en: "The sensors only react to direct contact with water, so false alarms are rare. After checking, you reopen the valve from the app or by hand."
          }
        },
        {
          q: { sr: "Koliko košta zaštita od curenja?", ru: "Сколько стоит защита от протечек?", en: "How much does leak protection cost?" },
          a: {
            sr: "Senzor curenja sa motornim ventilom okvirno košta {{price:leak-valve}}. Paket Home uključuje senzore curenja u kuhinji i kupatilu i počinje od {{package:home}}.",
            ru: "Датчик протечки с моторизованным краном стоит примерно {{price:leak-valve}}. Пакет Home включает датчики протечки на кухне и в ванной и стоит от {{package:home}}.",
            en: "A leak sensor with a motorised valve costs roughly {{price:leak-valve}}. The Home package includes leak sensors in the kitchen and bathroom and starts from {{package:home}}."
          }
        }
      ]
    },

    // ---------------------------------------------------------
    support: {
      title: {
        sr: "Održavanje i podrška za pametnu kuću i video nadzor | Homely",
        ru: "Обслуживание и поддержка умного дома и видеонаблюдения | Homely",
        en: "Maintenance & support for smart homes and CCTV | Homely"
      },
      description: {
        sr: "Daljinski nadzor sistema, ažuriranja, rezervne kopije i pomoć kada nešto ne radi. Podrška za pametne kuće i video nadzor, kao i za postojeće Home Assistant sisteme.",
        ru: "Удалённый мониторинг системы, обновления, резервные копии и помощь, когда что-то перестало работать. Поддержка умного дома и видеонаблюдения, а также уже существующих установок Home Assistant.",
        en: "Remote system monitoring, updates, backups and help when something stops working. Support for smart homes and CCTV, as well as existing Home Assistant setups."
      },
      h1: {
        sr: "Održavanje i podrška posle instalacije",
        ru: "Обслуживание и поддержка после установки",
        en: "Maintenance and support after installation"
      },
      intro: {
        sr: "Pametna kuća nije uređaj koji se kupi i zaboravi. Softver se ažurira, baterije se troše, a navike ukućana menjaju. Održavanje znači da sistem i posle godinu ili dve radi jednako pouzdano kao prvog dana.",
        ru: "Умный дом — это не то, что покупают и забывают. Софт обновляется, батарейки садятся, а домашние привычки меняются. Обслуживание означает, что система работает так же надёжно через год-два, как и в первый день.",
        en: "A smart home isn't something you buy and forget. Software gets updated, batteries run down and household routines change. Maintenance means the system works as reliably after a year or two as it did on day one."
      },
      sections: [
        {
          h: { sr: "Šta obuhvata", ru: "Что входит", en: "What's covered" },
          p: {
            sr: [
              "Stanje sistema pratimo na daljinu: da li su server i kamere dostupni, da li se snimci čuvaju, da li neki senzor ima slabu bateriju. Ažuriranja Home Assistant-a i uređaja instaliramo kontrolisano, posle provere, kako ažuriranje ne bi pokvarilo postojeće automatizacije."
            ],
            ru: [
              "Мы удалённо следим за системой: доступны ли сервер и камеры, сохраняются ли записи, не разряжена ли батарейка у какого-либо датчика. Обновления Home Assistant и устройств устанавливаются контролируемо, после проверки, чтобы обновление не сломало существующие автоматизации."
            ],
            en: [
              "We monitor the system remotely: whether the server and cameras are reachable, whether recordings are being saved, whether any sensor has a low battery. Home Assistant and device updates are installed in a controlled way, after checking, so an update doesn't break existing automations."
            ]
          }
        },
        {
          h: { sr: "Ako brinete zbog sistema bez clouda", ru: "Если пугает система без облака", en: "If a system without a cloud worries you" },
          p: {
            sr: [
              "Lokalni sistem ne znači da se snalazite sami. Po potrebi ugovaramo paket tehničke podrške: osnovni ({{price:monitoring}} mesečno) obuhvata daljinski nadzor, proverena ažuriranja i kontrolu rezervnih kopija; prošireni ({{price:monitoring-plus}} mesečno) dodaje odgovor u roku od jednog radnog dana i do 1 sat izmena na daljinu. Izlasci na teren se naplaćuju posebno. Podrška nije obavezna."
            ],
            ru: [
              "Локальная система не значит «разбирайтесь сами». При необходимости подключаем пакет технической поддержки: базовый ({{price:monitoring}} в месяц) — удалённый мониторинг, обновления после проверки и контроль резервных копий; расширенный ({{price:monitoring-plus}} в месяц) добавляет ответ в течение рабочего дня и до 1 часа удалённых изменений. Выезды оплачиваются отдельно. Поддержка не обязательна."
            ],
            en: [
              "Local doesn't mean you're on your own. If you need it, we offer a technical support plan: basic ({{price:monitoring}} a month) covers remote monitoring, checked updates and backup control; extended ({{price:monitoring-plus}} a month) adds a reply within one business day and up to 1 hour of remote changes. On-site visits are billed separately. Support is optional."
            ]
          }
        },
        {
          h: { sr: "Kada nešto ne radi", ru: "Когда что-то перестало работать", en: "When something stops working" },
          p: {
            sr: [
              "Većinu problema rešavamo na daljinu, bez dolaska. Ako je potrebna zamena uređaja ili intervencija na licu mesta, dogovaramo termin. Pišite nam na email ili Telegram — odgovaramo u toku radnog vremena."
            ],
            ru: [
              "Большинство проблем решаются удалённо, без выезда. Если устройство нужно заменить или требуется приезд, мы согласуем время. Пишите на почту или в Telegram — отвечаем в рабочие часы."
            ],
            en: [
              "Most issues are resolved remotely, without a visit. If a device needs replacing or someone needs to come out, we arrange a time. Email us or message us on Telegram — we respond during working hours."
            ]
          }
        },
        {
          h: { sr: "Izmene i proširenja", ru: "Изменения и расширения", en: "Changes and extensions" },
          p: {
            sr: [
              "Možemo da napravimo i manje izmene: novi raspored grejanja, drugačiju scenu osvetljenja ili dodatno obaveštenje. Kada poželite novu sobu, kameru ili senzor, sistem proširujemo bez zamene postojeće opreme."
            ],
            ru: [
              "Мы также вносим небольшие изменения: новое расписание отопления, другую сцену освещения или дополнительное уведомление. Когда вы захотите добавить комнату, камеру или датчик, мы расширим систему без замены существующего оборудования."
            ],
            en: [
              "We can also make smaller changes: a new heating schedule, a different lighting scene or an extra notification. When you want to add a room, camera or sensor, we extend the system without replacing existing equipment."
            ]
          }
        }
      ],
      includes: {
        sr: [
          "Daljinski nadzor servera, kamera i senzora",
          "Kontrolisana ažuriranja softvera i uređaja",
          "Redovne rezervne kopije podešavanja",
          "Upozorenja na slabe baterije i kvarove",
          "Pomoć preko emaila i Telegrama",
          "Proširenje sistema po potrebi"
        ],
        ru: [
          "Удалённый мониторинг сервера, камер и датчиков",
          "Контролируемое обновление ПО и устройств",
          "Регулярные резервные копии конфигурации",
          "Оповещения о низком заряде батареек и неисправностях",
          "Помощь по почте и в Telegram",
          "Расширение системы по мере необходимости"
        ],
        en: [
          "Remote monitoring of server, cameras and sensors",
          "Controlled software and device updates",
          "Regular configuration backups",
          "Alerts for low batteries and faults",
          "Help by email and Telegram",
          "System extensions when you need them"
        ]
      },
      prices: ["monitoring", "monitoring-plus"],
      automations: [],
      faq: [
        {
          q: { sr: "Da li je podrška uključena u pakete?", ru: "Входит ли поддержка в пакеты?", en: "Is support included in the packages?" },
          a: {
            sr: "Da. Paket Home uključuje godinu dana daljinskog nadzora i podrške, a paket Premium dve godine. Starter ne uključuje podršku, samo 2 nedelje besplatnog otklanjanja kvarova posle instalacije: ako se nešto pokvari, popravićemo. To ne menja garanciju na opremu niti vaša zakonska prava. Posle toga podrška može da se nastavi na mesečnom nivou.",
            ru: "Да. Пакет Home включает один год удалённого мониторинга и поддержки, а пакет Premium — два года. В Starter поддержка не входит, только 2 недели бесплатного устранения неполадок после установки: если что-то сломается, исправим. Это не отменяет гарантию на оборудование и ваши права по закону. После этого поддержку можно продолжить помесячно.",
            en: "Yes. The Home package includes one year of remote monitoring and support, and the Premium package two years. Starter includes no support, only 2 weeks of free fixes after installation: if something breaks, we fix it. This does not replace the equipment warranty or your statutory rights. After that, support can continue on a monthly basis."
          }
        },
        {
          q: { sr: "Da li održavate sisteme koje niste vi instalirali?", ru: "Обслуживаете ли вы системы, которые не устанавливали?", en: "Do you maintain systems you didn't install?" },
          a: {
            sr: "Da, ako je sistem zasnovan na Home Assistant-u ili na uređajima koje možemo lokalno da povežemo. Prvo pregledamo postojeću instalaciju i kažemo šta treba srediti.",
            ru: "Да, если система построена на Home Assistant или на устройствах, которые мы можем подключить локально. Сначала мы изучаем существующую установку и сообщаем, что нужно привести в порядок.",
            en: "Yes, if the system is based on Home Assistant or on devices we can connect locally. We review the existing installation first and tell you what needs sorting out."
          }
        },
        {
          q: { sr: "Koliko košta održavanje?", ru: "Сколько стоит обслуживание?", en: "How much does maintenance cost?" },
          a: {
            sr: "Mesečni daljinski nadzor košta {{price:monitoring}}, proširena podrška {{price:monitoring-plus}}. Intervencije na licu mesta i proširenja dogovaramo posebno.",
            ru: "Ежемесячный удалённый мониторинг стоит {{price:monitoring}}, расширенная поддержка — {{price:monitoring-plus}}. Выезды на объект и расширения оцениваются отдельно.",
            en: "Monthly remote monitoring costs {{price:monitoring}}, extended support {{price:monitoring-plus}}. On-site visits and extensions are quoted separately."
          }
        }
      ]
    }
  },

  // ---------------------------------------------------------
  // СТРАНИЦА НИША (локальное SEO)
  // ---------------------------------------------------------
  region: {
    slug: { sr: "pametna-kuca-nis", ru: "umnyj-dom-nis", en: "smart-home-nis" },
    title: {
      sr: "Pametna kuća i video nadzor u Nišu | Homely",
      ru: "Умный дом и видеонаблюдение в Нише, Сербия | Homely",
      en: "Smart home & CCTV installation in Niš, Serbia | Homely"
    },
    description: {
      sr: "Ugradnja pametne kuće i video nadzora u Nišu i okolini: pametno osvetljenje, kamere, grejanje, brave i Home Assistant. Besplatan obilazak objekta i jasna ponuda.",
      ru: "Установка умного дома и видеонаблюдения в Нише и окрестностях: умное освещение, камеры, отопление, замки и Home Assistant. Бесплатный выезд на объект и понятный расчёт.",
      en: "Smart home and CCTV installation in Niš and the surrounding area: smart lighting, cameras, heating, locks and Home Assistant. Free site visit and a clear quote."
    },
    h1: {
      sr: "Pametna kuća i video nadzor u Nišu",
      ru: "Установка умного дома и видеонаблюдения в Нише",
      en: "Smart home and CCTV installation in Niš"
    },
    intro: {
      sr: "Homely je iz Niša. Projektujemo i ugrađujemo pametne kuće, video nadzor i kućne mreže za stanove, porodične kuće, vikendice i firme u Nišu i okolini — a za veće projekte radimo i u ostatku Srbije.",
      ru: "Homely работает из Ниша. Мы проектируем и устанавливаем умные дома, видеонаблюдение и домашние сети для квартир, частных домов, дач и бизнеса в Нише и окрестностях, а для крупных проектов — и в других частях Сербии.",
      en: "Homely is based in Niš. We design and install smart homes, CCTV and home networks for apartments, family houses, weekend homes and businesses in Niš and the surrounding area — and for larger projects, elsewhere in Serbia too."
    },
    sections: [
      {
        h: { sr: "Lokalno — i doslovno", ru: "Локально — в прямом смысле", en: "Local — literally" },
        p: {
          sr: [
            "Pošto smo u Nišu, obilazak objekta je besplatan i lako ga zakazujemo, a kada nešto zatreba posle ugradnje, ne čekate da majstor dođe iz drugog grada.",
            "Lokalni smo i u tehničkom smislu: sistemi koje ugrađujemo rade na Home Assistant-u u vašem objektu, a ne preko stranih servera. Svetla, grejanje i alarmi rade i kada nestane interneta."
          ],
          ru: [
            "Поскольку мы в Нише, выезд на объект бесплатный и легко назначается, а если после установки вам что-то понадобится, вам не придётся ждать мастера из другого города.",
            "Мы локальны и в техническом смысле: установленные нами системы работают на Home Assistant у вас на объекте, а не на зарубежных серверах. Свет, отопление и сигнализация продолжают работать, когда пропадает интернет."
          ],
          en: [
            "Because we're in Niš, the site visit is free and easy to arrange, and if you need anything after installation you're not waiting for someone to come from another city.",
            "We're local in the technical sense too: the systems we install run on Home Assistant on your premises, not on foreign servers. Lights, heating and alarms keep working when the internet goes down."
          ]
        }
      },
      {
        h: { sr: "Stan u novogradnji ili starija kuća", ru: "Квартира в новостройке или старый дом", en: "New-build flat or older house" },
        p: {
          sr: [
            "Ako kupujete stan u novogradnji, to je idealan trenutak da se pametno osvetljenje, mreža i kamere isplaniraju pre završnih radova — tada je ugradnja najjednostavnija i najjeftinija.",
            "U starijim kućama i stanovima biramo bežična rešenja i koristimo postojeće razvodne kutije, kako bi štemovanja bilo što manje. Mnogo toga može da se uradi bez ikakvih građevinskih radova."
          ],
          ru: [
            "Если вы покупаете квартиру в новостройке, это идеальный момент, чтобы спланировать умное освещение, сеть и камеры до чистовой отделки — тогда установка проще и дешевле всего.",
            "В старых домах и квартирах мы выбираем беспроводные решения и используем существующие монтажные коробки, чтобы свести штробление стен к минимуму. Многое можно сделать вообще без строительных работ."
          ],
          en: [
            "If you're buying a new-build apartment, that's the ideal moment to plan smart lighting, networking and cameras before the finishing works — that's when installation is simplest and cheapest.",
            "In older houses and apartments we choose wireless solutions and use the existing junction boxes to keep wall chasing to a minimum. A lot can be done without any building work at all."
          ]
        }
      }
    ],
    areasTitle: { sr: "Gde radimo", ru: "Где мы работаем", en: "Where we work" },
    areasLead: {
      sr: "Dolazimo na teritoriji grada Niša i u okolna mesta:",
      ru: "Мы обслуживаем город Ниш и ближайшие населённые пункты:",
      en: "We cover the city of Niš and nearby towns:"
    },
    // Проверьте и поправьте список под свой реальный район работы
    areas: {
      sr: ["Niš — Medijana, Palilula, Pantelej, Crveni Krst", "Niška Banja", "Aleksinac", "Doljevac", "Merošina", "Gadžin Han", "Svrljig"],
      ru: [
        "Ниш — Медиана, Палилула, Пантелей, Црвени-Крст",
        "Нишка-Баня",
        "Алексинац",
        "Долевац",
        "Мерошина",
        "Гаджин-Хан",
        "Сврлиг"
      ],
      en: ["Niš — Medijana, Palilula, Pantelej, Crveni Krst", "Niška Banja", "Aleksinac", "Doljevac", "Merošina", "Gadžin Han", "Svrljig"]
    },
    areasNote: {
      sr: "Za veće projekte dogovaramo dolazak i u druge delove Srbije.",
      ru: "Для крупных проектов мы также выезжаем в другие части Сербии.",
      en: "For larger projects we also travel to other parts of Serbia."
    },
    faq: [
      {
        q: { sr: "Da li je obilazak objekta u Nišu besplatan?", ru: "Бесплатен ли выезд на объект в Нише?", en: "Is the site visit in Niš free?" },
        a: {
          sr: "Da. Dolazimo, pogledamo objekat i razgovaramo o tome šta vam je potrebno, bez obaveze. Posle obilaska u roku od 48 sati dobijate pisanu ponudu sa spiskom uređaja i cenama.",
          ru: "Да. Мы приезжаем, осматриваем объект и обсуждаем, что вам нужно, без обязательств. В течение 48 часов после выезда вы получаете письменное предложение со списком устройств и ценами.",
          en: "Yes. We come over, look at the property and talk through what you need, with no obligation. Within 48 hours of the visit you receive a written proposal with a device list and prices."
        }
      },
      {
        q: { sr: "Koliko traje ugradnja?", ru: "Сколько занимает установка?", en: "How long does installation take?" },
        a: {
          sr: "Paket Starter obično se ugradi za jedan dan. Paketi Home i Premium obično traju 2–4 dana, u zavisnosti od veličine objekta i potrebe za novim kablovima.",
          ru: "Пакет Starter обычно устанавливается за один день. Пакеты Home и Premium обычно занимают 2–4 дня в зависимости от размера объекта и необходимости новой проводки.",
          en: "A Starter package is usually installed in one day. Home and Premium packages usually take 2–4 days, depending on the size of the property and whether new cabling is needed."
        }
      },
      {
        q: { sr: "Da li radite i za firme?", ru: "Работаете ли вы с бизнесом?", en: "Do you work with businesses too?" },
        a: {
          sr: "Da. Za lokale, kancelarije i magacine radimo video nadzor, kontrolu pristupa, mrežu i automatizaciju osvetljenja i grejanja.",
          ru: "Да. Для магазинов, офисов и складов мы устанавливаем видеонаблюдение, контроль доступа, сети и автоматизацию освещения и отопления.",
          en: "Yes. For shops, offices and warehouses we install CCTV, access control, networking and lighting and heating automation."
        }
      }
    ]
  },

  // ---------------------------------------------------------
  // ЧТО ТАКОЕ УМНЫЙ ДОМ / HOME ASSISTANT (информационная страница)
  // ---------------------------------------------------------
  guide: {
    slug: { sr: "sta-je-pametna-kuca", ru: "chto-takoe-umnyj-dom", en: "what-is-a-smart-home" },
    title: {
      sr: "Šta je pametna kuća i Home Assistant — prednosti i mane | Homely",
      ru: "Что такое умный дом и Home Assistant — плюсы и минусы по сравнению с облаком | Homely",
      en: "What is a smart home and Home Assistant — pros and cons vs cloud | Homely"
    },
    description: {
      sr: "Šta je pametna kuća, čemu služi i šta je Home Assistant. Iskren pregled prednosti i mana lokalnog sistema u poređenju sa oblak servisima.",
      ru: "Что такое умный дом, для чего он нужен и что такое Home Assistant. Честный разбор плюсов и минусов локальной системы по сравнению с облачными сервисами.",
      en: "What a smart home is, what it's for and what Home Assistant is. An honest look at the pros and cons of a local system compared with cloud services."
    },
    h1: {
      sr: "Šta je pametna kuća i zašto Home Assistant",
      ru: "Что такое умный дом и почему Home Assistant",
      en: "What is a smart home, and why Home Assistant"
    },
    intro: {
      sr: "Kratak i iskren vodič: šta pametna kuća zapravo jeste, čemu služi, šta je Home Assistant i u čemu je lokalni sistem bolji — a u čemu lošiji — od oblak servisa proizvođača.",
      ru: "Короткий и честный путеводитель: что такое умный дом на самом деле, для чего он нужен, что такое Home Assistant и в чём локальная система лучше — и хуже — облачных сервисов производителей.",
      en: "A short, honest guide: what a smart home actually is, what it's for, what Home Assistant is, and where a local system is better — and worse — than manufacturers' cloud services."
    },
    sections: [
      {
        h: { sr: "Šta je pametna kuća", ru: "Что такое умный дом", en: "What is a smart home" },
        p: {
          sr: [
            "Pametna kuća je dom u kome uređaji — svetla, grejanje, brave, kamere, senzori, roletne, utičnice — nisu odvojeni, već su povezani u jedan sistem i mogu da rade zajedno. Umesto da svaki uređaj ima svoj prekidač ili svoju aplikaciju, jedan „mozak“ zna šta se u kući dešava i reaguje na to.",
            "Razlika između „pametnog uređaja“ i „pametne kuće“ je važna. Sijalica koju palite iz telefona je pametan uređaj. Pametna kuća je kada se svetlo u hodniku samo upali noću kada senzor registruje pokret, a grejanje se smanji kada svi napuste stan."
          ],
          ru: [
            "Умный дом — это дом, в котором устройства — освещение, отопление, замки, камеры, датчики, шторы, розетки — не разрозненны, а объединены в одну систему и могут работать вместе. Вместо того чтобы у каждого устройства был свой выключатель или своё приложение, единый «мозг» знает, что происходит в доме, и реагирует на это.",
            "Разница между «умным устройством» и «умным домом» важна. Лампочка, которую вы включаете с телефона, — умное устройство. Умный дом — это когда свет в коридоре сам включается ночью, если датчик заметил движение, а отопление снижается, когда все ушли."
          ],
          en: [
            "A smart home is a home where devices — lights, heating, locks, cameras, sensors, blinds, sockets — aren't separate, but connected into one system and able to work together. Instead of every device having its own switch or its own app, a single “brain” knows what's happening in the house and reacts to it.",
            "The difference between a “smart device” and a “smart home” matters. A bulb you switch on from your phone is a smart device. A smart home is when the hallway light comes on by itself at night when a sensor detects motion, and the heating turns down when everyone has left."
          ]
        }
      },
      {
        h: { sr: "Čemu služi pametna kuća", ru: "Для чего нужен умный дом", en: "What a smart home is for" },
        p: {
          sr: [
            "Komfor: svetla, roletne i klima rade po scenarijima (jutro, film, noć) bez ručnog upravljanja, a sve je dostupno iz jedne aplikacije ili sa običnog zidnog prekidača.",
            "Ušteda: grejanje i klima rade po rasporedu i prisustvu ljudi, prozori otvoreni usred zime se prijavljuju, a potrošnja struje se prati i vidi se šta je troši najviše.",
            "Bezbednost: video nadzor, senzori pokreta i otvaranja vrata, detektori dima i curenja vode. Najveća vrednost je upozorenje na vreme — poruka na telefon pre nego što voda dođe do komšije ispod.",
            "Kontrola na daljinu: provera da li su vrata zaključana, upravljanje grejanjem pre povratka sa puta i režim odsustva koji simulira da je neko kod kuće."
          ],
          ru: [
            "Комфорт: свет, шторы и кондиционер работают по сценам (утро, кино, ночь) без ручного управления, а всё доступно из одного приложения или с обычного настенного выключателя.",
            "Экономия: отопление и кондиционирование следуют расписанию и реальному присутствию людей, открытое зимой окно попадает в уведомления, а расход электроэнергии отслеживается, и видно, что потребляет больше всего.",
            "Безопасность: видеонаблюдение, датчики движения и открытия дверей, датчики дыма и протечек воды. Главная ценность — раннее предупреждение: уведомление на телефон раньше, чем вода дойдёт до соседей снизу.",
            "Удалённое управление: проверка, заперта ли дверь, настройка отопления перед возвращением из поездки и режим отсутствия, имитирующий, что дома кто-то есть."
          ],
          en: [
            "Comfort: lights, blinds and air conditioning follow scenes (morning, movie, night) without manual control, and everything is available from one app or from an ordinary wall switch.",
            "Savings: heating and A/C follow a schedule and who is actually home, a window left open in winter gets reported, and electricity use is tracked so you can see what consumes the most.",
            "Safety: CCTV, motion and door sensors, smoke and water-leak detectors. The biggest value is an early warning — a phone alert before the water reaches your downstairs neighbour.",
            "Remote control: checking that the door is locked, adjusting the heating before you get back from a trip, and an away mode that makes the house look occupied."
          ]
        }
      },
      {
        h: { sr: "Šta je Home Assistant", ru: "Что такое Home Assistant", en: "What is Home Assistant" },
        p: {
          sr: [
            "Home Assistant je besplatan sistem otvorenog koda za upravljanje pametnom kućom. Radi na malom računaru u vašem domu (na primer mini PC-ju ili Raspberry Pi-ju) i povezuje uređaje različitih proizvođača u jedan sistem sa jednom aplikacijom i jednim skupom automatizacija. Razvija ga velika međunarodna zajednica, a projekat pripada neprofitnoj fondaciji Open Home Foundation.",
            "Podržava hiljade uređaja i više od dve hiljade integracija: Zigbee i Matter uređaje, Wi-Fi uređaje, kamere, pametne brave, klime, solarne invertere i mnogo toga drugog. Zbog toga ne morate da birate jednog proizvođača — uređaje biramo prema potrebi i ceni, a ne prema tome koja ih aplikacija podržava.",
            "Automatizacije se izvršavaju lokalno, na samom uređaju u vašoj kući. Internet je potreban za daljinski pristup i vremensku prognozu, ali ne i da bi se svetlo upalilo."
          ],
          ru: [
            "Home Assistant — бесплатная платформа умного дома с открытым исходным кодом. Она работает на небольшом компьютере у вас дома (например, на мини-ПК или Raspberry Pi) и объединяет устройства разных производителей в одну систему с одним приложением и единым набором автоматизаций. Её разрабатывает большое международное сообщество, а проект принадлежит некоммерческому фонду Open Home Foundation.",
            "Она поддерживает тысячи устройств и более двух тысяч интеграций: устройства Zigbee и Matter, Wi-Fi-устройства, камеры, умные замки, кондиционеры, солнечные инверторы и многое другое. Это значит, что вам не нужно выбирать одного производителя — мы подбираем устройства по потребностям и цене, а не по тому, какое приложение их поддерживает.",
            "Автоматизации выполняются локально, на устройстве у вас дома. Интернет нужен для удалённого доступа и прогноза погоды, но не для того, чтобы включился свет."
          ],
          en: [
            "Home Assistant is a free, open-source smart home platform. It runs on a small computer in your home (for example a mini PC or a Raspberry Pi) and ties devices from different manufacturers into one system with one app and one set of automations. It's developed by a large international community, and the project is owned by the non-profit Open Home Foundation.",
            "It supports thousands of devices and more than two thousand integrations: Zigbee and Matter devices, Wi-Fi devices, cameras, smart locks, air conditioners, solar inverters and much more. That means you don't have to pick one manufacturer — we choose devices by need and price, not by which app happens to support them.",
            "Automations are executed locally, on the box in your house. The internet is needed for remote access and weather forecasts, but not for a light to switch on."
          ]
        }
      },
      {
        h: { sr: "Kada oblak ima smisla, a kada ne", ru: "Когда облако имеет смысл, а когда нет", en: "When the cloud makes sense, and when it doesn't" },
        p: {
          sr: [
            "Oblak servisi proizvođača (aplikacije poput Tuya Smart ili Mi Home, Google Home, Alexa) su dobar izbor za nekoliko uređaja: ugradnja traje deset minuta, ništa se ne održava, a za osnovne scenarije to je sasvim dovoljno.",
            "Problemi počinju kada uređaja ima više, kada su od različitih proizvođača ili kada sistem treba da radi pouzdano godinama. Tada zavisite od tuđih servera: ako proizvođač promeni uslove, uvede pretplatu ili ugasi servis, uređaji koje ste platili prestaju da rade onako kako ste ih kupili."
          ],
          ru: [
            "Облачные сервисы производителей (приложения вроде Tuya Smart или Mi Home, Google Home, Alexa) — хороший выбор для нескольких устройств: настройка занимает десять минут, ничего не нужно обслуживать, а для базовых сценариев этого вполне достаточно.",
            "Проблемы начинаются, когда устройств больше, когда они от разных производителей или когда система должна надёжно работать годами. Тогда вы зависите от чужих серверов: если производитель меняет условия, вводит подписку или закрывает сервис, оплаченные вами устройства перестают работать так, как вы их покупали."
          ],
          en: [
            "Manufacturers' cloud services (apps such as Tuya Smart or Mi Home, Google Home, Alexa) are a good choice for a handful of devices: setup takes ten minutes, there's nothing to maintain, and for basic scenarios that's plenty.",
            "The problems start when there are more devices, when they come from different manufacturers, or when the system needs to work reliably for years. Then you depend on someone else's servers: if the manufacturer changes the terms, introduces a subscription or shuts the service down, the devices you paid for stop working the way you bought them."
          ]
        }
      }
    ],
    summaryTitle: { sr: "Ukratko", ru: "Коротко", en: "In short" },
    summary: {
      sr: [
        "Pametna kuća = uređaji povezani u jedan sistem koji sam reaguje.",
        "Služi za komfor, uštedu, bezbednost i kontrolu na daljinu.",
        "Home Assistant je besplatan sistem otvorenog koda koji radi lokalno u vašoj kući.",
        "Lokalni sistem je pouzdaniji i privatniji, ali traži stručnu postavku i održavanje."
      ],
      ru: [
        "Умный дом = устройства, объединённые в одну систему, которая реагирует сама.",
        "Он нужен для комфорта, экономии, безопасности и удалённого управления.",
        "Home Assistant — бесплатная система с открытым исходным кодом, работающая локально у вас дома.",
        "Локальная система надёжнее и приватнее, но требует грамотной настройки и обслуживания."
      ],
      en: [
        "Smart home = devices connected into one system that reacts on its own.",
        "It's for comfort, savings, safety and remote control.",
        "Home Assistant is a free, open-source system that runs locally in your home.",
        "A local system is more reliable and more private, but needs expert setup and maintenance."
      ]
    },
    compare: {
      eyebrow: { sr: "Poređenje", ru: "Сравнение", en: "Comparison" },
      title: { sr: "Home Assistant ili oblak servisi proizvođača", ru: "Home Assistant или облачные сервисы производителей", en: "Home Assistant vs manufacturers' cloud services" },
      lead: {
        sr: "Nijedno rešenje nije savršeno. Evo šta dobijate i šta plaćate u oba slučaja.",
        ru: "Ни один подход не идеален. Вот что вы получаете и за что платите в каждом случае.",
        en: "Neither approach is perfect. Here's what you gain and what you pay in each case."
      },
      prosTitle: { sr: "Prednosti Home Assistant-a", ru: "Преимущества Home Assistant", en: "Home Assistant advantages" },
      pros: {
        sr: [
          "Radi i bez interneta — automatizacije se izvršavaju u vašoj kući.",
          "Podaci i snimci kamera ostaju kod vas, a ne na tuđim serverima.",
          "Nema obaveznih pretplata ni naknada po uređaju.",
          "Jedan sistem za uređaje različitih proizvođača, bez vezivanja za jednu aplikaciju.",
          "Brz odziv — komanda ne putuje preko servera u drugoj državi.",
          "Neuporedivo fleksibilnije automatizacije nego u aplikacijama proizvođača.",
          "Otvoreni kod: sistem ne nestaje kada neka firma promeni poslovni model."
        ],
        ru: [
          "Работает без интернета — автоматизации выполняются внутри вашего дома.",
          "Ваши данные и записи камер остаются у вас, а не на чужих серверах.",
          "Никаких обязательных подписок и платы за каждое устройство.",
          "Одна система для устройств разных производителей, без привязки к одному приложению.",
          "Быстрый отклик — команда не ходит через сервер в другой стране.",
          "Гораздо более гибкие автоматизации, чем позволяют приложения производителей.",
          "Открытый исходный код: система не исчезнет, когда компания изменит бизнес-модель."
        ],
        en: [
          "Works without the internet — automations run inside your house.",
          "Your data and camera footage stay with you, not on someone else's servers.",
          "No mandatory subscriptions or per-device fees.",
          "One system for devices from different manufacturers, with no lock-in to a single app.",
          "Fast response — a command doesn't travel through a server in another country.",
          "Far more flexible automations than manufacturers' apps allow.",
          "Open source: the system doesn't disappear when a company changes its business model."
        ]
      },
      consTitle: { sr: "Nedostaci Home Assistant-a", ru: "Недостатки Home Assistant", en: "Home Assistant drawbacks" },
      cons: {
        sr: [
          "Početna postavka je složenija — potrebno je znanje ili stručnjak.",
          "Vi ste odgovorni za sistem: ažuriranja, rezervne kopije i hardver.",
          "Potreban je poseban uređaj (mini PC ili Raspberry Pi) koji radi non-stop.",
          "Daljinski pristup treba podesiti (VPN, ili plaćena opcija Home Assistant Cloud).",
          "Ažuriranja povremeno menjaju ponašanje pojedinih integracija.",
          "Glasovni asistenti i neke „fensi“ funkcije proizvođača rade slabije ili traže dodatno podešavanje."
        ],
        ru: [
          "Первоначальная настройка сложнее — нужны знания или специалист.",
          "Вы отвечаете за систему: обновления, резервные копии и оборудование.",
          "Нужно отдельное устройство (мини-ПК или Raspberry Pi), работающее круглосуточно.",
          "Удалённый доступ нужно настраивать (VPN или платная опция Home Assistant Cloud).",
          "Обновления иногда меняют поведение отдельных интеграций.",
          "Голосовые ассистенты и некоторые фирменные функции производителей работают хуже или требуют дополнительной настройки."
        ],
        en: [
          "Initial setup is more involved — it takes knowledge or a specialist.",
          "You're responsible for the system: updates, backups and hardware.",
          "It needs a dedicated device (mini PC or Raspberry Pi) running around the clock.",
          "Remote access has to be set up (a VPN, or the paid Home Assistant Cloud option).",
          "Updates occasionally change the behaviour of individual integrations.",
          "Voice assistants and some manufacturer-specific features work less well or need extra configuration."
        ]
      },
      cloudNote: {
        sr: "Oblak servisi su, naravno, jednostavniji za početak: nema dodatnog uređaja, nema održavanja, a aplikacija proizvođača je obično uglađena. Njihove slabosti su zavisnost od interneta i servera proizvođača, mogućnost da funkcije postanu plaćene ili da servis bude ugašen, privatnost podataka i slaba saradnja između različitih brendova.",
        ru: "Облачные сервисы, конечно, проще для старта: не нужно дополнительное устройство, нет обслуживания, а приложение производителя обычно отполировано. Их слабые места — зависимость от интернета и серверов производителя, риск того, что функции станут платными или сервис закроют, приватность данных и плохая совместимость между разными брендами.",
        en: "Cloud services are, of course, easier to start with: no extra device, no maintenance, and the manufacturer's app is usually polished. Their weaknesses are dependence on the internet and the manufacturer's servers, the chance that features become paid or the service is shut down, data privacy, and poor cooperation between different brands."
      },
      tableTitle: { sr: "Pregled po kriterijumima", ru: "Сравнение по критериям", en: "Side by side" },
      tableHead: {
        sr: ["Kriterijum", "Home Assistant (lokalno)", "Oblak proizvođača"],
        ru: [
          "Критерий",
          "Home Assistant (локально)",
          "Облако производителя"
        ],
        en: ["Criterion", "Home Assistant (local)", "Manufacturer cloud"]
      },
      rows: [
        { c: { sr: "Rad bez interneta", ru: "Работа без интернета", en: "Works offline" }, ha: { sr: "Da", ru: "Да", en: "Yes" }, cloud: { sr: "Često ne", ru: "Часто нет", en: "Often not" } },
        { c: { sr: "Privatnost podataka", ru: "Приватность данных", en: "Data privacy" }, ha: { sr: "Podaci kod vas", ru: "Данные остаются у вас", en: "Data stays with you" }, cloud: { sr: "Podaci na serverima proizvođača", ru: "Данные на серверах производителя", en: "Data on the vendor's servers" } },
        { c: { sr: "Pretplata", ru: "Подписка", en: "Subscription" }, ha: { sr: "Nije obavezna", ru: "Не обязательна", en: "Not required" }, cloud: { sr: "Moguća, uslovi se mogu menjati", ru: "Возможна, условия могут меняться", en: "Possible, terms can change" } },
        { c: { sr: "Uređaji različitih brendova", ru: "Устройства разных брендов", en: "Mixed brands" }, ha: { sr: "Jedan sistem", ru: "Одна система", en: "One system" }, cloud: { sr: "Svaki brend ima svoju aplikaciju", ru: "У каждого бренда своё приложение", en: "Each brand has its own app" } },
        { c: { sr: "Fleksibilnost automatizacija", ru: "Гибкость автоматизаций", en: "Automation flexibility" }, ha: { sr: "Veoma velika", ru: "Очень высокая", en: "Very high" }, cloud: { sr: "Ograničena aplikacijom", ru: "Ограничена приложением", en: "Limited by the app" } },
        { c: { sr: "Početna postavka", ru: "Первоначальная настройка", en: "Initial setup" }, ha: { sr: "Zahteva stručnost", ru: "Требует опыта", en: "Needs expertise" }, cloud: { sr: "Jednostavna", ru: "Простая", en: "Simple" } },
        { c: { sr: "Održavanje", ru: "Обслуживание", en: "Maintenance" }, ha: { sr: "Ažuriranja i rezervne kopije", ru: "Обновления и резервные копии", en: "Updates and backups" }, cloud: { sr: "Radi proizvođač", ru: "Выполняет производитель", en: "Handled by the vendor" } },
        { c: { sr: "Dugovečnost", ru: "Долговечность", en: "Longevity" }, ha: { sr: "Ne zavisi od jedne firme", ru: "Не зависит от одной компании", en: "Doesn't depend on one company" }, cloud: { sr: "Zavisi od odluke proizvođača", ru: "Зависит от решений производителя", en: "Depends on the vendor's decisions" } }
      ],
      closing: {
        sr: "Zato većinu našeg posla čini upravo ono što je Home Assistant-ov slabiji deo: mi radimo početnu postavku i kasnije održavanje, a vi dobijate sistem koji radi lokalno i bez brige o ažuriranjima.",
        ru: "Поэтому большая часть нашей работы — это как раз слабая сторона Home Assistant: мы делаем первоначальную настройку и дальнейшее обслуживание, а вы получаете систему, которая работает локально, и вам не нужно думать об обновлениях.",
        en: "That's why most of our work is exactly Home Assistant's weaker side: we do the initial setup and the ongoing maintenance, and you get a system that runs locally without worrying about updates."
      }
    },
    faq: [
      {
        q: { sr: "Da li mi je potreban stalni internet za pametnu kuću?", ru: "Нужен ли для умного дома постоянный интернет?", en: "Do I need a constant internet connection for a smart home?" },
        a: {
          sr: "Sa Home Assistant-om ne. Svetla, grejanje, senzori i alarmi rade lokalno. Internet je potreban samo za funkcije kao što su daljinski pristup i vremenska prognoza.",
          ru: "С Home Assistant — нет. Свет, отопление, датчики и сигнализация работают локально. Интернет нужен только для таких вещей, как удалённый доступ и прогноз погоды.",
          en: "Not with Home Assistant. Lights, heating, sensors and alarms run locally. The internet is only needed for things like remote access and weather forecasts."
        }
      },
      {
        q: { sr: "Da li je Home Assistant besplatan?", ru: "Бесплатен ли Home Assistant?", en: "Is Home Assistant free?" },
        a: {
          sr: "Softver je besplatan i otvorenog koda. Plaćate uređaj na kome radi i, ako želite, opcionalni Home Assistant Cloud za jednostavan daljinski pristup. Naš rad na postavci i održavanju se naplaćuje prema cenovniku.",
          ru: "Программа бесплатная и с открытым исходным кодом. Вы платите за устройство, на котором она работает, и, при желании, за Home Assistant Cloud для простого удалённого доступа. Наша работа по настройке и обслуживанию оплачивается по прайс-листу.",
          en: "The software is free and open source. You pay for the device it runs on and, optionally, for Home Assistant Cloud for easy remote access. Our setup and maintenance work is billed according to the price list."
        }
      },
      {
        q: { sr: "Može li da se zadrži postojeća oprema?", ru: "Можно ли оставить имеющиеся устройства?", en: "Can I keep my existing devices?" },
        a: {
          sr: "Najčešće da. Zbog velikog broja integracija većina pametnih uređaja se uključuje u isti sistem. Pre ponude proverimo šta već imate i šta od toga ima smisla zadržati.",
          ru: "В большинстве случаев да. Благодаря большому числу интеграций большинство умных устройств можно добавить в ту же систему. Перед расчётом мы проверяем, что у вас уже есть и что стоит оставить.",
          en: "Most of the time, yes. Thanks to the large number of integrations, most smart devices can be added to the same system. Before quoting, we check what you already have and what's worth keeping."
        }
      }
    ]
  }
};

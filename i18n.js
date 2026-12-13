/*
 * gSMP site translations.
 *
 * How it works:
 *  - English is the source language and lives directly in the HTML.
 *  - Any element with data-i18n="key" is translated using LANGS[lang][key]
 *    (HTML allowed, e.g. <strong>). Missing keys fall back to the English text.
 *  - data-i18n-attr="attr:key;attr2:key2" translates attributes.
 *  - To add a language: add an entry to LANGUAGES and a dictionary to LANGS.
 *
 * Language choice: ?lang=xx  >  saved choice  >  browser language  >  English.
 */
(() => {
  const LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'pl', label: 'Polski' },
    { code: 'ru', label: 'Русский' }
  ];
  const STORAGE_KEY = 'gsmp-language';
  const page = document.body.dataset.page || 'home';
  const codes = LANGUAGES.map(l => l.code);

  const LANGS = {
    en: {
    "notice.kicker": "Important announcement",
    "notice.title": "Server shutdown notice",
    "notice.body": "The server is shutting down as of September 1, 2026. Thank you to everyone who played and made this world what it was.",
    "notice.ok": "Continue to site",
    "notice.kicker2": "Notice:",
    "notice.bar": "The server is shutting down as of September 1, 2026. Thank you to everyone who played!",
      "ui.nav": "Toggle navigation",
      "ui.closecrypto": "Close crypto details",
      "ui.home": "gSMP home",
      "ui.language": "Language",
      "title.home": "gSMP - A Free, No Pay-to-Win Minecraft SMP",
      "title.donate": "Donate to gSMP",
      "desc.home": "gSMP is a free-to-play, vanilla-inspired Minecraft SMP with zero pay-to-win, run on high-end hardware and funded entirely by the owner. Everyone is welcome."
    },
    pl: {
      "notice.kicker": "Ważne ogłoszenie",
      "notice.title": "Zamknięcie serwera",
      "notice.body": "Serwer zostaje zamknięty z dniem 1 września 2026. Dziękujemy wszystkim, którzy grali i tworzyli ten świat.",
      "notice.ok": "Przejdź do strony",
      "notice.kicker2": "Uwaga:",
      "notice.bar": "Serwer zostaje zamknięty z dniem 1 września 2026. Dziękujemy wszystkim za wspólną grę!",
      "nav.home": "Start",
      "nav.about": "O serwerze",
      "nav.features": "Funkcje",
      "nav.economy": "Ekonomia",
      "nav.gallery": "Galeria",
      "nav.community": "Społeczność",
      "nav.donate": "Wesprzyj",
      "pill.lgbtq": "Przyjazny LGBTQ+",
      "pill.online": "Serwer online",
      "hero.tagline": "SMP inspirowany vanillą, ale zbudowany inaczej. <strong>W 100% darmowy</strong>, <strong>bez pay-to-win</strong> i w całości prowadzony przez społeczność.",
      "hero.discord": "💬 Dołącz do Discorda",
      "about.eyebrow": "O serwerze",
      "about.title": "To nie jest zwykły SMP",
      "about.p1": "gSMP powstał z prostego założenia: prawdziwy serwer survival w stylu vanilla nie powinien pobierać opłat od graczy, by działać. Żadnych sklepów z rangami, kosmetyków za paywallem ani „wspierających” bonusów dających przewagę w grze. Każda przewaga na gSMP jest zdobywana grą - nigdy kupowana.",
      "about.p2": "Cały serwer działa na wydajnym sprzęcie i jest w całości opłacany przez właściciela. Dzięki temu mniej decyzji podejmuje się po to, by wycisnąć pieniądze z graczy, a więcej dlatego, że są dobre dla świata i żyjącej w nim społeczności.",
      "about.p3": "Niezależnie od tego, czy dopiero zaczynasz survival, czy grasz od czasów alfy, jesteś nowy na serwerze czy wracasz jako weteran - jest tu miejsce dla Ciebie. <strong style=\"color:var(--text)\">Każdy jest mile widziany.</strong>",
      "badge.free": "✓ W 100% darmowy",
      "badge.nop2w": "✓ Nigdy żadnego pay-to-win",
      "badge.hw": "⚙ Wydajny sprzęt",
      "badge.solo": "♥ Finansowany przez jedną osobę",
      "badge.welcome": "🌍 Każdy mile widziany",
      "feat.eyebrow": "Rozgrywka",
      "feat.title": "Vanilla w sercu, z niezbędnymi dodatkami",
      "feat.sub": "gSMP zachowuje esencję Minecrafta i dodaje komendy poprawiające komfort gry, których potrzebuje każdy dobry SMP - nic ponad to i nic, co psuje rozgrywkę.",
      "feat.rtp.t": "Losowa teleportacja",
      "feat.rtp.p": "Przenieś się na świeży, niezajęty teren, gdy potrzebujesz nowego miejsca do budowy, kopania albo po prostu ucieczki od spawnu.",
      "feat.tpa.t": "Prośby o teleportację",
      "feat.tpa.p": "Wyślij prośbę do dowolnego gracza online i spotkajcie się natychmiast po jej akceptacji. Koniec z bieganiem przez całą mapę.",
      "feat.auc.t": "Serwerowy dom aukcyjny",
      "feat.auc.p": "Wystawiaj przedmioty dla całego serwera i pozwól innym graczom licytować. Uczciwy, publiczny rynek - bez podejrzanych transakcji poza serwerem.",
      "feat.shop.t": "Sklep graczy i serwera",
      "feat.shop.p": "Kupuj i sprzedawaj przedmioty serwera po uczciwych, regulowanych cenach, kiedy tylko chcesz - za walutę zdobytą w grze.",
      "feat.van.t": "Świat przede wszystkim vanilla",
      "feat.van.p": "Bez niestandardowych przedmiotów i wymyślnych pluginów zmieniających rozgrywkę - tylko Minecraft z wygładzonymi krawędziami multiplayera.",
      "feat.fair.t": "Uczciwy z założenia",
      "feat.fair.p": "Każda z powyższych komend i funkcji jest dostępna dla wszystkich graczy na równych zasadach. Nic z tej listy nie jest sprzedawane za prawdziwe pieniądze.",
      "eco.eyebrow": "Ekonomia graczy",
      "eco.title": "Ekonomia w grze, bez pay-to-win",
      "eco.sub": "Ekonomia gSMP opiera się wyłącznie na walucie i przedmiotach zdobywanych w grze - nigdy na prawdziwych pieniądzach. Oto jak współpracują oba systemy.",
      "eco.shop.t": "Sklep serwerowy",
      "eco.shop.p": "Sklep serwerowy z podstawowymi przedmiotami po stałych, regulowanych cenach, aby rynek nigdy nie wymknął się spod kontroli.",
      "eco.shop.l1": "Kupuj i sprzedawaj przedmioty serwera w dowolnej chwili, bez aukcji",
      "eco.shop.l2": "Ceny są dobierane tak, by były uczciwe zarówno dla nowych, jak i doświadczonych graczy",
      "eco.shop.l3": "Idealny do szybkiego uzupełnienia zapasów między budową a kopaniem",
      "eco.auc.t": "Dom aukcyjny",
      "eco.auc.p": "Serwerowy system aukcji dla przedmiotów, których nie obejmuje sklep - rzadkich dropów, całych stacków łupów czy wszystkiego, co jest warte więcej dla właściwego kupca.",
      "eco.auc.l1": "Wystaw przedmiot i pozwól graczom licytować tyle, ile jest dla nich naprawdę wart",
      "eco.auc.l2": "Wszystko jest widoczne dla całego serwera - pełna przejrzystość",
      "eco.auc.l3": "Tylko waluta zdobyta w grze - nic tu nie kupisz za prawdziwe pieniądze",
      "gal.eyebrow": "Galeria",
      "gal.title": "Świat wart odkrycia",
      "gal.sub": "Kilka zdjęć prezentujących lobby gSMP - WKRÓTCE!",
      "gal.soon": "WKRÓTCE",
      "com.eyebrow": "Społeczność",
      "com.title": "Każdy jest mile widziany",
      "com.p1": "Dopiero zaczynasz w Minecrafcie, wracasz po latach albo jesteś weteranem redstone, który widział już wszystko - gSMP ma być miejscem, do którego każdy może wskoczyć i poczuć się jak u siebie. Bez gatekeepingu i elitaryzmu, po prostu społeczność budująca razem świat.",
      "com.p2": "Przyprowadź znajomego, dołącz solo, zadawaj pytania na czacie - ktoś zawsze wskaże Ci właściwy kierunek.",
      "chat.j1": "→ Steve dołączył do gry",
      "chat.m1": "ktoś ma czas pomóc dokończyć most przy spawnie?",
      "chat.m2": "witaj Steve! weź sprzęt ze starter kitu",
      "chat.j2": "→ Notch dołączył do gry",
      "chat.m3": "ta budowla jest szalona, kto to zrobił",
      "chat.m4": "projekt społeczności, zajęło jakieś 3 weekendy xd",
      "chat.m5": "sprawdź /shop, rano uzupełniliśmy diamenty",
      "chat.j3": "→ Robin dołączył do gry",
      "don.eyebrow": "Utrzymaj serwer przy życiu",
      "don.title": "Wesprzyj gSMP",
      "don.p": "gSMP jest w całości finansowany przez właściciela - żaden gracz nigdy nie zapłacił za przewagę i to się nie zmieni. Jednak wydajny sprzęt, hosting, kopie zapasowe i bieżące zarządzanie kosztują co miesiąc prawdziwe pieniądze. Jeśli chcesz pomóc pokryć te koszty, będziemy wdzięczni. Nigdy nie jest to wymagane.",
      "don.b1": "💰 100% trafia na serwer i hosting",
      "don.b2": "🛡 Bez rang, bonusów i pay-to-win",
      "don.b3": "♥ Całkowicie dobrowolne - w zamian tylko wdzięczność",
      "don.btn": "💛 Wesprzyj gSMP",
      "don.pledge": "Przeczytaj naszą deklarację bez P2W",
      "foot.tag": "Darmowy SMP inspirowany vanillą, bez pay-to-win, zawsze otwarty dla każdego.",
      "foot.welcome": "Przyjazny LGBTQ+. Każdy należy do tego miejsca.",
      "foot.server": "Serwer",
      "foot.support": "Wsparcie",
      "foot.rules": "Zasady",
      "foot.contact": "Kontakt",
      "foot.legal": "gSMP nie jest powiązany z Mojang Studios ani Microsoftem. Minecraft jest znakiem towarowym Mojang Synergies AB.",
      "dn.eyebrow": "Wesprzyj świat",
      "dn.h1": "Utrzymaj gSMP<br>online i pozwól mu rosnąć.",
      "dn.copy": "gSMP pozostaje <strong>darmowy</strong> i <strong>bez pay-to-win</strong>. Nigdy tego nie zmienimy. Dobrowolne wsparcie pomaga jednak pokryć realne koszty stojące za światem, od sprzętu po kopie zapasowe.",
      "dn.c1": "W 100% dobrowolne",
      "dn.c2": "Bez rang i bonusów",
      "dn.c3": "Stworzony dla społeczności",
      "dn.choose": "Wybierz formę wsparcia",
      "dn.every": "Każdy blok się liczy.",
      "dn.sub": "Wybierz opcję, która Ci odpowiada. To gotowe do podłączenia miejsca na linki płatności, z których chcesz korzystać.",
      "dn.label": "Na co idzie wsparcie",
      "dn.hw": "Sprzęt i hosting",
      "dn.hwp": "Darowizny pozwalają utrzymać serwer szybki, niezawodny, zabezpieczony kopiami zapasowymi i dostępny dla wszystkich.",
      "dn.ways": "Sposoby wsparcia",
      "dn.crypto": "Krypto",
      "dn.cryptod": "Zobacz adresy kryptowalut",
      "dn.open": "Otwórz",
      "dn.more": "Więcej opcji wkrótce.",
      "dn.pledge": "Deklaracja gSMP",
      "dn.nocomp": "Wsparcie bez kompromisów.",
      "dn.nocompsub": "Serwer pozostaje uczciwy niezależnie od tego, czy wesprzesz go, czy nie wydasz ani grosza.",
      "dn.p1t": "Brak przewag w grze",
      "dn.p1": "Darowizny nigdy nie odblokowują rang, przedmiotów, komend ani żadnej innej przewagi w survivalu.",
      "dn.p2t": "Przejrzyste wydatki",
      "dn.p2": "Wsparcie jest przeznaczone na hosting, sprzęt, kopie zapasowe i koszty utrzymania gSMP online.",
      "dn.p3t": "Zawsze dobrowolne",
      "dn.p3": "Każdy ma takie same doświadczenie. Twój czas, budowle i obecność liczą się tak samo.",
      "dn.mk": "Adresy przykładowe",
      "dn.mf": "Zastąp te przykłady zweryfikowanymi adresami portfeli przed przyjmowaniem darowizn.",
      "dn.fcopy": "Darmowy SMP inspirowany vanillą, bez pay-to-win. Finansowany przez jedną osobę, otwarty dla każdego.",
      "dn.fbot": "© 2026 gSMP. Brak powiązań z Mojang Studios ani Microsoftem.",
      "ui.nav": "Przełącz nawigację",
      "ui.closecrypto": "Zamknij szczegóły krypto",
      "ui.home": "Strona główna gSMP",
      "ui.language": "Język",
      "title.home": "gSMP - Darmowy serwer Minecraft SMP bez pay-to-win",
      "title.donate": "Wesprzyj gSMP",
      "desc.home": "gSMP to darmowy serwer Minecraft SMP inspirowany vanillą, bez pay-to-win, działający na wydajnym sprzęcie i w całości finansowany przez właściciela. Każdy jest mile widziany."
    },
    ru: {
      "notice.kicker": "Важное объявление",
      "notice.title": "Закрытие сервера",
      "notice.body": "Сервер закрывается с 1 сентября 2026 года. Спасибо всем, кто играл и сделал этот мир таким, каким он был.",
      "notice.ok": "Перейти на сайт",
      "notice.kicker2": "Внимание:",
      "notice.bar": "Сервер закрывается с 1 сентября 2026 года. Спасибо всем, кто играл!",
      "nav.home": "Главная",
      "nav.about": "О сервере",
      "nav.features": "Возможности",
      "nav.economy": "Экономика",
      "nav.gallery": "Галерея",
      "nav.community": "Сообщество",
      "nav.donate": "Поддержать",
      "pill.lgbtq": "Дружелюбен к LGBTQ+",
      "pill.online": "Сервер онлайн",
      "hero.tagline": "SMP в духе ванильного Minecraft, но с особым подходом. <strong>Полностью бесплатный</strong>, <strong>без pay-to-win</strong> и целиком управляемый сообществом.",
      "hero.discord": "💬 Зайти в Discord",
      "about.eyebrow": "О сервере",
      "about.title": "Это не обычный SMP",
      "about.p1": "gSMP начался с простой идеи: настоящему ванильному survival-серверу не нужно брать деньги с игроков, чтобы работать. Никаких магазинов рангов, косметики за paywall и «бонусов для спонсоров», дающих преимущество в игре. Каждое преимущество на gSMP зарабатывается игрой - и никогда не покупается.",
      "about.p2": "Весь сервер работает на мощном оборудовании и полностью оплачивается владельцем. Это значит, что меньше решений принимается ради выкачивания денег из игроков и больше - потому что они хороши для мира и живущего в нём сообщества.",
      "about.p3": "Новичок ли ты в survival или играешь с альфы, впервые на сервере или вернувшийся ветеран - для тебя здесь есть место. <strong style=\"color:var(--text)\">Здесь рады всем.</strong>",
      "badge.free": "✓ Полностью бесплатно",
      "badge.nop2w": "✓ Никакого pay-to-win",
      "badge.hw": "⚙ Мощное оборудование",
      "badge.solo": "♥ Один спонсор",
      "badge.welcome": "🌍 Рады всем",
      "feat.eyebrow": "Игровой процесс",
      "feat.title": "Vanilla в основе, всё необходимое внутри",
      "feat.sub": "gSMP сохраняет оригинальный игровой опыт Minecraft и добавляет удобные команды, нужные любому хорошему SMP - ничего лишнего и ничего, что ломает игру.",
      "feat.rtp.t": "Случайная телепортация",
      "feat.rtp.p": "Перенесись на нетронутую территорию, когда нужно новое место для постройки, добычи или просто чтобы уйти подальше от спавна.",
      "feat.tpa.t": "Запросы на телепортацию",
      "feat.tpa.p": "Отправь запрос любому игроку онлайн и встретьтесь сразу, как только он примет. Больше не нужно бегать через всю карту.",
      "feat.auc.t": "Аукцион сервера",
      "feat.auc.p": "Выставляй предметы на весь сервер, а другие игроки будут делать ставки. Честный открытый рынок - без сомнительных сделок на стороне.",
      "feat.shop.t": "Магазин игроков и сервера",
      "feat.shop.p": "Покупай и продавай предметы сервера по честным регулируемым ценам в любое время - за игровую валюту, которую ты зарабатываешь.",
      "feat.van.t": "Мир в духе vanilla",
      "feat.van.p": "Никаких кастомных предметов и странных плагинов, меняющих игру - только Minecraft с отшлифованными углами мультиплеера.",
      "feat.fair.t": "Честность по замыслу",
      "feat.fair.p": "Каждая команда и функция выше доступна всем игрокам на равных. Ничего из этого списка никогда не продаётся за реальные деньги.",
      "eco.eyebrow": "Экономика игроков",
      "eco.title": "Игровая экономика без pay-to-win",
      "eco.sub": "Экономика gSMP построена исключительно на валюте и предметах, заработанных в игре - никогда на реальных деньгах. Вот как работают две системы вместе.",
      "eco.shop.t": "Магазин сервера",
      "eco.shop.p": "Серверный магазин с основными предметами по фиксированным регулируемым ценам, чтобы рынок не выходил из-под контроля.",
      "eco.shop.l1": "Покупай и продавай предметы сервера в любое время, без аукциона",
      "eco.shop.l2": "Цены регулируются так, чтобы быть честными и для новичков, и для ветеранов",
      "eco.shop.l3": "Отлично подходит для быстрого пополнения запасов между стройкой и добычей",
      "eco.auc.t": "Аукцион",
      "eco.auc.p": "Серверная система аукционов для предметов, которых нет в магазине - редкого дропа, стаков добычи или всего, что стоит больше для нужного покупателя.",
      "eco.auc.l1": "Выставь предмет и дай игрокам предложить ту цену, которую он для них действительно стоит",
      "eco.auc.l2": "Всё видно всему серверу - полная прозрачность",
      "eco.auc.l3": "Только игровая валюта - здесь ничего не покупается за реальные деньги",
      "gal.eyebrow": "Галерея",
      "gal.title": "Мир, который стоит исследовать",
      "gal.sub": "Несколько снимков лобби gSMP - СКОРО!",
      "gal.soon": "СКОРО",
      "com.eyebrow": "Сообщество",
      "com.title": "Здесь рады всем",
      "com.p1": "Новичок в Minecraft, вернулся спустя годы или ветеран редстоуна, который видел всё - gSMP создан как место, где любой может освоиться и почувствовать себя как дома. Без вахтёров и элитарности - просто сообщество, которое вместе строит мир.",
      "com.p2": "Приходи с другом или один, задавай вопросы в чате - кто-нибудь всегда подскажет, куда двигаться.",
      "chat.j1": "→ Steve зашёл в игру",
      "chat.m1": "кто-нибудь свободен помочь достроить мост у спавна?",
      "chat.m2": "добро пожаловать, Steve! возьми снаряжение из стартового набора",
      "chat.j2": "→ Notch зашёл в игру",
      "chat.m3": "эта постройка просто безумие, кто это сделал",
      "chat.m4": "проект сообщества, ушло примерно 3 выходных лол",
      "chat.m5": "глянь /shop, сегодня утром пополнили алмазы",
      "chat.j3": "→ Robin зашёл в игру",
      "don.eyebrow": "Поддержи работу сервера",
      "don.title": "Поддержать gSMP",
      "don.p": "gSMP полностью финансируется владельцем - ни один игрок никогда не платил за преимущество, и это не изменится. Но мощное оборудование, хостинг, резервные копии и повседневное администрирование стоят реальных денег каждый месяц. Если хочешь помочь покрыть эти расходы - мы будем благодарны. Это никогда не обязательно.",
      "don.b1": "💰 100% идёт на сервер и хостинг",
      "don.b2": "🛡 Без рангов, бонусов и pay-to-win",
      "don.b3": "♥ Полностью добровольно - в ответ только благодарность",
      "don.btn": "💛 Поддержать gSMP",
      "don.pledge": "Прочитать наше обещание без P2W",
      "foot.tag": "Бесплатный SMP в духе vanilla, без pay-to-win, всегда открытый для всех.",
      "foot.welcome": "Дружелюбны к LGBTQ+. Здесь место каждому.",
      "foot.server": "Сервер",
      "foot.support": "Поддержка",
      "foot.rules": "Правила",
      "foot.contact": "Контакты",
      "foot.legal": "gSMP не связан с Mojang Studios или Microsoft. Minecraft - торговая марка Mojang Synergies AB.",
      "dn.eyebrow": "Поддержи мир",
      "dn.h1": "Помоги gSMP<br>работать и расти.",
      "dn.copy": "gSMP остаётся <strong>бесплатным</strong> и <strong>без pay-to-win</strong>. Мы никогда этого не изменим. Однако добровольная поддержка помогает покрывать реальные расходы на мир - от оборудования до резервных копий.",
      "dn.c1": "Полностью добровольно",
      "dn.c2": "Без рангов и бонусов",
      "dn.c3": "Создан для сообщества",
      "dn.choose": "Выбери способ поддержки",
      "dn.every": "Каждый блок помогает.",
      "dn.sub": "Выбери подходящий вариант. Это готовые к подключению заглушки для платёжных ссылок, которые ты хочешь использовать.",
      "dn.label": "Куда идёт поддержка",
      "dn.hw": "Оборудование и хостинг",
      "dn.hwp": "Пожертвования идут на то, чтобы сервер оставался быстрым, надёжным, с резервными копиями и доступным для всех.",
      "dn.ways": "Способы поддержки",
      "dn.crypto": "Криптовалюта",
      "dn.cryptod": "Показать адреса криптовалют",
      "dn.open": "Открыть",
      "dn.more": "Другие способы скоро появятся.",
      "dn.pledge": "Обещание gSMP",
      "dn.nocomp": "Поддержка без компромиссов.",
      "dn.nocompsub": "Сервер остаётся честным, независимо от того, жертвуешь ты или не тратишь ни копейки.",
      "dn.p1t": "Никаких игровых преимуществ",
      "dn.p1": "Пожертвования никогда не открывают ранги, предметы, команды или любое другое преимущество в survival.",
      "dn.p2t": "Прозрачные расходы",
      "dn.p2": "Поддержка идёт на хостинг, оборудование, резервные копии и расходы на то, чтобы gSMP работал.",
      "dn.p3t": "Всегда добровольно",
      "dn.p3": "У всех одинаковый игровой опыт. Твоё время, постройки и присутствие значат не меньше.",
      "dn.mk": "Адреса-заглушки",
      "dn.mf": "Замени эти заглушки проверенными адресами кошельков перед приёмом пожертвований.",
      "dn.fcopy": "Бесплатный SMP в духе vanilla, без pay-to-win. Финансируется одним человеком, открыт для всех.",
      "dn.fbot": "© 2026 gSMP. Не связан с Mojang Studios или Microsoft.",
      "ui.nav": "Переключить навигацию",
      "ui.closecrypto": "Закрыть данные о криптовалюте",
      "ui.home": "Главная страница gSMP",
      "ui.language": "Язык",
      "title.home": "gSMP - бесплатный Minecraft SMP без pay-to-win",
      "title.donate": "Поддержать gSMP",
      "desc.home": "gSMP - бесплатный Minecraft SMP в духе vanilla, без pay-to-win, на мощном оборудовании и полностью на средства владельца. Рады всем."
    }
  };

  // Remember the English source text/attributes straight from the DOM.
  const textNodes = [...document.querySelectorAll('[data-i18n]')];
  const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')];
  textNodes.forEach(el => { el._en = el.innerHTML; });
  attrNodes.forEach(el => {
    el._attrs = el.dataset.i18nAttr.split(';').map(pair => {
      const [attr, key] = pair.split(':');
      return { attr, key, en: el.getAttribute(attr) };
    });
  });
  const enText = {};
  textNodes.forEach(el => { enText[el.dataset.i18n] = el._en; });

  let current = 'en';
  const t = (key, lang = current) =>
    (LANGS[lang] && LANGS[lang][key]) || LANGS.en[key] || enText[key] || key;

  const apply = (lang = current) => {
    current = lang;
    textNodes.forEach(el => {
      const value = (LANGS[lang] && LANGS[lang][el.dataset.i18n]) || el._en;
      if (el.innerHTML !== value) el.innerHTML = value;
    });
    attrNodes.forEach(el => el._attrs.forEach(({ attr, key, en }) => {
      el.setAttribute(attr, (LANGS[lang] && LANGS[lang][key]) || en);
    }));
    document.documentElement.lang = lang;
    window.dispatchEvent(new Event('gsmp:language'));
    document.title = t('title.' + page, lang);
    const meta = document.querySelector('meta[name="description"]');
    if (meta && LANGS.en['desc.' + page]) meta.content = t('desc.' + page, lang);
    document.querySelectorAll('[data-lang-current]').forEach(el => { el.textContent = lang.toUpperCase(); });
    const langBtn = document.querySelector('.lang-btn');
    if (langBtn) langBtn.setAttribute('aria-label', t('ui.language', lang));
    document.querySelectorAll('.lang-menu button').forEach(b => {
      b.setAttribute('aria-checked', String(b.dataset.lang === lang));
    });
  };

  const detect = () => {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    if (codes.includes(fromUrl)) return fromUrl;
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (codes.includes(saved)) return saved;
    for (const l of navigator.languages || [navigator.language]) {
      const short = String(l || '').toLowerCase().split('-')[0];
      if (codes.includes(short)) return short;
    }
    return 'en';
  };

  const setLanguage = (lang) => {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    apply(lang);
  };

  // Language switcher: a small dropdown in the header.
  const host = document.querySelector('[data-lang-switch]');
  if (host) {
    host.innerHTML =
      '<button type="button" class="lang-btn" aria-haspopup="true" aria-expanded="false">◎ <span data-lang-current></span></button>' +
      '<ul class="lang-menu" role="menu"></ul>';
    const btn = host.querySelector('.lang-btn');
    const menu = host.querySelector('.lang-menu');
    LANGUAGES.forEach(({ code, label }) => {
      const li = document.createElement('li');
      li.setAttribute('role', 'none');
      li.innerHTML = '<button type="button" role="menuitemradio" aria-checked="false"></button>';
      const b = li.firstChild;
      b.dataset.lang = code;
      b.lang = code;
      b.textContent = label;
      menu.appendChild(li);
    });
    const toggle = (open) => {
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    };
    btn.addEventListener('click', e => { e.stopPropagation(); toggle(!menu.classList.contains('open')); });
    menu.addEventListener('click', e => {
      const b = e.target.closest('button[data-lang]');
      if (!b) return;
      setLanguage(b.dataset.lang);
      toggle(false);
    });
    document.addEventListener('click', () => toggle(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  }

  apply(detect());

  window.gsmpI18n = { t, apply: () => apply(current), setLanguage, get language() { return current; } };
})();

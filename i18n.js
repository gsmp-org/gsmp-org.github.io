(() => {
  const languages = [
    { code: 'pl', label: 'Polski' },
    { code: 'ru', label: 'Русский' },
    { code: 'en', label: 'English' }
  ];
  const storageKey = 'nsmp-language';
  const page = document.body.dataset.page || 'home';
  const translations = {
    pl: {
      '. We will never change that however optional support helps cover the real costs behind the world, from hardware to backups.': '. Nigdy tego nie zmienimy, jednak dobrowolne wsparcie pomaga pokryć koszty sprzętu, hostingu i kopii zapasowych.', 'A free, vanilla-inspired SMP with zero pay-to-win. Funded by one person, open to everyone.': 'Darmowy SMP inspirowany vanilla, bez pay-to-win. Finansowany przez jedną osobę, otwarty dla każdego.', 'LGBTQ+ friendly. Everyone belongs here.': 'Przyjazny LGBTQ+. Każdy ma tu swoje miejsce.', 'Placeholder addresses': 'Przykładowe adresy', 'Bitcoin (BTC)': 'Bitcoin (BTC)', 'Ethereum (ETH)': 'Ethereum (ETH)', 'Litecoin (LTC)': 'Litecoin (LTC)', 'Replace these placeholders with verified wallet addresses before accepting donations.': 'Zastąp te przykładowe adresy zweryfikowanymi adresami portfeli przed przyjmowaniem wpłat.', 'Close crypto details': 'Zamknij szczegóły kryptowalut',
      'Keep nSMP': 'Utrzymaj nSMP', 'online and growing.': 'online i pozwól mu rosnąć.', 'and': 'i', 'We will never change that however optional support helps cover the real costs behind the world, from hardware to backups.': 'Nigdy tego nie zmienimy, jednak dobrowolne wsparcie pomaga pokryć koszty sprzętu, hostingu i kopii zapasowych.', 'Pick the option that works for you. These are ready-to-connect placeholders for the payment links you want to use.': 'Wybierz opcję dla siebie. To gotowe miejsca na linki płatności, których chcesz użyć.', 'The server stays fair whether you donate or never spend a cent.': 'Serwer pozostaje uczciwy, niezależnie od tego, czy wpłacasz, czy nie wydajesz ani grosza.', 'Donations never unlock ranks, items, commands, or any other edge in survival.': 'Datki nigdy nie odblokują rang, przedmiotów, komend ani żadnej przewagi w survivalu.', 'Support is reserved for hosting, hardware, backups, and the costs of keeping nSMP online.': 'Wsparcie przeznaczamy na hosting, sprzęt, kopie zapasowe i utrzymanie nSMP online.', 'Everyone gets the same experience. Your time, builds, and presence matter just as much.': 'Każdy otrzymuje takie same możliwości. Twój czas, budowle i obecność są równie ważne.',
      'Support the world': 'Wesprzyj świat', 'Keep nSMP online and growing.': 'Utrzymaj nSMP online i pozwól mu rosnąć.', 'nSMP stays': 'nSMP pozostaje', 'free to play': 'darmowy', '100% optional': 'W 100% dobrowolne', 'No ranks or perks': 'Bez rang i bonusów', 'Built for the community': 'Dla społeczności', 'Choose your support': 'Wybierz formę wsparcia', 'Every block helps.': 'Każdy blok pomaga.', 'Where support goes': 'Na co idzie wsparcie', 'Hardware & hosting': 'Sprzęt i hosting', 'Ways to donate': 'Sposoby wsparcia', 'Crypto': 'Kryptowaluty', 'View cryptocurrency addresses': 'Zobacz adresy kryptowalut', 'Open': 'Otwórz', 'More options coming soon.': 'Więcej opcji już wkrótce.', 'The nSMP pledge': 'Deklaracja nSMP', 'Support without compromise.': 'Wsparcie bez kompromisów.', 'No gameplay advantages': 'Bez przewagi w grze', 'Transparent spending': 'Przejrzyste wydatki', 'Always optional': 'Zawsze dobrowolne',
      'About': 'O serwerze', 'Features': 'Funkcje', 'Economy': 'Ekonomia', 'Gallery': 'Galeria', 'Donate': 'Wesprzyj',
      'Home': 'Start', 'Community': 'Społeczność', 'LGBTQ+ Friendly': 'Przyjazny LGBTQ+', 'Server Online': 'Serwer online',
      'About the server': 'O serwerze', 'Not your typical SMP': 'To nie jest zwykły SMP', 'Gameplay': 'Rozgrywka',
      'Player Economy': 'Ekonomia graczy', 'Keep the server running': 'Utrzymaj serwer przy życiu', 'Support nSMP': 'Wesprzyj nSMP',
      "A vanilla-inspired SMP, built different.": 'SMP inspirowany wanilią, zbudowany inaczej.',
      '100% free to play': 'w 100% darmowy', 'zero pay-to-win': 'bez pay-to-win', 'and fully community-ran.': 'w całości tworzony przez społeczność.',
      'Server IP · Java Edition': 'IP serwera · Java Edition', '📋 Copy IP': '📋 Kopiuj IP', '💬 Join Discord': '💬 Dołącz do Discorda',
      'nSMP started with one simple idea: a real vanilla-style survival server shouldn\'t need to charge players to stay online. No rank shops, no cosmetics locked behind a paywall, no "supporter" perks that give anyone an edge in the game. Every advantage on nSMP is earned by playing - never bought.': 'nSMP powstał z prostego założenia: prawdziwy serwer survival w stylu vanilla nie powinien pobierać opłat za możliwość gry. Bez sklepów z rangami, kosmetyki nie są za paywallem, a "wspierający" nie dostają przewagi. Każdą przewagę na nSMP zdobywa się przez grę, nigdy przez zakup.',
      'The whole server runs on high-end hardware and is paid for entirely by the owner. That means fewer decisions made to squeeze money out of players, and more decisions made because they\'re good for the world and the community living in it.': 'Cały serwer działa na wydajnym sprzęcie i jest w całości opłacany przez właściciela. Dzięki temu decyzje nie wynikają z chęci wyciągania pieniędzy od graczy, lecz z troski o świat i żyjącą w nim społeczność.',
      'Whether you\'re a first-time survivalist or you\'ve been playing since alpha, brand new to the server or a returning veteran - there\'s a place for you here.': 'Niezależnie od tego, czy dopiero zaczynasz survival, czy grasz od czasów alfy, jesteś nowy czy wracasz jako weteran - jest tu miejsce dla Ciebie.',
      'Everyone is welcome.': 'Każdy jest mile widziany.', '✓ 100% Free to Play': '✓ Gra w 100% za darmo', '✓ No Pay-to-Win, Ever': '✓ Nigdy bez pay-to-win', '⚙ High-End Hardware': '⚙ Wydajny sprzęt', '♥ Solo-Funded': '♥ Finansowany prywatnie', '🌍 Everyone Welcome': '🌍 Każdy mile widziany',
      'Vanilla at heart, with the essentials built in': 'Wanilia w sercu, niezbędne dodatki na pokładzie', 'nSMP keeps the core Minecraft experience intact and layers in the quality-of-life commands every good SMP needs - nothing more, nothing that breaks the game.': 'nSMP zachowuje esencję Minecrafta i dodaje komendy poprawiające komfort, których potrzebuje każdy dobry SMP - nic więcej, nic co psuje grę.',
      'Random Teleport': 'Losowa teleportacja', 'Teleport Requests': 'Prośby o teleportację', 'Server Auction House': 'Serwerowy dom aukcyjny', 'Player & Server Shop': 'Sklep graczy i serwera', 'Vanilla-First World': 'Świat przede wszystkim vanilla', 'Fair by Design': 'Zaprojektowany uczciwie',
      'Drop yourself into fresh, unclaimed terrain any time you need a new spot to build, mine, or just get away from spawn.': 'Teleportuj się na świeży, niezasiedlony teren, gdy potrzebujesz miejsca na budowę, kopalnię lub ucieczkę od spawnu.',
      'Send a request to any player online and meet up instantly the moment they accept. No more running across the map.': 'Wyślij prośbę do dowolnego gracza online i spotkaj się z nim natychmiast po akceptacji. Koniec z bieganiem przez całą mapę.',
      'List items server-wide and let other players bid on them. A fair, public marketplace - no sketchy third-party trades.': 'Wystawiaj przedmioty dla całego serwera i pozwól innym licytować. Uczciwy, publiczny rynek - bez podejrzanych transakcji.',
      'Buy and sell server-stocked items at fair, regulated prices whenever you like - all backed by in-game currency you earn.': 'Kupuj i sprzedawaj przedmioty serwera po uczciwych, regulowanych cenach, płacąc walutą zdobytą w grze.',
      'No custom items, no gimmicky plugins changing how the game plays - just Minecraft, with the rough multiplayer edges smoothed out.': 'Bez niestandardowych przedmiotów i dziwnych pluginów zmieniających rozgrywkę - tylko Minecraft z wygładzonymi krawędziami multiplayera.',
      'Every command and feature above is available to every player equally. Nothing on this list is ever sold for real money.': 'Każda powyższa komenda i funkcja jest dostępna dla wszystkich graczy. Nic z tej listy nie jest sprzedawane za prawdziwe pieniądze.',
      'An in-game economy, without the pay-to-win': 'Ekonomia w grze, bez pay-to-win', 'nSMP\'s economy runs entirely on currency and items earned through gameplay - never on real money. Here\'s how the two systems work together.': 'Ekonomia nSMP opiera się wyłącznie na walucie i przedmiotach zdobywanych w grze, nigdy na prawdziwych pieniądzach. Tak działają oba systemy.', 'Server Shop': 'Sklep serwera', 'Auction House': 'Dom aukcyjny',
      'A world worth exploring': 'Świat wart odkrycia', 'A few pictures showcasing the lobby of nSMP - COMING SOON!': 'Kilka zdjęć prezentujących lobby nSMP - WKRÓTCE!', 'COMING SOON': 'WKRÓTCE',
      'Everyone\'s welcome': 'Każdy jest mile widziany', 'Community': 'Społeczność', 'Bring a friend, join solo, ask questions in chat - someone will always point you in the right direction.': 'Przyprowadź znajomego, dołącz solo, zadawaj pytania na czacie - ktoś zawsze wskaże Ci właściwy kierunek.',
      'Keep the server running': 'Utrzymaj serwer przy życiu', 'nSMP is entirely self-funded by the owner - no player has ever paid for an advantage, and that\'s never going to change. But high-end hardware, hosting, backups, and day-to-day management cost real money every month. If you\'d like to help cover those costs, it\'s always appreciated. It\'s never required.': 'nSMP jest w całości finansowany przez właściciela - żaden gracz nigdy nie zapłacił za przewagę i to się nie zmieni. Wydajny sprzęt, hosting, kopie zapasowe i codzienne utrzymanie kosztują jednak co miesiąc. Jeśli chcesz pomóc pokryć te koszty, będziemy wdzięczni. To nigdy nie jest wymagane.',
      '💰 100% goes to server & hosting costs': '💰 100% trafia na serwer i hosting', '🛡 No ranks, no perks, no pay-to-win': '🛡 Bez rang, bonusów i pay-to-win', '♥ Purely optional - just gratitude in return': '♥ Całkowicie dobrowolne - w zamian tylko wdzięczność', '💛 Donate to nSMP': '💛 Wesprzyj nSMP', 'Read our no-P2W pledge': 'Przeczytaj naszą deklarację bez P2W',
      'A free, vanilla-inspired SMP with zero pay-to-win, always open to everyone.': 'Darmowy SMP inspirowany vanilla, bez pay-to-win, zawsze otwarty dla każdego.', 'Server': 'Serwer', 'Support': 'Wsparcie', 'Rules': 'Zasady', 'Contact': 'Kontakt',
      'A serverside shop stocked with core items at fixed, regulated prices, so the market never gets out of hand.': 'Sklep serwerowy z podstawowymi przedmiotami po stałych, regulowanych cenach, aby rynek nie wymknął się spod kontroli.', 'A server-wide auction system for the items your shop run doesn\'t cover - rare drops, stacked loot, or anything worth more to the right buyer.': 'Serwerowy system aukcyjny dla przedmiotów spoza sklepu - rzadkich dropów, cennych łupów i wszystkiego, co ma wartość dla właściwego kupca.', 'List an item and let players bid what it\'s actually worth to them': 'Wystaw przedmiot i pozwól graczom licytować jego prawdziwą wartość', 'Everything is visible to the whole server - fully transparent': 'Wszystko jest widoczne dla całego serwera - pełna przejrzystość', 'Currency earned in-game only - nothing here is bought with real money': 'Waluta zdobywana tylko w grze - nic tutaj nie kupisz za prawdziwe pieniądze', 'Buy and sell serverside items any time, no auction needed': 'Kupuj i sprzedawaj przedmioty serwera bez aukcji', 'Prices are managed to stay fair for new and veteran players alike': 'Ceny są ustalane uczciwie dla nowych i doświadczonych graczy', 'Great for quick restocks between building or mining sessions': 'Idealne do szybkiego uzupełnienia zapasów między budowaniem a kopaniem', 'Donations go toward keeping the server fast, reliable, backed up, and available to everyone.': 'Datki pomagają utrzymać szybki, niezawodny serwer z kopiami zapasowymi, dostępny dla każdego.', 'Language': 'Język', 'Choose your language': 'Wybierz język', 'You can change this later using the language button.': 'Możesz zmienić to później przyciskiem języka.', 'Close': 'Zamknij', 'Language settings': 'Ustawienia języka', 'Copied!': 'Skopiowano!'
    },
    ru: {
      '. We will never change that however optional support helps cover the real costs behind the world, from hardware to backups.': '. Мы никогда этого не изменим, но добровольная поддержка помогает покрывать расходы на оборудование и резервные копии.', 'A free, vanilla-inspired SMP with zero pay-to-win. Funded by one person, open to everyone.': 'Бесплатный SMP в духе vanilla без pay-to-win. Финансируется одним человеком и открыт для всех.', 'LGBTQ+ friendly. Everyone belongs here.': 'Дружелюбен к LGBTQ+. Здесь рады каждому.', 'Placeholder addresses': 'Примеры адресов', 'Bitcoin (BTC)': 'Bitcoin (BTC)', 'Ethereum (ETH)': 'Ethereum (ETH)', 'Litecoin (LTC)': 'Litecoin (LTC)', 'Replace these placeholders with verified wallet addresses before accepting donations.': 'Замените эти примеры на проверенные адреса кошельков перед приёмом пожертвований.', 'Close crypto details': 'Закрыть сведения о криптовалютах',
      'Keep nSMP': 'Помоги nSMP', 'online and growing.': 'работать и расти.', 'and': 'и', 'We will never change that however optional support helps cover the real costs behind the world, from hardware to backups.': 'Мы никогда это не изменим, но добровольная поддержка помогает покрывать реальные расходы на оборудование и резервные копии.', 'Pick the option that works for you. These are ready-to-connect placeholders for the payment links you want to use.': 'Выберите удобный вариант. Здесь будут ссылки на нужные способы оплаты.', 'The server stays fair whether you donate or never spend a cent.': 'Сервер остаётся честным, жертвуете вы или не тратите ни копейки.', 'Donations never unlock ranks, items, commands, or any other edge in survival.': 'Пожертвования не открывают ранги, предметы, команды или другие преимущества в survival.', 'Support is reserved for hosting, hardware, backups, and the costs of keeping nSMP online.': 'Поддержка идёт на хостинг, оборудование, резервные копии и работу nSMP.', 'Everyone gets the same experience. Your time, builds, and presence matter just as much.': 'У всех одинаковые возможности. Ваше время, постройки и присутствие так же важны.',
      'Support the world': 'Поддержать мир', 'Keep nSMP online and growing.': 'Помоги nSMP работать и расти.', 'nSMP stays': 'nSMP остаётся', 'free to play': 'бесплатным', '100% optional': 'Полностью добровольно', 'No ranks or perks': 'Без рангов и бонусов', 'Built for the community': 'Для сообщества', 'Choose your support': 'Выберите поддержку', 'Every block helps.': 'Каждый блок помогает.', 'Where support goes': 'На что идёт поддержка', 'Hardware & hosting': 'Оборудование и хостинг', 'Ways to donate': 'Способы поддержки', 'Crypto': 'Криптовалюта', 'View cryptocurrency addresses': 'Посмотреть криптоадреса', 'Open': 'Открыть', 'More options coming soon.': 'Другие варианты скоро появятся.', 'The nSMP pledge': 'Обещание nSMP', 'Support without compromise.': 'Поддержка без компромиссов.', 'No gameplay advantages': 'Никаких преимуществ в игре', 'Transparent spending': 'Прозрачные расходы', 'Always optional': 'Всегда добровольно',
      'About': 'О сервере', 'Features': 'Возможности', 'Economy': 'Экономика', 'Gallery': 'Галерея', 'Donate': 'Поддержать', 'Home': 'Главная', 'Community': 'Сообщество', 'LGBTQ+ Friendly': 'Дружелюбен к LGBTQ+', 'Server Online': 'Сервер онлайн',
      'About the server': 'О сервере', 'Not your typical SMP': 'Это не обычный SMP', 'Gameplay': 'Игровой процесс', 'Player Economy': 'Экономика игроков', 'Keep the server running': 'Поддержать сервер', 'Support nSMP': 'Поддержать nSMP',
      'A vanilla-inspired SMP, built different.': 'SMP в духе ванильного Minecraft, но с особым подходом.', '100% free to play': 'полностью бесплатный', 'zero pay-to-win': 'без pay-to-win', 'and fully community-ran.': 'и управляется сообществом.', 'Server IP · Java Edition': 'IP сервера · Java Edition', '📋 Copy IP': '📋 Копировать IP', '💬 Join Discord': '💬 Присоединиться к Discord',
      'Everyone is welcome.': 'Здесь рады всем.', '✓ 100% Free to Play': '✓ Полностью бесплатно', '✓ No Pay-to-Win, Ever': '✓ Никакого pay-to-win', '⚙ High-End Hardware': '⚙ Мощное оборудование', '♥ Solo-Funded': '♥ Личное финансирование', '🌍 Everyone Welcome': '🌍 Рады всем',
      'Vanilla at heart, with the essentials built in': 'В основе vanilla, всё необходимое уже внутри', 'Random Teleport': 'Случайная телепортация', 'Teleport Requests': 'Запросы на телепортацию', 'Server Auction House': 'Аукцион сервера', 'Player & Server Shop': 'Магазин игроков и сервера', 'Vanilla-First World': 'Мир прежде всего vanilla', 'Fair by Design': 'Честно по задумке',
      'A world worth exploring': 'Мир, который стоит исследовать', 'COMING SOON': 'СКОРО', 'Everyone\'s welcome': 'Здесь рады всем', 'Bring a friend, join solo, ask questions in chat - someone will always point you in the right direction.': 'Приходи с другом или один, задавай вопросы в чате - кто-нибудь всегда подскажет.',
      '💰 100% goes to server & hosting costs': '💰 100% на сервер и хостинг', '🛡 No ranks, no perks, no pay-to-win': '🛡 Без рангов, бонусов и pay-to-win', '♥ Purely optional - just gratitude in return': '♥ Полностью добровольно - только благодарность в ответ', '💛 Donate to nSMP': '💛 Поддержать nSMP', 'Read our no-P2W pledge': 'Наша декларация без P2W', 'Server': 'Сервер', 'Support': 'Поддержка', 'Rules': 'Правила', 'Contact': 'Контакты',
      'A serverside shop stocked with core items at fixed, regulated prices, so the market never gets out of hand.': 'Магазин сервера с основными предметами по фиксированным ценам, чтобы рынок не выходил из-под контроля.', 'A server-wide auction system for the items your shop run doesn\'t cover - rare drops, stacked loot, or anything worth more to the right buyer.': 'Общий аукцион для редких ресурсов, ценной добычи и всего, что нужно подходящему покупателю.', 'List an item and let players bid what it\'s actually worth to them': 'Выставь предмет и позволь игрокам предложить его реальную цену', 'Everything is visible to the whole server - fully transparent': 'Всё видно всему серверу - полная прозрачность', 'Currency earned in-game only - nothing here is bought with real money': 'Валюта только из игры - здесь ничего не покупается за реальные деньги', 'Buy and sell serverside items any time, no auction needed': 'Покупай и продавай предметы сервера без аукциона', 'Prices are managed to stay fair for new and veteran players alike': 'Цены остаются честными для новичков и ветеранов', 'Great for quick restocks between building or mining sessions': 'Удобно быстро пополнить запасы между строительством и добычей', 'Donations go toward keeping the server fast, reliable, backed up, and available to everyone.': 'Пожертвования помогают сделать сервер быстрым, надёжным, защищённым резервными копиями и доступным всем.', 'Language': 'Язык', 'Choose your language': 'Выберите язык', 'You can change this later using the language button.': 'Позже язык можно изменить кнопкой языка.', 'Close': 'Закрыть', 'Language settings': 'Настройки языка', 'Copied!': 'Скопировано!'
    }
  };

  const sourceText = new WeakMap();
  const translateText = (language) => {
    const dictionary = translations[language] || {};
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script, style')) continue;
      if (!sourceText.has(node)) sourceText.set(node, node.nodeValue);
      const original = sourceText.get(node);
      const trimmed = original.trim();
      if (!trimmed) continue;
      const translated = dictionary[trimmed] || trimmed;
      node.nodeValue = original.replace(trimmed, translated);
    }
    document.documentElement.lang = language;
    document.title = page === 'donate' ? ({ pl: 'Wesprzyj nSMP', ru: 'Поддержать nSMP', en: 'Donate to nSMP' }[language]) : ({ pl: 'nSMP - Darmowy serwer Minecraft bez pay-to-win', ru: 'nSMP - Бесплатный Minecraft SMP без pay-to-win', en: 'nSMP - A Free, No Pay-to-Win Minecraft SMP' }[language]);
    document.querySelectorAll('[data-language-current]').forEach(button => { button.textContent = language.toUpperCase(); });
  };

  const modal = document.createElement('div');
  modal.className = 'language-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = '<div class="language-panel"><div class="language-kicker">nSMP</div><h2 data-i18n="Choose your language">Choose your language</h2><p data-i18n="You can change this later using the language button.">You can change this later using the language button.</p><div class="language-options"></div><button class="language-close" type="button" data-i18n="Close">Close</button></div>';
  document.body.appendChild(modal);
  const options = modal.querySelector('.language-options');
  languages.forEach(({ code, label }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'language-option';
    button.dataset.language = code;
    button.textContent = label;
    options.appendChild(button);
  });
  const languageButton = document.createElement('button');
  languageButton.type = 'button';
  languageButton.className = 'language-button';
  languageButton.innerHTML = '◎ <span data-language-current>EN</span>';
  languageButton.setAttribute('aria-label', 'Language settings');
  document.querySelector('header nav').appendChild(languageButton);

  const openModal = () => modal.classList.add('open');
  const closeModal = () => modal.classList.remove('open');
  const savedLanguage = localStorage.getItem(storageKey);
  translateText(savedLanguage || 'en');
  if (!savedLanguage) openModal();
  languageButton.addEventListener('click', openModal);
  modal.querySelector('.language-close').addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  modal.addEventListener('click', event => {
    const option = event.target.closest('[data-language]');
    if (!option) return;
    localStorage.setItem(storageKey, option.dataset.language);
    translateText(option.dataset.language);
    closeModal();
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

  window.nsmpTranslate = translateText;
})();

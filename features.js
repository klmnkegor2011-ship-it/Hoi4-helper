const extraText = {
  ru: {
    loading: "Инициализация штаба…", navDatabase: "База", navTools: "Инструменты",
    searchLabel: "Поиск по сайту", searchPlaceholder: "Страны, моды, статьи, инструменты…", searchButton: "Найти",
    themeToggle: "🌗 Тема: авто", themeAuto: "🌗 Тема: авто", themeDark: "🌑 Тема: тёмная", themeLight: "☀️ Тема: светлая", soundToggle: "🔇 Звук выкл.", soundOn: "🔊 Звук вкл.",
    quickCountries: "Энциклопедия держав",
    randomRecord: "🎲 Случайный материал", print: "Печать", quoteKicker: "Сводка дня · цитата", countryKicker: "Держава дня",
    modKicker: "Мод дня", newsTitle: "Сводка обновлений", changelog: "История изменений",
    statsTitle: "Состав штаба", statMods: "модов", statCountries: "держав", statRecords: "справок",
    statTools: "инструментов", statVisits: "просмотров на этом устройстве",
    localStatsNote: "Счётчик хранится только в этом браузере — это не общая веб-аналитика.",
    continue: "Продолжить с последнего раздела", updateNotice: "Сайт обновлён — появились новые материалы.",
    searchEmpty: "Ничего не найдено.", searchMatches: "Найдено", copySection: "Копировать ссылку",
    randomSectionLabel: "Случайный раздел",
    copied: "Ссылка скопирована.", noClipboard: "Не удалось скопировать ссылку.",
    creatorLanguageLabel: "Язык контента", creatorTypeLabel: "Формат", filterAll: "Все",
    letsplay: "Летсплеи", guides: "Гайды", modsType: "Моды", multiplayerType: "Мультиплеер", memes: "Мемы",
    authorOfWeek: "Автор недели", recentVideos: "Свежие видео на YouTube →",
    suggestCreator: "Предложить автора", creatorSuggestionPlaceholder: "Название канала или ссылка",
    saveSuggestion: "Сохранить", localSuggestionNote: "Предложение сохраняется только в этом браузере.",
    suggestionSaved: "Предложение сохранено локально.", databaseEyebrow: "Справочный отдел",
    databaseTitle: "Энциклопедия штаба", catalogLabel: "Раздел каталога",
    catalogCountries: "Страны", catalogFocuses: "Фокусы", catalogTech: "Технологии",
    catalogEquipment: "Техника", catalogIdeology: "Идеологии", catalogEvents: "История",
    catalogAlt: "Альтернативная история", catalogMods: "Моды", catalogFlags: "Флаги",
    catalogInterfaces: "Интерфейсы", catalogMultiplayer: "Мультиплеер", catalogCreators: "Авторы",
    catalogPlaceholder: "Фильтр по каталогу…", filterAnyDifficulty: "Любая сложность",
    difficultyEasy: "Лёгкая", difficultyMedium: "Средняя", difficultyHard: "Сложная",
    recommendButton: "Подобрать моды", compareMods: "Сравнить выбранные моды",
    showFavorites: "Избранное ★", showAll: "Показать всё", selected: "Выбрано",
    prefAlt: "Альтернативная история", prefModern: "Современность", prefContent: "Больше контента",
    prefWW1: "Первая мировая", noFavorites: "В избранном пока ничего нет.",
    modEraLabel: "Эпоха", modGenreLabel: "Жанр", modScaleLabel: "Масштаб",
    modLanguageLabel: "Язык в каталоге", modCountryLabel: "Фокус на державе",
    modUK: "Великобритания", modFrance: "Франция", modItaly: "Италия", modChina: "Китай",
    eraWW1: "Первая мировая", eraWW2: "Вторая мировая", eraAlt: "Альтернативная история",
    eraModern: "Современность", eraFantasy: "Фэнтези", genreAlt: "Альтернативная история",
    genreModern: "Современность", genreContent: "Больше контента", genreNarrative: "Сюжетный overhaul",
    scaleGlobal: "Глобальные", modGermany: "Германия", modUSA: "США", modUSSR: "СССР", modJapan: "Япония",
    favorite: "В избранное", unfavorite: "Убрать из избранного", compare: "Сравнить",
    openWorkshop: "Открыть в Steam Workshop →", level: "Сложность", capital: "Столица",
    path: "Игровой путь", industry: "Промышленность", leader: "Стартовый лидер",
    focusRequirements: "Типичные требования", focusRewards: "Типичные награды",
    focusConsequences: "Возможные последствия", valuesIllustrative: "Справка общего характера: конкретные значения зависят от версии игры и DLC.",
    compareNeedTwo: "Выберите для сравнения минимум два мода.", era: "Эпоха", scale: "Масштаб",
    style: "Стиль", comparison: "Сравнение модов",
    toolsEyebrow: "Инженерный корпус", toolsTitle: "Инструменты кампании",
    toolDisclaimer: "Расчёты приблизительные и предназначены для планирования; точные значения зависят от версии игры, DLC и модов.",
    toolDivision: "Дивизии", toolTank: "Танки", toolPlane: "Самолёты", toolShip: "Корабли",
    toolProduction: "Производство", toolResources: "Ресурсы", toolScenario: "Сценарий",
    toolChallenge: "Испытание", toolCountryGen: "Держава", toolAltGen: "Альт. история",
    infantry: "Пехотные батальоны", artillery: "Артиллерийские батальоны",
    supportCompanies: "Вспомогательные роты", calculate: "Рассчитать",
    battalions: "Батальонов", estimatedWidth: "Ориентировочная ширина", equipmentNeed: "Условная потребность в снаряжении",
    chassis: "Шасси", engine: "Двигатель", armor: "Броня", gun: "Орудие",
    gunSupport: "Пулемётная установка", gunMedium: "Среднее орудие", gunHeavy: "Тяжёлое орудие",
    engineBasic: "Базовый", engineAdvanced: "Улучшенный", armorLight: "Лёгкая", armorMedium: "Средняя", armorHeavy: "Тяжёлая",
    reliability: "Надёжность", speed: "Скорость", firepower: "Огневая мощь", estimatedCost: "Условная стоимость",
    airframe: "Планер", weapons: "Вооружение", range: "Дальность", payload: "Нагрузка",
    fighter: "Истребитель", tacticalBomber: "Тактический бомбардировщик", navalBomber: "Морской бомбардировщик",
    hull: "Корпус", shipEngine: "Силовая установка", mainBattery: "Главный калибр", screening: "Эскорт",
    destroyer: "Эсминец", cruiser: "Крейсер", battleship: "Линкор", carrier: "Авианосец",
    factories: "Военные заводы", efficiency: "Эффективность производства (%)", unitCost: "Стоимость единицы (условная)",
    desiredUnits: "Нужно единиц", existingUnits: "Уже произведено", daysNeeded: "Ориентировочно дней",
    resourceFactories: "Заводы", steelPerFactory: "Сталь на завод (усл.)", rubberPerFactory: "Каучук на завод (усл.)",
    aluminiumPerFactory: "Алюминий на завод (усл.)", resourceEstimate: "Оценка потребности за условный месяц",
    continent: "Регион", historical: "Историчность", difficulty: "Сложность",
    anyRegion: "Любой", europe: "Европа", asia: "Азия", america: "Америка", historicalPath: "Исторический путь",
    altPath: "Альтернативный путь", randomize: "Сгенерировать", generated: "Ваш приказ",
    warEyebrow: "Штабная доска", warTitle: "War Room", mapLabel: "Оперативная карта",
    mapDisclaimer: "Схема-справочник, не игровая карта", mapAlt: "Скриншот карты Hearts of Iron IV",
    mapHint: "Выберите маркер державы, чтобы перейти к справке.", warNotesTitle: "План кампании",
    warGoalsLabel: "Цели и заметки", warNotesPlaceholder: "Цели, этапы, состав союзников…",
    saveNotes: "Сохранить на устройстве", notesSaved: "План сохранён на устройстве.",
    scenarioTitle: "Сценарии и гипотезы", glossaryTitle: "Мультиплеер: краткий справочник",
    feedbackTitle: "Обратная связь", feedbackBug: "Сообщить об ошибке", feedbackIdea: "Предложить функцию",
    feedbackReview: "Оставить отзыв", feedbackPlaceholder: "Опишите сообщение…", saveFeedback: "Сохранить / скопировать",
    feedbackPrivacy: "Без сервера сообщение не отправляется: можно скопировать его и отправить владельцу сайта отдельно.",
    feedbackSaved: "Сообщение сохранено локально и скопировано, если браузер разрешил.",
    close: "Закрыть", top: "Наверх", visitsLabel: "Локальных посещений",
    allCountries: "Все державы",     countryFactNote: "Справочная подборка: стартовые данные и пути могут меняться между версиями и DLC.",
    countryGermany: "Германия", countryUK: "Великобритания", countryUSSR: "СССР", countryUSA: "США", countryJapan: "Япония", countryItaly: "Италия",
    flagNote: "Флаги приведены как справочные эмодзи; историческая символика может различаться по сценарию."
  },
  uk: {
    loading: "Ініціалізація штабу…", navDatabase: "База", navTools: "Інструменти", print: "Друк",
    searchLabel: "Пошук сайтом", searchPlaceholder: "Країни, моди, статті, інструменти…", searchButton: "Знайти",
    themeToggle: "🌗 Тема: авто", themeAuto: "🌗 Тема: авто", themeDark: "🌑 Тема: темна", themeLight: "☀️ Тема: світла", soundToggle: "🔇 Звук вимк.", soundOn: "🔊 Звук увімк.",
    quickCountries: "Енциклопедія держав",
    randomRecord: "🎲 Випадковий матеріал", quoteKicker: "Зведення дня · цитата", countryKicker: "Держава дня",
    modKicker: "Мод дня", newsTitle: "Зведення оновлень", changelog: "Історія змін",
    statsTitle: "Склад штабу", statMods: "модів", statCountries: "держав",
    statRecords: "довідок", statTools: "інструментів", statVisits: "переглядів на цьому пристрої",
    localStatsNote: "Лічильник зберігається лише в цьому браузері — це не загальна вебаналітика.",
    continue: "Продовжити з останнього розділу", updateNotice: "Сайт оновлено — з’явилися нові матеріали.",
    searchEmpty: "Нічого не знайдено.", searchMatches: "Знайдено", copySection: "Копіювати посилання",
    randomSectionLabel: "Випадковий розділ",
    copied: "Посилання скопійовано.", noClipboard: "Не вдалося скопіювати посилання.",
    creatorLanguageLabel: "Мова контенту", creatorTypeLabel: "Формат", filterAll: "Усі",
    letsplay: "Летсплеї", guides: "Посібники", modsType: "Моди", multiplayerType: "Мультиплеєр", memes: "Меми",
    authorOfWeek: "Автор тижня", recentVideos: "Нові відео на YouTube →",
    suggestCreator: "Запропонувати автора", creatorSuggestionPlaceholder: "Назва каналу або посилання",
    saveSuggestion: "Зберегти", localSuggestionNote: "Пропозиція зберігається лише в цьому браузері.",
    suggestionSaved: "Пропозицію збережено локально.", databaseEyebrow: "Довідковий відділ",
    databaseTitle: "Енциклопедія штабу", catalogLabel: "Розділ каталогу",
    catalogCountries: "Країни", catalogFocuses: "Фокуси", catalogTech: "Технології",
    catalogEquipment: "Техніка", catalogIdeology: "Ідеології", catalogEvents: "Історія",
    catalogAlt: "Альтернативна історія", catalogMods: "Моди", catalogFlags: "Прапори",
    catalogInterfaces: "Інтерфейси", catalogMultiplayer: "Мультиплеєр", catalogCreators: "Автори",
    catalogPlaceholder: "Фільтр каталогу…", filterAnyDifficulty: "Будь-яка складність",
    difficultyEasy: "Легка", difficultyMedium: "Середня", difficultyHard: "Висока",
    recommendButton: "Підібрати моди", compareMods: "Порівняти вибрані моди",
    showFavorites: "Обране ★", showAll: "Показати все", selected: "Вибрано",
    prefAlt: "Альтернативна історія", prefModern: "Сучасність", prefContent: "Більше контенту",
    prefWW1: "Перша світова", noFavorites: "В обраному поки нічого немає.",
    modEraLabel: "Епоха", modGenreLabel: "Жанр", modScaleLabel: "Масштаб",
    modLanguageLabel: "Мова в каталозі", modCountryLabel: "Фокус на державі",
    modUK: "Велика Британія", modFrance: "Франція", modItaly: "Італія", modChina: "Китай",
    eraWW1: "Перша світова", eraWW2: "Друга світова", eraAlt: "Альтернативна історія",
    eraModern: "Сучасність", eraFantasy: "Фентезі", genreAlt: "Альтернативна історія",
    genreModern: "Сучасність", genreContent: "Більше контенту", genreNarrative: "Сюжетний overhaul",
    scaleGlobal: "Глобальні", modGermany: "Німеччина", modUSA: "США", modUSSR: "СРСР", modJapan: "Японія",
    favorite: "До обраного", unfavorite: "Прибрати з обраного", compare: "Порівняти",
    openWorkshop: "Відкрити у Steam Workshop →", level: "Складність", capital: "Столиця",
    path: "Ігровий шлях", industry: "Промисловість", leader: "Стартовий лідер",
    focusRequirements: "Типові вимоги", focusRewards: "Типові нагороди",
    focusConsequences: "Можливі наслідки", valuesIllustrative: "Загальна довідка: конкретні значення залежать від версії гри та DLC.",
    compareNeedTwo: "Виберіть щонайменше два моди для порівняння.", era: "Епоха", scale: "Масштаб",
    style: "Стиль", comparison: "Порівняння модів",
    toolsEyebrow: "Інженерний корпус", toolsTitle: "Інструменти кампанії",
    toolDisclaimer: "Розрахунки приблизні й призначені для планування; точні значення залежать від версії гри, DLC і модів.",
    toolDivision: "Дивізії", toolTank: "Танки", toolPlane: "Літаки", toolShip: "Кораблі",
    toolProduction: "Виробництво", toolResources: "Ресурси", toolScenario: "Сценарій",
    toolChallenge: "Випробування", toolCountryGen: "Держава", toolAltGen: "Альт. історія",
    infantry: "Піхотні батальйони", artillery: "Артилерійські батальйони",
    supportCompanies: "Допоміжні роти", calculate: "Розрахувати",
    battalions: "Батальйонів", estimatedWidth: "Орієнтовна ширина", equipmentNeed: "Умовна потреба в спорядженні",
    chassis: "Шасі", engine: "Двигун", armor: "Броня", gun: "Гармата",
    gunSupport: "Кулеметна установка", gunMedium: "Середня гармата", gunHeavy: "Важка гармата",
    engineBasic: "Базовий", engineAdvanced: "Покращений", armorLight: "Легка", armorMedium: "Середня", armorHeavy: "Важка",
    reliability: "Надійність", speed: "Швидкість", firepower: "Вогнева міць", estimatedCost: "Умовна вартість",
    airframe: "Планер", weapons: "Озброєння", range: "Дальність", payload: "Навантаження",
    fighter: "Винищувач", tacticalBomber: "Тактичний бомбардувальник", navalBomber: "Морський бомбардувальник",
    hull: "Корпус", shipEngine: "Силова установка", mainBattery: "Головний калібр", screening: "Ескорт",
    destroyer: "Есмінець", cruiser: "Крейсер", battleship: "Лінкор", carrier: "Авіаносець",
    factories: "Військові заводи", efficiency: "Ефективність виробництва (%)", unitCost: "Вартість одиниці (умовна)",
    desiredUnits: "Потрібно одиниць", existingUnits: "Вже вироблено", daysNeeded: "Орієнтовно днів",
    resourceFactories: "Заводи", steelPerFactory: "Сталь на завод (умовно)", rubberPerFactory: "Каучук на завод (умовно)",
    aluminiumPerFactory: "Алюміній на завод (умовно)", resourceEstimate: "Оцінка потреби за умовний місяць",
    continent: "Регіон", historical: "Історичність", difficulty: "Складність",
    anyRegion: "Будь-який", europe: "Європа", asia: "Азія", america: "Америка", historicalPath: "Історичний шлях",
    altPath: "Альтернативний шлях", randomize: "Згенерувати", generated: "Ваш наказ",
    warEyebrow: "Штабна дошка", warTitle: "War Room", mapLabel: "Оперативна мапа",
    mapDisclaimer: "Довідкова схема, не ігрова мапа", mapAlt: "Знімок мапи Hearts of Iron IV",
    mapHint: "Виберіть маркер держави, щоб перейти до довідки.", warNotesTitle: "План кампанії",
    warGoalsLabel: "Цілі та нотатки", warNotesPlaceholder: "Цілі, етапи, склад союзників…",
    saveNotes: "Зберегти на пристрої", notesSaved: "План збережено на пристрої.",
    scenarioTitle: "Сценарії та гіпотези", glossaryTitle: "Мультиплеєр: короткий довідник",
    feedbackTitle: "Зворотний зв’язок", feedbackBug: "Повідомити про помилку",
    feedbackIdea: "Запропонувати функцію", feedbackReview: "Залишити відгук",
    feedbackPlaceholder: "Опишіть повідомлення…", saveFeedback: "Зберегти / скопіювати",
    feedbackPrivacy: "Без сервера повідомлення не надсилається: його можна скопіювати й окремо передати власнику сайту.",
    feedbackSaved: "Повідомлення збережено локально й скопійовано, якщо браузер це дозволив.",
    close: "Закрити", top: "Угору", visitsLabel: "Локальних відвідувань",
    allCountries: "Усі держави", countryGermany: "Німеччина", countryUK: "Велика Британія", countryUSSR: "СРСР", countryUSA: "США", countryJapan: "Японія", countryItaly: "Італія",
    countryFactNote: "Довідкова добірка: стартові дані та шляхи можуть змінюватися між версіями й DLC.",
    flagNote: "Прапори показані як довідкові емодзі; історична символіка може відрізнятися залежно від сценарію."
  },
  en: {
    loading: "Initializing headquarters…", navDatabase: "Database", navTools: "Tools", print: "Print",
    searchLabel: "Search the site", searchPlaceholder: "Countries, mods, articles, tools…", searchButton: "Search",
    themeToggle: "🌗 Theme: auto", themeAuto: "🌗 Theme: auto", themeDark: "🌑 Theme: dark", themeLight: "☀️ Theme: light", soundToggle: "🔇 Sound off", soundOn: "🔊 Sound on",
    quickCountries: "Nation encyclopedia",
    randomRecord: "🎲 Random entry", quoteKicker: "Daily briefing · quote", countryKicker: "Nation of the day",
    modKicker: "Mod of the day", newsTitle: "Update briefing", changelog: "Changelog",
    statsTitle: "Headquarters inventory", statMods: "mods", statCountries: "nations",
    statRecords: "reference entries", statTools: "tools", statVisits: "views on this device",
    localStatsNote: "This counter is stored only in this browser; it is not shared web analytics.",
    continue: "Resume at last section", updateNotice: "Site updated — new material is available.",
    searchEmpty: "No matches found.", searchMatches: "Results", copySection: "Copy section link",
    randomSectionLabel: "Random section",
    copied: "Link copied.", noClipboard: "Could not copy the link.",
    creatorLanguageLabel: "Content language", creatorTypeLabel: "Format", filterAll: "All",
    letsplay: "Playthroughs", guides: "Guides", modsType: "Mods", multiplayerType: "Multiplayer", memes: "Memes",
    authorOfWeek: "Creator of the week", recentVideos: "Recent videos on YouTube →",
    suggestCreator: "Suggest a creator", creatorSuggestionPlaceholder: "Channel name or URL",
    saveSuggestion: "Save", localSuggestionNote: "Suggestions are stored only in this browser.",
    suggestionSaved: "Suggestion saved locally.", databaseEyebrow: "Reference desk",
    databaseTitle: "Headquarters encyclopedia", catalogLabel: "Catalog category",
    catalogCountries: "Countries", catalogFocuses: "Focuses", catalogTech: "Technology",
    catalogEquipment: "Equipment", catalogIdeology: "Ideologies", catalogEvents: "History",
    catalogAlt: "Alternate history", catalogMods: "Mods", catalogFlags: "Flags",
    catalogInterfaces: "Interfaces", catalogMultiplayer: "Multiplayer", catalogCreators: "Creators",
    catalogPlaceholder: "Filter entries…", filterAnyDifficulty: "Any difficulty",
    difficultyEasy: "Easy", difficultyMedium: "Medium", difficultyHard: "Hard",
    recommendButton: "Recommend mods", compareMods: "Compare selected mods",
    showFavorites: "Favorites ★", showAll: "Show all", selected: "Selected",
    prefAlt: "Alternate history", prefModern: "Modern era", prefContent: "More content",
    prefWW1: "World War I", noFavorites: "No favorites saved yet.",
    modEraLabel: "Era", modGenreLabel: "Genre", modScaleLabel: "Scale",
    modLanguageLabel: "Language listed", modCountryLabel: "Country spotlight",
    modUK: "United Kingdom", modFrance: "France", modItaly: "Italy", modChina: "China",
    eraWW1: "World War I", eraWW2: "World War II", eraAlt: "Alternate history",
    eraModern: "Modern day", eraFantasy: "Fantasy", genreAlt: "Alternate history",
    genreModern: "Modern setting", genreContent: "Content expansion", genreNarrative: "Narrative overhaul",
    scaleGlobal: "Global", modGermany: "Germany", modUSA: "United States", modUSSR: "Soviet Union", modJapan: "Japan",
    favorite: "Add to favorites", unfavorite: "Remove from favorites", compare: "Compare",
    openWorkshop: "Open in Steam Workshop →", level: "Difficulty", capital: "Capital",
    path: "Campaign path", industry: "Industry", leader: "Starting leader",
    focusRequirements: "Typical requirements", focusRewards: "Typical rewards",
    focusConsequences: "Possible consequences", valuesIllustrative: "General reference only; exact values depend on game version and DLC.",
    compareNeedTwo: "Select at least two mods to compare.", era: "Era", scale: "Scale",
    style: "Play style", comparison: "Mod comparison",
    toolsEyebrow: "Engineering corps", toolsTitle: "Campaign tools",
    toolDisclaimer: "Estimates are for planning only; exact values vary by game version, DLC, and mods.",
    toolDivision: "Divisions", toolTank: "Tanks", toolPlane: "Aircraft", toolShip: "Ships",
    toolProduction: "Production", toolResources: "Resources", toolScenario: "Scenario",
    toolChallenge: "Challenge", toolCountryGen: "Nation", toolAltGen: "Alt. history",
    infantry: "Infantry battalions", artillery: "Artillery battalions",
    supportCompanies: "Support companies", calculate: "Calculate",
    battalions: "Battalions", estimatedWidth: "Estimated width", equipmentNeed: "Approx. equipment requirement",
    chassis: "Chassis", engine: "Engine", armor: "Armor", gun: "Main gun",
    gunSupport: "Machine-gun mount", gunMedium: "Medium gun", gunHeavy: "Heavy gun",
    engineBasic: "Basic", engineAdvanced: "Advanced", armorLight: "Light", armorMedium: "Medium", armorHeavy: "Heavy",
    reliability: "Reliability", speed: "Speed", firepower: "Firepower", estimatedCost: "Estimated cost",
    airframe: "Airframe", weapons: "Armament", range: "Range", payload: "Payload",
    fighter: "Fighter", tacticalBomber: "Tactical bomber", navalBomber: "Naval bomber",
    hull: "Hull", shipEngine: "Engine", mainBattery: "Main battery", screening: "Screening",
    destroyer: "Destroyer", cruiser: "Cruiser", battleship: "Battleship", carrier: "Carrier",
    factories: "Military factories", efficiency: "Production efficiency (%)", unitCost: "Unit cost (abstract)",
    desiredUnits: "Units needed", existingUnits: "Already produced", daysNeeded: "Estimated days",
    resourceFactories: "Factories", steelPerFactory: "Steel per factory (abstract)", rubberPerFactory: "Rubber per factory (abstract)",
    aluminiumPerFactory: "Aluminium per factory (abstract)", resourceEstimate: "Estimated requirement per abstract month",
    continent: "Region", historical: "Historical setting", difficulty: "Difficulty",
    anyRegion: "Any", europe: "Europe", asia: "Asia", america: "Americas", historicalPath: "Historical path",
    altPath: "Alternate path", randomize: "Generate", generated: "Your orders",
    warEyebrow: "Command board", warTitle: "War Room", mapLabel: "Operational map",
    mapDisclaimer: "Reference schematic, not an in-game map", mapAlt: "Hearts of Iron IV map screenshot",
    mapHint: "Select a nation marker to open its reference entry.", warNotesTitle: "Campaign plan",
    warGoalsLabel: "Goals and notes", warNotesPlaceholder: "Objectives, phases, allies…",
    saveNotes: "Save on this device", notesSaved: "Plan saved on this device.",
    scenarioTitle: "Scenarios and hypotheses", glossaryTitle: "Multiplayer quick reference",
    feedbackTitle: "Feedback", feedbackBug: "Report a bug", feedbackIdea: "Suggest a feature",
    feedbackReview: "Leave feedback", feedbackPlaceholder: "Describe your message…", saveFeedback: "Save / copy",
    feedbackPrivacy: "Without a server, messages are not submitted; copy and send them to the site owner separately.",
    feedbackSaved: "Message saved locally and copied if the browser allowed it.",
    close: "Close", top: "Back to top", visitsLabel: "Local visits",
    allCountries: "All nations", countryGermany: "Germany", countryUK: "United Kingdom", countryUSSR: "Soviet Union", countryUSA: "United States", countryJapan: "Japan", countryItaly: "Italy",
    countryFactNote: "Curated reference selection; starting data and paths can vary by version and DLC.",
    flagNote: "Flags are reference emoji; historical symbols may differ by scenario."
  }
};

const tr = (key, language = document.documentElement.lang) =>
  extraText[language]?.[key] ?? extraText.ru[key] ?? key;
const langIndex = { ru: 0, uk: 1, en: 2 };
const loc = (values, language = document.documentElement.lang) =>
  values[langIndex[language] ?? 0];
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const storage = {
  get(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (error) {
      console.warn("Local browser storage is unavailable.", error);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Could not save this item in local browser storage.", error);
    }
  }
};

const nationData = [
  { id: "Germany", name: ["Германия", "Німеччина", "Germany"], flag: "🇩🇪", capital: ["Берлин", "Берлін", "Berlin"], leader: ["Адольф Гитлер", "Адольф Гітлер", "Adolf Hitler"], region: "europe", difficulty: "medium", industry: ["Крупная стартовая промышленная база", "Велика стартова промислова база", "Large starting industrial base"], path: ["Мобилизация промышленности и борьба за господство в Европе", "Мобілізація промисловості та боротьба за панування в Європі", "Industrial mobilization and a bid for European dominance"] },
  { id: "UnitedKingdom", name: ["Великобритания", "Велика Британія", "United Kingdom"], flag: "🇬🇧", capital: ["Лондон", "Лондон", "London"], leader: ["Невилл Чемберлен (на старте)", "Невілл Чемберлен (на старті)", "Neville Chamberlain (start)"], region: "europe", difficulty: "medium", industry: ["Сильный флот и промышленность на островах", "Сильний флот і промисловість на островах", "Strong navy and island industry"], path: ["Оборона морских путей и поддержка союзников", "Оборона морських шляхів і підтримка союзників", "Defend sea lanes and support allies"] },
  { id: "USSR", name: ["Советский Союз", "Радянський Союз", "Soviet Union"], flag: "🇷🇺", capital: ["Москва", "Москва", "Moscow"], leader: ["Иосиф Сталин", "Йосип Сталін", "Joseph Stalin"], region: "europe", difficulty: "hard", industry: ["Большой промышленный потенциал с возможностью эвакуации", "Великий промисловий потенціал із можливістю евакуації", "Large industrial potential with relocation options"], path: ["Пережить начальный удар и восстановить линию фронта", "Пережити початковий удар і відновити лінію фронту", "Survive the opening attack and rebuild the front"], },
  { id: "USA", name: ["США", "США", "United States"], flag: "🇺🇸", capital: ["Вашингтон", "Вашингтон", "Washington, D.C."], leader: ["Франклин Рузвельт", "Франклін Рузвельт", "Franklin D. Roosevelt"], region: "america", difficulty: "easy", industry: ["Очень высокий промышленный потенциал, мобилизация требует времени", "Дуже високий промисловий потенціал, мобілізація потребує часу", "Very high industrial potential; mobilization takes time"], path: ["Подготовить экономику и проецировать силу через океаны", "Підготувати економіку та проєктувати силу через океани", "Prepare the economy and project power across oceans"] },
  { id: "Japan", name: ["Япония", "Японія", "Japan"], flag: "🇯🇵", capital: ["Токио", "Токіо", "Tokyo"], leader: ["Фумимаро Коноэ", "Фумімаро Коное", "Fumimaro Konoe"], region: "asia", difficulty: "hard", industry: ["Сильный флот, ограниченные ресурсы и зависимость от морских путей", "Сильний флот, обмежені ресурси й залежність від морських шляхів", "Strong navy, limited resources, and reliance on sea lanes"], path: ["Расширить влияние в Азии и защитить морское снабжение", "Розширити вплив в Азії та захистити морське постачання", "Expand influence in Asia and protect maritime supply"] },
  { id: "Italy", name: ["Италия", "Італія", "Italy"], flag: "🇮🇹", capital: ["Рим", "Рим", "Rome"], leader: ["Бенито Муссолини", "Беніто Муссоліні", "Benito Mussolini"], region: "europe", difficulty: "medium", industry: ["Средняя промышленность и протяжённые средиземноморские фронты", "Середня промисловість і протяжні середземноморські фронти", "Moderate industry and long Mediterranean fronts"], path: ["Укрепить позиции в Средиземноморье и координировать союзников", "Зміцнити позиції в Середземномор’ї та координувати союзників", "Strengthen Mediterranean positions and coordinate allies"] },
  { id: "France", name: ["Франция", "Франція", "France"], flag: "🇫🇷", capital: ["Париж", "Париж", "Paris"], leader: ["Альбер Лебрен", "Альбер Лебрен", "Albert Lebrun"], region: "europe", difficulty: "hard", industry: ["Развитая промышленность, стратегически уязвимое положение", "Розвинена промисловість, стратегічно вразливе розташування", "Developed industry in a strategically exposed position"], path: ["Удержать оборону и сохранить независимость страны", "Втримати оборону та зберегти незалежність країни", "Hold the line and preserve national independence"] },
  { id: "China", name: ["Китай", "Китай", "China"], flag: "🇨🇳", capital: ["Нанкин (столица сценария 1936)", "Нанкін (столиця сценарію 1936)", "Nanjing (1936 scenario capital)"], leader: ["Чан Кайши", "Чан Кайші", "Chiang Kai-shek"], region: "asia", difficulty: "hard", industry: ["Ограниченная промышленность и большая людская база", "Обмежена промисловість і значний людський ресурс", "Limited industry and a large manpower pool"], path: ["Объединить силы и сдержать внешнее вторжение", "Об’єднати сили та стримати зовнішнє вторгнення", "Unify forces and resist external invasion"] }
];

const modData = [
  { id: "kaiserreich", title: ["Kaiserreich", "Kaiserreich", "Kaiserreich"], description: ["Альтернативная история после победы Германии в Первой мировой.", "Альтернативна історія після перемоги Німеччини у Першій світовій.", "Alternate history following Germany's victory in the First World War."], url: "https://steamcommunity.com/sharedfiles/filedetails/?id=1521695605", tags: ["alt"], era: ["Альтернативная межвоенная эпоха", "Альтернативний міжвоєнний період", "Alternate interwar era"], scale: ["Глобальный", "Глобальний", "Global"], style: ["Сюжет и события", "Сюжет і події", "Narrative and events"], difficulty: "hard" },
  { id: "millennium-dawn", title: ["Millennium Dawn", "Millennium Dawn", "Millennium Dawn"], description: ["Современная эпоха, политика и экономика XXI века.", "Сучасна епоха, політика й економіка XXI століття.", "Modern-era politics and economics in the 21st century."], url: "https://steamcommunity.com/sharedfiles/filedetails/?id=2777392649", tags: ["modern"], era: ["Современность", "Сучасність", "Modern day"], scale: ["Глобальный", "Глобальний", "Global"], style: ["Политика и экономика", "Політика й економіка", "Politics and economics"], difficulty: "hard" },
  { id: "road-to-56", title: ["The Road to 56", "The Road to 56", "The Road to 56"], description: ["Расширенная межвоенная кампания, фокусы и возможности.", "Розширена міжвоєнна кампанія, фокуси й можливості.", "An expanded interwar campaign with more focuses and options."], url: "https://steamcommunity.com/sharedfiles/filedetails/?id=820260968", tags: ["content"], era: ["1936–1956", "1936–1956", "1936–1956"], scale: ["Глобальный", "Глобальний", "Global"], style: ["Расширенная ваниль", "Розширена базова гра", "Expanded vanilla"], difficulty: "medium" },
  { id: "great-war", title: ["The Great War Redux", "The Great War Redux", "The Great War Redux"], description: ["Кампания и механики, посвящённые Первой мировой войне.", "Кампанія та механіки, присвячені Першій світовій війні.", "A campaign and mechanics centered on the First World War."], url: "https://steamcommunity.com/workshop/browse/?appid=394360&searchtext=The%20Great%20War%20Redux", tags: ["ww1"], era: ["Первая мировая война", "Перша світова війна", "First World War"], scale: ["Глобальный", "Глобальний", "Global"], style: ["Историческая кампания", "Історична кампанія", "Historical campaign"], difficulty: "medium" },
  { id: "tno", title: ["The New Order", "The New Order", "The New Order"], description: ["Обширная альтернативная история с упором на нарратив и политику.", "Масштабна альтернативна історія з акцентом на сюжет і політику.", "A large alternate-history overhaul focused on narrative and politics."], url: "https://steamcommunity.com/workshop/browse/?appid=394360&searchtext=The%20New%20Order%20HOI4", tags: ["alt"], era: ["Альтернативная холодная война", "Альтернативна холодна війна", "Alternate Cold War"], scale: ["Глобальный", "Глобальний", "Global"], style: ["Сюжет и политика", "Сюжет і політика", "Narrative and politics"], difficulty: "hard" },
  { id: "equestria", title: ["Equestria at War", "Equestria at War", "Equestria at War"], description: ["Фэнтезийный мир и самостоятельная стратегическая кампания.", "Фентезійний світ і самостійна стратегічна кампанія.", "A fantasy setting with a fully developed strategy campaign."], url: "https://steamcommunity.com/workshop/browse/?appid=394360&searchtext=Equestria%20at%20War", tags: ["alt", "content"], era: ["Фэнтези", "Фентезі", "Fantasy"], scale: ["Глобальный", "Глобальний", "Global"], style: ["Миростроение и кампания", "Побудова світу й кампанія", "Worldbuilding and campaign"], difficulty: "medium" }
];
const modMetadata = {
  kaiserreich: { eraCode: "alt", genre: "alt", languages: ["en"], countries: ["Germany", "France", "UnitedKingdom", "USSR", "USA", "Japan"] },
  "millennium-dawn": { eraCode: "modern", genre: "modern", languages: ["en"], countries: ["all"] },
  "road-to-56": { eraCode: "ww2", genre: "content", languages: ["en"], countries: ["all"] },
  "great-war": { eraCode: "ww1", genre: "historical", languages: ["en"], countries: ["Germany", "France", "UnitedKingdom", "Japan"] },
  tno: { eraCode: "alt", genre: "narrative", languages: ["en"], countries: ["Germany", "USA", "USSR", "Japan"] },
  equestria: { eraCode: "fantasy", genre: "alt", languages: ["en"], countries: ["all"] }
};
modData.forEach((mod) => Object.assign(mod, modMetadata[mod.id], { scaleCode: "global" }));

const records = {
  countries: nationData.map((item) => ({ ...item, category: "countries", title: item.name, description: item.path })),
  focuses: [
    ["industry", ["Промышленная мобилизация", "Промислова мобілізація", "Industrial Mobilization"], ["Германия · пример направления", "Німеччина · приклад напряму", "Germany · example path"], "medium"],
    ["army", ["Армейская модернизация", "Модернізація армії", "Army Modernization"], ["СССР · пример направления", "СРСР · приклад напряму", "USSR · example path"], "hard"],
    ["navy", ["Защита морских путей", "Захист морських шляхів", "Protect the Sea Lanes"], ["Великобритания · пример направления", "Велика Британія · приклад напряму", "United Kingdom · example path"], "medium"],
    ["industry", ["Экономическая мобилизация", "Економічна мобілізація", "Economic Mobilization"], ["США · пример направления", "США · приклад напряму", "USA · example path"], "easy"],
    ["diplomacy", ["Региональные союзы", "Регіональні союзи", "Regional Alliances"], ["Япония · пример направления", "Японія · приклад напряму", "Japan · example path"], "hard"],
    ["air", ["Контроль воздушного пространства", "Контроль повітряного простору", "Control the Skies"], ["Франция · пример направления", "Франція · приклад напряму", "France · example path"], "hard"],
    ["industry", ["Развитие инфраструктуры", "Розвиток інфраструктури", "Infrastructure Development"], ["Китай · пример направления", "Китай · приклад напряму", "China · example path"], "hard"],
    ["diplomacy", ["Региональная координация", "Регіональна координація", "Regional Coordination"], ["Италия · пример направления", "Італія · приклад напряму", "Italy · example path"], "medium"]
  ].map(([tag, title, description, difficulty], index) => ({ id: `focus-${index}`, category: "focuses", tag, title, description, difficulty, details: true })),
  technologies: [
    ["Промышленность", "Промисловість", "Industry", "Эффективность фабрик и развитие производства", "Ефективність фабрик і розвиток виробництва", "Factory efficiency and production development"],
    ["Электроника", "Електроніка", "Electronics", "Исследовательские бонусы и средства обнаружения", "Дослідницькі бонуси та засоби виявлення", "Research bonuses and detection equipment"],
    ["Радиосвязь", "Радіозв’язок", "Radio", "Координация частей и поддержка управления", "Координація частин і підтримка управління", "Unit coordination and command support"],
    ["Пехотное оружие", "Піхотна зброя", "Infantry Equipment", "Снаряжение и эффективность пехоты", "Спорядження та ефективність піхоти", "Infantry equipment and combat effectiveness"],
    ["Артиллерия", "Артилерія", "Artillery", "Огневая поддержка наземных войск", "Вогнева підтримка сухопутних військ", "Fire support for land forces"],
    ["Бронетехника", "Бронетехніка", "Armour", "Защита, прорыв и мобильность", "Захист, прорив і мобільність", "Protection, breakthrough, and mobility"],
    ["Авиация", "Авіація", "Aviation", "Истребители, поддержка и дальность", "Винищувачі, підтримка й дальність", "Fighters, support, and range"],
    ["Морские технологии", "Морські технології", "Naval Technology", "Корпуса, вооружение и обнаружение флотов", "Корпуси, озброєння та виявлення флотів", "Hull designs, armament, and fleet detection"]
  ].map(([ru, uk, en, dr, du, de], index) => ({ id: `tech-${index}`, category: "technologies", title: [ru, uk, en], description: [dr, du, de], difficulty: "medium" })),
  equipment: [
    ["Пехотное снаряжение", "Піхотне спорядження", "Infantry Equipment", "Базовое оснащение пехотных дивизий.", "Базове оснащення піхотних дивізій.", "Core equipment for infantry divisions."],
    ["Средний танк", "Середній танк", "Medium Tank", "Компромисс между бронёй, скоростью и стоимостью.", "Компроміс між бронею, швидкістю й вартістю.", "A balance of armour, speed, and cost."],
    ["Истребитель", "Винищувач", "Fighter", "Борьба за превосходство в воздухе и перехват.", "Боротьба за перевагу в повітрі та перехоплення.", "Air superiority and interception."],
    ["Эсминец", "Есмінець", "Destroyer", "Охрана конвоев и противолодочная борьба.", "Охорона конвоїв і протичовнова боротьба.", "Convoy escort and anti-submarine warfare."],
    ["Артиллерийская поддержка", "Артилерійська підтримка", "Artillery Support", "Поддержка наземных частей огнём.", "Підтримка сухопутних частин вогнем.", "Fire support for land formations."],
    ["Транспортный самолёт", "Транспортний літак", "Transport Aircraft", "Воздушное снабжение и переброска.", "Повітряне постачання та перекидання.", "Airlifting supplies and forces."]
  ].map(([ru, uk, en, dr, du, de], index) => ({ id: `equipment-${index}`, category: "equipment", title: [ru, uk, en], description: [dr, du, de], difficulty: "easy" })),
  ideologies: [
    ["Демократия", "Демократія", "Democracy", "Коалиции, выборы и дипломатическое сотрудничество.", "Коаліції, вибори й дипломатична співпраця.", "Coalitions, elections, and diplomatic cooperation."],
    ["Коммунизм", "Комунізм", "Communism", "Политические союзы и мобилизационная политика.", "Політичні союзи та мобілізаційна політика.", "Political alliances and mobilization policies."],
    ["Фашизм", "Фашизм", "Fascism", "Авторитарная политика и экспансионистские игровые пути.", "Авторитарна політика та експансіоністські ігрові шляхи.", "Authoritarian politics and expansionist game paths."],
    ["Неприсоединившиеся", "Неприєднані", "Non-Aligned", "Разные формы монархического и нейтрального устройства.", "Різні форми монархічного та нейтрального устрою.", "A range of monarchic and neutral political arrangements."]
  ].map(([ru, uk, en, dr, du, de], index) => ({ id: `ideology-${index}`, category: "ideologies", title: [ru, uk, en], description: [dr, du, de] })),
  events: [
    ["1936 · Старт кампании", "1936 · Початок кампанії", "1936 · Campaign start", "Многие кампании начинаются с перестройки экономики и подготовки армии.", "Багато кампаній починаються з перебудови економіки та підготовки армії.", "Many campaigns begin with economic reorganization and military preparation."],
    ["1938 · Кризис в Европе", "1938 · Криза в Європі", "1938 · Crisis in Europe", "Дипломатические решения меняют напряжённость и баланс сил.", "Дипломатичні рішення змінюють напруженість і баланс сил.", "Diplomatic decisions shift tension and the balance of power."],
    ["1939 · Начало мировой войны", "1939 · Початок світової війни", "1939 · World war begins", "Конфликт в Европе расширяется и вовлекает новые державы.", "Конфлікт у Європі розширюється та залучає нові держави.", "Conflict in Europe expands and draws in more nations."],
    ["1941 · Война на Востоке", "1941 · Війна на Сході", "1941 · War in the East", "Открывается крупнейший сухопутный театр военных действий.", "Відкривається найбільший сухопутний театр воєнних дій.", "The largest land theatre of the war opens."],
    ["1941 · Тихоокеанский фронт", "1941 · Тихоокеанський фронт", "1941 · Pacific theatre", "Расширяется морская война в Азии и Тихом океане.", "Розширюється морська війна в Азії та Тихому океані.", "Naval war expands across Asia and the Pacific."],
    ["1945 · Завершение войны", "1945 · Завершення війни", "1945 · War ends", "Завершается европейская война и капитулирует Япония.", "Завершується війна в Європі та капітулює Японія.", "The war in Europe ends and Japan surrenders."]
  ].map(([ru, uk, en, dr, du, de], index) => ({ id: `event-${index}`, category: "events", title: [ru, uk, en], description: [dr, du, de] })),
  altHistory: [
    ["Если бы Германия выиграла Первую мировую?", "Якби Німеччина перемогла в Першій світовій?", "What if Germany had won the First World War?", "Развилка, лежащая в основе Kaiserreich: новые союзы и политический порядок.", "Розвилка в основі Kaiserreich: нові союзи та політичний порядок.", "The premise behind Kaiserreich: new alliances and a changed political order."],
    ["Мир без Второй мировой", "Світ без Другої світової", "A world without World War II", "Гипотеза для кампании: какие кризисы могли изменить дипломатия и торговля?", "Гіпотеза для кампанії: як дипломатія й торгівля могли змінити кризи?", "A campaign premise: how might diplomacy and trade have changed major crises?"],
    ["Нейтральная Европа", "Нейтральна Європа", "A neutral Europe", "Сценарный вызов: удерживать нейтралитет и не допустить распада баланса сил.", "Сценарний виклик: зберігати нейтралітет і не допустити руйнування балансу сил.", "Scenario challenge: preserve neutrality and maintain the balance of power."],
    ["Ранний кризис в Азии", "Рання криза в Азії", "An early Asian crisis", "Альтернативная развилка с ранним соперничеством держав в Тихом океане.", "Альтернативна розвилка з раннім суперництвом держав у Тихому океані.", "An alternate path with an earlier Pacific power rivalry."]
  ].map(([ru, uk, en, dr, du, de], index) => ({ id: `alternate-${index}`, category: "altHistory", title: [ru, uk, en], description: [dr, du, de] })),
  mods: modData.map((item) => ({ ...item, category: "mods" })),
  flags: nationData.map((item) => ({ id: `flag-${item.id}`, category: "flags", title: item.name, description: item.path, flag: item.flag, difficulty: item.difficulty })),
  interfaces: [
    ["Глобальная карта", "Global map"],
    ["Панель производства", "Production panel"],
    ["Дерево национальных фокусов", "National focus tree"],
    ["Планирование фронта", "Frontline planning"],
    ["Дизайнер техники", "Equipment designer"],
    ["Оперативные планы", "Battle plans"]
  ].map(([ru, en], index) => ({ id: `interface-${index}`, category: "interfaces", title: [ru, ru, en], description: [["Скриншот игровой карты из официальной галереи.", "Знімок ігрової мапи з офіційної галереї.", "Screenshot from the official game gallery."][0], "Зображення з галереї Hearts of Iron IV.", "Screenshot from the Hearts of Iron IV gallery."], image: `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/394360/${["ss_242abc1c2ca21f7d8694ba8d9239d8944217b29f", "ss_679ae0d56f3a3b33591262839588c4b1dc6bef12", "ss_ebcec59e821aa1ee43c6d047eaef4e846af99358", "ss_fc239db7ed07e8ec4e6440cd0c6ced88a955d90e", "ss_c7916f607a289830f424daebe3e2f281afbb456b", "ss_f07f7ebc18d5e6a9692ec748a4f203fe0c748feb"][index]}.1920x1080.jpg?t=1795531455` })),
  multiplayer: [
    ["Лобби", "Lobby", "Общее место сбора игроков перед запуском партии.", "Players gather here before the session starts."],
    ["Пауза", "Pause", "Правила паузы согласуются участниками до начала игры.", "Pause rules should be agreed before play begins."],
    ["Синхронизация", "Desync", "Различие состояния игры у клиентов; обычно требуется восстановить синхронность.", "A mismatch in clients' game state; synchronization may need to be restored."],
    ["Хост", "Host", "Игрок, который создаёт сессию и отвечает за её настройки.", "The player who creates the session and controls its settings."],
    ["Правила лобби", "Lobby rules", "Заранее согласуйте страны, моды, DLC и ограничения.", "Agree on countries, mods, DLC, and restrictions in advance."],
    ["Версии и моды", "Versions and mods", "Все участники должны использовать совместимый набор игры и модификаций.", "Players need a compatible game and mod setup."]
  ].map(([ru, en, dr, de], index) => ({ id: `mp-${index}`, category: "multiplayer", title: [ru, ru, en], description: [dr, dr, de] }))
};

records.creators = [
  { id: "creator-vonsad", category: "creators", title: ["Vonsad", "Vonsad", "Vonsad"], description: ["Стратегии и кампании HOI4 на русском.", "Стратегії та кампанії HOI4 російською.", "HOI4 strategy and campaigns in Russian."], url: "https://www.youtube.com/results?search_query=Vonsad+HOI4" },
  { id: "creator-soldier", category: "creators", title: ["Тупой Солдат", "Тупой Солдат", "Tupoy Soldat"], description: ["Игровые истории и необычные кампании на русском.", "Ігрові історії та незвичні кампанії російською.", "Game stories and unusual campaigns in Russian."], url: "https://www.youtube.com/results?search_query=Тупой+Солдат+HOI4" },
  { id: "creator-ukrainian", category: "creators", title: ["Українські HOI4-автори", "Українські HOI4-автори", "Ukrainian HOI4 creators"], description: ["Україномовні відео, кампанії та гайди.", "Україномовні відео, кампанії та гайди.", "Ukrainian-language videos, campaigns, and guides."], url: "https://www.youtube.com/results?search_query=HOI4+українською" },
  { id: "creator-search", category: "creators", title: ["Новые авторы HOI4", "Нові автори HOI4", "More HOI4 creators"], description: ["Поиск новых каналов и серий по Hearts of Iron IV.", "Пошук нових каналів і серій про Hearts of Iron IV.", "Find more Hearts of Iron IV channels and series."], url: "https://www.youtube.com/results?search_query=Hearts+of+Iron+IV+HOI4" }
];

records.flags.forEach((item, index) => { item.flag = nationData[index].flag; });

const difficultyKey = { easy: "difficultyEasy", medium: "difficultyMedium", hard: "difficultyHard" };
const categories = ["countries", "focuses", "technologies", "equipment", "ideologies", "events", "altHistory", "mods", "flags", "interfaces", "multiplayer", "creators"];
const toolTypes = ["division", "tank", "plane", "ship", "production", "resources", "scenario", "challenge", "countryGen", "altGen"];
let activeCatalog = "countries";
let favoritesOnly = false;
let currentTool = "division";
let selectedComparison = new Set();
let selectedCountryComparison = new Set();
let audioContext;
let pageVisitCount;
let themeMode = storage.get("hoi4-theme", storage.get("hoi4-dark-theme", false) ? "dark" : "auto");

function applyTheme(mode, language = document.documentElement.lang) {
  themeMode = mode;
  const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  document.body.classList.toggle("theme-dark", mode === "dark" || (mode === "auto" && systemDark));
  document.body.classList.toggle("theme-light", mode === "light");
  document.querySelector("#themeToggle").textContent = tr(`theme${mode[0].toUpperCase()}${mode.slice(1)}`, language);
}

function applyExtraLanguage(language) {
  document.querySelectorAll("[data-extra]").forEach((element) => {
    element.textContent = tr(element.dataset.extra, language);
  });
  document.querySelectorAll("[data-extra-placeholder]").forEach((element) => {
    element.placeholder = tr(element.dataset.extraPlaceholder, language);
  });
  document.querySelectorAll("[data-extra-aria]").forEach((element) => {
    element.setAttribute("aria-label", tr(element.dataset.extraAria, language));
  });
  document.querySelectorAll("[data-extra-alt]").forEach((element) => {
    element.alt = tr(element.dataset.extraAlt, language);
  });
  document.querySelectorAll(".copy-section").forEach((button) => {
    button.textContent = tr("copySection", language);
  });
  document.querySelector("#showFavorites").textContent = tr(favoritesOnly ? "showAll" : "showFavorites", language);
  renderDashboard(language);
  renderCatalog(language);
  renderTools(language);
  renderReferenceLists(language);
}

function renderDashboard(language) {
  const quotes = [
    [["Планы редко переживают первый контакт с противником.", "Плани рідко переживають перший контакт із противником.", "No plan survives first contact with the enemy."], ["Карл фон Клаузевиц · пересказ", "Карл фон Клаузевіц · переказ", "Carl von Clausewitz · paraphrase"]],
    [["Логистика — невидимая линия фронта.", "Логістика — невидима лінія фронту.", "Logistics is the invisible frontline."], ["Штабная поговорка", "Штабний вислів", "Staff-room saying"]],
    [["Победа начинается задолго до первого боя.", "Перемога починається задовго до першого бою.", "Victory begins long before the first battle."], ["Оперативная сводка", "Оперативне зведення", "Operations briefing"]]
  ];
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  document.querySelector("#dailyQuote").textContent = loc(quote[0], language);
  document.querySelector("#quoteSource").textContent = loc(quote[1], language);

  const day = Math.floor(Date.now() / 86400000);
  const nation = nationData[day % nationData.length];
  const mod = modData[day % modData.length];
  const diff = (value) => tr(difficultyKey[value], language);
  document.querySelector("#countryOfDay").innerHTML =
    `<div class="daily-flag">${nation.flag}</div><h3>${escapeHTML(loc(nation.name, language))}</h3>` +
    `<p>${escapeHTML(loc(nation.path, language))}</p><p><b>${tr("capital", language)}:</b> ${escapeHTML(loc(nation.capital, language))}</p>` +
    `<p><b>${tr("level", language)}:</b> ${diff(nation.difficulty)}</p>` +
    `<a href="#database" data-open-country="${nation.id}">${tr("path", language)} →</a>`;
  document.querySelector("#modOfDay").innerHTML =
    `<h3>${escapeHTML(loc(mod.title, language))}</h3><p>${escapeHTML(loc(mod.description, language))}</p>` +
    `<a href="${mod.url}" target="_blank" rel="noopener">${tr("openWorkshop", language)}</a>`;

  const news = [
    ["📚", ["Добавлены трекер достижений, DLC, хронология и инструменты планирования кампании.", "Додано трекер досягнень, DLC, хронологію та інструменти планування кампанії.", "Added an achievement tracker, DLC archive, timeline, and campaign-planning tools."], "v2.1.0"],
    ["🗺️", ["Добавлены энциклопедия, карта кампании и сценарные подборки.", "Додано енциклопедію, мапу кампанії та добірки сценаріїв.", "Added the encyclopedia, campaign map, and scenario collections."], "v2.0.0"],
    ["🧰", ["Добавлены генераторы кампаний, калькуляторы и War Room.", "Додано генератори кампаній, калькулятори та War Room.", "Added campaign generators, calculators, and the War Room."], "v1.5.0"],
    ["🌐", ["Добавлена поддержка русского, украинского и английского языков.", "Додано підтримку української, російської та англійської мов.", "Added Russian, Ukrainian, and English language support."], "v1.0.0"]
  ];
  document.querySelector("#siteNews").innerHTML = news.map(([icon, text, version]) =>
    `<li><span>${icon}</span><div><b>${version}</b><p>${escapeHTML(loc(text, language))}</p></div></li>`
  ).join("");
  document.querySelector("#changeHistory").innerHTML = news.map(([, text, version]) =>
    `<li><b>${version}</b> — ${escapeHTML(loc(text, language))}</li>`
  ).join("");

  if (pageVisitCount === undefined) {
    pageVisitCount = storage.get("hoi4-visits", 0) + 1;
    storage.set("hoi4-visits", pageVisitCount);
  }
  const counts = {
    mods: records.mods.length,
    countries: nationData.length,
    records: Object.values(records).reduce((sum, entries) => sum + entries.length, 0),
    tools: toolTypes.length,
    visits: pageVisitCount
  };
  document.querySelectorAll("[data-stat]").forEach((element) => {
    element.textContent = counts[element.dataset.stat].toLocaleString(language);
  });
  const seenVersion = storage.get("hoi4-last-version", "");
  const notice = document.querySelector("#updateNotice");
  if (seenVersion !== "2.1.0") {
    notice.hidden = false;
    notice.textContent = tr("updateNotice", language);
    storage.set("hoi4-last-version", "2.1.0");
  }
}

function allItems() {
  return categories.flatMap((category) => records[category]);
}

function cardDetails(item, language) {
  if (item.category === "countries") {
    const extended = item.ideology
      ? `<div><dt>${tr("startingIdeology", language)}</dt><dd>${escapeHTML(loc(item.ideology, language))}</dd></div>` +
        `<div><dt>${tr("strengths", language)}</dt><dd>${escapeHTML(loc(item.strengths, language))}</dd></div>` +
        `<div><dt>${tr("weaknesses", language)}</dt><dd>${escapeHTML(loc(item.weaknesses, language))}</dd></div>` +
        `<div><dt>${tr("historicalSituation", language)}</dt><dd>${escapeHTML(loc(item.history, language))}</dd></div>` +
        `<div><dt>${tr("countryTag", language)}</dt><dd><code>${escapeHTML(item.gameTag)}</code></dd></div>` +
        `<div><dt>${tr("alternativePath", language)}</dt><dd>${escapeHTML(loc(item.altPaths, language))}</dd></div>`
      : "";
    return `<dl class="card-facts"><div><dt>${tr("capital", language)}</dt><dd>${escapeHTML(loc(item.capital, language))}</dd></div>` +
      `<div><dt>${tr("leader", language)}</dt><dd>${escapeHTML(loc(item.leader, language))}</dd></div>` +
      `<div><dt>${tr("industry", language)}</dt><dd>${escapeHTML(loc(item.industry, language))}</dd></div>` +
      `<div><dt>${tr("level", language)}</dt><dd>${tr(difficultyKey[item.difficulty], language)}</dd></div>${extended}</dl>` +
      `<p>${tr("countryFactNote", language)}</p>`;
  }
  if (item.category === "focuses") {
    return `<dl class="card-facts"><div><dt>${tr("focusRequirements", language)}</dt><dd>${escapeHTML(loc(["Наличие политической власти и выполненных предварительных фокусов", "Наявність політичної влади та виконаних попередніх фокусів", "Available political power and prerequisite focuses"], language))}</dd></div>` +
      `<div><dt>${tr("focusRewards", language)}</dt><dd>${escapeHTML(loc(["Возможны бонусы к промышленности, исследованиям или армии", "Можливі бонуси до промисловості, досліджень або армії", "May grant industry, research, or army bonuses"], language))}</dd></div>` +
      `<div><dt>${tr("focusConsequences", language)}</dt><dd>${escapeHTML(loc(["Открывает следующие решения и может изменить внешнюю политику", "Відкриває наступні рішення та може змінити зовнішню політику", "Can unlock decisions and affect foreign policy"], language))}</dd></div></dl><p>${tr("valuesIllustrative", language)}</p>`;
  }
  if (item.category === "mods") {
    const languageNames = { en: ["Английский", "Англійська", "English"], ru: ["Русский", "Російська", "Russian"], uk: ["Украинский", "Українська", "Ukrainian"] };
    const listedLanguages = (item.languages || []).map((code) =>
      languageNames[code] ? loc(languageNames[code], language) : code.toUpperCase()
    ).join(", ") || "—";
    return `<dl class="card-facts"><div><dt>${tr("era", language)}</dt><dd>${escapeHTML(loc(item.era, language))}</dd></div>` +
      `<div><dt>${tr("scale", language)}</dt><dd>${escapeHTML(loc(item.scale, language))}</dd></div>` +
      `<div><dt>${tr("style", language)}</dt><dd>${escapeHTML(loc(item.style, language))}</dd></div>` +
      `<div><dt>${tr("level", language)}</dt><dd>${tr(difficultyKey[item.difficulty], language)}</dd></div>` +
      `<div><dt>${tr("modLanguages", language)}</dt><dd>${escapeHTML(listedLanguages)}</dd></div>` +
      `<div><dt>${tr("modVersion", language)}</dt><dd>${tr("versionCheck", language)}</dd></div>` +
      `<div><dt>${tr("modMultiplayer", language)}</dt><dd>${tr(item.multiplayer ? "available" : "unavailable", language)}</dd></div>` +
      `<div><dt>${tr("modAltPaths", language)}</dt><dd>${tr(item.alternatePaths ? "available" : "unavailable", language)}</dd></div>` +
      `<div><dt>${tr("modNewCountries", language)}</dt><dd>${tr(item.newCountries ? "available" : "unavailable", language)}</dd></div>` +
      `<div><dt>${tr("modNewMechanics", language)}</dt><dd>${tr(item.newMechanics ? "available" : "unavailable", language)}</dd></div></dl>` +
      `<p>${tr("modLocalizationNote", language)}</p>`;
  }
  if (item.category === "flags") return `<p class="flag-display">${item.flag}</p><p>${tr("flagNote", language)}</p>`;
  if (item.category === "interfaces") return `<img class="interface-thumb" src="${item.image}" alt="${escapeHTML(loc(item.title, language))}" loading="lazy">`;
  return `<p>${escapeHTML(loc(item.description, language))}</p>`;
}

function renderCatalog(language, query = document.querySelector("#catalogFilter").value) {
  const grid = document.querySelector("#catalogGrid");
  let items = records[activeCatalog] || [];
  const normalized = query.trim().toLocaleLowerCase(language);
  const favorites = new Set(storage.get("hoi4-favorites", []));
  const modFilters = document.querySelector("#modFilters");
  modFilters.hidden = activeCatalog !== "mods";
  document.querySelector("#countryRouteFilterWrap").hidden = activeCatalog !== "countries";
  if (favoritesOnly) items = items.filter((item) => favorites.has(item.id));
  if (activeCatalog === "countries") {
    const level = document.querySelector("#catalogDifficulty").value;
    if (level !== "all") items = items.filter((item) => item.difficulty === level);
    const route = document.querySelector("#countryRouteFilter").value;
    if (route !== "all") items = items.filter((item) => item.recommendations?.includes(route));
  }
  if (activeCatalog === "mods") {
    const era = document.querySelector("#modEra").value;
    const genre = document.querySelector("#modGenre").value;
    const scale = document.querySelector("#modScale").value;
    const modLanguage = document.querySelector("#modLanguage").value;
    const country = document.querySelector("#modCountry").value;
    const modDifficulty = document.querySelector("#modDifficulty").value;
    const compatibility = document.querySelector("#modCompatibility").value;
    const sort = document.querySelector("#modSort").value;
    items = items.filter((item) =>
      (era === "all" || item.eraCode === era) &&
      (genre === "all" || item.genre === genre || item.tags.includes(genre)) &&
      (scale === "all" || item.scaleCode === scale) &&
      (modLanguage === "all" || item.languages.includes(modLanguage)) &&
      (country === "all" || item.countries.includes("all") || item.countries.includes(country)) &&
      (modDifficulty === "all" || item.difficulty === modDifficulty) &&
      (compatibility === "all" || item.compatibility === compatibility)
    );
    if (sort === "alpha") items.sort((a, b) => loc(a.title, language).localeCompare(loc(b.title, language), language));
    if (sort === "popular") items.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    if (sort === "newest") items.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
  }
  if (normalized) {
    items = items.filter((item) =>
      `${loc(item.title, language)} ${loc(item.description, language)}`.toLocaleLowerCase(language).includes(normalized)
    );
  }
  if (!items.length) {
    grid.innerHTML = `<p class="empty-state">${favoritesOnly ? tr("noFavorites", language) : tr("searchEmpty", language)}</p>`;
  } else {
    grid.innerHTML = items.map((item) => {
      const title = loc(item.title, language);
      const description = loc(item.description, language);
      const isFavorite = favorites.has(item.id);
      const compareButton = item.category === "mods"
        ? `<label class="compare-check"><input type="checkbox" data-compare="${item.id}" ${selectedComparison.has(item.id) ? "checked" : ""}> ${tr("compare", language)}</label>`
        : "";
      const countryCompareButton = item.category === "countries"
        ? `<label class="compare-check"><input type="checkbox" data-country-compare="${item.id}" ${selectedCountryComparison.has(item.id) ? "checked" : ""}> ${tr("compare", language)}</label>`
        : "";
      const categoryLabels = {
        countries: "catalogCountries", focuses: "catalogFocuses", technologies: "catalogTech",
        equipment: "catalogEquipment", ideologies: "catalogIdeology", events: "catalogEvents",
        altHistory: "catalogAlt", mods: "catalogMods", flags: "catalogFlags",
        interfaces: "catalogInterfaces", multiplayer: "catalogMultiplayer", creators: "catalogCreators"
      };
      const externalLink = item.category === "mods" || item.category === "creators"
        ? `<a class="record-link" href="${item.url}" target="_blank" rel="noopener">${tr(item.category === "mods" ? "openWorkshop" : "recentVideos", language)}</a>`
        : "";
      const flag = item.flag ? `<span class="record-flag">${item.flag}</span>` : "";
      return `<article class="info-card" id="entry-${item.id}" data-entry="${item.id}">` +
        `<div class="info-card-top">${flag}<span class="record-category">${tr(categoryLabels[activeCatalog], language)}</span>` +
        `<button type="button" class="favorite-toggle" data-favorite="${item.id}" aria-label="${isFavorite ? tr("unfavorite", language) : tr("favorite", language)}" aria-pressed="${isFavorite}">${isFavorite ? "★" : "☆"}</button></div>` +
        `<h3>${escapeHTML(title)}</h3><p>${escapeHTML(description)}</p>${cardDetails(item, language)}${externalLink}${compareButton}${countryCompareButton}</article>`;
    }).join("");
  }
  document.querySelector("#catalogResultCount").textContent = `${tr("searchMatches", language)}: ${items.length}`;
  document.querySelectorAll(".info-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.target.closest("[data-favorite]")) {
        event.preventDefault();
        const id = event.target.closest("[data-favorite]").dataset.favorite;
        const list = new Set(storage.get("hoi4-favorites", []));
        if (list.has(id)) list.delete(id); else list.add(id);
        storage.set("hoi4-favorites", [...list]);
        renderCatalog(language);
      }
      if (event.target.matches("[data-compare]")) {
        const id = event.target.dataset.compare;
        if (event.target.checked) selectedComparison.add(id); else selectedComparison.delete(id);
      }
      if (event.target.matches("[data-country-compare]")) {
        const id = event.target.dataset.countryCompare;
        if (event.target.checked) selectedCountryComparison.add(id); else selectedCountryComparison.delete(id);
      }
    });
  });
}

function renderTools(language) {
  const labels = {
    division: "toolDivision", tank: "toolTank", plane: "toolPlane", ship: "toolShip",
    production: "toolProduction", resources: "toolResources", scenario: "toolScenario",
    challenge: "toolChallenge", countryGen: "toolCountryGen", altGen: "toolAltGen"
  };
  document.querySelector("#toolTabs").innerHTML = toolTypes.map((tool) =>
    `<button type="button" data-tool="${tool}" aria-pressed="${currentTool === tool}">${tr(labels[tool], language)}</button>`
  ).join("");
  document.querySelector("#toolPanel").innerHTML = toolMarkup(currentTool, language);
}

function field(name, label, value = 1, min = 0, max = 99) {
  return `<label>${tr(label)}<input type="number" name="${name}" value="${value}" min="${min}" max="${max}" required></label>`;
}

function selectField(name, label, choices) {
  return `<label>${tr(label)}<select name="${name}">${choices.map(([value, key]) => `<option value="${value}">${tr(key)}</option>`).join("")}</select></label>`;
}

function toolMarkup(tool, language) {
  const submit = `<button type="submit" class="button button-primary">${tr("calculate", language)}</button>`;
  const formStart = `<form class="estimator-form" data-estimator="${tool}">`;
  if (tool === "division") return `<div class="tool-intro">${tr("toolDisclaimer", language)}</div>${formStart}` +
    `${field("infantry", "infantry", 9, 0, 40)}${field("artillery", "artillery", 1, 0, 20)}${field("support", "supportCompanies", 2, 0, 5)}${submit}</form><output class="tool-output"></output>`;
  if (tool === "tank") return `${formStart}${selectField("chassis", "chassis", [["light", "armorLight"], ["medium", "armorMedium"], ["heavy", "armorHeavy"]])}` +
    `${selectField("engine", "engine", [["basic", "engineBasic"], ["advanced", "engineAdvanced"]])}${selectField("armor", "armor", [["light", "armorLight"], ["medium", "armorMedium"], ["heavy", "armorHeavy"]])}` +
    `${selectField("gun", "gun", [["support", "gunSupport"], ["medium", "gunMedium"], ["heavy", "gunHeavy"]])}${submit}</form><output class="tool-output"></output>`;
  if (tool === "plane") return `${formStart}${selectField("airframe", "airframe", [["fighter", "fighter"], ["tactical", "tacticalBomber"], ["naval", "navalBomber"]])}` +
    `${selectField("weapons", "weapons", [["light", "armorLight"], ["heavy", "armorHeavy"]])}${field("range", "range", 2, 1, 5)}${field("payload", "payload", 1, 0, 5)}${submit}</form><output class="tool-output"></output>`;
  if (tool === "ship") return `${formStart}${selectField("hull", "hull", [["destroyer", "destroyer"], ["cruiser", "cruiser"], ["battleship", "battleship"], ["carrier", "carrier"]])}` +
    `${selectField("engine", "shipEngine", [["basic", "engineBasic"], ["advanced", "engineAdvanced"]])}${selectField("battery", "mainBattery", [["light", "armorLight"], ["medium", "armorMedium"], ["heavy", "armorHeavy"]])}` +
    `${field("screening", "screening", 1, 0, 8)}${submit}</form><output class="tool-output"></output>`;
  if (tool === "production") return `${formStart}${field("factories", "factories", 15, 1, 200)}${field("efficiency", "efficiency", 70, 1, 100)}${field("cost", "unitCost", 10, 1, 1000)}${field("units", "desiredUnits", 100, 1, 100000)}${field("existing", "existingUnits", 0, 0, 100000)}${submit}</form><output class="tool-output"></output>`;
  if (tool === "resources") return `${formStart}${field("factories", "resourceFactories", 15, 1, 200)}${field("steel", "steelPerFactory", 2, 0, 100)}${field("rubber", "rubberPerFactory", 1, 0, 100)}${field("aluminium", "aluminiumPerFactory", 1, 0, 100)}${submit}</form><output class="tool-output"></output>`;
  if (tool === "countryGen") return `${formStart}${selectField("region", "continent", [["all", "anyRegion"], ["europe", "europe"], ["asia", "asia"], ["america", "america"]])}${selectField("difficulty", "difficulty", [["all", "filterAnyDifficulty"], ["easy", "difficultyEasy"], ["medium", "difficultyMedium"], ["hard", "difficultyHard"]])}${selectField("historical", "historical", [["all", "filterAll"], ["historical", "historicalPath"], ["alt", "altPath"]])}${submit}</form><output class="tool-output"></output>`;
  if (tool === "scenario") return `${formStart}${selectField("historical", "historical", [["historical", "historicalPath"], ["alt", "altPath"]])}${selectField("difficulty", "difficulty", [["all", "filterAnyDifficulty"], ["easy", "difficultyEasy"], ["medium", "difficultyMedium"], ["hard", "difficultyHard"]])}${submit}</form><output class="tool-output"></output>`;
  if (tool === "challenge") return `<button type="button" class="button button-primary" data-generate="challenge">${tr("randomize", language)}</button><output class="tool-output"></output>`;
  return `<button type="button" class="button button-primary" data-generate="${tool}">${tr("randomize", language)}</button><output class="tool-output"></output>`;
}

function makeToolResult(tool, form, language) {
  const values = Object.fromEntries(new FormData(form));
  if (tool === "division") {
    const battalions = +values.infantry + +values.artillery;
    const width = +values.infantry * 2 + +values.artillery * 3;
    const equipment = +values.infantry * 1000 + +values.artillery * 400 + +values.support * 300;
    return `<b>${tr("battalions", language)}:</b> ${battalions} · <b>${tr("estimatedWidth", language)}:</b> ${width}<br><b>${tr("equipmentNeed", language)}:</b> ~${equipment}`;
  }
  if (tool === "tank") {
    const armor = { light: 1, medium: 2, heavy: 3 }[values.armor];
    const speed = values.chassis === "light" ? 9 : values.chassis === "medium" ? 7 : 4;
    const reliability = Math.max(25, 100 - armor * 12 - (values.engine === "advanced" ? 8 : 0));
    const gun = { support: 5, medium: 15, heavy: 25 }[values.gun];
    const cost = 8 + armor * 4 + gun / 5 + (values.engine === "advanced" ? 5 : 2);
    return `<b>${tr("speed", language)}:</b> ${speed} · <b>${tr("reliability", language)}:</b> ${reliability}% · <b>${tr("firepower", language)}:</b> ${armor * 20 + gun + 30}<br><b>${tr("estimatedCost", language)}:</b> ${cost} (условных ед.)`;
  }
  if (tool === "plane") {
    const base = values.airframe === "fighter" ? 35 : values.airframe === "tactical" ? 50 : 45;
    return `<b>${tr("range", language)}:</b> ${+values.range * 500} km · <b>${tr("payload", language)}:</b> ${+values.payload * 250} kg<br><b>${tr("firepower", language)}:</b> ${base + +values.payload * 7} · <b>${tr("estimatedCost", language)}:</b> ${base + +values.range * 3 + +values.payload * 4}`;
  }
  if (tool === "ship") {
    const base = { destroyer: 10, cruiser: 22, battleship: 38, carrier: 32 }[values.hull];
    return `<b>${tr("firepower", language)}:</b> ${base + +values.screening * 2} · <b>${tr("screening", language)}:</b> ${+values.screening}<br><b>${tr("estimatedCost", language)}:</b> ${base + (values.engine === "advanced" ? 8 : 3)} (условных ед.)`;
  }
  if (tool === "production") {
    const daily = +values.factories * 5 * (+values.efficiency / 100);
    const needed = Math.max(0, +values.units - +values.existing);
    const days = Math.ceil(needed * +values.cost / daily);
    return `<b>${tr("daysNeeded", language)}:</b> ${days} · ${tr("desiredUnits", language)}: ${values.units}<br>${tr("valuesIllustrative", language)}`;
  }
  if (tool === "resources") {
    const factories = +values.factories;
    return `<b>Steel:</b> ${factories * +values.steel} · <b>Rubber:</b> ${factories * +values.rubber} · <b>Aluminium:</b> ${factories * +values.aluminium}<br>${tr("resourceEstimate", language)}`;
  }
  if (tool === "countryGen") {
    const candidates = nationData.filter((country) =>
      (values.region === "all" || country.region === values.region) &&
      (values.difficulty === "all" || country.difficulty === values.difficulty) &&
      (values.historical === "all" || Boolean(country.path))
    );
    const country = candidates[Math.floor(Math.random() * candidates.length)];
    if (!country) return tr("searchEmpty", language);
    const altPaths = [
      ["Сформировать независимый блок и удержать региональный баланс сил.", "Сформувати незалежний блок і втримати регіональний баланс сил.", "Build an independent bloc and preserve regional balance."],
      ["Сменить политический курс и заключить неожиданные союзы.", "Змінити політичний курс і укласти неочікувані союзи.", "Change political direction and forge unexpected alliances."],
      ["Сосредоточиться на промышленности и сдерживании угроз.", "Зосередитися на промисловості та стримуванні загроз.", "Focus on industry and containing threats."]
    ];
    const route = values.historical === "alt"
      ? loc(altPaths[Math.floor(Math.random() * altPaths.length)], language)
      : loc(country.path, language);
    return `<span class="daily-flag">${country.flag}</span><b>${escapeHTML(loc(country.name, language))}</b> · ${tr(difficultyKey[country.difficulty], language)}<br>${escapeHTML(route)}`;
  }
  if (tool === "scenario") {
    const candidate = nationData[Math.floor(Math.random() * nationData.length)];
    const historical = values.historical === "historical";
    return `<b>${tr("generated", language)}:</b> ${escapeHTML(loc(candidate.name, language))} · ${tr(historical ? "historicalPath" : "altPath", language)} · ${tr(difficultyKey[values.difficulty === "all" ? candidate.difficulty : values.difficulty], language)}<br>${escapeHTML(loc(candidate.path, language))}`;
  }
  return "";
}

function renderReferenceLists(language) {
  const scenarios = records.altHistory.slice(0, 3);
  document.querySelector("#scenarioList").innerHTML = scenarios.map((item) =>
    `<p><b>${escapeHTML(loc(item.title, language))}</b><br>${escapeHTML(loc(item.description, language))}</p>`
  ).join("");
  document.querySelector("#multiplayerGlossary").innerHTML = records.multiplayer.slice(0, 4).map((item) =>
    `<p><b>${escapeHTML(loc(item.title, language))}</b> — ${escapeHTML(loc(item.description, language))}</p>`
  ).join("");
  const goal = storage.get("hoi4-war-goals", "");
  document.querySelector("#warGoals").value = goal;
}

function showToast(message) {
  const toast = document.querySelector("#siteToast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("visible"), 2600);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(tr("copied"));
  } catch (error) {
    console.warn("Clipboard API unavailable; using the selection fallback.", error);
    const temporary = document.createElement("textarea");
    temporary.value = text;
    temporary.style.position = "fixed";
    temporary.style.opacity = "0";
    document.body.append(temporary);
    temporary.select();
    const copied = document.execCommand("copy");
    temporary.remove();
    showToast(copied ? tr("copied") : tr("noClipboard"));
  }
}

function initializeFeatures() {
  const language = document.documentElement.lang;
  applyExtraLanguage(language);
  const visitCount = storage.get("hoi4-visits", 0);
  storage.set("hoi4-visits", visitCount);
  document.querySelectorAll(".section-heading").forEach((heading) => {
    const parent = heading.closest("section");
    if (!parent?.id) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-section";
    button.dataset.copySection = parent.id;
    button.textContent = tr("copySection", language);
    heading.append(button);
  });

  const previousVisit = storage.get("hoi4-last-visit", "");
  if (previousVisit) {
    const continueLink = document.createElement("a");
    continueLink.className = "resume-link";
    continueLink.href = `#${previousVisit}`;
    continueLink.textContent = tr("continue", language);
    document.querySelector(".command-actions").prepend(continueLink);
  }
  storage.set("hoi4-last-visit", "");

  const creatorCards = [...document.querySelectorAll(".creator-card")];
  creatorCards.forEach((card, index) => {
    card.dataset.contentLanguage = index === 3 ? "uk" : "ru";
    card.dataset.contentType = ["letsplay,mods", "letsplay,memes", "letsplay,multiplayer", "guides,multiplayer"][index];
  });

  document.querySelector("#creatorLanguage").addEventListener("change", filterCreators);
  document.querySelector("#creatorType").addEventListener("change", filterCreators);
  document.querySelector("#creatorSuggestion").addEventListener("submit", (event) => {
    event.preventDefault();
    const list = storage.get("hoi4-creator-suggestions", []);
    list.push({ name: document.querySelector("#creatorSuggestionInput").value.trim(), date: new Date().toISOString() });
    storage.set("hoi4-creator-suggestions", list);
    document.querySelector("#creatorSuggestionInput").value = "";
    showToast(tr("suggestionSaved"));
  });

  document.querySelector("#catalogType").addEventListener("change", (event) => {
    activeCatalog = event.target.value;
    favoritesOnly = false;
    document.querySelector("#showFavorites").textContent = tr("showFavorites");
    renderCatalog(document.documentElement.lang);
  });
  document.querySelector("#catalogFilter").addEventListener("input", () => renderCatalog(document.documentElement.lang));
  document.querySelector("#catalogDifficulty").addEventListener("change", () => renderCatalog(document.documentElement.lang));
  document.querySelector("#countryRouteFilter").addEventListener("change", () => renderCatalog(document.documentElement.lang));
  ["modEra", "modGenre", "modScale", "modLanguage", "modCountry", "modDifficulty", "modCompatibility", "modSort"].forEach((id) => {
    document.querySelector(`#${id}`).addEventListener("change", () => renderCatalog(document.documentElement.lang));
  });
  document.querySelector("#showFavorites").addEventListener("click", (event) => {
    favoritesOnly = !favoritesOnly;
    event.currentTarget.textContent = tr(favoritesOnly ? "showAll" : "showFavorites");
    renderCatalog(document.documentElement.lang);
  });
  document.querySelector("#compareMods").addEventListener("click", () => {
    const selected = modData.filter((item) => selectedComparison.has(item.id));
    const output = document.querySelector("#comparisonOutput");
    if (selected.length < 2) {
      output.textContent = tr("compareNeedTwo");
      return;
    }
    output.innerHTML = `<h3>${tr("comparison")}</h3><div class="comparison-grid">${selected.map((item) =>
      `<article><b>${escapeHTML(loc(item.title))}</b><p>${tr("era")}: ${escapeHTML(loc(item.era))}</p><p>${tr("scale")}: ${escapeHTML(loc(item.scale))}</p><p>${tr("style")}: ${escapeHTML(loc(item.style))}</p></article>`
    ).join("")}</div>`;
  });
  document.querySelector("#compareCountries").addEventListener("click", () => {
    const selected = nationData.filter((country) => selectedCountryComparison.has(country.id));
    const output = document.querySelector("#countryComparisonOutput");
    if (selected.length !== 2) {
      output.textContent = tr("compareNeedTwoCountries", document.documentElement.lang);
      return;
    }
    output.innerHTML = `<h3>${tr("countryComparisonTitle", document.documentElement.lang)}</h3><div class="comparison-grid">${selected.map((country) =>
      `<article><b>${country.flag} ${escapeHTML(loc(country.name))}</b><p>${tr("capital")}: ${escapeHTML(loc(country.capital))}</p><p>${tr("level")}: ${tr(difficultyKey[country.difficulty])}</p><p>${tr("startingIdeology")}: ${escapeHTML(loc(country.ideology))}</p><p>${tr("strengths")}: ${escapeHTML(loc(country.strengths))}</p><p>${tr("weaknesses")}: ${escapeHTML(loc(country.weaknesses))}</p></article>`
    ).join("")}</div>`;
  });
  document.querySelector("#recommendMods").addEventListener("click", () => {
    const preferences = [...document.querySelectorAll("#modPreferences input:checked")].map((input) => input.value);
    document.querySelector("#modPreferences").hidden = false;
    activeCatalog = "mods";
    document.querySelector("#catalogType").value = "mods";
    const recommended = modData.filter((item) => preferences.some((preference) => item.tags.includes(preference)));
    renderCatalog(document.documentElement.lang, "");
    const allowed = new Set(recommended.map((item) => item.id));
    document.querySelectorAll(".info-card").forEach((card) => {
      card.hidden = !allowed.has(card.dataset.entry);
    });
  });

  document.querySelector("#toolTabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-tool]");
    if (!button) return;
    currentTool = button.dataset.tool;
    renderTools(document.documentElement.lang);
  });
  document.querySelector("#toolPanel").addEventListener("submit", (event) => {
    if (!event.target.matches("[data-estimator]")) return;
    event.preventDefault();
    const result = makeToolResult(event.target.dataset.estimator, event.target, document.documentElement.lang);
    event.target.nextElementSibling.innerHTML = result;
  });
  document.querySelector("#toolPanel").addEventListener("click", (event) => {
    const button = event.target.closest("[data-generate]");
    if (!button) return;
    const type = button.dataset.generate;
    const output = button.parentElement.querySelector(".tool-output");
    const language = document.documentElement.lang;
    if (type === "challenge") {
      const challenges = [
        ["Выиграй кампанию, не расширяя армию после 1939 года.", "Виграй кампанію, не розширюючи армію після 1939 року.", "Win the campaign without expanding your army after 1939."],
        ["Сохрани нейтралитет до 1940 года.", "Зберігай нейтралітет до 1940 року.", "Remain neutral until 1940."],
        ["Победи, используя только авиацию и флот для наступления.", "Переможи, використовуючи для наступу лише авіацію та флот.", "Win using only air and naval forces for offensives."]
      ];
      output.textContent = loc(challenges[Math.floor(Math.random() * challenges.length)], language);
    } else if (type === "altGen") {
      const scenarios = records.altHistory;
      const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
      output.innerHTML = `<b>${tr("generated", language)}:</b> ${escapeHTML(loc(scenario.title, language))}<br>${escapeHTML(loc(scenario.description, language))}`;
    }
  });

  document.querySelector("#saveWarNotes").addEventListener("click", () => {
    storage.set("hoi4-war-goals", document.querySelector("#warGoals").value);
    document.querySelector("#warSaveStatus").textContent = tr("notesSaved");
    showToast(tr("notesSaved"));
  });
  document.querySelector(".ops-map").addEventListener("click", (event) => {
    const marker = event.target.closest("[data-country]");
    if (!marker) return;
    const country = nationData.find((item) => item.id === marker.dataset.country);
    document.querySelector("#mapSelection").innerHTML =
      `<b>${country.flag} ${escapeHTML(loc(country.name))}</b> — ${escapeHTML(loc(country.path))} ` +
      `<a href="#entry-${country.id}" data-open-country="${country.id}">→</a>`;
  });
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-open-country]");
    if (!link) return;
    event.preventDefault();
    activeCatalog = "countries";
    document.querySelector("#catalogType").value = "countries";
    renderCatalog(document.documentElement.lang);
    setTimeout(() => document.querySelector(`#entry-${link.dataset.openCountry}`)?.scrollIntoView({ behavior: "smooth" }), 50);
  });
  document.querySelector("#feedbackForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = `${document.querySelector("#feedbackType").value}: ${document.querySelector("#feedbackText").value.trim()}`;
    storage.set("hoi4-feedback-draft", { message, date: new Date().toISOString() });
    try {
      await navigator.clipboard.writeText(message);
      showToast(tr("feedbackSaved"));
    } catch (error) {
      console.warn("Could not copy the feedback; it remains in this browser.", error);
      showToast(tr("feedbackSaved"));
    }
  });

  document.querySelector("#siteSearchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    runSiteSearch();
  });
  document.querySelector("#siteSearch").addEventListener("input", runSiteSearch);
  const themeModes = ["auto", "dark", "light"];
  document.querySelector("#themeToggle").addEventListener("click", () => {
    const next = themeModes[(themeModes.indexOf(themeMode) + 1) % themeModes.length];
    applyTheme(next);
    storage.set("hoi4-theme", next);
    storage.set("hoi4-dark-theme", next === "dark");
  });
  applyTheme(themeMode, language);
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
    if (themeMode === "auto") applyTheme("auto");
  });
  document.querySelector("#soundToggle").addEventListener("click", (event) => {
    const enabled = event.currentTarget.getAttribute("aria-pressed") !== "true";
    event.currentTarget.setAttribute("aria-pressed", String(enabled));
    event.currentTarget.textContent = tr(enabled ? "soundOn" : "soundToggle");
    if (enabled) playClick();
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest("button") && document.querySelector("#soundToggle").getAttribute("aria-pressed") === "true") playClick();
    const copyButton = event.target.closest("[data-copy-section]");
    if (copyButton) copyText(`${location.origin}${location.pathname}#${copyButton.dataset.copySection}`);
  });
  document.querySelector("#randomSection").addEventListener("click", goRandom);
  document.querySelector("#randomRecord").addEventListener("click", goRandom);
  document.querySelector("#printPage").addEventListener("click", () => window.print());
  document.querySelector("#soundToggle").setAttribute("aria-pressed", String(storage.get("hoi4-sound", false)));
  if (storage.get("hoi4-sound", false)) document.querySelector("#soundToggle").textContent = tr("soundOn", language);
  document.querySelector("#soundToggle").addEventListener("click", (event) => {
    storage.set("hoi4-sound", event.currentTarget.getAttribute("aria-pressed") === "true");
  });
  document.querySelector("#soundToggle").setAttribute("aria-label", tr("soundToggle", language));
  document.querySelector("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", updateScroll, { passive: true });
  document.addEventListener("scroll", rememberSection, { passive: true });
  updateScroll();

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextLanguage = button.dataset.language;
      applyExtraLanguage(nextLanguage);
      applyTheme(themeMode, nextLanguage);
      const soundEnabled = document.querySelector("#soundToggle").getAttribute("aria-pressed") === "true";
      document.querySelector("#soundToggle").textContent = tr(soundEnabled ? "soundOn" : "soundToggle", nextLanguage);
    });
  });
  document.body.classList.add("loaded");
  setTimeout(() => document.querySelector("#loadingScreen").remove(), 500);
}

function filterCreators() {
  const language = document.querySelector("#creatorLanguage").value;
  const type = document.querySelector("#creatorType").value;
  document.querySelectorAll(".creator-card").forEach((card) => {
    card.hidden = (language !== "all" && card.dataset.contentLanguage !== language) ||
      (type !== "all" && !card.dataset.contentType.split(",").includes(type));
  });
}

function runSiteSearch() {
  const query = document.querySelector("#siteSearch").value.trim().toLocaleLowerCase(document.documentElement.lang);
  const result = document.querySelector("#searchResults");
  if (!query) {
    result.innerHTML = "";
    return;
  }
  const nodes = [...document.querySelectorAll("h1, h2, h3, .info-card, .creator-card, .fact-card, .mod-card, .achievement-card, .dlc-card, .manual-entry, .timeline-entry, .diary-entry")];
  const matches = nodes.map((node) => {
    const target = node.closest("article, section") || node;
    return { text: target.textContent.trim().replace(/\s+/g, " "), target };
  }).filter((item) => item.text.toLocaleLowerCase(document.documentElement.lang).includes(query))
    .filter((item, index, list) => list.findIndex((other) => other.target === item.target) === index)
    .slice(0, 8);
  result.innerHTML = matches.length
    ? matches.map((item) => `<a href="#${item.target.id || item.target.closest("section")?.id || "database"}">${escapeHTML(item.text.slice(0, 135))}</a>`).join("")
    : `<p>${tr("searchEmpty")}</p>`;
}

function goRandom() {
  const targets = [...document.querySelectorAll("main section[id]")].filter((section) => section.id !== "hero");
  const target = targets[Math.floor(Math.random() * targets.length)];
  target.scrollIntoView({ behavior: "smooth" });
}

function updateScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  document.querySelector("#scrollProgress").style.width = `${percent}%`;
  document.querySelector("#backToTop").classList.toggle("visible", window.scrollY > 420);
}

function rememberSection() {
  if (rememberSection.lastId && window.scrollY < 60) return;
  const sections = [...document.querySelectorAll("main section[id]")];
  const current = sections.find((section) => {
    const rect = section.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.45 && rect.bottom > window.innerHeight * 0.45;
  });
  if (current && current.id !== rememberSection.lastId) {
    rememberSection.lastId = current.id;
    storage.set("hoi4-last-visit", current.id);
  }
}

function playClick() {
  try {
    audioContext ??= new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = 520;
    gain.gain.setValueAtTime(0.025, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.06);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.06);
  } catch (error) {
    console.warn("Audio effects are unavailable in this browser.", error);
  }
}

initializeFeatures();

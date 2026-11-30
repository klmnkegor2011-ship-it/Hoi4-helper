(() => {
  const deskLabels = {
    ru: {
      archiveEyebrow: "Досье и справочные материалы", archiveTitle: "Архив кампаний",
      achievementsTitle: "Достижения", achievementEyebrow: "Личный прогресс",
      allSteamAchievements: "Полный список в Steam ↗",
      achievementScope: "Подборка для локального трекера, не полный список Steam. Проверяйте условия и Ironman-ограничения в актуальной версии игры.",
      searchAchievements: "Поиск достижений", allDifficulties: "Любая сложность", allCountries: "Все державы",
      achievementCategoryAll: "Все условия", achievementWar: "Война", achievementDiplomacy: "Дипломатия",
      achievementResearch: "Исследования", achievementIndustry: "Промышленность", achievementPolitics: "Политика",
      achievementNavy: "Флот", achievementSurvival: "Выживание",
      resetProgress: "Сбросить отметки", tracked: "отмечено", completed: "Выполнено",
      confirmAchievementReset: "Сбросить отметки достижений на этом устройстве?",
      dlcEyebrow: "Дополнения", dlcTitle: "Библиотека DLC", allDlc: "Все дополнения в Steam ↗",
      dlcScope: "Краткие тематические описания. Состав и совместимость зависят от версии игры; актуальный список — на странице Steam.",
      compareDlc: "Сравнить", selectTwoDlc: "Отметьте два дополнения для сравнения.",
      timelineEyebrow: "1936–1945", timelineTitle: "Историческая хронология",
      manualEyebrow: "Механики, команды, тактика", manualTitle: "Полевой справочник",
      searchManual: "Поиск терминов и команд", manualAll: "Все", manualMechanics: "Механики",
      manualCommands: "Консоль", manualStrategies: "Стратегии",
      consoleNote: "Команды консоли доступны не во всех режимах; Ironman обычно отключает их использование.",
      deskEyebrow: "Локальные инструменты", deskTitle: "Оперативный штаб",
      generatorTitle: "Генератор названий и приказов", generatorType: "Тип генерации",
      generate: "Сгенерировать", saveIdea: "Сохранить в дневник",
      plannerTitle: "Планировщик исследований и фокусов", researchQueue: "Очередь исследований",
      focusQueue: "Последовательность фокусов", plannerPlaceholder: "Добавить пункт", addTask: "Добавить",
      calculatorsTitle: "Калькуляторы штаба", lineBattalions: "Батальоны",
      widthPerBattalion: "Ширина батальона", targetWidth: "Цель фронта",
      calculateWidth: "Рассчитать ширину", campaignDate: "Дата в кампании", gameSpeed: "Скорость игры",
      calculateDays: "Посчитать дни", daysSinceStart: "дней с начала кампании",
      divisionWidth: "Ширина шаблона", overWidth: "превышение выбранной цели",
      diaryTitle: "Дневник кампаний", diaryPrivacy: "Записи хранятся только в этом браузере.",
      wins: "побед", losses: "поражений", diaryCountry: "Держава", diaryDate: "Дата",
      diaryOutcome: "Результат", ongoing: "В процессе", win: "Победа", loss: "Поражение",
      diaryTitleLabel: "Название кампании", diaryNotes: "Заметки", saveEntry: "Сохранить запись",
      exportDiary: "Экспорт JSON", clearDiary: "Очистить дневник", resetLocalData: "Сбросить данные сайта",
      confirmClearDiary: "Удалить все записи дневника на этом устройстве?",
      confirmReset: "Удалить сохранённые данные сайта в этом браузере? Это действие нельзя отменить.",
      diarySaved: "Запись добавлена в дневник.", diaryEmpty: "Записей пока нет.",
      quizTitle: "Проверка знаний", quizCategory: "Категория", checkAnswer: "Проверить ответ",
      nextQuestion: "Следующий вопрос", quizAll: "Все темы", quizHistory: "История",
      quizMechanics: "Игровые механики", quizCountries: "Страны",
      quizMods: "Моды", quizFocuses: "Фокусы",
      correct: "Верно!", incorrect: "Пока нет. Посмотрите пояснение и попробуйте следующий вопрос.",
      score: "Верных ответов", favoriteTool: "☆ В избранное", unfavoriteTool: "★ В избранном",
      countryPaths: "Подборка держав", allRoutes: "Все страны", beginnerRoutes: "Для новичков",
      interestingRoutes: "Интересные пути", challengingRoutes: "Сложное прохождение",
      compareCountries: "Сравнить державы", compareNeedTwoCountries: "Выберите для сравнения ровно две державы.",
      countryComparisonTitle: "Сравнение держав", modDifficulty: "Сложность",
      compareTemplates: "Сравнить шаблоны", templateA: "Шаблон A", templateB: "Шаблон B",
      estimatedRealTime: "примерное реальное время", campaigns: "кампаний",
      modCompatibility: "Совместимость", checkWorkshop: "Проверить в Workshop",
      sortMods: "Сортировка", sortPopular: "Популярные подборки", sortAlpha: "По алфавиту",
      sortNewest: "Сначала недавно добавленные", lastUpdated: "Обновлено",
      comparison: "Сравнить", remove: "Удалить", nameAlliance: "Название альянса",
      nameCountry: "Название государства", nameOperation: "Название операции", nameDivision: "Название дивизии",
      nameFleet: "Название флота", nameAirWing: "Название авиакрыла", nameParty: "Название партии",
      nameMovement: "Политическое движение", nameMod: "Название мода", nameAltEvent: "Альтернативное событие",
      randomAlly: "Случайный союзник", randomEnemy: "Случайный противник", victoryGoal: "Условие победы",
      restriction: "Игровое ограничение", challenge: "Испытание"
    },
    uk: {
      archiveEyebrow: "Досьє та довідкові матеріали", archiveTitle: "Архів кампаній",
      achievementsTitle: "Досягнення", achievementEyebrow: "Особистий прогрес",
      allSteamAchievements: "Повний список у Steam ↗",
      achievementScope: "Добірка для локального трекера, не повний список Steam. Перевіряйте умови та обмеження Ironman в актуальній версії гри.",
      searchAchievements: "Пошук досягнень", allDifficulties: "Будь-яка складність", allCountries: "Усі держави",
      achievementCategoryAll: "Усі умови", achievementWar: "Війна", achievementDiplomacy: "Дипломатія",
      achievementResearch: "Дослідження", achievementIndustry: "Промисловість", achievementPolitics: "Політика",
      achievementNavy: "Флот", achievementSurvival: "Виживання",
      resetProgress: "Скинути позначки", tracked: "відзначено", completed: "Виконано",
      confirmAchievementReset: "Скинути позначки досягнень на цьому пристрої?",
      dlcEyebrow: "Доповнення", dlcTitle: "Бібліотека DLC", allDlc: "Усі доповнення у Steam ↗",
      dlcScope: "Короткі тематичні описи. Склад і сумісність залежать від версії гри; актуальний список — на сторінці Steam.",
      compareDlc: "Порівняти", selectTwoDlc: "Позначте два доповнення для порівняння.",
      timelineEyebrow: "1936–1945", timelineTitle: "Історична хронологія",
      manualEyebrow: "Механіки, команди, тактика", manualTitle: "Польовий довідник",
      searchManual: "Пошук термінів і команд", manualAll: "Усе", manualMechanics: "Механіки",
      manualCommands: "Консоль", manualStrategies: "Стратегії",
      consoleNote: "Консольні команди доступні не в усіх режимах; Ironman зазвичай вимикає їх використання.",
      deskEyebrow: "Локальні інструменти", deskTitle: "Оперативний штаб",
      generatorTitle: "Генератор назв і наказів", generatorType: "Тип генерації",
      generate: "Згенерувати", saveIdea: "Зберегти в щоденник",
      plannerTitle: "Планувальник досліджень і фокусів", researchQueue: "Черга досліджень",
      focusQueue: "Послідовність фокусів", plannerPlaceholder: "Додати пункт", addTask: "Додати",
      calculatorsTitle: "Калькулятори штабу", lineBattalions: "Батальйони",
      widthPerBattalion: "Ширина батальйону", targetWidth: "Ціль фронту",
      calculateWidth: "Розрахувати ширину", campaignDate: "Дата кампанії", gameSpeed: "Швидкість гри",
      calculateDays: "Порахувати дні", daysSinceStart: "днів від початку кампанії",
      divisionWidth: "Ширина шаблону", overWidth: "перевищення обраної цілі",
      diaryTitle: "Щоденник кампаній", diaryPrivacy: "Записи зберігаються лише в цьому браузері.",
      wins: "перемог", losses: "поразок", diaryCountry: "Держава", diaryDate: "Дата",
      diaryOutcome: "Результат", ongoing: "Триває", win: "Перемога", loss: "Поразка",
      diaryTitleLabel: "Назва кампанії", diaryNotes: "Нотатки", saveEntry: "Зберегти запис",
      exportDiary: "Експорт JSON", clearDiary: "Очистити щоденник", resetLocalData: "Скинути дані сайту",
      confirmClearDiary: "Видалити всі записи щоденника на цьому пристрої?",
      confirmReset: "Видалити збережені дані сайту в цьому браузері? Цю дію не можна скасувати.",
      diarySaved: "Запис додано до щоденника.", diaryEmpty: "Записів поки немає.",
      quizTitle: "Перевірка знань", quizCategory: "Категорія", checkAnswer: "Перевірити відповідь",
      nextQuestion: "Наступне питання", quizAll: "Усі теми", quizHistory: "Історія",
      quizMechanics: "Ігрові механіки", quizCountries: "Держави",
      quizMods: "Моди", quizFocuses: "Фокуси",
      correct: "Правильно!", incorrect: "Поки ні. Перегляньте пояснення й спробуйте наступне питання.",
      score: "Правильних відповідей", favoriteTool: "☆ До обраного", unfavoriteTool: "★ В обраному",
      countryPaths: "Добірка держав", allRoutes: "Усі країни", beginnerRoutes: "Для початківців",
      interestingRoutes: "Цікаві шляхи", challengingRoutes: "Складне проходження",
      compareCountries: "Порівняти держави", compareNeedTwoCountries: "Виберіть рівно дві держави для порівняння.",
      countryComparisonTitle: "Порівняння держав", modDifficulty: "Складність",
      compareTemplates: "Порівняти шаблони", templateA: "Шаблон A", templateB: "Шаблон B",
      estimatedRealTime: "орієнтовний реальний час", campaigns: "кампаній",
      modCompatibility: "Сумісність", checkWorkshop: "Перевірити у Workshop",
      sortMods: "Сортування", sortPopular: "Популярні добірки", sortAlpha: "За абеткою",
      sortNewest: "Спочатку нещодавно додані", lastUpdated: "Оновлено",
      comparison: "Порівняти", remove: "Видалити", nameAlliance: "Назва альянсу",
      nameCountry: "Назва держави", nameOperation: "Назва операції", nameDivision: "Назва дивізії",
      nameFleet: "Назва флоту", nameAirWing: "Назва авіакрила", nameParty: "Назва партії",
      nameMovement: "Політичний рух", nameMod: "Назва моду", nameAltEvent: "Альтернативна подія",
      randomAlly: "Випадковий союзник", randomEnemy: "Випадковий противник", victoryGoal: "Умова перемоги",
      restriction: "Ігрове обмеження", challenge: "Випробування"
    },
    en: {
      archiveEyebrow: "Dossiers and references", archiveTitle: "Campaign archive",
      achievementsTitle: "Achievements", achievementEyebrow: "Personal progress",
      allSteamAchievements: "Full list on Steam ↗",
      achievementScope: "A curated local-tracker selection, not the full Steam list. Check requirements and Ironman restrictions for your game version.",
      searchAchievements: "Search achievements", allDifficulties: "Any difficulty", allCountries: "All nations",
      achievementCategoryAll: "Any condition", achievementWar: "War", achievementDiplomacy: "Diplomacy",
      achievementResearch: "Research", achievementIndustry: "Industry", achievementPolitics: "Politics",
      achievementNavy: "Navy", achievementSurvival: "Survival",
      resetProgress: "Reset progress", tracked: "tracked", completed: "Completed",
      confirmAchievementReset: "Reset achievement progress on this device?",
      dlcEyebrow: "Expansions", dlcTitle: "DLC library", allDlc: "All DLC on Steam ↗",
      dlcScope: "Short topic summaries. Availability and compatibility depend on game version; see Steam for the current catalog.",
      compareDlc: "Compare", selectTwoDlc: "Select two expansions to compare.",
      timelineEyebrow: "1936–1945", timelineTitle: "Historical timeline",
      manualEyebrow: "Mechanics, commands, tactics", manualTitle: "Field manual",
      searchManual: "Search terms and commands", manualAll: "All", manualMechanics: "Mechanics",
      manualCommands: "Console", manualStrategies: "Strategies",
      consoleNote: "Console commands are unavailable in some modes; Ironman generally disables their use.",
      deskEyebrow: "Local tools", deskTitle: "Operations room",
      generatorTitle: "Name and orders generator", generatorType: "Generation type",
      generate: "Generate", saveIdea: "Save to journal",
      plannerTitle: "Research and focus planner", researchQueue: "Research queue",
      focusQueue: "Focus sequence", plannerPlaceholder: "Add an item", addTask: "Add",
      calculatorsTitle: "Operations calculators", lineBattalions: "Battalions",
      widthPerBattalion: "Width per battalion", targetWidth: "Target front width",
      calculateWidth: "Calculate width", campaignDate: "Campaign date", gameSpeed: "Game speed",
      calculateDays: "Count days", daysSinceStart: "days since campaign start",
      divisionWidth: "Template width", overWidth: "over the selected target",
      diaryTitle: "Campaign journal", diaryPrivacy: "Entries stay in this browser only.",
      wins: "wins", losses: "losses", diaryCountry: "Nation", diaryDate: "Date",
      diaryOutcome: "Outcome", ongoing: "Ongoing", win: "Victory", loss: "Defeat",
      diaryTitleLabel: "Campaign title", diaryNotes: "Notes", saveEntry: "Save entry",
      exportDiary: "Export JSON", clearDiary: "Clear journal", resetLocalData: "Reset site data",
      confirmClearDiary: "Delete all campaign journal entries on this device?",
      confirmReset: "Delete saved site data in this browser? This cannot be undone.",
      diarySaved: "Entry added to the journal.", diaryEmpty: "No entries yet.",
      quizTitle: "Knowledge check", quizCategory: "Category", checkAnswer: "Check answer",
      nextQuestion: "Next question", quizAll: "All topics", quizHistory: "History",
      quizMechanics: "Game mechanics", quizCountries: "Nations",
      quizMods: "Mods", quizFocuses: "Focuses",
      correct: "Correct!", incorrect: "Not quite. Read the explanation and try the next question.",
      score: "Correct answers", favoriteTool: "☆ Add to favorites", unfavoriteTool: "★ In favorites",
      countryPaths: "Nation collections", allRoutes: "All nations", beginnerRoutes: "Beginner-friendly",
      interestingRoutes: "Interesting paths", challengingRoutes: "Challenging",
      compareCountries: "Compare nations", compareNeedTwoCountries: "Select exactly two nations to compare.",
      countryComparisonTitle: "Nation comparison", modDifficulty: "Difficulty",
      compareTemplates: "Compare templates", templateA: "Template A", templateB: "Template B",
      estimatedRealTime: "estimated real time", campaigns: "campaigns",
      modCompatibility: "Compatibility", checkWorkshop: "Check on Workshop",
      sortMods: "Sort", sortPopular: "Featured picks", sortAlpha: "Alphabetically",
      sortNewest: "Recently added first", lastUpdated: "Updated",
      comparison: "Compare", remove: "Remove", nameAlliance: "Alliance name",
      nameCountry: "Country name", nameOperation: "Operation name", nameDivision: "Division name",
      nameFleet: "Fleet name", nameAirWing: "Air wing name", nameParty: "Party name",
      nameMovement: "Political movement", nameMod: "Mod name", nameAltEvent: "Alternate-history event",
      randomAlly: "Random ally", randomEnemy: "Random opponent", victoryGoal: "Victory condition",
      restriction: "Game restriction", challenge: "Challenge"
    }
  };
  const deskText = (key, language = document.documentElement.lang) =>
    deskLabels[language]?.[key] ?? deskLabels.ru[key] ?? key;
  const localeIndex = { ru: 0, uk: 1, en: 2 };
  const localize = (values, language = document.documentElement.lang) =>
    Array.isArray(values) ? values[localeIndex[language] ?? 0] : String(values ?? "");
  const countryLabels = {
    ru: { startingIdeology: "Идеология на старте", strengths: "Сильные стороны", weaknesses: "Слабые стороны", alternativePath: "Другой игровой путь", historicalSituation: "Справка", countryTag: "Тег" },
    uk: { startingIdeology: "Початкова ідеологія", strengths: "Сильні сторони", weaknesses: "Слабкі сторони", alternativePath: "Інший ігровий шлях", historicalSituation: "Довідка", countryTag: "Тег" },
    en: { startingIdeology: "Starting ideology", strengths: "Strengths", weaknesses: "Weaknesses", alternativePath: "Alternate route", historicalSituation: "Historical context", countryTag: "Tag" }
  };
  const modLabels = {
    ru: { modVersion: "Совместимость", versionCheck: "Проверьте версию в Workshop", modLanguages: "Языки в подборке", modLocalizationNote: "Поддержку языка и совместимость уточняйте в Workshop.", modMultiplayer: "Мультиплеер", modAltPaths: "Альтернативные пути", modNewCountries: "Новые державы", modNewMechanics: "Новые механики", available: "Да", unavailable: "Нет" },
    uk: { modVersion: "Сумісність", versionCheck: "Перевірте версію у Workshop", modLanguages: "Мови в добірці", modLocalizationNote: "Підтримку мови й сумісність уточнюйте у Workshop.", modMultiplayer: "Мультиплеєр", modAltPaths: "Альтернативні шляхи", modNewCountries: "Нові держави", modNewMechanics: "Нові механіки", available: "Так", unavailable: "Ні" },
    en: { modVersion: "Compatibility", versionCheck: "Check the current game version on Workshop", modLanguages: "Languages in guide", modLocalizationNote: "Check Workshop for language support and compatibility.", modMultiplayer: "Multiplayer", modAltPaths: "Alternate paths", modNewCountries: "New nations", modNewMechanics: "New mechanics", available: "Yes", unavailable: "No" }
  };
  Object.entries(countryLabels).forEach(([language, labels]) => Object.assign(extraText[language], labels));
  Object.entries(modLabels).forEach(([language, labels]) => Object.assign(extraText[language], labels));

  function applyDeskLanguage(language = document.documentElement.lang) {
    document.querySelectorAll("[data-desk]").forEach((element) => {
      element.textContent = deskText(element.dataset.desk, language);
    });
    document.querySelectorAll("[data-desk-placeholder]").forEach((element) => {
      element.placeholder = deskText(element.dataset.deskPlaceholder, language);
    });
    renderAchievementList();
    renderDlcList();
    renderTimeline();
    renderManual();
    renderPlanner();
    renderDiary();
    renderQuizLabels(language);
    renderFavoriteTools();
  }

  const countryTemplates = {
    continental: {
      industry: ["Средняя промышленность и важное положение между крупными державами.", "Середня промисловість і важливе розташування між великими державами.", "Moderate industry and a strategic position between major powers."],
      strengths: ["Удобное положение для региональной дипломатии.", "Зручне становище для регіональної дипломатії.", "A useful position for regional diplomacy."],
      weaknesses: ["Ограниченный промышленный запас и уязвимые границы.", "Обмежений промисловий запас і вразливі кордони.", "Limited industry and exposed borders."],
      history: ["Страна балансирует между давлением соседей и внутренней модернизацией.", "Країна балансує між тиском сусідів і внутрішньою модернізацією.", "The country balances pressure from neighbors with domestic modernization."],
      path: ["Укрепить экономику, подготовить оборону и выбрать региональных партнёров.", "Зміцнити економіку, підготувати оборону й обрати регіональних партнерів.", "Strengthen the economy, prepare defenses, and choose regional partners."],
      altPaths: ["Пересмотреть внешнюю политику и собрать собственный блок.", "Переглянути зовнішню політику й створити власний блок.", "Reconsider foreign policy and build an independent bloc."]
    },
    maritime: {
      industry: ["Промышленность сочетается с важными морскими и торговыми маршрутами.", "Промисловість поєднується з важливими морськими й торговельними маршрутами.", "Industry is tied to important maritime and trade routes."],
      strengths: ["Флот и география позволяют влиять на снабжение региона.", "Флот і географія дають змогу впливати на постачання регіону.", "Naval forces and geography can shape regional supply."],
      weaknesses: ["Дефицит ресурсов и зависимость от морских коммуникаций.", "Дефіцит ресурсів і залежність від морських комунікацій.", "Resource shortages and dependence on sea lanes."],
      history: ["Морская торговля и контроль коммуникаций определяют стратегические возможности.", "Морська торгівля й контроль комунікацій визначають стратегічні можливості.", "Maritime trade and control of communications shape strategic options."],
      path: ["Защитить морские пути, снабжение и ключевые порты.", "Захистити морські шляхи, постачання та ключові порти.", "Protect sea lanes, supply, and key ports."],
      altPaths: ["Переориентироваться на континентальную дипломатию и региональные союзы.", "Переорієнтуватися на континентальну дипломатію та регіональні союзи.", "Pivot toward continental diplomacy and regional alliances."]
    },
    industrial: {
      industry: ["Промышленная база позволяет поддерживать крупную армию, но требует планирования.", "Промислова база дає змогу утримувати велику армію, але потребує планування.", "An industrial base can sustain a large army, but requires careful planning."],
      strengths: ["Экономический потенциал и развитая инфраструктура.", "Економічний потенціал і розвинена інфраструктура.", "Economic potential and developed infrastructure."],
      weaknesses: ["Большая территория усложняет оборону и снабжение.", "Велика територія ускладнює оборону й постачання.", "A large territory complicates defense and supply."],
      history: ["Внутренняя политика и внешнее давление формируют курс государства.", "Внутрішня політика й зовнішній тиск формують курс держави.", "Domestic politics and external pressure shape national policy."],
      path: ["Мобилизовать промышленность и согласовать военные цели с ресурсами.", "Мобілізувати промисловість і узгодити воєнні цілі з ресурсами.", "Mobilize industry and align military goals with available resources."],
      altPaths: ["Изменить политический курс и попытаться возглавить новый союз.", "Змінити політичний курс і спробувати очолити новий союз.", "Change political direction and attempt to lead a new alliance."]
    },
    defensive: {
      industry: ["Ограниченная стартовая промышленность при заметном оборонительном потенциале.", "Обмежена стартова промисловість за помітного оборонного потенціалу.", "Limited starting industry with notable defensive potential."],
      strengths: ["Рельеф и укрепления помогают удерживать узкие направления.", "Рельєф і укріплення допомагають утримувати вузькі напрямки.", "Terrain and fortifications can help hold narrow fronts."],
      weaknesses: ["Мало ресурсов для долгой войны на нескольких фронтах.", "Мало ресурсів для тривалої війни на кількох фронтах.", "Limited resources for a prolonged multi-front war."],
      history: ["Региональные конфликты делают выбор союзов особенно важным.", "Регіональні конфлікти роблять вибір союзів особливо важливим.", "Regional tensions make alliance choices especially important."],
      path: ["Сосредоточиться на обороне, снабжении и точечном развитии промышленности.", "Зосередитися на обороні, постачанні й точковому розвитку промисловості.", "Focus on defense, supply, and targeted industrial development."],
      altPaths: ["Использовать дипломатические развилки для расширения влияния.", "Використати дипломатичні розгалуження для розширення впливу.", "Use diplomatic branches to expand influence."]
    },
    overseas: {
      industry: ["Промышленность находится далеко от главного театра военных действий.", "Промисловість розташована далеко від головного театру воєнних дій.", "Industry is far from the main theaters of war."],
      strengths: ["Безопасный тыл и возможность поддерживать союзников.", "Безпечний тил і можливість підтримувати союзників.", "A secure home front and the ability to support allies."],
      weaknesses: ["Подготовка армии и переброска сил требуют времени.", "Підготовка армії та перекидання сил потребують часу.", "Building an army and projecting power take time."],
      history: ["Внешняя политика строится вокруг торговли, союзов и участия за рубежом.", "Зовнішня політика будується навколо торгівлі, союзів і присутності за кордоном.", "Foreign policy centers on trade, alliances, and overseas commitments."],
      path: ["Постепенно мобилизовать экономику и подготовить экспедиционные силы.", "Поступово мобілізувати економіку й підготувати експедиційні сили.", "Mobilize the economy gradually and prepare expeditionary forces."],
      altPaths: ["Выбрать более раннее вмешательство или независимую дипломатическую линию.", "Обрати ранніше втручання або незалежну дипломатичну лінію.", "Choose earlier intervention or an independent diplomatic course."]
    }
  };

  const originalCountryDetails = {
    Germany: ["Fascism", "interesting"],
    UnitedKingdom: ["Democracy", "beginner"],
    USSR: ["Communism", "interesting"],
    USA: ["Democracy", "beginner"],
    Japan: ["Fascism", "challenging"],
    Italy: ["Fascism", "interesting"],
    France: ["Democracy", "challenging"],
    China: ["Nationalism", "challenging"]
  };
  const ideologyLocales = {
    Democracy: ["Демократия", "Демократія", "Democracy"],
    Fascism: ["Фашизм", "Фашизм", "Fascism"],
    Communism: ["Коммунизм", "Комунізм", "Communism"],
    NonAligned: ["Беспартийный авторитаризм", "Безпартійний авторитаризм", "Non-aligned authoritarianism"],
    Nationalism: ["Национализм", "Націоналізм", "Nationalism"]
  };
  const recommendationsFor = (difficulty, featured) => {
    const values = ["interesting"];
    if (difficulty === "easy") values.push("beginner");
    if (difficulty === "hard") values.push("challenging");
    if (featured) values.push("beginner");
    return [...new Set(values)];
  };
  const originalTemplates = {
    Germany: "continental", UnitedKingdom: "maritime", USSR: "industrial", USA: "overseas",
    Japan: "maritime", Italy: "maritime", France: "defensive", China: "defensive"
  };
  nationData.forEach((country) => {
    const [ideology, recommendation] = originalCountryDetails[country.id];
    country.ideology = ideologyLocales[ideology];
    country.recommendations = recommendationsFor(country.difficulty, recommendation === "beginner");
    country.gameTag = ({ Germany: "GER", UnitedKingdom: "ENG", USSR: "SOV", USA: "USA", Japan: "JAP", Italy: "ITA", France: "FRA", China: "CHI" })[country.id];
    const template = countryTemplates[originalTemplates[country.id]];
    country.strengths = country.strengths || template.strengths;
    country.weaknesses = country.weaknesses || template.weaknesses;
    country.history = template.history;
    country.altPaths = template.altPaths;
  });

  const additionalCountries = [
    { id: "Poland", name: ["Польша", "Польща", "Poland"], flag: "🇵🇱", capital: ["Варшава", "Варшава", "Warsaw"], leader: ["Игнаций Мосцицкий", "Ігнацій Мосцицький", "Ignacy Mościcki"], region: "europe", difficulty: "hard", ideology: "Democracy", gameTag: "POL", template: "defensive" },
    { id: "Spain", name: ["Испания", "Іспанія", "Spain"], flag: "🇪🇸", capital: ["Мадрид", "Мадрид", "Madrid"], leader: ["Мануэль Асанья (1936)", "Мануель Асанья (1936)", "Manuel Azaña (1936)"], region: "europe", difficulty: "hard", ideology: "Democracy", gameTag: "SPR", template: "continental" },
    { id: "Portugal", name: ["Португалия", "Португалія", "Portugal"], flag: "🇵🇹", capital: ["Лиссабон", "Лісабон", "Lisbon"], leader: ["Антониу Салазар", "Антоніу Салазар", "António Salazar"], region: "europe", difficulty: "medium", ideology: "NonAligned", gameTag: "POR", template: "maritime" },
    { id: "Sweden", name: ["Швеция", "Швеція", "Sweden"], flag: "🇸🇪", capital: ["Стокгольм", "Стокгольм", "Stockholm"], leader: ["Пер Альбин Ханссон", "Пер Альбін Ганссон", "Per Albin Hansson"], region: "europe", difficulty: "medium", ideology: "Democracy", gameTag: "SWE", template: "industrial" },
    { id: "Turkey", name: ["Турция", "Туреччина", "Turkey"], flag: "🇹🇷", capital: ["Анкара", "Анкара", "Ankara"], leader: ["Исмет Инёню", "Ісмет Іненю", "İsmet İnönü"], region: "asia", difficulty: "medium", ideology: "NonAligned", gameTag: "TUR", template: "defensive" },
    { id: "Romania", name: ["Румыния", "Румунія", "Romania"], flag: "🇷🇴", capital: ["Бухарест", "Бухарест", "Bucharest"], leader: ["Кароль II", "Кароль II", "Carol II"], region: "europe", difficulty: "medium", ideology: "NonAligned", gameTag: "ROM", template: "continental" },
    { id: "Hungary", name: ["Венгрия", "Угорщина", "Hungary"], flag: "🇭🇺", capital: ["Будапешт", "Будапешт", "Budapest"], leader: ["Миклош Хорти", "Міклош Горті", "Miklós Horthy"], region: "europe", difficulty: "medium", ideology: "NonAligned", gameTag: "HUN", template: "continental" },
    { id: "Netherlands", name: ["Нидерланды", "Нідерланди", "Netherlands"], flag: "🇳🇱", capital: ["Амстердам", "Амстердам", "Amsterdam"], leader: ["Вильгельмина", "Вільгельміна", "Wilhelmina"], region: "europe", difficulty: "hard", ideology: "Democracy", gameTag: "HOL", template: "maritime" },
    { id: "Belgium", name: ["Бельгия", "Бельгія", "Belgium"], flag: "🇧🇪", capital: ["Брюссель", "Брюссель", "Brussels"], leader: ["Леопольд III", "Леопольд III", "Leopold III"], region: "europe", difficulty: "hard", ideology: "Democracy", gameTag: "BEL", template: "defensive" },
    { id: "Greece", name: ["Греция", "Греція", "Greece"], flag: "🇬🇷", capital: ["Афины", "Афіни", "Athens"], leader: ["Иоаннис Метаксас", "Іоанніс Метаксас", "Ioannis Metaxas"], region: "europe", difficulty: "hard", ideology: "NonAligned", gameTag: "GRE", template: "defensive" },
    { id: "Canada", name: ["Канада", "Канада", "Canada"], flag: "🇨🇦", capital: ["Оттава", "Оттава", "Ottawa"], leader: ["Уильям Лайон Маккензи Кинг", "Вільям Лайон Маккензі Кінг", "William Lyon Mackenzie King"], region: "america", difficulty: "easy", ideology: "Democracy", gameTag: "CAN", template: "overseas" },
    { id: "Mexico", name: ["Мексика", "Мексика", "Mexico"], flag: "🇲🇽", capital: ["Мехико", "Мехіко", "Mexico City"], leader: ["Ласаро Карденас", "Ласаро Карденас", "Lázaro Cárdenas"], region: "america", difficulty: "medium", ideology: "Democracy", gameTag: "MEX", template: "industrial" },
    { id: "Brazil", name: ["Бразилия", "Бразилія", "Brazil"], flag: "🇧🇷", capital: ["Рио-де-Жанейро", "Ріо-де-Жанейро", "Rio de Janeiro"], leader: ["Жетулиу Варгас", "Жетуліу Варгас", "Getúlio Vargas"], region: "america", difficulty: "easy", ideology: "NonAligned", gameTag: "BRA", template: "overseas" },
    { id: "Australia", name: ["Австралия", "Австралія", "Australia"], flag: "🇦🇺", capital: ["Канберра", "Канберра", "Canberra"], leader: ["Джозеф Лайонс", "Джозеф Лайонс", "Joseph Lyons"], region: "asia", difficulty: "easy", ideology: "Democracy", gameTag: "AST", template: "overseas" },
    { id: "Czechoslovakia", name: ["Чехословакия", "Чехословаччина", "Czechoslovakia"], flag: "🇨🇿", capital: ["Прага", "Прага", "Prague"], leader: ["Эдвард Бенеш", "Едвард Бенеш", "Edvard Beneš"], region: "europe", difficulty: "hard", ideology: "Democracy", gameTag: "CZE", template: "defensive" },
    { id: "Yugoslavia", name: ["Югославия", "Югославія", "Yugoslavia"], flag: "🇷🇸", capital: ["Белград", "Белград", "Belgrade"], leader: ["Регент Павел", "Регент Павло", "Prince Paul (regent)"], region: "europe", difficulty: "hard", ideology: "NonAligned", gameTag: "YUG", template: "continental" },
    { id: "Norway", name: ["Норвегия", "Норвегія", "Norway"], flag: "🇳🇴", capital: ["Осло", "Осло", "Oslo"], leader: ["Юхан Нюгорсволь", "Юган Нюгорсволь", "Johan Nygaardsvold"], region: "europe", difficulty: "medium", ideology: "Democracy", gameTag: "NOR", template: "maritime" },
    { id: "Finland", name: ["Финляндия", "Фінляндія", "Finland"], flag: "🇫🇮", capital: ["Хельсинки", "Гельсінкі", "Helsinki"], leader: ["Кюёсти Каллио", "Кюесті Калліо", "Kyösti Kallio"], region: "europe", difficulty: "hard", ideology: "Democracy", gameTag: "FIN", template: "defensive" },
    { id: "Bulgaria", name: ["Болгария", "Болгарія", "Bulgaria"], flag: "🇧🇬", capital: ["София", "Софія", "Sofia"], leader: ["Борис III", "Борис III", "Boris III"], region: "europe", difficulty: "medium", ideology: "NonAligned", gameTag: "BUL", template: "continental" }
  ];
  additionalCountries.forEach((country) => {
    const template = countryTemplates[country.template];
    country.industry = template.industry;
    country.strengths = template.strengths;
    country.weaknesses = template.weaknesses;
    country.history = template.history;
    country.path = template.path;
    country.altPaths = template.altPaths;
    country.ideology = ideologyLocales[country.ideology];
    country.recommendations = recommendationsFor(country.difficulty, country.difficulty === "easy");
    nationData.push(country);
  });
  records.countries = nationData.map((item) => ({ ...item, category: "countries", title: item.name, description: item.path }));
  renderCatalog(document.documentElement.lang);
  renderDashboard(document.documentElement.lang);

  const modExtra = {
    kaiserreich: { popularity: 96, addedAt: 2015, multiplayer: true, newCountries: true, newMechanics: true, alternatePaths: true },
    "millennium-dawn": { popularity: 95, addedAt: 2017, multiplayer: true, newCountries: true, newMechanics: true, alternatePaths: false },
    "road-to-56": { popularity: 92, addedAt: 2016, multiplayer: true, newCountries: true, newMechanics: true, alternatePaths: true },
    "great-war": { popularity: 80, addedAt: 2016, multiplayer: true, newCountries: true, newMechanics: true, alternatePaths: true },
    tno: { popularity: 89, addedAt: 2020, multiplayer: false, newCountries: true, newMechanics: true, alternatePaths: true },
    equestria: { popularity: 84, addedAt: 2017, multiplayer: true, newCountries: true, newMechanics: true, alternatePaths: true }
  };
  modData.forEach((mod) => Object.assign(mod, modExtra[mod.id], { compatibility: "check" }));

  const achievements = [
    { id: "friend-in-need", title: "Friend in Need", countries: ["all"], difficulty: "easy", category: "diplomacy", requirement: ["Вступить во фракцию.", "Приєднатися до фракції.", "Join a faction."], tip: ["Начните с дипломатии и следите за условиями вступления.", "Почніть із дипломатії та перевірте умови вступу.", "Start with diplomacy and review faction requirements."] },
    { id: "build-it-in-a-day", title: "We'll build it in a day", countries: ["all"], difficulty: "medium", category: "research", requirement: ["Исследовать технологию «Строительство V».", "Дослідити технологію «Будівництво V».", "Research Construction V."], tip: ["Заранее выделите ячейку исследования на промышленную ветку.", "Заздалегідь виділіть слот дослідження для промислової гілки.", "Reserve a research slot for the industry branch early."] },
    { id: "transport-tycoon", title: "Transport Tycoon", countries: ["all"], difficulty: "medium", category: "industry", requirement: ["Иметь не менее 1000 конвоев.", "Мати щонайменше 1000 конвоїв.", "Have at least 1,000 convoys."], tip: ["Учитывайте торговлю, конвойные потери и доступные верфи.", "Враховуйте торгівлю, втрати конвоїв і доступні верфі.", "Account for trade, convoy losses, and available dockyards."] },
    { id: "time-is-on-our-side", title: "Time is on our side", countries: ["all"], difficulty: "easy", category: "survival", requirement: ["Достичь 1948 года.", "Досягти 1948 року.", "Reach 1948."], tip: ["Сосредоточьтесь на обороне и управлении эскалацией.", "Зосередьтеся на обороні та контролі ескалації.", "Focus on defense and managing escalation."] },
    { id: "destroyer-of-worlds", title: "Destroyer of Worlds", countries: ["all"], difficulty: "medium", category: "war", requirement: ["Применить ядерную бомбу.", "Застосувати ядерну бомбу.", "Deploy a nuclear bomb."], tip: ["Проверьте требования к исследованиям, реактору и контролю воздуха.", "Перевірте вимоги до досліджень, реактора й контролю повітря.", "Check research, reactor, and air-superiority requirements."] },
    { id: "true-blitzkrieg", title: "True Blitzkrieg", countries: ["Germany"], difficulty: "hard", category: "war", requirement: ["За Германию добиться капитуляции Польши и Франции до 1 января 1940 года.", "За Німеччину домогтися капітуляції Польщі та Франції до 1 січня 1940 року.", "As Germany, make Poland and France capitulate before 1 January 1940."], tip: ["Планируйте снабжение и сроки наступлений; требования могут зависеть от патча.", "Плануйте постачання й строки наступів; вимоги можуть залежати від патча.", "Plan supply and offensive timing; requirements can vary by patch."] },
    { id: "operation-sea-lion", title: "Operation Sea Lion", countries: ["Germany"], difficulty: "hard", category: "war", requirement: ["За Германию установить контроль над британской метрополией.", "За Німеччину встановити контроль над британською метрополією.", "As Germany, control the British mainland."], tip: ["Сначала добейтесь превосходства в воздухе и подготовьте морское вторжение.", "Спочатку здобудьте перевагу в повітрі та підготуйте морське вторгнення.", "Secure air superiority and prepare a naval invasion first."] },
    { id: "canada-first", title: "Canada First", countries: ["Canada"], difficulty: "medium", category: "diplomacy", requirement: ["За Канаду вступить во фракцию «Ось».", "За Канаду вступити до фракції Осі.", "As Canada, join the Axis."], tip: ["Изучите политические решения и требования к вступлению во фракцию.", "Вивчіть політичні рішення та вимоги для вступу до фракції.", "Review political decisions and faction-joining requirements."] },
    { id: "cut-the-strings", title: "Cut The Strings", countries: ["all"], difficulty: "medium", category: "politics", requirement: ["Освободиться от статуса марионетки.", "Звільнитися від статусу маріонетки.", "Break free from puppet status."], tip: ["Следите за автономией и используйте доступные политические решения.", "Стежте за автономією та використовуйте доступні політичні рішення.", "Track autonomy and use available political decisions."] },
    { id: "master-of-war", title: "Master of War", countries: ["all"], difficulty: "hard", category: "research", requirement: ["Полностью исследовать доктрины сухопутных войск, авиации и флота.", "Повністю дослідити доктрини сухопутних військ, авіації та флоту.", "Fully research land, air, and naval doctrine trees."], tip: ["Заложите в план кампании достаточный опыт и промышленный ресурс.", "Закладіть у план кампанії достатній досвід і промисловий ресурс.", "Plan for the required experience and industrial investment."] },
    { id: "why-die-for-danzig", title: "Why Die For Danzig?", countries: ["Germany"], difficulty: "hard", category: "politics", requirement: ["За Германию добиться фашистского правительства во Франции и занять Данциг без войны с Францией.", "За Німеччину привести до влади у Франції фашистів і зайняти Данциг без війни з Францією.", "As Germany, turn France fascist and occupy Danzig without going to war with France."], tip: ["Потребуются политические операции и аккуратное управление напряжённостью.", "Знадобляться політичні операції та обережне керування напруженістю.", "Political operations and careful tension management are required."] },
    { id: "united-netherlands", title: "United Netherlands", countries: ["Netherlands"], difficulty: "medium", category: "war", requirement: ["За Нидерланды завоевать Бельгию и Люксембург.", "За Нідерланди завоювати Бельгію та Люксембург.", "As the Netherlands, conquer Belgium and Luxembourg."], tip: ["Подготовьте армию и снабжение до начала конфликта.", "Підготуйте армію та постачання до початку конфлікту.", "Prepare your army and supply before the conflict starts."] },
    { id: "puppetmaster", title: "The Puppetmaster", countries: ["all"], difficulty: "hard", category: "diplomacy", requirement: ["Иметь не менее 51 субъекта.", "Мати щонайменше 51 суб’єкта.", "Have at least 51 subjects."], tip: ["Планируйте расширение влияния и управление автономией зависимых стран.", "Плануйте розширення впливу й керування автономією залежних країн.", "Plan for expansion and manage subject autonomy."] },
    { id: "mined", title: "Do You Mined?", countries: ["all"], difficulty: "medium", category: "navy", requirement: ["Установить не менее 1000 морских мин у побережья противника.", "Встановити щонайменше 1000 морських мін біля узбережжя противника.", "Lay at least 1,000 naval mines off an enemy coast."], tip: ["Используйте подходящие корабли и заранее подготовьте производство.", "Використовуйте відповідні кораблі й завчасно підготуйте виробництво.", "Use suitable ships and prepare production in advance."] },
    { id: "bosporus", title: "I Captured the Bosporus and All I Got Was This Lousy Achievement", countries: ["Greece", "Turkey"], difficulty: "hard", category: "war", requirement: ["Условия зависят от выбранной страны: контролировать обе стороны пролива или подчинить соседей.", "Умови залежать від обраної країни: контролювати обидва береги протоки або підкорити сусідів.", "Requirements vary by nation: control both sides of the strait or subjugate neighboring states."], tip: ["Проверьте актуальные условия для Греции, Болгарии или Турции.", "Перевірте актуальні умови для Греції, Болгарії чи Туреччини.", "Check the current requirements for Greece, Bulgaria, or Turkey."] },
    { id: "nobody-expects", title: "Nobody Expects...", countries: ["Spain"], difficulty: "hard", category: "war", requirement: ["Выполнить связанное с Испанией условие достижения из актуального списка Steam.", "Виконати пов’язану з Іспанією умову досягнення з актуального списку Steam.", "Complete the Spain-related achievement requirement listed on Steam."], tip: ["Проверьте точную формулировку в официальном списке: условия менялись между версиями.", "Перевірте точне формулювання в офіційному списку: умови змінювалися між версіями.", "Check the official list for exact wording; requirements can change between versions."] }
  ];

  const dlcRecords = [
    { id: "la-resistance", title: "La Résistance", year: 2020, summary: ["Разведывательные агентства, шпионаж и расширенные механики сопротивления.", "Розвідувальні агентства, шпигунство й розширені механіки спротиву.", "Intelligence agencies, espionage, and expanded resistance mechanics."], genres: ["Разведка", "Розвідка", "Intelligence"] },
    { id: "battle-bosporus", title: "Battle for the Bosporus", year: 2020, summary: ["Национальные фокусные деревья и кампании для государств Балкан и Турции.", "Національні дерева фокусів і кампанії для держав Балкан та Туреччини.", "National focus trees and campaigns for Balkan nations and Turkey."], genres: ["Фокусы", "Фокуси", "Focus trees"] },
    { id: "no-step-back", title: "No Step Back", year: 2021, summary: ["Фокус на Восточной Европе, танковом конструкторе и железнодорожной логистике.", "Фокус на Східній Європі, конструкторі танків і залізничній логістиці.", "Eastern European content, tank designer, and railway logistics."], genres: ["Техника", "Техніка", "Equipment"] },
    { id: "by-blood-alone", title: "By Blood Alone", year: 2022, summary: ["Кампании Италии, Швейцарии и Эфиопии, конструкторы авиации и медали.", "Кампанії Італії, Швейцарії та Ефіопії, конструктор авіації й медалі.", "Italy, Switzerland, and Ethiopia content, aircraft designer, and medals."], genres: ["Авиация", "Авіація", "Aircraft"] },
    { id: "arms-against-tyranny", title: "Arms Against Tyranny", year: 2023, summary: ["Северная Европа, международный рынок вооружений и конструктор спецподразделений.", "Північна Європа, міжнародний ринок озброєнь і конструктор спецпідрозділів.", "Northern Europe, international arms market, and special-forces designer."], genres: ["Северная Европа", "Північна Європа", "Northern Europe"] },
    { id: "trial-of-allegiance", title: "Trial of Allegiance", year: 2024, summary: ["Южная Америка, региональные конфликты и альтернативные пути стран региона.", "Південна Америка, регіональні конфлікти й альтернативні шляхи держав регіону.", "South America, regional conflicts, and alternate national paths."], genres: ["Южная Америка", "Південна Америка", "South America"] },
    { id: "gotterdammerung", title: "Götterdämmerung", year: 2024, summary: ["Военные проекты, рейды и дополнительные национальные фокусные деревья.", "Військові проєкти, рейди й додаткові національні дерева фокусів.", "Special projects, raids, and additional national focus trees."], genres: ["Проекты", "Проєкти", "Special projects"] }
  ];

  const timeline = [
    ["1936", ["Ремилитаризация Рейнской области меняет баланс сил в Европе.", "Ремілітаризація Рейнської області змінює баланс сил у Європі.", "The remilitarization of the Rhineland shifts Europe's balance of power."]],
    ["1937", ["Начинается полномасштабная война между Японией и Китаем.", "Починається повномасштабна війна між Японією та Китаєм.", "Full-scale war breaks out between Japan and China."]],
    ["1938", ["Аншлюс Австрии и Мюнхенское соглашение усиливают кризис в Европе.", "Аншлюс Австрії та Мюнхенська угода загострюють кризу в Європі.", "The Anschluss and Munich Agreement intensify Europe's crisis."]],
    ["1939", ["Вторжение Германии в Польшу приводит к началу войны в Европе.", "Вторгнення Німеччини до Польщі призводить до початку війни в Європі.", "Germany's invasion of Poland marks the start of war in Europe."]],
    ["1940", ["Падение Франции и битва за Британию меняют ход кампании на западе.", "Падіння Франції та битва за Британію змінюють перебіг кампанії на заході.", "The fall of France and Battle of Britain reshape the western campaign."]],
    ["1941", ["Германия нападает на СССР; Япония атакует Перл-Харбор.", "Німеччина нападає на СРСР; Японія атакує Перл-Гарбор.", "Germany invades the Soviet Union; Japan attacks Pearl Harbor."]],
    ["1942", ["Сражения под Сталинградом и Эль-Аламейном становятся поворотными.", "Битви під Сталінградом і Ель-Аламейном стають переломними.", "The battles of Stalingrad and El Alamein become major turning points."]],
    ["1943", ["После высадки союзников в Италии страна заключает перемирие.", "Після висадки союзників в Італії країна укладає перемир’я.", "After the Allied invasion, Italy signs an armistice."]],
    ["1944", ["Высадка в Нормандии открывает союзникам западный фронт во Франции.", "Висадка в Нормандії відкриває союзникам західний фронт у Франції.", "The Normandy landings open an Allied western front in France."]],
    ["1945", ["Капитуляция Германии и Японии завершает Вторую мировую войну.", "Капітуляція Німеччини та Японії завершує Другу світову війну.", "The surrenders of Germany and Japan bring the Second World War to an end."]]
  ];

  const manualEntries = [
    { category: "mechanic", title: ["Ширина фронта", "Ширина фронту", "Combat width"], text: ["Параметр шаблона и местности влияет на то, сколько дивизий эффективно участвует в бою.", "Параметр шаблону й місцевості впливає на кількість дивізій, що ефективно воюють.", "Template and terrain values affect how many divisions fit effectively into battle."], code: "" },
    { category: "mechanic", title: ["Снабжение", "Постачання", "Supply"], text: ["Железные дороги, узлы снабжения и пропускная способность влияют на боеспособность войск.", "Залізниці, вузли постачання та пропускна здатність впливають на боєздатність військ.", "Railways, supply hubs, and throughput affect the fighting ability of units."], code: "" },
    { category: "mechanic", title: ["Организация", "Організація", "Organization"], text: ["Показывает способность дивизии продолжать бой; нулевая организация приводит к отходу.", "Показує здатність дивізії продовжувати бій; нульова організація змушує відступити.", "Measures a division's ability to keep fighting; at zero it retreats."], code: "" },
    { category: "mechanic", title: ["Планирование", "Планування", "Planning bonus"], text: ["Подготовка наступления может дать бонус, пока войска сохраняют план и не меняют задачу.", "Підготовка наступу може дати бонус, доки війська зберігають план і не змінюють завдання.", "Preparing an offensive can grant a bonus while units keep to their battle plan."], code: "" },
    { category: "mechanic", title: ["Превосходство в воздухе", "Перевага в повітрі", "Air superiority"], text: ["Истребители и контроль воздушной зоны влияют на наземные операции и высадку.", "Винищувачі й контроль повітряної зони впливають на наземні операції та висадку.", "Fighters and air-zone control affect land operations and naval invasions."], code: "" },
    { category: "mechanic", title: ["Национальные фокусы", "Національні фокуси", "National focuses"], text: ["Дерево фокусов определяет доступные политические, промышленные и военные направления.", "Дерево фокусів визначає доступні політичні, промислові та військові напрями.", "A focus tree defines available political, industrial, and military paths."], code: "" },
    { category: "command", title: ["Добавить политическую власть", "Додати політичну владу", "Add political power"], text: ["Команда отладки для одиночных кампаний; может отключить получение достижений.", "Команда налагодження для одиночних кампаній; може вимкнути отримання досягнень.", "A debug command for single-player campaigns; may disable achievements."], code: "pp 100" },
    { category: "command", title: ["Добавить опыт армии", "Додати досвід армії", "Add army experience"], text: ["Укажите количество опыта после команды; проверьте, разрешён ли ввод в выбранном режиме.", "Укажіть кількість досвіду після команди; перевірте, чи дозволене введення в режимі.", "Append an amount of experience; check whether commands are enabled in your mode."], code: "xp 100" },
    { category: "command", title: ["Открыть все фокусы", "Відкрити всі фокуси", "Complete all focuses"], text: ["Команда отладки, влияющая на все страны; используйте только в тестовом сохранении.", "Команда налагодження для всіх країн; використовуйте лише в тестовому збереженні.", "A debug command affecting all nations; use only in a test save."], code: "focus.autocomplete" },
    { category: "command", title: ["Мгновенное строительство", "Миттєве будівництво", "Instant construction"], text: ["Режим отладки для строительства; эффект зависит от версии и настроек игры.", "Режим налагодження для будівництва; ефект залежить від версії та налаштувань.", "A construction debug mode; behavior depends on game version and settings."], code: "instantconstruction" },
    { category: "command", title: ["Переключить страну по тегу", "Перемкнути державу за тегом", "Switch country by tag"], text: ["Замените TAG на трёхбуквенный тег страны; доступность зависит от режима.", "Замініть TAG на трилітерний тег країни; доступність залежить від режиму.", "Replace TAG with a three-letter country tag; availability depends on the mode."], code: "tag TAG" },
    { category: "strategy", title: ["Снабжение прежде скорости", "Постачання важливіше за швидкість", "Supply before speed"], text: ["Проверьте железные дороги и узлы снабжения перед глубоким наступлением.", "Перевірте залізниці й вузли постачання перед глибоким наступом.", "Check railways and supply hubs before a deep offensive."], code: "" },
    { category: "strategy", title: ["Планируйте производство", "Плануйте виробництво", "Plan production"], text: ["Согласуйте выпуск техники с доступными заводами, ресурсами и сроками подготовки.", "Узгодьте випуск техніки з доступними заводами, ресурсами й термінами підготовки.", "Match equipment output to factories, resources, and deployment schedules."], code: "" },
    { category: "strategy", title: ["Сравнивайте фронты", "Порівнюйте фронти", "Compare fronts"], text: ["Не открывайте новые направления без резервов, снабжения и оценки местности.", "Не відкривайте нові напрямки без резервів, постачання й оцінки місцевості.", "Avoid new fronts without reserves, supply, and terrain analysis."], code: "" }
  ];

  const quizBank = [
    { category: "history", question: ["В каком году Германия вторглась в Польшу?", "У якому році Німеччина вторглася до Польщі?", "In what year did Germany invade Poland?"], answers: [["1936", "1938", "1939"], ["1936", "1938", "1939"], ["1936", "1938", "1939"]], correct: 2, explanation: ["Вторжение произошло в сентябре 1939 года.", "Вторгнення відбулося у вересні 1939 року.", "The invasion took place in September 1939."] },
    { category: "history", question: ["Какая операция началась 22 июня 1941 года?", "Яка операція почалася 22 червня 1941 року?", "Which operation began on 22 June 1941?"], answers: [["Барбаросса", "Оверлорд", "Маркет-Гарден"], ["Барбаросса", "Оверлорд", "Маркет-Гарден"], ["Barbarossa", "Overlord", "Market Garden"]], correct: 0, explanation: ["Операция «Барбаросса» — вторжение Германии в СССР.", "Операція «Барбаросса» — вторгнення Німеччини до СРСР.", "Operation Barbarossa was Germany's invasion of the Soviet Union."] },
    { category: "history", question: ["В каком году союзники высадились в Нормандии?", "У якому році союзники висадилися в Нормандії?", "In what year did the Allies land in Normandy?"], answers: [["1942", "1944", "1945"], ["1942", "1944", "1945"], ["1942", "1944", "1945"]], correct: 1, explanation: ["Операция «Оверлорд» началась 6 июня 1944 года.", "Операція «Оверлорд» почалася 6 червня 1944 року.", "Operation Overlord began on 6 June 1944."] },
    { category: "mechanics", question: ["Что в первую очередь помогает дивизиям получать снабжение?", "Що насамперед допомагає дивізіям отримувати постачання?", "What primarily helps divisions receive supplies?"], answers: [["Узлы снабжения и железные дороги", "Только национальные фокусы", "Количество генералов"], ["Вузли постачання та залізниці", "Лише національні фокуси", "Кількість генералів"], ["Supply hubs and railways", "National focuses alone", "The number of generals"]], correct: 0, explanation: ["Узлы и железнодорожная сеть определяют путь и пропускную способность снабжения.", "Вузли й залізнична мережа визначають шлях і пропускну здатність постачання.", "Hubs and railways shape supply routes and throughput."] },
    { category: "mechanics", question: ["Что происходит, когда организация дивизии падает до нуля?", "Що відбувається, коли організація дивізії падає до нуля?", "What happens when a division's organization reaches zero?"], answers: [["Она обычно отступает", "Она мгновенно получает подкрепления", "Она становится невидимой"], ["Вона зазвичай відступає", "Вона миттєво отримує підкріплення", "Вона стає невидимою"], ["It usually retreats", "It instantly receives reinforcements", "It becomes invisible"]], correct: 0, explanation: ["Организация показывает готовность продолжать бой.", "Організація показує готовність продовжувати бій.", "Organization represents readiness to continue fighting."] },
    { category: "mechanics", question: ["Что может мешать морскому вторжению?", "Що може завадити морському вторгненню?", "What can prevent a naval invasion?"], answers: [["Недостаток конвоев и морского превосходства", "Излишек пехотного снаряжения", "Высокая стабильность"], ["Нестача конвоїв і морської переваги", "Надлишок піхотного спорядження", "Висока стабільність"], ["Insufficient convoys and naval superiority", "Excess infantry equipment", "High stability"]], correct: 0, explanation: ["Для высадки важны подготовка, конвои и контроль морских зон.", "Для висадки важливі підготовка, конвої та контроль морських зон.", "Invasion preparation, convoys, and sea-zone control matter."] },
    { category: "countries", question: ["Какой город является столицей Великобритании?", "Яке місто є столицею Великої Британії?", "What is the capital of the United Kingdom?"], answers: [["Лондон", "Париж", "Рим"], ["Лондон", "Париж", "Рим"], ["London", "Paris", "Rome"]], correct: 0, explanation: ["Столица Великобритании — Лондон.", "Столиця Великої Британії — Лондон.", "The capital of the United Kingdom is London."] },
    { category: "countries", question: ["Какой тег используется для Польши?", "Який тег використовується для Польщі?", "Which tag is used for Poland?"], answers: [["POL", "POR", "HOL"], ["POL", "POR", "HOL"], ["POL", "POR", "HOL"]], correct: 0, explanation: ["Стандартный тег Польши в HOI4 — POL.", "Стандартний тег Польщі в HOI4 — POL.", "Poland's standard HOI4 tag is POL."] },
    { category: "mods", question: ["Какой мод переносит кампанию в эпоху Первой мировой?", "Який мод переносить кампанію в епоху Першої світової?", "Which mod moves the campaign to the First World War era?"], answers: [["The Great War Redux", "Millennium Dawn", "Equestria at War"], ["The Great War Redux", "Millennium Dawn", "Equestria at War"], ["The Great War Redux", "Millennium Dawn", "Equestria at War"]], correct: 0, explanation: ["The Great War Redux посвящён событиям Первой мировой войны.", "The Great War Redux присвячений подіям Першої світової війни.", "The Great War Redux focuses on the First World War."] },
    { category: "focuses", question: ["Что обычно открывает национальное дерево фокусов?", "Що зазвичай відкриває національне дерево фокусів?", "What does a national focus tree generally offer?"], answers: [["Политические и стратегические направления", "Только новые типы местности", "Только морские маршруты"], ["Політичні та стратегічні напрями", "Лише нові типи місцевості", "Лише морські маршрути"], ["Political and strategic paths", "Only new terrain types", "Only naval routes"]], correct: 0, explanation: ["Фокусы задают цели и открывают решения, бонусы или альтернативные пути.", "Фокуси визначають цілі та відкривають рішення, бонуси чи альтернативні шляхи.", "Focuses set goals and can unlock decisions, bonuses, or alternate paths."] }
  ];

  const generatorLabels = {
    alliance: "nameAlliance", country: "nameCountry", operation: "nameOperation",
    division: "nameDivision", fleet: "nameFleet", airWing: "nameAirWing",
    party: "nameParty", movement: "nameMovement", mod: "nameMod",
    altEvent: "nameAltEvent", ally: "randomAlly", enemy: "randomEnemy",
    victory: "victoryGoal", restriction: "restriction", challenge: "challenge"
  };
  const nameParts = {
    alliance: [
      [["Северный", "Північний", "Northern"], ["Балтийский", "Балтійський", "Baltic"], ["Новый", "Новий", "New"], ["Объединённый", "Об'єднаний", "United"], ["Континентальный", "Континентальний", "Continental"]],
      [["пакт", "пакт", "Pact"], ["союз", "союз", "Alliance"], ["договор", "договір", "Accord"], ["фронт", "фронт", "Front"]]
    ],
    country: [
      [["Свободная", "Вільна", "Free"], ["Народная", "Народна", "People's"], ["Объединённая", "Об'єднана", "United"], ["Новая", "Нова", "New"], ["Федеративная", "Федеративна", "Federal"]],
      [["республика", "республіка", "Republic"], ["федерация", "федерація", "Federation"], ["держава", "держава", "State"], ["лига", "ліга", "League"]]
    ],
    operation: [
      [["Стальной", "Сталевий", "Steel"], ["Полярный", "Полярний", "Polar"], ["Тихий", "Тихий", "Silent"], ["Северный", "Північний", "Northern"], ["Последний", "Останній", "Final"]],
      [["щит", "щит", "Shield"], ["рассвет", "світанок", "Dawn"], ["молот", "молот", "Hammer"], ["ветер", "вітер", "Wind"]]
    ],
    division: [
      [["Гвардейская", "Гвардійська", "Guards"], ["Моторизованная", "Моторизована", "Motorized"], ["Стальная", "Сталева", "Steel"], ["Северная", "Північна", "Northern"]],
      [["дивизия", "дивізія", "Division"], ["бригада", "бригада", "Brigade"], ["группа", "група", "Group"], ["корпус", "корпус", "Corps"]]
    ],
    fleet: [
      [["Северный", "Північний", "Northern"], ["Тихоокеанский", "Тихоокеанський", "Pacific"], ["Балтийский", "Балтійський", "Baltic"], ["Океанский", "Океанський", "Ocean"]],
      [["флот", "флот", "Fleet"], ["эскадренный отряд", "ескадрений загін", "Task Force"], ["патруль", "патруль", "Patrol"]]
    ],
    airWing: [
      [["Стальной", "Сталевий", "Steel"], ["Полярный", "Полярний", "Polar"], ["Западный", "Західний", "Western"], ["Ночной", "Нічний", "Night"]],
      [["щит", "щит", "Shield"], ["ястреб", "яструб", "Hawk"], ["эскадрилья", "ескадрилья", "Wing"], ["дозор", "дозор", "Watch"]]
    ],
    party: [
      [["Национальная", "Національна", "National"], ["Народная", "Народна", "People's"], ["Рабочая", "Робітнича", "Workers'"], ["Республиканская", "Республіканська", "Republican"]],
      [["партия", "партія", "Party"], ["коалиция", "коаліція", "Coalition"], ["лига", "ліга", "League"]]
    ],
    movement: [
      [["Движение", "Рух", "Movement"], ["Союз", "Союз", "Union"], ["Фронт", "Фронт", "Front"]],
      [["национального возрождения", "національного відродження", "of National Renewal"], ["свободных народов", "вільних народів", "of Free Nations"], ["нового курса", "нового курсу", "of a New Course"]]
    ],
    mod: [
      [["Последний", "Останній", "Last"], ["Новый", "Новий", "New"], ["Дальний", "Далекий", "Distant"], ["Сломанный", "Зламаний", "Broken"]],
      [["рубеж", "рубіж", "Frontier"], ["порядок", "порядок", "Order"], ["час", "час", "Hour"], ["континент", "континент", "Continent"]]
    ],
    altEvent: [
      [["Перемирие", "Перемир'я", "Armistice"], ["Новый союз", "Новий союз", "New Alliance"], ["Кризис", "Криза", "Crisis"], ["Возвращение короны", "Повернення корони", "Return of the Crown"]],
      [["в 1938 году", "у 1938 році", "in 1938"], ["после конференции", "після конференції", "after the conference"], ["на Балканах", "на Балканах", "in the Balkans"], ["в Атлантике", "в Атлантиці", "in the Atlantic"]]
    ]
  };
  const singleGeneratorResults = {
    victory: [
      ["Удержать столицу и сохранить независимость до 1945 года.", "Утримати столицю й зберегти незалежність до 1945 року.", "Hold the capital and preserve independence until 1945."],
      ["Победить, не вступая в крупную фракцию.", "Перемогти, не вступаючи до великої фракції.", "Win without joining a major faction."],
      ["Завершить кампанию, контролируя все ключевые порты своего региона.", "Завершити кампанію, контролюючи всі ключові порти свого регіону.", "Finish the campaign controlling the key ports in your region."]
    ],
    restriction: [
      ["Не менять законы призыва до 1940 года.", "Не змінювати закони призову до 1940 року.", "Do not change conscription laws before 1940."],
      ["Не использовать авиацию в наступательных операциях.", "Не використовувати авіацію в наступальних операціях.", "Do not use aircraft in offensive operations."],
      ["Строить только один тип военного завода до 1939 года.", "Будувати лише один тип військового заводу до 1939 року.", "Build only one type of military factory before 1939."]
    ],
    challenge: [
      ["Защитите страну, не отдавая приказов на наступление.", "Захистіть країну, не віддаючи наказів на наступ.", "Defend your country without issuing offensive orders."],
      ["Сохраните нейтралитет до 1941 года, а затем выберите сторону.", "Зберігайте нейтралітет до 1941 року, а потім оберіть сторону.", "Remain neutral until 1941, then choose a side."],
      ["Выиграйте региональную войну без поддержки великих держав.", "Виграйте регіональну війну без підтримки великих держав.", "Win a regional war without support from a major power."]
    ]
  };

  const manualFilter = { category: "all" };
  const selectedDlc = new Set();
  const quizState = { current: null, selected: null, score: storage.get("hoi4-quiz-score", 0), answered: false };
  let lastGeneratedIdea = "";

  function applyCountryAndModMetadata() {
    ["ru", "uk", "en"].forEach((language) => {
      Object.assign(extraText[language], countryLabels[language], modLabels[language]);
    });
    records.mods = modData.map((item) => ({ ...item, category: "mods" }));
    renderCatalog(document.documentElement.lang);
    renderDashboard(document.documentElement.lang);
  }

  function renderAchievementList() {
    const language = document.documentElement.lang;
    const query = document.querySelector("#achievementSearch").value.trim().toLocaleLowerCase(language);
    const difficulty = document.querySelector("#achievementDifficulty").value;
    const country = document.querySelector("#achievementCountry").value;
    const category = document.querySelector("#achievementCategory").value;
    const complete = new Set(storage.get("hoi4-achievement-progress", []));
    const favorites = new Set(storage.get("hoi4-favorite-achievements", []));
    const filtered = achievements.filter((item) =>
      (difficulty === "all" || item.difficulty === difficulty) &&
      (country === "all" || item.countries.includes("all") || item.countries.includes(country)) &&
      (category === "all" || item.category === category) &&
      (!query || `${item.title} ${localize(item.requirement, language)} ${localize(item.tip, language)}`.toLocaleLowerCase(language).includes(query))
    );
    document.querySelector("#achievementList").innerHTML = filtered.map((item) => {
      const checked = complete.has(item.id);
      return `<article class="achievement-card ${checked ? "is-complete" : ""}">` +
        `<div class="achievement-card-top"><label><input type="checkbox" data-achieved="${item.id}" ${checked ? "checked" : ""}> <span>${checked ? deskText("completed", language) : deskText("tracked", language)}</span></label>` +
        `<button type="button" class="favorite-toggle" data-achievement-favorite="${item.id}" aria-pressed="${favorites.has(item.id)}" aria-label="${favorites.has(item.id) ? tr("unfavorite", language) : tr("favorite", language)}">${favorites.has(item.id) ? "★" : "☆"}</button></div>` +
        `<h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(localize(item.requirement, language))}</p>` +
        `<details><summary>${escapeHTML(localize(["Совет по выполнению", "Порада щодо виконання", "Completion tip"], language))}</summary><p>${escapeHTML(localize(item.tip, language))}</p></details>` +
        `<span class="achievement-difficulty">${tr(difficultyKey[item.difficulty], language)}</span></article>`;
    }).join("") || `<p class="empty-state">${tr("searchEmpty", language)}</p>`;
    const count = achievements.filter((item) => complete.has(item.id)).length;
    document.querySelector("#achievementProgress").textContent = `${count} / ${achievements.length} ${deskText("completed", language).toLocaleLowerCase(language)}`;
    document.querySelector("#achievementPercent").textContent = `${Math.round(count / achievements.length * 100)}%`;
  }

  function renderDlcList() {
    const language = document.documentElement.lang;
    const favorites = new Set(storage.get("hoi4-favorite-dlc", []));
    document.querySelector("#dlcList").innerHTML = dlcRecords.map((item) =>
      `<article class="dlc-card"><label class="dlc-select"><input type="checkbox" data-dlc-compare="${item.id}" ${selectedDlc.has(item.id) ? "checked" : ""}> ${deskText("compareDlc", language)}</label>` +
      `<span class="dlc-year">${item.year}</span><h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(localize(item.summary, language))}</p>` +
      `<span class="dlc-genre">${escapeHTML(localize(item.genres, language))}</span>` +
      `<button type="button" class="favorite-toggle" data-dlc-favorite="${item.id}" aria-pressed="${favorites.has(item.id)}" aria-label="${favorites.has(item.id) ? tr("unfavorite", language) : tr("favorite", language)}">${favorites.has(item.id) ? "★" : "☆"}</button></article>`
    ).join("");
    const compared = dlcRecords.filter((item) => selectedDlc.has(item.id));
    const output = document.querySelector("#dlcCompare");
    output.innerHTML = compared.length === 2
      ? `<div class="comparison-grid">${compared.map((item) => `<article><b>${escapeHTML(item.title)}</b><p>${escapeHTML(localize(item.summary, language))}</p><small>${item.year} · ${escapeHTML(localize(item.genres, language))}</small></article>`).join("")}</div>`
      : compared.length > 2 ? `<p>${deskText("selectTwoDlc", language)}</p>` : "";
  }

  function renderTimeline() {
    const language = document.documentElement.lang;
    document.querySelector("#timelineList").innerHTML = timeline.map(([year, description]) =>
      `<article class="timeline-entry"><strong>${year}</strong><p>${escapeHTML(localize(description, language))}</p></article>`
    ).join("");
  }

  function renderManual() {
    const language = document.documentElement.lang;
    const query = document.querySelector("#manualSearch").value.trim().toLocaleLowerCase(language);
    const entries = manualEntries.filter((item) =>
      (manualFilter.category === "all" || item.category === manualFilter.category) &&
      (!query || `${localize(item.title, language)} ${localize(item.text, language)} ${item.code}`.toLocaleLowerCase(language).includes(query))
    );
    document.querySelector("#manualList").innerHTML = entries.map((item) =>
      `<article class="manual-entry"><span class="manual-category">${deskText(item.category === "command" ? "manualCommands" : item.category === "strategy" ? "manualStrategies" : "manualMechanics", language)}</span>` +
      `<h4>${escapeHTML(localize(item.title, language))}</h4>${item.code ? `<code>${escapeHTML(item.code)}</code>` : ""}<p>${escapeHTML(localize(item.text, language))}</p></article>`
    ).join("") || `<p class="empty-state">${tr("searchEmpty", language)}</p>`;
  }

  function renderPlanner() {
    const language = document.documentElement.lang;
    ["research", "focus"].forEach((kind) => {
      const queue = storage.get(`hoi4-planner-${kind}`, []);
      const target = document.querySelector(`#${kind}Queue`);
      target.innerHTML = queue.map((item, index) =>
        `<li>${escapeHTML(item)} <button type="button" class="remove-item" data-remove-plan="${kind}:${index}" aria-label="${deskText("remove", language)}">×</button></li>`
      ).join("") || `<li class="empty-state">${deskText("diaryEmpty", language)}</li>`;
    });
  }

  function countryOptions(select, selectedValue = "") {
    const language = document.documentElement.lang;
    select.innerHTML = nationData.map((country) =>
      `<option value="${country.id}" ${selectedValue === country.id ? "selected" : ""}>${country.flag} ${escapeHTML(localize(country.name, language))}</option>`
    ).join("");
  }

  function renderDiary() {
    const language = document.documentElement.lang;
    const entries = storage.get("hoi4-campaign-diary", []);
    document.querySelector("#diaryEntries").innerHTML = entries.map((entry, index) => {
      const country = nationData.find((item) => item.id === entry.country);
      const outcome = deskText(entry.outcome, language);
      return `<article class="diary-entry"><div><strong>${country?.flag || ""} ${escapeHTML(country ? localize(country.name, language) : entry.country)}</strong><span>${escapeHTML(entry.date)} · ${escapeHTML(outcome)}</span></div>` +
        `<h4>${escapeHTML(entry.title)}</h4>${entry.notes ? `<p>${escapeHTML(entry.notes)}</p>` : ""}<button type="button" class="remove-item" data-remove-diary="${index}" aria-label="${deskText("remove", language)}">×</button></article>`;
    }).join("") || `<p class="empty-state">${deskText("diaryEmpty", language)}</p>`;
    document.querySelector("#campaignCount").textContent = entries.length;
    document.querySelector("#winCount").textContent = entries.filter((entry) => entry.outcome === "win").length;
    document.querySelector("#lossCount").textContent = entries.filter((entry) => entry.outcome === "loss").length;
  }

  function renderQuizLabels(language) {
    const categorySelect = document.querySelector("#quizCategory");
    const previous = categorySelect.value;
    categorySelect.innerHTML = [
      ["all", "quizAll"], ["history", "quizHistory"], ["mechanics", "quizMechanics"],
      ["countries", "quizCountries"], ["mods", "quizMods"], ["focuses", "quizFocuses"]
    ].map(([value, key]) => `<option value="${value}">${deskText(key, language)}</option>`).join("");
    categorySelect.value = ["all", "history", "mechanics", "countries", "mods", "focuses"].includes(previous) ? previous : "all";
    renderQuizScore(language);
    if (quizState.current) renderQuizQuestion();
  }

  function renderQuizScore(language = document.documentElement.lang) {
    document.querySelector("#quizScore").textContent = `${deskText("score", language)}: ${quizState.score}`;
  }

  function renderQuizQuestion() {
    const language = document.documentElement.lang;
    const question = quizState.current;
    document.querySelector("#quizQuestion").innerHTML = `<p>${escapeHTML(localize(question.question, language))}</p>${quizState.answered ? `<p class="quiz-feedback">${escapeHTML(localize(question.explanation, language))}</p>` : ""}`;
    document.querySelector("#quizAnswers").innerHTML = localize(question.answers, language).map((answer, index) =>
      `<button type="button" class="quiz-answer ${quizState.selected === index ? "selected" : ""}" data-quiz-answer="${index}" ${quizState.answered ? "disabled" : ""}>${escapeHTML(answer)}</button>`
    ).join("");
    document.querySelector("#submitQuizAnswer").disabled = quizState.selected === null || quizState.answered;
    renderQuizScore(language);
  }

  function renderFavoriteTools() {
    const language = document.documentElement.lang;
    const favoriteTools = new Set(storage.get("hoi4-favorite-tools", []));
    document.querySelector("#favoriteCurrentTool").textContent =
      `${favoriteTools.has(currentTool) ? "★" : "☆"} ${deskText(favoriteTools.has(currentTool) ? "unfavoriteTool" : "favoriteTool", language).replace(/^[☆★]\s*/, "")}`;
    const labels = {
      division: "toolDivision", tank: "toolTank", plane: "toolPlane", ship: "toolShip",
      production: "toolProduction", resources: "toolResources", scenario: "toolScenario",
      challenge: "toolChallenge", countryGen: "toolCountryGen", altGen: "toolAltGen"
    };
    document.querySelector("#favoriteToolList").innerHTML = [...favoriteTools].map((tool) =>
      `<button type="button" class="favorite-tool-link" data-tool-shortcut="${tool}">${tr(labels[tool], language)}</button>`
    ).join("");
  }

  function pick(values) {
    return values[Math.floor(Math.random() * values.length)];
  }

  function generateDeskIdea() {
    const type = document.querySelector("#deskGeneratorType").value;
    if (type === "ally" || type === "enemy") {
      const country = pick(nationData);
      lastGeneratedIdea = `${deskText(generatorLabels[type])}: ${country.flag} ${localize(country.name)}`;
    } else if (singleGeneratorResults[type]) {
      lastGeneratedIdea = localize(pick(singleGeneratorResults[type]));
    } else {
      const [first, second] = nameParts[type];
      lastGeneratedIdea = `${localize(pick(first))} ${localize(pick(second))}`;
    }
    document.querySelector("#generatedIdea").textContent = lastGeneratedIdea;
    document.querySelector("#saveGeneratedIdea").disabled = false;
  }

  function renderGeneratorOptions(language = document.documentElement.lang) {
    const select = document.querySelector("#deskGeneratorType");
    const previous = select.value;
    select.innerHTML = Object.entries(generatorLabels).map(([value, key]) =>
      `<option value="${value}">${deskText(key, language)}</option>`
    ).join("");
    select.value = generatorLabels[previous] ? previous : "alliance";
  }

  function renderCountryControls(language = document.documentElement.lang) {
    const route = document.querySelector("#countryRouteFilter").value;
    const country = document.querySelector("#achievementCountry").value;
    const diaryCountry = document.querySelector("#diaryCountry").value;
    const achievementSelect = document.querySelector("#achievementCountry");
    achievementSelect.innerHTML = `<option value="all">${deskText("allCountries", language)}</option>` +
      nationData.map((item) => `<option value="${item.id}">${item.flag} ${escapeHTML(localize(item.name, language))}</option>`).join("");
    achievementSelect.value = nationData.some((item) => item.id === country) || country === "all" ? country : "all";
    const diarySelect = document.querySelector("#diaryCountry");
    countryOptions(diarySelect, diaryCountry);
    document.querySelector("#countryRouteFilter").value = ["all", "beginner", "interesting", "challenging"].includes(route) ? route : "all";
  }

  function addPlannerItem(event) {
    event.preventDefault();
    const kind = document.querySelector("#plannerType").value;
    const input = document.querySelector("#plannerInput");
    const task = input.value.trim();
    if (!task) return;
    const key = `hoi4-planner-${kind}`;
    const queue = storage.get(key, []);
    queue.push(task);
    storage.set(key, queue);
    input.value = "";
    renderPlanner();
  }

  function handlePlannerClick(event) {
    const button = event.target.closest("[data-remove-plan]");
    if (!button) return;
    const [kind, indexValue] = button.dataset.removePlan.split(":");
    const key = `hoi4-planner-${kind}`;
    const queue = storage.get(key, []);
    queue.splice(Number(indexValue), 1);
    storage.set(key, queue);
    renderPlanner();
  }

  function saveDiaryEntry(event) {
    event.preventDefault();
    const entries = storage.get("hoi4-campaign-diary", []);
    entries.unshift({
      country: document.querySelector("#diaryCountry").value,
      date: document.querySelector("#diaryDate").value,
      outcome: document.querySelector("#diaryOutcome").value,
      title: document.querySelector("#diaryTitle").value.trim(),
      notes: document.querySelector("#diaryNotes").value.trim()
    });
    storage.set("hoi4-campaign-diary", entries.slice(0, 250));
    document.querySelector("#diaryTitle").value = "";
    document.querySelector("#diaryNotes").value = "";
    renderDiary();
    showToast(deskText("diarySaved"));
  }

  function downloadDiary() {
    const entries = storage.get("hoi4-campaign-diary", []);
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hoi4-campaign-diary.json";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  function resetSiteData() {
    const language = document.documentElement.lang;
    const keep = new Set(["hoi4-language", "hoi4-theme", "hoi4-dark-theme", "hoi4-sound"]);
    if (!window.confirm(deskText("confirmReset", language))) return;
    Object.keys(localStorage).filter((key) => key.startsWith("hoi4-") && !keep.has(key)).forEach((key) => localStorage.removeItem(key));
    renderAchievementList();
    renderPlanner();
    renderDiary();
    renderFavoriteTools();
    showToast(deskText("resetProgress", language));
  }

  function initializeDesk() {
    applyCountryAndModMetadata();
    renderGeneratorOptions();
    renderCountryControls();
    document.querySelector("#diaryDate").value = new Date().toISOString().slice(0, 10);
    document.querySelectorAll("[data-desk]").forEach((element) => {
      element.textContent = deskText(element.dataset.desk);
    });
    document.querySelectorAll("[data-desk-placeholder]").forEach((element) => {
      element.placeholder = deskText(element.dataset.deskPlaceholder);
    });
    applyDeskLanguage();

    document.querySelectorAll("[data-language]").forEach((button) => {
      button.addEventListener("click", () => {
        const language = button.dataset.language;
        renderGeneratorOptions(language);
        renderCountryControls(language);
        applyDeskLanguage(language);
      });
    });

    document.querySelector("#achievementSearch").addEventListener("input", renderAchievementList);
    document.querySelector("#achievementDifficulty").addEventListener("change", renderAchievementList);
    document.querySelector("#achievementCountry").addEventListener("change", renderAchievementList);
    document.querySelector("#achievementCategory").addEventListener("change", renderAchievementList);
    document.querySelector("#achievementList").addEventListener("change", (event) => {
      const checkbox = event.target.closest("[data-achieved]");
      if (!checkbox) return;
      const progress = new Set(storage.get("hoi4-achievement-progress", []));
      if (checkbox.checked) progress.add(checkbox.dataset.achieved); else progress.delete(checkbox.dataset.achieved);
      storage.set("hoi4-achievement-progress", [...progress]);
      renderAchievementList();
    });
    document.querySelector("#achievementList").addEventListener("click", (event) => {
      const button = event.target.closest("[data-achievement-favorite]");
      if (!button) return;
      const favorites = new Set(storage.get("hoi4-favorite-achievements", []));
      if (favorites.has(button.dataset.achievementFavorite)) favorites.delete(button.dataset.achievementFavorite);
      else favorites.add(button.dataset.achievementFavorite);
      storage.set("hoi4-favorite-achievements", [...favorites]);
      renderAchievementList();
    });
    document.querySelector("#resetAchievements").addEventListener("click", () => {
      if (!window.confirm(deskText("confirmAchievementReset"))) return;
      storage.set("hoi4-achievement-progress", []);
      renderAchievementList();
    });
    document.querySelector("#dlcList").addEventListener("change", (event) => {
      const input = event.target.closest("[data-dlc-compare]");
      if (!input) return;
      if (input.checked) selectedDlc.add(input.dataset.dlcCompare); else selectedDlc.delete(input.dataset.dlcCompare);
      renderDlcList();
    });
    document.querySelector("#dlcList").addEventListener("click", (event) => {
      const button = event.target.closest("[data-dlc-favorite]");
      if (!button) return;
      const favorites = new Set(storage.get("hoi4-favorite-dlc", []));
      if (favorites.has(button.dataset.dlcFavorite)) favorites.delete(button.dataset.dlcFavorite);
      else favorites.add(button.dataset.dlcFavorite);
      storage.set("hoi4-favorite-dlc", [...favorites]);
      renderDlcList();
    });
    document.querySelector("#manualSearch").addEventListener("input", renderManual);
    document.querySelector(".manual-tabs").addEventListener("click", (event) => {
      const button = event.target.closest("[data-manual-filter]");
      if (!button) return;
      manualFilter.category = button.dataset.manualFilter;
      document.querySelectorAll("[data-manual-filter]").forEach((tab) => tab.setAttribute("aria-pressed", String(tab === button)));
      renderManual();
    });
    document.querySelector("#plannerForm").addEventListener("submit", addPlannerItem);
    document.querySelector(".planner-queues").addEventListener("click", handlePlannerClick);
    document.querySelector("#widthCalculator").addEventListener("submit", (event) => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      const width = Number(values.get("battalions")) * Number(values.get("width"));
      const target = Number(values.get("target"));
      const delta = width - target;
      document.querySelector("#widthResult").textContent = `${deskText("divisionWidth")}: ${width} · ${delta > 0 ? `${delta} ${deskText("overWidth")}` : `${Math.abs(delta)} ${localize(["запас до цели", "запас до цілі", "below target"])}`}`;
    });
    document.querySelector("#dateCalculator").addEventListener("submit", (event) => {
      event.preventDefault();
      const date = new Date(`${new FormData(event.currentTarget).get("date")}T00:00:00Z`);
      const start = new Date("1936-01-01T00:00:00Z");
      const formValues = new FormData(event.currentTarget);
      const days = Math.floor((date.getTime() - start.getTime()) / 86400000) + 1;
      const estimatedSeconds = Math.round(days * 24 / Number(formValues.get("speed")));
      const hours = Math.floor(estimatedSeconds / 3600);
      const minutes = Math.floor((estimatedSeconds % 3600) / 60);
      document.querySelector("#dateResult").textContent = `${days.toLocaleString(document.documentElement.lang)} ${deskText("daysSinceStart")} · ~${hours} h ${minutes} min (${deskText("estimatedRealTime")})`;
    });
    document.querySelector("#divisionCompareForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      const template = (suffix) => ({
        width: Number(values.get(`inf${suffix}`)) * 2 + Number(values.get(`art${suffix}`)) * 3,
        equipment: Number(values.get(`inf${suffix}`)) * 1000 + Number(values.get(`art${suffix}`)) * 400 + Number(values.get(`sup${suffix}`)) * 300
      });
      const first = template("A");
      const second = template("B");
      document.querySelector("#divisionCompareResult").innerHTML =
        `<span>${deskText("templateA")}: ${deskText("divisionWidth")} ${first.width}, ~${first.equipment} equipment</span> · ` +
        `<span>${deskText("templateB")}: ${deskText("divisionWidth")} ${second.width}, ~${second.equipment} equipment</span>`;
    });
    document.querySelector("#diaryForm").addEventListener("submit", saveDiaryEntry);
    document.querySelector("#diaryEntries").addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-diary]");
      if (!button) return;
      const entries = storage.get("hoi4-campaign-diary", []);
      entries.splice(Number(button.dataset.removeDiary), 1);
      storage.set("hoi4-campaign-diary", entries);
      renderDiary();
    });
    document.querySelector("#exportDiary").addEventListener("click", downloadDiary);
    document.querySelector("#clearDiary").addEventListener("click", () => {
      if (!window.confirm(deskText("confirmClearDiary"))) return;
      storage.set("hoi4-campaign-diary", []);
      renderDiary();
    });
    document.querySelector("#resetLocalData").addEventListener("click", resetSiteData);
    document.querySelector("#generateDeskIdea").addEventListener("click", generateDeskIdea);
    document.querySelector("#saveGeneratedIdea").addEventListener("click", () => {
      if (!lastGeneratedIdea) return;
      const entries = storage.get("hoi4-campaign-diary", []);
      entries.unshift({ country: document.querySelector("#diaryCountry").value, date: new Date().toISOString().slice(0, 10), outcome: "ongoing", title: lastGeneratedIdea, notes: "" });
      storage.set("hoi4-campaign-diary", entries.slice(0, 250));
      renderDiary();
      showToast(deskText("diarySaved"));
    });
    document.querySelector("#quizAnswers").addEventListener("click", (event) => {
      const answer = event.target.closest("[data-quiz-answer]");
      if (!answer || quizState.answered) return;
      quizState.selected = Number(answer.dataset.quizAnswer);
      renderQuizQuestion();
    });
    document.querySelector("#submitQuizAnswer").addEventListener("click", () => {
      if (quizState.selected === null || quizState.answered) return;
      const isCorrect = quizState.selected === quizState.current.correct;
      quizState.answered = true;
      if (isCorrect) quizState.score += 1;
      storage.set("hoi4-quiz-score", quizState.score);
      renderQuizQuestion();
      document.querySelector("#quizQuestion").insertAdjacentHTML("beforeend", `<p class="quiz-result">${deskText(isCorrect ? "correct" : "incorrect")}</p>`);
    });
    document.querySelector("#nextQuizQuestion").addEventListener("click", nextQuizQuestion);
    document.querySelector("#quizCategory").addEventListener("change", nextQuizQuestion);
    document.querySelector("#favoriteCurrentTool").addEventListener("click", () => {
      const favorites = new Set(storage.get("hoi4-favorite-tools", []));
      if (favorites.has(currentTool)) favorites.delete(currentTool); else favorites.add(currentTool);
      storage.set("hoi4-favorite-tools", [...favorites]);
      renderFavoriteTools();
    });
    document.querySelector("#toolTabs").addEventListener("click", renderFavoriteTools);
    document.querySelector("#favoriteToolList").addEventListener("click", (event) => {
      const button = event.target.closest("[data-tool-shortcut]");
      if (!button) return;
      document.querySelector(`#toolTabs [data-tool="${button.dataset.toolShortcut}"]`)?.click();
      document.querySelector("#tools").scrollIntoView({ behavior: "smooth" });
    });
    nextQuizQuestion();
  }

  function nextQuizQuestion() {
    const selected = document.querySelector("#quizCategory").value || "all";
    const candidates = quizBank.filter((item) => selected === "all" || item.category === selected);
    const pool = candidates.length > 1 ? candidates.filter((item) => item !== quizState.current) : candidates;
    quizState.current = pick(pool);
    quizState.selected = null;
    quizState.answered = false;
    renderQuizQuestion();
  }

  initializeDesk();
})();

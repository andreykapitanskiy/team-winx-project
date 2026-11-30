const hobbyInfo = {
  travel: { title: "Путешествия", img: "images/travel.jpg" },
  drawing: { title: "Рисование", img: "images/drawing.jpg" },
  music: { title: "Музыка", img: "images/music.jpg" },
  sport: { title: "Спорт", img: "images/sport.jpg" },
  reading: { title: "Чтение", img: "images/reading.jpg" },
  coding: { title: "Программирование", img: "images/coding.jpg" },
  cooking: { title: "Готовка", img: "images/cooking.jpg" },
  games: { title: "Видеоигры", img: "images/games.jpg" },
  photo: { title: "Фотография", img: "images/photo.jpg" },
  dance: { title: "Танцы", img: "images/dance.jpg" },
  gardening: { title: "Садоводство", img: "images/gardening.jpg" },
  movies: { title: "Кино", img: "images/movies.jpg" },
  crafts: { title: "Рукоделие", img: "images/crafts.jpg" },
  writing: { title: "Писательство", img: "images/writing.jpg" },
  boardgames: { title: "Настолки", img: "images/boardgames.jpg" },
};

const questions = [
  {
    text: "Как вы проведёте свободные выходные?",
    answers: [
      {
        text: "Выберусь куда-нибудь из дома",
        hobbies: ["travel", "sport", "photo"],
      },
      {
        text: "Займусь чем-то своими руками",
        hobbies: ["drawing", "crafts", "cooking"],
      },
      {
        text: "Уютно устроюсь с книгой или фильмом",
        hobbies: ["reading", "movies", "writing"],
      },
      {
        text: "Проведу время за компьютером или с друзьями",
        hobbies: ["games", "coding", "boardgames"],
      },
    ],
  },
  {
    text: "Как вы лучше всего восстанавливаете силы?",
    answers: [
      { text: "В движении", hobbies: ["sport", "dance", "travel"] },
      { text: "Под любимую музыку", hobbies: ["music", "dance", "movies"] },
      {
        text: "Спокойно занимаясь делом дома или на природе",
        hobbies: ["gardening", "crafts", "cooking"],
      },
      {
        text: "Погрузившись в историю или сложную задачу",
        hobbies: ["reading", "coding", "boardgames"],
      },
    ],
  },
  {
    text: "Какой подарок вас обрадует больше всего?",
    answers: [
      { text: "Билеты в новое место", hobbies: ["travel", "photo", "cooking"] },
      {
        text: "Набор для творчества или инструмент",
        hobbies: ["drawing", "music", "crafts"],
      },
      {
        text: "Хорошая книга или красивый блокнот",
        hobbies: ["reading", "writing", "movies"],
      },
      {
        text: "Новая игра или гаджет",
        hobbies: ["games", "coding", "boardgames"],
      },
    ],
  },
  {
    text: "Что у вас получается лучше всего?",
    answers: [
      {
        text: "Придумывать истории и идеи",
        hobbies: ["writing", "drawing", "movies"],
      },
      {
        text: "Решать логические задачи",
        hobbies: ["coding", "boardgames", "games"],
      },
      { text: "Чувствовать ритм и звук", hobbies: ["music", "dance", "sport"] },
      {
        text: "Создавать то, что можно потрогать или попробовать",
        hobbies: ["cooking", "gardening", "crafts"],
      },
    ],
  },
  {
    text: "Каким будет ваш идеальный вечер?",
    answers: [
      {
        text: "Ужин для друзей, который я приготовил сам",
        hobbies: ["cooking", "boardgames", "photo"],
      },
      { text: "Концерт или танцы", hobbies: ["music", "dance", "movies"] },
      {
        text: "Тишина, блокнот и вдохновение",
        hobbies: ["drawing", "writing", "reading"],
      },
      {
        text: "Тренировка или игровая сессия",
        hobbies: ["sport", "games", "coding"],
      },
    ],
  },
  {
    text: "Какой отпуск вам ближе?",
    answers: [
      {
        text: "Поход или активный маршрут",
        hobbies: ["travel", "sport", "photo"],
      },
      {
        text: "Тихий уголок на природе",
        hobbies: ["gardening", "reading", "writing"],
      },
      {
        text: "Фестиваль или большой город",
        hobbies: ["music", "dance", "movies"],
      },
      {
        text: "Домик с друзьями, шашлыком и играми",
        hobbies: ["boardgames", "cooking", "games"],
      },
    ],
  },
  {
    text: "С кем вам комфортнее заниматься любимым делом?",
    answers: [
      {
        text: "В одиночестве, в своём темпе",
        hobbies: ["reading", "drawing", "writing"],
      },
      {
        text: "С одним-двумя близкими людьми",
        hobbies: ["boardgames", "cooking", "photo"],
      },
      {
        text: "В большой весёлой компании",
        hobbies: ["dance", "sport", "games"],
      },
      {
        text: "Командой ради общей цели",
        hobbies: ["music", "coding", "games"],
      },
    ],
  },
  {
    text: "Что для вас важнее всего в хобби?",
    answers: [
      {
        text: "Результат, который можно показать",
        hobbies: ["drawing", "crafts", "photo"],
      },
      {
        text: "Физическая нагрузка и драйв",
        hobbies: ["sport", "dance", "travel"],
      },
      {
        text: "Спокойствие и расслабление",
        hobbies: ["gardening", "reading", "movies"],
      },
      { text: "Вызов и рост навыков", hobbies: ["coding", "games", "music"] },
    ],
  },
  {
    text: "У вас есть свободные три часа в будний день. Что выберете?",
    answers: [
      {
        text: "Прогуляюсь с камерой или наушниками",
        hobbies: ["photo", "music", "travel"],
      },
      {
        text: "Займусь готовкой или уходом за растениями",
        hobbies: ["cooking", "crafts", "gardening"],
      },
      {
        text: "Посмотрю фильм или почитаю",
        hobbies: ["movies", "reading", "writing"],
      },
      {
        text: "Поиграю или напишу небольшую программу",
        hobbies: ["games", "coding", "boardgames"],
      },
    ],
  },
  {
    text: "На что вы бы с удовольствием потратили неожиданную премию?",
    answers: [
      { text: "На поездку", hobbies: ["travel", "photo", "cooking"] },
      {
        text: "На инструменты, холсты или материалы",
        hobbies: ["music", "drawing", "crafts"],
      },
      {
        text: "На книги и подписки на фильмы",
        hobbies: ["reading", "movies", "writing"],
      },
      {
        text: "На мощный компьютер или коллекцию игр",
        hobbies: ["games", "coding", "boardgames"],
      },
    ],
  },
  {
    text: "Что вас вдохновляет больше всего?",
    answers: [
      {
        text: "Новые места и культуры",
        hobbies: ["travel", "photo", "cooking"],
      },
      { text: "Музыка и движение", hobbies: ["music", "dance", "sport"] },
      { text: "Хорошие истории", hobbies: ["reading", "movies", "writing"] },
      {
        text: "Природа и всё, что растёт и создаётся",
        hobbies: ["gardening", "crafts", "drawing"],
      },
    ],
  },
  {
    text: "Как вы справляетесь со сложной задачей?",
    answers: [
      {
        text: "Разбираю по шагам, ищу логику",
        hobbies: ["coding", "boardgames", "games"],
      },
      {
        text: "Ищу нестандартное, творческое решение",
        hobbies: ["drawing", "writing", "crafts"],
      },
      {
        text: "Действую и пробую на практике",
        hobbies: ["cooking", "gardening", "sport"],
      },
      {
        text: "Сначала изучаю тему, потом действую",
        hobbies: ["reading", "coding", "gardening"],
      },
    ],
  },
];

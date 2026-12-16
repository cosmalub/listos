export interface HomeSongExample {
  id: string;
  tabLabel: string;
  badge: string;
  headline: string;
  story: string;
  highlights: string[];
  reactionQuote: string;
  authorLabel: string;
  songTitle: string;
  audioSrc: string;
  frontImage: string;
  backImage: string;
  recommendedFormat: "sound" | "qr";
  recommendedNote: string;
  ctaLabel: string;
}

export const HOME_SONG_EXAMPLES: HomeSongExample[] = [
  {
    id: "mom-birthday",
    tabLabel: "Для мами",
    badge: "День народження",
    headline: "Пісня подяки мамі, яку переслуховують знову і знову",
    story:
      "Степан створив персональну пісню для своєї мами Галини — без банальних тостів, зі спогадами з дитинства та щирим «дякую» за турботу й підтримку.",
    highlights: [
      "Згадка дитинства, маминого тепла і безсонних ночей",
      "Особисте звернення на ім'я у приспіві",
      "Листівка, яка залишається на пам'ять на роки",
    ],
    reactionQuote:
      "«Мама була дуже зворушена подарунком. Слухала пісню кілька разів поспіль і зберегла листівку вдома як найціннішу пам'ять»",
    authorLabel: "Степан, 29 років · Київ",
    songTitle: "З днем народження, мамо",
    audioSrc: "/audio/stepan-birthday.mp3",
    frontImage: "/examples/stepan-front.png",
    backImage: "/examples/stepan-back.png",
    recommendedFormat: "sound",
    recommendedNote:
      "Для мами й батьків найзручніша Звукова книжка (899 грн) — грає від одного натискання кнопки на папері, без телефону.",
    ctaLabel: "Створити пісню для мами",
  },
  {
    id: "love-confession",
    tabLabel: "Коханій людині",
    badge: "Про кохання",
    headline: "Коли простого «кохаю» замало — скажи це вашою піснею",
    story:
      "Дмитро замовив пісню для своєї коханої Насті, щоб передати все, що іноді складно сформулювати вголос: близькість, спільні вечори й радість бути разом.",
    highlights: [
      "Твоя історія знайомства та особливі моменти вдвох",
      "Дрібні звички й фрази, зрозумілі тільки вам",
      "Романтичний вокал у стилі, який вона справді любить",
    ],
    reactionQuote:
      "«Настя сказала, що це один із найтепліших і найщиріших моментів у наших стосунках»",
    authorLabel: "Дмитро, 27 років · Київ",
    songTitle: "Моя Настя",
    audioSrc: "/audio/nastya-love.mp3",
    frontImage: "/examples/nastya-front.png",
    backImage: "/examples/nastya-back.png",
    recommendedFormat: "sound",
    recommendedNote:
      "Ідеально як головний сюрприз (Звукова · 899 грн) або як ніжне доповнення до квітів (Паперова з QR · 249 грн).",
    ctaLabel: "Створити пісню коханій людині",
  },
  {
    id: "grandma-thanks",
    tabLabel: "Для бабусі",
    badge: "Щира подяка",
    headline: "Тепла сімейна балада, від якої навертаються сльози радості",
    story:
      "Онук створив музичну листівку для бабусі, щоб подякувати за дитинство, затишок і любов, яку вона дарувала щодня.",
    highlights: [
      "Спогади про сімейний дім і найтепліші моменти дитинства",
      "Спокійний, душевний вокал українською",
      "Зрозумілий формат, який легко слухати в будь-якому віці",
    ],
    reactionQuote:
      "«Вона слухала пісню мовчки, а потім просто міцно обійняла мене»",
    authorLabel: "Онук, 15 років · Тернопіль",
    songTitle: "Для тебе, бабусю",
    audioSrc: "/audio/grandma-thanks.mp3",
    frontImage: "/examples/grandma-front.png",
    backImage: "/examples/grandma-back.png",
    recommendedFormat: "sound",
    recommendedNote:
      "Для бабусі й дідуся радимо Звукову книжку (899 грн) — відкрив, натиснув кнопку Play і слухаєш без смартфона.",
    ctaLabel: "Створити пісню для рідних",
  },
  {
    id: "apology",
    tabLabel: "Вибачення",
    badge: "Щира розмова",
    headline: "Коли важливо сказати «вибач» так, щоб тебе справді почули",
    story:
      "Дмитро створив пісню для Марії, щоб чесно попросити вибачення — без виправдань і сухих повідомлень у месенджері.",
    highlights: [
      "Спокійна, чесна інтонація без зайвого пафосу",
      "Можливість проговорити те, що застрягає в горлі",
      "Паперова листівка, яку людина відкриє у спокійний момент",
    ],
    reactionQuote:
      "«Марія сказала, що їй було важливо почути ці слова саме так — спокійно і щиро. Пісня допомогла почати розмову»",
    authorLabel: "Дмитро, 31 рік · Харків",
    songTitle: "Вибач мені, Маріє",
    audioSrc: "/audio/maria-apology.mp3",
    frontImage: "/examples/maria-front.png",
    backImage: "/examples/maria-back.png",
    recommendedFormat: "qr",
    recommendedNote:
      "Паперова листівка з QR-кодом (249 грн) — делікатний формат, який відкриває анімовану сторінку з текстом і піснею.",
    ctaLabel: "Створити пісню-вибачення",
  },
  {
    id: "teacher-thanks",
    tabLabel: "Подяка вчителю",
    badge: "Особлива подяка",
    headline: "Нестандартне вітання замість чергового букета й цукерок",
    story:
      "Учень створив листівку для своєї вчительки Олени Петрівни, щоб подякувати за терпіння, знання і віру в клас.",
    highlights: [
      "Подяка конкретному вчителю, тренеру чи ментору",
      "Можна додати ім'я, предмет і теплі фрази з уроків",
      "Підходить для подарунка як від однієї людини, так і від усього класу",
    ],
    reactionQuote:
      "«Олена Петрівна сказала, що це було дуже несподівано і зворушливо, і залишила листівку на пам'ять»",
    authorLabel: "Учень, 12 років · Львів",
    songTitle: "Дякую за науку і підтримку",
    audioSrc: "/audio/teacher-birthday.mp3",
    frontImage: "/examples/teacher-front.png",
    backImage: "/examples/teacher-back.png",
    recommendedFormat: "qr",
    recommendedNote:
      "Класична QR-листівка (249 грн) чудово підходить для подяки вчителю, другу чи колезі.",
    ctaLabel: "Створити пісню-подяку",
  },
];

export interface HomeVideoCase {
  id: string;
  recipientBadge: string;
  title: string;
  quote: string;
  duration: string;
  format: "sound" | "qr";
  videoSrc: string;
  posterSrc: string;
  authorLabel: string;
}

export const HOME_VIDEO_CASES: HomeVideoCase[] = [
  {
    id: "home-case-card",
    recipientBadge: "Для мами",
    title: "Листівка наживо та емоції від пісні",
    quote: "«Щільний преміальний картон, дизайн і жива персональна пісня всередині»",
    duration: "0:36",
    format: "qr",
    videoSrc: "/videos/mamo.mp4",
    posterSrc: "/examples/stepan-front.png",
    authorLabel: "Листівка в руках",
  },
  {
    id: "home-case-love",
    recipientBadge: "Для коханої",
    title: "Момент вручення та скан QR-коду",
    quote: "«Найщиріші емоції за весь вечір — такого подарунка вона точно не чекала»",
    duration: "0:32",
    format: "qr",
    videoSrc: "/videos/14-lyst.mp4",
    posterSrc: "/examples/nastya-front.png",
    authorLabel: "Реальна історія",
  },
  {
    id: "home-case-studio-mom",
    recipientBadge: "Процес у студії",
    title: "Як створюється пісня для мами",
    quote: "«Відповідаєш на 2–3 прості питання — і Листосик збирає твою пісню за хвилини»",
    duration: "1:12",
    format: "qr",
    videoSrc: "/videos/mama-case.mp4",
    posterSrc: "/examples/grandma-front.png",
    authorLabel: "Огляд студії",
  },
  {
    id: "home-case-studio-love",
    recipientBadge: "За 3 хвилини",
    title: "Покрокове створення листівки з телефону",
    quote: "«Обираєш стиль, слухаєш варіанти, додаєш фото — і подарунок готовий до друку»",
    duration: "1:12",
    format: "qr",
    videoSrc: "/videos/14.mp4",
    posterSrc: "/examples/teacher-front.png",
    authorLabel: "Процес у студії",
  },
];

export interface HomeReviewItem {
  id: string;
  imagePath: string;
  author: string;
  tag: string;
  highlight: string;
}

export const HOME_REVIEWS: HomeReviewItem[] = [
  {
    id: "home-rev-iryna",
    imagePath: "/lovable-uploads/review-iryna.png",
    author: "Ірина",
    tag: "Подарунок мамі",
    highlight: "Мама переслухала пісню 5 разів поспіль",
  },
  {
    id: "home-rev-artem",
    imagePath: "/lovable-uploads/review-artem.png",
    author: "Артем",
    tag: "Для коханої",
    highlight: "Найсильніші емоції за всі роки разом",
  },
  {
    id: "home-rev-vitalii",
    imagePath: "/lovable-uploads/review-vitalii.png",
    author: "Віталій",
    tag: "Сюрприз родині",
    highlight: "Швидко створили, встигли вчасно доставити",
  },
  {
    id: "home-rev-miroslav",
    imagePath: "/lovable-uploads/review-miroslav.png",
    author: "Мирослав",
    tag: "Персональна пісня",
    highlight: "Слова вийшли живими, без жодної банальності",
  },
  {
    id: "home-rev-oleksandr",
    imagePath: "/lovable-uploads/review-oleksandr.png",
    author: "Олександр",
    tag: "Повторне замовлення",
    highlight: "Замовляв вже не вперше — ефект завжди вау",
  },
];

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQ: HomeFaqItem[] = [
  {
    question: "Чим відрізняється Звукова книжка (899 грн) від паперової з QR (249 грн)?",
    answer:
      "Обидва формати — це справжня паперова листівка з твоєю персональною піснею, дизайном і доставкою Новою поштою. Звукова листівка (899 грн) — щільна складана книжка зі вбудованим динаміком усередині: людина відкриває її, натискає кнопку Play на папері — і пісня звучить наживо без телефону. Класична паперова з QR (249 грн) — преміальний картон формату A6, де QR-код відкриває святкову анімовану вебсторінку з піснею та текстом.",
  },
  {
    question: "Я не вмію писати вірші чи пісні. У мене вийде?",
    answer:
      "Звісно! Тобі не потрібно римувати жодного рядка. У студії Листосик ставить 2–3 прості питання про людину й важливі спогади — і сам складає щирий, нешаблонний текст, який ти легко підправиш під себе.",
  },
  {
    question: "Що робити, якщо перший варіант пісні не сподобається?",
    answer:
      "Ти отримуєш кілька варіантів звучання і можеш безкоштовно змінювати стиль чи голос (чоловічий/жіночий) та перегенерувати трек, щоб знайти саме «те» звучання. А якщо все одно не підійде — діє 100% гарантія повернення коштів.",
  },
  {
    question: "Чи можна додати власне фото на обкладинку листівки?",
    answer:
      "Так! Ти можеш завантажити ваше спільне фото або обрати генерацію ілюстрації під настрій історії. Усе це вже входить у вартість без доплат.",
  },
  {
    question: "Скільки часу займає створення та доставка?",
    answer:
      "Оформлення замовлення займає 1 хвилину, створення пісні та макету в студії — 3–5 хвилин, а виготовлення й доставка «Новою поштою» по Україні — зазвичай 1–2 дні.",
  },
  {
    question: "Якою мовою може звучати пісня?",
    answer:
      "Основні мови — українська та російська. Вокал звучить чисто, природно й емоційно, а стиль можна обрати будь-який: від теплої акустики й балади до поп-хіта чи джазу.",
  },
];

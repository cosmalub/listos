export type ValentineVideoCategory = "all" | "reactions" | "studio" | "formats";

export interface ValentineVideoCase {
  id: string;
  category: Exclude<ValentineVideoCategory, "all">;
  recipientBadge: string;
  title: string;
  quote: string;
  duration: string;
  format: "sound" | "qr";
  videoSrc: string;
  posterSrc: string;
  authorLabel: string;
}

export const VALENTINE_VIDEO_CATEGORIES: { id: ValentineVideoCategory; label: string }[] = [
  { id: "all", label: "Усі відео" },
  { id: "reactions", label: "Живі емоції" },
  { id: "formats", label: "Листівка наживо" },
  { id: "studio", label: "Як створюється" },
];

export const VALENTINE_VIDEO_CASES: ValentineVideoCase[] = [
  {
    id: "val-case-moment",
    category: "reactions",
    recipientBadge: "Для коханої",
    title: "Момент вручення валентинки з піснею",
    quote: "«Найщиріші емоції за весь вечір — вона не очікувала почути пісню саме про нас»",
    duration: "0:32",
    format: "sound",
    videoSrc: "/videos/14-lyst.mp4",
    posterSrc: "/postcards/valentine-front.jpg",
    authorLabel: "Реальна історія",
  },
  {
    id: "val-case-studio-love",
    category: "studio",
    recipientBadge: "За 3 хвилини",
    title: "Як зібрати пісню про вашу історію з телефона",
    quote: "«Пишеш кілька спогадів у чаті — і за хвилини чуєш готову романтичну пісню»",
    duration: "1:12",
    format: "sound",
    videoSrc: "/videos/14.mp4",
    posterSrc: "/examples/nastya-front.png",
    authorLabel: "Огляд студії",
  },
  {
    id: "val-case-card-live",
    category: "formats",
    recipientBadge: "Листівка в руках",
    title: "Щільний картон, дизайн і жива пісня всередині",
    quote: "«Таку валентинку не викидають після свята — її тримають біля ліжка роками»",
    duration: "0:36",
    format: "qr",
    videoSrc: "/videos/mamo.mp4",
    posterSrc: "/new-year/card-partner.jpg",
    authorLabel: "Формат наживо",
  },
  {
    id: "val-case-reconcile",
    category: "reactions",
    recipientBadge: "Щирі слова",
    title: "Коли пісня говорить те, що важко вимовити вголос",
    quote: "«Слова про наші вечори й почуття прозвучали без пафосу, але прямо в серце»",
    duration: "1:12",
    format: "qr",
    videoSrc: "/videos/mama-case.mp4",
    posterSrc: "/examples/maria-front.png",
    authorLabel: "Процес і результат",
  },
];

export interface ValentineRecipientTab {
  id: string;
  label: string;
  headline: string;
  painPoint: string;
  songIdeas: string[];
  sampleChorus: string[];
  audioSrc: string;
  audioTitle: string;
  postcardImage: string;
  postcardStyleLabel: string;
}

export const VALENTINE_RECIPIENTS: ValentineRecipientTab[] = [
  {
    id: "her",
    label: "Для коханої",
    headline: "Більше, ніж квіти й чергові солодощі з магазину",
    painPoint:
      "Букет зав'яне за тиждень, а пісню про день вашого знайомства, її сміх і спільні вечори вона переслуховуватиме ще роками — і показуватиме подругам.",
    songIdeas: [
      "Момент, коли ти вперше її побачив і зрозумів, що це надовго",
      "Дрібні звички, улюблена кава й фрази, зрозумілі тільки вам двом",
      "Тепле зізнання в коханні на ім'я — без заїжджених фраз із інтернету",
    ],
    sampleChorus: [
      "Моя Настю, у світі серед сотень доріг",
      "Я б обрав твої очі й цей лагідний сміх.",
      "Навіть якщо за вікнами холод і сніг,",
      "Поруч із тобою — мій найрідніший світ.",
    ],
    audioSrc: "/audio/nastya-love.mp3",
    audioTitle: "Приклад: пісня для коханої «Моя Настя»",
    postcardImage: "/examples/nastya-front.png",
    postcardStyleLabel: "Обкладинка з твого фото",
  },
  {
    id: "him",
    label: "Для коханого",
    headline: "Подарунок, який справді пробирає навіть стриманого чоловіка",
    painPoint:
      "Чоловікам складно підібрати щось не банальне. Замість чергового парфуму чи ременя — пісня, у якій він почує, за що ти його поважаєш, цінуєш і кохаєш.",
    songIdeas: [
      "Подяка за відчуття опори, гумор і спокій поруч із ним",
      "Спільні поїздки, ваші внутрішні жарти й перемоги цього року",
      "Слова підтримки й кохання, які в побуті рідко звучать уголос",
    ],
    sampleChorus: [
      "Кожна мить із тобою — це тихе диво,",
      "З тобою легко, тепло і щасливо.",
      "Ти моя опора, мій спокій і світло,",
      "З тобою поруч у серці завжди квітне літо.",
    ],
    audioSrc: "/audio/nastya-love.mp3",
    audioTitle: "Приклад: романтична пісня про вашу історію",
    postcardImage: "/postcards/valentine-front.jpg",
    postcardStyleLabel: "Ілюстрована обкладинка",
  },
  {
    id: "couple",
    label: "Дружині чи чоловіку",
    headline: "Нагадати, чому ви обрали одне одного — через роки разом",
    painPoint:
      "У щоденних справах і турботах романтика часто відходить на другий план. Пісня про ваш спільний шлях повертає те саме тепло, як на перших побаченнях.",
    songIdeas: [
      "Ваш спільний дім, родина і те, як ви виросли разом",
      "Моменти, коли ви трималися за руки у непрості дні",
      "Обіцянка берегти одне одного й створювати нові спогади",
    ],
    sampleChorus: [
      "Скільки б років не промайнуло між нами,",
      "Я тримаю твоє тепло щодня у долонях.",
      "І за всі наші ранки, дороги й вечори",
      "Дякую долі, що поруч завжди саме ти.",
    ],
    audioSrc: "/audio/grandma-thanks.mp3",
    audioTitle: "Приклад: тепла сімейна балада українською",
    postcardImage: "/new-year/card-partner.jpg",
    postcardStyleLabel: "Святкова обкладинка для пари",
  },
  {
    id: "apology",
    label: "Сказати «вибач» або вперше зізнатися",
    headline: "Коли почуття занадто великі, щоб вмістити їх у повідомлення",
    painPoint:
      "У месенджері важливі слова губляться або звучать сухо. Паперова листівка з персональною піснею допомагає почати щиру розмову спокійно й красиво.",
    songIdeas: [
      "Чесне зізнання у почуттях без зайвого пафосу й кліше",
      "Можливість сказати «вибач» так, щоб тебе справді почули",
      "Особисте запрошення на побачення або новий етап разом",
    ],
    sampleChorus: [
      "Вибач мені, Маріє, за всі різкі слова,",
      "Ти для мене найдорожча, найближча й жива.",
      "Я не шукаю виправдань — просто хочу поруч бути,",
      "І кожним днем доводити, як сильно тебе люблю.",
    ],
    audioSrc: "/audio/maria-apology.mp3",
    audioTitle: "Приклад: щира пісня-зізнання «Вибач мені, Маріє»",
    postcardImage: "/examples/maria-front.png",
    postcardStyleLabel: "Особиста листівка-зізнання",
  },
];

export interface ValentineReviewItem {
  id: string;
  imagePath: string;
  author: string;
  tag: string;
  highlight: string;
}

export const VALENTINE_REVIEWS: ValentineReviewItem[] = [
  {
    id: "val-rev-artem",
    imagePath: "/lovable-uploads/review-artem.png",
    author: "Артем",
    tag: "Для коханої",
    highlight: "Найсильніші емоції за всі роки разом",
  },
  {
    id: "val-rev-miroslav",
    imagePath: "/lovable-uploads/review-miroslav.png",
    author: "Мирослав",
    tag: "Романтична пісня",
    highlight: "Слова вийшли щирими, без жодного шаблону",
  },
  {
    id: "val-rev-iryna",
    imagePath: "/lovable-uploads/review-iryna.png",
    author: "Ірина",
    tag: "Особливе зізнання",
    highlight: "Переслуховували пісню 5 разів поспіль",
  },
  {
    id: "val-rev-vitalii",
    imagePath: "/lovable-uploads/review-vitalii.png",
    author: "Віталій",
    tag: "Доставка до свята",
    highlight: "Швидко створили й вчасно отримали поштою",
  },
  {
    id: "val-rev-oleksandr",
    imagePath: "/lovable-uploads/review-oleksandr.png",
    author: "Олександр",
    tag: "Повторне замовлення",
    highlight: "Замовляв вже не вперше — ефект завжди вау",
  },
];

export interface ValentineFaqItem {
  question: string;
  answer: string;
}

export const VALENTINE_FAQ: ValentineFaqItem[] = [
  {
    question: "Чим відрізняється Звукова книжка (899 грн) від паперової з QR (249 грн)?",
    answer:
      "Обидва формати — справжні фізичні листівки з вашою персональною піснею, обкладинкою та доставкою Новою поштою. Звукова книжка (899 грн) — щільна складана листівка із вбудованим динаміком: людина відкриває її, натискає кнопку Play на папері — і пісня звучить наживо без телефона. Класична паперова з QR (249 грн) — преміальна картка формату A6, де QR-код відкриває романтичну анімовану сторінку з текстом і піснею.",
  },
  {
    question: "Чи встигне валентинка до 14 лютого?",
    answer:
      "Створення пісні й дизайну в студії займає 3–5 хвилин одразу після оформлення замовлення. Далі ми оперативно друкуємо листівку і відправляємо «Новою поштою» (1–2 дні по Україні). Щоб точно встигнути без поспіху, радимо оформити замовлення за 2–3 дні до свята.",
  },
  {
    question: "Я не вмію писати вірші — чи вийде красиво й не банально?",
    answer:
      "Так! Тобі не потрібно римувати жодного рядка. У студії Листосик ставить 2–3 прості запитання про вашу історію, знайомство й дрібні спогади — і сам складає живий, особистий текст, який ти можеш підправити одним натисканням.",
  },
  {
    question: "Чи можна додати наше спільне фото на обкладинку?",
    answer:
      "Звісно! Ти можеш завантажити ваше улюблене спільне фото або згенерувати романтичну ілюстрацію під настрій пісні — усе вже входить у вартість без доплат.",
  },
  {
    question: "Що робити, якщо перший варіант пісні не «зайшов»?",
    answer:
      "Ти отримаєш кілька варіантів звучання і зможеш безкоштовно змінювати стиль (акустика, поп, балада, джаз, рок) або голос (чоловічий чи жіночий), поки не відчуєш мурашки. А якщо раптом не підійде — діє 100% гарантія повернення коштів.",
  },
  {
    question: "Якою мовою може звучати пісня?",
    answer:
      "Основні мови — українська та російська. Вокал звучить чисто, емоційно й природно, з правильними наголосами та іменами.",
  },
];

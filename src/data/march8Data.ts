export type March8VideoCategory = "all" | "mom" | "love" | "studio";

export interface March8VideoCase {
  id: string;
  category: Exclude<March8VideoCategory, "all">;
  recipientBadge: string;
  title: string;
  quote: string;
  duration: string;
  format: "sound" | "qr";
  videoSrc: string;
  posterSrc: string;
  authorLabel: string;
}

export const MARCH8_VIDEO_CATEGORIES: { id: March8VideoCategory; label: string }[] = [
  { id: "all", label: "Усі відео" },
  { id: "mom", label: "Для мами" },
  { id: "love", label: "Для коханої" },
  { id: "studio", label: "Як створюється" },
];

export const MARCH8_VIDEO_CASES: March8VideoCase[] = [
  {
    id: "m8-case-mom-live",
    category: "mom",
    recipientBadge: "Для мами",
    title: "Листівка наживо та емоції мами від пісні",
    quote: "«Мама переслухала пісню кілька разів поспіль і сказала, що це найкращий подарунок»",
    duration: "0:36",
    format: "sound",
    videoSrc: "/videos/mamo.mp4",
    posterSrc: "/examples/stepan-front.png",
    authorLabel: "Листівка в руках",
  },
  {
    id: "m8-case-love-reaction",
    category: "love",
    recipientBadge: "Для коханої",
    title: "Момент вручення весняного сюрпризу",
    quote: "«Квіти зів'януть за тиждень, а цю листівку вона зберігає біля ліжка»",
    duration: "0:32",
    format: "sound",
    videoSrc: "/videos/14-lyst.mp4",
    posterSrc: "/examples/nastya-front.png",
    authorLabel: "Реальна історія",
  },
  {
    id: "m8-case-studio-mom",
    category: "studio",
    recipientBadge: "За 3 хвилини",
    title: "Як зібрати пісню для мами чи бабусі з телефона",
    quote: "«Відповідаєш на 2–3 прості питання — і за хвилини чуєш готову щиру пісню»",
    duration: "1:12",
    format: "qr",
    videoSrc: "/videos/mama-case.mp4",
    posterSrc: "/examples/grandma-front.png",
    authorLabel: "Огляд студії",
  },
  {
    id: "m8-case-studio-gift",
    category: "studio",
    recipientBadge: "Свій дизайн",
    title: "Покрокове створення весняної листівки",
    quote: "«Обираєш стиль, слухаєш варіанти, додаєш спільне фото — і подарунок готовий»",
    duration: "1:12",
    format: "qr",
    videoSrc: "/videos/14.mp4",
    posterSrc: "/examples/teacher-front.png",
    authorLabel: "Процес у студії",
  },
];

export interface March8RecipientTab {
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

export const MARCH8_RECIPIENTS: March8RecipientTab[] = [
  {
    id: "mom",
    label: "Для мами",
    headline: "Слова подяки мамі, які не зів'януть за тиждень",
    painPoint:
      "Щороку хочеться подарувати мамі щось справді особливе, а не черговий набір косметики чи солодощі. Персональна пісня з вашими спогадами з дитинства зворушує до сліз радості.",
    songIdeas: [
      "Теплі спогади з дитинства, запах її дому й безсонні ночі турботи",
      "Щире «дякую» за підтримку й віру в тебе у найважливіші миті",
      "Особисте звернення до мами на ім'я та теплі весняні побажання",
    ],
    sampleChorus: [
      "Мамо рідна, спасибі за руки ласкаві,",
      "За дитинство щасливе й молитви у ніч.",
      "Хай весна розквітає в твоєму світанку,",
      "А я завжди поруч — за крок, віч-на-віч.",
    ],
    audioSrc: "/audio/stepan-birthday.mp3",
    audioTitle: "Приклад: щира пісня для мами українською",
    postcardImage: "/examples/stepan-front.png",
    postcardStyleLabel: "Обкладинка з твого фото",
  },
  {
    id: "beloved",
    label: "Для коханої",
    headline: "Доповнення до букета, яке перекриє будь-який стандартний подарунок",
    painPoint:
      "Тюльпани на 8 березня дарують усі, але пісня про її усмішку, характер і те, чому ти закохуєшся в неї знову й знову — залишається з нею на роки.",
    songIdeas: [
      "Захоплення її ніжністю, силою, почуттям гумору й красою",
      "Ваші спільні вечори, маленькі звички та улюблені фрази вдвох",
      "Романтичний вокал у стилі, який вона любить слухати щодня",
    ],
    sampleChorus: [
      "Ти — моя весна серед будь-яких буднів,",
      "З тобою тепліше і світліше щодня.",
      "У світі немає такої, як ти, наче диво,",
      "Найніжніша, щира й кохана моя.",
    ],
    audioSrc: "/audio/nastya-love.mp3",
    audioTitle: "Приклад: романтична пісня «Моя Настя»",
    postcardImage: "/examples/nastya-front.png",
    postcardStyleLabel: "Обкладинка з вашим фото",
  },
  {
    id: "grandma",
    label: "Для бабусі",
    headline: "Найтепліший весняний подарунок, який легко слухати без телефона",
    painPoint:
      "Для бабусі головне — не дорогі речі, а увага й тепло онуків. Звукова книжка з кнопкою Play на папері грає одразу після натискання — без жодних смартфонів і налаштувань.",
    songIdeas: [
      "Спогади про літо в бабусі, смачні пироги й затишок її дому",
      "Подяка за мудрість, доброту та безумовну любов із дитинства",
      "Спокійний, душевний вокал українською та побажання міцного здоров'я",
    ],
    sampleChorus: [
      "Бабусю рідненька, спасибі за ласку,",
      "За світле дитинство й доброту в очах.",
      "Хай кожна весна дарує тобі радість,",
      "І сонце сіяє на твоїх шляхах.",
    ],
    audioSrc: "/audio/grandma-thanks.mp3",
    audioTitle: "Приклад: душевна пісня «Для тебе, бабусю»",
    postcardImage: "/examples/grandma-front.png",
    postcardStyleLabel: "Сімейна обкладинка",
  },
  {
    id: "sister-friend",
    label: "Для сестри, подруги чи вчительки",
    headline: "Несподіваний сюрприз із вашими внутрішніми жартами й вдячністю",
    painPoint:
      "Коли хочеться привітати сестру, найкращу подругу, колегу чи вчительку — і подарувати не банальну коробку цукерок, а живу емоцію про вашу дружбу.",
    songIdeas: [
      "Спільні пригоди, смішні історії й підтримка у будь-який час доби",
      "Подяка вчительці чи наставниці за терпіння, натхнення й віру",
      "Легкий весняний ритм і живий текст без жодних штампів",
    ],
    sampleChorus: [
      "Дякую за дружбу, підтримку і сміх,",
      "За те, що ти поруч у сотні доріг.",
      "Нехай ця весна принесе тобі крила,",
      "І здійсниться все, про що серце просило.",
    ],
    audioSrc: "/audio/teacher-birthday.mp3",
    audioTitle: "Приклад: пісня-подяка українською",
    postcardImage: "/examples/teacher-front.png",
    postcardStyleLabel: "Святкова ілюстрація",
  },
];

export interface March8ReviewItem {
  id: string;
  imagePath: string;
  author: string;
  tag: string;
  highlight: string;
}

export const MARCH8_REVIEWS: March8ReviewItem[] = [
  {
    id: "m8-rev-iryna",
    imagePath: "/lovable-uploads/review-iryna.png",
    author: "Ірина",
    tag: "Подарунок мамі",
    highlight: "Мама переслухала пісню 5 разів поспіль",
  },
  {
    id: "m8-rev-artem",
    imagePath: "/lovable-uploads/review-artem.png",
    author: "Артем",
    tag: "Для коханої",
    highlight: "Найсильніші емоції за всі роки разом",
  },
  {
    id: "m8-rev-vitalii",
    imagePath: "/lovable-uploads/review-vitalii.png",
    author: "Віталій",
    tag: "Сюрприз рідним",
    highlight: "Швидко створили, встигли вчасно доставити",
  },
  {
    id: "m8-rev-miroslav",
    imagePath: "/lovable-uploads/review-miroslav.png",
    author: "Мирослав",
    tag: "Персональна пісня",
    highlight: "Слова вийшли живими, без жодної банальності",
  },
  {
    id: "m8-rev-oleksandr",
    imagePath: "/lovable-uploads/review-oleksandr.png",
    author: "Олександр",
    tag: "Повторне замовлення",
    highlight: "Замовляв вже не вперше — ефект завжди вау",
  },
];

export interface March8FaqItem {
  question: string;
  answer: string;
}

export const MARCH8_FAQ: March8FaqItem[] = [
  {
    question: "Чим відрізняється Звукова книжка (899 грн) від паперової з QR (249 грн)?",
    answer:
      "Обидва формати — справжні паперові листівки з вашою персональною піснею, обкладинкою та доставкою Новою поштою. Звукова книжка (899 грн) — щільна складана листівка з вбудованим динаміком: мама, бабуся чи кохана відкриває її, натискає кнопку Play прямо на папері — і пісня звучить наживо без телефона. Класична паперова з QR (249 грн) — преміальна картка формату A6, де QR-код відкриває святкову анімовану сторінку з піснею та текстом.",
  },
  {
    question: "Чи встигне листівка приїхати до 8 березня?",
    answer:
      "Створення пісні й макета в студії займає 3–5 хвилин одразу після оформлення замовлення. Далі ми оперативно друкуємо листівку і відправляємо «Новою поштою» (зазвичай 1–2 дні по Україні). Щоб гарантовано встигнути до свята без черг на пошті, краще оформити замовлення за 2–3 дні до 8 березня.",
  },
  {
    question: "Я не вмію писати вірші — чи вийде справді гарно й щиро?",
    answer:
      "Звісно! Тобі не потрібно римувати жодного рядка. У студії Листосик ставить 2–3 прості запитання про маму, кохану, бабусю чи подругу — і сам складає нешаблонний, живий текст, який ти легко підправиш під себе.",
  },
  {
    question: "Чи можна додати власне фото на обкладинку листівки?",
    answer:
      "Так! Ти можеш завантажити ваше спільне фото або згенерувати весняну ілюстрацію під настрій пісні — усе це вже входить у вартість без жодних доплат.",
  },
  {
    question: "Що робити, якщо перший варіант пісні не сподобається?",
    answer:
      "Ти отримаєш кілька варіантів звучання і зможеш безкоштовно змінювати стиль (ніжна балада, акустика, поп, джаз) або голос (чоловічий чи жіночий), поки пісня не викличе мурашки. А якщо раптом не підійде — діє 100% гарантія повернення коштів.",
  },
  {
    question: "Чи можна замовити одразу кілька листівок — наприклад, мамі й коханій?",
    answer:
      "Так! Багато хто замовляє Звукову книжку (899 грн) для мами чи бабусі та QR-листівку (249 грн) до букета коханій, сестрі або колезі. Після першого замовлення ти отримаєш приємний промокод на наступну листівку.",
  },
];

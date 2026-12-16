# Аналітика проекту (PostHog)

## Огляд

Проект використовує PostHog для відстеження поведінки користувачів та аналізу воронок конверсії.

## Конфігурація

**Файл:** `src/providers/PostHogProvider.tsx`

- Хост: `https://us.i.posthog.com`
- Автоматичний pageview вимкнено (ручний трекінг для SPA)
- API ключ налаштовано в провайдері

## Відстежувані події

### Головна сторінка (воронка замовлень)

| Подія | Опис | Параметри |
|-------|------|-----------|
| `$pageview` | Перегляд сторінки | `$current_url` |
| `order_dialog_opened` | Відкриття діалогу замовлення | `source`, `button_label` |
| `order_submitted` | Успішне оформлення замовлення | `price`, `has_promo`, `contact_type` |
| `home_video_case_opened` | Відкриття вертикального відеокейсу на головній | `case_id`, `format` |

**Значення `source`:**
- `home-header` / `home-mobile-menu` — шапка та мобільне меню головної сторінки
- `home-hero-sound` / `home-hero-qr` — перший екран головної сторінки (залежно від обраного формату)
- `home-example-sound-<id>` / `home-example-qr-<id>` — блок прикладів пісень на головній
- `home-video-sound-<id>` / `home-video-qr-<id>` — кнопка замовлення всередині відеокейсу на головній
- `homepage-product-sound` / `homepage-product-qr` — картки форматів на головній сторінці
- `home-final-sound` / `home-final-qr` — фінальний CTA головної сторінки
- `home-sticky-bar` — фіксована мобільна кнопка замовлення на головній
- `hero` — головний екран (інші сторінки)
- `pricing` — секція з ціною
- `mascot` — секція з маскотом
- `guarantee` — секція гарантії
- `final_cta` — фінальний заклик до дії
- `footer` — футер
- `header` — шапка сайту
- `examples` — секція прикладів
- `welcome_tutorial` — туторіал в студії
- `studio_no_token` — студія без токена
- `new-year-header` — шапка новорічного лендингу (`/new-year`, `/povody/novyi-rik`)
- `new-year-hero-sound` / `new-year-hero-qr` — перший екран новорічного лендингу (залежно від обраного формату)
- `new-year-video-sound-<id>` / `new-year-video-qr-<id>` — кнопка замовлення всередині відео-кейсу
- `new-year-recipient-sound-<id>` / `new-year-recipient-qr-<id>` — блок вибору отримувача
- `new-year-format-sound` / `new-year-format-qr` — картки форматів на новорічному лендингу
- `new-year-delivery-banner` — блок термінів доставки до свят
- `new-year-final-sound` / `new-year-final-qr` — фінальний CTA новорічного лендингу
- `new-year-sticky-bar` — фіксована мобільна кнопка замовлення
- `valentine-header` / `valentine-mobile-menu` — шапка та мобільне меню сторінки 14 лютого (`/valentine`, `/povody/den-svyatoho-valentyna`)
- `valentine-hero-sound` / `valentine-hero-qr` — перший екран сторінки 14 лютого (залежно від обраного формату)
- `valentine-video-sound-<id>` / `valentine-video-qr-<id>` — кнопка замовлення всередині відеокейсу на сторінці 14 лютого
- `valentine-recipient-sound-<id>` / `valentine-recipient-qr-<id>` — блок вибору історії на сторінці 14 лютого
- `valentine-format-sound` / `valentine-format-qr` — картки форматів на сторінці 14 лютого
- `valentine-delivery-banner` — блок термінів доставки до 14 лютого
- `valentine-final-sound` / `valentine-final-qr` — фінальний CTA сторінки 14 лютого
- `valentine-sticky-bar` — фіксована мобільна кнопка замовлення на сторінці 14 лютого
- `march8-header` / `march8-mobile-menu` — шапка та мобільне меню сторінки 8 березня (`/march-8`, `/povody/8-bereznya`)
- `march8-hero-sound` / `march8-hero-qr` — перший екран сторінки 8 березня (залежно від обраного формату)
- `march8-video-sound-<id>` / `march8-video-qr-<id>` — кнопка замовлення всередині відеокейсу на сторінці 8 березня
- `march8-recipient-sound-<id>` / `march8-recipient-qr-<id>` — блок вибору отримувача на сторінці 8 березня
- `march8-format-sound` / `march8-format-qr` — картки форматів на сторінці 8 березня
- `march8-delivery-banner` — блок термінів доставки до 8 березня
- `march8-final-sound` / `march8-final-qr` — фінальний CTA сторінки 8 березня
- `march8-sticky-bar` — фіксована мобільна кнопка замовлення на сторінці 8 березня

### Тематичні лендинги (`/new-year`, `/valentine`, `/march-8`)

| Подія | Опис | Параметри |
|-------|------|-----------|
| `occasion_view` | Перегляд тематичної сторінки | `slug`, `variant` |
| `new_year_video_case_opened` | Відкриття вертикального відео-кейсу у плеєрі (`/new-year`) | `case_id`, `category`, `format` |
| `valentine_video_case_opened` | Відкриття вертикального відео-кейсу у плеєрі (`/valentine`) | `case_id`, `category`, `format` |
| `march8_video_case_opened` | Відкриття вертикального відео-кейсу у плеєрі (`/march-8`) | `case_id`, `category`, `format` |

### Студія (воронка створення)

| Подія | Опис | Параметри |
|-------|------|-----------|
| `studio_started` | Початок роботи в студії | `order_id` |
| `lyrics_confirmed` | Підтвердження тексту пісні | — |
| `music_generated` | Вибір музичного варіанту | `variant_id`, `style`, `generation_attempt` |
| `postcard_completed` | Завершення дизайну листівки | `front_mode`, `front_style`, `has_frame` |

## Воронки в PostHog

### 1. Воронка замовлень
```
$pageview → order_dialog_opened → order_submitted
```

### 2. Воронка студії
```
studio_started → lyrics_confirmed → music_generated → postcard_completed
```

## Файли з трекінгом

| Файл | Події |
|------|-------|
| `src/providers/PostHogProvider.tsx` | Ініціалізація, `$pageview` |
| `src/components/order/OrderDialogContext.tsx` | `order_dialog_opened` |
| `src/components/order/OrderDialog.tsx` | `order_submitted` |
| `src/components/studio/WelcomeTutorial.tsx` | `studio_started` |
| `src/pages/Studio.tsx` | `lyrics_confirmed` |
| `src/components/studio/MusicGeneration.tsx` | `music_generated` |
| `src/components/studio/PostcardDesign.tsx` | `postcard_completed` |

## Як додати нову подію

```tsx
import { posthog } from '@/providers/PostHogProvider';

// Базова подія
posthog.capture('event_name');

// Подія з параметрами
posthog.capture('event_name', {
  param1: 'value1',
  param2: 123
});
```

## Доступ до PostHog

Для доступу до дашборду PostHog зверніться до адміністратора проекту.

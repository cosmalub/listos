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

### Новорічний лендинг (`/new-year`, `/povody/novyi-rik`)

| Подія | Опис | Параметри |
|-------|------|-----------|
| `occasion_view` | Перегляд тематичної сторінки | `slug`, `variant` |
| `new_year_video_case_opened` | Відкриття вертикального відео-кейсу у плеєрі | `case_id`, `category`, `format` |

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

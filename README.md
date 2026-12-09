# Prestige Time

Навчальний UX/UI-кейс: вітрина лімітованої колекції годинників вигаданого бренду.
Форма консультації демонстраційна: дані нікуди не надсилаються. Зображення створені за допомогою ШІ.

Порядок робіт і статуси: `PROJECT_PLAN.md`. Дизайн-рішення: `docs/`.

## Запуск

Потрібен Node.js 26.

```powershell
npm ci
```

```powershell
npm run dev
```

Сайт відкриється на `http://localhost:4321`.

Локальний каталог станів компонентів (лише з `npm run dev`, у збірку не входить):
`http://localhost:4321/catalog` (UA) і `http://localhost:4321/catalog/en` (EN).

| Команда | Що робить |
|---|---|
| `npm run build` | перевіряє переклади й токени, збирає сайт у `dist/` |
| `npm run preview` | показує зібраний сайт |
| `npm run check` | лише перевірки |
| `npm run build:seo-test` | тестове збирання з умовним доменом у `dist-test/` (не публікувати; перевірки перед ним не запускаються) |
| `npm run images` | робить вебверсії фото з `assets/corrected/` у `public/images/` |

Astro запускаємо тільки через ці команди: так його телеметрія вимкнена.

Живий сайт: https://prestige-time.vercel.app (Vercel, автоматичний деплой із гілки `main`).
Адреса сайту для пошукових тегів і `sitemap.xml` задається змінною середовища `SITE_URL` (у Vercel задано `https://prestige-time.vercel.app`; без неї canonical, `hreflang`, Open Graph і `sitemap.xml` не створюються).

## Де що редагувати

| Що | Файл |
|---|---|
| Тексти | `src/i18n/uk.json`, `src/i18n/en.json` (спершу `docs/05-texts-*.md`) |
| Кольори, відступи, рух | `src/styles/tokens.css` (спершу `docs/04-tokens.md`) |
| Шрифтова шкала | `src/styles/typography.css` |
| Дані моделей | `src/data/models.json` |
| Фото | замінити джерело й виконати `npm run images` |

Оригінали фото (`creativity/`, `assets/`) не входять у репозиторій: зберігайте їхню копію окремо.
`src/data/images.json` і `public/images/` створює скрипт, вручну їх не редагуємо.

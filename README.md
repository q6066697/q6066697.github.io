# Alex K. — лендинг промпт-инженера

Двуязычный (RU/EN) статический лендинг на Astro. Деплой — GitHub Pages.
Сайт: **https://q6066697.github.io/**

## Локальный запуск

```bash
npm install
npm run dev       # http://localhost:4321  (RU)  и  /en/  (EN)
npm run build     # сборка в ./dist
npm run preview   # предпросмотр собранной версии
```

## Структура

```
src/
├─ pages/                # / (RU) и /en/ (EN)
├─ layouts/Base.astro    # мета, OG, hreflang, шрифты, JSON-LD
├─ components/           # Nav, Hero, Services, Cases, Stack, Pricing, About, FAQ, CTASection, Footer, LangSwitch
├─ content/cases/        # 6 кейсов в Markdown (3 RU + 3 EN), валидация через Zod
├─ content/config.ts     # схема коллекции cases
├─ i18n/                 # ru.json + en.json + t() хелпер
├─ config/links.ts       # контактные ссылки
└─ styles/global.css     # CSS-переменные, тёмная тема, градиенты
```

## Что можно поправить под себя

- `src/config/links.ts` — контакты. **email** сейчас плейсхолдер `hello@n8nmind.site` — заменить на реальный или удалить. **Calendly** ведёт в Telegram (аккаунта Calendly нет).
- `src/i18n/ru.json` и `en.json` — все тексты: услуги, цены, FAQ, about.
- `src/content/cases/*.md` — кейсы (frontmatter валидируется Zod).
- `src/components/About.astro` — вместо инициалов «AK» можно поставить реальное фото.

## Деплой на GitHub Pages

1. Репозиторий должен называться **`q6066697.github.io`** (user site).
2. Settings → Pages → Source: **GitHub Actions**.
3. `git push` в ветку `main` — workflow `.github/workflows/deploy.yml` соберёт и опубликует сайт.
4. Сайт появится на https://q6066697.github.io/

## Команды git для первой публикации

```bash
git init
git add .
git commit -m "Initial landing"
git branch -M main
git remote add origin https://github.com/q6066697/q6066697.github.io.git
git push -u origin main
```

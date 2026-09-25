# Cargent — сайт

Next.js 16 (App Router) + Tailwind CSS v4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # продакшен-сборка
```

## Деплой на Vercel

1. vercel.com → **Add New… → Project** → импортировать репозиторий `qqltw/cargent`.
2. Framework определится сам (Next.js), настройки сборки менять не нужно.
3. **Environment Variables** — добавить (см. `.env.example`):
   - `TELEGRAM_BOT_TOKEN` — токен бота от @BotFather;
   - `TELEGRAM_CHAT_ID` — ID чата или группы, куда слать заявки (бот должен быть добавлен в этот чат).
4. **Deploy**. Каждый следующий пуш в ветку пересобирает сайт автоматически.

Без Telegram-переменных сайт работает, но формы заявок вернут ошибку «не получилось отправить».
Функции запускаются во Франкфурте (`vercel.json` → `fra1`) — ближайший к России регион.

## Где что лежит

- `app/page.tsx` — главная, порядок блоков
- `app/demo` — страница демо-доступа (email → имя, фамилия, телефон → Telegram)
- `app/api/demo`, `app/api/lead` — приём заявок
- `components/` — блоки страницы, `components/Footer.tsx` — футер
- `public/product/platform.png` — скриншот платформы для hero (2880×1800)
- `public/partners/*.png` — логотипы партнёров и интеграций

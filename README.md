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
3. **Environment Variables** — добавить (полный список в `.env.example`):
   - `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — заявки в Telegram;
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_REVALIDATE_SECRET` — админка;
   - `NEXT_PUBLIC_YM_ID` — Яндекс.Метрика.
4. **Deploy**. Каждый следующий пуш в ветку пересобирает сайт автоматически.
   После изменения переменных окружения нужен Redeploy.

Без Telegram-переменных сайт работает, но формы заявок вернут ошибку «не получилось отправить».
Функции запускаются во Франкфурте (`vercel.json` → `fra1`) — ближайший к России регион.

## Заявки в Telegram

1. В Telegram написать @BotFather → `/newbot` → получить токен → `TELEGRAM_BOT_TOKEN`.
2. Добавить бота в чат или группу, куда должны приходить заявки, и написать в чат любое сообщение.
3. Открыть `https://api.telegram.org/bot<токен>/getUpdates` и взять `chat.id` → `TELEGRAM_CHAT_ID`
   (у групп он начинается с минуса).

## Админка (Sanity)

Админка открывается по адресу `/studio`. В ней: блог, кейсы, логотипы клиентов, партнёры, интеграции.
Пока в разделе пусто, на сайте показывается встроенный контент.

1. Зарегистрироваться на sanity.io → **Create project** → dataset `production`.
2. Project ID из sanity.io/manage → `NEXT_PUBLIC_SANITY_PROJECT_ID`.
3. sanity.io/manage → проект → **API → CORS origins** → добавить домен сайта (например `https://cargent.vercel.app`)
   с галочкой **Allow credentials**. Без этого вход в `/studio` не заработает.
4. **Members** — пригласить тех, кто будет редактировать контент.
5. Сайт обновляется сам раз в минуту. Чтобы изменения появлялись сразу:
   **API → Webhooks → Create** — URL `https://<домен>/api/revalidate`, Trigger on: Create/Update/Delete,
   Projection `{_type}`, Secret — любая длинная строка, её же записать в `SANITY_REVALIDATE_SECRET`.

## Статистика (Яндекс.Метрика)

1. metrika.yandex.ru → **Добавить счётчик** → адрес сайта, включить Вебвизор.
2. Номер счётчика → `NEXT_PUBLIC_YM_ID`, затем Redeploy.
3. **Цели** → «JavaScript-событие» с идентификаторами:
   - `demo_email` — ввёл email на странице демо;
   - `demo_submit` — отправил заявку на демо;
   - `lead_submit` — отправил форму внизу главной.

В Метрике видно: сколько посетителей, откуда пришли (поиск, реклама, соцсети, ссылки),
по каким страницам ходили, записи визитов (Вебвизор) и конверсию в заявки.

## Юридические документы

Тексты — страницы `app/privacy`, `app/offer`, `app/consent`, `app/cookies` (`/terms` перенаправляет на `/offer`). Места, которые нужно заполнить,
отмечены компонентом `<Fill>` и подсвечены на странице.
После правки текста обновите дату редакции в файле страницы и пересоберите PDF:

```bash
npm run build && npm start          # в одном окне
node scripts/legal-pdf.mjs          # во втором — PDF появятся в public/docs
```

## Где что лежит

- `app/page.tsx` — главная, порядок блоков
- `app/demo` — страница демо-доступа (email → имя, фамилия, телефон → Telegram)
- `app/api/demo`, `app/api/lead` — приём заявок
- `components/` — блоки страницы, `components/Footer.tsx` — футер
- `sanity/schemaTypes` — поля админки, `lib/content.ts` — загрузка контента и встроенные данные
- `app/blog` — блог, `app/studio` — админка
- `public/product/platform.png` — скриншот платформы для hero (2880×1800)
- `public/partners/*.png` — логотипы партнёров и интеграций

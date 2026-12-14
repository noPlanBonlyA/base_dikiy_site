# Base.Dikiy

Сайт цветочной мастерской Base.Dikiy (Москва, Преображенка). Next.js + TypeScript + Tailwind CSS.

## Запуск

```bash
npm install
cp .env.example .env.local   # и заполни значения
npm run dev                  # http://localhost:3000
```

## Заявки в Telegram

Форма на главной отправляет заявку в `/api/order`, а оттуда бот пишет её в ваш чат.

1. Создай бота у [@BotFather](https://t.me/BotFather) и скопируй токен в `TELEGRAM_BOT_TOKEN`.
2. Напиши боту любое сообщение (или добавь его в общий чат братьев и напиши там).
3. Открой `https://api.telegram.org/bot<ТОКЕН>/getUpdates` и возьми `chat.id` — это `TELEGRAM_CHAT_ID` (у групп он с минусом).
4. На Vercel добавь обе переменные в Settings → Environment Variables.

Локально без этих переменных заявки не уходят, а печатаются в консоль `npm run dev`.

## Где что править

- `content/site.ts` — адрес, телефон, часы, почта, реквизиты, Telegram, меню. Заглушки вида `[АДРЕС]` замени на настоящие данные.
- `app/globals.css` — цвета, шрифты и другие токены дизайна (акцент — `--bd-accent`).
- `public/photos/` — фотографии.
- `design-pack/` — бриф, дизайн-система и макеты.

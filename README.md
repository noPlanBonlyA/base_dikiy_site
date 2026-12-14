# Base.Dikiy

Сайт цветочной мастерской Base.Dikiy (Москва, Преображенка). Next.js + TypeScript + Tailwind CSS.

## Запуск

```bash
npm install
cp .env.example .env.local   # и заполни значения
npm run dev                  # http://localhost:3000
```

## Где что править

- `content/site.ts` — адрес, телефон, часы, почта, реквизиты, Telegram, меню. Заглушки вида `[АДРЕС]` замени на настоящие данные.
- `app/globals.css` — цвета, шрифты и другие токены дизайна (акцент — `--bd-accent`).
- `public/photos/` — фотографии.
- `design-pack/` — бриф, дизайн-система и макеты.

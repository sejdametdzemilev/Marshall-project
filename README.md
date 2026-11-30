# Marshall Amplification — Учебный проект на Node.js

Веб-приложение о компании **Marshall Amplification**, выполненное по учебному пособию (пункты `4.1`–`10.8`, 29 веток) на стеке **Node.js + Express + EJS + MongoDB + Mongoose + Bootstrap 5**.

## Структура веток

- `main` — стартовый проект (4.1) с финальным слиянием `mr_10_8`
- `mr_4_2` ... `mr_4_4` — маршрутизаторы, шаблон `item.ejs`, `ejs-locals` и `layout/page.ejs`
- `mr_5_1` ... `mr_5_2` — подключение Bootstrap 5 и навигационное меню
- `mr_6_1` ... `mr_6_3` — драйвер `mongodb`, `data.js`, посев `createDB.js`
- `mr_7_1` ... `mr_7_3` — `mongoose`, схема и модель `Item` (`models/item.js`)
- `mr_8_1` ... `mr_8_4` — подключение БД в `app.js`, роутер `/items/:nick`, загрузка данных из MongoDB
- `mr_9_1` ... `mr_9_5` — `express-session`, cookie, `connect-mongo`, счетчик посещений, глобальное меню `nav` (`createMenu.js`)
- `mr_10_1` ... `mr_10_8` — страница `/logreg`, модель `User`, проверка пароля, `createUser.js`, обработка ошибок, `/logout`, защита маршрутов (`checkAuth.js`)

## Запуск проекта

1. Установите зависимости:
   ```bash
   npm install
   ```
2. Запустите MongoDB (`mongodb://127.0.0.1:27017`) и заполните базу данных `marshall2024`:
   ```bash
   node createDB.js
   ```
3. Запустите сервер:
   ```bash
   npm start
   ```
4. Откройте `http://localhost:3000` в браузере.

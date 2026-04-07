# 🐝 bee-net — Домашний интернет Билайн

Сайт-визитка для подключения домашнего интернета Билайн в Москве и МО.
React + Vite, деплой на Vercel, данные хранятся в localStorage.

---

## Быстрый старт локально

```bash
# 1. Установить зависимости
npm install

# 2. Создать файл окружения
cp .env.example .env
# Заполните токены в .env (см. ниже)

# 3. Запустить dev-сервер
npm run dev
# → http://localhost:5173
```

---

## Деплой на Vercel (5 минут)

### Шаг 1 — Загрузить на GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/ВАШ_АККАУНТ/bee-net.git
git push -u origin main
```

### Шаг 2 — Подключить Vercel
1. Зайти на [vercel.com](https://vercel.com) → Sign up (бесплатно)
2. **Add New Project** → импортировать репозиторий `bee-net`
3. Framework: **Vite** (определится автоматически)
4. Нажать **Deploy** — сайт будет на `bee-net-xxx.vercel.app`

### Шаг 3 — Добавить переменные окружения в Vercel
В панели проекта: **Settings → Environment Variables**

| Переменная | Значение |
|---|---|
| `VITE_DADATA_TOKEN` | Ваш токен Dadata |
| `VITE_APPS_SCRIPT_URL` | URL Apps Script (см. ниже) |

После добавления переменных — **Redeploy**.

### Шаг 4 — Подключить домен bee-net.ru
1. Vercel → проект → **Settings → Domains**
2. Добавить `bee-net.ru`
3. В DNS-панели вашего регистратора добавить записи:
   ```
   A     @    76.76.21.21
   CNAME www  cname.vercel-dns.com
   ```
4. Подождать ~10 минут — HTTPS включится автоматически

---

## Подключение Google Sheets (приём заявок)

### Шаг 1 — Создать таблицу
1. Открыть [Google Sheets](https://sheets.google.com)
2. Создать новую таблицу, назвать **«Сайт Билайн»**
3. В первой строке добавить заголовки:
   ```
   Дата | Город | Улица | Квартира | Телефон | Тариф | Источник
   ```

### Шаг 2 — Создать Apps Script
1. В таблице: **Расширения → Apps Script**
2. Удалить всё и вставить:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const d = e.parameter;
  sheet.appendRow([
    d.timestamp,
    d.city,
    d.street,
    d.apt,
    d.phone,
    d.tariff,
    d.source
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ result: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Нажать **Сохранить** (Ctrl+S)
4. **Развернуть → Новое развёртывание**
   - Тип: **Веб-приложение**
   - Выполнять как: **Я (ваш аккаунт)**
   - Доступ: **Все**
5. Скопировать URL вида `https://script.google.com/macros/s/ABC.../exec`
6. Вставить в `.env` как `VITE_APPS_SCRIPT_URL=...`

---

## Получение токена Dadata (подсказки адреса)

1. Зарегистрироваться на [dadata.ru](https://dadata.ru) (бесплатно)
2. **Настройки → API-ключи → Токен для подсказок**
3. Скопировать токен → вставить в `.env` как `VITE_DADATA_TOKEN=...`

Бесплатный план: **10 000 запросов/день** — более чем достаточно.

---

## Админ-панель

- Открыть: кнопка **⚙️ Управление** (правый нижний угол) или **Ctrl+Shift+A**
- Пароль по умолчанию: `admin2024`
- Меняется в панели: вкладка **🔑 Пароль**

Что можно редактировать:
- Контакты, телефоны, Telegram
- Текст главного экрана
- Все тарифы: цена, промо-цена, условия
- Пароль администратора

---

## Структура проекта

```
bee-net/
├── index.html              # Точка входа + SEO мета-теги
├── vite.config.js
├── vercel.json             # SPA routing для Vercel
├── .env.example            # Шаблон переменных окружения
└── src/
    ├── main.jsx            # ReactDOM.createRoot
    ├── App.jsx             # Корневой компонент
    ├── data/
    │   └── defaults.js     # Все тарифы и контент (редактируется через Admin)
    ├── hooks/
    │   ├── useData.js      # localStorage: загрузка/сохранение данных
    │   └── useDadata.js    # Dadata API: подсказки адресов
    ├── styles/
    │   └── global.css      # Глобальные стили, CSS-переменные
    └── components/
        ├── Nav.jsx / .module.css
        ├── Hero.jsx / .module.css
        ├── Why.jsx / .module.css
        ├── Tariffs.jsx / .module.css
        ├── AddressInput.jsx        # Поле с подсказками Dadata
        ├── CheckSection.jsx / .module.css
        ├── Contact.jsx / .module.css
        └── AdminPanel.jsx          # Login + Panel
```

# 🐝 bee-net — Домашний интернет Билайн

React + Vite · Vercel · Dadata · Google Sheets

---

## Быстрый старт локально

```bash
npm install
cp .env.example .env   # заполните DADATA_TOKEN и APPS_SCRIPT_URL
npm run dev            # → http://localhost:5173
```

> **Важно:** для локального тестирования API-функций установите Vercel CLI:
> ```bash
> npm i -g vercel
> vercel dev   # вместо npm run dev — запускает и фронт, и /api/*
> ```

---

## Деплой на Vercel (первый раз)

### 1. Загрузить на GitHub
```bash
git init
git add .
git commit -m "initial commit"
# Создайте репозиторий на github.com, затем:
git remote add origin https://github.com/ВАШ_НИК/bee-net.git
git push -u origin main
```

### 2. Подключить к Vercel
1. [vercel.com](https://vercel.com) → **Add New Project**
2. Выбрать репозиторий `bee-net`
3. Framework: **Vite** (определится автоматически)
4. **Deploy** → сайт появится на `bee-net-xxx.vercel.app`

### 3. Добавить переменные окружения
Vercel → проект → **Settings → Environment Variables**

| Имя | Значение | Окружение |
|-----|----------|-----------|
| `DADATA_TOKEN` | токен с dadata.ru | Production, Preview |
| `APPS_SCRIPT_URL` | URL Apps Script | Production, Preview |

После добавления — **Deployments → последний деплой → Redeploy**.

### 4. Подключить домен bee-net.ru
1. Vercel → проект → **Settings → Domains** → Add → `bee-net.ru`
2. В панели DNS вашего регистратора:
   ```
   A     @    76.76.21.21
   CNAME www  cname.vercel-dns.com
   ```
3. ~10 минут → HTTPS включится автоматически

---

## 🔄 Как обновить сайт после изменений

Любое изменение кода → Vercel автоматически пересобирает сайт:

```bash
# 1. Внесите изменения в файлы

# 2. Закоммитьте
git add .
git commit -m "описание изменений"

# 3. Запушьте — Vercel сам обнаружит и задеплоит (~1 минута)
git push
```

Vercel следит за веткой `main`. Каждый `git push` = новый деплой.

**Посмотреть статус деплоя:** vercel.com → проект → вкладка **Deployments**

---

## Подключение Google Sheets

### Шаг 1 — Создать таблицу
1. [sheets.google.com](https://sheets.google.com) → создать таблицу
2. Назвать: **«Сайт Билайн»**
3. Первая строка заполнится автоматически скриптом

### Шаг 2 — Apps Script
1. В таблице: **Расширения → Apps Script**
2. Удалить всё → вставить содержимое файла `google-apps-script.js`
3. **Сохранить** (Ctrl+S)
4. **Развернуть → Новое развёртывание**
   - Тип: **Веб-приложение**
   - Выполнять как: **Я**
   - Доступ: **Все**
5. Скопировать URL (`https://script.google.com/macros/s/.../exec`)

### Шаг 3 — Добавить URL в Vercel
Vercel → Settings → Environment Variables → `APPS_SCRIPT_URL` = скопированный URL → **Save** → **Redeploy**

### Проверка
Откройте URL скрипта в браузере — должен вернуть:
```json
{"status":"ok","message":"bee-net script is running"}
```

---

## Dadata (подсказки адреса)

1. [dadata.ru](https://dadata.ru) → зарегистрироваться (бесплатно)
2. **Настройки → API-ключи → Токен для подсказок**
3. Vercel → Environment Variables → `DADATA_TOKEN` = токен → Redeploy

**Бесплатный план:** 10 000 запросов/день.

Запросы идут через серверную функцию `/api/dadata` — токен не виден в браузере.

---

## Админ-панель

| | |
|---|---|
| Открыть | Кнопка ⚙️ (правый нижний угол) или `Ctrl+Shift+A` |
| Пароль по умолчанию | `admin2024` |
| Что редактируется | Контакты, заголовок, все тарифы, пароль |
| Где хранится | `localStorage` браузера |

---

## Структура проекта

```
bee-net/
├── api/
│   ├── dadata.js          ← прокси к Dadata (обходит CORS)
│   └── submit.js          ← прокси к Google Sheets
├── index.html             ← SEO, мета-теги
├── vite.config.js
├── vercel.json            ← SPA routing
├── .env.example
├── google-apps-script.js  ← скрипт для Google Таблицы
└── src/
    ├── App.jsx
    ├── data/defaults.js   ← все тарифы и контент
    ├── hooks/
    │   ├── useData.js     ← localStorage
    │   └── useDadata.js   ← вызов /api/dadata
    ├── styles/global.css
    └── components/
        ├── Nav, Hero, Why, Tariffs, Contact
        ├── AddressInput.jsx   ← поле улицы с Dadata
        ├── PhoneInput.jsx     ← маска +7 (999) 999-99-99
        ├── CheckSection.jsx   ← форма заявки
        └── AdminPanel.jsx
```

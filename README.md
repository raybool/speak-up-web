# SpeakUp! — Онлайн-школа английского языка

Одностраничный лендинг для онлайн-школы английского языка с записью на пробный урок и автоматической отправкой заявок в n8n.

## Технологии

- **React** + **Next.js** (App Router)
- **TypeScript**
- **SCSS модули** для стилей
- Адаптивная вёрстка (мобильный → планшет → десктоп)

## Быстрый старт

### 1. Установка зависимостей

```bash
npm install
```

### 2. Настройка переменных окружения

Создайте файл `.env.local` в корне проекта:

```env
N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/speakup-lead
```

Замените `https://your-n8n-instance.com/webhook/speakup-lead` на реальный URL вашего n8n webhook.

### 3. Запуск проекта

```bash
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## Интеграция с n8n

Проект настроен на автоматическую отправку заявок в n8n через API роут `/api/lead`.

### Формат данных

API роут принимает POST-запросы с JSON-телом:

```json
{
  "name": "Иван Иванов",
  "email": "ivan@example.com",
  "telegram": "@ivanov",
  "level": "B1",
  "message": "Хочу улучшить разговорный английский"
}
```

В n8n отправляются те же данные плюс поле `createdAt` (ISO-дата).

### Настройка n8n workflow

1. Создайте webhook в n8n
2. Добавьте ноды для:
   - Сохранения в Google Sheets
   - Отправки уведомления в Telegram
3. Скопируйте URL webhook в `.env.local`

## Структура проекта

```
src/
├── app/
│   ├── api/
│   │   └── lead/
│   │       └── route.ts          # API роут для отправки заявок
│   ├── layout.tsx                 # Корневой layout
│   └── page.tsx                   # Главная страница
├── components/                    # Компоненты React
│   ├── Header.tsx                 # Шапка сайта
│   ├── Hero.tsx                   # Главный блок
│   ├── TargetAudience.tsx         # Секция "Кому подойдёт"
│   ├── Format.tsx                 # Формат обучения
│   ├── Teachers.tsx               # Преподаватели
│   ├── Reviews.tsx                # Отзывы
│   ├── Pricing.tsx                # Тарифы
│   ├── Automation.tsx             # Блок автоматизации
│   ├── FormSection.tsx            # Секция с формой
│   ├── LeadForm.tsx               # Форма заявки
│   └── Footer.tsx                 # Подвал
└── styles/
    ├── variables.scss             # SCSS переменные
    └── globals.scss               # Глобальные стили
```

## Сборка для продакшена

```bash
npm run build
npm start
```

## Особенности

- ✅ Полная валидация формы на фронтенде
- ✅ Автоматическая отправка заявок в n8n
- ✅ Адаптивный дизайн для всех устройств
- ✅ Плавная прокрутка по якорям
- ✅ Анимации появления элементов
- ✅ Toast-уведомления об успехе/ошибке
- ✅ TypeScript для типобезопасности

## Лицензия

MIT

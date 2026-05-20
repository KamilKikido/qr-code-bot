# QR Code Generator Bot 🎯

Telegram бот для генерации QR кодов. Простой, быстрый и полезный!

## Возможности

✅ **Текст в QR** — любой текст превращается в QR код
✅ **Ссылки** — сохраняй ссылки в QR формате
✅ **WiFi коды** — поделись WiFi сетью через QR
✅ **Контакты** — QR с номером, email, контактной информацией
✅ **Email** — QR для отправки письма
✅ **Звонки** — QR для звонка по номеру
✅ **SMS** — QR с предзаполненным SMS

## Команды

```
/start           — начать, показать справку
/help            — полная справка
/qr текст        — генерировать QR из текста
/qr_url ссылка   — QR для ссылки
/qr_wifi SSID пароль    — QR для WiFi сети
/qr_email email@mail.com — QR для email
/qr_phone +79999999999   — QR для звонка
/qr_sms +79999999999 текст — QR для SMS
/qr_vcard Имя +79999999999 — QR контакт
```

Также можешь просто отправить текст и бот автоматически создаст QR код!

## Быстрый старт

### 1. Создать Telegram бота

1. Открой Telegram
2. Найди @BotFather
3. Напиши `/newbot`
4. Следуй инструкциям
5. Получишь TOKEN вида: `123456789:ABCdefGHIjklmnoPQRstuvWXYZ`

### 2. Установить зависимости

```bash
npm install
```

### 3. Настроить .env

```bash
cp .env.example .env
# Отредактируй .env и вставь BOT_TOKEN
```

### 4. Запустить локально

```bash
npm start
```

Должна увидеть: `🚀 QR Code Bot запущен!`

### 5. Деплой на Heroku (бесплатно)

```bash
# Установи Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Залогинься
heroku login

# Создай приложение
heroku create your-app-name

# Установи переменную окружения
heroku config:set BOT_TOKEN=your_token_here

# Залей код
git push heroku main

# Бот будет работать 24/7
```

## Структура проекта

```
qr-bot/
├── src/
│   └── index.js      ← Весь код бота
├── temp/             ← Временные QR файлы
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

## Примеры использования

### Текст
```
Ты: /qr Hello World
Бот: [отправляет QR код]
```

### Ссылка
```
Ты: /qr_url https://github.com
Бот: [QR код с ссылкой]
```

### WiFi
```
Ты: /qr_wifi MyNetwork MyPassword123
Бот: [QR который подключит к WiFi]
```

### Контакт
```
Ты: /qr_vcard Kamil +79999999999
Бот: [QR с контактом]
```

### Просто текст (автоматический QR)
```
Ты: Привет мир!
Бот: [автоматически создаст QR]
```

## Развёртывание

### Вариант 1: Heroku (рекомендуется, бесплатно)
Смотри "Деплой на Heroku" выше

### Вариант 2: Replit (бесплатно)
1. Зайти на replit.com
2. Fork this project
3. Добавить BOT_TOKEN в Secrets
4. Run

### Вариант 3: Digital Ocean ($5/месяц)
1. Создать Droplet
2. SSH в машину
3. Установить Node.js
4. Клонировать репо
5. Запустить `npm start`

## Технологии

- Node.js
- Telegram Bot API
- QRCode библиотека
- dotenv для конфигурации

## Файлы

- `src/index.js` — основной код бота (все команды здесь)
- `package.json` — зависимости
- `.env` — переменные окружения (приватно)
- `temp/` — временные QR файлы

## Лицензия

MIT

## Автор

KamilKikido

## Контакты

- Telegram: @negovoriprimnepahan
- GitHub: @KamilKikido

---

Made with ❤️ by Drun AI Assistant

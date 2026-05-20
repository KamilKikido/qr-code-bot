require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

const TOKEN = process.env.BOT_TOKEN;
if (!TOKEN) {
  console.error('❌ BOT_TOKEN не установлен в .env файле!');
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

// Директория для временных файлов
const tempDir = path.join(__dirname, '../temp');
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir);
}

console.log('🚀 QR Code Bot запущен!');

// ============ КОМАНДЫ ============

// /start
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const markup = {
    inline_keyboard: [
      [
        { text: '📖 Справка', callback_data: 'help' },
        { text: '📋 Примеры', callback_data: 'examples' }
      ]
    ]
  };

  bot.sendMessage(chatId, `
🎯 *QR Code Generator*

Привет! Я генерирую QR коды для:
• Текста и ссылок
• WiFi сетей
• Email адресов
• Контактов
• Звонков и SMS

*Команды:*
\`/qr текст\` — QR код из текста
\`/qr_url ссылка\` — QR для ссылки
\`/qr_wifi SSID пароль\` — QR для WiFi
\`/qr_email email@mail.com\` — QR для email
\`/qr_phone +79999999999\` — QR для звонка
\`/qr_vcard Имя +79999999999\` — QR контакт

Или просто отправь мне текст и я создам QR 👇
  `, {
    parse_mode: 'Markdown',
    reply_markup: markup
  });
});

// /help
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, `
📖 *Справка*

*1. Генерировать QR из текста:*
\`/qr hello world\`

*2. QR для ссылки:*
\`/qr_url https://google.com\`

*3. QR для WiFi:*
\`/qr_wifi MyNetworkName MyPassword123\`
⚠️ Пароль должен быть правильным!

*4. QR для email:*
\`/qr_email john@mail.com\`

*5. QR для звонка:*
\`/qr_phone +79999999999\`

*6. QR для контакта (vCard):*
\`/qr_vcard Kamil +79999999999\`

*7. QR для SMS:*
\`/qr_sms +79999999999 Привет!\`

Просто отправь текст и я создам QR автоматически!
  `, { parse_mode: 'Markdown' });
});

// Обработка callback кнопок
bot.on('callback_query', (query) => {
  const chatId = query.message.chat.id;

  if (query.data === 'help') {
    bot.answerCallbackQuery(query.id);
    bot.sendMessage(chatId, `
📖 *Справка по командам*

Используй эти команды для генерации QR:

\`/qr текст\` — текст в QR
\`/qr_url https://...\` — ссылка
\`/qr_wifi SSID пароль\` — WiFi
\`/qr_email email@mail.com\` — Email
\`/qr_phone +79999999999\` — Звонок
\`/qr_vcard Имя Телефон\` — Контакт

Или просто отправь мне текст 👇
    `, { parse_mode: 'Markdown' });
  }

  if (query.data === 'examples') {
    bot.answerCallbackQuery(query.id);
    bot.sendMessage(chatId, `
📋 *Примеры использования*

Текст:
\`/qr Привет мир\`

Ссылка:
\`/qr_url https://github.com/KamilKikido\`

WiFi (замени на свои данные):
\`/qr_wifi MyHome Mypassword123\`

Email:
\`/qr_email test@gmail.com\`

Телефон:
\`/qr_phone +7 999 999 9999\`

Контакт:
\`/qr_vcard Kamil +79999999999\`
    `, { parse_mode: 'Markdown' });
  }
});

// ============ ГЕНЕРАТОРЫ QR ============

async function generateAndSendQR(chatId, text, label = '✅ QR код готов!') {
  try {
    const filename = path.join(tempDir, `qr_${chatId}_${Date.now()}.png`);

    await QRCode.toFile(filename, text, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });

    const stream = fs.createReadStream(filename);
    bot.sendPhoto(chatId, stream, { caption: label });

    // Удаляем файл через 5 секунд
    setTimeout(() => {
      try {
        fs.unlinkSync(filename);
      } catch (err) {
        console.error('Ошибка удаления файла:', err);
      }
    }, 5000);

  } catch (error) {
    console.error('QR генерация ошибка:', error);
    bot.sendMessage(chatId, '❌ Ошибка при генерации QR кода. Попробуй ещё раз.');
  }
}

// /qr текст
bot.onText(/\/qr\s+(.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const text = match[1];
  await generateAndSendQR(chatId, text, '📝 QR из текста');
});

// /qr_url ссылка
bot.onText(/\/qr_url\s+(.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const url = match[1];

  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    bot.sendMessage(chatId, '❌ Ссылка должна начинаться с http:// или https://');
    return;
  }

  await generateAndSendQR(chatId, url, '🔗 QR для ссылки');
});

// /qr_wifi SSID пароль
bot.onText(/\/qr_wifi\s+(\S+)\s+(.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const ssid = match[1];
  const password = match[2];

  const wifiString = `WIFI:T:WPA;S:${ssid};P:${password};;`;
  await generateAndSendQR(chatId, wifiString, '📶 QR для WiFi');
});

// /qr_email email
bot.onText(/\/qr_email\s+(\S+@\S+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const email = match[1];

  const emailString = `mailto:${email}`;
  await generateAndSendQR(chatId, emailString, '📧 QR для Email');
});

// /qr_phone номер
bot.onText(/\/qr_phone\s+(.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const phone = match[1];

  const phoneString = `tel:${phone}`;
  await generateAndSendQR(chatId, phoneString, '☎️ QR для звонка');
});

// /qr_sms номер сообщение
bot.onText(/\/qr_sms\s+(\S+)\s+(.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const phone = match[1];
  const smsText = match[2];

  const smsString = `smsto:${phone}:${smsText}`;
  await generateAndSendQR(chatId, smsString, '💬 QR для SMS');
});

// /qr_vcard Имя Телефон
bot.onText(/\/qr_vcard\s+(.+)\s+(\+?\d+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const name = match[1];
  const phone = match[2];

  const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL:${phone}
END:VCARD`;

  await generateAndSendQR(chatId, vcard, '👤 QR для контакта');
});

// Обработка обычного текста
bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // Пропускаем команды (они обрабатываются выше)
  if (text.startsWith('/')) {
    return;
  }

  // Если это обычный текст - генерируем QR
  await generateAndSendQR(chatId, text, '📝 QR из текста');
});

// ============ ERROR HANDLING ============

bot.on('polling_error', (error) => {
  console.error('Polling error:', error);
});

process.on('SIGINT', () => {
  console.log('\n🛑 Bot остановлен');
  process.exit(0);
});

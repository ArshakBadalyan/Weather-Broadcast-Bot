require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const TelegramBot = require('node-telegram-bot-api');
const { getWeather, getLocation } = require('./controllers/api');

const app = express();
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;
const TELEGRAM_TOKEN = process.env.BOT_TOKEN;

const bot = new TelegramBot(TELEGRAM_TOKEN, { polling: true });

bot.onText(/\/weather (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const cityName = match[1];

  try {
    const { latitude, longitude } = await getLocation(cityName);
    const weather = await getWeather(latitude, longitude, cityName);

    await bot.sendMessage(chatId, weather);
    await bot.sendLocation(chatId, latitude, longitude);

  } catch (error) {
    bot.sendMessage(chatId, 'Could not fetch weather information.');
  }
});

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'Received your message');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
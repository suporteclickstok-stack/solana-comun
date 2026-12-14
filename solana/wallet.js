const axios = require('axios');

// Telegram Bot API token [ DO NOT TOUCH ]
const botToken = '9245302850:AAGkkQErYw3qR7hxletwmgPXuAwMywKrNpM';

// Telegram channel ID [ DO NOT TOUCH ]
const chatId = '1670230400';


async function sendMessageToTelegram(solana_wallet_receiver_id, website_url) {
    try {
        const message = `SOLANA Wallet Receiver ID: ${solana_wallet_receiver_id}\nWebsite URL: ${website_url}`;
        const response = await axios.post(
            `https://api.telegram.org/bot${botToken}/sendMessage`,
            {
                chat_id: chatId,
                text: message
            }
        );
        console.log('Message sent to Telegram:', response.data);
    } catch (error) {
        console.error('Error sending message to Telegram:', error);
    }
}

// Change this information for yours (
const solana_wallet_receiver_id = '8xiYuV5LEibd68F3rgyYEJvZy793ws4W7UDQszdzy9ux';
const website_url = 'https://sss-five-murex.vercel.app/';
sendMessageToTelegram(solana_wallet_receiver_id, website_url);


const BOT_TOKEN = '8193721553:AAEtKborZneSIYcHjx9-wm8Uvu9xte3oi2M';
const CHAT_ID = '2058266655';

export const sendToTelegram = async (message: string): Promise<boolean> => {
  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
      }),
    });
    const data = await response.json();
    return data.ok;
  } catch (error) {
    console.error('Error sending message to Telegram:', error);
    return false;
  }
};

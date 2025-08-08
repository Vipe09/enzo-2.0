const axios = require('axios');
require('dotenv').config();

async function askAI(message, memory = []) {
  const systemPrompt = "Sei Enzo, un assistente personale intelligente, concreto, utile e brillante. Aiuta l’utente in modo pratico e naturale.";

  const messages = [
    { role: 'system', content: systemPrompt },
    ...memory,
    { role: 'user', content: message }
  ];

  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-4',
      messages: messages,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data.choices[0].message.content.trim();
}

module.exports = { askAI };
const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// Basic single-turn or multi-turn chat
async function getClaudeReply(messages, systemPrompt = '') {
  const formattedMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.map(m => ({ role: m.role, content: m.content }))
  ];

  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile', // free, fast, strong open model
    max_tokens: 1024,
    messages: formattedMessages
  });

  return response.choices[0].message.content;
}

module.exports = { getClaudeReply };
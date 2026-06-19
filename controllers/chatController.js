const Conversation = require('../models/Conversation');
const { getClaudeReply } = require('../services/claudeService');

exports.handleChat = async (req, res) => {
  try {
    const { sessionId, message } = req.body;
    if (!sessionId || !message) {
      return res.status(400).json({ error: 'sessionId and message are required' });
    }

    // 1. Find or create the conversation (memory lookup)
    let convo = await Conversation.findOne({ sessionId });
    if (!convo) {
      convo = new Conversation({ sessionId, messages: [] });
    }

    // 2. Add the user's new message
    convo.messages.push({ role: 'user', content: message });

    // 3. Send full history to Claude
    const systemPrompt = 'You are a helpful, friendly assistant. Use the conversation history to stay consistent.';
    const reply = await getClaudeReply(convo.messages, systemPrompt);

    // 4. Save Claude's reply into memory too
    convo.messages.push({ role: 'assistant', content: reply });
    await convo.save();

    res.json({ reply, sessionId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong', details: err.message });
  }
};
const { getClaudeReply } = require('../services/claudeService');

exports.runWorkflow = async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic) return res.status(400).json({ error: 'topic is required' });

    // STEP 1: Brainstorm key points
    const step1 = await getClaudeReply(
      [{ role: 'user', content: `List 5 key points to know about: ${topic}` }],
      'You are a research assistant. Be concise and factual.'
    );

    // STEP 2: Summarize those points
    const step2 = await getClaudeReply(
      [{ role: 'user', content: `Summarize this into 2-3 sentences:\n${step1}` }],
      'You are a summarization assistant.'
    );

    // STEP 3: Generate action items from the summary
    const step3 = await getClaudeReply(
      [{ role: 'user', content: `Based on this summary, give 3 practical action items:\n${step2}` }],
      'You are a productivity assistant.'
    );

    // Return every step so you can see the whole pipeline working
    res.json({
      topic,
      step1_keyPoints: step1,
      step2_summary: step2,
      step3_actionItems: step3
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Workflow failed', details: err.message });
  }
};
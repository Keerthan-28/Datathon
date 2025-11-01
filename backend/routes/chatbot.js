// backend/routes/chatbot.js
import express from 'express';
const router = express.Router();

router.post('/ask', async (req, res) => {
  // simple echo bot + suggestion; replace with real AI if you want
  const { question } = req.body;
  const answer = `You asked: "${question}". (This is a mock reply — integrate an LLM or chatbot service here.)`;
  const suggestions = ['Show my transactions', 'How to improve my score', 'Recommend saving tips'];
  res.json({ answer, suggestions });
});

export default router;

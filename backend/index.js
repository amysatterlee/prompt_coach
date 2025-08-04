require('dotenv').config();
const express = require('express');
const cors = require('cors');
const openAIService = require('./services/openAIService.js');

const app = express();
const PORT = process.env.PORT || 3000;

const openAI = new openAIService();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Prompt Coach API' });
});

app.post('/evaluate', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    const model = 'gpt-4';
    const message = `Please improve this prompt: "${prompt}"`;
    const instructions = `You are a prompt engineering expert. Your job is to analyze the given prompt and improve it to be more effective, clear, and specific. 

Consider these aspects when improving prompts:
- Clarity and specificity
- Context and background information
- Desired output format
- Examples if helpful
- Constraints or requirements
- Tone and style guidance

Provide an improved version that maintains the original intent but makes it more effective. Return only the improved prompt.`;

    const response = await openAI.generateContent(
      model,
      message,
      instructions,
      {max_tokens: 1000, temperature: 0.5}
    );

    const improvedPrompt = response;
    
    res.json({ improvedPrompt });
  } catch (error) {
    console.error('Error evaluating prompt:', error);
    res.status(500).json({ error: 'Failed to evaluate prompt' });
  }
});

app.post('/evaluate-stream', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }
    
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    const model = 'gpt-4';
    const message = `Please improve this prompt: "${prompt}"`;
    const instructions = `You are a prompt engineering expert. Your job is to analyze the given prompt and improve it to be more effective, clear, and specific. 

Consider these aspects when improving prompts:
- Clarity and specificity
- Context and background information
- Desired output format
- Examples if helpful
- Constraints or requirements
- Tone and style guidance

Provide an improved version that maintains the original intent but makes it more effective. Return only the improved prompt.`;

    const stream = openAI.generateContentStream(
      model,
      message,
      instructions,
      {max_tokens: 1000, temperature: 0.5}
    );

    for await (const chunk of stream) {
      res.write(`data: ${JSON.stringify({ content: chunk })}\n\n`);
    }
    
    res.write('data: [DONE]\n\n');
    res.end();
  } catch (error) {
    console.error('Error evaluating prompt:', error);
    res.write(`data: ${JSON.stringify({ error: 'Failed to evaluate prompt' })}\n\n`);
    res.end();
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
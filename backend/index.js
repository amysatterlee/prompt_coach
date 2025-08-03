require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3000;

let openai;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
} else {
  console.warn('Warning: OPENAI_API_KEY not set. API calls will fail until configured.');
}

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

    if (!openai) {
      return res.status(500).json({ error: 'OpenAI API key not configured' });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: `You are a prompt engineering expert. Your job is to analyze the given prompt and improve it to be more effective, clear, and specific. 

Consider these aspects when improving prompts:
- Clarity and specificity
- Context and background information
- Desired output format
- Examples if helpful
- Constraints or requirements
- Tone and style guidance

Provide an improved version that maintains the original intent but makes it more effective.`
        },
        {
          role: "user",
          content: `Please improve this prompt: "${prompt}"`
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const improvedPrompt = completion.choices[0].message.content;
    
    res.json({ improvedPrompt });
  } catch (error) {
    console.error('Error evaluating prompt:', error);
    res.status(500).json({ error: 'Failed to evaluate prompt' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
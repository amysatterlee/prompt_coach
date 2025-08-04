const OpenAI = require('openai');

class openAIService {
  constructor () {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  async generateContent(model = 'gpt-4o', prompt, instructions = 'You are a helpful assistant', config = {}) {
    try {
      const response = await this.openai.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: instructions },
          { role: 'user', content: prompt }
        ],
        ...config
      });
      return response.choices[0].message.content;
    } catch (err) {
      throw new Error(`Generate content failed: ${err.message}`);
    }
  }

  async *generateContentStream(model = 'gpt-4o', prompt, instructions = 'You are a helpful assistant', config = {}) {
    try {
      const stream = await this.openai.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: instructions },
          { role: 'user', content: prompt }
        ],
        stream: true,
        ...config
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content;
        if (content) {
          yield content;
        }
      }
    } catch (err) {
      throw new Error(`Generate content stream failed: ${err.message}`);
    }
  }
}

module.exports = openAIService;
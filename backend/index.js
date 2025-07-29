const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Emojify Message API' });
});

app.post('/emojify', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }
  
  const emojified = message
    .replace(/happy|joy|smile/gi, '😊')
    .replace(/sad|cry/gi, '😢')
    .replace(/love|heart/gi, '❤️')
    .replace(/laugh|lol|haha/gi, '😂')
    .replace(/angry|mad/gi, '😠')
    .replace(/cool|awesome/gi, '😎')
    .replace(/fire|hot|lit/gi, '🔥')
    .replace(/ok|okay/gi, '👌')
    .replace(/bye|goodbye/gi, '👋')
    .replace(/food|eat|hungry/gi, '🍕')
    .replace(/coffee/gi, '☕')
    .replace(/party|celebrate/gi, '🎉');
  
  res.json({ 
    original: message,
    emojified: emojified 
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
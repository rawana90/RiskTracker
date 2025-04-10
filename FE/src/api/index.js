import axios from 'axios';

export const fetchNews = async (ticker) => {
  const url = `https://newsapi.org/v2/everything?q=${ticker}&apiKey=3c189487a76d4eaf952fa91189751eca`;
  const res = await axios.get(url);
  return res.data.articles;
};

// Very simple sentiment analyzer (mock)
export const analyzeSentiment = (text) => {
  const positiveWords = ['gain', 'up', 'rise', 'positive', 'strong'];
  const negativeWords = ['fall', 'drop', 'down', 'loss', 'weak'];
  const lowerText = text.toLowerCase();

  let score = 0;
  positiveWords.forEach(word => {
    if (lowerText.includes(word)) score++;
  });
  negativeWords.forEach(word => {
    if (lowerText.includes(word)) score--;
  });

  if (score > 0) return 'Positive';
  if (score < 0) return 'Negative';
  return 'Neutral';
};

const express = require('express');
const axios = require('axios');
const dotenv = require('dotenv');
const cors = require('cors');
const { InferenceClient } = require('@huggingface/inference');

dotenv.config();

const app = express();
const PORT = 5001;
app.use(cors());
app.use(express.json()); 

// API key for Alpha Vantage or Yahoo Finance API
const BASE_URL = 'https://www.alphavantage.co/query';
// const NEWS_URL = 'https://newsapi.org/v2/everything';

const client = new InferenceClient({
    apiKey: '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',
  });


// Route to get stock data
// app.get('/api/stock/:symbol', async (req, res) => {
//     const symbol = req.params.symbol;
//     try {
//         const response = await axios.get(BASE_URL, {
//             params: {
//                 function: 'TIME_SERIES_MONTHLY',
//                 symbol: symbol,
//                 interval: '5min',
//                 apikey: "1BEHCJIA7W9QMFVC"// RICC4AR3W8JJ3AO6   
//             }
//         });
//         res.json(response.data);
//     } catch (error) {
//         res.status(500).json({ message: 'Error fetching stock data' });
//     }
// });

app.get('/api/news/:query', async (req, res) => {
    const query = req.params.query;
    try {
        const response = await axios.get(`https://newsapi.org/v2/everything?q=${query}&apiKey=3c189487a76d4eaf952fa91189751eca`);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching news' });
    }
});

app.post('/api/detect-fake-news', async (req, res) => {
    console.log(req.body)
    const article = req.body.article;
    
    try {
      const response = await client.textClassification({
        model: 'bhadresh-savani/distilbert-base-uncased-fake-news',  // Example model
        inputs: article,
      });
      res.json(response);
    } catch (error) {
      res.status(500).json({ error: 'Error in fake news detection' });
    }
  });

  app.post('/api/detect-fake-news2', async (req, res) => {
    async function query(data) {
      const response = await fetch(
          "https://router.huggingface.co/hf-inference/models/jy46604790/Fake-News-Bert-Detect",
          {
              headers: {
                  Authorization: "Bearer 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",
                  "Content-Type": "application/json",
              },
              method: "POST",
              body: JSON.stringify(data),
          }
      );
      const result = await response.json();
      return result;
  }
    let queryRes;

  await query({ inputs: req.body.title }).then((response) => {
    queryRes = JSON.stringify(response);
  });

  res.json({ label: queryRes })
  });

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

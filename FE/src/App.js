import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { addOrganisation, addNews } from './dbUtility/indexedDB';
import { fetchNews, analyzeSentiment } from './api';
import Dashboard from './pages/Dashboard';
import NewsList from './components/NewsList/index';
import SentimentChart from './components/charts/SentimentChart/index';
import PredictionChart from './components/charts/PredictionChart/index';
import { organisations } from './dbUtility/constants';


function App() {
  const [symbol, setSymbol] = useState('Tata Consultancy Services (TCS)');
  const [articles, setArticles] = useState();
  const [stockData, setStockData] = useState(null);
  const [error, setError] = useState('');

  const [ticker, setTicker] = useState('Tata Consultancy Services (TCS)');
  const [news, setNews] = useState([]);
  const [sentiments, setSentiments] = useState([]);

  // const handleFetch = async () => {
  //   const articles = await fetchNews(ticker);
    
  //   const sentiments = articles.data.slice(0, 5).map(article => ({
  //     ...article,
  //     sentiment: analyzeSentiment(article.title + ' ' + article.description),
  //   }));
  //   setNews(sentiments);
  //   setSentiments(sentiments.map((a, i) => ({
  //     day: `Day ${i + 1}`,
  //     sentiment: a.sentiment === 'Positive' ? 1 : a.sentiment === 'Negative' ? -1 : 0
  //   })));
  // };

  const handleFetch = async () => {
    const articles = await fetchNews(ticker);
    setArticles(articles);
    const sentiments = articles.data.slice(0, 5).map(article => ({
      ...article,
      sentiment: analyzeSentiment(article.title + ' ' + article.description),
    }));
    setNews(sentiments);
    setSentiments(sentiments.map((a, i) => ({
      day: `Day ${i + 1}`,
      sentiment: a.sentiment === 'Positive' ? 1 : a.sentiment === 'Negative' ? -1 : 0
    })));
  };

  useEffect(()=>{
    handleFetch()
  },[ticker])

  // const handleSearch = async () => {
  //   try {
  //     //const response = await axios.get(`http://localhost:5001/api/stock/${symbol}`);
  //     const newsResponse = await axios.get(`http://localhost:5001/api/news/${symbol}`);
  //     setArticles(newsResponse.data)
  //     //setStockData(response.data);
  //     setError('');
  //   } catch (err) {
  //     setError('Could not fetch data. Please try again.');
  //     setStockData(null);
  //   }
  // };

  // const checkFake = async () => {
  //   console.log(articles.articles[0]);
  //   const response = await axios.post(
  //     'https://api-inference.huggingface.co/models/bhadresh-savani/fake-news-bert',
  //     //'https://api-inference.huggingface.co/models/bhadresh-savani/bert-base-uncased-fake-news',
  //     {
  //       inputs: articles.articles[0],
  //     },
  //     {
  //       headers: {
  //         Authorization: `Bearer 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`,  // Replace with your Hugging Face API Key
  //       },
  //     }
  //   );
  //   // const testResponse = await axios.request({
  //   //     url: 'api/detect-fake-news/',
  //   //     method: 'post',
  //   //     baseURL: `http://localhost:5001`,
  //   //     data: articles.articles[0],
  //   // }).then(
  //   //     // requestSuccess, requestFailure
  //   // );

  //   // axios.post(`http://localhost:5001/`,{
  //   //     data:{article: articles.articles[0]}
  //   // });
  //   console.log(response)
  // }

  // useEffect(() => {
  //   if (articles && articles.articles.length) {
  //     checkFake()
  //   }
  // }, [articles])

  useEffect(() => {
    if (ticker) {
      handleFetch();
    }
  }, [ticker]);

  useEffect(() => {
    if (symbol) {
    const orgDetails = organisations.find(org => org.name === symbol);
    setStockData(orgDetails);
    }
  }, [ticker]);


  return (
    <div className="App">
      {/* <input
        type="text"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
        placeholder="Enter stock symbol (e.g., AAPL)"
      />
      <button onClick={handleSearch}>Search</button> */}
      {/* {error && <div className="error">{error}</div>} */}
      {/* {stockData && (
        <div>
          <h2>Stock Data for {symbol.toUpperCase()}</h2> */}
          {/* <pre>{JSON.stringify(stockData, null, 2)}</pre> */}
        {/* </div>
      )} */}
      {/* <div style={{ padding: '2rem' }}>
        <h1>5-Day Stock Prediction</h1>
        <input type="text" placeholder="Enter Ticker (e.g. AAPL)" value={ticker} onChange={(e) => setTicker(e.target.value)} />
        <button onClick={handleFetch}>Analyze</button>
        <NewsList news={news} />
        <SentimentChart data={sentiments} />
        <PredictionChart data={sentiments} />
      </div> */}
      <Dashboard
        news={news}
        sentiments={sentiments}
        setTicker={setTicker}
        stockData={stockData} 
        symbol={symbol} 
        setSymbol={setSymbol}
      />
    </div>
  );
}

export default App;

import React from 'react';
import NavBar from '../components/Navbar';
import SearchBar from '../components/Searchbar';
import StockChart from '../components/charts/StockChart';
import SentimentChart from '../components/charts/SentimentChart';
import PredictionChart from '../components/charts/PredictionChart';
import MarketInsights from '../components/MarketInsights';
import LatestNews from '../components/NewsList';

const Dashboard = ({news, sentiments, ticker, setNews, setSentiments, setTicker, setArticles, setStockData, stockData, symbol, setSymbol, articles, handleSearch}) => {
  
  return (
    <div className="bg-gray-50 min-h-screen">
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar symbol={symbol} setSymbol={setSymbol} handleSearch={handleSearch} />
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-8">
            <StockChart sentiments={sentiments}/>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <SentimentChart sentiments={sentiments}/>
              <PredictionChart sentiments={sentiments}/>
            </div>
          </div>
          <div className="w-full lg:w-1/3 space-y-8">
            <MarketInsights stockData={stockData}/>
            <LatestNews articles={articles} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

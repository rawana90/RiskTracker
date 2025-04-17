import React from 'react';
import NavBar from '../components/Navbar';
import StockChart from '../components/charts/StockChart/stockChart';
import SentimentChart from '../components/charts/SentimentChart/sentimentChart';
import PredictionChart from '../components/charts/PredictionChart/predictionChart';
import MarketInsights from '../components/MarketInsights';
import LatestNews from '../components/NewsList/newsList';
import CompanySelector from '../components/chip/CompanySelector';

const Dashboard = ({
  news,
  sentiments,
  setTicker,
  stockData,
  symbol,
  setSymbol,
}) => {
  const availableCompanies = [
    'Tata Consultancy Services (TCS)',
    'Infosys',
    'HCL Technologies',
    'Wipro',
    'Tech Mahindra',
  ];

  const handleCompanySelect = (company) => {
    setSymbol(company);
    setTicker(company);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <NavBar />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
          <CompanySelector
            availableCompanies={availableCompanies}
            onCompanySelect={handleCompanySelect}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <LatestNews news={news} />
          <SentimentChart sentiments={sentiments} />
          <MarketInsights stockData={stockData} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <StockChart stockData={stockData} />
          <PredictionChart
            sentiments={sentiments}
            symbol={symbol}
            stockData={stockData}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

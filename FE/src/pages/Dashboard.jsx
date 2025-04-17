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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <div className="col-span-1 sm:col-span-1 lg:col-span-2 bg-white shadow-lg rounded-lg p-6 h-full">
            <CompanySelector
              availableCompanies={availableCompanies}
              onCompanySelect={handleCompanySelect}
              className="w-full"
            />
          </div>
          <div className="col-span-1 sm:col-span-1 lg:col-span-1 bg-white shadow-lg rounded-lg p-6 h-full">
            <LatestNews news={news} />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <div className="col-span-1 sm:col-span-2 lg:col-span-2 bg-white shadow-lg rounded-lg p-6 h-full">
            <PredictionChart
              sentiments={sentiments}
              symbol={symbol}
              stockData={stockData}
            />
          </div>
          <div className="col-span-1 sm:col-span-2 lg:col-span-1 bg-white shadow-lg rounded-lg p-6 h-full">
            <SentimentChart sentiments={sentiments} />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          <div className="col-span-1 sm:col-span-2 lg:col-span-2 bg-white shadow-lg rounded-lg p-6 h-full">
            <StockChart stockData={stockData} />
          </div>
          <div className="col-span-1 sm:col-span-2 lg:col-span-1 bg-white shadow-lg rounded-lg p-6 h-full">
            <MarketInsights stockData={stockData} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

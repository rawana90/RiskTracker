import React, { useState } from 'react';
import NavBar from '../components/Navbar';
import StockChart from '../components/charts/StockChart/stockChart';
import SentimentChart from '../components/charts/SentimentChart/sentimentChart';
import PredictionChart from '../components/charts/PredictionChart/predictionChart';
import MarketInsights from '../components/MarketInsights';
import LatestNews from '../components/NewsList/newsList';
import CompanySelector from '../components/chip/CompanySelector';

const Dashboard = ({
  news, sentiments,
  setTicker, stockData,
  symbol, setSymbol
}) => {
  const [timePeriod, setTimePeriod] = useState('5D');
  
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
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2 py-8">
        <div className="flex items-center justify-between space-x-4 mb-8">
          <CompanySelector
            availableCompanies={availableCompanies}
            onCompanySelect={handleCompanySelect}
          />
          <div className="flex items-center ml-4 space-x-4">
            <select className="!rounded-button border-gray-300 text-sm focus:ring-custom focus:border-custom" onChange={(e) => setTimePeriod(e.target.value)}>
              <option value={'5D'}>5Day</option>
              <option value={'1M'}>1Month</option>
              <option value={'6M'}>6Month</option>
              <option value={'1Y'}>1Year</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-1/3 space-y-8">
            <LatestNews news={news} />
            <SentimentChart sentiments={sentiments} />
            <MarketInsights stockData={stockData} />
          </div>
          <div className="flex-1 space-y-8">
            <PredictionChart sentiments={sentiments} symbol={symbol} stockData={stockData} />
            <StockChart sentiments={sentiments} stockData={stockData} timePeriod={timePeriod} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

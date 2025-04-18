import React, { useState } from 'react';
import NavBar from '../components/Navbar';
import StockChart from '../components/charts/StockChart/stockChart';
import SentimentChart from '../components/charts/SentimentChart/sentimentChart';
import PredictionChart from '../components/charts/PredictionChart/predictionChart';
import MarketInsights from '../components/MarketInsights';
import LatestNews from '../components/NewsList/newsList';

const availableCompanies = [
  'Tata Consultancy Services (TCS)',
  'Infosys',
  'HCL Technologies',
  'Wipro',
  'Tech Mahindra',
];

const Dashboard = ({
  news,
  sentiments,
  setTicker,
  stockData,
  symbol,
  setSymbol,
}) => {
  const [selectedCompany, setSelectedCompany] = useState(availableCompanies[0] || null);

  const handleCompanySelect = (company) => {
    setSymbol(company);
    setTicker(company);
    setSelectedCompany(company);
  };

  return (
    <div className="bg-gray-50 min-h-screen w-full">
      <NavBar
        availableCompanies={availableCompanies}
        onCompanySelect={handleCompanySelect}
        selectedCompany={selectedCompany}
        setSelectedCompany={setSelectedCompany}
      />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 flex justify-center md:justify-start">
          {selectedCompany ? (
            <div className="bg-green-100 text-green-800 text-sm font-medium px-5 py-2 rounded-full shadow-inner inline-flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span>Now Viewing: <span className="font-semibold">{selectedCompany}</span></span>
            </div>
          ) : (
            <span className="italic text-gray-400 text-sm">Awaiting Selection</span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-md p-6 h-full">
            <LatestNews news={news} />
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 h-full">
            <SentimentChart sentiments={sentiments} />
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 h-full">
            <MarketInsights stockData={stockData} />
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow-md p-6 h-full">
            <PredictionChart
              sentiments={sentiments}
              symbol={symbol}
              stockData={stockData}
            />
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 h-full">
            <StockChart stockData={stockData} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

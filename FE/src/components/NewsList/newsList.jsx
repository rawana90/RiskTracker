import React, { useState } from "react";

const dummyNews = [
  {
    title: "Apple Inc. reports record quarterly earnings",
    publishedAt: "2025-04-16 10:30 AM",
    sentiment: "Positive",
    summary: "Apple's quarterly earnings exceeded expectations, driven by strong iPhone and services revenue. Investors reacted positively in early trading.",
  },
  {
    title: "Google faces antitrust investigation in Europe",
    publishedAt: "2025-04-16 08:15 AM",
    sentiment: "Negative",
    summary: "The European Commission has launched a formal antitrust investigation into Google's advertising business, potentially leading to heavy fines.",
  },
  {
    title: "Tesla maintains steady production despite supply challenges",
    publishedAt: "2025-04-15 05:45 PM",
    sentiment: "Neutral",
    summary: "Tesla has managed to keep its production targets on track despite ongoing global supply chain disruptions, according to its latest report.",
  },
  {
    title: "Google faces antitrust investigation in Europe",
    publishedAt: "2025-04-16 08:15 AM",
    sentiment: "Negative",
    summary: "The European Commission has launched a formal antitrust investigation into Google's advertising business, potentially leading to heavy fines.",
  },
  {
    title: "Tesla maintains steady production despite supply challenges",
    publishedAt: "2025-04-15 05:45 PM",
    sentiment: "Neutral",
    summary: "Tesla has managed to keep its production targets on track despite ongoing global supply chain disruptions, according to its latest report.",
  },
  {
    title: "Google faces antitrust investigation in Europe",
    publishedAt: "2025-04-16 08:15 AM",
    sentiment: "Negative",
    summary: "The European Commission has launched a formal antitrust investigation into Google's advertising business, potentially leading to heavy fines.",
  },
  {
    title: "Tesla maintains steady production despite supply challenges",
    publishedAt: "2025-04-15 05:45 PM",
    sentiment: "Neutral",
    summary: "Tesla has managed to keep its production targets on track despite ongoing global supply chain disruptions, according to its latest report.",
  }
];


const LatestNews = ({ news = dummyNews  }) => {
  const [selectedNews, setSelectedNews] = useState(null);

  const getSentimentColor = (sentiment) => {
    if (sentiment === "Positive") return "#2a9d8f";
    if (sentiment === "Neutral") return "#4167cf";
    if (sentiment === "Negative") return "#e63946";
    return "#f1fa3c";
  };
 
  // remove dummyNews with real news
  if (!news.length) {
    news = dummyNews
  }
  
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <p className="text-xl font-semibold text-gray-900 mb-6">Latest News</p>
      {/* Improve login for real news */}
      {!news?.lenght && <h3 className="text-md font-small text-gray mb-6">No News Available. Please select a company</h3>}
      <div className="space-y-6 overflow-y-auto h-auto max-h-[276px]">
        {news && news.map((item, index) => (
          <div
            key={index}
            className="flex space-x-4 cursor-pointer hover:bg-gray-50 p-2 rounded"
            onClick={() => setSelectedNews(item)}
          >
            <div
              className="w-[5px] rounded"
              style={{ background: getSentimentColor(item.sentiment) }}
            />
            <div>
              <h4 className="text-sm font-medium text-gray-900">
                {item.title}
              </h4>
              <p className="text-sm text-gray-500 mt-1">{item.publishedAt}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative">
            <button
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-700 text-lg"
              onClick={() => setSelectedNews(null)}
            >
              &times;
            </button>
            <div className="flex items-center space-x-3 mb-4">
              <div
                className="w-3 h-3 rounded-full"
                style={{ background: getSentimentColor(selectedNews.sentiment) }}
              />
              <span className="text-sm font-medium text-gray-600">
                {selectedNews.sentiment || "Unknown"}
              </span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{selectedNews.title}</h2>
            <p className="text-sm text-gray-500 mb-4">{selectedNews.publishedAt}</p>
            {selectedNews.summary && (
              <p className="text-base text-gray-700 max-h-96 overflow-y-auto">{selectedNews.summary}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LatestNews;

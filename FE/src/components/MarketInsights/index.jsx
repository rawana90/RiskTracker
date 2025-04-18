import React from "react";

const MarketInsights = ({stockData}) => {
  const oneYearData = stockData?.datapoints?.["1Y"] ?? [];
  const oneYearHigh = oneYearData.length ? Math.max(...oneYearData.map(item => item.high)) : "N/A";
  const oneYearLow = oneYearData.length ? Math.min(...oneYearData.map(item => item.low)) : "N/A";

  return (
  <div className="bg-white rounded-lg shadow p-6 h-full">
    <h3 className="text-xl font-semibold text-gray-900 mb-6">Market Insights</h3>
    <dl className="space-y-6">
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">Market Cap</dt>
        <dd className="text-sm font-medium text-gray-900">INR {stockData?.table?.[0]?.value}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">P/E Ratio</dt>
        <dd className="text-sm font-medium text-gray-900">{stockData?.table?.[1]?.value}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">52W High</dt>
        <dd className="text-sm font-medium text-gray-900">INR {oneYearHigh}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">52W Low</dt>
        <dd className="text-sm font-medium text-gray-900">INR {oneYearLow}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">Volume</dt>
        <dd className="text-sm font-medium text-gray-900">{stockData?.datapoints?.["1M"]?.[0]?.volume}</dd>
      </div>
    </dl>
  </div>
)};

export default MarketInsights;

import React from "react";

const MarketInsights = () => (
  <div className="bg-white rounded-lg shadow p-6">
    <h3 className="text-lg font-medium text-gray-900 mb-6">Market Insights</h3>
    <dl className="space-y-4">
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">Market Cap</dt>
        <dd className="text-sm font-medium text-gray-900">$2.85T</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">P/E Ratio</dt>
        <dd className="text-sm font-medium text-gray-900">28.64</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">52W High</dt>
        <dd className="text-sm font-medium text-gray-900">$198.23</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">52W Low</dt>
        <dd className="text-sm font-medium text-gray-900">$124.17</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-sm text-gray-500">Volume</dt>
        <dd className="text-sm font-medium text-gray-900">62.3M</dd>
      </div>
    </dl>
  </div>
);

export default MarketInsights;

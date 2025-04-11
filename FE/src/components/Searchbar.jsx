import React from "react";

const SearchBar = ({symbol, setSymbol}) => (
  <div className="flex items-center justify-between mb-8">
    <div className="relative flex-1 max-w-lg">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <i className="fas fa-search text-gray-400"></i>
      </div>
      <input
        type="text"
        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-custom focus:border-custom sm:text-sm"
        placeholder="Search stock symbol (e.g., AAPL)"
        value={symbol}
        onChange={(e) => setSymbol(e.target.value)}
      />
    </div>
    <div className="flex items-center ml-4 space-x-4">
      <select className="!rounded-button border-gray-300 text-sm focus:ring-custom focus:border-custom">
        <option>1D</option>
        <option>1W</option>
        <option>1M</option>
        <option>1Y</option>
      </select>
      <button className="!rounded-button inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
        <i className="fas fa-sync-alt mr-2"></i> Refresh
      </button>
    </div>
  </div>
);

export default SearchBar;

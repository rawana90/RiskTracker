import React, { useState } from "react";

const LogoSVG = () => (
  <svg viewBox="0 0 150 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-10 w-16 md:h-12 md:w-20">
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="50%" x2="100%" y2="50%">
        <stop offset="0%" stopColor="#4CAF50" />
        <stop offset="30%" stopColor="#8BC34A" />
        <stop offset="50%" stopColor="#FFEB3B" />
        <stop offset="70%" stopColor="#FF9800" />
        <stop offset="100%" stopColor="#F44336" />
      </linearGradient>
    </defs>
    <path
      d="M0 20 C 15 5, 25 35, 40 20 C 55 38, 65 2, 80 20 L 90 15 L 100 30 L 110 12 L 120 20 C 135 35, 145 5, 150 20"
      stroke="url(#logoGradient)"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Navbar = ({ availableCompanies = [], onCompanySelect, selectedCompany, setSelectedCompany }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const visibleCompanies = isExpanded
    ? availableCompanies
    : availableCompanies.slice(0, 5);

  const handleChipClick = (company) => {
    setSelectedCompany(company);
    onCompanySelect(company);
    if (availableCompanies.length > 5) {
      setIsExpanded(false);
    }
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <nav className="bg-gradient-to-br from-gray-50 via-white to-gray-100 border-b border-gray-100 shadow-lg sticky top-0 z-50 h-12 md:h-16 flex items-center justify-between">
      <div className="max-w-8xl mx-auto px-6 lg:px-8 w-full flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative rounded-xl overflow-hidden transition-transform duration-300 hover:scale-105">
            <LogoSVG />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight">
            <span className="block sm:inline text-red-600">Risk</span>
            <span className="text-gray-700 font-semibold">Tracker</span>
          </h1>
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <a
              href="#"
              className="border-custom text-lg border-b-2 inline-flex items-center ml-8 px-2 pt-1 font-bold text-gray-700 hover:text-indigo-600"
            >
              Dashboard
            </a>
          </div>
        </div>
        <div className="w-full md:w-auto items-center flex justify-center md:justify-end md:order-2">
          <label className="block text-md font-semibold text-gray-700 mr-1">
            Explore Companies:
          </label>
          <div className="rounded-lg p-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {visibleCompanies.map((company) => (
                <button
                  key={company}
                  type="button"
                  onClick={() => handleChipClick(company)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ease-in-out
                    ${selectedCompany === company
                      ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md hover:scale-105"
                      : "bg-blue-50 text-blue-700 hover:bg-blue-100 shadow-sm hover:scale-105"
                    } focus:outline-none focus:ring-2 focus:ring-indigo-400`}
                >
                  {company}
                  {selectedCompany === company && (
                    <div className="absolute top-0 right-0 -mt-1 -mr-1 w-3 h-3 rounded-full bg-green-400 animate-ping"></div>
                  )}
                  {selectedCompany === company && (
                    <div className="absolute top-0 right-0 -mt-1 -mr-1 w-3 h-3 rounded-full bg-green-400"></div>
                  )}
                </button>
              ))}
            </div>
            {availableCompanies.length > 5 && (
              <div className="mt-3 text-right">
                <button
                  type="button"
                  onClick={toggleExpand}
                  className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold focus:outline-none"
                >
                  {isExpanded ? "Collapse" : `More (${availableCompanies.length})`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
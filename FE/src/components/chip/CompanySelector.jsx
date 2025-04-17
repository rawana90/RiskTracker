import React, { useState } from 'react';

const CompanySelector = ({ availableCompanies, onCompanySelect }) => {
  const [selectedCompany, setSelectedCompany] = useState(availableCompanies[0] || null);
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleCompanies = isExpanded ? availableCompanies : availableCompanies.slice(0, 5);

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
    <div className="bg-white rounded-xl shadow-lg p-8 w-full md:w-auto">
      <div className="mb-6">
        <label htmlFor="company-chips" className="block text-xl font-extrabold text-gray-800 mb-4 tracking-wide">
          Company Showcase
        </label>
        <div className={`relative overflow-hidden transition-max-height duration-300 ease-in-out ${isExpanded ? 'max-h-96' : 'max-h-20'}`}>
          <div className="flex flex-wrap gap-2 mb-2">
            {visibleCompanies.map((company) => (
              <button
                key={company}
                type="button"
                className={`inline-flex items-center rounded-full px-4 py-2 my-1 text-sm font-semibold transition-all duration-300
                  ${selectedCompany === company
                    ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md hover:shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-sm hover:shadow'}
                  mr-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1`}
                onClick={() => handleChipClick(company)}
              >
                <span>{company}</span>
                {selectedCompany === company && (
                  <span className="ml-2 text-green-500 font-bold">✓</span>
                )}
              </button>
            ))}
          </div>
          {availableCompanies.length > 5 && (
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-white via-white to-transparent pt-4">
              <button
                type="button"
                className="inline-flex items-center text-indigo-500 hover:text-indigo-700 text-sm font-semibold focus:outline-none transition-colors duration-200"
                onClick={toggleExpand}
              >
                {isExpanded ? 'Show Less' : `Show All (${availableCompanies.length})`}
              </button>
            </div>
          )}
        </div>
        {availableCompanies.length === 0 && (
          <p className="text-gray-500 italic text-sm mt-2">No companies listed at the moment.</p>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-dashed border-gray-300">
        <h2 className="text-lg font-bold text-gray-700 mb-3">Your Selection</h2>
        {selectedCompany ? (
          <div className="bg-indigo-50 rounded-md p-4 shadow-inner">
            <p className="text-xl font-semibold text-indigo-800">
              <span className="font-extrabold">{selectedCompany}</span>
            </p>
            <p className="text-gray-600 text-sm mt-1">You've chosen this company.</p>
          </div>
        ) : availableCompanies.length > 0 ? (
          <p className="text-gray-600 italic text-sm">Click on a company to make your selection.</p>
        ) : (
          <p className="text-gray-500 italic text-sm">Waiting for companies to be added...</p>
        )}
      </div>
    </div>
  );
};

export default CompanySelector;
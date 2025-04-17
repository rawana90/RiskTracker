import React, { useState } from 'react';

const Chip = ({ company, isSelected, onClick }) => {
  return (
    <button
      type="button"
      className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
        isSelected ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-800'
      } mr-2 mb-2 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500`}
      onClick={onClick}
    >
      <span>{company}</span>
    </button>
  );
};

const CompanySelector = ({ availableCompanies, onCompanySelect }) => {
  const [selectedCompany, setSelectedCompany] = useState('Tata Consultancy Services (TCS)');
  const visibleCompanies = availableCompanies.slice(0, 5);

  const handleChipClick = (company) => {
    setSelectedCompany(company);
    onCompanySelect(company);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-900 mb-2">
        Select a Company:
      </label>
      <div className="border border-gray-300 rounded-md p-2">
        {visibleCompanies.map((company) => (
          <Chip
            key={company}
            company={company}
            isSelected={selectedCompany === company}
            onClick={() => handleChipClick(company)}
          />
        ))}
        {availableCompanies.length > 5 && (
          <p className="text-gray-500 text-sm mt-2">
            Showing the first 5 companies.
          </p>
        )}
        {visibleCompanies.length === 0 && (
          <p className="text-gray-500">No companies available.</p>
        )}
      </div>
      {selectedCompany && (
        <p className="mt-2 text-sm text-gray-700">
          Selected Company: <span className="font-semibold">{selectedCompany}</span>
        </p>
      )}
      {!selectedCompany && visibleCompanies.length > 0 && (
        <p className="mt-2 text-gray-500 text-sm">Please select a company.</p>
      )}
    </div>
  );
};

export default CompanySelector;
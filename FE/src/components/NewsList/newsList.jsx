import React from "react";

const LatestNews = ({ news }) => {

  return (
    <div className="bg-white rounded-lg shadow p-6 h-auto max-h-[590px] overflow-y-auto">
      <p className="text-lg font-medium text-gray-900 mb-6">Latest News</p>
      {!news && <h3 className="text-md font-small text-gray mb-6">Please select a company</h3>}
      <div className="space-y-6">
        {news && news?.map((news, index) => (
          <div className="flex space-x-4">
            <div
              className="w-[5px] rounded"
              style={{
                background: news?.sentiment === "Positive" ? "#2a9d8f"
                  : news?.sentiment === "Neutral" ? "#4167cf"
                    : news?.sentiment === "Negative" ? "#e63946"
                      : '#f1fa3c'
              }} />
            <div>
              <h4 className="text-sm font-medium text-gray-900">
                {news?.title}
              </h4>
              <p className="text-sm text-gray-500 mt-1">{news?.publishedAt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
};

export default LatestNews;

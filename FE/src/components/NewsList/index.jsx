import React from "react";

const LatestNews = ({articles}) => {
  const checkFakeNews = function(label){
    return label==='LABEL_0' ? false : label==='LABEL_1' ? true : null
  }

  return(
  <div className="bg-white rounded-lg shadow p-6 h-auto max-h-[640px] overflow-y-auto">
    <p className="text-lg font-medium text-gray-900 mb-6">Latest News</p>
    {!articles && <h3 className="text-md font-small text-gray mb-6">Please search a stock</h3>}
    <div className="space-y-6">
    {articles && articles?.data?.map((article, index) => (
      <div className="flex space-x-4">
      <div className="w-1 rounded" style={{ background: checkFakeNews(article.newsAnalysis.label) ? "green" : "red" }}></div>
      <div>
        <h4 className="text-sm font-medium text-gray-900">
          {article?.title}
        </h4>
        <p className="text-sm text-gray-500 mt-1">{article?.publishedAt}</p>
      </div>
    </div>
    ))}
    </div>
  </div>
)};

export default LatestNews;

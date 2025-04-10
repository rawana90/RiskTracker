import React from 'react';

const NewsList = ({ news }) => (
  <div>
    <h2>News & Sentiments</h2>
    <ul>
      {news.map((item, idx) => (
        <li key={idx}>
          <strong>{item.title}</strong> - <em>{item.sentiment}</em>
        </li>
      ))}
    </ul>
  </div>
);

export default NewsList;

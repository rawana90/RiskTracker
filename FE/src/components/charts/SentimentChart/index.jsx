import React from 'react';
 import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
 
 const SentimentChart = ({ data }) => (
   <div>
     <h2>Sentiment Trend</h2>
     <LineChart width={500} height={300} data={data}>
       <XAxis dataKey="day" />
       <YAxis domain={[-1, 1]} />
       <Tooltip />
       <CartesianGrid stroke="#ccc" />
       <Line type="monotone" dataKey="sentiment" stroke="#8884d8" />
     </LineChart>
   </div>
 );
 
 export default SentimentChart;
import React from 'react';
 import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
 
 const PredictionChart = ({ data }) => {
   // Simple mock: base + sentiment
   let base = 100; // Starting price
   const predictions = data.map((d, idx) => {
     base += d.sentiment * 2; // Assume each sentiment point changes price by $2
     return { day: d.day, price: base };
   });
 
   return (
     <div>
       <h2>Predicted Prices</h2>
       <LineChart width={500} height={300} data={predictions}>
         <XAxis dataKey="day" />
         <YAxis />
         <Tooltip />
         <CartesianGrid stroke="#ccc" />
         <Line type="monotone" dataKey="price" stroke="#82ca9d" />
       </LineChart>
     </div>
   );
 };
 
 export default PredictionChart;
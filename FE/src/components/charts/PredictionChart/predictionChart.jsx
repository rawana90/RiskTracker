import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import formatINR from '../../../utils/formatINR';

const PredictionChart = ({ sentiments, symbol, stockData }) => {
  const chartRef = useRef(null);
  const [predictedPrice, setPredictedPrice] = useState(null);
  const [predictedChangePercent, setPredictedChangePercent] = useState(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);
    let base = stockData?.financials?.price || 0;

    const predictions = sentiments.map((d) => {
      base += (d.sentiment || 0) * 2;
      return { day: d.day, price: base };
    });

    const daysData = predictions.map((item) => item.day);
    const predictionsData = predictions.map((item) => item.price);

    const firstPrice = predictionsData[0];
    const lastPrice = predictionsData[predictionsData.length - 1];
    setPredictedPrice(lastPrice);
    const percentChange = ((lastPrice - firstPrice) / firstPrice) * 100;
    setPredictedChangePercent(percentChange);

    chart.setOption({
      animation: false,
      tooltip: {
        trigger: 'axis',
        valueFormatter: formatINR,
        backgroundColor: '#1f2937',
        borderColor: '#6366f1',
        borderWidth: 1,
        textStyle: { color: '#f9fafb' },
        axisPointer: {
          type: 'line',
          lineStyle: { color: '#6366f1', width: 1.5 },
        },
      },
      grid: { left: '3%', right: '8%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: daysData.length > 0 ? daysData : ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5'],
        axisLabel: { interval: 'auto', rotate: 45, color: '#6b7280' },
        axisLine: { lineStyle: { color: '#d1d5db' } },
      },
      yAxis: {
        type: 'value',
        scale: true,
        splitNumber: 3,
        axisLine: { lineStyle: { color: '#d1d5db' } },
        axisLabel: { color: '#6b7280' },
        splitLine: { lineStyle: { color: '#e5e7eb' } },
      },
      series: [
        {
          name: 'Predicted Price',
          type: 'line',
          smooth: true,
          data: predictionsData.length > 0 ? predictionsData : [175, 178, 180, 182, 185],
          lineStyle: { color: '#6366f1' },
          itemStyle: { color: '#6366f1' },
          areaStyle: { opacity: 0.1, color: '#6366f1' },
          markPoint: {
            data: [{ type: 'max', name: 'Max' }, { type: 'min', name: 'Min' }],
          },
          markLine: {
            data: [{ type: 'average', name: 'Avg' }],
          },
        },
      ],
    });

    const resizeObserver = () => chart.resize();
    window.addEventListener('resize', resizeObserver);
    return () => {
      window.removeEventListener('resize', resizeObserver);
      chart.dispose();
    };
  }, [sentiments, stockData]);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">
          {symbol} Predicted Stock Price
        </h3>
        <div className="flex items-center">
          {predictedPrice !== null && (
            <span className="text-2xl font-bold text-gray-900 mr-3">
              {formatINR(predictedPrice)}
            </span>
          )}
          {predictedChangePercent !== null && (
            <span
              className={`text-sm font-medium ${
                predictedChangePercent >= 0 ? 'text-green-500' : 'text-red-500'
              }`}
            >
              {predictedChangePercent >= 0
                ? `+${predictedChangePercent?.toFixed(2)}%`
                : `${predictedChangePercent?.toFixed(2)}%`}
            </span>
          )}
        </div>
      </div>
      <div ref={chartRef} style={{ height: 316 }} />
    </div>
  );
};

export default PredictionChart;

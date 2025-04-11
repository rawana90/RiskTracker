import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const PredictionChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);

    chart.setOption({
      animation: false,
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['1d', '2d', '3d', '4d', '5d']
      },
      yAxis: {
        type: 'value',
        min: 0
      },
      series: [{
        data: [175, 178, 180, 182, 185],
        type: 'line',
        smooth: true,
        lineStyle: { color: '#6366f1' },
        itemStyle: { color: '#6366f1' }
      }]
    });

    const resizeObserver = () => chart.resize();
    window.addEventListener('resize', resizeObserver);
    return () => window.removeEventListener('resize', resizeObserver);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Price Prediction</h3>
      <div ref={chartRef} style={{ height: 300 }} />
    </div>
  );
};

export default PredictionChart;

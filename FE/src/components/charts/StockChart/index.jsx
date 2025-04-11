import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const StockChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);

    chart.setOption({
      animation: false,
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: { type: 'category', data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      yAxis: { type: 'value' },
      series: [{
        data: [150, 160, 155, 165, 175, 170, 175],
        type: 'line',
        smooth: true,
        areaStyle: { opacity: 0.1 },
        lineStyle: { color: '#6366f1' },
        itemStyle: { color: '#6366f1' }
      }]
    });

    const resizeObserver = () => chart.resize();
    window.addEventListener('resize', resizeObserver);
    return () => window.removeEventListener('resize', resizeObserver);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">AAPL Stock Price</h2>
        <div className="flex items-center">
          <span className="text-2xl font-bold text-gray-900 mr-3">$175.84</span>
          <span className="text-sm font-medium text-green-500">+2.34%</span>
        </div>
      </div>
      <div ref={chartRef} style={{ height: 400 }} />
    </div>
  );
};

export default StockChart;

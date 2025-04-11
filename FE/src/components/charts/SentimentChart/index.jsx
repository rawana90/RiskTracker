import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

const SentimentChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(chartRef.current);

    chart.setOption({
      animation: false,
      series: [{
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 100,
        splitNumber: 10,
        axisLine: {
          lineStyle: {
            width: 6,
            color: [
              [0.2, '#ff4d4f'],
              [0.4, '#faad14'],
              [0.8, '#52c41a'],
              [1, '#1890ff']
            ]
          }
        },
        pointer: {
          icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
          length: '12%',
          width: 20,
          offsetCenter: [0, '-60%'],
          itemStyle: { color: 'auto' }
        },
        axisTick: {
          length: 12,
          lineStyle: { color: 'auto', width: 2 }
        },
        splitLine: {
          length: 20,
          lineStyle: { color: 'auto', width: 3 }
        },
        axisLabel: {
          color: '#464646',
          fontSize: 20,
          distance: -60,
          formatter: val => (val === 0 || val === 100 ? val : '')
        },
        detail: {
          fontSize: 50,
          offsetCenter: [0, '0%'],
          valueAnimation: true,
          formatter: val => Math.round(val),
          color: 'auto'
        },
        data: [{ value: 75, name: '' }]
      }]
    });

    const resizeObserver = () => chart.resize();
    window.addEventListener('resize', resizeObserver);
    return () => window.removeEventListener('resize', resizeObserver);
  }, []);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-6">Sentiment Analysis</h3>
      <div ref={chartRef} style={{ height: 300 }} />
    </div>
  );
};

export default SentimentChart;

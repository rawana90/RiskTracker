import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';
import moment from 'moment';

const StockChart = ({ stockData, timePeriod }) => {
  const chartRef = useRef(null);
  const [latestPrice, setLatestPrice] = useState(null);
  const [priceChangePercent, setPriceChangePercent] = useState(null);
  console.log(stockData?.datapoints?.["1M"]?.[0], stockData, stockData?.datapoints, stockData?.datapoints?.[timePeriod]);

  useEffect(() => {
    if (!stockData || !stockData?.datapoints) return;
  
    const filteredData = stockData?.datapoints?.[timePeriod];
    if (!filteredData || !filteredData.length) return;
  
    const chart = echarts.init(chartRef.current);

    let prices = [];
    let displayDates = [];
  
    if (timePeriod === '5D') {
      prices = filteredData.map(item => parseFloat(item.price));
      displayDates = filteredData.map(
        item => `${moment(item.date, 'DD-MM-YYYY').format('MMM DD')} ${item.time}`
      );
    } else if (timePeriod === '1Y') {
      prices = filteredData.map(item => parseFloat(item.price));
      displayDates = filteredData.map(item =>
        moment(item.date, 'DD-MM-YYYY').format('MMM YYYY')
      );
    } else {
      prices = filteredData.map(item => parseFloat(item.price));
      displayDates = filteredData.map(item =>
        ['6M'].includes(timePeriod)
          ? moment(item.date, 'DD-MM-YYYY').format('MMM YYYY')
          : moment(item.date, 'DD-MM-YYYY').format('MMM DD')
      );
    }
  
    const firstPrice = prices[0];
    const lastPrice = prices[prices.length - 1];
    setLatestPrice(lastPrice);
  
    const lastChange = filteredData[filteredData.length - 1]['Change %'];
    if (lastChange) {
      setPriceChangePercent(parseFloat(lastChange));
    } else {
      const changePercent = ((lastPrice - firstPrice) / firstPrice) * 100;
      setPriceChangePercent(changePercent);
    }

    const option = {
      animation: false,
      grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
      xAxis: {
        type: 'category',
        data: displayDates,
        axisLabel: { interval: 'auto', rotate: 45 },
      },
      yAxis: {
        type: 'value',
        scale: true,
        splitNumber: 3,
      },
      series: [
        {
          name: 'Price',
          data: prices,
          type: 'line',
          smooth: true,
          areaStyle: { opacity: 0.1 },
          lineStyle: { color: '#6366f1' },
          itemStyle: { color: '#6366f1' },
          markPoint: {
            data: [{ type: 'max', name: 'Max' }, { type: 'min', name: 'Min' }],
          },
          markLine: {
            data: [{ type: 'average', name: 'Avg' }],
          },
        },
      ],
      tooltip: {
        trigger: 'axis',
        valueFormatter: (value) => `$${value?.toFixed(2)}`,
      },
    };
  
    chart.setOption(option);
  
    const resizeObserver = () => chart.resize();
    window.addEventListener('resize', resizeObserver);
    return () => {
      window.removeEventListener('resize', resizeObserver);
      chart.dispose();
    };
  }, [stockData, timePeriod]);
  

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">{`${stockData?.name} Stock Price ${timePeriod}`}</h3>
        <div className="flex items-center">
          {latestPrice !== null && (
            <span className="text-2xl font-bold text-gray-900 mr-3">INR {latestPrice?.toFixed(2)}</span>
          )}
          {priceChangePercent !== null && (
            <span className={`text-sm font-medium ${priceChangePercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {priceChangePercent >= 0 ? `+${priceChangePercent?.toFixed(2)}%` : `${priceChangePercent?.toFixed(2)}%`}
            </span>
          )}
        </div>
      </div>
      <div ref={chartRef} style={{ height: 300 }} />
    </div>
  );
};

export default StockChart;

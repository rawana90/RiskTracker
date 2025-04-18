import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";

const SentimentChart = ({ sentiments }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  const minSentiment = -1;
  const maxSentiment = 1;
  const range = maxSentiment - minSentiment;
  const totalSentimentScore = sentiments.reduce((sum, item) => sum + item.sentiment, 0);
  const averageSentiment = totalSentimentScore / sentiments.length;
  const scaledAverageSentiment = ((averageSentiment - minSentiment) / range) * 100;

  const currentScore = isNaN(scaledAverageSentiment) ? 70 : scaledAverageSentiment;

  const getScoreColor = (score) => {
    if (score < 30) return "#e63946";
    if (score < 60) return "#f1fa3c";
    return "#2a9d8f";
  };

  useEffect(() => {
    if (chartRef.current) {
      chartInstance.current = echarts.init(chartRef.current);

      const color = getScoreColor(currentScore);

      const sentimentOption = {
        animation: true,
        series: [
          {
            type: "gauge",
            startAngle: 180,
            endAngle: 0,
            min: 0,
            max: 100,
            radius: "90%",
            center: ["50%", "75%"],
            progress: {
              show: true,
              width: 30,
              itemStyle: {
                color: 'transparent',
              },
            },
            pointer: {
              show: true,
              length: "60%",
              width: 6,
              itemStyle: {
                color: color,
              },
            },
            axisLine: {
              lineStyle: {
                width: 30,
                color: [
                  [0.33, "#e63946"],
                  [0.67, "#f1fa3c"],
                  [1, "#2a9d8f"],
                ],
              },
            },
            axisTick: {
              show: false,
            },
            splitLine: {
              show: false,
            },
            axisLabel: {
              show: true,
              distance: -45,
              fontSize: 12,
              color: "#999",
              formatter: function (value) {
                if ([0, 20, 40, 60, 80, 100].includes(value)) {
                  return value.toString();
                }
                return "";
              },
            },
            anchor: {
              show: true,
              showAbove: true,
              size: 12,
              itemStyle: {
                color: color,
                borderWidth: 2,
                borderColor: "#fff",
              },
            },
            title: {
              show: false,
            },
            detail: {
              valueAnimation: true,
              fontSize: 36,
              offsetCenter: [0, "20%"],
              color: color,
              formatter: "{value}",
            },
            data: [
              {
                value: currentScore,
              },
            ],
          },
        ],
      };

      chartInstance.current.setOption(sentimentOption);

      const resizeHandler = () => {
        chartInstance.current?.resize();
      };

      window.addEventListener("resize", resizeHandler);

      return () => {
        window.removeEventListener("resize", resizeHandler);
        chartInstance.current?.dispose();
      };
    }

    return () => { };
  }, [currentScore]);

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Sentiment Analysis
      </h2>
      <div ref={chartRef} className="w-full h-[332px]" />
    </div>
  );
};

export default SentimentChart;
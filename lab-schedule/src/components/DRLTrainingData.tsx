import React, { useRef, useEffect, useState } from 'react';
import * as echarts from 'echarts';
import { trainingMetrics } from '../data/mockData';

const DRLTrainingData: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const [chartType, setChartType] = useState<'reward' | 'loss' | 'advantage'>('reward');
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // 初始化图表
    chartInstance.current = echarts.init(chartRef.current);

    // 图表配置
    const option = {
      title: {
        text: chartType === 'reward' ? 'Reward 曲线' : 
              chartType === 'loss' ? 'Loss 曲线' : 'Advantage 收敛曲线',
        left: 'center',
        textStyle: {
          color: '#1e293b',
          fontSize: 16,
          fontWeight: 'bold'
        }
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          label: {
            backgroundColor: '#6a7985'
          }
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: Array.from({ length: trainingMetrics.reward.length }, (_, i) => i + 1),
        name: '训练步数',
        nameTextStyle: {
          color: '#64748b'
        },
        axisLine: {
          lineStyle: {
            color: '#cbd5e1'
          }
        }
      },
      yAxis: {
        type: 'value',
        name: chartType === 'reward' ? 'Reward' : 
              chartType === 'loss' ? 'Loss' : 'Advantage',
        nameTextStyle: {
          color: '#64748b'
        },
        axisLine: {
          lineStyle: {
            color: '#cbd5e1'
          }
        },
        splitLine: {
          lineStyle: {
            color: '#f1f5f9'
          }
        }
      },
      series: [
        {
          name: chartType === 'reward' ? 'Reward' : 
                chartType === 'loss' ? 'Loss' : 'Advantage',
          type: 'line',
          stack: 'Total',
          data: chartType === 'reward' ? trainingMetrics.reward : 
                chartType === 'loss' ? trainingMetrics.loss : trainingMetrics.advantage,
          smooth: true,
          lineStyle: {
            width: 3,
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#6366f1' },
              { offset: 1, color: '#8b5cf6' }
            ])
          },
          areaStyle: {
            opacity: 0.3,
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#6366f1' },
              { offset: 1, color: '#8b5cf6' }
            ])
          },
          emphasis: {
            focus: 'series'
          }
        }
      ]
    };

    // 设置图表选项
    chartInstance.current.setOption(option);

    // 响应窗口大小变化
    const handleResize = () => {
      chartInstance.current?.resize();
    };
    window.addEventListener('resize', handleResize);

    // 清理函数
    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
    };
  }, [chartType]);

  return (
    <div className="glass-card p-6 rounded-xl mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-dark">DRL 训练数据展示</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setChartType('reward')}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${chartType === 'reward' ? 'bg-gradient-to-r from-primary to-secondary text-white' : 'bg-white/50 text-dark hover:bg-white/80'}`}
          >
            Reward
          </button>
          <button 
            onClick={() => setChartType('loss')}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${chartType === 'loss' ? 'bg-gradient-to-r from-primary to-secondary text-white' : 'bg-white/50 text-dark hover:bg-white/80'}`}
          >
            Loss
          </button>
          <button 
            onClick={() => setChartType('advantage')}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${chartType === 'advantage' ? 'bg-gradient-to-r from-primary to-secondary text-white' : 'bg-white/50 text-dark hover:bg-white/80'}`}
          >
            Advantage
          </button>
        </div>
      </div>
      
      {/* ECharts 容器 */}
      <div 
        ref={chartRef} 
        className="w-full h-80 bg-white/20 rounded-lg backdrop-blur-sm"
      ></div>
      
      {/* 训练数据统计 */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-white/50 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-sm text-dark/70 mb-1">最大 Reward</h3>
          <p className="text-xl font-bold text-primary">{Math.max(...trainingMetrics.reward).toFixed(2)}</p>
        </div>
        <div className="bg-white/50 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-sm text-dark/70 mb-1">最小 Loss</h3>
          <p className="text-xl font-bold text-secondary">{Math.min(...trainingMetrics.loss).toFixed(4)}</p>
        </div>
        <div className="bg-white/50 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-sm text-dark/70 mb-1">最终 Advantage</h3>
          <p className="text-xl font-bold text-accent">{trainingMetrics.advantage[trainingMetrics.advantage.length - 1].toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
};

export default DRLTrainingData;
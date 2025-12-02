import React, { useRef, useEffect } from 'react';
import * as echarts from 'echarts';
import { hyperparameters } from '../data/mockData';

const HyperparameterComparison: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // 初始化图表
    chartInstance.current = echarts.init(chartRef.current);

    // 数据处理：按参数名分组
    const paramGroups: Record<string, typeof hyperparameters> = {};
    hyperparameters.forEach(param => {
      if (!paramGroups[param.name]) {
        paramGroups[param.name] = [];
      }
      paramGroups[param.name].push(param);
    });

    // 提取参数名和性能数据
    const paramNames = Object.keys(paramGroups);
    const series = paramNames.map(paramName => {
      const params = paramGroups[paramName];
      return {
        name: paramName,
        type: 'radar',
        data: params.map(param => ({
          value: [param.performance, param.performance, param.performance, param.performance, param.performance],
          name: `${param.name}: ${param.value}`,
          paramValue: param.value
        }))
      };
    });

    // 图表配置
    const option: echarts.EChartsOption = {
      title: {
        text: '超参数对比分析',
        left: 'center',
        textStyle: {
          color: '#1e293b',
          fontSize: 16,
          fontWeight: 'bold'
        }
      },
      tooltip: {
        trigger: 'item',
        formatter: function(params: any) {
          return `
            <div style="padding: 8px;">
              <h4 style="margin: 0 0 4px 0; font-weight: bold; color: ${params.color}">${params.name}</h4>
              <p style="margin: 0; font-size: 12px;">性能得分: ${params.value[0]}</p>
            </div>
          `;
        }
      },
      radar: {
        indicator: [
          { name: '性能指标1', max: 100 },
          { name: '性能指标2', max: 100 },
          { name: '性能指标3', max: 100 },
          { name: '性能指标4', max: 100 },
          { name: '性能指标5', max: 100 }
        ],
        splitArea: {
          areaStyle: {
            color: ['rgba(99, 102, 241, 0.1)', 'rgba(139, 92, 246, 0.1)', 'rgba(236, 72, 153, 0.1)', 'rgba(16, 185, 129, 0.1)', 'rgba(245, 158, 11, 0.1)']
          }
        },
        axisLine: {
          lineStyle: {
            color: '#cbd5e1'
          }
        },
        splitLine: {
          lineStyle: {
            color: '#e2e8f0'
          }
        }
      },
      series: [
        {
          name: '超参数性能',
          type: 'radar',
          data: Object.values(paramGroups).flatMap(params => 
            params.map(param => ({
              value: [param.performance, param.performance, param.performance, param.performance, param.performance],
              name: `${param.name}: ${param.value}`,
              itemStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                  { offset: 0, color: '#6366f1' },
                  { offset: 1, color: '#8b5cf6' }
                ])
              },
              areaStyle: {
                opacity: 0.3
              }
            }))
          )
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
  }, []);

  return (
    <div className="glass-card p-6 rounded-xl mb-6">
      <h2 className="text-xl font-bold text-dark mb-6">超参数对比</h2>
      
      {/* ECharts 容器 */}
      <div 
        ref={chartRef} 
        className="w-full h-96 bg-white/20 rounded-lg backdrop-blur-sm"
      ></div>
      
      {/* 超参数说明 */}
      <div className="mt-6 bg-white/20 p-4 rounded-lg backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-dark mb-3">超参数说明</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-semibold text-dark mb-2">学习率</h4>
            <p className="text-sm text-dark/70">控制模型参数更新的步长，影响收敛速度和最终性能。</p>
          </div>
          <div>
            <h4 className="font-semibold text-dark mb-2">批次大小</h4>
            <p className="text-sm text-dark/70">每次训练使用的数据样本数量，影响训练稳定性和计算效率。</p>
          </div>
          <div>
            <h4 className="font-semibold text-dark mb-2">gamma</h4>
            <p className="text-sm text-dark/70">折扣因子，控制未来奖励的权重，影响长期策略的学习。</p>
          </div>
          <div>
            <h4 className="font-semibold text-dark mb-2">lambda</h4>
            <p className="text-sm text-dark/70">GAE参数，平衡偏差和方差，影响优势函数的估计精度。</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HyperparameterComparison;
import React, { useRef, useEffect } from 'react';
import * as echarts from 'echarts';
import { rewardComponents } from '../data/mockData';

const RewardFunction: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // 初始化图表
    chartInstance.current = echarts.init(chartRef.current);

    // 图表配置
    const option: echarts.EChartsOption = {
      title: {
        text: 'Reward 函数组成',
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
          type: 'shadow'
        },
        formatter: function(params: any) {
          const param = params[0];
          return `
            <div style="padding: 8px;">
              <h4 style="margin: 0 0 4px 0; font-weight: bold; color: ${param.color}">${param.name}</h4>
              <p style="margin: 0; font-size: 12px;">值: ${param.value}</p>
              <p style="margin: 0; font-size: 12px;">描述: ${rewardComponents.find(r => r.name === param.name)?.description}</p>
            </div>
          `;
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '10%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: rewardComponents.map(comp => comp.name),
        axisLabel: {
          color: '#64748b',
          rotate: 45
        },
        axisLine: {
          lineStyle: {
            color: '#cbd5e1'
          }
        }
      },
      yAxis: {
        type: 'value',
        name: '奖励值',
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
          name: 'Reward 组成',
          type: 'bar',
          data: rewardComponents.map(comp => comp.value),
          itemStyle: {
            color: function(params: any) {
              // 根据值的正负设置不同颜色
              return params.value >= 0 ? '#10b981' : '#ef4444';
            },
            borderRadius: [4, 4, 0, 0]
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: '{c}',
            color: '#64748b'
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
  }, []);

  return (
    <div className="glass-card p-6 rounded-xl mb-6">
      <h2 className="text-xl font-bold text-dark mb-6">Reward 函数展示</h2>
      
      {/* ECharts 容器 */}
      <div 
        ref={chartRef} 
        className="w-full h-80 bg-white/20 rounded-lg backdrop-blur-sm"
      ></div>
      
      {/* Reward 函数说明 */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-dark mb-3">函数定义</h3>
          <p className="text-sm text-dark/70 font-mono">
            Reward = 时间奖励 + 约束违反惩罚 + 模块空闲惩罚 + 路径匹配奖励
          </p>
        </div>
        <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-dark mb-3">设计原则</h3>
          <ul className="text-sm text-dark/70 space-y-1">
            <li>• 鼓励快速完成任务（时间奖励）</li>
            <li>• 惩罚违反工艺约束的行为</li>
            <li>• 避免腔室长期空闲</li>
            <li>• 引导智能体遵循最优工艺路径</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RewardFunction;
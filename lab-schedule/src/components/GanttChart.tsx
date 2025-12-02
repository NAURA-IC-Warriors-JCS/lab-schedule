import React, { useRef, useEffect } from 'react';
import * as echarts from 'echarts';
import { ganttTasks } from '../data/mockData';

const GanttChart: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // 初始化图表
    chartInstance.current = echarts.init(chartRef.current);

    // 数据处理
    const wafers = [...new Set(ganttTasks.map(task => task.waferId))];
    const chambers = [...new Set(ganttTasks.map(task => task.chamber))];
    
    // 任务类型颜色映射
    const taskTypeColors = {
      A: '#6366f1',
      B: '#8b5cf6',
      C: '#ec4899',
      D: '#10b981'
    };

    // 图表配置
    const option: echarts.EChartsOption = {
      title: {
        text: '甘特图调度结果',
        left: 'center',
        textStyle: {
          color: '#1e293b',
          fontSize: 16,
          fontWeight: 'bold'
        }
      },
      tooltip: {
        trigger: 'axis',
        formatter: function(params: any) {
          const task = params[0];
          return `
            <div style="padding: 8px;">
              <h4 style="margin: 0 0 4px 0; font-weight: bold; color: ${task.color}">${task.data.waferId}</h4>
              <p style="margin: 0; font-size: 12px;">任务类型: ${task.data.taskType}</p>
              <p style="margin: 0; font-size: 12px;">腔室: ${task.data.chamber}</p>
              <p style="margin: 0; font-size: 12px;">开始时间: ${task.data.startTime}s</p>
              <p style="margin: 0; font-size: 12px;">结束时间: ${task.data.endTime}s</p>
              <p style="margin: 0; font-size: 12px;">持续时间: ${task.data.duration}s</p>
            </div>
          `;
        }
      },
      grid: {
        left: '10%',
        right: '4%',
        bottom: '15%',
        containLabel: true
      },
      xAxis: {
        type: 'value',
        name: '时间 (s)',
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
      yAxis: {
        type: 'category',
        data: wafers,
        name: 'Wafer ID',
        nameTextStyle: {
          color: '#64748b'
        },
        axisLine: {
          lineStyle: {
            color: '#cbd5e1'
          }
        },
        axisLabel: {
          color: '#64748b'
        }
      },
      series: wafers.map((waferId, index) => {
        const waferTasks = ganttTasks.filter(task => task.waferId === waferId);
        
        return {
          name: waferId,
          type: 'bar',
          data: waferTasks.map(task => ({
            value: [task.startTime, task.endTime - task.startTime, task.waferId],
            chamber: task.chamber,
            taskType: task.taskType,
            startTime: task.startTime,
            endTime: task.endTime,
            duration: task.duration
          })),
          itemStyle: {
            color: (params: any) => taskTypeColors[params.data.taskType]
          },
          barGap: 0,
          barCategoryGap: '20%',
          label: {
            show: true,
            position: 'inside',
            formatter: (params: any) => params.data.taskType,
            color: '#fff',
            fontSize: 10,
            fontWeight: 'bold'
          }
        };
      })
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
      <h2 className="text-xl font-bold text-dark mb-6">甘特图调度结果</h2>
      
      {/* ECharts 容器 */}
      <div 
        ref={chartRef} 
        className="w-full h-96 bg-white/20 rounded-lg backdrop-blur-sm"
      ></div>
      
      {/* 图例 */}
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-primary"></div>
          <span className="text-sm text-dark">Task A</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-secondary"></div>
          <span className="text-sm text-dark">Task B</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-accent"></div>
          <span className="text-sm text-dark">Task C</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500"></div>
          <span className="text-sm text-dark">Task D</span>
        </div>
      </div>
    </div>
  );
};

export default GanttChart;
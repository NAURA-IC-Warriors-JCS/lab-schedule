import React, { useState } from 'react';
import { processPaths } from '../data/mockData';

const RecipePathViewer: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="glass-card p-6 rounded-xl mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-dark">工艺路径展示</h2>
        <button 
          onClick={() => setExpanded(!expanded)}
          className="bg-white/50 text-dark px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2"
        >
          {expanded ? '收起' : '展开'} 
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
      </div>

      {/* 工艺路径 */}
      <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm mb-4">
        <h3 className="text-lg font-semibold text-dark mb-3">工艺路径 P</h3>
        <div className="flex flex-wrap items-center gap-3">
          {processPaths.map((step, index) => (
            <div 
              key={index} 
              className="flex items-center gap-2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-lg shadow-md"
            >
              <span className="font-bold">{step.chamber}</span>
              <span className="text-sm opacity-80">[{step.time}s]</span>
            </div>
          ))}
        </div>
      </div>

      {/* 清洁触发规则 */}
      {expanded && (
        <div className="bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-dark mb-3">清洁触发规则</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-semibold text-dark">时间触发</h4>
                <p className="text-sm text-dark/70">腔室连续工作超过 120s 时触发清洁</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-semibold text-dark">数量触发</h4>
                <p className="text-sm text-dark/70">腔室处理 wafer 数量达到 20 片时触发清洁</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-semibold text-dark">状态触发</h4>
                <p className="text-sm text-dark/70">腔室温度超过阈值或压力异常时触发清洁</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0"></div>
              <div>
                <h4 className="font-semibold text-dark">工艺切换触发</h4>
                <p className="text-sm text-dark/70">更换工艺类型时触发清洁</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 工艺路径统计 */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-white/50 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-sm text-dark/70 mb-1">总工艺步骤</h3>
          <p className="text-xl font-bold text-primary">{processPaths.length}</p>
        </div>
        <div className="bg-white/50 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-sm text-dark/70 mb-1">总工艺时间</h3>
          <p className="text-xl font-bold text-secondary">{processPaths.reduce((sum, step) => sum + step.time, 0)}s</p>
        </div>
        <div className="bg-white/50 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-sm text-dark/70 mb-1">平均步骤时间</h3>
          <p className="text-xl font-bold text-accent">{Math.round(processPaths.reduce((sum, step) => sum + step.time, 0) / processPaths.length)}s</p>
        </div>
      </div>
    </div>
  );
};

export default RecipePathViewer;
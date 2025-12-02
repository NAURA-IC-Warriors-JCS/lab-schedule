import React, { useState } from 'react';
import { clusterTopology, chamberStatusColors, chamberStatusText } from '../data/mockData';
import { ChamberState } from '../types';

const ClusterVisualization: React.FC = () => {
  // 模拟腔室状态数据
  const [chamberStates, setChamberStates] = useState<ChamberState[]>([
    { id: 'PM1', status: 0, idleTime: 10, lastType: 'A', processedCount: 5 },
    { id: 'PM2', status: 1, idleTime: 0, lastType: 'B', processedCount: 3 },
    { id: 'PM3', status: 0, idleTime: 5, lastType: 'C', processedCount: 4 },
    { id: 'PM4', status: 1, idleTime: 0, lastType: 'D', processedCount: 6 },
    { id: 'PM5', status: 0, idleTime: 8, lastType: 'A', processedCount: 2 },
    { id: 'PM6', status: 1, idleTime: 0, lastType: 'B', processedCount: 7 },
    { id: 'PM7', status: 2, idleTime: 0, lastType: 'C', processedCount: 1 },
    { id: 'PM8', status: 2, idleTime: 0, lastType: 'D', processedCount: 0 },
    { id: 'PM9', status: 2, idleTime: 0, lastType: 'A', processedCount: 0 },
    { id: 'PM10', status: 2, idleTime: 0, lastType: 'B', processedCount: 0 },
    { id: 'LLA', status: 0, idleTime: 15, lastType: 'load', processedCount: 10 },
    { id: 'LLB', status: 0, idleTime: 20, lastType: 'load', processedCount: 8 },
    { id: 'LLC', status: 0, idleTime: 25, lastType: 'unload', processedCount: 6 },
    { id: 'LLD', status: 0, idleTime: 30, lastType: 'unload', processedCount: 4 }
  ]);

  const [hoveredChamber, setHoveredChamber] = useState<string | null>(null);
  const [highlightedPath, setHighlightedPath] = useState<string[]>([]);

  // 模拟机械臂移动路径
  const handlePlayAnimation = () => {
    const path = ['PM1', 'PM2', 'PM3', 'PM4', 'LLA', 'PM4', 'PM3', 'PM2', 'PM1'];
    setHighlightedPath(path);
    
    // 动画效果
    let index = 0;
    const interval = setInterval(() => {
      if (index < path.length - 1) {
        setHighlightedPath(path.slice(0, index + 2));
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => setHighlightedPath([]), 1000);
      }
    }, 500);
  };

  // 获取腔室状态
  const getChamberState = (chamberId: string) => {
    return chamberStates.find(chamber => chamber.id === chamberId) || {
      id: chamberId,
      status: 0,
      idleTime: 0,
      lastType: '',
      processedCount: 0
    };
  };

  return (
    <div className="glass-card p-6 rounded-xl mb-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-dark">Cluster Tool 设备可视化</h2>
        <button 
          onClick={handlePlayAnimation}
          className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-300"
        >
          播放调度动画
        </button>
      </div>

      {/* SVG 可视化区域 */}
      <div className="relative bg-white/20 rounded-lg p-4 backdrop-blur-sm">
        <svg 
          width="600" 
          height="500" 
          viewBox="0 0 600 500" 
          className="mx-auto"
        >
          {/* 绘制连接线条 */}
          {clusterTopology.connections.map((conn, index) => {
            const from = clusterTopology.chambers.find(c => c.id === conn.from) || clusterTopology.arms.find(a => a.id === conn.from);
            const to = clusterTopology.chambers.find(c => c.id === conn.to) || clusterTopology.arms.find(a => a.id === conn.to);
            
            if (!from || !to) return null;
            
            // 检查是否在高亮路径中
            const isHighlighted = highlightedPath.includes(conn.from) && highlightedPath.includes(conn.to);
            
            return (
              <line
                key={index}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isHighlighted ? '#ec4899' : '#cbd5e1'}
                strokeWidth={isHighlighted ? 4 : 2}
                strokeDasharray={isHighlighted ? 'none' : '5,5'}
                opacity={0.6}
              />
            );
          })}

          {/* 绘制腔室 */}
          {clusterTopology.chambers.map((chamber) => {
            const state = getChamberState(chamber.id);
            const isHovered = hoveredChamber === chamber.id;
            
            return (
              <g key={chamber.id}>
                <circle
                  cx={chamber.x}
                  cy={chamber.y}
                  r={30}
                  fill={chamberStatusColors[state.status]}
                  stroke="white"
                  strokeWidth={isHovered ? 4 : 2}
                  opacity={0.8}
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredChamber(chamber.id)}
                  onMouseLeave={() => setHoveredChamber(null)}
                />
                <text
                  x={chamber.x}
                  y={chamber.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                >
                  {chamber.id}
                </text>
                {/* 状态指示器 */}
                <circle
                  cx={chamber.x + 25}
                  cy={chamber.y - 25}
                  r={8}
                  fill={state.status === 0 ? '#10b981' : state.status === 1 ? '#3b82f6' : '#ef4444'}
                  stroke="white"
                  strokeWidth={2}
                />
              </g>
            );
          })}

          {/* 绘制机械臂 */}
          {clusterTopology.arms.map((arm) => (
            <g key={arm.id}>
              <circle
                cx={arm.x}
                cy={arm.y}
                r={20}
                fill="#64748b"
                stroke="white"
                strokeWidth={2}
                opacity={0.8}
              />
              <text
                x={arm.x}
                y={arm.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="12"
                fontWeight="bold"
              >
                {arm.id}
              </text>
              {/* 机械臂范围 */}
              <circle
                cx={arm.x}
                cy={arm.y}
                r={150}
                fill="none"
                stroke="#64748b"
                strokeWidth={1}
                strokeDasharray="10,10"
                opacity={0.3}
              />
            </g>
          ))}
        </svg>

        {/* 腔室信息悬浮窗 */}
        {hoveredChamber && (
          <div className="absolute bg-white p-4 rounded-lg shadow-xl border border-gray-200 z-10">
            {(() => {
              const chamber = getChamberState(hoveredChamber);
              return (
                <>
                  <h3 className="font-bold text-dark mb-2">{chamber.id}</h3>
                  <p className="text-sm">状态: <span className="font-semibold">{chamberStatusText[chamber.status]}</span></p>
                  <p className="text-sm">空闲时间: <span className="font-semibold">{chamber.idleTime}s</span></p>
                  <p className="text-sm">上次类型: <span className="font-semibold">{chamber.lastType}</span></p>
                  <p className="text-sm">处理数量: <span className="font-semibold">{chamber.processedCount}</span></p>
                </>
              );
            })()}
          </div>
        )}
      </div>

      {/* 图例 */}
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500"></div>
          <span className="text-sm text-dark">空闲</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-blue-500"></div>
          <span className="text-sm text-dark">占用</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-red-500"></div>
          <span className="text-sm text-dark">故障</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-gray-500"></div>
          <span className="text-sm text-dark">机械臂</span>
        </div>
      </div>
    </div>
  );
};

export default ClusterVisualization;
import React from 'react';
import { actionSpaces } from '../data/mockData';

const ActionSpaceView: React.FC = () => {
  return (
    <div className="glass-card p-6 rounded-xl mb-6">
      <h2 className="text-xl font-bold text-dark mb-6 text-center">多智能体动作空间</h2>
      
      {/* 动作空间卡片网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {actionSpaces.map((action, index) => (
          <div 
            key={index} 
            className={`p-4 rounded-lg backdrop-blur-sm transition-all duration-300 hover:shadow-lg ${action.type === 'trigger' ? 'bg-gradient-to-r from-primary/20 to-secondary/20' : 'bg-gradient-to-r from-green-500/20 to-blue-500/20'}`}
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-lg font-semibold text-dark">{action.name}</h3>
              <span 
                className={`px-2 py-1 rounded-full text-xs font-bold ${action.type === 'trigger' ? 'bg-primary text-white' : 'bg-green-500 text-white'}`}
              >
                {action.type === 'trigger' ? '触发式' : '连续式'}
              </span>
            </div>
            <p className="text-sm text-dark/70">{action.description}</p>
            {/* 动作图标 */}
            <div className="mt-3 flex justify-center">
              <svg 
                width="40" 
                height="40" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke={action.type === 'trigger' ? '#6366f1' : '#10b981'} 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                {action.name === 'Pick' && <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>}
                {action.name === 'Place' && <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>}
                {action.name === 'Process' && <circle cx="12" cy="12" r="10"></circle>}
                {action.name === 'Move' && <polyline points="5 9 2 12 5 15"></polyline>}
                {action.name === 'Pump' && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>}
                {action.name === 'Vent' && <path d="M2 12h20M12 2v20"></path>}
              </svg>
            </div>
          </div>
        ))}
      </div>
      
      {/* 图例 */}
      <div className="flex justify-center gap-6 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-primary"></div>
          <span className="text-sm text-dark">触发式动作</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500"></div>
          <span className="text-sm text-dark">连续式动作</span>
        </div>
      </div>
      
      {/* 动作说明 */}
      <div className="mt-6 bg-white/20 p-4 rounded-lg backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-dark mb-3">动作说明</h3>
        <ul className="text-sm text-dark/70 space-y-1">
          <li>• 触发式动作：瞬间完成，如Pick、Place、Pump、Vent</li>
          <li>• 连续式动作：持续一段时间，如Process、Move</li>
          <li>• 智能体根据环境状态选择最优动作序列</li>
          <li>• 动作空间设计考虑了Cluster Tool的实际操作约束</li>
        </ul>
      </div>
    </div>
  );
};

export default ActionSpaceView;
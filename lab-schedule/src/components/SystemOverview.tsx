import React from 'react';
import { systemFlowData } from '../data/mockData';

const SystemOverview: React.FC = () => {
  return (
    <div className="glass-card p-6 rounded-xl mb-6">
      <h2 className="text-xl font-bold text-dark mb-6 text-center">系统总览</h2>
      
      {/* 流程图容器 */}
      <div className="relative flex items-center justify-between flex-wrap gap-4 px-4">
        {systemFlowData.map((step, index) => (
          <React.Fragment key={step.id}>
            {/* 流程节点 */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer">
                {step.name}
              </div>
              <p className="mt-2 text-sm text-center text-dark/80 max-w-24">{step.description}</p>
            </div>
            
            {/* 连接箭头（最后一个节点没有箭头） */}
            {index < systemFlowData.length - 1 && (
              <svg className="flex-shrink-0" width="80" height="20" viewBox="0 0 80 20">
                <defs>
                  <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <line 
                  x1="0" 
                  y1="10" 
                  x2="60" 
                  y2="10" 
                  stroke="url(#arrowGradient)" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                />
                <polygon 
                  points="60,5 80,10 60,15" 
                  fill="url(#arrowGradient)"
                />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>
      
      {/* 流程描述 */}
      <div className="mt-8 p-4 bg-white/20 rounded-lg backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-dark mb-2">系统流程说明</h3>
        <p className="text-sm text-dark/70 leading-relaxed">
          本系统采用大语言模型（LLM）进行数据结构化处理，将原始文本转换为结构化的设备状态数据。
          随后，数据进入仿真环境（Env），通过近端策略优化（PPO）算法进行强化学习训练，
          最终对调度结果进行分析和评估，生成最优的Cluster Tool调度策略。
        </p>
      </div>
    </div>
  );
};

export default SystemOverview;
import React from 'react';

const TitleHeader: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-xl mb-6 glass-card">
      {/* 蓝紫渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-90"></div>
      
      {/* 装饰性光斑 */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-white opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white opacity-20 rounded-full blur-3xl"></div>
      
      {/* 内容 */}
      <div className="relative z-10 p-8 md:p-12 text-center">
        <h1 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
          基于 LLM+DRL 的集成电路 Cluster Tool 调度策略设计
        </h1>
        <div className="text-lg md:text-xl text-white/90 flex flex-col md:flex-row items-center justify-center gap-2">
          <span>团队：IC Warriors</span>
          <span className="hidden md:inline">|</span>
          <span>成员：张跃凯 / 刘芳竹 / 何俊佚</span>
        </div>
      </div>
    </div>
  );
};

export default TitleHeader;
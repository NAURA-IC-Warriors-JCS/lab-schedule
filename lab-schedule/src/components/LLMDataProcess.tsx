import React from 'react';
import { llmDataProcess } from '../data/mockData';

const LLMDataProcess: React.FC = () => {
  return (
    <div className="glass-card p-6 rounded-xl mb-6">
      <h2 className="text-xl font-bold text-dark mb-6 text-center">LLM 数据处理模块</h2>
      
      <div className="relative flex flex-col md:flex-row gap-6 items-center justify-center">
        {/* 输入原始文本 */}
        <div className="w-full md:w-1/2 bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-dark mb-3 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-primary"></span>
            输入原始文本
          </h3>
          <div className="bg-dark/80 text-white p-4 rounded-lg font-mono text-sm overflow-auto max-h-60">
            {llmDataProcess.input}
          </div>
        </div>
        
        {/* 连接线 */}
        <svg 
          className="hidden md:block" 
          width="80" 
          height="20" 
          viewBox="0 0 80 20"
        >
          <defs>
            <linearGradient id="llmArrowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <line 
            x1="0" 
            y1="10" 
            x2="60" 
            y2="10" 
            stroke="url(#llmArrowGradient)" 
            strokeWidth="3" 
            strokeLinecap="round"
          />
          <polygon 
            points="60,5 80,10 60,15" 
            fill="url(#llmArrowGradient)"
          />
        </svg>
        
        {/* 输出JSON结构 */}
        <div className="w-full md:w-1/2 bg-white/20 p-4 rounded-lg backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-dark mb-3 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-secondary"></span>
            输出JSON状态结构
          </h3>
          <div className="bg-dark/80 text-white p-4 rounded-lg font-mono text-sm overflow-auto max-h-60">
            <pre className="whitespace-pre-wrap">
              {JSON.stringify(llmDataProcess.output, null, 2)}
            </pre>
          </div>
        </div>
      </div>
      
      {/* 处理说明 */}
      <div className="mt-6 bg-white/20 p-4 rounded-lg backdrop-blur-sm">
        <h3 className="text-lg font-semibold text-dark mb-3">数据处理说明</h3>
        <div className="space-y-2 text-sm text-dark/70">
          <p>• LLM 将非结构化的文本描述转换为结构化的设备状态数据</p>
          <p>• 提取腔室状态（空闲/占用/故障）、机械臂位置和状态</p>
          <p>• 解析工艺路径，生成可执行的调度指令</p>
          <p>• 输出格式符合仿真环境的输入要求，可直接用于DRL训练</p>
        </div>
      </div>
    </div>
  );
};

export default LLMDataProcess;
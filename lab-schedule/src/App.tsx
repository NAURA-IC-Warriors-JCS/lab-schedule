import React from 'react';
import TitleHeader from './components/TitleHeader';
import SystemOverview from './components/SystemOverview';
import ClusterVisualization from './components/ClusterVisualization';
import DRLTrainingData from './components/DRLTrainingData';
import GanttChart from './components/GanttChart';
import RecipePathViewer from './components/RecipePathViewer';
import LLMDataProcess from './components/LLMDataProcess';
import RewardFunction from './components/RewardFunction';
import ActionSpaceView from './components/ActionSpaceView';
import HyperparameterComparison from './components/HyperparameterComparison';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* 首页标题区 */}
        <TitleHeader />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧列 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 系统总览模块 */}
            <SystemOverview />
            
            {/* Cluster Tool 设备可视化 */}
            <ClusterVisualization />
            
            {/* DRL 训练数据展示 */}
            <DRLTrainingData />
            
            {/* 甘特图调度结果 */}
            <GanttChart />
          </div>
          
          {/* 右侧列 */}
          <div className="space-y-6">
            {/* 工艺路径展示 */}
            <RecipePathViewer />
            
            {/* LLM 数据处理模块 */}
            <LLMDataProcess />
            
            {/* Reward 函数展示 */}
            <RewardFunction />
            
            {/* 多智能体动作空间 */}
            <ActionSpaceView />
            
            {/* 超参数对比 */}
            <HyperparameterComparison />
          </div>
        </div>
        
        {/* 页脚 */}
        <footer className="mt-12 text-center text-sm text-dark/60">
          <p>© 2025 IC Warriors 团队. 基于 LLM+DRL 的集成电路 Cluster Tool 调度策略设计.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
import { 
  ClusterTopology, 
  TrainingMetrics, 
  GanttTask, 
  LLMDataProcess, 
  RewardComponent, 
  ActionSpace, 
  Hyperparameter, 
  ProcessPath 
} from '../types';

// 系统总览流程图数据
export const systemFlowData = [
  { id: 'llm', name: 'LLM', description: '大语言模型' },
  { id: 'data', name: '数据处理', description: '数据结构化' },
  { id: 'env', name: '环境 Env', description: '仿真环境' },
  { id: 'ppo', name: 'PPO', description: '强化学习算法' },
  { id: 'analysis', name: '结果分析', description: '调度结果评估' }
];

// Cluster Tool 设备拓扑数据
export const clusterTopology: ClusterTopology = {
  chambers: [
    { id: 'PM1', x: 100, y: 100, type: 'process' },
    { id: 'PM2', x: 200, y: 100, type: 'process' },
    { id: 'PM3', x: 300, y: 100, type: 'process' },
    { id: 'PM4', x: 400, y: 100, type: 'process' },
    { id: 'PM5', x: 100, y: 250, type: 'process' },
    { id: 'PM6', x: 200, y: 250, type: 'process' },
    { id: 'PM7', x: 300, y: 250, type: 'process' },
    { id: 'PM8', x: 400, y: 250, type: 'process' },
    { id: 'PM9', x: 100, y: 400, type: 'process' },
    { id: 'PM10', x: 200, y: 400, type: 'process' },
    { id: 'LLA', x: 500, y: 150, type: 'loadlock' },
    { id: 'LLB', x: 500, y: 300, type: 'loadlock' },
    { id: 'LLC', x: 500, y: 450, type: 'loadlock' },
    { id: 'LLD', x: 0, y: 250, type: 'loadlock' }
  ],
  arms: [
    { 
      id: 'Arm1', 
      x: 250, 
      y: 175, 
      reachableChambers: ['PM1', 'PM2', 'PM3', 'PM4', 'LLA'] 
    },
    { 
      id: 'Arm2', 
      x: 250, 
      y: 325, 
      reachableChambers: ['PM5', 'PM6', 'PM7', 'PM8', 'PM9', 'PM10', 'LLB', 'LLC', 'LLD'] 
    }
  ],
  connections: [
    { from: 'PM1', to: 'PM2', distance: 100 },
    { from: 'PM2', to: 'PM3', distance: 100 },
    { from: 'PM3', to: 'PM4', distance: 100 },
    { from: 'PM4', to: 'LLA', distance: 100 },
    { from: 'PM5', to: 'PM6', distance: 100 },
    { from: 'PM6', to: 'PM7', distance: 100 },
    { from: 'PM7', to: 'PM8', distance: 100 },
    { from: 'PM8', to: 'LLB', distance: 100 },
    { from: 'PM9', to: 'PM10', distance: 100 },
    { from: 'PM10', to: 'LLC', distance: 300 },
    { from: 'PM5', to: 'LLD', distance: 100 },
    { from: 'Arm1', to: 'PM1', distance: 150 },
    { from: 'Arm1', to: 'PM4', distance: 150 },
    { from: 'Arm1', to: 'LLA', distance: 250 },
    { from: 'Arm2', to: 'PM5', distance: 150 },
    { from: 'Arm2', to: 'PM10', distance: 50 },
    { from: 'Arm2', to: 'LLD', distance: 250 }
  ]
};

// DRL 训练数据
export const trainingMetrics: TrainingMetrics = {
  reward: Array.from({ length: 100 }, (_, i) => -100 + Math.log(i + 1) * 30 + Math.random() * 5),
  loss: Array.from({ length: 100 }, (_, i) => 2 * Math.exp(-i / 20) + Math.random() * 0.1),
  advantage: Array.from({ length: 100 }, (_, i) => 10 * Math.exp(-i / 30) + Math.random() * 0.5)
};

// 甘特图调度结果数据
export const ganttTasks: GanttTask[] = [
  { id: 'task1', waferId: 'Wafer1', taskType: 'A', chamber: 'PM1', startTime: 0, endTime: 10, duration: 10 },
  { id: 'task2', waferId: 'Wafer1', taskType: 'B', chamber: 'PM2', startTime: 10, endTime: 20, duration: 10 },
  { id: 'task3', waferId: 'Wafer1', taskType: 'C', chamber: 'PM3', startTime: 20, endTime: 30, duration: 10 },
  { id: 'task4', waferId: 'Wafer1', taskType: 'D', chamber: 'PM4', startTime: 30, endTime: 40, duration: 10 },
  { id: 'task5', waferId: 'Wafer2', taskType: 'A', chamber: 'PM5', startTime: 0, endTime: 15, duration: 15 },
  { id: 'task6', waferId: 'Wafer2', taskType: 'B', chamber: 'PM6', startTime: 15, endTime: 30, duration: 15 },
  { id: 'task7', waferId: 'Wafer2', taskType: 'C', chamber: 'PM7', startTime: 30, endTime: 45, duration: 15 },
  { id: 'task8', waferId: 'Wafer2', taskType: 'D', chamber: 'PM8', startTime: 45, endTime: 60, duration: 15 },
  { id: 'task9', waferId: 'Wafer3', taskType: 'A', chamber: 'PM1', startTime: 10, endTime: 20, duration: 10 },
  { id: 'task10', waferId: 'Wafer3', taskType: 'B', chamber: 'PM2', startTime: 20, endTime: 30, duration: 10 },
  { id: 'task11', waferId: 'Wafer3', taskType: 'C', chamber: 'PM3', startTime: 30, endTime: 40, duration: 10 },
  { id: 'task12', waferId: 'Wafer3', taskType: 'D', chamber: 'PM4', startTime: 40, endTime: 50, duration: 10 }
];

// 工艺路径数据
export const processPaths: ProcessPath[] = [
  { chamber: 'PM7', time: 10 },
  { chamber: 'PM8', time: 15 },
  { chamber: 'PM6', time: 12 },
  { chamber: 'PM5', time: 18 },
  { chamber: 'PM3', time: 20 },
  { chamber: 'PM4', time: 15 },
  { chamber: 'PM2', time: 10 },
  { chamber: 'PM1', time: 12 }
];

// LLM 数据处理示例
export const llmDataProcess: LLMDataProcess = {
  input: 'Cluster Tool包含14个腔室：PM1-PM10和LLA-LLD。当前状态：PM1、PM3、PM5空闲，PM2、PM4、PM6占用，PM7-PM10故障。机械臂Arm1位于PM2，Arm2位于PM6。工艺路径为PM7→PM8→PM6→PM5→PM3→PM4→PM2→PM1。',
  output: {
    chambers: [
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
    ],
    arms: [
      { id: 'Arm1', position: 'PM2', busy: true, carrying: true },
      { id: 'Arm2', position: 'PM6', busy: false, carrying: false }
    ],
    processPath: processPaths
  }
};

// Reward 函数组成
export const rewardComponents: RewardComponent[] = [
  { name: '时间奖励', value: -50, description: '负耗时，鼓励快速完成' },
  { name: '约束违反惩罚', value: -100, description: '违反工艺约束的惩罚' },
  { name: '模块空闲惩罚', value: -20, description: '腔室长期空闲的惩罚' },
  { name: '路径匹配奖励', value: 30, description: '遵循最优工艺路径的奖励' }
];

// 动作空间数据
export const actionSpaces: ActionSpace[] = [
  { name: 'Pick', type: 'trigger', description: '从腔室拾取wafer' },
  { name: 'Place', type: 'trigger', description: '将wafer放置到腔室' },
  { name: 'Process', type: 'continuous', description: '处理wafer' },
  { name: 'Move', type: 'continuous', description: '移动机械臂' },
  { name: 'Pump', type: 'trigger', description: '抽真空' },
  { name: 'Vent', type: 'trigger', description: '通风' }
];

// 超参数对比数据
export const hyperparameters: Hyperparameter[] = [
  { name: '学习率', value: 0.001, performance: 85 },
  { name: '学习率', value: 0.0005, performance: 92 },
  { name: '学习率', value: 0.0001, performance: 88 },
  { name: '批次大小', value: 32, performance: 80 },
  { name: '批次大小', value: 64, performance: 88 },
  { name: '批次大小', value: 128, performance: 90 },
  { name: 'gamma', value: 0.9, performance: 75 },
  { name: 'gamma', value: 0.95, performance: 88 },
  { name: 'gamma', value: 0.99, performance: 93 },
  { name: 'lambda', value: 0.9, performance: 82 },
  { name: 'lambda', value: 0.95, performance: 90 },
  { name: 'lambda', value: 1.0, performance: 85 }
];

// 腔室状态颜色映射
export const chamberStatusColors = {
  0: '#10b981', // 空闲 - 绿色
  1: '#3b82f6', // 占用 - 蓝色
  2: '#ef4444'  // 故障 - 红色
};

// 腔室状态文本映射
export const chamberStatusText = {
  0: '空闲',
  1: '占用',
  2: '故障'
};
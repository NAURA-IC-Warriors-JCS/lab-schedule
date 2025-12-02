// 设备状态结构
export type ChamberState = {
  id: string;    // PM1, PM2, ..., LLA, LLB
  status: 0 | 1 | 2; // 0: 空闲, 1: 占用, 2: 故障
  idleTime: number;
  lastType: string;
  processedCount: number;
};

// 机械臂状态
export type ArmState = {
  id: string;
  position: string;   // 当前所在腔室
  busy: boolean;
  carrying: boolean;
};

// Wafer 工艺路径
export type ProcessPath = {
  chamber: string;
  time: number;
};

// DRL 训练数据
export type TrainingMetrics = {
  reward: number[];
  loss: number[];
  advantage: number[];
};

// 甘特图任务
export type GanttTask = {
  id: string;
  waferId: string;
  taskType: 'A' | 'B' | 'C' | 'D';
  chamber: string;
  startTime: number;
  endTime: number;
  duration: number;
};

// LLM 数据处理
export type LLMDataProcess = {
  input: string;
  output: {
    chambers: ChamberState[];
    arms: ArmState[];
    processPath: ProcessPath[];
  };
};

// Reward 函数组成
export type RewardComponent = {
  name: string;
  value: number;
  description: string;
};

// 动作空间
export type ActionSpace = {
  name: string;
  type: 'trigger' | 'continuous';
  description: string;
};

// 超参数
export type Hyperparameter = {
  name: string;
  value: number;
  performance: number;
};

// 集群设备拓扑
export type ClusterTopology = {
  chambers: Array<{
    id: string;
    x: number;
    y: number;
    type: 'process' | 'loadlock';
  }>;
  arms: Array<{
    id: string;
    x: number;
    y: number;
    reachableChambers: string[];
  }>;
  connections: Array<{
    from: string;
    to: string;
    distance: number;
  }>;
};

// 调度动画帧
export type AnimationFrame = {
  time: number;
  armStates: ArmState[];
  chamberStates: ChamberState[];
  highlightedPath: string[];
};
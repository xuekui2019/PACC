
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  CLIENTS = 'CLIENTS',
  EMERGENCY = 'EMERGENCY',
  LOGGING = 'LOGGING',
  SCENARIO_GUIDE = 'SCENARIO_GUIDE'
}

export type ContactLevel = '决策层' | '管理层' | '执行层';
export type UserPersona = '技术导向' | '效率至上' | '成本敏感' | '稳健保守';

// 4 Digitalizations + IT Infra + Training
export type ProductCategory = '工程数字化' | '生产数字化' | '营销数字化' | '行政数字化' | 'IT Infra' | '培训服务';

export interface InternalStaff {
  id: string;
  name: string;
  role: string;
  phone: string;
}

export interface PersonnelChangeEvent {
  type: '离职' | '组织调整' | '角色接替';
  date: string;
  description: string;
}

export interface ProductPhase {
  id: string;
  phaseName: string; // e.g., "第一期", "2023扩容"
  date: string;
  clientAlias: string; // 客户那边的叫法
  description: string; // 简单描述
  clientContactId: string; // 客户负责人
  projectManagerId: string; // 我方项目经理 (New)
  firstHandlerId: string;  // 第一担当
  secondHandlerId: string; // 第二担当
  supervisorId: string;    // 上司
  personnelChangeNote?: string; // 人员变动核心描述 (New)
  evolutionHistory?: PersonnelChangeEvent[]; // 变动履历细项 (New)
}

export interface CooperatedProduct {
  id: string;
  name: string; // 标准产品名称
  category: ProductCategory;
  phases: ProductPhase[]; // 每一期项目的履历
}

export interface Contact {
  id: string;
  name: string;
  role: string;
  phone: string;
  department: string;
  level: ContactLevel;
  influence: number;
  persona: UserPersona;
  attitude: '支持者' | '中立者' | '反对者';
  aspirations: string[];
  painPoints: string[];
  bestTimeToContact: string;
  reportTo?: string;
  influenceSource?: string;
  trustIndex: number;
  lastInteractionMood: 'Positive' | 'Neutral' | 'Negative';
  taboos: string[];
  socialPreference: string;
  careerMotivation: '升迁动力强' | '稳重求胜' | '专家导向' | '资源导向';
}

export interface Client {
  id: string;
  name: string;
  logo: string;
  industry: string;
  address: string;
  contacts: Contact[];
  internalStaff: InternalStaff[];
  products: CooperatedProduct[];
  lastVisit: string;
  status: 'Normal' | 'Alert' | 'Emergency';
  summary: string;
  digitalProgress: number; 
  cooperationYears: number;
  pendingTasks: Array<{ id: string; title: string; deadline: string; priority: 'H' | 'M' | 'L' }>;
}

export interface Incident {
  id: string;
  clientId: string;
  title: string;
  severity: 'High' | 'Medium' | 'Low';
  status: 'Active' | 'Resolved' | 'Pending';
  primaryHandler: string;
  startTime: string;
  description: string;
  updates: Array<{ time: string; text: string; user: string }>;
}

export interface Scenario {
  id: number;
  title: string;
  description: string;
  targetView: AppView;
}

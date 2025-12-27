
import { Client, Incident, Scenario, AppView } from './types';

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'C001',
    name: '厦门港务智能制造中心',
    logo: 'https://picsum.photos/100/100?random=11',
    industry: '智慧港口',
    address: '厦门市海沧区',
    lastVisit: '2023-11-20',
    status: 'Alert',
    digitalProgress: 65,
    cooperationYears: 4,
    summary: '省属重点项目，数字化转型示范点。当前面临 A1 云数据实时同步延迟，高层对此非常关注。',
    pendingTasks: [
      { id: 'T1', title: '示范工程月度汇报材料', deadline: '2023-12-15', priority: 'H' }
    ],
    internalStaff: [
      { id: 'S01', name: '王技术', role: '高级运维工程师', phone: '188-1111-2222' },
      { id: 'S02', name: '赵经理', role: '客户成功经理', phone: '188-3333-4444' },
      { id: 'S03', name: '刘总监', role: '技术支持部负责人', phone: '188-5555-6666' },
      { id: 'S04', name: '陈项目', role: '数字化项目经理', phone: '188-9999-0000' },
      { id: 'S05', name: '周PM', role: '资深项目经理', phone: '188-7777-8888' }
    ],
    contacts: [
      { 
        id: 'P03', name: '陈强', role: '中心副主任', phone: '137-0000-3333', department: '决策层', level: '决策层', influence: 5, persona: '稳健保守', attitude: '支持者',
        aspirations: ['省内标杆奖项'], painPoints: ['数据透明度不足'], bestTimeToContact: '上午 9:30', trustIndex: 92, lastInteractionMood: 'Positive',
        taboos: ['越级沟通'], socialPreference: '武夷岩茶', careerMotivation: '稳重求胜'
      },
      { 
        id: 'P02', name: '李娜', role: '信息科科长', phone: '139-0000-2222', department: 'IT部', level: '管理层', influence: 4, persona: '效率至上', attitude: '中立者',
        aspirations: ['系统无感运行'], painPoints: ['预算执行'], bestTimeToContact: '下午 4:30', trustIndex: 68, lastInteractionMood: 'Neutral',
        taboos: ['当众纠错'], socialPreference: '标准化论坛', careerMotivation: '升迁动力强'
      },
      { 
        id: 'P01', name: '张伟', role: '运维组长', phone: '138-0000-1111', department: '运维部', level: '执行层', influence: 3, persona: '技术导向', attitude: '支持者',
        aspirations: ['减少手工操作'], painPoints: ['告警过多'], bestTimeToContact: '随时', trustIndex: 85, lastInteractionMood: 'Positive',
        taboos: ['推诿责任'], socialPreference: '开源技术', careerMotivation: '专家导向'
      }
    ],
    products: [
      {
        id: 'PR01',
        name: 'A1 工程云平台',
        category: '工程数字化',
        phases: [
          {
            id: 'PH01',
            phaseName: '二期（当前）',
            date: '2023-01',
            clientAlias: '智慧港口全域监控基座',
            description: '全港口设备实时联动与边缘计算节点部署，实现秒级响应。',
            clientContactId: 'P02',
            projectManagerId: 'S04',
            firstHandlerId: 'S01',
            secondHandlerId: 'S02',
            supervisorId: 'S03',
            personnelChangeNote: '原一期PM李工离职，由陈项目接手。',
            evolutionHistory: [
              { type: '角色接替', date: '2022-12-15', description: '原PM李工办理离职，陈项目正式入场交接。' },
              { type: '组织调整', date: '2023-02-01', description: '运维团队由华东中心划归华南中心管辖。' }
            ]
          },
          {
            id: 'PH02',
            phaseName: '一期（履历）',
            date: '2021-05',
            clientAlias: '4号泊位自动化改造',
            description: '基础数据采集与单体设备联网测试。',
            clientContactId: 'P01',
            projectManagerId: 'S05',
            firstHandlerId: 'S01',
            secondHandlerId: 'S02',
            supervisorId: 'S03'
          }
        ]
      },
      {
        id: 'PR02',
        name: 'SS 精益排程工具',
        category: '生产数字化',
        phases: [
          {
            id: 'PH03',
            phaseName: '当前期',
            date: '2023-08',
            clientAlias: '泊位智能调度优化',
            description: 'AI辅助泊位计划自动排程，对接全系统生产日报。',
            clientContactId: 'P01',
            projectManagerId: 'S04',
            firstHandlerId: 'S01',
            secondHandlerId: 'S02',
            supervisorId: 'S03'
          }
        ]
      }
    ]
  }
];

export const MOCK_INCIDENTS: Incident[] = [
  {
    id: 'INC-1024',
    clientId: 'C001',
    title: '4号泊位实时看板响应超时',
    severity: 'High',
    status: 'Active',
    primaryHandler: '王技术',
    startTime: '2023-12-05 09:15',
    description: '服务器同步失败，导致车间实时看板数据出现延迟。',
    updates: [
      { time: '09:20', text: '系统监控检测到异常告警。', user: '系统自动' }
    ]
  }
];

export const SCENARIOS: Scenario[] = [
  { id: 1, title: '接手新客户', description: '快速理清正式汇报链与历史履历变动。', targetView: AppView.CLIENTS },
  { id: 5, title: '现场出事找不到人', description: '基于产品三级担当秒级定位人员。', targetView: AppView.EMERGENCY }
];

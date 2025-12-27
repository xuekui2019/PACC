
import React from 'react';
import { MOCK_CLIENTS, MOCK_INCIDENTS } from '../constants';

interface DashboardProps {
  onViewClient: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onViewClient }) => {
  return (
    <div className="p-4 space-y-6 animate-in fade-in duration-500">
      {/* Welcome & Stats */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">您好，客户经理</h2>
            <p className="text-slate-500 text-sm">这是您的 PACC 实时工作台。</p>
          </div>
          <div className="text-right">
            <span className="block text-xs text-slate-400 uppercase font-bold tracking-widest">协同效率</span>
            <span className="text-green-600 font-bold text-lg">94%</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-200">
            <span className="text-blue-100 text-xs font-medium">活动中事件</span>
            <p className="text-3xl font-bold mt-1">{MOCK_INCIDENTS.length}</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-2xl text-white shadow-lg shadow-slate-200">
            <span className="text-slate-400 text-xs font-medium">待办事项</span>
            <p className="text-3xl font-bold mt-1">12</p>
          </div>
        </div>
      </section>

      {/* Critical Incidents (Scenario 6 & 7) */}
      <section className="space-y-3">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          应急战情室
        </h3>
        {MOCK_INCIDENTS.map(inc => (
          <div key={inc.id} className="bg-white border-2 border-red-50 relative overflow-hidden rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded uppercase tracking-wider">紧急</span>
              <span className="text-slate-400 text-[10px]">{inc.startTime}</span>
            </div>
            <h4 className="font-semibold text-slate-800">{inc.title}</h4>
            <p className="text-xs text-slate-500 mt-1 line-clamp-1">{inc.description}</p>
            <div className="mt-3 flex items-center justify-between pt-3 border-t border-slate-50">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-200"></div>
                <span className="text-xs font-medium text-slate-600">{inc.primaryHandler}</span>
              </div>
              <button className="text-blue-600 text-xs font-bold hover:underline">查看进展 →</button>
            </div>
          </div>
        ))}
      </section>

      {/* Recent Clients (Scenario 1 & 9) */}
      <section className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-slate-800">我的客户</h3>
          <button className="text-xs text-blue-600 font-semibold">全部</button>
        </div>
        <div className="space-y-3">
          {MOCK_CLIENTS.map(client => (
            <button
              key={client.id}
              onClick={() => onViewClient(client.id)}
              className="w-full text-left bg-white border border-slate-100 p-3 rounded-xl flex items-center gap-3 hover:border-blue-200 transition-all active:scale-95 shadow-sm"
            >
              <img src={client.logo} alt={client.name} className="w-10 h-10 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-slate-800 text-sm truncate">{client.name}</h4>
                <p className="text-[10px] text-slate-400 font-medium uppercase">{client.industry}</p>
              </div>
              <div className="flex flex-col items-end">
                <span className={`w-2 h-2 rounded-full ${client.status === 'Normal' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                <span className="text-[10px] text-slate-400 mt-1">拜访: {client.lastVisit}</span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

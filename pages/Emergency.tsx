
import React, { useState } from 'react';
import { MOCK_INCIDENTS, MOCK_CLIENTS } from '../constants';

const Emergency: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const activeIncident = MOCK_INCIDENTS[0];
  const client = MOCK_CLIENTS.find(c => c.id === activeIncident.clientId);

  return (
    <div className="p-4 space-y-6">
      {/* Search Header (Scenario 5) */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-800">精准快速找人</h2>
        <div className="relative">
          <input 
            type="text" 
            placeholder="搜索设备、系统或客户名称..."
            className="w-full bg-slate-100 border-none rounded-2xl px-12 py-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all shadow-inner"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
      </section>

      {/* Active War Room (Scenario 6) */}
      <section className="bg-white border-2 border-red-100 rounded-3xl overflow-hidden shadow-xl shadow-red-50 animate-in zoom-in duration-300">
        <div className="bg-red-500 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
            <h3 className="font-bold text-sm tracking-tight">现场实时救火</h3>
          </div>
          <span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded">编号: {activeIncident.id}</span>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800 leading-tight">{activeIncident.title}</h4>
            <p className="text-xs text-slate-500">客户: <span className="font-semibold text-slate-700">{client?.name}</span></p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 space-y-3">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">内部响应团队</h5>
            {client?.contacts.map(c => (
              <div key={c.id} className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-700">{c.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium uppercase">
                    {/* Fixed comparison to use correct ContactLevel values */}
                    {c.level === '执行层' ? '第一担当' : c.level === '管理层' ? '第二担当' : '上级领导'}
                  </p>
                </div>
                <div className="flex gap-2">
                   <a href={`tel:${c.phone}`} className="p-2 bg-white rounded-lg shadow-sm border border-slate-100 text-blue-600">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                   </a>
                   <button className="p-2 bg-white rounded-lg shadow-sm border border-slate-100 text-slate-600">
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                   </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
             <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">实时处理日志</h5>
             <div className="space-y-3 border-l border-slate-100 ml-1 pl-4">
                {activeIncident.updates.map((upd, idx) => (
                  <div key={idx} className="relative">
                    <div className="absolute left-[-20px] top-1 w-2 h-2 bg-slate-300 rounded-full"></div>
                    <p className="text-[10px] font-bold text-slate-400">{upd.time} · {upd.user}</p>
                    <p className="text-xs text-slate-600">{upd.text}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* High-Level Entry (Scenario 7) */}
      <section className="bg-slate-900 rounded-3xl p-5 text-white shadow-2xl overflow-hidden relative">
        <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-blue-500 opacity-20 rounded-full blur-3xl"></div>
        <h3 className="font-bold text-lg leading-tight mb-2">高层快速响应通道</h3>
        <p className="text-slate-400 text-xs mb-4">针对客户领导投诉，立即组织团队对话。</p>
        <button className="w-full bg-blue-600 text-white font-bold text-sm py-4 rounded-2xl active:scale-95 transition-transform shadow-lg shadow-blue-900/40">
           一键上报总经理
        </button>
      </section>
    </div>
  );
};

export default Emergency;

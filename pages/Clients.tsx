
import React, { useState } from 'react';
import { MOCK_CLIENTS } from '../constants';
import { Client, Contact, ContactLevel, CooperatedProduct, ProductCategory, ProductPhase } from '../types';

interface ClientsProps {
  selectedId: string | null;
  onBack: () => void;
}

const Clients: React.FC<ClientsProps> = ({ selectedId, onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'org' | 'products' | 'tasks'>('overview');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [historyProduct, setHistoryProduct] = useState<CooperatedProduct | null>(null);
  
  const client = MOCK_CLIENTS.find(c => c.id === selectedId) || MOCK_CLIENTS[0];

  const getContactsByLevel = (level: ContactLevel) => {
    return client.contacts.filter(c => c.level === level);
  };

  const getInternalStaff = (id: string) => client.internalStaff.find(s => s.id === id);
  const getClientContact = (id: string) => client.contacts.find(c => c.id === id);

  // Phase Info Component
  const PhaseDetailBlock = ({ phase, isHistory = false }: { phase: ProductPhase, isHistory?: boolean }) => {
    const clientLead = getClientContact(phase.clientContactId);
    const internalPM = getInternalStaff(phase.projectManagerId);
    const firstH = getInternalStaff(phase.firstHandlerId);
    const secondH = getInternalStaff(phase.secondHandlerId);
    const superV = getInternalStaff(phase.supervisorId);

    return (
      <div className={`space-y-3 ${isHistory ? 'p-4 bg-white rounded-3xl border border-slate-100 mb-6 shadow-sm' : ''}`}>
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <h6 className="text-[11px] font-black text-blue-600 uppercase tracking-widest mb-1 flex items-center gap-1.5">
              {isHistory && <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>}
              {phase.phaseName}
            </h6>
            <p className="text-sm font-black text-slate-800 italic">客户项目名：{phase.clientAlias}</p>
          </div>
          {isHistory && <span className="text-[9px] font-bold text-slate-300">{phase.date}</span>}
        </div>
        
        <p className="text-[10px] text-slate-500 leading-relaxed font-medium">“{phase.description}”</p>

        {/* Change Note for History */}
        {isHistory && phase.personnelChangeNote && (
          <div className="bg-orange-50 border-l-4 border-orange-400 p-2 text-[10px] font-bold text-orange-700">
            ⚠️ 人员变动说：{phase.personnelChangeNote}
          </div>
        )}

        <div className="space-y-2 mt-2">
          {/* Main Contacts Row */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100" onClick={(e) => { e.stopPropagation(); clientLead && setSelectedContact(clientLead); }}>
               <p className="text-[7px] font-black text-slate-300 uppercase mb-1">客户负责人</p>
               <p className="text-[10px] font-black text-slate-700 truncate">{clientLead?.name || '未知'}</p>
            </div>
            <div className="bg-blue-50/50 p-2.5 rounded-xl border border-blue-100/50">
               <p className="text-[7px] font-black text-blue-300 uppercase mb-1 italic">我方项目经理</p>
               <div className="flex items-center justify-between">
                 <span className="text-[10px] font-black text-blue-700 truncate">{internalPM?.name || '未指派'}</span>
                 <a href={`tel:${internalPM?.phone}`} onClick={(e) => e.stopPropagation()} className="text-blue-500"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg></a>
               </div>
            </div>
          </div>

          {/* Internal Handlers Grid */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-sm">
              <p className="text-[7px] font-black text-slate-300 uppercase mb-1">内部第一担当</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-700 truncate">{firstH?.name || '未指派'}</span>
                <a href={`tel:${firstH?.phone}`} onClick={(e) => e.stopPropagation()} className="text-blue-400"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg></a>
              </div>
            </div>
            <div className="bg-white p-2.5 rounded-xl border border-slate-100 shadow-sm">
              <p className="text-[7px] font-black text-slate-300 uppercase mb-1">内部第二担当</p>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black text-slate-700 truncate">{secondH?.name || '未指派'}</span>
              </div>
            </div>
          </div>

          {/* Supervisor for Current Phase */}
          {!isHistory && superV && (
            <div className="bg-slate-900/5 p-2.5 rounded-xl border border-slate-200/40 flex items-center justify-between">
              <div>
                <p className="text-[7px] font-black text-slate-400 uppercase mb-0.5 tracking-tight">运维上司 / 升级渠道</p>
                <p className="text-[10px] font-black text-slate-800">{superV.name} ({superV.role})</p>
              </div>
              <a href={`tel:${superV.phone}`} onClick={(e) => e.stopPropagation()} className="p-1.5 bg-slate-900 text-white rounded-lg shadow-sm">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </a>
            </div>
          )}

          {/* Evolution Timeline for History Detail */}
          {isHistory && phase.evolutionHistory && phase.evolutionHistory.length > 0 && (
            <div className="mt-4 border-t border-slate-50 pt-3">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                相关人员变动履历
              </p>
              <div className="space-y-2">
                {phase.evolutionHistory.map((ev, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="text-[8px] font-bold text-slate-400 shrink-0 mt-0.5">{ev.date}</span>
                    <div className="flex-1">
                      <span className={`px-1.5 py-0.5 rounded-[4px] text-[7px] font-black uppercase ${
                        ev.type === '离职' ? 'bg-red-50 text-red-600' : ev.type === '组织调整' ? 'bg-slate-100 text-slate-500' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {ev.type}
                      </span>
                      <p className="text-[9px] text-slate-600 mt-1 font-medium">{ev.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Product History Modal
  const ProductHistoryModal = ({ product, onClose }: { product: CooperatedProduct, onClose: () => void }) => (
    <div className="fixed inset-0 z-[100] flex flex-col animate-in fade-in slide-in-from-bottom-8 duration-300">
      <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-lg" onClick={onClose}></div>
      <div className="mt-auto bg-slate-50 rounded-t-[40px] relative z-10 max-h-[94vh] overflow-hidden shadow-2xl flex flex-col">
        <div className="flex justify-center py-4 bg-slate-50 sticky top-0 z-20 shrink-0">
          <div className="w-16 h-1.5 bg-slate-200 rounded-full"></div>
        </div>
        
        <div className="overflow-y-auto px-5 pb-20 flex-1 space-y-6">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{product.category}</span>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{product.name}</h3>
              <p className="text-[11px] font-bold text-slate-400 italic">全期协同履历：涵盖 PM/运维/客户 变动记录</p>
            </div>
            <button onClick={onClose} className="w-10 h-10 bg-white shadow-sm border border-slate-100 rounded-2xl flex items-center justify-center text-slate-400 active:scale-90 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="space-y-4 relative ml-1">
            <div className="absolute left-[3.5px] top-6 bottom-6 w-[1px] bg-slate-200"></div>
            {product.phases.map((phase, idx) => (
              <div key={phase.id} className="relative pl-7">
                <div className={`absolute left-0 top-7 w-2 h-2 rounded-full border-2 border-slate-50 z-10 ${idx === 0 ? 'bg-blue-600 shadow-[0_0_10px_rgba(37,99,235,0.8)]' : 'bg-slate-300'}`}></div>
                <PhaseDetailBlock phase={phase} isHistory={true} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="animate-in slide-in-from-right duration-300 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 text-white p-5 pb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600 opacity-20 rounded-full blur-[90px] -mr-24 -mt-24"></div>
        <button onClick={onBack} className="relative z-10 mb-6 flex items-center gap-2 text-slate-400 active:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
          <span className="text-[11px] font-black uppercase tracking-[0.2em]">PACC 协同画像</span>
        </button>
        <div className="relative z-10 flex items-center gap-5">
          <img src={client.logo} className="w-20 h-20 rounded-3xl border-2 border-white/10 shadow-2xl bg-white shrink-0 object-cover" />
          <div className="min-w-0">
            <h2 className="text-2xl font-black tracking-tight leading-tight truncate">{client.name}</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2 py-0.5 bg-blue-600 text-white rounded-md text-[9px] font-black uppercase shadow-lg shadow-blue-900/50">{client.industry}</span>
              <span className="text-slate-500 text-[10px] font-black uppercase tracking-tighter">合作伙伴 {client.cooperationYears}年</span>
            </div>
          </div>
        </div>
      </div>

      <div className="-mt-16 mx-4 relative z-20 space-y-5 pb-24">
        {/* Navigation Switch */}
        <div className="flex bg-white/90 backdrop-blur-2xl rounded-[30px] p-1.5 shadow-2xl border border-white/40">
          {[
            { id: 'overview', label: '现状' },
            { id: 'org', label: '内参' },
            { id: 'products', label: '项目履历' },
            { id: 'tasks', label: '待办' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 py-3.5 text-[11px] font-black rounded-[24px] transition-all duration-300 ${
                activeTab === tab.id ? 'bg-slate-900 text-white shadow-2xl scale-[1.04]' : 'text-slate-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Areas */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === 'products' && (
            <div className="space-y-8">
               {['工程数字化', '生产数字化', '营销数字化', '行政数字化', 'IT Infra', '培训服务'].map(cat => {
                 const prods = client.products.filter(p => p.category === cat);
                 if (prods.length === 0) return null;
                 return (
                   <div key={cat} className="space-y-4">
                     <div className="flex items-center gap-2.5 px-2">
                       <div className="w-1.5 h-4 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)]"></div>
                       <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">{cat}</h4>
                     </div>
                     <div className="space-y-6">
                       {prods.map(prod => (
                         <div 
                           key={prod.id} 
                           className="bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden active:scale-[0.98] transition-transform cursor-pointer"
                           onClick={() => setHistoryProduct(prod)}
                         >
                            <div className="p-5 bg-slate-50/70 flex justify-between items-center border-b border-slate-100/30">
                               <div className="flex flex-col">
                                 <h5 className="text-[14px] font-black text-slate-900">{prod.name}</h5>
                                 <span className="text-[8px] font-bold text-slate-300 uppercase mt-0.5 tracking-widest">点击产看 {prod.phases.length} 期全期履历</span>
                               </div>
                               <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-2 rounded-2xl border border-blue-100/40">
                                 <span className="text-[9px] font-black uppercase tracking-tighter">合作履历</span>
                                 <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
                               </div>
                            </div>
                            <div className="p-5">
                               <PhaseDetailBlock phase={prod.phases[0]} />
                            </div>
                         </div>
                       ))}
                     </div>
                   </div>
                 );
               })}
            </div>
          )}

          {activeTab === 'org' && (
            <div className="space-y-4">
              {(['决策层', '管理层', '执行层'] as ContactLevel[]).map(level => {
                const group = getContactsByLevel(level);
                if (group.length === 0) return null;
                return (
                  <div key={level} className="space-y-3">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-3 italic">{level}深度画像</h4>
                    <div className="space-y-3">
                      {group.map(c => (
                        <div key={c.id} onClick={() => setSelectedContact(c)} className="bg-white p-4.5 rounded-[28px] border border-slate-100 shadow-sm flex items-center gap-4.5 active:bg-slate-50 active:scale-[0.99] transition-all cursor-pointer">
                          <div className={`w-14 h-14 rounded-[22px] flex items-center justify-center font-black text-white shadow-2xl shrink-0 ${c.attitude === '支持者' ? 'bg-blue-600 shadow-blue-200/50' : 'bg-slate-400 shadow-slate-100'}`}>{c.name.charAt(0)}</div>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-black text-slate-800 text-[15px] truncate">{c.name}</h5>
                            <p className="text-[10px] text-slate-400 font-black uppercase mt-1 truncate tracking-tight">{c.role} · 信任指数 {c.trustIndex}%</p>
                          </div>
                          <div className="text-slate-200"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg></div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="bg-white p-7 rounded-[40px] border border-slate-100 shadow-2xl space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-5 bg-blue-600 rounded-full shadow-lg shadow-blue-500/30"></span>
                <h4 className="text-[12px] font-black text-slate-800 uppercase tracking-widest italic">客户战备综览</h4>
              </div>
              <p className="text-[13px] text-slate-600 leading-relaxed font-bold italic border-l-4 border-slate-200 pl-5 py-2 bg-slate-50/50 rounded-r-2xl">“{client.summary}”</p>
              <div className="grid grid-cols-2 gap-5 pt-4">
                <div className="text-center p-5 bg-blue-50/30 rounded-3xl border border-blue-100/50">
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">数字基建进度</p>
                  <p className="text-3xl font-black text-blue-600 leading-none">{client.digitalProgress}%</p>
                </div>
                <div className="text-center p-5 bg-emerald-50/30 rounded-3xl border border-emerald-100/50">
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">协同活跃级</p>
                  <p className="text-3xl font-black text-emerald-500 leading-none italic tracking-tighter">AAA</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-4">
               {client.pendingTasks.map(task => (
                 <div key={task.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm flex items-center gap-5 active:scale-[0.98] transition-all">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-[13px] shadow-lg ${task.priority === 'H' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-blue-50 text-blue-600 border border-blue-100'}`}>{task.priority}</div>
                    <div className="flex-1 min-w-0">
                      <h5 className="font-black text-slate-800 text-[15px] truncate">{task.title}</h5>
                      <div className="flex items-center gap-2 mt-2 text-slate-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <p className="text-[11px] font-black uppercase tracking-tight">截止: {task.deadline}</p>
                      </div>
                    </div>
                 </div>
               ))}
            </div>
          )}
        </div>
      </div>

      {/* Person Detail Overlay */}
      {selectedContact && (
        <div className="fixed inset-0 z-[110] flex flex-col animate-in fade-in slide-in-from-bottom-10 duration-500">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-2xl" onClick={() => setSelectedContact(null)}></div>
          <div className="mt-auto bg-white rounded-t-[50px] relative z-10 max-h-[92vh] overflow-y-auto pb-safe shadow-2xl p-8">
             <div className="flex justify-center py-2 mb-8"><div className="w-20 h-2 bg-slate-100 rounded-full"></div></div>
             <div className="flex items-center gap-6 mb-10">
                <div className="w-24 h-24 rounded-[36px] bg-blue-600 shadow-2xl shadow-blue-500/40 flex items-center justify-center text-white font-black text-4xl">{selectedContact.name.charAt(0)}</div>
                <div className="min-w-0">
                  <h4 className="text-3xl font-black text-slate-900 leading-none">{selectedContact.name}</h4>
                  <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mt-3">{selectedContact.role}</p>
                </div>
             </div>
             <div className="space-y-6">
                <div className="bg-slate-900 rounded-[30px] p-7 text-white shadow-2xl">
                  <h5 className="text-[11px] font-black text-slate-400 uppercase mb-4 tracking-[0.2em] flex items-center gap-2">
                    <span className="text-red-500 text-lg">⚠️</span> 禁忌与高压线
                  </h5>
                  <div className="flex flex-wrap gap-3">
                    {selectedContact.taboos.map(t => <span key={t} className="px-4 py-2 bg-white/10 border border-white/5 rounded-xl text-[11px] font-black tracking-tight">#{t}</span>)}
                  </div>
                </div>
                <div className="bg-blue-50 rounded-[30px] p-7 border border-blue-100 shadow-inner">
                  <h5 className="text-[11px] font-black text-blue-500 uppercase mb-4 tracking-[0.2em]">推荐破冰话术与偏好</h5>
                  <p className="text-[14px] font-bold text-slate-700 leading-relaxed italic border-l-4 border-blue-200 pl-4 pr-2">“{selectedContact.socialPreference}”</p>
                </div>
                <a href={`tel:${selectedContact.phone}`} className="w-full h-18 bg-blue-600 text-white font-black rounded-[30px] flex items-center justify-center shadow-2xl shadow-blue-600/30 active:scale-[0.96] transition-all transform duration-300 text-lg">
                   立即呼叫：{selectedContact.phone}
                </a>
             </div>
          </div>
        </div>
      )}

      {/* History Modal Entry */}
      {historyProduct && (
        <ProductHistoryModal product={historyProduct} onClose={() => setHistoryProduct(null)} />
      )}
    </div>
  );
};

export default Clients;

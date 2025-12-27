
import React from 'react';
import { AppView } from '../types';
import { SCENARIOS } from '../constants';

interface ScenarioGuideProps {
  onSelectScenario: (view: AppView) => void;
}

const ScenarioGuide: React.FC<ScenarioGuideProps> = ({ onSelectScenario }) => {
  return (
    <div className="p-4 space-y-6 animate-in fade-in duration-500">
      <div className="space-y-2 text-center py-4">
        <h2 className="text-2xl font-black text-slate-800 italic uppercase tracking-tighter">业务场景演示</h2>
        <p className="text-slate-500 text-xs max-w-[280px] mx-auto leading-relaxed">
          查看 PACC 如何在 9 大核心业务场景中提升联络与协同效率。
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelectScenario(s.targetView)}
            className="group relative flex items-center text-left bg-white border border-slate-100 p-4 rounded-2xl hover:border-blue-500 transition-all shadow-sm overflow-hidden active:scale-[0.98]"
          >
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
               <span className="text-4xl font-black">{s.id}</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-blue-600 font-bold mr-4 border border-slate-100 shrink-0">
               {s.id}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-slate-800 text-sm truncate">{s.title}</h4>
              <p className="text-[10px] text-slate-400 font-medium leading-tight mt-1">{s.description}</p>
            </div>
            <div className="ml-2 text-blue-500">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </div>
          </button>
        ))}
      </div>
      
      <div className="bg-blue-600 p-6 rounded-3xl text-white mt-8 shadow-xl shadow-blue-200">
         <h3 className="font-black text-lg mb-2 uppercase italic tracking-tighter">PACC 核心价值</h3>
         <ul className="text-xs space-y-3 font-medium opacity-90">
            <li className="flex items-center gap-2">
               <svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
               秒级定位正确联系人
            </li>
            <li className="flex items-center gap-2">
               <svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
               极简交互，告别繁琐录入
            </li>
            <li className="flex items-center gap-2">
               <svg className="w-4 h-4 text-blue-300" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
               公司内部的“实时活地图”
            </li>
         </ul>
      </div>
    </div>
  );
};

export default ScenarioGuide;

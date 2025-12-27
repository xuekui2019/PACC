
import React, { useState } from 'react';

interface LoggingProps {
  onComplete: () => void;
}

const Logging: React.FC<LoggingProps> = ({ onComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [text, setText] = useState('');

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Simulate voice typing for demo
      setTimeout(() => setText("会见了厦门科技制造经理。他们讨论了明年增加 SS 工具授权的问题。苏州分部的推广需要我们进一步的技术支持。"), 1500);
    }
  };

  return (
    <div className="p-4 space-y-8 animate-in slide-in-from-bottom duration-500">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-800 leading-tight">拜访信息录入</h2>
        <p className="text-slate-500 text-sm">极简输入，最大化沉淀关键价值。</p>
      </div>

      {/* Minimalist Form */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">选择客户</label>
          <select className="w-full bg-slate-100 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all font-medium">
            <option>厦门科技制造有限公司</option>
            <option>苏州精工零件厂</option>
            <option>手动输入新客户...</option>
          </select>
        </div>

        {/* Voice Input (The "Rapid" Part) */}
        <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-6 flex flex-col items-center gap-4">
          <button 
            onClick={toggleRecording}
            className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
              isRecording ? 'bg-red-500 animate-pulse scale-110 shadow-xl shadow-red-200' : 'bg-blue-600 shadow-xl shadow-blue-200'
            }`}
          >
            {isRecording ? (
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
            )}
          </button>
          <p className={`text-xs font-bold ${isRecording ? 'text-red-500' : 'text-slate-400'} uppercase tracking-widest`}>
            {isRecording ? '正在倾听...' : '点击开启语音转文字'}
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">核心诉求与机会点</label>
          <textarea 
            className="w-full bg-slate-100 border-none rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all min-h-[120px] placeholder:text-slate-300"
            placeholder="记录关键见解、客户需求或后续行动..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          ></textarea>
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">快速标签</label>
          <div className="flex flex-wrap gap-2">
            {['新商机', '技术问题', '待跟进', '客户满意'].map(tag => (
              <button key={tag} className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-600 active:bg-blue-600 active:text-white transition-colors">
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 flex gap-3">
           <button 
             onClick={onComplete}
             className="flex-1 bg-slate-100 text-slate-400 font-bold py-4 rounded-2xl active:scale-95 transition-all"
           >
             舍弃
           </button>
           <button 
             onClick={onComplete}
             className="flex-[2] bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-200 active:scale-95 transition-all"
           >
             保存记录
           </button>
        </div>
      </div>
    </div>
  );
};

export default Logging;

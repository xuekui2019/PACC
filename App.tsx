
import React, { useState, useEffect } from 'react';
import { AppView } from './types';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Emergency from './pages/Emergency';
import Logging from './pages/Logging';
import ScenarioGuide from './pages/ScenarioGuide';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

  // Simple view router
  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard onViewClient={(id) => { setSelectedClientId(id); setCurrentView(AppView.CLIENTS); }} />;
      case AppView.CLIENTS:
        return <Clients selectedId={selectedClientId} onBack={() => { setSelectedClientId(null); setCurrentView(AppView.DASHBOARD); }} />;
      case AppView.EMERGENCY:
        return <Emergency />;
      case AppView.LOGGING:
        return <Logging onComplete={() => setCurrentView(AppView.DASHBOARD)} />;
      case AppView.SCENARIO_GUIDE:
        return <ScenarioGuide onSelectScenario={(view) => setCurrentView(view)} />;
      default:
        return <Dashboard onViewClient={(id) => { setSelectedClientId(id); setCurrentView(AppView.CLIENTS); }} />;
    }
  };

  return (
    <div className="min-h-screen pb-20 flex flex-col max-w-md mx-auto bg-white shadow-xl relative overflow-hidden">
      {/* App Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xs">PACC</span>
          </div>
          <h1 className="font-bold text-slate-800 tracking-tight">PACC 联络协同系统</h1>
        </div>
        <button 
          onClick={() => setCurrentView(AppView.SCENARIO_GUIDE)}
          className="text-xs px-2 py-1 bg-slate-100 rounded-full text-slate-500 font-medium border border-slate-200"
        >
          演示导航
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {renderView()}
      </main>

      {/* Navigation */}
      <BottomNav activeView={currentView} onNavigate={setCurrentView} />
    </div>
  );
};

export default App;

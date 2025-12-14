import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ClientInsights from './components/ClientInsights';
import MarketResearch from './components/MarketResearch';
import MeetingPrep from './components/MeetingPrep';
import { View, Client } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard setCurrentView={setCurrentView} setSelectedClient={setSelectedClient} />;
      case 'insights':
        return <ClientInsights selectedClient={selectedClient} setSelectedClient={setSelectedClient} setCurrentView={setCurrentView} />;
      case 'research':
        return <MarketResearch />;
      case 'meeting':
        return <MeetingPrep />;
      default:
        return <Dashboard setCurrentView={setCurrentView} setSelectedClient={setSelectedClient} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 overflow-auto">
        <div className="h-full p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;

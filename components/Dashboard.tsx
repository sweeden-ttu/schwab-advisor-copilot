import React from 'react';
import { MOCK_CLIENTS, MARKET_ALERTS } from '../constants';
import { View, Client } from '../types';
import { Users, AlertTriangle, Calendar, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface DashboardProps {
  setCurrentView: (view: View) => void;
  setSelectedClient: (client: Client | null) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setCurrentView, setSelectedClient }) => {
  const totalAUM = MOCK_CLIENTS.reduce((acc, client) => acc + client.portfolio.totalValue, 0);
  const upcomingMeetings = MOCK_CLIENTS.filter(c => c.nextMeetingDate);

  const handleClientClick = (client: Client) => {
    setSelectedClient(client);
    setCurrentView('insights');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Advisor Dashboard</h1>
          <p className="text-slate-500">Welcome back, Sarah. Here's your daily overview.</p>
        </div>
        <div className="text-sm text-slate-400">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Total AUM</h3>
            <div className="p-2 bg-green-50 rounded-full text-green-600">
              <TrendingUp size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            ${(totalAUM / 1000000).toFixed(2)}M
          </div>
          <div className="flex items-center mt-2 text-sm text-green-600">
            <ArrowUpRight size={16} className="mr-1" />
            <span>+2.4% this month</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Upcoming Meetings</h3>
            <div className="p-2 bg-blue-50 rounded-full text-blue-600">
              <Calendar size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {upcomingMeetings.length}
          </div>
          <p className="text-sm text-slate-500 mt-2">Next: {upcomingMeetings[0]?.name}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500">Active Alerts</h3>
            <div className="p-2 bg-amber-50 rounded-full text-amber-600">
              <AlertTriangle size={20} />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {MARKET_ALERTS.length}
          </div>
          <p className="text-sm text-slate-500 mt-2">2 High Priority</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Client List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <Users size={20} className="text-blue-600" />
              Client Overview
            </h2>
            <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="divide-y divide-slate-100">
            {MOCK_CLIENTS.map(client => (
              <div 
                key={client.id} 
                className="p-4 hover:bg-slate-50 transition-colors cursor-pointer group"
                onClick={() => handleClientClick(client)}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
                      {client.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900">{client.name}</h4>
                      <p className="text-sm text-slate-500">{client.persona}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-slate-900">${(client.portfolio.totalValue / 1000).toLocaleString()}k</div>
                    <div className={`text-sm flex items-center justify-end ${client.portfolio.dailyChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {client.portfolio.dailyChange >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {Math.abs(client.portfolio.dailyChangePercent)}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts Feed */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800 flex items-center gap-2">
              <AlertTriangle size={20} className="text-amber-500" />
              Market Intelligence
            </h2>
          </div>
          <div className="p-4 space-y-4">
            {MARKET_ALERTS.map(alert => (
              <div key={alert.id} className="p-4 rounded-lg bg-slate-50 border border-slate-100">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{alert.type}</span>
                  <span className="text-xs text-slate-400">{alert.date}</span>
                </div>
                <h4 className="font-medium text-slate-800 text-sm mb-1">{alert.title}</h4>
                <p className="text-xs text-slate-500">Impact Level: <span className={`font-medium ${alert.impact === 'High' ? 'text-red-500' : 'text-amber-500'}`}>{alert.impact}</span></p>
                <button 
                  className="mt-3 text-xs text-blue-600 hover:text-blue-800 font-medium"
                  onClick={() => setCurrentView('research')}
                >
                  Analyze Impact →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

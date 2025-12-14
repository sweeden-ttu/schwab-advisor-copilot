import React, { useState } from 'react';
import { Client, View } from '../types';
import { MOCK_CLIENTS } from '../constants';
import { generateClientInsights } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { Sparkles, ArrowLeft, RefreshCw, Briefcase, Target, Clock } from 'lucide-react';

interface ClientInsightsProps {
  selectedClient: Client | null;
  setSelectedClient: (client: Client | null) => void;
  setCurrentView: (view: View) => void;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const ClientInsights: React.FC<ClientInsightsProps> = ({ selectedClient, setSelectedClient, setCurrentView }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const client = selectedClient || MOCK_CLIENTS[0];

  const handleGenerateInsights = async () => {
    setLoading(true);
    setInsight(null);
    const result = await generateClientInsights(client);
    setInsight(result);
    setLoading(false);
  };

  const pieData = [
    { name: 'Equity', value: client.portfolio.assetAllocation.equity },
    { name: 'Fixed Income', value: client.portfolio.assetAllocation.fixedIncome },
    { name: 'Cash', value: client.portfolio.assetAllocation.cash },
    { name: 'Alt', value: client.portfolio.assetAllocation.alternatives },
  ].filter(d => d.value > 0);

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => { setSelectedClient(null); setCurrentView('dashboard'); }}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-500"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{client.name}</h1>
            <p className="text-slate-500 text-sm flex items-center gap-2">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-medium">{client.persona}</span>
              <span>• ID: {client.id}</span>
            </p>
          </div>
        </div>
        <div className="flex gap-2">
           <select 
              className="bg-white border border-slate-300 text-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              value={client.id}
              onChange={(e) => {
                  const newClient = MOCK_CLIENTS.find(c => c.id === e.target.value);
                  if (newClient) {
                      setSelectedClient(newClient);
                      setInsight(null);
                  }
              }}
           >
               {MOCK_CLIENTS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
           </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden">
        
        {/* Left Column: Portfolio Stats */}
        <div className="lg:col-span-1 space-y-6 overflow-y-auto pr-2 scrollbar-thin">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <div className="text-slate-500 text-xs font-medium mb-1">Total Value</div>
                    <div className="text-xl font-bold text-slate-900">${(client.portfolio.totalValue).toLocaleString()}</div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                    <div className="text-slate-500 text-xs font-medium mb-1">Risk Score</div>
                    <div className="text-xl font-bold text-slate-900">{client.portfolio.riskScore}<span className="text-xs font-normal text-slate-400">/100</span></div>
                </div>
            </div>

            {/* Asset Allocation Chart */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 h-64 flex flex-col">
                <h3 className="text-sm font-semibold text-slate-800 mb-2">Asset Allocation</h3>
                <div className="flex-1 w-full h-full min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={60}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <RechartsTooltip />
                            <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{fontSize: '12px'}}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Holdings List */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="p-4 border-b border-slate-100 font-semibold text-slate-800 text-sm">Top Holdings</div>
                <div className="divide-y divide-slate-100">
                    {client.portfolio.holdings.map((holding) => (
                        <div key={holding.symbol} className="p-3 flex justify-between items-center hover:bg-slate-50">
                            <div>
                                <div className="font-medium text-slate-900 text-sm">{holding.symbol}</div>
                                <div className="text-xs text-slate-500">{holding.name}</div>
                            </div>
                            <div className="text-right">
                                <div className="text-sm font-medium text-slate-900">{holding.allocation}%</div>
                                <div className="text-xs text-slate-500">${holding.currentPrice}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Right Column: AI Insights */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-white to-blue-50">
                 <div>
                     <h2 className="font-semibold text-slate-800 flex items-center gap-2 text-lg">
                         <Sparkles size={20} className="text-blue-600" />
                         AI Copilot Insights
                     </h2>
                     <p className="text-sm text-slate-500">Real-time portfolio analysis against market conditions.</p>
                 </div>
                 <button 
                    onClick={handleGenerateInsights}
                    disabled={loading}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                 >
                     {loading ? <RefreshCw className="animate-spin" size={16} /> : <Sparkles size={16} />}
                     {loading ? 'Analyzing...' : 'Generate Insights'}
                 </button>
             </div>

             <div className="p-6 flex-1 overflow-y-auto scrollbar-thin bg-slate-50">
                 {loading ? (
                     <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
                         <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
                         <p className="animate-pulse">Analyzing portfolio structure...</p>
                         <p className="text-xs max-w-xs text-center">Checking cross-asset correlations and recent market news impact for {client.name}...</p>
                     </div>
                 ) : insight ? (
                     <div className="prose prose-slate max-w-none">
                         <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
                            <div className="markdown-body text-slate-700 leading-relaxed space-y-4">
                                {insight.split('\n').map((line, i) => {
                                    // Simple formatting for demo purposes (React Markdown lib would be better but keeping it simple/dependency-free)
                                    if (line.startsWith('###')) return <h3 key={i} className="text-lg font-bold text-slate-900 mt-4 mb-2">{line.replace('###', '')}</h3>
                                    if (line.startsWith('**')) return <strong key={i} className="block mt-2 text-slate-800">{line.replace(/\*\*/g, '')}</strong>
                                    if (line.trim().startsWith('-')) return <li key={i} className="ml-4 list-disc text-slate-700">{line.replace('-', '')}</li>
                                    if (line.trim().startsWith('1.')) return <li key={i} className="ml-4 list-decimal text-slate-700">{line.replace(/^\d\./, '')}</li>
                                    return <p key={i}>{line}</p>
                                })}
                            </div>
                         </div>
                         <div className="mt-4 flex gap-3">
                             <button className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
                                 <Briefcase size={16} /> Create Order List
                             </button>
                             <button className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
                                 <Target size={16} /> Rebalance Portfolio
                             </button>
                             <button className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
                                 <Clock size={16} /> Schedule Review
                             </button>
                         </div>
                     </div>
                 ) : (
                     <div className="flex flex-col items-center justify-center h-full text-slate-400">
                         <Sparkles size={48} className="mb-4 text-slate-300" />
                         <p>Click "Generate Insights" to analyze {client.name}'s portfolio.</p>
                     </div>
                 )}
             </div>
        </div>
      </div>
    </div>
  );
};

export default ClientInsights;

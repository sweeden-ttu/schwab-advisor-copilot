import React, { useState } from 'react';
import { MOCK_CLIENTS } from '../constants';
import { generateMeetingBriefing } from '../services/geminiService';
import { FileText, Printer, Download, RefreshCw, Calendar, CheckCircle } from 'lucide-react';

const MeetingPrep: React.FC = () => {
  const [selectedClientId, setSelectedClientId] = useState(MOCK_CLIENTS[0].id);
  const [briefing, setBriefing] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setBriefing(null);
    const client = MOCK_CLIENTS.find(c => c.id === selectedClientId);
    if (client) {
      const result = await generateMeetingBriefing(client);
      setBriefing(result);
    }
    setLoading(false);
  };

  const client = MOCK_CLIENTS.find(c => c.id === selectedClientId);

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Meeting Preparation</h1>
          <p className="text-slate-500">Automated pre-meeting reports and strategy documents.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <label className="block text-sm font-medium text-slate-700 mb-2">Select Client</label>
            <select
              value={selectedClientId}
              onChange={(e) => setSelectedClientId(e.target.value)}
              className="w-full p-2 border border-slate-300 rounded-lg mb-4 text-slate-700 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {MOCK_CLIENTS.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>

            {client && (
              <div className="mb-6 p-4 bg-slate-50 rounded-lg border border-slate-100 space-y-2">
                <div className="text-xs text-slate-500 uppercase tracking-wide font-semibold">Client Details</div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Calendar size={14} className="text-blue-500" />
                  <span>Last Met: {client.lastContactDate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle size={14} className="text-green-500" />
                  <span>Status: Active</span>
                </div>
              </div>
            )}

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-md"
            >
              {loading ? <RefreshCw className="animate-spin" size={18} /> : <FileText size={18} />}
              {loading ? 'Generating...' : 'Create Briefing'}
            </button>
          </div>

          {briefing && (
             <div className="space-y-2">
                 <button className="w-full bg-white border border-slate-300 text-slate-700 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                     <Printer size={16} /> Print Briefing
                 </button>
                 <button className="w-full bg-white border border-slate-300 text-slate-700 py-2 rounded-lg font-medium hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                     <Download size={16} /> Export to PDF
                 </button>
             </div>
          )}
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-3 bg-slate-500/10 rounded-xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="bg-white border-b border-slate-200 p-3 flex justify-between items-center px-6">
                <span className="text-sm font-medium text-slate-500">Document Preview</span>
                <span className="text-xs text-slate-400">Generated via Gemini API</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-8 bg-slate-100 flex justify-center">
                {briefing ? (
                    <div className="bg-white shadow-lg p-10 max-w-2xl w-full min-h-[600px] text-slate-800">
                        <div className="border-b-2 border-slate-900 pb-4 mb-8 flex justify-between items-end">
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-slate-900">Client Briefing</h2>
                                <p className="text-slate-500 mt-1">Prepared for {client?.name}</p>
                            </div>
                            <div className="text-right text-sm text-slate-400">
                                {new Date().toLocaleDateString()}
                            </div>
                        </div>
                        
                        <div className="prose prose-slate max-w-none prose-headings:font-serif">
                            {briefing.split('\n').map((line, i) => {
                                if (line.trim().startsWith('# ')) return <h1 key={i} className="hidden">{line}</h1> // Already have title
                                if (line.trim().startsWith('##')) return <h2 key={i} className="text-xl font-bold text-blue-900 mt-6 mb-3 border-b border-slate-100 pb-1">{line.replace(/##/g, '')}</h2>
                                if (line.trim().startsWith('###')) return <h3 key={i} className="text-lg font-semibold text-slate-800 mt-4 mb-2">{line.replace(/###/g, '')}</h3>
                                if (line.includes('**')) return <p key={i} className="mb-2"><strong className="text-slate-800">{line.replace(/\*\*/g, '')}</strong></p>
                                if (line.trim().startsWith('-')) return <li key={i} className="ml-4 list-disc mb-1">{line.replace('-', '')}</li>
                                if (line.trim().startsWith('1.')) return <li key={i} className="ml-4 list-decimal mb-1">{line.replace(/^\d\./, '')}</li>
                                return <p key={i} className="mb-3 text-slate-700 leading-relaxed">{line}</p>
                            })}
                        </div>
                        
                        <div className="mt-12 pt-6 border-t border-slate-200 text-center text-xs text-slate-400">
                            CONFIDENTIAL - FOR INTERNAL USE ONLY<br/>
                            Charles Schwab & Co., Inc.
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400 opacity-60">
                         <FileText size={64} className="mb-4" />
                         <p className="text-lg font-medium">No document generated</p>
                         <p>Select a client and click "Create Briefing"</p>
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default MeetingPrep;

import React, { useState } from 'react';
import { BrainCircuit, Loader2 } from 'lucide-react';

export function AIAnalysisSection() {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalysis = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/analyze');
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze system.');
      }
      setAnalysis(data.analysis);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="mb-6 md:mb-8">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight flex items-center gap-3">
          <BrainCircuit className="w-8 h-8 text-indigo-600" />
          AI System Analysis
        </h2>
        <p className="text-slate-500 font-medium mt-1">Get real-time insights on your database capacity and overall structure.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-3xl flex flex-col">
        {analysis ? (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-slate-800">Current System Insights</h3>
            <div className="prose prose-slate max-w-none text-slate-600 font-medium whitespace-pre-wrap">
              {analysis}
            </div>
            <button 
              onClick={fetchAnalysis}
              disabled={loading}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg font-bold flex items-center justify-center gap-2 shadow-sm transition-colors mt-6 w-full md:w-auto"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-4 h-4" />}
              Re-analyze System
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="bg-indigo-50 p-4 rounded-full mb-4">
              <BrainCircuit className="w-12 h-12 text-indigo-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Ready to Analyze</h3>
            <p className="text-slate-500 max-w-md mb-8">Run an AI analysis across your entire system to check database capacity, stock flow, and structural health.</p>
            <button 
              onClick={fetchAnalysis}
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2 shadow-md transition-colors w-full md:w-auto"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-5 h-5" />}
              {loading ? 'Analyzing...' : 'Run Diagnostics'}
            </button>
            {error && <p className="text-rose-500 font-medium mt-4 bg-rose-50 px-4 py-2 rounded-lg">{error}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState, useEffect, useMemo } from 'react';
import { InvestmentParams, CalculationSummary, AnalysisStatus } from './types';
import { DEFAULT_PARAMS, formatCurrency } from './constants';
import { calculateCompoundInterest } from './services/financeService';
import { getFinancialAdvice } from './services/geminiService';
import { StatCard } from './components/StatCard';
import { ResultsChart } from './components/ResultsChart';
import { AIAnalysis } from './components/AIAnalysis';

const App: React.FC = () => {
  const [params, setParams] = useState<InvestmentParams>(DEFAULT_PARAMS);
  const [summary, setSummary] = useState<CalculationSummary | null>(null);
  const [aiStatus, setAiStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [aiResult, setAiResult] = useState<string>("");

  // Calculate results whenever params change
  useEffect(() => {
    const result = calculateCompoundInterest(params);
    setSummary(result);
    // Reset AI status when input changes to encourage re-analysis
    if (aiStatus !== AnalysisStatus.IDLE) {
        setAiStatus(AnalysisStatus.IDLE);
        setAiResult("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  const handleAIAnalyze = async () => {
    if (!summary) return;
    
    setAiStatus(AnalysisStatus.LOADING);
    try {
      const advice = await getFinancialAdvice(params, summary);
      setAiResult(advice);
      setAiStatus(AnalysisStatus.SUCCESS);
    } catch (error) {
        console.error(error);
      setAiResult("Erro ao gerar análise. Tente novamente.");
      setAiStatus(AnalysisStatus.ERROR);
    }
  };

  const profitPercentage = useMemo(() => {
    if (!summary || summary.totalInvested === 0) return 0;
    return ((summary.finalBalance - summary.totalInvested) / summary.totalInvested) * 100;
  }, [summary]);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
            Juros<span className="text-emerald-600">Pro</span>
          </h1>
          <p className="text-lg text-slate-600">
            Planeje seu futuro com o poder dos juros compostos
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Section (Left Sidebar on Desktop) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-6">
              <h2 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                Parâmetros
              </h2>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Aporte Inicial (R$)
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <span className="text-slate-400 sm:text-sm">R$</span>
                    </div>
                    <input
                      type="number"
                      name="initialAmount"
                      min="0"
                      value={params.initialAmount}
                      onChange={handleInputChange}
                      className="block w-full rounded-lg border-slate-200 pl-10 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm py-3 text-slate-900 bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Aporte Mensal (R$)
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <span className="text-slate-400 sm:text-sm">R$</span>
                    </div>
                    <input
                      type="number"
                      name="monthlyContribution"
                      min="0"
                      value={params.monthlyContribution}
                      onChange={handleInputChange}
                      className="block w-full rounded-lg border-slate-200 pl-10 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm py-3 text-slate-900 bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Taxa de Juros (% ao ano)
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <input
                      type="number"
                      name="annualInterestRate"
                      min="0"
                      step="0.1"
                      value={params.annualInterestRate}
                      onChange={handleInputChange}
                      className="block w-full rounded-lg border-slate-200 pl-4 pr-10 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm py-3 text-slate-900 bg-slate-50"
                    />
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                      <span className="text-slate-400 sm:text-sm">%</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <input 
                        type="range" 
                        name="annualInterestRate"
                        min="0" 
                        max="20" 
                        step="0.1"
                        value={params.annualInterestRate} 
                        onChange={handleInputChange}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tempo (Anos)
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                        type="number"
                        name="years"
                        min="1"
                        max="100"
                        value={params.years}
                        onChange={handleInputChange}
                        className="block w-24 rounded-lg border-slate-200 focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm py-3 text-slate-900 bg-slate-50 text-center"
                    />
                    <input 
                        type="range" 
                        name="years"
                        min="1" 
                        max="60" 
                        value={params.years} 
                        onChange={handleInputChange}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Section (Right Side) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StatCard 
                label="Valor Total Final" 
                value={summary ? formatCurrency(summary.finalBalance) : "..."}
                colorClass="text-emerald-600"
                icon={
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                }
              />
              <StatCard 
                label="Total Investido" 
                value={summary ? formatCurrency(summary.totalInvested) : "..."}
                colorClass="text-indigo-600"
              />
              <StatCard 
                label="Total em Juros" 
                value={summary ? `+${formatCurrency(summary.totalInterest)}` : "..."}
                colorClass="text-emerald-500"
                icon={
                    <div className="flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full">
                        {profitPercentage.toFixed(0)}%
                    </div>
                }
              />
            </div>

            {/* Chart Area */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <h3 className="text-lg font-semibold text-slate-800 mb-6">Evolução Patrimonial</h3>
              {summary && <ResultsChart data={summary.breakdown} />}
            </div>

            {/* AI Analysis Area */}
            <AIAnalysis 
                status={aiStatus} 
                analysis={aiResult} 
                onAnalyze={handleAIAnalyze} 
            />

          </div>
        </div>
        
        <footer className="mt-12 text-center text-slate-400 text-sm">
            <p>&copy; {new Date().getFullYear()} JurosPro. Todos os direitos reservados.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
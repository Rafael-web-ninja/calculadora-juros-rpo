import React from 'react';
import ReactMarkdown from 'react-markdown';
import { AnalysisStatus } from '../types';

interface AIAnalysisProps {
  status: AnalysisStatus;
  analysis: string;
  onAnalyze: () => void;
}

export const AIAnalysis: React.FC<AIAnalysisProps> = ({ status, analysis, onAnalyze }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-purple-200 rounded-full blur-3xl opacity-50"></div>
      
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h3 className="text-lg font-bold text-indigo-900 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
          Análise do Consultor IA
        </h3>
        
        {status === AnalysisStatus.IDLE && (
          <button 
            onClick={onAnalyze}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-md"
          >
            Gerar Análise
          </button>
        )}
         {status === AnalysisStatus.LOADING && (
          <span className="text-sm text-indigo-600 animate-pulse font-medium">
            Consultando Gemini...
          </span>
        )}
      </div>

      <div className="prose prose-indigo prose-sm max-w-none text-slate-700 relative z-10">
        {status === AnalysisStatus.IDLE && (
          <p className="text-slate-500 italic">
            Clique no botão acima para receber uma análise personalizada dos seus investimentos usando Inteligência Artificial.
          </p>
        )}
        {status === AnalysisStatus.SUCCESS && (
           <ReactMarkdown>{analysis}</ReactMarkdown>
        )}
         {status === AnalysisStatus.ERROR && (
           <p className="text-red-500">
             {analysis}
           </p>
        )}
      </div>
    </div>
  );
};
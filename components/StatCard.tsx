import React from 'react';

interface StatCardProps {
  label: string;
  value: string;
  colorClass: string;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, colorClass, icon }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
        <h3 className={`text-2xl font-bold ${colorClass}`}>{value}</h3>
      </div>
      {icon && <div className={`p-2 rounded-lg bg-slate-50 ${colorClass}`}>{icon}</div>}
    </div>
  );
};
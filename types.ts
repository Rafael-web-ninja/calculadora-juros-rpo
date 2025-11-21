export interface InvestmentParams {
  initialAmount: number;
  monthlyContribution: number;
  annualInterestRate: number;
  years: number;
}

export interface YearlyResult {
  year: number;
  totalInvested: number;
  totalInterest: number;
  totalBalance: number;
}

export interface CalculationSummary {
  finalBalance: number;
  totalInvested: number;
  totalInterest: number;
  breakdown: YearlyResult[];
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
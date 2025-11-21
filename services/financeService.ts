import { InvestmentParams, CalculationSummary, YearlyResult } from '../types';

export const calculateCompoundInterest = (params: InvestmentParams): CalculationSummary => {
  const { initialAmount, monthlyContribution, annualInterestRate, years } = params;
  
  const monthlyRate = annualInterestRate / 100 / 12;
  const totalMonths = years * 12;
  
  let currentBalance = initialAmount;
  let totalInvested = initialAmount;
  const breakdown: YearlyResult[] = [];

  // Initial point (Year 0)
  breakdown.push({
    year: 0,
    totalInvested: initialAmount,
    totalInterest: 0,
    totalBalance: initialAmount
  });

  for (let m = 1; m <= totalMonths; m++) {
    // Interest for this month
    const interest = currentBalance * monthlyRate;
    
    // Add interest and contribution
    currentBalance += interest + monthlyContribution;
    totalInvested += monthlyContribution;

    // Record data at the end of each year
    if (m % 12 === 0) {
      breakdown.push({
        year: m / 12,
        totalInvested: Number(totalInvested.toFixed(2)),
        totalInterest: Number((currentBalance - totalInvested).toFixed(2)),
        totalBalance: Number(currentBalance.toFixed(2)),
      });
    }
  }

  return {
    finalBalance: Number(currentBalance.toFixed(2)),
    totalInvested: Number(totalInvested.toFixed(2)),
    totalInterest: Number((currentBalance - totalInvested).toFixed(2)),
    breakdown,
  };
};
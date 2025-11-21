import { GoogleGenAI } from "@google/genai";
import { InvestmentParams, CalculationSummary } from "../types";
import { formatCurrency } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialAdvice = async (
  params: InvestmentParams,
  summary: CalculationSummary
): Promise<string> => {
  try {
    const model = "gemini-2.5-flash";
    
    const prompt = `
      Você é um consultor financeiro especialista do Brasil. Analise a seguinte simulação de investimento:
      
      - Aporte Inicial: ${formatCurrency(params.initialAmount)}
      - Aporte Mensal: ${formatCurrency(params.monthlyContribution)}
      - Taxa de Juros Anual: ${params.annualInterestRate}%
      - Tempo: ${params.years} anos
      
      Resultados:
      - Valor Investido: ${formatCurrency(summary.totalInvested)}
      - Juros Recebidos: ${formatCurrency(summary.totalInterest)}
      - Total Final: ${formatCurrency(summary.finalBalance)}

      Forneça uma análise curta, motivadora e prática (máximo 3 parágrafos). 
      1. Avalie se a taxa de juros é realista para o mercado brasileiro atual (compare com SELIC/CDI se relevante, mas sem datar muito).
      2. Comente sobre o poder dos juros compostos neste cenário.
      3. Dê uma dica rápida para melhorar o resultado.
      Use formatação Markdown simples.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Não foi possível gerar a análise no momento.";
  } catch (error) {
    console.error("Erro ao consultar Gemini:", error);
    return "Ocorreu um erro ao conectar com o consultor financeiro IA.";
  }
};
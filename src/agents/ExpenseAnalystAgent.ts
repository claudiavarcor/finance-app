import { AgentInsight, Transaction } from '../services/types';

export interface ExpenseAnalysisResult {
  totalIncome: number;
  totalExpenses: number;
  recurringTotal: number;
  topCategory: { category: string; amount: number } | null;
  insights: AgentInsight[];
}

/**
 * Subagente 1: Analista de Gastos
 * Categoriza flujos, detecta suscripciones recurrentes y patrones de gasto.
 */
export class ExpenseAnalystAgent {
  analyze(transactions: Transaction[]): ExpenseAnalysisResult {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);

    const expenses = transactions.filter((t) => t.type === 'expense');
    const totalExpenses = expenses.reduce((acc, t) => acc + t.amount, 0);

    const recurringTotal = expenses
      .filter((t) => t.isRecurring)
      .reduce((acc, t) => acc + t.amount, 0);

    const byCategory = expenses.reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] ?? 0) + t.amount;
      return acc;
    }, {});

    const sortedCategories = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
    const topCategory =
      sortedCategories.length > 0
        ? { category: sortedCategories[0][0], amount: Number(sortedCategories[0][1].toFixed(2)) }
        : null;

    const insights: AgentInsight[] = [];
    const now = new Date().toISOString();

    if (recurringTotal > 0) {
      insights.push({
        id: `ea-rec-${Date.now()}`,
        agent: 'expense_analyst',
        agentName: 'Analista de Gastos',
        title: 'Suscripciones y pagos fijos',
        message: `Tienes ${recurringTotal.toFixed(2)} € en gastos recurrentes este mes.`,
        severity: recurringTotal > 80 ? 'warning' : 'info',
        timestamp: now,
      });
    }

    if (topCategory) {
      insights.push({
        id: `ea-top-${Date.now()}`,
        agent: 'expense_analyst',
        agentName: 'Analista de Gastos',
        title: `Mayor categoría: ${topCategory.category}`,
        message: `Representa ${topCategory.amount.toFixed(2)} € de tus gastos actuales.`,
        severity: 'info',
        timestamp: now,
      });
    }

    return {
      totalIncome: Number(totalIncome.toFixed(2)),
      totalExpenses: Number(totalExpenses.toFixed(2)),
      recurringTotal: Number(recurringTotal.toFixed(2)),
      topCategory,
      insights,
    };
  }
}

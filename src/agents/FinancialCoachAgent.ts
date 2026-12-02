import { AgentInsight } from '../services/types';
import { BudgetPlanResult } from './BudgetPlannerAgent';
import { ExpenseAnalysisResult } from './ExpenseAnalystAgent';

/**
 * Subagente 3: Asesor Financiero (Coach)
 * Sintetiza los análisis de los otros 2 subagentes y responde consultas del usuario.
 * Preparado para conectarse a Gemini API / Firebase Functions en el futuro.
 */
export class FinancialCoachAgent {
  synthesize(
    expenseAnalysis: ExpenseAnalysisResult,
    budgetPlan: BudgetPlanResult
  ): AgentInsight[] {
    const netBalance = expenseAnalysis.totalIncome - expenseAnalysis.totalExpenses;
    const now = new Date().toISOString();

    const advice: AgentInsight = {
      id: `fc-summary-${Date.now()}`,
      agent: 'financial_coach',
      agentName: 'Asesor Financiero',
      title: netBalance >= 0 ? 'Salud financiera positiva' : 'Atención al flujo de caja',
      message:
        netBalance >= 0
          ? `Tu balance neto es de +${netBalance.toFixed(2)} €. Podrías destinar un 10% extra (${(
              netBalance * 0.1
            ).toFixed(2)} €) a tu meta principal.`
          : `Tus gastos superan a tus ingresos en ${Math.abs(netBalance).toFixed(
              2
            )} €. Revisa tus suscripciones y restauración.`,
      severity: netBalance >= 0 ? 'success' : 'warning',
      timestamp: now,
    };

    return [advice];
  }

  answerQuestion(
    question: string,
    expenseAnalysis: ExpenseAnalysisResult,
    budgetPlan: BudgetPlanResult
  ): string {
    const q = question.toLowerCase();

    if (q.includes('suscrip') || q.includes('fijo') || q.includes('recurrente')) {
      return `El Analista de Gastos detectó ${expenseAnalysis.recurringTotal.toFixed(
        2
      )} € en gastos recurrentes este mes. Revisar si usas todas tus suscripciones es una forma rápida de ahorrar.`;
    }

    if (q.includes('meta') || q.includes('ahorr') || q.includes('objetivo')) {
      const remaining = Math.max(0, budgetPlan.totalGoalTarget - budgetPlan.totalSaved);
      return `El Planificador indica que llevas ahorrados ${budgetPlan.totalSaved.toFixed(
        2
      )} € de un total de ${budgetPlan.totalGoalTarget.toFixed(
        2
      )} € en metas. Te faltan ${remaining.toFixed(2)} € para completarlas.`;
    }

    if (q.includes('presupuesto') || q.includes('gasto') || q.includes('límite')) {
      return `Has consumido el ${budgetPlan.budgetUsagePercent}% de tu presupuesto mensual (${budgetPlan.totalBudgetSpent.toFixed(
        2
      )} € de ${budgetPlan.totalBudgetLimit.toFixed(2)} €). Tu mayor categoría es ${
        expenseAnalysis.topCategory?.category ?? 'N/A'
      }.`;
    }

    const net = expenseAnalysis.totalIncome - expenseAnalysis.totalExpenses;
    return `Resumen del equipo multiagente: tienes un balance neto de ${net.toFixed(
      2
    )} €, un uso del presupuesto del ${budgetPlan.budgetUsagePercent}% y ${budgetPlan.totalSaved.toFixed(
      2
    )} € ahorrados. Pregúntame por "suscripciones", "metas" o "presupuesto" para más detalle.`;
  }
}

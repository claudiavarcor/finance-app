import { AgentInsight, Budget, SavingsGoal } from '../services/types';

export interface BudgetPlanResult {
  totalBudgetLimit: number;
  totalBudgetSpent: number;
  budgetUsagePercent: number;
  totalSaved: number;
  totalGoalTarget: number;
  insights: AgentInsight[];
}

/**
 * Subagente 2: Planificador de Metas y Presupuesto
 * Supervisa límites mensuales, alertas de consumo y progreso hacia metas de ahorro.
 */
export class BudgetPlannerAgent {
  evaluate(budgets: Budget[], goals: SavingsGoal[]): BudgetPlanResult {
    const totalBudgetLimit = budgets.reduce((acc, b) => acc + b.limit, 0);
    const totalBudgetSpent = budgets.reduce((acc, b) => acc + b.spent, 0);
    const budgetUsagePercent =
      totalBudgetLimit > 0 ? Math.round((totalBudgetSpent / totalBudgetLimit) * 100) : 0;

    const totalSaved = goals.reduce((acc, g) => acc + g.currentAmount, 0);
    const totalGoalTarget = goals.reduce((acc, g) => acc + g.targetAmount, 0);

    const insights: AgentInsight[] = [];
    const now = new Date().toISOString();

    const nearLimit = budgets.filter((b) => b.limit > 0 && b.spent / b.limit >= 0.75);
    nearLimit.forEach((b) => {
      const pct = Math.round((b.spent / b.limit) * 100);
      insights.push({
        id: `bp-lim-${b.id}`,
        agent: 'budget_planner',
        agentName: 'Planificador de Metas',
        title: `Presupuesto de ${b.category} al ${pct}%`,
        message: `Has gastado ${b.spent.toFixed(2)} € de ${b.limit.toFixed(2)} €.`,
        severity: pct >= 90 ? 'warning' : 'info',
        timestamp: now,
      });
    });

    if (goals.length > 0) {
      const mainGoal = goals[0];
      const remaining = Math.max(0, mainGoal.targetAmount - mainGoal.currentAmount);
      insights.push({
        id: `bp-goal-${mainGoal.id}`,
        agent: 'budget_planner',
        agentName: 'Planificador de Metas',
        title: `Meta: ${mainGoal.title}`,
        message:
          remaining === 0
            ? '¡Objetivo completado!'
            : `Te faltan ${remaining.toFixed(2)} € para alcanzar tu meta.`,
        severity: remaining === 0 ? 'success' : 'info',
        timestamp: now,
      });
    }

    return {
      totalBudgetLimit: Number(totalBudgetLimit.toFixed(2)),
      totalBudgetSpent: Number(totalBudgetSpent.toFixed(2)),
      budgetUsagePercent,
      totalSaved: Number(totalSaved.toFixed(2)),
      totalGoalTarget: Number(totalGoalTarget.toFixed(2)),
      insights,
    };
  }
}

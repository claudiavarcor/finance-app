import { AgentInsight, Budget, SavingsGoal, Transaction } from '../services/types';
import { BudgetPlannerAgent, BudgetPlanResult } from './BudgetPlannerAgent';
import { ExpenseAnalysisResult, ExpenseAnalystAgent } from './ExpenseAnalystAgent';
import { FinancialCoachAgent } from './FinancialCoachAgent';

export interface MultiAgentReport {
  expenseAnalysis: ExpenseAnalysisResult;
  budgetPlan: BudgetPlanResult;
  insights: AgentInsight[];
}

/**
 * Orquestador del sistema multiagente.
 * Coordina los 3 subagentes: Analista de Gastos, Planificador de Metas y Asesor Financiero.
 */
export class AgentOrchestrator {
  private expenseAnalyst = new ExpenseAnalystAgent();
  private budgetPlanner = new BudgetPlannerAgent();
  private financialCoach = new FinancialCoachAgent();

  runFullAnalysis(
    transactions: Transaction[],
    budgets: Budget[],
    goals: SavingsGoal[]
  ): MultiAgentReport {
    const expenseAnalysis = this.expenseAnalyst.analyze(transactions);
    const budgetPlan = this.budgetPlanner.evaluate(budgets, goals);
    const coachInsights = this.financialCoach.synthesize(expenseAnalysis, budgetPlan);

    return {
      expenseAnalysis,
      budgetPlan,
      insights: [...coachInsights, ...budgetPlan.insights, ...expenseAnalysis.insights],
    };
  }

  askCoach(
    question: string,
    transactions: Transaction[],
    budgets: Budget[],
    goals: SavingsGoal[]
  ): string {
    const expenseAnalysis = this.expenseAnalyst.analyze(transactions);
    const budgetPlan = this.budgetPlanner.evaluate(budgets, goals);
    return this.financialCoach.answerQuestion(question, expenseAnalysis, budgetPlan);
  }
}

export const agentOrchestrator = new AgentOrchestrator();

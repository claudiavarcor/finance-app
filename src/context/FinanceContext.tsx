import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { agentOrchestrator, MultiAgentReport } from '../agents/AgentOrchestrator';
import { financeRepository } from '../services/repository/FinanceRepository';
import { Budget, CoachMessage, SavingsGoal, Transaction } from '../services/types';

interface FinanceContextValue {
  transactions: Transaction[];
  budgets: Budget[];
  goals: SavingsGoal[];
  report: MultiAgentReport;
  messages: CoachMessage[];
  loading: boolean;
  addTransaction: (tx: Omit<Transaction, 'id'>) => Promise<void>;
  contributeToGoal: (goalId: string, amount: number) => Promise<void>;
  askCoach: (question: string) => void;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<CoachMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'coach',
      text: '¡Hola! Soy tu Asesor Financiero. Coordino al Analista de Gastos y al Planificador de Metas. Pregúntame por tus suscripciones, presupuesto o metas.',
      timestamp: new Date().toISOString(),
      contributingAgents: ['financial_coach', 'expense_analyst', 'budget_planner'],
    },
  ]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    const [txs, bgs, gls] = await Promise.all([
      financeRepository.getTransactions(),
      financeRepository.getBudgets(),
      financeRepository.getSavingsGoals(),
    ]);
    setTransactions(txs);
    setBudgets(bgs);
    setGoals(gls);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const report = useMemo(
    () => agentOrchestrator.runFullAnalysis(transactions, budgets, goals),
    [transactions, budgets, goals]
  );

  const addTransaction = useCallback(
    async (tx: Omit<Transaction, 'id'>) => {
      await financeRepository.addTransaction(tx);
      await loadAll();
    },
    [loadAll]
  );

  const contributeToGoal = useCallback(
    async (goalId: string, amount: number) => {
      await financeRepository.addSavingsContribution(goalId, amount);
      await loadAll();
    },
    [loadAll]
  );

  const askCoach = useCallback(
    (question: string) => {
      const userMsg: CoachMessage = {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: question,
        timestamp: new Date().toISOString(),
      };
      const answer = agentOrchestrator.askCoach(question, transactions, budgets, goals);
      const coachMsg: CoachMessage = {
        id: `c-${Date.now() + 1}`,
        sender: 'coach',
        text: answer,
        timestamp: new Date().toISOString(),
        contributingAgents: ['financial_coach', 'expense_analyst', 'budget_planner'],
      };
      setMessages((prev) => [...prev, userMsg, coachMsg]);
    },
    [transactions, budgets, goals]
  );

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        budgets,
        goals,
        report,
        messages,
        loading,
        addTransaction,
        contributeToGoal,
        askCoach,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export function useFinance(): FinanceContextValue {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance debe usarse dentro de FinanceProvider');
  return ctx;
}

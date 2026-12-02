export type TransactionType = 'expense' | 'income';

export type ExpenseCategory =
  | 'Alimentación'
  | 'Restauración'
  | 'Transporte'
  | 'Suscripciones'
  | 'Ocio'
  | 'Hogar'
  | 'Salud'
  | 'Otros';

export interface Transaction {
  id: string;
  title: string;
  amount: number; // Always positive; type determines sign
  type: TransactionType;
  category: ExpenseCategory | 'Ingreso';
  date: string; // ISO string
  isRecurring?: boolean;
}

export interface Budget {
  id: string;
  category: ExpenseCategory;
  limit: number;
  spent: number;
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
  roundUpEnabled?: boolean;
  recurringWeekly?: number;
}

export type AgentRole = 'expense_analyst' | 'budget_planner' | 'financial_coach';

export interface AgentInsight {
  id: string;
  agent: AgentRole;
  agentName: string;
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'success';
  timestamp: string;
}

export interface CoachMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
  contributingAgents?: AgentRole[];
}

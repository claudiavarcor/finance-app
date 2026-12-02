import { USE_MOCK_DATA } from '../firebase/config';
import { Budget, SavingsGoal, Transaction } from '../types';

export interface IFinanceRepository {
  getTransactions(): Promise<Transaction[]>;
  addTransaction(tx: Omit<Transaction, 'id'>): Promise<Transaction>;
  getBudgets(): Promise<Budget[]>;
  getSavingsGoals(): Promise<SavingsGoal[]>;
  addSavingsContribution(goalId: string, amount: number): Promise<SavingsGoal | null>;
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Nómina Mensual',
    amount: 2450,
    type: 'income',
    category: 'Ingreso',
    date: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'tx-2',
    title: 'Supermercado Mercadona',
    amount: 86.4,
    type: 'expense',
    category: 'Alimentación',
    date: '2026-12-01T18:30:00.000Z',
  },
  {
    id: 'tx-3',
    title: 'Netflix Estándar',
    amount: 12.99,
    type: 'expense',
    category: 'Suscripciones',
    date: '2026-12-01T10:00:00.000Z',
    isRecurring: true,
  },
  {
    id: 'tx-4',
    title: 'Spotify Duo',
    amount: 14.99,
    type: 'expense',
    category: 'Suscripciones',
    date: '2026-12-01T10:05:00.000Z',
    isRecurring: true,
  },
  {
    id: 'tx-5',
    title: 'Cena con amigos',
    amount: 48.5,
    type: 'expense',
    category: 'Restauración',
    date: '2026-11-30T21:30:00.000Z',
  },
  {
    id: 'tx-6',
    title: 'Abono Transporte',
    amount: 54.6,
    type: 'expense',
    category: 'Transporte',
    date: '2026-11-29T08:15:00.000Z',
    isRecurring: true,
  },
  {
    id: 'tx-7',
    title: 'Café de especialidad',
    amount: 4.2,
    type: 'expense',
    category: 'Restauración',
    date: '2026-12-02T09:15:00.000Z',
  },
];

const INITIAL_BUDGETS: Budget[] = [
  { id: 'b-1', category: 'Alimentación', limit: 350, spent: 86.4 },
  { id: 'b-2', category: 'Restauración', limit: 150, spent: 52.7 },
  { id: 'b-3', category: 'Suscripciones', limit: 45, spent: 27.98 },
  { id: 'b-4', category: 'Transporte', limit: 100, spent: 54.6 },
  { id: 'b-5', category: 'Ocio', limit: 120, spent: 0 },
];

const INITIAL_GOALS: SavingsGoal[] = [
  {
    id: 'g-1',
    title: 'Fondo de Emergencia',
    targetAmount: 3000,
    currentAmount: 1850,
    icon: 'shield',
    recurringWeekly: 25,
    roundUpEnabled: true,
  },
  {
    id: 'g-2',
    title: 'Viaje de Verano',
    targetAmount: 1200,
    currentAmount: 420,
    icon: 'plane',
    recurringWeekly: 15,
    roundUpEnabled: false,
  },
];

class MockFinanceRepository implements IFinanceRepository {
  private transactions: Transaction[] = [...INITIAL_TRANSACTIONS];
  private budgets: Budget[] = [...INITIAL_BUDGETS];
  private goals: SavingsGoal[] = [...INITIAL_GOALS];

  async getTransactions(): Promise<Transaction[]> {
    return [...this.transactions].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  async addTransaction(tx: Omit<Transaction, 'id'>): Promise<Transaction> {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Date.now()}`,
    };
    this.transactions = [newTx, ...this.transactions];

    if (newTx.type === 'expense' && newTx.category !== 'Ingreso') {
      const budget = this.budgets.find((b) => b.category === newTx.category);
      if (budget) {
        budget.spent = Number((budget.spent + newTx.amount).toFixed(2));
      }
    }
    return newTx;
  }

  async getBudgets(): Promise<Budget[]> {
    return [...this.budgets];
  }

  async getSavingsGoals(): Promise<SavingsGoal[]> {
    return [...this.goals];
  }

  async addSavingsContribution(goalId: string, amount: number): Promise<SavingsGoal | null> {
    const goal = this.goals.find((g) => g.id === goalId);
    if (!goal) return null;
    goal.currentAmount = Number((goal.currentAmount + amount).toFixed(2));
    return { ...goal };
  }
}

/**
 * Esqueleto preparado para conectar con Cloud Firestore más adelante.
 */
class FirebaseFinanceRepository implements IFinanceRepository {
  async getTransactions(): Promise<Transaction[]> {
    throw new Error('Firebase no conectado todavía. Mantén USE_MOCK_DATA = true en config.ts.');
  }
  async addTransaction(): Promise<Transaction> {
    throw new Error('Firebase no conectado todavía.');
  }
  async getBudgets(): Promise<Budget[]> {
    throw new Error('Firebase no conectado todavía.');
  }
  async getSavingsGoals(): Promise<SavingsGoal[]> {
    throw new Error('Firebase no conectado todavía.');
  }
  async addSavingsContribution(): Promise<SavingsGoal | null> {
    throw new Error('Firebase no conectado todavía.');
  }
}

export const financeRepository: IFinanceRepository = USE_MOCK_DATA
  ? new MockFinanceRepository()
  : new FirebaseFinanceRepository();

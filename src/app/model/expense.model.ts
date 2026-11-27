export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  paid: boolean;
  createdAt: Date | null;
}

export type NewExpense = Omit<Expense, 'id' | 'createdAt'>;
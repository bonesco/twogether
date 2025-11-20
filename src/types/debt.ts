/**
 * Debt Payoff Tracker - Type Definitions
 */

export interface Debt {
  id: string;
  name: string;
  balance: number;
  originalBalance: number;
  interestRate: number; // Annual percentage rate (e.g., 19.15 for 19.15%)
  minimumPayment: number;
  notes?: string; // For special notes like "0% promo ends in X months"
  category?: string; // e.g., "Credit Card", "HELOC", "Mortgage", etc.
  color?: string; // For UI visualization
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentStrategy {
  type: 'avalanche' | 'snowball' | 'custom';
  name: string;
  description: string;
  extraPayment: number; // Extra monthly payment beyond minimums
}

export interface MonthlyPayment {
  month: number; // Month number (1-based from start)
  date: Date;
  debtId: string;
  debtName: string;
  principalPayment: number;
  interestPayment: number;
  totalPayment: number;
  remainingBalance: number;
  extraPayment: number; // Extra payment applied this month
  isMinimumOnly: boolean;
}

export interface PayoffSchedule {
  strategy: PaymentStrategy;
  debts: Debt[];
  monthlyPayments: MonthlyPayment[];
  totalInterestPaid: number;
  totalPrincipalPaid: number;
  totalMonths: number;
  debtFreeDate: Date;
  totalCost: number; // Principal + Interest
}

export interface DebtSummary {
  totalDebt: number;
  totalMinimumPayment: number;
  totalDebts: number;
  averageInterestRate: number;
  highestInterestRate: number;
  lowestInterestRate: number;
}

export interface PayoffComparison {
  avalanche: PayoffSchedule;
  current: PayoffSchedule;
  interestSaved: number;
  monthsSaved: number;
}

// Form types
export interface DebtFormData {
  name: string;
  balance: number;
  interestRate: number;
  minimumPayment: number;
  notes?: string;
  category?: string;
}

export type DebtFormMode = 'add' | 'edit';

// Payoff method types
export type PayoffMethod = 'avalanche' | 'snowball' | 'custom';

// Simulator settings
export interface SimulatorSettings {
  extraPayment: number;
  method: PayoffMethod;
  customOrder?: string[]; // Array of debt IDs for custom payoff order
}

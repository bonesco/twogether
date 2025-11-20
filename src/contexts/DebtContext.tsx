/**
 * Debt Context
 * Manages debt state and provides actions for debt management
 */

import { createContext, useContext, useState, ReactNode } from 'react';
import type { Debt, DebtFormData, PayoffMethod } from '../types/debt';

interface DebtContextType {
  debts: Debt[];
  extraPayment: number;
  payoffMethod: PayoffMethod;
  addDebt: (data: DebtFormData) => void;
  updateDebt: (id: string, data: DebtFormData) => void;
  deleteDebt: (id: string) => void;
  setExtraPayment: (amount: number) => void;
  setPayoffMethod: (method: PayoffMethod) => void;
}

const DebtContext = createContext<DebtContextType | undefined>(undefined);

export function useDebt() {
  const context = useContext(DebtContext);
  if (!context) {
    throw new Error('useDebt must be used within a DebtProvider');
  }
  return context;
}

interface DebtProviderProps {
  children: ReactNode;
}

export function DebtProvider({ children }: DebtProviderProps) {
  const [debts, setDebts] = useState<Debt[]>([]);
  const [extraPayment, setExtraPaymentState] = useState(500);
  const [payoffMethod, setPayoffMethodState] = useState<PayoffMethod>('avalanche');

  const addDebt = (data: DebtFormData) => {
    const newDebt: Debt = {
      id: crypto.randomUUID(),
      name: data.name,
      balance: data.balance,
      originalBalance: data.balance, // Set original balance to current balance for new debts
      interestRate: data.interestRate,
      minimumPayment: data.minimumPayment,
      notes: data.notes,
      category: data.category,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setDebts((prev) => [...prev, newDebt]);
  };

  const updateDebt = (id: string, data: DebtFormData) => {
    setDebts((prev) =>
      prev.map((debt) => {
        if (debt.id === id) {
          return {
            ...debt,
            name: data.name,
            balance: data.balance,
            interestRate: data.interestRate,
            minimumPayment: data.minimumPayment,
            notes: data.notes,
            category: data.category,
            updatedAt: new Date(),
          };
        }
        return debt;
      })
    );
  };

  const deleteDebt = (id: string) => {
    setDebts((prev) => prev.filter((debt) => debt.id !== id));
  };

  const setExtraPayment = (amount: number) => {
    setExtraPaymentState(amount);
  };

  const setPayoffMethod = (method: PayoffMethod) => {
    setPayoffMethodState(method);
  };

  const value: DebtContextType = {
    debts,
    extraPayment,
    payoffMethod,
    addDebt,
    updateDebt,
    deleteDebt,
    setExtraPayment,
    setPayoffMethod,
  };

  return <DebtContext.Provider value={value}>{children}</DebtContext.Provider>;
}

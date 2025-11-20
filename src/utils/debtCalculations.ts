/**
 * Debt Payoff Tracker - Calculation Utilities
 */

import type {
  Debt,
  PaymentStrategy,
  MonthlyPayment,
  PayoffSchedule,
  DebtSummary,
  PayoffComparison,
  PayoffMethod,
} from '../types/debt';

/**
 * Calculate the monthly interest rate from annual percentage rate
 */
export function getMonthlyInterestRate(annualRate: number): number {
  return annualRate / 100 / 12;
}

/**
 * Calculate interest for a given balance and monthly rate
 */
export function calculateInterest(balance: number, monthlyRate: number): number {
  return balance * monthlyRate;
}

/**
 * Calculate debt summary statistics
 */
export function calculateDebtSummary(debts: Debt[]): DebtSummary {
  if (debts.length === 0) {
    return {
      totalDebt: 0,
      totalMinimumPayment: 0,
      totalDebts: 0,
      averageInterestRate: 0,
      highestInterestRate: 0,
      lowestInterestRate: 0,
    };
  }

  const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
  const totalMinimumPayment = debts.reduce((sum, debt) => sum + debt.minimumPayment, 0);
  const averageInterestRate =
    debts.reduce((sum, debt) => sum + debt.interestRate * debt.balance, 0) / totalDebt;
  const interestRates = debts.map((d) => d.interestRate);

  return {
    totalDebt,
    totalMinimumPayment,
    totalDebts: debts.length,
    averageInterestRate,
    highestInterestRate: Math.max(...interestRates),
    lowestInterestRate: Math.min(...interestRates),
  };
}

/**
 * Sort debts based on payoff strategy
 */
export function sortDebtsByStrategy(debts: Debt[], method: PayoffMethod): Debt[] {
  const debtsCopy = [...debts];

  switch (method) {
    case 'avalanche':
      // Highest interest rate first
      return debtsCopy.sort((a, b) => b.interestRate - a.interestRate);

    case 'snowball':
      // Lowest balance first
      return debtsCopy.sort((a, b) => a.balance - b.balance);

    case 'custom':
      // Keep original order (will be handled by custom order array)
      return debtsCopy;

    default:
      return debtsCopy;
  }
}

/**
 * Generate a complete payoff schedule for a set of debts
 */
export function generatePayoffSchedule(
  debts: Debt[],
  extraPayment: number,
  method: PayoffMethod,
  customOrder?: string[]
): PayoffSchedule {
  if (debts.length === 0) {
    return {
      strategy: {
        type: method,
        name: method === 'avalanche' ? 'Avalanche' : method === 'snowball' ? 'Snowball' : 'Custom',
        description: '',
        extraPayment,
      },
      debts: [],
      monthlyPayments: [],
      totalInterestPaid: 0,
      totalPrincipalPaid: 0,
      totalMonths: 0,
      debtFreeDate: new Date(),
      totalCost: 0,
    };
  }

  // Sort debts or use custom order
  let sortedDebts: Debt[];
  if (method === 'custom' && customOrder && customOrder.length > 0) {
    sortedDebts = customOrder
      .map((id) => debts.find((d) => d.id === id))
      .filter((d): d is Debt => d !== undefined);
    // Add any debts not in custom order at the end
    const remainingDebts = debts.filter((d) => !customOrder.includes(d.id));
    sortedDebts = [...sortedDebts, ...remainingDebts];
  } else {
    sortedDebts = sortDebtsByStrategy(debts, method);
  }

  // Create working copies of debts with current balances
  const workingDebts = sortedDebts.map((debt) => ({
    ...debt,
    currentBalance: debt.balance,
    isPaidOff: false,
  }));

  const monthlyPayments: MonthlyPayment[] = [];
  let totalInterestPaid = 0;
  let totalPrincipalPaid = 0;
  let monthCount = 0;
  const maxMonths = 600; // Safety limit: 50 years

  const startDate = new Date();

  // Simulate monthly payments until all debts are paid off
  while (workingDebts.some((d) => !d.isPaidOff) && monthCount < maxMonths) {
    monthCount++;
    const currentDate = new Date(startDate);
    currentDate.setMonth(currentDate.getMonth() + monthCount);

    let remainingExtraPayment = extraPayment;

    // Process each debt
    for (const debt of workingDebts) {
      if (debt.isPaidOff) continue;

      const monthlyRate = getMonthlyInterestRate(debt.interestRate);
      const interest = calculateInterest(debt.currentBalance, monthlyRate);

      // Minimum payment goes to principal (after interest)
      const principalFromMinimum = Math.max(0, debt.minimumPayment - interest);
      let totalPrincipal = principalFromMinimum;
      let extraApplied = 0;

      // Apply extra payment to the first non-paid-off debt in the priority order
      const firstUnpaidDebt = workingDebts.find((d) => !d.isPaidOff);
      if (firstUnpaidDebt && firstUnpaidDebt.id === debt.id && remainingExtraPayment > 0) {
        extraApplied = remainingExtraPayment;
        totalPrincipal += extraApplied;
        remainingExtraPayment = 0;
      }

      // Don't overpay
      if (totalPrincipal > debt.currentBalance) {
        totalPrincipal = debt.currentBalance;
        extraApplied = totalPrincipal - principalFromMinimum;
      }

      const totalPayment = interest + totalPrincipal;
      const newBalance = debt.currentBalance - totalPrincipal;

      // Record the payment
      monthlyPayments.push({
        month: monthCount,
        date: currentDate,
        debtId: debt.id,
        debtName: debt.name,
        principalPayment: totalPrincipal,
        interestPayment: interest,
        totalPayment: totalPayment,
        remainingBalance: newBalance,
        extraPayment: extraApplied,
        isMinimumOnly: extraApplied === 0,
      });

      totalInterestPaid += interest;
      totalPrincipalPaid += totalPrincipal;

      // Update working balance
      debt.currentBalance = newBalance;
      if (debt.currentBalance <= 0.01) {
        debt.isPaidOff = true;
        debt.currentBalance = 0;
      }
    }
  }

  const debtFreeDate = new Date(startDate);
  debtFreeDate.setMonth(debtFreeDate.getMonth() + monthCount);

  const totalOriginalDebt = debts.reduce((sum, d) => sum + d.balance, 0);

  return {
    strategy: {
      type: method,
      name: method === 'avalanche' ? 'Avalanche Method' : method === 'snowball' ? 'Snowball Method' : 'Custom Plan',
      description:
        method === 'avalanche'
          ? 'Pay off highest interest rate debts first'
          : method === 'snowball'
          ? 'Pay off lowest balance debts first'
          : 'Your custom payoff order',
      extraPayment,
    },
    debts: sortedDebts,
    monthlyPayments,
    totalInterestPaid,
    totalPrincipalPaid,
    totalMonths: monthCount,
    debtFreeDate,
    totalCost: totalOriginalDebt + totalInterestPaid,
  };
}

/**
 * Compare avalanche method with custom/current plan
 */
export function comparePayoffStrategies(
  debts: Debt[],
  extraPayment: number,
  currentMethod: PayoffMethod = 'snowball',
  customOrder?: string[]
): PayoffComparison {
  const avalanche = generatePayoffSchedule(debts, extraPayment, 'avalanche');
  const current = generatePayoffSchedule(debts, extraPayment, currentMethod, customOrder);

  const interestSaved = current.totalInterestPaid - avalanche.totalInterestPaid;
  const monthsSaved = current.totalMonths - avalanche.totalMonths;

  return {
    avalanche,
    current,
    interestSaved,
    monthsSaved,
  };
}

/**
 * Calculate projected debt-free date
 */
export function calculateDebtFreeDate(debts: Debt[], extraPayment: number, method: PayoffMethod): Date {
  const schedule = generatePayoffSchedule(debts, extraPayment, method);
  return schedule.debtFreeDate;
}

/**
 * Get monthly breakdown for a specific month
 */
export function getMonthlyBreakdown(schedule: PayoffSchedule, month: number): MonthlyPayment[] {
  return schedule.monthlyPayments.filter((payment) => payment.month === month);
}

/**
 * Format currency
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format currency with cents
 */
export function formatCurrencyWithCents(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format percentage
 */
export function formatPercentage(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * Format date
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Calculate progress percentage
 */
export function calculateProgress(current: number, original: number): number {
  if (original === 0) return 100;
  const paid = original - current;
  return Math.min(100, Math.max(0, (paid / original) * 100));
}

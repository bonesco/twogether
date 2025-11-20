/**
 * Debt Dashboard Component
 * Displays all debts with progress visualization
 */

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Pencil, Trash2, Calendar, TrendingDown } from 'lucide-react';
import type { Debt } from '../types/debt';
import {
  calculateProgress,
  formatCurrency,
  formatPercentage,
  formatDate,
} from '../utils/debtCalculations';

interface DebtDashboardProps {
  debts: Debt[];
  totalDebt: number;
  totalMinimumPayment: number;
  debtFreeDate: Date | null;
  onAddDebt: () => void;
  onEditDebt: (debt: Debt) => void;
  onDeleteDebt: (debtId: string) => void;
}

const DEBT_COLORS = [
  '#6366f1', // Blue
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#f59e0b', // Orange
  '#10b981', // Green
  '#06b6d4', // Cyan
  '#f43f5e', // Red
  '#a855f7', // Violet
];

export function DebtDashboard({
  debts,
  totalDebt,
  totalMinimumPayment,
  debtFreeDate,
  onAddDebt,
  onEditDebt,
  onDeleteDebt,
}: DebtDashboardProps) {
  // Assign colors to debts
  const debtsWithColors = debts.map((debt, index) => ({
    ...debt,
    color: debt.color || DEBT_COLORS[index % DEBT_COLORS.length],
  }));

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total Debt */}
        <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-xs text-[#9a9a9a]">Total Debt Remaining</p>
              <p className="text-2xl font-semibold text-white">{formatCurrency(totalDebt)}</p>
              <p className="text-xs text-[#9a9a9a]">{debts.length} active debts</p>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Payment */}
        <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-xs text-[#9a9a9a]">Total Minimum Payment</p>
              <p className="text-2xl font-semibold text-white">{formatCurrency(totalMinimumPayment)}</p>
              <p className="text-xs text-[#9a9a9a]">per month</p>
            </div>
          </CardContent>
        </Card>

        {/* Debt-Free Date */}
        <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-xs text-[#9a9a9a]">Projected Debt-Free Date</p>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#6366f1]" />
                <p className="text-2xl font-semibold text-white">
                  {debtFreeDate ? formatDate(debtFreeDate) : 'N/A'}
                </p>
              </div>
              <p className="text-xs text-[#9a9a9a]">with current plan</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Debts List */}
      <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-lg text-white">Your Debts</CardTitle>
          <Button
            onClick={onAddDebt}
            size="sm"
            className="bg-[#6366f1] hover:bg-[#5558e3] text-white"
          >
            Add Debt
          </Button>
        </CardHeader>
        <CardContent>
          {debts.length === 0 ? (
            <div className="text-center py-12">
              <TrendingDown className="h-12 w-12 text-[#6a6a6a] mx-auto mb-4" />
              <p className="text-[#9a9a9a] mb-4">No debts tracked yet</p>
              <Button
                onClick={onAddDebt}
                className="bg-[#6366f1] hover:bg-[#5558e3] text-white"
              >
                Add Your First Debt
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {debtsWithColors.map((debt) => {
                const progress = calculateProgress(debt.balance, debt.originalBalance);
                const paidAmount = debt.originalBalance - debt.balance;

                return (
                  <div
                    key={debt.id}
                    className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a] hover:border-[#3a3a3a] transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div
                            className="h-3 w-3 rounded-full"
                            style={{ backgroundColor: debt.color }}
                          />
                          <h3 className="text-sm font-semibold text-white">{debt.name}</h3>
                          {debt.category && (
                            <span className="text-xs text-[#6a6a6a] bg-[#1a1a1a] px-2 py-0.5 rounded">
                              {debt.category}
                            </span>
                          )}
                        </div>
                        {debt.notes && (
                          <p className="text-xs text-[#9a9a9a] mt-1 ml-5">{debt.notes}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onEditDebt(debt)}
                          className="h-8 w-8 p-0 text-[#9a9a9a] hover:text-white hover:bg-[#2a2a2a]"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onDeleteDebt(debt.id)}
                          className="h-8 w-8 p-0 text-[#9a9a9a] hover:text-red-500 hover:bg-[#2a2a2a]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[#9a9a9a]">
                          Paid: {formatCurrency(paidAmount)}
                        </span>
                        <span className="text-white font-medium">
                          {progress.toFixed(1)}% paid off
                        </span>
                      </div>
                      <Progress
                        value={progress}
                        className="h-2"
                        style={{
                          // @ts-expect-error - CSS custom property
                          '--progress-background': debt.color,
                        }}
                      />
                    </div>

                    {/* Debt Details */}
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-[#6a6a6a] mb-1">Balance</p>
                        <p className="text-sm font-semibold text-white">
                          {formatCurrency(debt.balance)}
                        </p>
                        <p className="text-xs text-[#6a6a6a]">
                          of {formatCurrency(debt.originalBalance)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-[#6a6a6a] mb-1">Interest Rate</p>
                        <p className="text-sm font-semibold text-white">
                          {formatPercentage(debt.interestRate)}
                        </p>
                        <p className="text-xs text-[#6a6a6a]">APR</p>
                      </div>
                      <div>
                        <p className="text-xs text-[#6a6a6a] mb-1">Min. Payment</p>
                        <p className="text-sm font-semibold text-white">
                          {formatCurrency(debt.minimumPayment)}
                        </p>
                        <p className="text-xs text-[#6a6a6a]">per month</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

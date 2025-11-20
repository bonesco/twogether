/**
 * Payoff Strategy Comparison Component
 * Compare Avalanche method vs current payoff plan
 */

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingDown, Calendar, DollarSign, Clock, Flame, Award } from 'lucide-react';
import type { PayoffComparison } from '../types/debt';
import { formatCurrency, formatDate } from '../utils/debtCalculations';

interface StrategyComparisonProps {
  comparison: PayoffComparison | null;
  extraPayment: number;
}

export function StrategyComparison({ comparison, extraPayment }: StrategyComparisonProps) {
  if (!comparison) {
    return (
      <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
        <CardContent className="py-12">
          <div className="text-center">
            <TrendingDown className="h-12 w-12 text-[#6a6a6a] mx-auto mb-4" />
            <p className="text-[#9a9a9a]">Add debts to see payoff strategy comparison</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const { avalanche, current, interestSaved, monthsSaved } = comparison;

  return (
    <div className="space-y-6">
      {/* Comparison Header */}
      <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
        <CardHeader>
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <Award className="h-5 w-5 text-[#6366f1]" />
            Strategy Comparison
          </CardTitle>
          <p className="text-sm text-[#9a9a9a]">
            Comparing strategies with {formatCurrency(extraPayment)} extra monthly payment
          </p>
        </CardHeader>
        <CardContent>
          {interestSaved > 0 && monthsSaved > 0 && (
            <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#10b981]/20">
              <div className="flex items-start gap-3">
                <Flame className="h-5 w-5 text-[#10b981] mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white mb-1">
                    Avalanche Method Saves You Money!
                  </p>
                  <p className="text-xs text-[#9a9a9a]">
                    Save <span className="text-[#10b981] font-semibold">{formatCurrency(interestSaved)}</span> in
                    interest and get out of debt{' '}
                    <span className="text-[#10b981] font-semibold">{monthsSaved} months earlier</span> by switching to
                    the Avalanche method.
                  </p>
                </div>
              </div>
            </div>
          )}
          {interestSaved <= 0 && (
            <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#6366f1]/20">
              <div className="flex items-start gap-3">
                <Award className="h-5 w-5 text-[#6366f1] mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-white mb-1">You're Already Optimized!</p>
                  <p className="text-xs text-[#9a9a9a]">
                    Your current plan is already as efficient as the Avalanche method.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Avalanche Method */}
        <Card className="bg-[#1a1a1a] border-[#2a2a2a] hover:border-[#6366f1] transition-colors">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base text-white flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#6366f1]" />
                Avalanche Method
              </CardTitle>
              {interestSaved > 0 && (
                <Badge className="bg-[#10b981] text-white">Recommended</Badge>
              )}
            </div>
            <p className="text-xs text-[#9a9a9a]">Pay off highest interest first</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Strategy Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-[#6a6a6a]" />
                  <span className="text-xs text-[#9a9a9a]">Total Interest Paid</span>
                </div>
                <span className="text-sm font-semibold text-white">
                  {formatCurrency(avalanche.totalInterestPaid)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#6a6a6a]" />
                  <span className="text-xs text-[#9a9a9a]">Payoff Timeline</span>
                </div>
                <span className="text-sm font-semibold text-white">
                  {avalanche.totalMonths} months
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#6a6a6a]" />
                  <span className="text-xs text-[#9a9a9a]">Debt-Free Date</span>
                </div>
                <span className="text-sm font-semibold text-white">
                  {formatDate(avalanche.debtFreeDate)}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#2a2a2a]">
                <span className="text-xs text-[#9a9a9a]">Total Cost</span>
                <span className="text-sm font-semibold text-white">
                  {formatCurrency(avalanche.totalCost)}
                </span>
              </div>
            </div>

            {/* Payoff Order */}
            <div className="bg-[#0a0a0a] rounded-lg p-3 border border-[#2a2a2a]">
              <p className="text-xs text-[#9a9a9a] mb-2 font-medium">Payoff Order:</p>
              <ol className="space-y-1">
                {avalanche.debts.map((debt, index) => (
                  <li key={debt.id} className="text-xs text-white flex items-center gap-2">
                    <span className="text-[#6a6a6a] font-mono">{index + 1}.</span>
                    <span className="flex-1">{debt.name}</span>
                    <span className="text-[#6a6a6a]">{debt.interestRate.toFixed(2)}%</span>
                  </li>
                ))}
              </ol>
            </div>
          </CardContent>
        </Card>

        {/* Current/Custom Method */}
        <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-white flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-[#8b5cf6]" />
              {current.strategy.type === 'snowball' ? 'Snowball Method' : 'Your Current Plan'}
            </CardTitle>
            <p className="text-xs text-[#9a9a9a]">
              {current.strategy.type === 'snowball' ? 'Pay off lowest balance first' : current.strategy.description}
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Strategy Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-[#6a6a6a]" />
                  <span className="text-xs text-[#9a9a9a]">Total Interest Paid</span>
                </div>
                <span className="text-sm font-semibold text-white">
                  {formatCurrency(current.totalInterestPaid)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#6a6a6a]" />
                  <span className="text-xs text-[#9a9a9a]">Payoff Timeline</span>
                </div>
                <span className="text-sm font-semibold text-white">
                  {current.totalMonths} months
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#6a6a6a]" />
                  <span className="text-xs text-[#9a9a9a]">Debt-Free Date</span>
                </div>
                <span className="text-sm font-semibold text-white">
                  {formatDate(current.debtFreeDate)}
                </span>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#2a2a2a]">
                <span className="text-xs text-[#9a9a9a]">Total Cost</span>
                <span className="text-sm font-semibold text-white">
                  {formatCurrency(current.totalCost)}
                </span>
              </div>
            </div>

            {/* Payoff Order */}
            <div className="bg-[#0a0a0a] rounded-lg p-3 border border-[#2a2a2a]">
              <p className="text-xs text-[#9a9a9a] mb-2 font-medium">Payoff Order:</p>
              <ol className="space-y-1">
                {current.debts.map((debt, index) => (
                  <li key={debt.id} className="text-xs text-white flex items-center gap-2">
                    <span className="text-[#6a6a6a] font-mono">{index + 1}.</span>
                    <span className="flex-1">{debt.name}</span>
                    <span className="text-[#6a6a6a]">
                      {current.strategy.type === 'snowball'
                        ? formatCurrency(debt.balance)
                        : `${debt.interestRate.toFixed(2)}%`}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/**
 * Monthly Breakdown Component
 * Shows detailed monthly payment breakdown
 */

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { ChevronLeft, ChevronRight, Calendar, TrendingDown, Zap } from 'lucide-react';
import type { PayoffSchedule } from '../types/debt';
import { formatCurrency, formatCurrencyWithCents } from '../utils/debtCalculations';

interface MonthlyBreakdownProps {
  schedule: PayoffSchedule | null;
}

export function MonthlyBreakdown({ schedule }: MonthlyBreakdownProps) {
  const [currentMonth, setCurrentMonth] = useState(1);

  if (!schedule || schedule.monthlyPayments.length === 0) {
    return (
      <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
        <CardContent className="py-12">
          <div className="text-center">
            <Calendar className="h-12 w-12 text-[#6a6a6a] mx-auto mb-4" />
            <p className="text-[#9a9a9a]">Add debts to see monthly payment breakdown</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const monthPayments = schedule.monthlyPayments.filter((p) => p.month === currentMonth);
  const monthDate = monthPayments[0]?.date || new Date();
  const totalPrincipal = monthPayments.reduce((sum, p) => sum + p.principalPayment, 0);
  const totalInterest = monthPayments.reduce((sum, p) => sum + p.interestPayment, 0);
  const totalExtra = monthPayments.reduce((sum, p) => sum + p.extraPayment, 0);
  const totalPayment = totalPrincipal + totalInterest;

  const debtWithExtra = monthPayments.find((p) => p.extraPayment > 0);

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => Math.max(1, prev - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => Math.min(schedule.totalMonths, prev + 1));
  };

  const handleFirstMonth = () => {
    setCurrentMonth(1);
  };

  const handleLastMonth = () => {
    setCurrentMonth(schedule.totalMonths);
  };

  return (
    <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg text-white flex items-center gap-2">
              <Calendar className="h-5 w-5 text-[#6366f1]" />
              Monthly Payment Breakdown
            </CardTitle>
            <p className="text-sm text-[#9a9a9a] mt-1">
              {monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleFirstMonth}
              disabled={currentMonth === 1}
              className="h-8 px-2 bg-transparent border-[#2a2a2a] text-white hover:bg-[#2a2a2a] disabled:opacity-30"
            >
              First
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrevMonth}
              disabled={currentMonth === 1}
              className="h-8 w-8 p-0 bg-transparent border-[#2a2a2a] text-white hover:bg-[#2a2a2a] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-white font-medium px-3">
              Month {currentMonth} of {schedule.totalMonths}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextMonth}
              disabled={currentMonth === schedule.totalMonths}
              className="h-8 w-8 p-0 bg-transparent border-[#2a2a2a] text-white hover:bg-[#2a2a2a] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLastMonth}
              disabled={currentMonth === schedule.totalMonths}
              className="h-8 px-2 bg-transparent border-[#2a2a2a] text-white hover:bg-[#2a2a2a] disabled:opacity-30"
            >
              Last
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Month Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
            <p className="text-xs text-[#6a6a6a] mb-1">Total Payment</p>
            <p className="text-lg font-semibold text-white">{formatCurrency(totalPayment)}</p>
          </div>
          <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
            <p className="text-xs text-[#6a6a6a] mb-1">Principal</p>
            <p className="text-lg font-semibold text-[#10b981]">{formatCurrency(totalPrincipal)}</p>
          </div>
          <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
            <p className="text-xs text-[#6a6a6a] mb-1">Interest</p>
            <p className="text-lg font-semibold text-[#f59e0b]">{formatCurrency(totalInterest)}</p>
          </div>
          <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
            <p className="text-xs text-[#6a6a6a] mb-1">Extra Payment</p>
            <p className="text-lg font-semibold text-[#6366f1]">{formatCurrency(totalExtra)}</p>
          </div>
        </div>

        {/* Extra Payment Callout */}
        {debtWithExtra && (
          <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#6366f1]/20">
            <div className="flex items-start gap-3">
              <Zap className="h-5 w-5 text-[#6366f1] mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-white mb-1">Extra Payment Applied</p>
                <p className="text-xs text-[#9a9a9a]">
                  Your extra payment of{' '}
                  <span className="text-[#6366f1] font-semibold">
                    {formatCurrency(debtWithExtra.extraPayment)}
                  </span>{' '}
                  is going to <span className="text-white font-semibold">{debtWithExtra.debtName}</span> this month,
                  accelerating your payoff progress!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Payment Breakdown Table */}
        <div className="border border-[#2a2a2a] rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-[#2a2a2a] hover:bg-transparent">
                <TableHead className="text-white">Debt</TableHead>
                <TableHead className="text-white text-right">Principal</TableHead>
                <TableHead className="text-white text-right">Interest</TableHead>
                <TableHead className="text-white text-right">Extra</TableHead>
                <TableHead className="text-white text-right">Total</TableHead>
                <TableHead className="text-white text-right">New Balance</TableHead>
                <TableHead className="text-white text-right">Progress</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {monthPayments.map((payment) => {
                const debt = schedule.debts.find((d) => d.id === payment.debtId);
                const progress = debt
                  ? ((debt.originalBalance - payment.remainingBalance) / debt.originalBalance) * 100
                  : 0;

                return (
                  <TableRow key={payment.debtId} className="border-[#2a2a2a] hover:bg-[#0a0a0a]/50">
                    <TableCell className="font-medium text-white">
                      <div className="flex items-center gap-2">
                        {payment.debtName}
                        {payment.extraPayment > 0 && (
                          <Badge className="bg-[#6366f1] text-white text-xs">Priority</Badge>
                        )}
                        {payment.remainingBalance === 0 && (
                          <Badge className="bg-[#10b981] text-white text-xs">Paid Off!</Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-[#10b981] font-medium">
                      {formatCurrencyWithCents(payment.principalPayment)}
                    </TableCell>
                    <TableCell className="text-right text-[#f59e0b]">
                      {formatCurrencyWithCents(payment.interestPayment)}
                    </TableCell>
                    <TableCell className="text-right text-[#6366f1] font-medium">
                      {payment.extraPayment > 0 ? formatCurrencyWithCents(payment.extraPayment) : '-'}
                    </TableCell>
                    <TableCell className="text-right text-white font-medium">
                      {formatCurrencyWithCents(payment.totalPayment)}
                    </TableCell>
                    <TableCell className="text-right text-white">
                      {formatCurrency(payment.remainingBalance)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Progress value={progress} className="w-16 h-1.5" />
                        <span className="text-xs text-[#9a9a9a] w-10">{progress.toFixed(0)}%</span>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        {/* Principal vs Interest Visualization */}
        <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
          <p className="text-xs text-[#9a9a9a] mb-3 font-medium">Payment Distribution</p>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex-1 h-8 bg-[#2a2a2a] rounded-md overflow-hidden flex">
              <div
                className="bg-[#10b981] flex items-center justify-center text-xs text-white font-medium"
                style={{ width: `${(totalPrincipal / totalPayment) * 100}%` }}
              >
                {totalPrincipal > 0 && ((totalPrincipal / totalPayment) * 100).toFixed(0)}%
              </div>
              <div
                className="bg-[#f59e0b] flex items-center justify-center text-xs text-white font-medium"
                style={{ width: `${(totalInterest / totalPayment) * 100}%` }}
              >
                {totalInterest > 0 && ((totalInterest / totalPayment) * 100).toFixed(0)}%
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#10b981]" />
              <span className="text-[#9a9a9a]">Principal: {formatCurrency(totalPrincipal)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#f59e0b]" />
              <span className="text-[#9a9a9a]">Interest: {formatCurrency(totalInterest)}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

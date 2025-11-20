/**
 * Payment Simulator Component
 * Interactive tool to adjust extra payments and see impact
 */

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DollarSign, Calendar, TrendingUp, Sparkles } from 'lucide-react';
import type { Debt, PayoffMethod } from '../types/debt';
import { generatePayoffSchedule, formatCurrency, formatDate, calculateDebtSummary } from '../utils/debtCalculations';

interface PaymentSimulatorProps {
  debts: Debt[];
  currentExtraPayment: number;
  currentMethod: PayoffMethod;
  onExtraPaymentChange: (amount: number) => void;
  onMethodChange: (method: PayoffMethod) => void;
}

export function PaymentSimulator({
  debts,
  currentExtraPayment,
  currentMethod,
  onExtraPaymentChange,
  onMethodChange,
}: PaymentSimulatorProps) {
  const [simulatedPayment, setSimulatedPayment] = useState(currentExtraPayment);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setSimulatedPayment(currentExtraPayment);
  }, [currentExtraPayment]);

  if (debts.length === 0) {
    return null;
  }

  // Calculate scenarios
  const summary = calculateDebtSummary(debts);
  const currentSchedule = generatePayoffSchedule(debts, simulatedPayment, currentMethod);
  const zeroExtraSchedule = generatePayoffSchedule(debts, 0, currentMethod);

  // Comparison data for chart
  const scenarios = [
    {
      name: 'Minimum Only',
      months: zeroExtraSchedule.totalMonths,
      interest: zeroExtraSchedule.totalInterestPaid,
      total: zeroExtraSchedule.totalCost,
    },
  ];

  // Add scenarios for different payment amounts
  const paymentSteps = [100, 250, 500, 750, 1000];
  paymentSteps.forEach((payment) => {
    if (payment !== simulatedPayment) {
      const schedule = generatePayoffSchedule(debts, payment, currentMethod);
      scenarios.push({
        name: `+$${payment}`,
        months: schedule.totalMonths,
        interest: schedule.totalInterestPaid,
        total: schedule.totalCost,
      });
    }
  });

  // Add current simulated payment
  scenarios.push({
    name: `+$${simulatedPayment}`,
    months: currentSchedule.totalMonths,
    interest: currentSchedule.totalInterestPaid,
    total: currentSchedule.totalCost,
  });

  // Sort by payment amount
  scenarios.sort((a, b) => {
    const aVal = a.name === 'Minimum Only' ? 0 : parseInt(a.name.replace(/[+$]/g, ''));
    const bVal = b.name === 'Minimum Only' ? 0 : parseInt(b.name.replace(/[+$]/g, ''));
    return aVal - bVal;
  });

  const handleSliderChange = (values: number[]) => {
    setSimulatedPayment(values[0]);
  };

  const handleInputChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    setSimulatedPayment(Math.max(0, Math.min(5000, numValue)));
  };

  const handleApply = () => {
    onExtraPaymentChange(simulatedPayment);
    setIsEditing(false);
  };

  const handleReset = () => {
    setSimulatedPayment(currentExtraPayment);
    setIsEditing(false);
  };

  const hasChanges = simulatedPayment !== currentExtraPayment;

  // Calculate savings compared to minimum payments
  const monthsSaved = zeroExtraSchedule.totalMonths - currentSchedule.totalMonths;
  const interestSaved = zeroExtraSchedule.totalInterestPaid - currentSchedule.totalInterestPaid;

  return (
    <div className="space-y-6">
      {/* Simulator Controls */}
      <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
        <CardHeader>
          <CardTitle className="text-lg text-white flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#6366f1]" />
            Payment Simulator
          </CardTitle>
          <p className="text-sm text-[#9a9a9a]">Adjust your extra monthly payment to see the impact on your payoff timeline</p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Extra Payment Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-sm text-white">Extra Monthly Payment</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  value={simulatedPayment}
                  onChange={(e) => {
                    handleInputChange(e.target.value);
                    setIsEditing(true);
                  }}
                  className="w-24 h-8 bg-[#0a0a0a] border-[#2a2a2a] text-white text-sm text-right"
                />
                <span className="text-sm text-[#9a9a9a]">/ month</span>
              </div>
            </div>

            <Slider
              value={[simulatedPayment]}
              onValueChange={(values) => {
                handleSliderChange(values);
                setIsEditing(true);
              }}
              min={0}
              max={2000}
              step={25}
              className="w-full"
            />

            <div className="flex items-center justify-between text-xs text-[#6a6a6a]">
              <span>$0</span>
              <span>$2,000</span>
            </div>
          </div>

          {/* Quick Amounts */}
          <div className="flex flex-wrap gap-2">
            {[0, 100, 250, 500, 750, 1000].map((amount) => (
              <Button
                key={amount}
                variant={simulatedPayment === amount ? 'default' : 'outline'}
                size="sm"
                onClick={() => {
                  setSimulatedPayment(amount);
                  setIsEditing(true);
                }}
                className={
                  simulatedPayment === amount
                    ? 'bg-[#6366f1] hover:bg-[#5558e3] text-white'
                    : 'bg-transparent border-[#2a2a2a] text-white hover:bg-[#2a2a2a]'
                }
              >
                ${amount}
              </Button>
            ))}
          </div>

          {/* Apply/Reset Buttons */}
          {hasChanges && (
            <div className="flex gap-2 pt-2">
              <Button onClick={handleApply} className="flex-1 bg-[#6366f1] hover:bg-[#5558e3] text-white">
                Apply Changes
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                className="bg-transparent border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
              >
                Reset
              </Button>
            </div>
          )}

          {/* Impact Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#2a2a2a]">
            <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-[#6366f1]" />
                <span className="text-xs text-[#9a9a9a]">Debt-Free Date</span>
              </div>
              <p className="text-lg font-semibold text-white">{formatDate(currentSchedule.debtFreeDate)}</p>
              {monthsSaved > 0 && (
                <p className="text-xs text-[#10b981] mt-1">{monthsSaved} months earlier</p>
              )}
            </div>

            <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="h-4 w-4 text-[#6366f1]" />
                <span className="text-xs text-[#9a9a9a]">Total Interest</span>
              </div>
              <p className="text-lg font-semibold text-white">
                {formatCurrency(currentSchedule.totalInterestPaid)}
              </p>
              {interestSaved > 0 && (
                <p className="text-xs text-[#10b981] mt-1">Save {formatCurrency(interestSaved)}</p>
              )}
            </div>

            <div className="bg-[#0a0a0a] rounded-lg p-4 border border-[#2a2a2a]">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-4 w-4 text-[#6366f1]" />
                <span className="text-xs text-[#9a9a9a]">Total Months</span>
              </div>
              <p className="text-lg font-semibold text-white">{currentSchedule.totalMonths}</p>
              <p className="text-xs text-[#6a6a6a] mt-1">to be debt-free</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Comparison Chart */}
      <Card className="bg-[#1a1a1a] border-[#2a2a2a]">
        <CardHeader>
          <CardTitle className="text-base text-white">Payment Scenarios Comparison</CardTitle>
          <p className="text-xs text-[#9a9a9a]">See how different extra payment amounts affect your total interest</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scenarios}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="name" stroke="#6a6a6a" style={{ fontSize: '12px' }} />
              <YAxis stroke="#6a6a6a" style={{ fontSize: '12px' }} tickFormatter={(value) => `$${value / 1000}k`} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  borderRadius: '8px',
                  color: '#fff',
                }}
                formatter={(value: number) => formatCurrency(value)}
                labelStyle={{ color: '#9a9a9a' }}
              />
              <Legend
                wrapperStyle={{ fontSize: '12px', color: '#9a9a9a' }}
                iconType="rect"
              />
              <Bar dataKey="interest" fill="#6366f1" name="Total Interest Paid" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

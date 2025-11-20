/**
 * Debt Section Component
 * Main component for debt payoff tracking and planning
 */

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DebtProvider, useDebt } from '../contexts/DebtContext';
import { DebtForm } from './DebtForm';
import { DebtDashboard } from './DebtDashboard';
import { StrategyComparison } from './StrategyComparison';
import { PaymentSimulator } from './PaymentSimulator';
import { MonthlyBreakdown } from './MonthlyBreakdown';
import type { Debt, DebtFormMode } from '../types/debt';
import {
  calculateDebtSummary,
  comparePayoffStrategies,
  generatePayoffSchedule,
} from '../utils/debtCalculations';

function DebtSectionContent() {
  const { debts, extraPayment, payoffMethod, addDebt, updateDebt, deleteDebt, setExtraPayment, setPayoffMethod } =
    useDebt();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<DebtFormMode>('add');
  const [selectedDebt, setSelectedDebt] = useState<Debt | undefined>(undefined);
  const [activeTab, setActiveTab] = useState('dashboard');

  // Calculate debt summary
  const summary = calculateDebtSummary(debts);

  // Generate current payoff schedule
  const currentSchedule = debts.length > 0 ? generatePayoffSchedule(debts, extraPayment, payoffMethod) : null;

  // Compare strategies
  const comparison = debts.length > 0 ? comparePayoffStrategies(debts, extraPayment, payoffMethod) : null;

  const handleAddDebt = () => {
    setFormMode('add');
    setSelectedDebt(undefined);
    setIsFormOpen(true);
  };

  const handleEditDebt = (debt: Debt) => {
    setFormMode('edit');
    setSelectedDebt(debt);
    setIsFormOpen(true);
  };

  const handleDeleteDebt = (debtId: string) => {
    if (window.confirm('Are you sure you want to delete this debt?')) {
      deleteDebt(debtId);
    }
  };

  const handleFormSubmit = (data: any) => {
    if (formMode === 'add') {
      addDebt(data);
    } else if (formMode === 'edit' && selectedDebt) {
      updateDebt(selectedDebt.id, data);
    }
  };

  const handleFormClose = () => {
    setIsFormOpen(false);
    setSelectedDebt(undefined);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-white mb-2">Debt Payoff Tracker</h1>
        <p className="text-sm text-[#9a9a9a]">
          Track your debts, compare payoff strategies, and plan your path to being debt-free
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6 bg-[#1a1a1a] border border-[#2a2a2a] p-1">
          <TabsTrigger
            value="dashboard"
            className="data-[state=active]:bg-[#6366f1] data-[state=active]:text-white text-[#9a9a9a]"
          >
            Dashboard
          </TabsTrigger>
          <TabsTrigger
            value="comparison"
            className="data-[state=active]:bg-[#6366f1] data-[state=active]:text-white text-[#9a9a9a]"
          >
            Strategy Comparison
          </TabsTrigger>
          <TabsTrigger
            value="simulator"
            className="data-[state=active]:bg-[#6366f1] data-[state=active]:text-white text-[#9a9a9a]"
          >
            Payment Simulator
          </TabsTrigger>
          <TabsTrigger
            value="monthly"
            className="data-[state=active]:bg-[#6366f1] data-[state=active]:text-white text-[#9a9a9a]"
          >
            Monthly Breakdown
          </TabsTrigger>
        </TabsList>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="mt-0">
          <DebtDashboard
            debts={debts}
            totalDebt={summary.totalDebt}
            totalMinimumPayment={summary.totalMinimumPayment}
            debtFreeDate={currentSchedule?.debtFreeDate || null}
            onAddDebt={handleAddDebt}
            onEditDebt={handleEditDebt}
            onDeleteDebt={handleDeleteDebt}
          />
        </TabsContent>

        {/* Strategy Comparison Tab */}
        <TabsContent value="comparison" className="mt-0">
          <StrategyComparison comparison={comparison} extraPayment={extraPayment} />
        </TabsContent>

        {/* Payment Simulator Tab */}
        <TabsContent value="simulator" className="mt-0">
          <PaymentSimulator
            debts={debts}
            currentExtraPayment={extraPayment}
            currentMethod={payoffMethod}
            onExtraPaymentChange={setExtraPayment}
            onMethodChange={setPayoffMethod}
          />
        </TabsContent>

        {/* Monthly Breakdown Tab */}
        <TabsContent value="monthly" className="mt-0">
          <MonthlyBreakdown schedule={currentSchedule} />
        </TabsContent>
      </Tabs>

      {/* Debt Form Dialog */}
      <DebtForm
        isOpen={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        mode={formMode}
        initialData={selectedDebt}
      />
    </div>
  );
}

export function DebtSection() {
  return (
    <DebtProvider>
      <DebtSectionContent />
    </DebtProvider>
  );
}

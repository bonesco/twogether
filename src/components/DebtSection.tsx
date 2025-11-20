import { Plus } from 'lucide-react';

export function DebtSection() {
  const debts = [
    {
      id: 1,
      name: 'Credit Card - Visa',
      balance: 3450,
      originalAmount: 5000,
      interestRate: 18.99,
      minimumPayment: 85,
      nextPayment: '2025-12-01',
      category: 'Credit Card',
      color: '#ef4444',
    },
    {
      id: 2,
      name: 'Car Loan',
      balance: 15000,
      originalAmount: 25000,
      interestRate: 4.5,
      minimumPayment: 425,
      nextPayment: '2025-12-05',
      category: 'Auto',
      color: '#6366f1',
    },
    {
      id: 3,
      name: 'Student Loan',
      balance: 10000,
      originalAmount: 15000,
      interestRate: 5.2,
      minimumPayment: 150,
      nextPayment: '2025-12-10',
      category: 'Education',
      color: '#8b5cf6',
    },
  ];

  const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
  const totalMinimum = debts.reduce((sum, debt) => sum + debt.minimumPayment, 0);

  return (
    <div className="p-6 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white mb-1">Debt</h2>
          <p className="text-[#9a9a9a] text-xs">Track and manage your debt payments</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-black rounded-md hover:bg-gray-200 transition-colors text-xs">
          <Plus className="w-3.5 h-3.5" />
          Add Debt
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-[#9a9a9a] text-xs">Total Debt</span>
          </div>
          <div className="text-white font-mono text-xl">${totalDebt.toLocaleString()}</div>
          <div className="text-xs text-[#9a9a9a] mt-1">{debts.length} active debts</div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="text-[#9a9a9a] text-xs">Monthly Payment</span>
          </div>
          <div className="text-white font-mono text-xl">${totalMinimum.toLocaleString()}</div>
          <div className="text-xs text-[#9a9a9a] mt-1">Minimum payments</div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[#9a9a9a] text-xs">Next Payment</span>
          </div>
          <div className="text-white font-mono text-xl">Dec 1</div>
          <div className="text-xs text-[#9a9a9a] mt-1">In 11 days</div>
        </div>
      </div>

      {/* Debt List */}
      <div className="space-y-3">
        {debts.map((debt) => {
          const progress = ((debt.originalAmount - debt.balance) / debt.originalAmount) * 100;
          
          return (
            <div key={debt.id} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: debt.color }} />
                    <h3 className="text-white text-sm">{debt.name}</h3>
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-[#0a0a0a] text-[#9a9a9a] rounded text-xs">
                    {debt.category}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-white font-mono">${debt.balance.toLocaleString()}</div>
                  <div className="text-xs text-[#9a9a9a]">of ${debt.originalAmount.toLocaleString()}</div>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-[#9a9a9a]">Payoff Progress</span>
                  <span className="text-xs text-white font-mono">{progress.toFixed(1)}%</span>
                </div>
                <div className="bg-[#0a0a0a] rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full"
                    style={{ 
                      width: `${progress}%`,
                      backgroundColor: debt.color
                    }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#2a2a2a]">
                <div>
                  <div className="text-xs text-[#9a9a9a]">Interest Rate</div>
                  <div className="text-white text-xs font-mono mt-0.5">{debt.interestRate}%</div>
                </div>
                <div>
                  <div className="text-xs text-[#9a9a9a]">Min. Payment</div>
                  <div className="text-white text-xs font-mono mt-0.5">${debt.minimumPayment}</div>
                </div>
                <div>
                  <div className="text-xs text-[#9a9a9a]">Next Payment</div>
                  <div className="text-white text-xs font-mono mt-0.5">{new Date(debt.nextPayment).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

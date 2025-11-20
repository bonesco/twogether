import { Plus } from 'lucide-react';

export function BudgetSection() {
  const budgetCategories = [
    { id: 1, name: 'Housing', budgeted: 1800, spent: 1800, percentage: 100, color: '#ef4444' },
    { id: 2, name: 'Food & Dining', budgeted: 800, spent: 620, percentage: 77.5, color: '#6366f1' },
    { id: 3, name: 'Transportation', budgeted: 500, spent: 380, percentage: 76, color: '#8b5cf6' },
    { id: 4, name: 'Utilities', budgeted: 300, spent: 285, percentage: 95, color: '#f59e0b' },
    { id: 5, name: 'Entertainment', budgeted: 400, spent: 240, percentage: 60, color: '#10b981' },
    { id: 6, name: 'Healthcare', budgeted: 200, spent: 150, percentage: 75, color: '#06b6d4' },
    { id: 7, name: 'Clothing', budgeted: 200, spent: 85, percentage: 42.5, color: '#ec4899' },
    { id: 8, name: 'Savings', budgeted: 800, spent: 800, percentage: 100, color: '#a855f7' },
  ];

  const totalBudgeted = budgetCategories.reduce((sum, cat) => sum + cat.budgeted, 0);
  const totalSpent = budgetCategories.reduce((sum, cat) => sum + cat.spent, 0);

  return (
    <div className="p-6 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white mb-1">Budget</h2>
          <p className="text-[#9a9a9a] text-xs">Track your monthly spending by category</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-black rounded-md hover:bg-gray-200 transition-colors text-xs">
          <Plus className="w-3.5 h-3.5" />
          Add Category
        </button>
      </div>

      {/* Summary Card */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4 mb-4">
        <div className="grid grid-cols-3 gap-6">
          <div>
            <span className="text-[#9a9a9a] text-xs">Total Budgeted</span>
            <div className="text-white font-mono mt-0.5">${totalBudgeted.toLocaleString()}</div>
          </div>
          <div>
            <span className="text-[#9a9a9a] text-xs">Total Spent</span>
            <div className="text-white font-mono mt-0.5">${totalSpent.toLocaleString()}</div>
          </div>
          <div>
            <span className="text-[#9a9a9a] text-xs">Remaining</span>
            <div className="text-green-500 font-mono mt-0.5">${(totalBudgeted - totalSpent).toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Budget Categories */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#0a0a0a] border-b border-[#2a2a2a]">
            <tr>
              <th className="px-4 py-2.5 text-left text-[#9a9a9a] text-xs font-medium">Category</th>
              <th className="px-4 py-2.5 text-left text-[#9a9a9a] text-xs font-medium">Budgeted</th>
              <th className="px-4 py-2.5 text-left text-[#9a9a9a] text-xs font-medium">Spent</th>
              <th className="px-4 py-2.5 text-left text-[#9a9a9a] text-xs font-medium">Remaining</th>
              <th className="px-4 py-2.5 text-left text-[#9a9a9a] text-xs font-medium">Progress</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2a2a2a]">
            {budgetCategories.map((category) => {
              const remaining = category.budgeted - category.spent;
              return (
                <tr key={category.id} className="hover:bg-[#222] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: category.color }} />
                      <span className="text-white text-xs">{category.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-[#9a9a9a] text-xs font-mono">${category.budgeted.toLocaleString()}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-white text-xs font-mono">${category.spent.toLocaleString()}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className={`text-xs font-mono ${remaining >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      ${Math.abs(remaining).toLocaleString()}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-[#0a0a0a] rounded-full h-1.5 overflow-hidden">
                        <div
                          className="h-full"
                          style={{ 
                            width: `${Math.min(category.percentage, 100)}%`,
                            backgroundColor: category.color
                          }}
                        />
                      </div>
                      <span className="text-xs text-[#9a9a9a] w-10 font-mono">{category.percentage.toFixed(0)}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

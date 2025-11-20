import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TransactionList } from './TransactionList';

interface DashboardProps {
  onNavigate: (section: 'dashboard' | 'budget' | 'debt' | 'goals') => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const monthlyData = [
    { month: 'Jul', spent: 4200 },
    { month: 'Aug', spent: 4800 },
    { month: 'Sep', spent: 4500 },
    { month: 'Oct', spent: 5200 },
    { month: 'Nov', spent: 3900 },
  ];

  const budgetBreakdown = [
    { name: 'Housing', value: 1800 },
    { name: 'Food', value: 800 },
    { name: 'Transport', value: 500 },
    { name: 'Utilities', value: 300 },
    { name: 'Other', value: 600 },
  ];

  return (
    <div className="p-6 max-w-7xl">
      <div className="mb-6">
        <h2 className="text-white mb-1">Dashboard</h2>
        <p className="text-[#9a9a9a] text-xs">Overview of your financial health</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[#9a9a9a] text-xs">Monthly Budget</span>
          </div>
          <div className="text-white text-xl font-mono">$5,000</div>
          <div className="text-green-500 text-xs mt-1">$1,100 remaining</div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="text-[#9a9a9a] text-xs">Total Debt</span>
          </div>
          <div className="text-white text-xl font-mono">$28,450</div>
          <div className="text-[#9a9a9a] text-xs mt-1">3 active debts</div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-purple-500" />
            <span className="text-[#9a9a9a] text-xs">Savings Goal</span>
          </div>
          <div className="text-white text-xl font-mono">$12,500</div>
          <div className="text-blue-500 text-xs mt-1">62.5% complete</div>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-[#9a9a9a] text-xs">This Month</span>
          </div>
          <div className="text-white text-xl font-mono">$3,900</div>
          <div className="text-green-500 text-xs mt-1">22% under budget</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <h3 className="text-white mb-4">Spending Trends</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={monthlyData}>
              <XAxis 
                dataKey="month" 
                stroke="#4a4a4a" 
                tick={{ fill: '#6a6a6a', fontSize: 11 }}
                axisLine={{ stroke: '#2a2a2a' }}
                tickLine={false}
              />
              <YAxis 
                stroke="#4a4a4a" 
                tick={{ fill: '#6a6a6a', fontSize: 11 }}
                axisLine={{ stroke: '#2a2a2a' }}
                tickLine={false}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1a1a1a', 
                  border: '1px solid #2a2a2a',
                  borderRadius: '6px',
                  fontSize: '11px'
                }}
                labelStyle={{ color: '#9a9a9a' }}
                itemStyle={{ color: '#fff' }}
              />
              <Line 
                type="monotone" 
                dataKey="spent" 
                stroke="#6366f1" 
                strokeWidth={2}
                dot={{ fill: '#6366f1', r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
          <h3 className="text-white mb-4">Budget Breakdown</h3>
          <div className="space-y-3">
            {budgetBreakdown.map((item, index) => {
              const total = budgetBreakdown.reduce((sum, i) => sum + i.value, 0);
              const percentage = (item.value / total) * 100;
              const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
              
              return (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors[index] }} />
                      <span className="text-[#9a9a9a] text-xs">{item.name}</span>
                    </div>
                    <span className="text-white text-xs font-mono">${item.value.toLocaleString()}</span>
                  </div>
                  <div className="bg-[#0a0a0a] rounded-full h-1 overflow-hidden">
                    <div
                      className="h-full"
                      style={{ 
                        width: `${percentage}%`,
                        backgroundColor: colors[index]
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
        <h3 className="text-white mb-3">Recent Transactions</h3>
        <TransactionList limit={8} />
      </div>
    </div>
  );
}

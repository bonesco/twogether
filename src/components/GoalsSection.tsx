import { Plus } from 'lucide-react';

export function GoalsSection() {
  const goals = [
    {
      id: 1,
      name: 'Emergency Fund',
      target: 20000,
      current: 12500,
      deadline: '2026-06-30',
      category: 'Savings',
      monthlyContribution: 500,
      color: '#6366f1',
    },
    {
      id: 2,
      name: 'Vacation to Europe',
      target: 8000,
      current: 3200,
      deadline: '2026-08-01',
      category: 'Travel',
      monthlyContribution: 300,
      color: '#ec4899',
    },
    {
      id: 3,
      name: 'New Car Down Payment',
      target: 10000,
      current: 4500,
      deadline: '2026-12-31',
      category: 'Auto',
      monthlyContribution: 350,
      color: '#8b5cf6',
    },
    {
      id: 4,
      name: 'Home Renovation',
      target: 15000,
      current: 2800,
      deadline: '2027-03-01',
      category: 'Home',
      monthlyContribution: 400,
      color: '#10b981',
    },
  ];

  const totalSaved = goals.reduce((sum, goal) => sum + goal.current, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.target, 0);

  return (
    <div className="p-6 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white mb-1">Financial Goals</h2>
          <p className="text-[#9a9a9a] text-xs">Track progress toward your financial objectives</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-black rounded-md hover:bg-gray-200 transition-colors text-xs">
          <Plus className="w-3.5 h-3.5" />
          Add Goal
        </button>
      </div>

      {/* Summary Card */}
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4 mb-6">
        <div className="grid grid-cols-3 gap-6">
          <div>
            <span className="text-[#9a9a9a] text-xs">Total Goal Amount</span>
            <div className="text-white font-mono mt-0.5">${totalTarget.toLocaleString()}</div>
          </div>
          <div>
            <span className="text-[#9a9a9a] text-xs">Total Saved</span>
            <div className="text-white font-mono mt-0.5">${totalSaved.toLocaleString()}</div>
          </div>
          <div>
            <span className="text-[#9a9a9a] text-xs">Overall Progress</span>
            <div className="text-blue-500 font-mono mt-0.5">{((totalSaved / totalTarget) * 100).toFixed(1)}%</div>
          </div>
        </div>
      </div>

      {/* Goals Grid */}
      <div className="grid grid-cols-2 gap-3">
        {goals.map((goal) => {
          const progress = (goal.current / goal.target) * 100;
          const remaining = goal.target - goal.current;
          const monthsUntilDeadline = Math.ceil(
            (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30)
          );
          const onTrack = goal.current + (goal.monthlyContribution * monthsUntilDeadline) >= goal.target;

          return (
            <div key={goal.id} className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: goal.color }} />
                    <h3 className="text-white text-sm">{goal.name}</h3>
                  </div>
                  <span className="inline-block px-2 py-0.5 bg-[#0a0a0a] text-[#9a9a9a] rounded text-xs">
                    {goal.category}
                  </span>
                </div>
              </div>

              <div className="mb-3">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-[#9a9a9a]">Progress</span>
                  <span className="text-xs text-white font-mono">{progress.toFixed(1)}%</span>
                </div>
                <div className="bg-[#0a0a0a] rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{ 
                      width: `${Math.min(progress, 100)}%`,
                      backgroundColor: goal.color
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#9a9a9a]">Current</span>
                  <span className="text-white font-mono">${goal.current.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9a9a9a]">Target</span>
                  <span className="text-white font-mono">${goal.target.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9a9a9a]">Remaining</span>
                  <span className="text-white font-mono">${remaining.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#2a2a2a]">
                  <span className="text-[#9a9a9a]">Deadline</span>
                  <span className="text-white font-mono">
                    {new Date(goal.deadline).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9a9a9a]">Monthly</span>
                  <span className="text-white font-mono">${goal.monthlyContribution}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9a9a9a]">Status</span>
                  <span className={`flex items-center gap-1.5 ${onTrack ? 'text-green-500' : 'text-orange-500'}`}>
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: onTrack ? '#10b981' : '#f59e0b' }} />
                    <span className="font-mono">{onTrack ? 'On Track' : 'Behind'}</span>
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

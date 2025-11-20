interface TransactionListProps {
  limit?: number;
}

export function TransactionList({ limit }: TransactionListProps) {
  const allTransactions = [
    { id: 1, date: '2025-11-19', description: 'Salary Deposit', category: 'Income', amount: 3500, type: 'income', color: '#10b981' },
    { id: 2, date: '2025-11-18', description: 'Rent Payment', category: 'Housing', amount: -1800, type: 'expense', color: '#6366f1' },
    { id: 3, date: '2025-11-17', description: 'Grocery Store', category: 'Food & Dining', amount: -145.32, type: 'expense', color: '#8b5cf6' },
    { id: 4, date: '2025-11-16', description: 'Gas Station', category: 'Transportation', amount: -52.00, type: 'expense', color: '#ec4899' },
    { id: 5, date: '2025-11-15', description: 'Electric Bill', category: 'Utilities', amount: -95.00, type: 'expense', color: '#f59e0b' },
    { id: 6, date: '2025-11-14', description: 'Restaurant', category: 'Food & Dining', amount: -68.50, type: 'expense', color: '#8b5cf6' },
    { id: 7, date: '2025-11-13', description: 'Netflix Subscription', category: 'Entertainment', amount: -15.99, type: 'expense', color: '#06b6d4' },
    { id: 8, date: '2025-11-12', description: 'Coffee Shop', category: 'Food & Dining', amount: -12.50, type: 'expense', color: '#8b5cf6' },
    { id: 9, date: '2025-11-11', description: 'Online Shopping', category: 'Clothing', amount: -85.00, type: 'expense', color: '#ec4899' },
    { id: 10, date: '2025-11-10', description: 'Gym Membership', category: 'Healthcare', amount: -50.00, type: 'expense', color: '#06b6d4' },
  ];

  const transactions = limit ? allTransactions.slice(0, limit) : allTransactions;

  return (
    <div className="space-y-0.5">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="flex items-center justify-between py-2 px-2 rounded hover:bg-[#222] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: transaction.color }} />
            <div>
              <div className="text-white text-xs">{transaction.description}</div>
              <div className="text-xs text-[#6a6a6a]">{transaction.category}</div>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-xs font-mono ${
              transaction.type === 'income' ? 'text-green-500' : 'text-white'
            }`}>
              {transaction.type === 'income' ? '+' : ''}${Math.abs(transaction.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="text-xs text-[#6a6a6a]">
              {new Date(transaction.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

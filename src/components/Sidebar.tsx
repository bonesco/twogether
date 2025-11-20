import { LayoutDashboard, Wallet, CreditCard, Target, Settings } from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: 'dashboard' | 'budget' | 'debt' | 'goals') => void;
}

export function Sidebar({ activeSection, onSectionChange }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'budget', label: 'Budget', icon: Wallet },
    { id: 'debt', label: 'Debt', icon: CreditCard },
    { id: 'goals', label: 'Goals', icon: Target },
  ];

  return (
    <aside className="w-56 border-r border-[#2a2a2a] bg-[#0a0a0a] flex flex-col">
      <div className="p-4 border-b border-[#2a2a2a]">
        <h1 className="text-white">Family Budget</h1>
      </div>
      
      <nav className="flex-1 p-2">
        <div className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id as any)}
                className={`w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs transition-colors ${
                  isActive
                    ? 'bg-white text-black'
                    : 'text-[#9a9a9a] hover:bg-[#1a1a1a] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <div className="p-2 border-t border-[#2a2a2a]">
        <button className="w-full flex items-center gap-2 px-2 py-1.5 rounded text-xs text-[#9a9a9a] hover:bg-[#1a1a1a] hover:text-white transition-colors">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}

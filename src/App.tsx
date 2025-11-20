import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { BudgetSection } from './components/BudgetSection';
import { DebtSection } from './components/DebtSection';
import { GoalsSection } from './components/GoalsSection';

export default function App() {
  const [activeSection, setActiveSection] = useState<'dashboard' | 'budget' | 'debt' | 'goals'>('dashboard');

  return (
    <div className="flex h-screen bg-[#121212]">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="flex-1 overflow-y-auto">
        {activeSection === 'dashboard' && <Dashboard onNavigate={setActiveSection} />}
        {activeSection === 'budget' && <BudgetSection />}
        {activeSection === 'debt' && <DebtSection />}
        {activeSection === 'goals' && <GoalsSection />}
      </main>
    </div>
  );
}

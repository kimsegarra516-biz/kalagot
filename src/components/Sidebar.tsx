import React from 'react';
import { Store, MonitorPlay, Package, Activity, Settings, Banknote, Users, Truck, Tags, CreditCard, Receipt, SquareSplitHorizontal as SplitSquareHorizontal, CircleUser as UserCircle, LogOut, FileText, BrainCircuit } from 'lucide-react';

type SidebarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeBranchId: string;
  setActiveBranchId: (id: string) => void;
  branches: { id: string; name: string }[];
  companyName?: string;
  onNavItemClick?: () => void;
  onSignOut: () => void;
};

export function Sidebar({ activeTab, setActiveTab, activeBranchId, setActiveBranchId, branches, companyName = 'Zite POS', onNavItemClick, onSignOut }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'pos', label: 'Point of Sale', icon: MonitorPlay },
    { id: 'ai_analysis', label: 'AI Analysis', icon: BrainCircuit },
    { id: 'inventory', label: 'Inventory (Products)', icon: Package },
    { id: 'categories', label: 'Categories', icon: Tags },
    { id: 'allocations', label: 'Allocations', icon: SplitSquareHorizontal },
    { id: 'sales_history', label: 'Sales History', icon: Banknote },
    { id: 'credits', label: 'Credits (Unpaid)', icon: CreditCard },
    { id: 'expenses', label: 'Expenses', icon: Receipt },
    { id: 'suppliers', label: 'Suppliers', icon: Truck },
    { id: 'customers', label: 'Customer Portal', icon: UserCircle },
    { id: 'staff', label: 'Staff', icon: Users },
    { id: 'branches', label: 'Branches', icon: Store },
    { id: 'audit_logs', label: 'Audit Logs', icon: FileText },
  ];

  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 text-slate-300 flex flex-col h-full">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <Store className="w-8 h-8 text-indigo-400" />
        <h1 className="text-xl font-bold text-white tracking-tight">{companyName}</h1>
      </div>
      
      <div className="p-4 border-b border-slate-800">
        <label className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2 block">
          Current Branch
        </label>
        <select 
          value={activeBranchId}
          onChange={(e) => setActiveBranchId(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 px-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {branches.length === 0 && <option value="">No branch available</option>}
          {branches.map(b => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (onNavItemClick) onNavItemClick();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-sm font-medium ${
                isActive 
                  ? 'bg-indigo-500/10 text-indigo-400' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-slate-800 space-y-2">
        <button onClick={() => { setActiveTab('settings'); if (onNavItemClick) onNavItemClick(); }} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white">
          <Settings className="w-5 h-5" />
          Settings
        </button>
        <button onClick={onSignOut} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-medium text-rose-500 hover:bg-rose-500/10 hover:text-rose-400">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
}

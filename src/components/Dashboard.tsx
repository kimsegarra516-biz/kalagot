import React, { useState } from 'react';
import { Transaction, Product, Expense } from '../types';
import { DollarSign, ShoppingBag, TrendingUp, Package, Calendar, Receipt } from 'lucide-react';

type DashboardProps = {
  transactions: Transaction[];
  products: Product[];
  expenses?: Expense[];
  branchId: string;
};

export function Dashboard({ transactions, products, expenses = [], branchId }: DashboardProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  let branchTransactions = transactions.filter(t => t.branchId === branchId && t.status !== 'Refunded');
  let branchExpenses = expenses.filter(e => e.branchId === branchId);

  if (startDate) {
    branchTransactions = branchTransactions.filter(t => new Date(t.date) >= new Date(startDate));
    branchExpenses = branchExpenses.filter(e => new Date(e.date) >= new Date(startDate));
  }
  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    branchTransactions = branchTransactions.filter(t => new Date(t.date) <= end);
    branchExpenses = branchExpenses.filter(e => new Date(e.date) <= end);
  }

  const totalSales = branchTransactions.reduce((sum, t) => sum + t.total, 0);
  const totalItemsSold = branchTransactions.reduce((sum, t) => sum + t.items.reduce((s, i) => s + i.quantity, 0), 0);
  
  const lowStockItems = products.filter(p => (p.stock ? p.stock[branchId] || 0 : 0) < 10);
  
  // Calculate COGS
  let totalCOGS = 0;
  branchTransactions.forEach(t => {
    t.items.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if (product) {
        totalCOGS += (product.cost || 0) * item.quantity;
      }
    });
  });

  const totalExpensesAmount = branchExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalNet = totalSales - totalCOGS - totalExpensesAmount;

  const StatCard = ({ title, value, icon: Icon, colorClass }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
      <div className={`p-4 rounded-xl ${colorClass}`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{title}</p>
        <p className="text-3xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 pb-12 overflow-y-auto w-full h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Dashboard Overview</h2>
          <p className="text-slate-500 font-medium">Profit & Loss summary for current branch.</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg p-2 shadow-sm font-medium text-sm">
          <Calendar className="w-4 h-4 text-slate-400 ml-2" />
          <input 
            type="date" 
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="bg-transparent border-none focus:ring-0 text-slate-600 outline-none"
          />
          <span className="text-slate-400">to</span>
          <input 
            type="date" 
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="bg-transparent border-none focus:ring-0 text-slate-600 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard 
          title="Total Sales" 
          value={`$${totalSales.toFixed(2)}`} 
          icon={DollarSign} 
          colorClass="bg-indigo-500" 
        />
        <StatCard 
          title="Total COGS" 
          value={`$${totalCOGS.toFixed(2)}`} 
          icon={Package} 
          colorClass="bg-rose-500" 
        />
        <StatCard 
          title="Total Expenses" 
          value={`$${totalExpensesAmount.toFixed(2)}`} 
          icon={Receipt} 
          colorClass="bg-amber-500" 
        />
        <StatCard 
          title="Net Profit" 
          value={`$${totalNet.toFixed(2)}`} 
          icon={TrendingUp} 
          colorClass="bg-emerald-500" 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-10">
        <StatCard 
          title="Total Items Sold" 
          value={totalItemsSold} 
          icon={ShoppingBag} 
          colorClass="bg-indigo-300" 
        />
        <StatCard 
          title="Low Stock Items" 
          value={lowStockItems.length} 
          icon={Package} 
          colorClass="bg-rose-400" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 mb-2">
            <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
          </div>
          <div className="p-0">
             {branchTransactions.slice(-5).reverse().map(t => (
               <div key={t.id} className="flex justify-between items-center px-6 py-4 hover:bg-slate-50 border-b border-slate-50 last:border-none transition-colors">
                  <div>
                    <p className="font-semibold text-slate-800">{new Date(t.date).toLocaleDateString()} {new Date(t.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    <p className="text-sm text-slate-500">{t.items.length} items • {t.paymentMethod}</p>
                  </div>
                  <div className="font-bold text-indigo-600">${t.total.toFixed(2)}</div>
               </div>
             ))}
             {branchTransactions.length === 0 && (
               <div className="p-6 text-center text-slate-400">No recent transactions</div>
             )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 mb-2">
            <h3 className="text-lg font-bold text-slate-800 text-rose-500">Low Stock Items</h3>
          </div>
          <div className="p-0">
             {lowStockItems.slice(0, 5).map(p => (
               <div key={p.id} className="flex justify-between items-center px-6 py-4 hover:bg-rose-50/50 border-b border-slate-50 last:border-none transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100">
                      {p.image && <img src={p.image} alt={p.name} className="w-full h-full object-cover" />}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{p.name}</p>
                      <p className="text-xs text-slate-500">{p.category}</p>
                    </div>
                  </div>
                  <div className="font-bold text-rose-600 bg-rose-100 px-3 py-1 text-sm rounded-full">
                    {p.stock ? p.stock[branchId] || 0 : 0} left
                  </div>
               </div>
             ))}
             {lowStockItems.length === 0 && (
               <div className="p-6 text-center text-slate-400">All items properly stocked</div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
}

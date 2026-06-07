/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { POS } from './components/POS';
import { Inventory } from './components/Inventory';
import { Transactions } from './components/Transactions';
import { BranchesList } from './components/BranchesList';
import { CustomerPortal } from './components/CustomerPortal';
import { StaffSection } from './components/StaffSection';
import { SupplierSection } from './components/SupplierSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ExpenseSection } from './components/ExpenseSection';
import { AllocationSection } from './components/AllocationSection';
import { CreditSection } from './components/CreditSection';
import { SettingsSection } from './components/SettingsSection';
import { AuditLogSection } from './components/AuditLogSection';
import { AIAnalysisSection } from './components/AIAnalysisSection';
import { Transaction } from './types';
import { Menu, Store } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('pos');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [branches, setBranches] = useState<any[]>([]);
  const [activeBranchId, setActiveBranchId] = useState('');
  const [products, setProducts] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [allocations, setAllocations] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  
  const [companyName, setCompanyName] = useState('Zite POS');
  const [currency, setCurrency] = useState('$');
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/data');
        if (response.ok) {
          const data = await response.json();
          setBranches(data.branches || []);
          if (data.branches?.length > 0 && !activeBranchId) setActiveBranchId(data.branches[0].id);
          setProducts(data.products || []);
          setCategories(data.categories || []);
          setTransactions(data.transactions || []);
          setCustomers(data.customers || []);
          setStaff(data.staff || []);
          setSuppliers(data.suppliers || []);
          setExpenses(data.expenses || []);
          setAllocations(data.allocations || []);
          setAuditLogs(data.auditLogs || []);
        }
      } catch (err) {
        console.error('Failed to fetch data:', err);
      }
    }
    fetchData();
  }, []);

  const handleDeleteProduct = (id: string) => setProducts(p => p.filter(x => x.id !== id));
  const handleDeleteCategory = (id: string) => setCategories(c => c.filter(x => x.id !== id));
  const handleDeleteAllocation = (id: string) => setAllocations(a => a.filter(x => x.id !== id));
  const handleDeleteExpense = (id: string) => setExpenses(e => e.filter(ex => ex.id !== id));
  const handleDeleteSupplier = (id: string) => setSuppliers(s => s.filter(sup => sup.id !== id));

  const handleRefund = (transactionId: string) => {
    setTransactions(prev => prev.map(t => {
      if (t.id === transactionId && t.status !== 'Refunded') {
        setProducts(prevProducts => prevProducts.map(p => {
          const itemInCart = t.items.find(item => item.id === p.id);
          if (itemInCart) {
            return {
              ...p,
              stock: {
                ...p.stock,
                [t.branchId]: (p.stock[t.branchId] || 0) + itemInCart.quantity
              }
            };
          }
          return p;
        }));
        return { ...t, status: 'Refunded' };
      }
      return t;
    }));
  };

  const handleCheckout = (transactionData: Omit<Transaction, 'id' | 'date'>) => {
    // Generate new transaction ID and timestamp
    const newTransaction: Transaction = {
      ...transactionData,
      id: `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      date: new Date().toISOString(),
      status: transactionData.paymentMethod === 'Credit' ? 'Unpaid' : 'Paid',
    };

    // Update transactions
    setTransactions(prev => [...prev, newTransaction]);

    // Update product stock
    setProducts(prevProducts => {
      return prevProducts.map(product => {
        const itemInCart = transactionData.items.find(item => item.id === product.id);
        if (itemInCart) {
          const currentStock = product.stock[activeBranchId] || 0;
          return {
            ...product,
            stock: {
              ...product.stock,
              [activeBranchId]: Math.max(0, currentStock - itemInCart.quantity)
            }
          };
        }
        return product;
      });
    });
  };

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans text-slate-800 overflow-hidden relative">
      {/* Mobile overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          activeBranchId={activeBranchId}
          setActiveBranchId={setActiveBranchId}
          branches={branches}
          companyName={companyName}
          onNavItemClick={() => setIsSidebarOpen(false)}
        />
      </div>
      
      <main className="flex-1 flex flex-col min-w-0 h-full relative">
        {/* Mobile Header */}
        <div className="lg:hidden bg-slate-900 text-white p-4 flex items-center justify-between shadow-md z-30 relative">
           <div className="flex items-center gap-3">
             <Store className="w-6 h-6 text-indigo-400" />
             <h1 className="text-lg font-bold">{companyName}</h1>
           </div>
           <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
             <Menu className="w-6 h-6" />
           </button>
        </div>

        <div className="flex-1 overflow-hidden relative">
          {activeTab === 'dashboard' && <Dashboard transactions={transactions} products={products} branchId={activeBranchId} expenses={expenses} />}
          {activeTab === 'pos' && <POS products={products} branchId={activeBranchId} onCheckout={handleCheckout} />}
          {activeTab === 'inventory' && <Inventory products={products} branchId={activeBranchId} onDeleteProduct={handleDeleteProduct} />}
          {activeTab === 'categories' && <CategoriesSection categories={categories} onDeleteCategory={handleDeleteCategory} />}
          {activeTab === 'allocations' && <AllocationSection allocations={allocations} branches={branches} onDeleteAllocation={handleDeleteAllocation} />}
          {activeTab === 'sales_history' && <Transactions transactions={transactions} branchId={activeBranchId} onRefund={handleRefund} />}
          {activeTab === 'credits' && <CreditSection transactions={transactions} branchId={activeBranchId} />}
          {activeTab === 'expenses' && <ExpenseSection expenses={expenses} branchId={activeBranchId} onDeleteExpense={handleDeleteExpense} />}
          {activeTab === 'suppliers' && <SupplierSection suppliers={suppliers} onDeleteSupplier={handleDeleteSupplier} />}
          {activeTab === 'customers' && <CustomerPortal customers={customers} branchId={activeBranchId} />}
          {activeTab === 'staff' && <StaffSection staff={staff} branchId={activeBranchId} />}
          {activeTab === 'branches' && <BranchesList branches={branches} />}
          {activeTab === 'audit_logs' && <AuditLogSection logs={auditLogs} />}
          {activeTab === 'ai_analysis' && <AIAnalysisSection />}
          {activeTab === 'settings' && <SettingsSection companyName={companyName} setCompanyName={setCompanyName} currency={currency} setCurrency={setCurrency} />}
        </div>
      </main>
    </div>
  );
}


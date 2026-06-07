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
import { GenericFormModal } from './components/GenericFormModal';
import { LoginPage } from './components/LoginPage';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Transaction } from './types';
import { Menu, Store, Loader as Loader2 } from 'lucide-react';

const TABLE_SCHEMAS: Record<string, any[]> = {
  products: [
    { name: 'name', label: 'Product Name', type: 'text', required: true },
    { name: 'price', label: 'Price', type: 'number', required: true },
    { name: 'cost', label: 'Cost', type: 'number', required: true },
    { name: 'category', label: 'Category', type: 'text', required: true },
    { name: 'image', label: 'Image URL', type: 'text' }
  ],
  branches: [
    { name: 'name', label: 'Branch Name', type: 'text', required: true },
    { name: 'location', label: 'Location', type: 'text', required: true }
  ],
  customers: [
    { name: 'name', label: 'Full Name', type: 'text', required: true },
    { name: 'phone', label: 'Phone', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true }
  ],
  staff: [
    { name: 'name', label: 'Full Name', type: 'text', required: true },
    { name: 'role', label: 'Role', type: 'text', required: true },
    { name: 'status', label: 'Status (Active/Inactive)', type: 'text', required: true }
  ],
  suppliers: [
    { name: 'name', label: 'Supplier Name', type: 'text', required: true },
    { name: 'contact', label: 'Contact Person', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'status', label: 'Status', type: 'text', required: true }
  ],
  categories: [
    { name: 'name', label: 'Category Name', type: 'text', required: true },
    { name: 'count', label: 'Initial Count', type: 'number', required: true }
  ],
  expenses: [
    { name: 'category', label: 'Category', type: 'text', required: true },
    { name: 'amount', label: 'Amount', type: 'number', required: true },
    { name: 'description', label: 'Description', type: 'text', required: true }
  ],
  allocations: [
    { name: 'fromBranchId', label: 'From Branch ID', type: 'text', required: true },
    { name: 'toBranchId', label: 'To Branch ID', type: 'text', required: true },
    { name: 'status', label: 'Status (Pending/Completed)', type: 'text', required: true }
  ]
};

function MainApp() {
  const { user, loading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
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
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [modalTable, setModalTable] = useState<string | null>(null);

  const [companyName, setCompanyName] = useState('Zite POS');
  const [currency, setCurrency] = useState('$');
  const [categories, setCategories] = useState<any[]>([]);

  const fetchData = async () => {
    try {
      const response = await fetch('/api/data');
      if (response.ok) {
        const data = await response.json();
        setBranches(data.branches || []);
        if (data.branches?.length > 0) setActiveBranchId(prev => prev || data.branches[0].id);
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
  };

  useEffect(() => {
    const handleToast = (e: any) => {
      setToastMessage(e.detail);
      setTimeout(() => setToastMessage(null), 3000);
    };
    const handleModal = (e: any) => {
      setModalTable(e.detail);
    };
    window.addEventListener('show-toast', handleToast);
    window.addEventListener('show-add-modal', handleModal);
    return () => {
      window.removeEventListener('show-toast', handleToast);
      window.removeEventListener('show-add-modal', handleModal);
    };
  }, []);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const handleDeleteProduct = async (id: string) => {
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      setProducts(p => p.filter(x => x.id !== id));
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };
  const handleDeleteCategory = async (id: string) => {
    try {
      await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      setCategories(c => c.filter(x => x.id !== id));
    } catch (err) {
      console.error('Failed to delete category:', err);
    }
  };
  const handleDeleteAllocation = async (id: string) => {
    try {
      await fetch(`/api/allocations/${id}`, { method: 'DELETE' });
      setAllocations(a => a.filter(x => x.id !== id));
    } catch (err) {
      console.error('Failed to delete allocation:', err);
    }
  };
  const handleDeleteExpense = async (id: string) => {
    try {
      await fetch(`/api/expenses/${id}`, { method: 'DELETE' });
      setExpenses(e => e.filter(ex => ex.id !== id));
    } catch (err) {
      console.error('Failed to delete expense:', err);
    }
  };
  const handleDeleteSupplier = async (id: string) => {
    try {
      await fetch(`/api/suppliers/${id}`, { method: 'DELETE' });
      setSuppliers(s => s.filter(sup => sup.id !== id));
    } catch (err) {
      console.error('Failed to delete supplier:', err);
    }
  };

  const handleRefund = async (transactionId: string) => {
    const transaction = transactions.find(t => t.id === transactionId);
    if (!transaction || transaction.status === 'Refunded') return;

    try {
      await fetch(`/api/transactions/${transactionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Refunded' }),
      });

      // Restore stock for each item
      for (const item of transaction.items) {
        const product = products.find(p => p.id === item.id);
        if (product) {
          const currentStock = product.stock[transaction.branchId] || 0;
          const newStock = { ...product.stock, [transaction.branchId]: currentStock + item.quantity };
          await fetch(`/api/products/${item.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ stock: newStock }),
          });
        }
      }

      setTransactions(prev => prev.map(t => t.id === transactionId ? { ...t, status: 'Refunded' } : t));
      setProducts(prevProducts => prevProducts.map(p => {
        const itemInCart = transaction.items.find(item => item.id === p.id);
        if (itemInCart) {
          return { ...p, stock: { ...p.stock, [transaction.branchId]: (p.stock[transaction.branchId] || 0) + itemInCart.quantity } };
        }
        return p;
      }));
    } catch (err) {
      console.error('Refund failed:', err);
      setToastMessage('Refund failed. Please try again.');
    }
  };

  const handleMarkPaid = async (transactionId: string) => {
    try {
      await fetch(`/api/transactions/${transactionId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'Paid' }),
      });
      setTransactions(prev => prev.map(t => t.id === transactionId ? { ...t, status: 'Paid' } : t));
    } catch (err) {
      console.error('Mark paid failed:', err);
      setToastMessage('Failed to mark as paid.');
    }
  };

  const handleCheckout = async (transactionData: Omit<Transaction, 'id' | 'date'>) => {
    const newId = `TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const status = transactionData.paymentMethod === 'Credit' ? 'Unpaid' : 'Paid';
    const newTransaction: Transaction = {
      ...transactionData,
      id: newId,
      date: new Date().toISOString(),
      status,
    };

    try {
      await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newTransaction),
      });

      // Update stock for each item in cart
      for (const item of transactionData.items) {
        const product = products.find(p => p.id === item.id);
        if (product) {
          const currentStock = product.stock[activeBranchId] || 0;
          const newStock = { ...product.stock, [activeBranchId]: Math.max(0, currentStock - item.quantity) };
          await fetch(`/api/products/${item.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ stock: newStock }),
          });
        }
      }

      setTransactions(prev => [...prev, newTransaction]);
      setProducts(prevProducts =>
        prevProducts.map(product => {
          const itemInCart = transactionData.items.find(item => item.id === product.id);
          if (itemInCart) {
            const currentStock = product.stock[activeBranchId] || 0;
            return { ...product, stock: { ...product.stock, [activeBranchId]: Math.max(0, currentStock - itemInCart.quantity) } };
          }
          return product;
        })
      );
    } catch (err) {
      console.error('Checkout failed:', err);
      setToastMessage('Checkout failed. Please try again.');
    }
  };

  const handleModalSubmit = async (data: any) => {
    if (!modalTable) return;

    // Add default schema values
    const payload = { ...data };
    payload.id = `${modalTable.toUpperCase().slice(0, 3)}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    if (modalTable === 'products') payload.stock = {};
    if (modalTable === 'transactions' || modalTable === 'expenses' || modalTable === 'allocations') {
      payload.date = new Date().toISOString();
    }
    if (modalTable === 'allocations' || modalTable === 'transactions') payload.items = [];
    if (modalTable === 'customers') payload.loyaltyPoints = 0;

    if (['expenses', 'customers', 'transactions', 'staff', 'allocations'].includes(modalTable)) {
      payload.branchId = activeBranchId;
    }

    try {
      const resp = await fetch(`/api/${modalTable}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        setToastMessage(`Successfully added to ${modalTable}`);
        await fetchData();
      } else {
        const err = await resp.json();
        setToastMessage(`Error: ${err.error || 'Failed to add'}`);
      }
    } catch (e: any) {
      setToastMessage(`Error: ${e.message}`);
    }
    setModalTable(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
          <p className="text-slate-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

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
          onSignOut={signOut}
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
          {activeTab === 'credits' && <CreditSection transactions={transactions} branchId={activeBranchId} onMarkPaid={handleMarkPaid} />}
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

      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-slate-800 text-white px-6 py-3 rounded-xl shadow-2xl z-50 animate-bounce">
          {toastMessage}
        </div>
      )}

      {modalTable && TABLE_SCHEMAS[modalTable] && (
        <GenericFormModal
          table={modalTable}
          fields={TABLE_SCHEMAS[modalTable]}
          onClose={() => setModalTable(null)}
          onSubmit={handleModalSubmit}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}


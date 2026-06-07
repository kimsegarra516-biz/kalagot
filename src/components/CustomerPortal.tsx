import React, { useState } from 'react';
import { Customer } from '../types';
import { Search, Plus } from 'lucide-react';

type CustomerPortalProps = {
  customers: Customer[];
  branchId: string;
};

export function CustomerPortal({ customers, branchId }: CustomerPortalProps) {
  const [search, setSearch] = useState('');
  
  const branchCustomers = customers.filter(c => c.branchId === branchId && c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="mb-6 bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-indigo-900">Public Store URL</h3>
          <p className="text-indigo-700 text-sm">Share this link with customers so they can view products online.</p>
        </div>
        <div className="flex items-center gap-2">
          <code className="bg-white px-3 py-1.5 rounded border border-indigo-100 text-sm font-bold text-indigo-800">https://store.zite.so/{branchId}</code>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Customer Portal</h2>
          <p className="text-slate-500 font-medium mt-1">Manage customers for this branch.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search customers..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-64 pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
            />
          </div>
          <button onClick={() => { const val = window.prompt("Enter value to add:"); if (val) alert("Feature coming soon! Added: " + val); }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors">
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Add Customer</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Phone</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold text-right">Loyalty Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {branchCustomers.map(c => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-semibold text-slate-800">{c.name}</td>
                  <td className="p-4 text-slate-600">{c.phone}</td>
                  <td className="p-4 text-slate-600">{c.email}</td>
                  <td className="p-4 font-bold text-indigo-600 text-right">{c.loyaltyPoints} pt</td>
                </tr>
              ))}
              {branchCustomers.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-400">No customers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

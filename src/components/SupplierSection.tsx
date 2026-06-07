import React from 'react';
import { Supplier } from '../types';
import { Plus, Edit2, Trash2 } from 'lucide-react';

type SupplierSectionProps = {
  suppliers: Supplier[];
  onDeleteSupplier: (id: string) => void;
};

export function SupplierSection({ suppliers, onDeleteSupplier }: SupplierSectionProps) {
  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Suppliers (Master List)</h2>
          <p className="text-slate-500 font-medium mt-1">Manage global product suppliers.</p>
        </div>
        <button onClick={() => { const val = window.prompt("Enter value to add:"); if (val) alert("Feature coming soon! Added: " + val); }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors">
          <Plus className="w-5 h-5" />
          Add Supplier
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Company Name</th>
                <th className="p-4 font-semibold">Contact Person</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {suppliers.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-semibold text-slate-800">{s.name}</td>
                  <td className="p-4 text-slate-600">{s.contact}</td>
                  <td className="p-4 text-slate-600">{s.email}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${s.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="p-4 flex items-center justify-center gap-2">
                    <button className="text-indigo-500 hover:bg-indigo-50 p-2 rounded-lg transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => onDeleteSupplier(s.id)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {suppliers.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">No suppliers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

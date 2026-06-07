import React from 'react';
import { Allocation, Branch } from '../types';
import { Plus, Trash2 } from 'lucide-react';

type AllocationSectionProps = {
  allocations: Allocation[];
  branches: Branch[];
  onDeleteAllocation: (id: string) => void;
};

export function AllocationSection({ allocations, branches, onDeleteAllocation }: AllocationSectionProps) {
  const getBranchName = (id: string) => branches.find(b => b.id === id)?.name || id;

  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Allocations</h2>
          <p className="text-slate-500 font-medium mt-1">Manage stock transfers between branches.</p>
        </div>
        <button onClick={() => { const val = window.prompt("Enter value to add:"); if (val) alert("Feature coming soon! Added: " + val); }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors">
          <Plus className="w-5 h-5" />
          New Transfer
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">From Branch</th>
                <th className="p-4 font-semibold">To Branch</th>
                <th className="p-4 font-semibold">Items</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allocations.map(a => (
                <tr key={a.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-semibold text-slate-800">{new Date(a.date).toLocaleDateString()}</td>
                  <td className="p-4 text-slate-600">{getBranchName(a.fromBranchId)}</td>
                  <td className="p-4 text-slate-600">{getBranchName(a.toBranchId)}</td>
                  <td className="p-4 text-slate-600 font-medium">{a.items.reduce((s, i) => s + i.quantity, 0)} items</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${a.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {a.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button onClick={() => onDeleteAllocation(a.id)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-colors inline-block">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {allocations.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">No allocations found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

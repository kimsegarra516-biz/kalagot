import React from 'react';
import { Transaction } from '../types';

type CreditSectionProps = {
  transactions: Transaction[];
  branchId: string;
  onMarkPaid: (id: string) => void;
};

export function CreditSection({ transactions, branchId, onMarkPaid }: CreditSectionProps) {
  // Assuming credit transactions have paymentMethod 'Credit' or status 'Unpaid'
  const branchCredits = transactions.filter(t => t.branchId === branchId && (t.paymentMethod === 'Credit' || t.status === 'Unpaid'));

  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Credits (Unpaid)</h2>
          <p className="text-slate-500 font-medium mt-1">Manage unpaid transactions and credits.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Transaction ID</th>
                <th className="p-4 font-semibold">Customer ID</th>
                <th className="p-4 font-semibold text-right">Amount Due</th>
                <th className="p-4 font-semibold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {branchCredits.map(c => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-semibold text-slate-800">{new Date(c.date).toLocaleDateString()}</td>
                  <td className="p-4 text-slate-600 font-mono text-sm">{c.id}</td>
                  <td className="p-4 text-slate-600">{c.customerId || 'Walk-in'}</td>
                  <td className="p-4 font-bold text-rose-600 text-right">${c.total.toFixed(2)}</td>
                  <td className="p-4 text-center">
                    <button onClick={() => onMarkPaid(c.id)} className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 px-3 py-1 rounded-full text-xs font-bold transition-colors">
                      Mark Paid
                    </button>
                  </td>
                </tr>
              ))}
              {branchCredits.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400">No unpaid credits currently.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

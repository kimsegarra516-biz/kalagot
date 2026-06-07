import React, { useState } from 'react';
import { Transaction } from '../types';
import { Calendar } from 'lucide-react';

type TransactionsProps = {
  transactions: Transaction[];
  branchId: string;
  onRefund: (id: string) => void;
};

export function Transactions({ transactions, branchId, onRefund }: TransactionsProps) {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  let branchTransactions = transactions.filter(t => t.branchId === branchId);

  if (startDate) {
    branchTransactions = branchTransactions.filter(t => new Date(t.date) >= new Date(startDate));
  }
  if (endDate) {
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    branchTransactions = branchTransactions.filter(t => new Date(t.date) <= end);
  }

  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Sales History</h2>
          <p className="text-slate-500 font-medium mt-1">History of all sales in this branch.</p>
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

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
         <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Date & Time</th>
                <th className="p-4 font-semibold">Transaction ID</th>
                <th className="p-4 font-semibold">Items</th>
                <th className="p-4 font-semibold">Payment Method</th>
                <th className="p-4 font-semibold text-right">Total</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {branchTransactions.slice().reverse().map(t => (
                <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-800">
                    {new Date(t.date).toLocaleDateString()} <span className="text-slate-400 ml-2">{new Date(t.date).toLocaleTimeString()}</span>
                  </td>
                  <td className="p-4 text-slate-500 text-sm font-mono">{t.id}</td>
                  <td className="p-4 text-slate-600">
                    {t.items.length} items
                  </td>
                  <td className="p-4">
                    <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold">
                      {t.paymentMethod}
                    </span>
                  </td>
                  <td className="p-4 font-bold text-indigo-600 text-right text-lg">
                    ${t.total.toFixed(2)}
                  </td>
                  <td className="p-4 text-center">
                    {t.status === 'Refunded' ? (
                      <span className="text-rose-500 font-bold text-sm">Refunded</span>
                    ) : (
                      <button onClick={() => onRefund(t.id)} className="text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-1 rounded-full text-xs font-bold transition-colors">
                        Refund
                      </button>
                    )}
                  </td>
                </tr>
              ))}
               {branchTransactions.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No transactions recorded yet.</td>
                </tr>
              )}
            </tbody>
          </table>
         </div>
      </div>
    </div>
  );
}

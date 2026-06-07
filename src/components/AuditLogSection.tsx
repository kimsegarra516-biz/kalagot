import React from 'react';
import { AuditLog } from '../types';

type AuditLogSectionProps = {
  logs: AuditLog[];
};

export function AuditLogSection({ logs }: AuditLogSectionProps) {
  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="mb-6 md:mb-8">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Audit Logs</h2>
        <p className="text-slate-500 font-medium mt-1">Track system activity and user actions.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Date & Time</th>
                <th className="p-4 font-semibold">User</th>
                <th className="p-4 font-semibold">Action</th>
                <th className="p-4 font-semibold">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map(log => (
                <tr key={log.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-semibold text-slate-800">{new Date(log.date).toLocaleString()}</td>
                  <td className="p-4 text-slate-600">{log.user}</td>
                  <td className="p-4">
                    <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
                      {log.action}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 font-medium">{log.details}</td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-slate-400">No logs recorded.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

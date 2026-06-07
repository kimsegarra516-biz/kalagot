import React from 'react';
import { Save } from 'lucide-react';

type SettingsSectionProps = {
  companyName: string;
  setCompanyName: (val: string) => void;
  currency: string;
  setCurrency: (val: string) => void;
};

export function SettingsSection({ companyName, setCompanyName, currency, setCurrency }: SettingsSectionProps) {
  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="mb-6 md:mb-8">
        <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Settings</h2>
        <p className="text-slate-500 font-medium mt-1">Manage global application settings.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden p-6 max-w-2xl">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Company Name</label>
            <input 
              type="text" 
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Supported Currency Symbol</label>
            <select 
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
            >
              <option value="$">USD ($)</option>
              <option value="€">EUR (€)</option>
              <option value="£">GBP (£)</option>
              <option value="¥">JPY (¥)</option>
              <option value="₱">PHP (₱)</option>
              <option value="₹">INR (₹)</option>
            </select>
            <p className="text-sm text-slate-500 mt-2">Update the display currency formatting across the app.</p>
          </div>
          <div className="pt-4 text-emerald-600 font-medium text-sm">
            Saved automatically!
          </div>
        </div>
      </div>
    </div>
  );
}

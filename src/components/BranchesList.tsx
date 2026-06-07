import React from 'react';
import { Branch } from '../types';
import { MapPin, Plus } from 'lucide-react';

type BranchesListProps = {
  branches: Branch[];
};

export function BranchesList({ branches }: BranchesListProps) {
  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Branches</h2>
          <p className="text-slate-500 font-medium mt-1">Manage global store locations.</p>
        </div>
        <button onClick={() => { const val = window.prompt("Enter value to add:"); if (val) alert("Feature coming soon! Added: " + val); }} className="w-full md:w-auto justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors">
          <Plus className="w-5 h-5" />
          Add Branch
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {branches.map(branch => (
          <div key={branch.id} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl">
                {branch.name.charAt(0)}
              </div>
              <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase tracking-wider">Active</span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-800 mb-2">{branch.name}</h3>
            
            <div className="flex items-center gap-2 text-slate-500">
              <MapPin className="w-4 h-4" />
              <span className="font-medium">{branch.location}</span>
            </div>
            
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between text-sm">
              <a href="#" className="font-bold text-indigo-600 hover:text-indigo-700">Manage Staff</a>
              <a href="#" className="font-bold text-slate-600 hover:text-slate-800">Settings</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

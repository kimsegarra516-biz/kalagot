import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Category } from '../types';

type CategoriesSectionProps = {
  categories: Category[];
  onDeleteCategory: (id: string) => void;
};

export function CategoriesSection({ categories, onDeleteCategory }: CategoriesSectionProps) {

  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Product Categories</h2>
          <p className="text-slate-500 font-medium mt-1">Manage product classification.</p>
        </div>
        <button onClick={() => { const val = window.prompt("Enter value to add:"); if (val) alert("Feature coming soon! Added: " + val); }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-md transition-colors">
          <Plus className="w-5 h-5" />
          Add Category
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Category Name</th>
                <th className="p-4 font-semibold text-right">Products Count</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categories.map(c => (
                <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-semibold text-slate-800">{c.name}</td>
                  <td className="p-4 text-slate-600 text-right">{c.count} items</td>
                  <td className="p-4 text-right">
                    <button onClick={() => onDeleteCategory(c.id)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-colors inline-flex justify-center">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

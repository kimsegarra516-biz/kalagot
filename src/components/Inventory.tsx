import React, { useState } from 'react';
import { Product } from '../types';
import { Search, Plus, Trash2 } from 'lucide-react';

type InventoryProps = {
  products: Product[];
  branchId: string;
  onDeleteProduct: (id: string) => void;
};

export function Inventory({ products, branchId, onDeleteProduct }: InventoryProps) {
  const [search, setSearch] = useState('');

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-4 md:p-8 h-full flex flex-col w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">Inventory</h2>
          <p className="text-slate-500 font-medium mt-1">Manage stock levels for your branch.</p>
        </div>
        <div className="flex items-center gap-2 md:gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search inventory..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-64 pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
            />
          </div>
          <button onClick={() => {
            const name = window.prompt("Enter product name:");
            if (name) alert("Feature coming soon! " + name); 
          }} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold flex items-center justify-center gap-2 shadow-md transition-colors whitespace-nowrap">
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Add Item</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold w-16">Image</th>
                <th className="p-4 font-semibold">Product Name</th>
                <th className="p-4 font-semibold">Category</th>
                <th className="p-4 font-semibold text-right">Price</th>
                <th className="p-4 font-semibold text-center">Stock</th>
                <th className="p-4 font-semibold text-center">Status</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(product => {
                const stock = product.stock ? product.stock[branchId] || 0 : 0;
                let statusColor = "bg-emerald-100 text-emerald-700";
                let statusText = "In Stock";
                if (stock === 0) { statusColor = "bg-rose-100 text-rose-700"; statusText = "Out of Stock"; }
                else if (stock < 10) { statusColor = "bg-amber-100 text-amber-700"; statusText = "Low Stock"; }

                return (
                  <tr key={product.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                        {product.image && <img src={product.image} alt={product.name} className="w-full h-full object-cover" />}
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-slate-800">{product.name}</td>
                    <td className="p-4 text-slate-500">{product.category}</td>
                    <td className="p-4 font-bold text-slate-800 text-right">${product.price.toFixed(2)}</td>
                    <td className="p-4 text-center">
                      <span className="font-bold text-slate-700">{stock}</span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${statusColor}`}>
                        {statusText}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button onClick={() => onDeleteProduct(product.id)} className="text-rose-500 hover:bg-rose-50 p-2 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                )
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">No products found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';

type GenericFormModalProps = {
  table: string;
  fields: { name: string, label: string, type: string, required?: boolean }[];
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
};

export function GenericFormModal({ table, fields, onClose, onSubmit }: GenericFormModalProps) {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(data);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 capitalize">Add to {table}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map(f => (
            <div key={f.name}>
              <label className="block text-sm font-medium text-slate-700 mb-1">{f.label}</label>
              <input 
                type={f.type} 
                className="w-full border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                required={f.required}
                placeholder={`Enter ${f.label.toLowerCase()}`}
                onChange={e => setData({...data, [f.name]: f.type === 'number' ? Number(e.target.value) : e.target.value})}
              />
            </div>
          ))}
          <div className="flex justify-end gap-3 mt-8">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading} 
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-md transition-colors disabled:opacity-50"
            >
              {loading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

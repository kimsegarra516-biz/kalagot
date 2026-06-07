import React, { useState } from 'react';
import { Product, CartItem, Transaction } from '../types';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, Smartphone, Package, ShoppingCart, X } from 'lucide-react';

type POSProps = {
  products: Product[];
  branchId: string;
  onCheckout: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
};

export function POS({ products, branchId, onCheckout }: POSProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === 'All' || p.category === category;
    return matchesSearch && matchesCat;
  });

  const addToCart = (product: Product) => {
    const stock = (product.stock && product.stock[branchId]) ? product.stock[branchId] : 0;
    if (stock <= 0) return;

    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= stock) return prev; // Cannot exceed stock
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const product = products.find(p => p.id === id);
        const productStock = product?.stock ? product.stock[branchId] || 0 : 0;
        const newQ = item.quantity + delta;
        if (newQ > 0 && newQ <= productStock) {
          return { ...item, quantity: parseFloat(newQ.toFixed(2)) };
        }
        if (newQ <= 0) {
          return { ...item, quantity: 0 }; // Will be filtered out
        }
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const updateQuantityAbsolute = (id: string, newQ: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const product = products.find(p => p.id === id);
        const productStock = product?.stock ? product.stock[branchId] || 0 : 0;
        if (newQ > 0 && newQ <= productStock) {
          return { ...item, quantity: parseFloat(newQ.toFixed(2)) };
        } else if (newQ > productStock) {
          return { ...item, quantity: productStock };
        }
        if (newQ <= 0) {
          return { ...item, quantity: 0 };
        }
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal;

  const handlePayment = (method: 'Cash' | 'Card' | 'Mobile' | 'Credit' | 'Split') => {
    if (cart.length === 0) return;
    onCheckout({
      branchId,
      items: cart,
      total,
      paymentMethod: method,
    });
    setCart([]);
  };

  return (
    <div className="flex flex-col lg:flex-row bg-slate-50 h-full overflow-hidden w-full relative">
      {/* Products Section */}
      <div className="flex-1 flex flex-col pt-4 md:pt-6 pb-24 lg:pb-6 px-4 md:px-8 min-w-0 overflow-y-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 md:mb-8">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Point of Sale</h2>
          <div className="relative w-full md:w-72">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-semibold transition-colors shadow-sm ${
                category === cat 
                  ? 'bg-slate-800 text-white' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 md:gap-6 p-1">
          {filteredProducts.map(product => {
            const stock = product.stock ? product.stock[branchId] || 0 : 0;
            const inCart = cart.find(c => c.id === product.id)?.quantity || 0;
            const available = stock - inCart;

            return (
              <button 
                key={product.id}
                onClick={() => addToCart(product)}
                disabled={available <= 0}
                className={`flex flex-col items-center bg-white rounded-2xl p-4 shadow-sm border transition-transform hover:-translate-y-1 ${available <= 0 ? 'opacity-50 cursor-not-allowed border-slate-200' : 'cursor-pointer hover:shadow-md border-indigo-100'}`}
              >
                <div className="w-full aspect-square bg-slate-100 rounded-xl mb-3 overflow-hidden">
                  {product.image && (
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="w-full text-left">
                  <h3 className="font-semibold text-slate-800 text-sm truncate">{product.name}</h3>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-indigo-600 font-bold">${product.price.toFixed(2)}</span>
                    <span className="text-xs text-slate-500 font-medium">{stock} in stock</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mobile Cart Floating Button */}
      <div className="lg:hidden absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-100 to-transparent z-20 pointer-events-none">
         <button 
           onClick={() => setIsCartOpen(true)} 
           className="w-full bg-indigo-600 text-white rounded-2xl shadow-xl flex items-center justify-between p-4 font-bold pointer-events-auto hover:bg-indigo-700 transition-colors"
         >
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <span>{cart.reduce((s,i)=>s+i.quantity,0)} Items</span>
            </div>
            <span>${total.toFixed(2)}</span>
         </button>
      </div>

      {/* Cart Section */}
      <div className={`fixed inset-y-0 right-0 z-50 bg-white w-full sm:w-[400px] lg:static lg:z-10 border-l border-slate-200 shadow-2xl lg:shadow-xl flex flex-col transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>
        <div className="p-4 md:p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg" onClick={() => setIsCartOpen(false)}>
               <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-slate-800">Current Order</h2>
          </div>
          <button 
            onClick={clearCart}
            className="text-red-500 text-sm font-semibold hover:bg-red-50 p-2 rounded-lg transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-4 h-4" />
            Clear
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
              <Package className="w-12 h-12 mb-2 opacity-50" />
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                <div className="w-16 h-16 bg-white rounded-lg overflow-hidden border border-slate-200 shadow-sm flex-shrink-0">
                   {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-800 text-sm leading-tight">{item.name}</h4>
                  <div className="text-indigo-600 font-bold text-sm mt-1">${(item.price * item.quantity).toFixed(2)}</div>
                </div>
                <div className="flex flex-col items-center gap-2 bg-white rounded-lg shadow-sm border border-slate-200 p-1">
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-slate-100 rounded text-slate-600 transition-colors">
                    <Plus className="w-3 h-3" />
                  </button>
                  <input
                    type="number"
                    step="any"
                    min="0"
                    value={item.quantity}
                    onChange={(e) => updateQuantityAbsolute(item.id, parseFloat(e.target.value) || 0)}
                    className="w-10 text-center text-xs font-bold font-sans bg-transparent outline-none focus:ring-0"
                  />
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-slate-100 rounded text-slate-600 transition-colors">
                    <Minus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-slate-100 p-6 bg-slate-50/50">
          <div className="space-y-3 mb-6 font-medium text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-slate-800 pt-3 border-t border-slate-200">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="space-y-3 pb-safe">
             <button 
              onClick={() => { handlePayment('Cash'); setIsCartOpen(false); }}
              disabled={cart.length === 0}
              className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors disabled:opacity-50 shadow-md"
            >
              <Banknote className="w-5 h-5 relative -top-[1px]" />
              Pay with Cash
            </button>
             <div className="grid grid-cols-3 gap-2">
              <button 
                onClick={() => { handlePayment('Card'); setIsCartOpen(false); }}
                disabled={cart.length === 0}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1 hover:bg-indigo-700 transition-colors disabled:opacity-50 shadow-md"
              >
                <CreditCard className="w-4 h-4" />
                Card
              </button>
               <button 
                onClick={() => { handlePayment('Mobile'); setIsCartOpen(false); }}
                disabled={cart.length === 0}
                className="w-full bg-blue-500 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1 hover:bg-blue-600 transition-colors disabled:opacity-50 shadow-md"
              >
                <Smartphone className="w-4 h-4" />
                App
              </button>
              <button 
                onClick={() => { handlePayment('Credit'); setIsCartOpen(false); }}
                disabled={cart.length === 0}
                className="w-full bg-amber-500 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1 hover:bg-amber-600 transition-colors disabled:opacity-50 shadow-md"
              >
                <Package className="w-4 h-4" />
                Credit
              </button>
              <button 
                onClick={() => { handlePayment('Split'); setIsCartOpen(false); }}
                disabled={cart.length === 0}
                className="w-full bg-slate-800 text-white py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-1 hover:bg-slate-700 transition-colors disabled:opacity-50 shadow-md col-span-3 mt-1"
              >
                Split Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

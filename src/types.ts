export type Branch = {
  id: string;
  name: string;
  location: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  cost: number;
  category: string;
  image: string;
  stock: Record<string, number>; // branchId -> stock
};

export type CartItem = Product & {
  quantity: number;
};

export type Transaction = {
  id: string;
  branchId: string;
  date: string;
  items: CartItem[];
  total: number;
  paymentMethod: 'Cash' | 'Card' | 'Mobile' | 'Credit' | 'Split';
  customerId?: string; // For credits
  status?: 'Paid' | 'Unpaid' | 'Refunded';
};

export type Category = {
  id: string;
  name: string;
  count: number;
};

export type Customer = {
  id: string;
  branchId: string;
  name: string;
  phone: string;
  email: string;
  loyaltyPoints: number;
};

export type Staff = {
  id: string;
  branchId: string;
  name: string;
  role: 'Manager' | 'Cashier' | 'Inventory';
  status: 'Active' | 'Inactive';
};

export type Supplier = {
  id: string;
  name: string;
  contact: string;
  email: string;
  status: 'Active' | 'Inactive';
};

export type Expense = {
  id: string;
  branchId: string;
  date: string;
  category: string;
  amount: number;
  description: string;
};

export type Allocation = {
  id: string;
  fromBranchId: string;
  toBranchId: string;
  date: string;
  items: { productId: string; quantity: number }[];
  status: 'Pending' | 'Completed' | 'Cancelled';
};

export type AuditLog = {
  id: string;
  date: string;
  user: string;
  action: string;
  details: string;
};

import { pgTable, text, serial, integer, timestamp, jsonb, decimal, varchar } from 'drizzle-orm/pg-core';

export const branches = pgTable('branches', {
  id: varchar('id', { length: 255 }).primaryKey(),
  name: text('name').notNull(),
  location: text('location').notNull(),
});

export const products = pgTable('products', {
  id: varchar('id', { length: 255 }).primaryKey(),
  name: text('name').notNull(),
  price: decimal('price', { precision: 10, scale: 2 }).notNull(),
  cost: decimal('cost', { precision: 10, scale: 2 }).notNull(),
  category: text('category').notNull(),
  image: text('image').notNull(),
  stock: jsonb('stock').notNull(),
});

export const categories = pgTable('categories', {
  id: varchar('id', { length: 255 }).primaryKey(),
  name: text('name').notNull(),
  count: integer('count').notNull(),
});

export const transactions = pgTable('transactions', {
  id: varchar('id', { length: 255 }).primaryKey(),
  branchId: varchar('branch_id', { length: 255 }).notNull(),
  date: timestamp('date', { mode: 'string' }).notNull(),
  items: jsonb('items').notNull(),
  total: decimal('total', { precision: 10, scale: 2 }).notNull(),
  paymentMethod: varchar('payment_method', { length: 50 }).notNull(),
  customerId: varchar('customer_id', { length: 255 }),
  status: varchar('status', { length: 50 }),
});

export const customers = pgTable('customers', {
  id: varchar('id', { length: 255 }).primaryKey(),
  branchId: varchar('branch_id', { length: 255 }).notNull(),
  name: text('name').notNull(),
  phone: varchar('phone', { length: 50 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  loyaltyPoints: integer('loyalty_points').notNull().default(0),
});

export const staff = pgTable('staff', {
  id: varchar('id', { length: 255 }).primaryKey(),
  branchId: varchar('branch_id', { length: 255 }).notNull(),
  name: text('name').notNull(),
  role: varchar('role', { length: 50 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(),
});

export const suppliers = pgTable('suppliers', {
  id: varchar('id', { length: 255 }).primaryKey(),
  name: text('name').notNull(),
  contact: text('contact').notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  status: varchar('status', { length: 50 }).notNull(),
});

export const expenses = pgTable('expenses', {
  id: varchar('id', { length: 255 }).primaryKey(),
  branchId: varchar('branch_id', { length: 255 }).notNull(),
  date: timestamp('date', { mode: 'string' }).notNull(),
  category: text('category').notNull(),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  description: text('description').notNull(),
});

export const allocations = pgTable('allocations', {
  id: varchar('id', { length: 255 }).primaryKey(),
  fromBranchId: varchar('from_branch_id', { length: 255 }).notNull(),
  toBranchId: varchar('to_branch_id', { length: 255 }).notNull(),
  date: timestamp('date', { mode: 'string' }).notNull(),
  items: jsonb('items').notNull(),
  status: varchar('status', { length: 50 }).notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: varchar('id', { length: 255 }).primaryKey(),
  date: timestamp('date', { mode: 'string' }).notNull(),
  user: text('dbuser').notNull(),
  action: text('action').notNull(),
  details: text('details').notNull(),
});

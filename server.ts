import dotenv from 'dotenv';
dotenv.config({ override: true });
import express from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.js';
import * as schema from './src/db/schema.js';
import { eq } from 'drizzle-orm';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // AI Analysis endpoint
  app.get('/api/analyze', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'Gemini API key not configured.' });
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const dbBranches = await db.select().from(schema.branches);
      const dbProducts = await db.select().from(schema.products);
      const dbTransactions = await db.select().from(schema.transactions);
      
      const prompt = `Analyze the current state of our retail POS system database. 
Data overview:
- Branches: ${dbBranches.length}
- Products: ${dbProducts.length}
- Transactions: ${dbTransactions.length}

Please provide a brief, professional structural analysis and performance insight as a summary. Include recommendations for database capacity, stock distribution, or sales optimization. Format the response in 3 short bullet points. Do not use markdown bolding too excessively.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      res.json({ analysis: response.text });
    } catch (error) {
      console.error('AI Analysis Error:', error);
      res.status(500).json({ error: 'Failed to analyze system.' });
    }
  });

  // Data fetching endpoint
  app.get('/api/data', async (req, res) => {
    try {
      const dbProducts = await db.select().from(schema.products);
      const dbTransactions = await db.select().from(schema.transactions);
      const dbExpenses = await db.select().from(schema.expenses);
      
      const parsedProducts = dbProducts.map(p => ({ ...p, price: parseFloat(p.price as string), cost: parseFloat(p.cost as string) }));
      const parsedTransactions = dbTransactions.map(t => ({ ...t, total: parseFloat(t.total as string) }));
      const parsedExpenses = dbExpenses.map(e => ({ ...e, amount: parseFloat(e.amount as string) }));

      const dbBranches = await db.select().from(schema.branches);
      const dbCategories = await db.select().from(schema.categories);
      const dbCustomers = await db.select().from(schema.customers);
      const dbStaff = await db.select().from(schema.staff);
      const dbSuppliers = await db.select().from(schema.suppliers);
      const dbAllocations = await db.select().from(schema.allocations);
      const dbAuditLogs = await db.select().from(schema.auditLogs);

      res.json({
        branches: dbBranches,
        products: parsedProducts,
        categories: dbCategories,
        transactions: parsedTransactions,
        customers: dbCustomers,
        staff: dbStaff,
        suppliers: dbSuppliers,
        expenses: parsedExpenses,
        allocations: dbAllocations,
        auditLogs: dbAuditLogs,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to fetch data' });
    }
  });

  // Basic API for mutations could be added here as needed
  // For now, since the frontend state might just be local, let's allow it to sync or we can implement specific endpoints.

  // Generic POST endpoint for inserting records
  app.post('/api/:table', async (req, res) => {
    try {
      const { table } = req.params;
      const data = req.body;
      const tb = (schema as any)[table];
      if (!tb) return res.status(404).json({ error: 'Table not found' });
      
      await db.insert(tb).values(data);
      res.json({ success: true, data });
    } catch (error: any) {
      console.error(`Error inserting into ${req.params.table}:`, error);
      res.status(500).json({ error: error.message });
    }
  });

  // Generic PATCH endpoint for updating records
  app.patch('/api/:table/:id', async (req, res) => {
    try {
      const { table, id } = req.params;
      const data = req.body;
      const tb = (schema as any)[table];
      if (!tb) return res.status(404).json({ error: 'Table not found' });

      // Build update object from schema columns, skipping 'id'
      const updateData: Record<string, any> = {};
      for (const [key, value] of Object.entries(data)) {
        if (key === 'id') continue;
        // Map camelCase to snake_case column names
        const colName = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
        if ((tb as any)[colName] !== undefined) {
          updateData[colName] = value;
        }
      }

      if (Object.keys(updateData).length === 0) {
        return res.status(400).json({ error: 'No valid fields to update' });
      }

      await db.update(tb).set(updateData).where(eq(tb.id, id));
      res.json({ success: true });
    } catch (error: any) {
      console.error(`Error updating ${req.params.table}:`, error);
      res.status(500).json({ error: error.message });
    }
  });

  // Generic DELETE endpoint
  app.delete('/api/:table/:id', async (req, res) => {
    try {
      const { table, id } = req.params;
      const tb = (schema as any)[table];
      if (!tb) return res.status(404).json({ error: 'Table not found' });
      
      await db.delete(tb).where(eq(tb.id, id));
      res.json({ success: true });
    } catch (error: any) {
      console.error(`Error deleting from ${req.params.table}:`, error);
      res.status(500).json({ error: error.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();

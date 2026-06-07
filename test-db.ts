import 'dotenv/config';
import { db } from './src/db/index.js';
import * as schema from './src/db/schema.js';
(async () => {
  try {
    const res = await Promise.race([
      db.select().from(schema.branches),
      new Promise((_, ref) => setTimeout(() => ref(new Error('timeout manually')), 10000))
    ]);
    console.log("Success:", res);
    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
})();

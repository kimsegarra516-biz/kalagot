import 'dotenv/config';
import pg from 'pg';
const { Pool } = pg;
(async () => {
  const url = process.env.DATABASE_URL?.replace('?sslmode=require', '');
  console.log("URL:", url);
  const pool = new Pool({
    connectionString: url,
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 5000
  });
  try {
    const res = await pool.query('SELECT 1');
    console.log("Success:", res.rows);
  } catch (err) {
    console.error("Error:", err);
  }
  process.exit(0);
})();

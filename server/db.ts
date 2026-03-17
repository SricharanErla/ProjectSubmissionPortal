import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const rawUrl = process.env.DATABASE_URL;
const hardcodedUrl = 'postgresql://neondb_owner:npg_cLUz3sjM2dhx@ep-fragrant-cake-amuilegt-pooler.c-5.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

// Use hardcoded if env is missing or doesn't look like a postgres URL
const DATABASE_URL = (rawUrl && rawUrl.startsWith('postgres')) ? rawUrl : hardcodedUrl;

const maskedUrl = DATABASE_URL.replace(/:([^@]+)@/, ':****@');
console.log(`Connecting to PostgreSQL at: ${maskedUrl}`);

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

// Initialize table
const initDb = async () => {
  console.log("Attempting to initialize database...");
  try {
    const client = await pool.connect();
    console.log("Successfully connected to PostgreSQL");
    
    await client.query(`
      CREATE TABLE IF NOT EXISTS projects (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        roll_no TEXT,
        section TEXT,
        email TEXT,
        project_name TEXT,
        abstract_text TEXT NOT NULL,
        frontend_ip TEXT NOT NULL,
        backend_ip TEXT,
        backend_id TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    client.release();
    console.log("PostgreSQL table initialized");
  } catch (err) {
    console.error("Error initializing PostgreSQL table:", err);
  }
};

initDb();

export default pool;

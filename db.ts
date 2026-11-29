import { Pool } from 'pg';
import fs from 'node:fs';
import path from 'node:path';

export type Database = {
  settings: any;
  services: any[];
  enquiries: any[];
  faqs: any[];
  testimonials: any[];
  articles: any[];
};

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
const pool = connectionString ? new Pool({ connectionString, ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : undefined, max: 3 }) : null;
const keys = ['settings', 'services', 'enquiries', 'faqs', 'testimonials', 'articles'] as const;
let initialization: Promise<void> | null = null;

function seedData(): Database {
  const seedPath = path.join(process.cwd(), 'data', 'seed.json');
  return JSON.parse(fs.readFileSync(seedPath, 'utf8')) as Database;
}

async function initialize() {
  if (!pool) throw new Error('DATABASE_URL is not configured');
  await pool.query(`CREATE TABLE IF NOT EXISTS app_data (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  const seed = seedData();
  for (const key of keys) {
    await pool.query(`INSERT INTO app_data (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING`, [key, JSON.stringify(seed[key])]);
  }
}

export async function readDb(): Promise<Database> {
  if (!initialization) initialization = initialize();
  await initialization;
  const result = await pool!.query('SELECT key, value FROM app_data');
  const db: any = {};
  for (const row of result.rows) db[row.key] = row.value;
  return db as Database;
}

export async function writeDb(db: Database): Promise<void> {
  if (!initialization) initialization = initialize();
  await initialization;
  const client = await pool!.connect();
  try {
    await client.query('BEGIN');
    for (const key of keys) {
      await client.query(`INSERT INTO app_data (key, value, updated_at) VALUES ($1, $2::jsonb, NOW()) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`, [key, JSON.stringify(db[key])]);
    }
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function databaseHealth() {
  if (!pool) return { configured: false, connected: false };
  if (!initialization) initialization = initialize();
  await initialization;
  await pool.query('SELECT 1');
  return { configured: true, connected: true };
}

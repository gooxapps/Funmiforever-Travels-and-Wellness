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

const keys = ['settings', 'services', 'enquiries', 'faqs', 'testimonials', 'articles'] as const;

// In-memory fallback database initialized from seed data
let inMemoryDb: Database | null = null;

function loadSeedData(): Database {
  if (inMemoryDb) return inMemoryDb;
  try {
    const seedPath = path.join(process.cwd(), 'data', 'seed.json');
    if (fs.existsSync(seedPath)) {
      const data = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
      inMemoryDb = data as Database;
      return inMemoryDb;
    }
  } catch (err) {
    console.warn('Could not read seed.json from disk, using fallback empty store:', err);
  }
  inMemoryDb = {
    settings: {
      businessName: "Funmiforever Travels and Wellness",
      tagline: "Explore • Experience • Create Memories",
      location: "Calgary, Alberta, Canada",
      email: "info@funmiforevertravels.com",
      phone: "+1 (587) 703-9189",
      whatsappNumber: "15877039189",
      calendlyUrl: "https://calendly.com/funmiforever2004/30min?back=1",
      instagramUrl: "https://www.instagram.com/funmiforever?cnvx=MWhsaXNtMTIxYmY3ZQ%3D%3D&utm_source=qr",
      youtubeUrl: "https://youtube.com/@funmiforever?si=IzfLvVm8FIYaRONW",
      facebookUrl: "https://facebook.com",
      linkedinUrl: "https://linkedin.com",
      heroTitle: "FUNMIFOREVER",
      heroSubtitle: "TRAVELS AND WELLNESS",
      heroDescription: "We customize travel bookings to suit your needs — with comfort, affordability and care."
    },
    services: [],
    enquiries: [],
    faqs: [],
    testimonials: [],
    articles: []
  };
  return inMemoryDb;
}

const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
let pool: Pool | null = null;
let postgresAvailable = false;
let initializationPromise: Promise<boolean> | null = null;

if (connectionString) {
  try {
    pool = new Pool({
      connectionString,
      ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : undefined,
      max: 3,
      connectionTimeoutMillis: 5000
    });
  } catch (e) {
    console.warn('Failed to initialize PostgreSQL pool, falling back to memory store:', e);
    pool = null;
  }
}

async function ensurePostgres(): Promise<boolean> {
  if (!pool) return false;
  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS app_data (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`);

    const seed = loadSeedData();
    for (const key of keys) {
      if (seed[key]) {
        await pool.query(
          `INSERT INTO app_data (key, value) VALUES ($1, $2::jsonb) ON CONFLICT (key) DO NOTHING`,
          [key, JSON.stringify(seed[key])]
        );
      }
    }
    postgresAvailable = true;
    return true;
  } catch (err) {
    console.warn('PostgreSQL connection/init failed, operating in fallback memory mode:', err);
    postgresAvailable = false;
    return false;
  }
}

async function isConnected(): Promise<boolean> {
  if (!pool) return false;
  if (initializationPromise === null) {
    initializationPromise = ensurePostgres();
  }
  return await initializationPromise;
}

export async function readDb(): Promise<Database> {
  const seed = loadSeedData();
  const hasPg = await isConnected();

  if (hasPg && pool) {
    try {
      const result = await pool.query('SELECT key, value FROM app_data');
      const db: any = { ...seed };
      for (const row of result.rows) {
        db[row.key] = row.value;
      }
      inMemoryDb = db as Database;
      return db as Database;
    } catch (err) {
      console.warn('Postgres query error, falling back to local memory store:', err);
    }
  }

  return inMemoryDb || seed;
}

export async function writeDb(db: Database): Promise<void> {
  // Always update memory store immediately
  inMemoryDb = { ...db };

  const hasPg = await isConnected();
  if (hasPg && pool) {
    try {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        for (const key of keys) {
          if (db[key] !== undefined) {
            await client.query(
              `INSERT INTO app_data (key, value, updated_at) 
               VALUES ($1, $2::jsonb, NOW()) 
               ON CONFLICT (key) 
               DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
              [key, JSON.stringify(db[key])]
            );
          }
        }
        await client.query('COMMIT');
      } catch (error) {
        await client.query('ROLLBACK');
        console.warn('Postgres write failed, kept in memory store:', error);
      } finally {
        client.release();
      }
    } catch (err) {
      console.warn('Postgres connection failed during write, state preserved in memory:', err);
    }
  }
}

export async function databaseHealth() {
  if (!pool) {
    return { configured: false, connected: false, mode: 'in-memory-seed' };
  }
  const connected = await isConnected();
  return { 
    configured: true, 
    connected, 
    mode: connected ? 'postgresql' : 'in-memory-fallback' 
  };
}

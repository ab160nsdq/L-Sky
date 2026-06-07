import { neon } from '@neondatabase/serverless';

// Vercel's Neon integration injects DATABASE_URL. We also accept POSTGRES_URL
// as a fallback because some Vercel Postgres setups use that name.
const connectionString =
  process.env.DATABASE_URL || process.env.POSTGRES_URL || '';

// `sql` is null when no DB is configured (e.g. a fresh local checkout with no
// .env). The app still renders; the counter just falls back to the baseline.
export const sql = connectionString ? neon(connectionString) : null;

export const WAITLIST_BASELINE = 127; // pilots already on the list

let schemaReady = false;

async function ensureSchema() {
  if (!sql || schemaReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS signups (
      id         SERIAL PRIMARY KEY,
      email      TEXT UNIQUE NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `;
  schemaReady = true;
}

export async function addSignup(email) {
  if (!sql) throw new Error('Database not configured');
  await ensureSchema();
  // ON CONFLICT keeps duplicate emails from erroring or double-counting.
  await sql`
    INSERT INTO signups (email)
    VALUES (${email})
    ON CONFLICT (email) DO NOTHING
  `;
}

export async function getSignupCount() {
  if (!sql) return 0;
  await ensureSchema();
  const rows = await sql`SELECT COUNT(*)::int AS count FROM signups`;
  return rows[0]?.count ?? 0;
}

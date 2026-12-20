import { getCloudflareContext } from '@opennextjs/cloudflare';
import { SETTINGS_SEED } from './seed';
import { BOOK_SEED } from './seed-final';
import { JOURNAL_SEED } from './content';

/* --------------------------------------------------------------------------
 * Small database client interface shared by the node libSQL driver (local
 * file or Turso) and the Cloudflare D1 adapter used on Freebuff Sites.
 * Keeping libSQL out of static imports stops the Worker build from bundling
 * its native Node driver; on Sites the D1 binding is always used instead.
 * ------------------------------------------------------------------------ */

type DbStatement = string | { sql: string; args?: unknown[] };
type DbResult = { rows: Record<string, unknown>[]; lastInsertRowid: number; rowsAffected: number };
type DbTransaction = {
  execute(stmt: DbStatement): Promise<DbResult>;
  commit(): Promise<void>;
  rollback(): Promise<void>;
  close?: () => void;
};
type DbClient = {
  execute(stmt: DbStatement): Promise<DbResult>;
  batch(stmts: DbStatement[], mode?: string): Promise<DbResult[]>;
  transaction(mode?: string): Promise<DbTransaction>;
  close?: () => void;
};

declare global {
  // eslint-disable-next-line no-var
  var __christieClient: DbClient | undefined;
  // eslint-disable-next-line no-var
  var __christieD1Client: DbClient | undefined;
  // eslint-disable-next-line no-var
  var __christieReady: Promise<void> | undefined;
}

function databaseUrl(): string {
  if (process.env.TURSO_DATABASE_URL) return process.env.TURSO_DATABASE_URL;
  // Vercel's project folder is read-only; fall back to a writable temp database.
  if (process.env.VERCEL) return 'file:/tmp/christie.db';
  return 'file:local.db';
}

type LibsqlModule = {
  createClient(options: { url: string; authToken?: string }): DbClient;
};

type NodeRequireFn = (id: string) => unknown;

function loadLibsqlModule(): LibsqlModule {
  // Resolve from the project folder at runtime. The bundler never sees this
  // import, so Workers only ever ship the D1 adapter.
  const proc = process as unknown as {
    getBuiltinModule?: (id: string) => unknown;
    cwd: () => string;
  };
  if (typeof proc.getBuiltinModule === 'function') {
    const builtin = proc.getBuiltinModule('node:module') as
      | { createRequire: (filename: string) => NodeRequireFn }
      | undefined;
    if (builtin) {
      const requireFromProject = builtin.createRequire(`${proc.cwd()}/package.json`);
      return requireFromProject('@libsql/client') as LibsqlModule;
    }
  }
  const nodeRequire = eval('require') as NodeRequireFn;
  return nodeRequire('@libsql/client') as LibsqlModule;
}

type D1Meta = { changes?: number; last_row_id?: number };
type D1Result<T = Record<string, unknown>> = { results?: T[]; success?: boolean; meta?: D1Meta };
type D1Statement = {
  bind(...values: Array<string | number | null>): D1Statement;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run<T = Record<string, unknown>>(): Promise<D1Result<T>>;
};
type D1Database = {
  prepare(query: string): D1Statement;
  batch<T = Record<string, unknown>>(statements: D1Statement[]): Promise<D1Result<T>[]>;
};

function normalizeArg(value: unknown): string | number | null {
  if (value === undefined || value === null) return null;
  if (typeof value === 'boolean') return value ? 1 : 0;
  if (typeof value === 'bigint') return Number(value);
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'string' || typeof value === 'number') return value;
  return String(value);
}

function isReadSql(sql: string): boolean {
  return /^\s*(select|with|pragma|explain)\b/i.test(sql);
}

function bindStatement(db: D1Database, stmt: DbStatement): { sql: string; args: Array<string | number | null>; prepared: D1Statement } {
  const sql = typeof stmt === 'string' ? stmt : stmt.sql;
  const rawArgs: unknown[] = typeof stmt === 'string' ? [] : Array.isArray(stmt.args) ? stmt.args : [];
  const args = rawArgs.map(normalizeArg);
  const prepared = db.prepare(sql);
  return { sql, args, prepared: args.length ? prepared.bind(...args) : prepared };
}

function toStmtResult<T>(res: D1Result<T> | undefined): DbResult {
  return {
    rows: (res?.results ?? []) as Record<string, unknown>[],
    lastInsertRowid: Number(res?.meta?.last_row_id ?? 0),
    rowsAffected: Number(res?.meta?.changes ?? 0)
  };
}

function d1Client(db: D1Database): DbClient {
  const runOne = async (stmt: DbStatement): Promise<DbResult> => {
    const { sql, prepared } = bindStatement(db, stmt);
    const res = isReadSql(sql) ? await prepared.all() : await prepared.run();
    return toStmtResult(res);
  };

  const runBatch = async (stmts: DbStatement[]): Promise<DbResult[]> => {
    if (stmts.length === 0) return [];
    const prepared = stmts.map(s => bindStatement(db, s).prepared);
    const results = await db.batch(prepared);
    return results.map(r => toStmtResult(r));
  };

  const client: DbClient = {
    execute: runOne,
    batch: runBatch,
    // D1 has no interactive transactions. Reads run immediately; writes are
    // queued and sent together as one atomic D1 batch on commit.
    transaction: async () => {
      let queue: DbStatement[] = [];
      return {
        execute: async (stmt: DbStatement) => {
          const sql = typeof stmt === 'string' ? stmt : stmt.sql;
          if (isReadSql(sql)) return runOne(stmt);
          queue.push(
            typeof stmt === 'string'
              ? { sql: stmt, args: [] }
              : { sql, args: Array.isArray(stmt.args) ? stmt.args : [] }
          );
          return { rows: [], lastInsertRowid: 0, rowsAffected: 0 };
        },
        commit: async () => {
          if (queue.length === 0) return;
          const pending = queue;
          queue = [];
          await runBatch(pending);
        },
        rollback: async () => {
          queue = [];
        },
        close: () => {}
      };
    },
    close: () => {}
  };

  return client;
}

function getD1(): D1Database | null {
  try {
    const ctx = getCloudflareContext();
    const binding = (ctx?.env as unknown as Record<string, unknown> | undefined)?.DB as D1Database | undefined;
    if (binding && typeof binding.prepare === 'function' && typeof binding.batch === 'function') return binding;
  } catch {
    // Plain Node (next dev / next start / test): no Cloudflare context.
  }
  return null;
}

export function getClient(): DbClient {
  const d1 = getD1();
  if (d1) {
    if (!globalThis.__christieD1Client) globalThis.__christieD1Client = d1Client(d1);
    return globalThis.__christieD1Client;
  }
  if (!globalThis.__christieClient) {
    globalThis.__christieClient = loadLibsqlModule().createClient({
      url: databaseUrl(),
      authToken: process.env.TURSO_AUTH_TOKEN || undefined
    });
  }
  return globalThis.__christieClient;
}

export const SCHEMA: string[] = [
  `CREATE TABLE IF NOT EXISTS books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    title_en TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    year INTEGER NOT NULL,
    series_en TEXT NOT NULL DEFAULT '',
    series_ar TEXT NOT NULL DEFAULT '',
    genre_en TEXT NOT NULL DEFAULT '',
    genre_ar TEXT NOT NULL DEFAULT '',
    pages INTEGER NOT NULL DEFAULT 250,
    publisher TEXT NOT NULL DEFAULT '',
    price REAL NOT NULL DEFAULT 0,
    stock INTEGER NOT NULL DEFAULT 0,
    rating REAL NOT NULL DEFAULT 4.5,
    cover_style TEXT NOT NULL DEFAULT 'train-midnight',
    synopsis_en TEXT NOT NULL DEFAULT '',
    synopsis_ar TEXT NOT NULL DEFAULT '',
    trivia_en TEXT NOT NULL DEFAULT '',
    trivia_ar TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_code TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    payment_method TEXT NOT NULL DEFAULT 'cod',
    subtotal REAL NOT NULL,
    shipping REAL NOT NULL,
    total REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    book_id INTEGER NOT NULL,
    slug TEXT NOT NULL,
    title_en TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    unit_price REAL NOT NULL,
    qty INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id)`,
  `CREATE TABLE IF NOT EXISTS journal (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    sort_order INTEGER NOT NULL DEFAULT 0,
    date_label_en TEXT NOT NULL,
    date_label_ar TEXT NOT NULL,
    dateline_en TEXT NOT NULL,
    dateline_ar TEXT NOT NULL,
    category_en TEXT NOT NULL,
    category_ar TEXT NOT NULL,
    headline_en TEXT NOT NULL,
    headline_ar TEXT NOT NULL,
    standfirst_en TEXT NOT NULL,
    standfirst_ar TEXT NOT NULL,
    body_en TEXT NOT NULL,
    body_ar TEXT NOT NULL,
    source TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`
];

async function migrateAndSeed(client: DbClient): Promise<void> {
  for (const stmt of SCHEMA) await client.execute(stmt);

  const bookCount = await client.execute('SELECT COUNT(*) AS n FROM books');
  if (Number(bookCount.rows[0]?.n ?? 0) === 0) {
    const stmts: DbStatement[] = BOOK_SEED.map(b => ({
      sql: `INSERT INTO books (slug, sort_order, title_en, title_ar, year, series_en, series_ar, genre_en, genre_ar, pages, publisher, price, stock, rating, cover_style, synopsis_en, synopsis_ar, trivia_en, trivia_ar)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        b.slug, b.sort_order, b.title_en, b.title_ar, b.year, b.series_en, b.series_ar, b.genre_en, b.genre_ar,
        b.pages, b.publisher, b.price, b.stock, b.rating, b.cover_style, b.synopsis_en, b.synopsis_ar, b.trivia_en, b.trivia_ar
      ]
    }));
    await client.batch(stmts, 'write');
  }

  const journalCount = await client.execute('SELECT COUNT(*) AS n FROM journal');
  if (Number(journalCount.rows[0]?.n ?? 0) === 0) {
    const stmts: DbStatement[] = JOURNAL_SEED.map(j => ({
      sql: `INSERT INTO journal (slug, sort_order, date_label_en, date_label_ar, dateline_en, dateline_ar, category_en, category_ar, headline_en, headline_ar, standfirst_en, standfirst_ar, body_en, body_ar, source)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        j.slug, j.sort_order, j.date_label_en, j.date_label_ar, j.dateline_en, j.dateline_ar, j.category_en, j.category_ar,
        j.headline_en, j.headline_ar, j.standfirst_en, j.standfirst_ar, j.body_en, j.body_ar, j.source
      ]
    }));
    await client.batch(stmts, 'write');
  }

  for (const [key, value] of Object.entries(SETTINGS_SEED)) {
    await client.execute({
      sql: 'INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)',
      args: [key, value]
    });
  }
}

export function ensureDb(): Promise<void> {
  if (!globalThis.__christieReady) {
    globalThis.__christieReady = migrateAndSeed(getClient()).catch(err => {
      globalThis.__christieReady = undefined;
      throw err;
    });
  }
  return globalThis.__christieReady;
}

export type DbArg = string | number | null;

export async function all<T = Record<string, unknown>>(sql: string, args: DbArg[] = []): Promise<T[]> {
  await ensureDb();
  const res = await getClient().execute({ sql, args });
  return res.rows as unknown as T[];
}

export async function one<T = Record<string, unknown>>(sql: string, args: DbArg[] = []): Promise<T | null> {
  const rows = await all<T>(sql, args);
  return rows[0] ?? null;
}

export async function run(sql: string, args: DbArg[] = []): Promise<{ lastInsertRowid: number; rowsAffected: number }> {
  await ensureDb();
  const res = await getClient().execute({ sql, args });
  return { lastInsertRowid: Number(res.lastInsertRowid ?? 0), rowsAffected: Number(res.rowsAffected ?? 0) };
}

export function dbLabel(): string {
  if (getD1()) return 'Cloudflare D1';
  return process.env.TURSO_DATABASE_URL ? 'Turso (remote)' : 'Local libSQL file';
}

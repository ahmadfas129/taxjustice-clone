import Database from 'better-sqlite3';
import path from 'path';

const dbPath = process.env.DATABASE_URL || './database/taxjustice.db';
const resolvedPath = path.resolve(process.cwd(), dbPath);

let db: Database.Database | null = null;

export function getDb() {
  if (!db) {
    db = new Database(resolvedPath);
    db.pragma('journal_mode = WAL');
  }
  return db;
}

export function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}

// User operations
export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  created_at: string;
  updated_at: string;
}

export function getUserByEmail(email: string): User | undefined {
  const db = getDb();
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email) as User | undefined;
}

export function createUser(name: string, email: string, hashedPassword: string): User {
  const db = getDb();
  const stmt = db.prepare(
    'INSERT INTO users (name, email, password) VALUES (?, ?, ?)'
  );
  const result = stmt.run(name, email, hashedPassword);
  
  const newUser = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid) as User;
  return newUser;
}

// Article operations
export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  read_time: number;
  image_url: string;
  published_date: string;
  created_at: string;
  updated_at: string;
}

export function getAllArticles(limit?: number): Article[] {
  const db = getDb();
  const query = limit 
    ? 'SELECT * FROM articles ORDER BY published_date DESC LIMIT ?'
    : 'SELECT * FROM articles ORDER BY published_date DESC';
  
  const stmt = db.prepare(query);
  return limit ? stmt.all(limit) as Article[] : stmt.all() as Article[];
}

export function getArticleBySlug(slug: string): Article | undefined {
  const db = getDb();
  const stmt = db.prepare('SELECT * FROM articles WHERE slug = ?');
  return stmt.get(slug) as Article | undefined;
}

export function getArticlesByCategory(category: string, limit?: number): Article[] {
  const db = getDb();
  const query = limit
    ? 'SELECT * FROM articles WHERE category = ? ORDER BY published_date DESC LIMIT ?'
    : 'SELECT * FROM articles WHERE category = ? ORDER BY published_date DESC';
  
  const stmt = db.prepare(query);
  return limit ? stmt.all(category, limit) as Article[] : stmt.all(category) as Article[];
}

// Report operations
export interface Report {
  id: number;
  title: string;
  slug: string;
  description: string;
  url: string;
  category: string;
  published_date: string;
  created_at: string;
}

export function getAllReports(): Report[] {
  const db = getDb();
  const stmt = db.prepare('SELECT * FROM reports ORDER BY published_date DESC');
  return stmt.all() as Report[];
}

const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

// Ensure database directory exists
const dbDir = path.join(__dirname, '..', 'database');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'taxjustice.db');
const db = new Database(dbPath);

console.log('Initializing Tax Justice Network database...');

// Create users table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Create articles table
db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    category TEXT NOT NULL,
    author TEXT NOT NULL,
    read_time INTEGER,
    image_url TEXT,
    published_date DATE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Create reports table
db.exec(`
  CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    url TEXT NOT NULL,
    category TEXT NOT NULL,
    published_date DATE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Insert sample articles
const insertArticle = db.prepare(`
  INSERT OR IGNORE INTO articles (title, slug, excerpt, content, category, author, read_time, image_url, published_date)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const articles = [
  {
    title: "Multinationals' IP tax break like 7-month tax break for workers",
    slug: "multinationals-ip-tax-break-like-7-month-tax-break-for-workers",
    excerpt: "New analysis reveals massive tax advantages for multinationals through intellectual property schemes.",
    content: "Our latest research exposes how multinational corporations exploit intellectual property tax regimes to dramatically reduce their tax burden, effectively receiving benefits equivalent to workers receiving a 7-month tax holiday. This system perpetuates inequality and deprives governments of crucial revenue needed for public services.",
    category: "press",
    author: "Mark Bou Mansour",
    read_time: 10,
    image_url: "/images/ip-tax-break.jpg",
    published_date: "2025-12-02"
  },
  {
    title: "$475bn lost to US-backed global gag order shielding corporate tax cheaters",
    slug: "475bn-lost-to-us-backed-global-gag-order",
    excerpt: "The United States is blocking transparency measures that would expose corporate tax avoidance.",
    content: "The Tax Justice Network reveals that a US-backed policy preventing countries from sharing corporate tax information has cost the world $475 billion in lost tax revenue. This 'global gag order' shields multinational corporations from accountability and prevents countries from effectively tackling tax avoidance.",
    category: "press",
    author: "Mark Bou Mansour",
    read_time: 19,
    image_url: "/images/global-gag-order.jpg",
    published_date: "2025-11-03"
  },
  {
    title: "Millionaire exodus did not occur, study reveals",
    slug: "millionaire-exodus-did-not-occur",
    excerpt: "New research debunks the myth that taxing the wealthy causes mass emigration.",
    content: "Contrary to claims by those opposing wealth taxes, our comprehensive study shows that millionaires did not flee countries that increased taxes on high earners. This evidence demolishes a key argument used to resist progressive taxation and demonstrates that countries can pursue tax justice without fearing capital flight.",
    category: "press",
    author: "Mark Bou Mansour",
    read_time: 13,
    image_url: "/images/millionaire-exodus.jpg",
    published_date: "2025-06-10"
  },
  {
    title: "Indicator deep dive: 'patent box regimes'",
    slug: "indicator-deep-dive-patent-box-regimes",
    excerpt: "Understanding how patent box tax regimes enable corporate tax avoidance.",
    content: "Patent box regimes offer reduced tax rates on income derived from intellectual property, ostensibly to encourage innovation. However, our analysis shows these schemes primarily enable profit shifting and tax avoidance by multinational corporations, with minimal actual innovation benefits.",
    category: "blog",
    author: "Bob Michel",
    read_time: 9,
    image_url: "/images/patent-box.jpg",
    published_date: "2025-12-02"
  },
  {
    title: "Two negotiations, One crisis: COP30 and the UN tax convention",
    slug: "two-negotiations-one-crisis-cop30-un-tax",
    excerpt: "Climate finance and tax justice must be addressed together at upcoming global summits.",
    content: "As COP30 and UN tax convention negotiations approach, we must recognize that climate justice and tax justice are inseparable. Developing countries need both fair tax systems and climate finance to address the climate crisis effectively.",
    category: "blog",
    author: "Bemnet Agata",
    read_time: 5,
    image_url: "/images/cop30-un-tax.jpg",
    published_date: "2025-11-24"
  },
  {
    title: "Taxation as Climate Reparations: Who Should Pay for the Crisis?",
    slug: "taxation-as-climate-reparations",
    excerpt: "Exploring how progressive taxation can fund climate reparations and justice.",
    content: "The climate crisis demands urgent action and substantial funding. Progressive taxation, particularly of fossil fuel profits and high-net-worth individuals who have contributed most to emissions, offers a just mechanism for funding climate reparations and supporting vulnerable communities.",
    category: "blog",
    author: "Ohene Yaw Ampofo-Anti",
    read_time: 5,
    image_url: "/images/climate-reparations.jpg",
    published_date: "2025-11-12"
  }
];

articles.forEach(article => {
  insertArticle.run(
    article.title,
    article.slug,
    article.excerpt,
    article.content,
    article.category,
    article.author,
    article.read_time,
    article.image_url,
    article.published_date
  );
});

// Insert sample reports
const insertReport = db.prepare(`
  INSERT OR IGNORE INTO reports (title, slug, description, url, category, published_date)
  VALUES (?, ?, ?, ?, ?, ?)
`);

const reports = [
  {
    title: "The State of Tax Justice 2025",
    slug: "state-of-tax-justice-2025",
    description: "Our annual report on the cost of global corporate tax abuse and private tax evasion.",
    url: "/reports/state-of-tax-justice-2025",
    category: "report",
    published_date: "2025-11-03"
  }
];

reports.forEach(report => {
  insertReport.run(
    report.title,
    report.slug,
    report.description,
    report.url,
    report.category,
    report.published_date
  );
});

console.log('✅ Database initialized successfully!');
console.log(`📍 Database location: ${dbPath}`);
console.log(`📊 Sample data: ${articles.length} articles, ${reports.length} reports`);

db.close();

# Tax Justice Network Clone

A full-featured clone of the Tax Justice Network website built with Next.js 14, TypeScript, Tailwind CSS, and SQLite database.

## Features

✅ **Full Authentication System**
- Login and signup pages
- NextAuth.js integration with credentials provider
- Password hashing with bcryptjs
- Protected routes with middleware
- Session management

✅ **Complete Website Structure**
- Homepage with hero, products, and news sections
- About page
- Products listing and detail pages
- News/blog listing and article pages
- Protected dashboard page
- Responsive navigation and footer

✅ **Database Integration**
- SQLite database with better-sqlite3
- User management
- Articles and news system
- Sample data seeding

✅ **Modern UI/UX**
- Tailwind CSS styling
- Responsive design
- Lucide React icons
- Smooth animations and transitions
- Professional gradient designs

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** SQLite (better-sqlite3)
- **Authentication:** NextAuth.js v4
- **Icons:** Lucide React
- **Password Hashing:** bcryptjs

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   cd taxjustice-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   The `.env.local` file is already configured with development settings:
   ```env
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=TaxJusticeSecretKey2024ForAuthenticationPurposesOnly123
   DATABASE_URL=./database/taxjustice.db
   ```

   For production, generate a secure secret:
   ```bash
   openssl rand -base64 32
   ```

4. **Initialize the database**
   ```bash
   npm run db:init
   ```
   
   This will:
   - Create the SQLite database
   - Set up tables (users, articles, reports)
   - Seed sample articles and data

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
taxjustice-clone/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       ├── [...nextauth]/     # NextAuth route handler
│   │   │       └── signup/            # Signup API endpoint
│   │   ├── about/                     # About page
│   │   ├── dashboard/                 # Protected dashboard
│   │   ├── login/                     # Login page
│   │   ├── news/                      # News listing and articles
│   │   ├── products/                  # Products pages
│   │   ├── signup/                    # Signup page
│   │   ├── layout.tsx                 # Root layout
│   │   ├── page.tsx                   # Homepage
│   │   └── globals.css                # Global styles
│   ├── components/
│   │   ├── AuthProvider.tsx           # Session provider wrapper
│   │   ├── Footer.tsx                 # Footer component
│   │   ├── Hero.tsx                   # Hero section
│   │   ├── Navbar.tsx                 # Navigation bar
│   │   ├── NewsSection.tsx            # News preview section
│   │   └── ProductsSection.tsx        # Products grid section
│   ├── lib/
│   │   ├── auth.ts                    # NextAuth configuration
│   │   └── db.ts                      # Database operations
│   └── middleware.ts                  # Route protection middleware
├── database/
│   └── taxjustice.db                  # SQLite database (created after init)
├── scripts/
│   └── init-db.js                     # Database initialization script
├── .env.local                         # Environment variables
├── .gitignore
├── next.config.mjs
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Available Scripts

- `npm run dev` - Start development server on port 3000
- `npm run build` - Build production application
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:init` - Initialize database with sample data

## Authentication

### Creating an Account

1. Navigate to the signup page at `/signup`
2. Fill in your name, email, and password
3. Click "Create account"
4. You'll be redirected to the login page

### Logging In

1. Navigate to the login page at `/login`
2. Enter your email and password
3. Click "Sign in"
4. You'll be redirected to the dashboard

### Protected Routes

The following routes require authentication:
- `/dashboard` - User dashboard with activity stats
- `/profile` - User profile (if implemented)

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Articles Table
```sql
CREATE TABLE articles (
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
```

### Reports Table
```sql
CREATE TABLE reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  url TEXT NOT NULL,
  category TEXT NOT NULL,
  published_date DATE NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## Key Features Implementation

### 1. Homepage
- Hero section with call-to-action buttons
- Products grid showcasing main indices and tools
- Latest news section with article cards
- Fully responsive design

### 2. Authentication System
- **Signup**: Creates new users with hashed passwords
- **Login**: Validates credentials using NextAuth
- **Protected Routes**: Middleware guards dashboard and profile
- **Session Management**: JWT-based sessions

### 3. News & Articles
- Dynamic article pages with slug-based routing
- Article listing with filtering by category
- Rich article detail pages with metadata
- Sample articles included

### 4. Products Pages
- Financial Secrecy Index
- Corporate Tax Haven Index
- State of Tax Justice
- Data Portal
- Each with detailed information and features

### 5. Dashboard
- User profile information
- Activity statistics
- Recent activity feed
- Protected by authentication middleware

## Customization

### Adding New Articles

Edit `scripts/init-db.js` and add to the articles array:

```javascript
{
  title: "Your Article Title",
  slug: "your-article-slug",
  excerpt: "Brief description",
  content: "Full article content",
  category: "blog", // or "press"
  author: "Author Name",
  read_time: 5,
  image_url: "/images/article.jpg",
  published_date: "2025-01-15"
}
```

Then run `npm run db:init` to reinitialize the database.

### Changing Theme Colors

Edit `tailwind.config.ts` to modify the color scheme:

```typescript
colors: {
  primary: {
    // Customize primary color shades
    500: '#yourcolor',
    600: '#yourcolor',
    // ...
  },
}
```

### Adding New Pages

1. Create a new folder in `src/app/`
2. Add a `page.tsx` file
3. Import and use existing components
4. Update navigation in `Navbar.tsx`

## Production Deployment

### Build for Production

```bash
npm run build
npm run start
```

### Environment Variables for Production

Update `.env.local` with production values:

```env
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-secure-generated-secret
DATABASE_URL=./database/taxjustice.db
```

### Deployment Platforms

This app can be deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **Railway**
- **Digital Ocean**
- Any Node.js hosting platform

**Note**: For production, consider migrating from SQLite to PostgreSQL or MySQL for better scalability.

## Security Considerations

✅ Passwords are hashed using bcryptjs
✅ Environment variables for sensitive data
✅ NextAuth.js for secure session management
✅ Protected API routes
✅ CSRF protection built into NextAuth

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a demonstration project created for educational purposes.

## Credits

Inspired by [Tax Justice Network](https://taxjustice.net/)

---

**Built with ❤️ using Next.js 14, TypeScript, and Tailwind CSS**

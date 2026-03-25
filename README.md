# AeroZoo Pakistan — Fullstack Website

## Tech Stack
- **Frontend + Backend**: Next.js 14 (App Router)
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: NextAuth.js (JWT)
- **AI**: OpenAI GPT-4o
- **Language**: TypeScript

---

## Setup — Step by Step

### Step 1: Prerequisites
Install these on your system:
- Node.js v18+ → https://nodejs.org
- PostgreSQL → https://postgresql.org/download
- Git

### Step 2: Clone & Install
```bash
git clone <your-repo-url>
cd aerozoo-pakistan
npm install
```

### Step 3: Setup PostgreSQL Database
```sql
-- Open psql terminal and run:
CREATE DATABASE aerozoo_db;
CREATE USER aerozoo_user WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE aerozoo_db TO aerozoo_user;
```

### Step 4: Configure Environment
```bash
cp .env.example .env
```
Edit `.env` and fill in:
```
DATABASE_URL="postgresql://aerozoo_user:yourpassword@localhost:5432/aerozoo_db"
NEXTAUTH_SECRET="any-random-long-string-here"
OPENAI_API_KEY="sk-your-openai-key"
```

### Step 5: Run Database Migrations
```bash
npm run db:push      # Push schema to database
npm run db:seed      # Seed with initial zoo data
```

### Step 6: Start Development Server
```bash
npm run dev
```
Visit: http://localhost:3000

---

## Admin Login (after seeding)
- Email: `admin@aerozoo.pk`
- Password: `aerozoo2025`

---

## Project Structure
```
aerozoo-pakistan/
├── app/
│   ├── (public)/          ← Public pages (homepage, animals, tickets)
│   ├── (dashboard)/       ← Auth-protected visitor dashboard
│   └── api/               ← All backend API routes
│       ├── animals/       ← GET/POST/PATCH/DELETE animals
│       ├── auth/          ← Register + NextAuth
│       ├── tickets/       ← Purchase & view tickets
│       ├── scan-card/     ← Balance & top-up
│       └── ai/chat/       ← AI guide chat
├── lib/
│   ├── db.ts              ← Prisma client
│   ├── auth.ts            ← NextAuth config
│   └── openai.ts          ← AI chat handler
├── prisma/
│   ├── schema.prisma      ← Database schema (7 tables)
│   └── seed.ts            ← Initial data (10 animals, 6 zones)
└── .env.example
```

---

## API Reference

### Animals
| Method | URL | Access |
|--------|-----|--------|
| GET | /api/animals | Public |
| GET | /api/animals?zone=A | Public |
| GET | /api/animals?featured=true | Public |
| GET | /api/animals/:id | Public |
| POST | /api/animals | Admin |
| PATCH | /api/animals/:id | Staff/Admin |

### Auth
| Method | URL | Access |
|--------|-----|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/signin | Public (NextAuth) |

### Tickets
| Method | URL | Access |
|--------|-----|--------|
| POST | /api/tickets | Logged in |
| GET | /api/tickets | Logged in |

### Scan Card
| Method | URL | Access |
|--------|-----|--------|
| GET | /api/scan-card | Logged in |
| POST | /api/scan-card (top-up) | Logged in |

### AI Chat
| Method | URL | Access |
|--------|-----|--------|
| POST | /api/ai/chat | Anyone |

---

## Deployment (AWS)
1. Set up EC2 instance (Ubuntu 22.04, t3.medium)
2. Install Node.js, PostgreSQL
3. Clone repo, run `npm run build`
4. Use PM2 to keep server running: `pm2 start npm --name aerozoo -- start`
5. Configure Nginx reverse proxy → port 3000
6. Add SSL via Let's Encrypt (Certbot)

---

## Next Features to Add
- [ ] Animal detail pages (100+ species)
- [ ] Admin CMS panel
- [ ] QR code generation for tickets
- [ ] Safari slot booking system
- [ ] Email notifications (Nodemailer)
- [ ] Payment gateway (JazzCash / EasyPaisa)

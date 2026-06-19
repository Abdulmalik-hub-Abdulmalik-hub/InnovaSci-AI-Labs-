# InnovaSci AI Labs

> Intelligence at the Speed of Science.

A comprehensive full-stack platform for InnovaSci AI Labs featuring a public marketing website, authenticated dashboards, and role-based access control powered by Supabase.

## 🚀 Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes + Node.js
- **Database & Auth**: Supabase (PostgreSQL, Auth, RLS)
- **Charts**: Recharts
- **Icons**: Lucide React

## 📁 Project Structure

```
innovasci-ai-labs/
├── app/
│   ├── (public)/           # Public marketing pages
│   │   ├── page.tsx        # Home
│   │   ├── about/          # About page
│   │   ├── products/       # Products listing & detail
│   │   ├── team/           # Team page
│   │   ├── careers/        # Careers page
│   │   ├── contact/        # Contact page
│   │   └── blog/           # Blog listing & posts
│   ├── (auth)/             # Authentication pages
│   │   ├── login/          # Login page
│   │   └── unauthorized/   # 403 page
│   ├── (dashboard)/        # Protected dashboards
│   │   ├── admin/          # System Administrator
│   │   ├── executive/      # CEO, CTO, CPO, COO
│   │   ├── research/       # Research Directors & Scientists
│   │   ├── developers/     # Dev team roles
│   │   ├── hr/             # HR Manager, HR Director
│   │   ├── finance/        # Finance team
│   │   └── learning/       # Learning team
│   └── api/                # API routes
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── layout/             # Layout components (Navbar, Footer, Sidebar)
│   ├── dashboard/          # Dashboard-specific components
│   └── product/            # Product-related components
├── lib/
│   ├── supabase/           # Supabase client configurations
│   ├── rbac.ts             # Role-Based Access Control
│   └── utils.ts            # Utility functions
├── supabase/
│   ├── migrations/         # Database schema migrations
│   └── seed.sql            # Demo data seed
└── styles/
    └── globals.css         # Global styles
```

## 🔐 Demo Login Credentials

Use the following credentials to test different dashboard roles:

| Email | Password | Role | Dashboard |
|-------|----------|------|-----------|
| `admin@innovasci.ai` | `Demo@2026` | System Administrator | /admin |
| `ceo@innovasci.ai` | `Demo@2026` | CEO | /executive |
| `cto@innovasci.ai` | `Demo@2026` | CTO | /executive |
| `cpo@innovasci.ai` | `Demo@2026` | CPO | /executive |
| `coo@innovasci.ai` | `Demo@2026` | COO | /executive |
| `research_director@innovasci.ai` | `Demo@2026` | Research Director | /research |
| `research_scientist@innovasci.ai` | `Demo@2026` | Research Scientist | /research |
| `pm@innovasci.ai` | `Demo@2026` | PM | /developers |
| `architect@innovasci.ai` | `Demo@2026` | Architect | /developers |
| `fe_engineer@innovasci.ai` | `Demo@2026` | FE Engineer | /developers |
| `be_engineer@innovasci.ai` | `Demo@2026` | BE Engineer | /developers |
| `db_engineer@innovasci.ai` | `Demo@2026` | DB Engineer | /developers |
| `devops@innovasci.ai` | `Demo@2026` | DevOps | /developers |
| `qa@innovasci.ai` | `Demo@2026` | QA | /developers |
| `writer@innovasci.ai` | `Demo@2026` | Writer | /developers |
| `hr_manager@innovasci.ai` | `Demo@2026` | HR Manager | /hr |
| `hr_director@innovasci.ai` | `Demo@2026` | HR Director | /hr |
| `finance_manager@innovasci.ai` | `Demo@2026` | Finance Manager | /finance |
| `accountant@innovasci.ai` | `Demo@2026` | Accountant | /finance |
| `cfo@innovasci.ai` | `Demo@2026` | CFO | /finance |
| `learning_manager@innovasci.ai` | `Demo@2026` | Learning Manager | /learning |
| `academic_director@innovasci.ai` | `Demo@2026` | Academic Director | /learning |
| `lms_admin@innovasci.ai` | `Demo@2026` | LMS Admin | /learning |

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
cd innovasci-ai-labs
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
```

### 3. Database Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor in your Supabase dashboard
3. Run the migration file: `supabase/migrations/001_schema.sql`
4. Run the seed file: `supabase/seed.sql`

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📊 Features

### Public Website
- **Home**: Hero section with gradient effects, product showcase, stats
- **About**: Company history, values, milestones timeline
- **Products**: Dynamic product listings with categories
- **Team**: Executive, Research, and Developer team sections
- **Careers**: Job listings with benefits overview
- **Contact**: Contact form with validation
- **Blog**: Article listings and individual post pages

### Dashboards (Role-Based)
- **Admin**: User management, system metrics, activity logs
- **Executive**: KPIs, revenue charts, strategic goals
- **Research**: Experiment pipeline, publications tracker
- **Developers**: Sprint tasks, deployments, system logs
- **HR**: Employee management, leave requests
- **Finance**: Revenue/expenses, transactions, invoices
- **Learning**: Course management, enrollments, certifications

### Security
- Role-Based Access Control (RBAC) enforced at layout level
- System Administrator has unrestricted access to all dashboards
- Each role can only access their designated dashboard
- Protected routes with session validation

## 🎨 Design System

### Color Palette (DeepMind-inspired)
- **Primary**: Purple (#8B5CF6)
- **Accent**: Blue (#3B82F6)
- **Success**: Green (#14B8A6)
- **Background**: Dark (#0A0A0F)
- **Card**: Dark Secondary (#12121A)

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, tight letter-spacing
- **Body**: Regular weight, comfortable line-height

### Components
- Cards with hover effects
- Gradient backgrounds
- Glass morphism effects
- Smooth transitions and animations

## 📱 Branding Assets

Replace placeholder assets in `/public/assets/branding/` with your actual brand elements:
- Logo SVG
- Favicon
- Brand images

## 🔌 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/products` | GET | Fetch all products |
| `/api/products` | POST | Create new product |
| `/api/team` | GET | Fetch team members |
| `/api/team` | POST | Create team member |
| `/api/auth` | POST | Sign in |
| `/api/auth` | GET | Get current session |
| `/api/dashboards/[role]` | GET | Fetch dashboard data |

## 📄 License

Copyright © 2024 InnovaSci AI Labs. All rights reserved.

---

Built with ❤️ by InnovaSci AI Labs
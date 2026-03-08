# Alyvia - Dental Clinic Financing Demo

A demo web application for dental clinic financing workflows. It helps sales reps evaluate a patient's financial situation using credit bureau reports (Veraz / Equifax Argentina) and recommend personalized payment plans.

> **This is a demo system for investors and clinic partners. It is NOT a production system.**

## Demo Workflow

1. **Create or search patient** - Register patient information
2. **Capture consent** - Patient authorizes credit check
3. **Enter treatment cost** - Record treatment type and pricing
4. **Upload Veraz credit report PDF** - System loads pre-parsed structured data
5. **View dashboard** - Financial summary + payment recommendation

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, TypeScript, Tailwind CSS |
| UI Components | shadcn/ui-inspired custom components |
| Backend | Next.js API Routes |
| Database | PostgreSQL |
| ORM | Prisma 7 |
| Icons | Lucide React |

## Project Architecture

```
alyvia-demo/
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── seed.ts                # Demo data seeder
│   └── migrations/            # Database migrations
├── public/
│   └── reports/               # Demo PDF reports
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   └── patients/      # Patient CRUD, consent, treatment, credit reports, dashboard
│   │   ├── patients/          # Patient pages (list, new, dashboard)
│   │   ├── layout.tsx         # Root layout with header
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── dashboard/         # Dashboard-specific components
│   │   │   ├── patient-profile.tsx
│   │   │   ├── treatment-summary.tsx
│   │   │   ├── financial-snapshot.tsx
│   │   │   ├── risk-level.tsx
│   │   │   ├── payment-recommendation.tsx
│   │   │   └── raw-report.tsx
│   │   ├── layout/            # Layout components (header)
│   │   └── ui/                # Reusable UI components
│   ├── generated/prisma/      # Generated Prisma client
│   └── lib/
│       ├── prisma.ts          # Prisma client singleton
│       └── utils.ts           # Utility functions
├── prisma.config.ts           # Prisma configuration
└── .env                       # Environment variables
```

## Database Schema

### Entities

- **Clinics** - Dental clinics (id, name, country, city, active)
- **Users** - Clinic staff / sales reps (id, clinic_id, name, email, role)
- **Patients** - Patient records (personal info, DNI, contact, address)
- **Consents** - Credit check authorizations
- **TreatmentPlans** - Treatment details and costs
- **CreditReports** - Uploaded PDF reports with parse status
- **ParsedFinancialSignals** - Pre-parsed financial data extracted from reports

### Key Table: ParsedFinancialSignals

This is the most important table. It stores the structured financial data:

| Field | Description |
|-------|-------------|
| `total_debt_ars` | Total reported debt in ARS |
| `entity_count` | Number of reporting entities |
| `has_negative_observations` | Whether negative observations exist |
| `negative_observation_count` | Count of negative observations |
| `has_bounced_checks` | Whether bounced checks were found |
| `current_bcra_status` | BCRA classification (1-5) |
| `risk_level` | Alyvia risk assessment: LOW, MEDIUM, HIGH |
| `recommended_max_installments` | Max installments to offer |
| `recommended_down_payment_pct` | Recommended down payment percentage |

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/patients` | List/search patients |
| POST | `/api/patients` | Create patient |
| GET | `/api/patients/[id]` | Get patient details |
| POST | `/api/patients/[id]/consent` | Record consent |
| POST | `/api/patients/[id]/treatment` | Create treatment plan |
| POST | `/api/patients/[id]/credit-report` | Upload credit report with parsed signals |
| GET | `/api/patients/[id]/dashboard` | Get full dashboard data with payment recommendations |

## Demo Data

Two pre-seeded demo patients:

### Patient A - Juan Carlos Rodriguez (Low Risk)
- DNI: 28456789
- Total debt: $80,000 ARS
- Entities: 1
- BCRA Status: 1 - Normal
- Risk Level: **LOW**
- Recommended installments: 6
- Treatment: Implantes dentales ($450,000 ARS)

### Patient B - Ana Lucia Fernandez (Medium Risk)
- DNI: 32876543
- Total debt: $250,000 ARS
- Entities: 3
- Negative observations: 1
- BCRA Status: 2 - Con seguimiento especial
- Risk Level: **MEDIUM**
- Recommended installments: 3
- Treatment: Ortodoncia invisible ($850,000 ARS)

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 14+

### Setup

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd alyvia-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure database**
   ```bash
   # Create PostgreSQL database
   createdb alyvia_demo

   # Update .env with your DATABASE_URL
   # DATABASE_URL="postgresql://user:password@localhost:5432/alyvia_demo"
   ```

4. **Run migrations**
   ```bash
   npx prisma migrate dev
   ```

5. **Generate Prisma client**
   ```bash
   npx prisma generate
   ```

6. **Seed demo data**
   ```bash
   node --import tsx prisma/seed.ts
   ```

7. **Start development server**
   ```bash
   npm run dev
   ```

8. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Demo Walkthrough

1. Visit the home page - see the two demo patients
2. Click on **Juan Carlos Rodriguez** to see a LOW risk dashboard
3. Click on **Ana Lucia Fernandez** to see a MEDIUM risk dashboard
4. Go to **Pacientes** to see the full patient list
5. Click **Nuevo Paciente** to create a new patient
6. Follow the workflow: Consent -> Treatment -> Credit Report -> Dashboard

## Design Principles

- **Sales reps should NOT read the credit report** - The dashboard translates complex financial data into clear, actionable signals
- **Decision support** - Risk level badges, payment recommendations, and financial snapshots help reps make quick decisions
- **Minimal noise** - Only the most relevant information is shown
- **Clean fintech UI** - Professional, modern design that builds trust

## How Real Parsing Could Be Added

The current demo uses pre-parsed data associated with PDF uploads. To add real parsing:

1. Replace the manual financial signals form with an automatic parser
2. Implement PDF text extraction (e.g., `pdf-parse` or `pdfjs-dist`)
3. Build pattern matching rules for Veraz report formats
4. Map extracted data to `ParsedFinancialSignals` fields
5. Add confidence scores and manual review workflow

## Future Phase 2

- **Real Veraz API integration** - Direct API calls to Veraz/Equifax
- **Automatic PDF parsing** - ML-powered extraction of financial signals
- **Lender routing** - Connect with lending partners for approval
- **Approval probability models** - ML models to predict financing approval rates
- **Production authentication** - Role-based access control
- **Multi-clinic management** - Centralized administration dashboard
- **Audit trail** - Track all actions for compliance
- **Real-time notifications** - Alerts for approval status changes

## Non-Goals (Demo Scope)

This demo does NOT include:
- Real credit scoring algorithms
- Lender integrations
- Production authentication/authorization
- Real underwriting logic
- HIPAA/data privacy compliance

# AeroFin BLU - Hospital Revenue & Financial Management System

## Overview

AeroFin BLU adalah aplikasi manajemen keuangan rumah sakit berbasis React yang komprehensif, dirancang untuk mengelola siklus pendapatan (revenue cycle), akuntansi BLU, PNBP, dan pelaporan keuangan. Sistem ini terintegrasi dengan SIMRS, BPJS, dan sistem logistik untuk memastikan transparansi, akuntabilitas, dan efisiensi operasional keuangan.

## Fitur Utama

### 1. Dashboard & KPI
- Real-time monitoring kinerja finansial
- KPI cards (pendapatan harian, outstanding AR, klaim terblokir, approval rate)
- Charts & visualisasi (tren pendapatan, payer mix)
- AR aging analysis
- Status klaim widget
- Exception alerts

### 2. Billing (Tagihan)
- Sinkronisasi order dari SIMRS
- Encounter billing cards dengan detail lengkap
- Penyesuaian tagihan (diskon/koreksi) dengan approval workflow
- Support paket/INA-CBG
- Estimasi biaya pra-layanan

### 3. Payment (Kasir)
- Multi-payment methods (tunai, kartu, transfer, QRIS)
- Split payment support
- Automatic change calculation
- Digital receipt generation dengan print support
- Refund/void dengan dual control
- Batch close tracking

### 4. Claims Management (BPJS/Asuransi)
- Claim validation workflow
- Document attachment management
- ICD-10 coding support
- Submit/approve/reject workflow
- Denial management & analytics
- Top denial reasons tracking
- Appeal process

### 5. AR/AP (Piutang & Utang)
- Accounts Receivable tracking
- Accounts Payable management
- Aging analysis (0-30, 31-60, 61-90, >90 days)
- Collection tracking
- Payment reminders

### 6. Budget (Anggaran BLU)
- Budget planning per program/kegiatan
- Realization tracking
- Budget vs actual analysis
- Commitment tracking
- Budget utilization alerts

### 7. General Ledger (Buku Besar)
- Trial balance
- Journal entries (auto & manual)
- Chart of accounts
- Month-end closing
- Financial statements

### 8. Assets (Aset Tetap)
- Asset registration
- Depreciation tracking
- Asset disposal
- Book value calculation

### 9. PNBP
- PNBP revenue tracking
- Remittance management
- Account code mapping
- Periodic reporting

### 10. Reports (Laporan)
- Revenue reports (daily, weekly, monthly)
- Payer mix analysis
- Claim status reports
- AR aging reports
- Financial statements (P&L, Balance Sheet, Cash Flow)
- Export to PDF/Excel

### 11. Admin & Configuration
- Charge master management
- User management
- Payer configuration
- Segregation of Duties (SoD) setup
- Audit trail viewer
- Permission matrix

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **State Management**: Zustand (with persist middleware)
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form with Zod validation
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Date Handling**: date-fns

## Role-Based Access Control (RBAC)

### User Roles:
1. **Cashier** - Penerimaan pembayaran, kuitansi, refund
2. **Billing Officer** - Verifikasi tagihan, penyesuaian, paket/INA-CBG
3. **Coder** - ICD-10 coding untuk klaim
4. **Claim Officer** - Submit klaim, validasi berkas, denial management
5. **Accountant** - GL, buku pembantu, anggaran, rekonsiliasi
6. **Finance Manager** - KPI, analitik, monitoring kinerja finansial
7. **Auditor** - Audit trail, exception reports
8. **Admin** - Konfigurasi sistem, master data, user management

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── admin/          # Admin components
│   ├── billing/        # Billing components
│   ├── budget/         # Budget components
│   ├── claims/         # Claims components
│   ├── dashboard/      # Dashboard components
│   ├── gl/             # General Ledger components
│   ├── payment/        # Payment components
│   ├── pnbp/           # PNBP components
│   └── Layout.tsx      # Main layout with sidebar
├── pages/              # Page components (routes)
│   ├── DashboardPage.tsx
│   ├── BillingPage.tsx
│   ├── PaymentPage.tsx
│   ├── ClaimsPage.tsx
│   ├── ARAPPage.tsx
│   ├── BudgetPage.tsx
│   ├── GeneralLedgerPage.tsx
│   ├── AssetPage.tsx
│   ├── PNBPPage.tsx
│   ├── ReportsPage.tsx
│   ├── AdminPage.tsx
│   └── LoginPage.tsx
├── stores/             # Zustand stores
│   └── authStore.ts
├── lib/                # Utilities
│   └── api.ts          # Axios configuration
├── App.tsx             # Main app with routing
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login

### Dashboard
- `GET /api/dashboard/kpi` - Dashboard KPIs
- `GET /api/dashboard/exceptions` - Exception alerts
- `GET /api/dashboard/revenue-trend` - Revenue chart data
- `GET /api/dashboard/payer-mix` - Payer mix data

### Billing
- `GET /api/billing/encounters` - List encounters
- `POST /api/billing/adjustment` - Create adjustment (discount/correction)

### Payment
- `GET /api/payment/pending` - Pending bills
- `POST /api/payment/collect` - Process payment
- `POST /api/payment/refund` - Process refund

### Claims
- `GET /api/claims/cases` - List claims
- `GET /api/claims/stats` - Claim statistics
- `GET /api/claims/status/:id` - Claim status
- `POST /api/claims/submit` - Submit claim
- `POST /api/claims/approve` - Approve claim
- `POST /api/claims/reject` - Reject claim
- `GET /api/claims/denial-stats` - Denial statistics

### AR/AP
- `GET /api/ar/aging` - AR aging data
- `GET /api/ar/summary` - AR summary
- `GET /api/ap/summary` - AP summary
- `POST /api/ar/reminder` - Send payment reminder

### Budget
- `GET /api/budget/summary` - Budget summary
- `GET /api/budget/programs` - Budget by program

### General Ledger
- `GET /api/gl/trial-balance` - Trial balance
- `GET /api/gl/journals` - Journal entries
- `POST /api/gl/journal/auto` - Auto journal entry

### Assets
- `GET /api/asset/list` - Asset list

### PNBP
- `GET /api/pnbp/summary` - PNBP summary
- `GET /api/pnbp/transactions` - PNBP transactions
- `POST /api/pnbp/remit` - Remit PNBP

### Admin
- `GET /api/admin/payers` - List payers
- `GET /api/admin/charge-master` - Charge master
- `GET /api/admin/audit-trail` - Audit trail

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check

# Lint
npm run lint
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

## Development

The application runs on `http://localhost:3000` by default. API calls are proxied to `http://localhost:8000` (configurable in `vite.config.ts`).

### Demo Accounts

For development/testing, use these demo accounts on the login page:

- **Admin**: admin@hospital.com / admin123
- **Kasir**: kasir@hospital.com / kasir123
- **Billing**: billing@hospital.com / billing123
- **Akuntan**: akuntan@hospital.com / akuntan123

## Key Features & Design Principles

### 1. Transparency & Traceability
- Every transaction traceable from clinical order to accounting journal
- Complete audit trail on all financial mutations
- Immutable logs with hash chains for sensitive data

### 2. Full Integration
- SIMRS integration for clinical orders
- BPJS integration for claim submission
- Logistics integration for inventory valuation
- Bank/payment gateway integration (QRIS, VA)

### 3. Controlled Automation
- Auto journal entries with audit trail
- Approval workflows for adjustments/refunds
- Exception alerts for threshold violations
- Automated reconciliation with manual review

### 4. BLU Governance
- Accrual accounting
- Budget control & realization tracking
- Asset management & depreciation
- Segregation of Duties (SoD) enforcement

### 5. Performance
- LCP < 2.5s for billing & claims pages
- Batch processing support (500+ claims/hour)
- Efficient reconciliation (30-60k rows/day)
- Optimistic updates with rollback

### 6. Security
- OAuth2/JWT authentication
- RBAC/ABAC with fine-grained permissions
- TLS encryption
- Data minimization & masking
- Rate limiting on financial endpoints
- Anti-tampering mechanisms

## Compliance & Standards

- **Akuntansi**: Standar Akuntansi Pemerintahan (SAP)
- **BLU**: Peraturan Menteri Keuangan tentang BLU
- **BPJS**: INA-CBG guidelines & coding standards
- **PNBP**: Peraturan Pemerimaan Negara Bukan Pajak
- **Audit**: COSO framework for internal controls

## Support & Documentation

For API documentation, refer to the OpenAPI specification (coming soon).

For support, contact the development team.

## License

Proprietary - All rights reserved

---

© 2024 AeroFin BLU. Hospital Financial Management System.

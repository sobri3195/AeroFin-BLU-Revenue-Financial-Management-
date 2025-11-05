# AeroFin BLU - API Specification

## Base URL
```
http://localhost:8000/api
```

## Authentication
All authenticated endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication

#### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@hospital.com",
  "password": "password123"
}

Response: 200 OK
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "User Name",
    "email": "user@hospital.com",
    "role": "cashier",
    "permissions": ["payment.create", "payment.view"]
  }
}
```

### Dashboard

#### Get KPIs
```http
GET /dashboard/kpi

Response: 200 OK
{
  "dailyRevenue": 150000000,
  "dailyRevenueChange": 5.2,
  "outstandingAR": 500000000,
  "arChange": -2.1,
  "blockedClaims": 45,
  "blockedClaimsChange": -10.5,
  "approvalRate": 87.5,
  "approvalRateChange": 3.2
}
```

#### Get Exceptions
```http
GET /dashboard/exceptions

Response: 200 OK
[
  {
    "type": "discount_limit",
    "message": "Diskon melebihi batas normal: Rp 50,000,000 pada encounter #12345",
    "severity": "high",
    "link": "/billing?encounter=12345"
  }
]
```

#### Get Revenue Trend
```http
GET /dashboard/revenue-trend

Response: 200 OK
[
  {
    "date": "2024-01-01",
    "revenue": 150000000,
    "target": 140000000
  },
  ...
]
```

#### Get Payer Mix
```http
GET /dashboard/payer-mix

Response: 200 OK
[
  {
    "name": "BPJS",
    "value": 500000000
  },
  {
    "name": "Asuransi",
    "value": 300000000
  },
  {
    "name": "Umum",
    "value": 200000000
  }
]
```

### Billing

#### Get Encounters
```http
GET /billing/encounters?search=&payer=&from=&to=

Response: 200 OK
[
  {
    "id": "enc_123",
    "patient_name": "John Doe",
    "patient_mrn": "MRN001",
    "encounter_date": "2024-01-15T10:30:00Z",
    "payer": "BPJS",
    "total_amount": 5000000,
    "paid_amount": 3000000,
    "status": "partial",
    "items_count": 15
  },
  ...
]
```

#### Create Adjustment
```http
POST /billing/adjustment
Content-Type: application/json

{
  "encounter_id": "enc_123",
  "type": "discount",
  "amount": 500000,
  "reason": "Pasien tidak mampu"
}

Response: 201 Created
{
  "id": "adj_456",
  "status": "pending_approval",
  "approver_required": true
}
```

### Payment

#### Get Pending Bills
```http
GET /payment/pending?search=

Response: 200 OK
[
  {
    "id": "bill_789",
    "patient_name": "Jane Smith",
    "patient_mrn": "MRN002",
    "payer": "Umum",
    "amount_due": 2500000
  },
  ...
]
```

#### Process Payment
```http
POST /payment/collect
Content-Type: application/json

{
  "bill_id": "bill_789",
  "payment_method": "cash",
  "amount": 3000000,
  "reference": ""
}

Response: 201 Created
{
  "receipt": {
    "receipt_number": "RC-2024-001234",
    "payment_date": "2024-01-15T14:30:00Z",
    "patient_name": "Jane Smith",
    "patient_mrn": "MRN002",
    "amount": 2500000,
    "payment_method": "cash",
    "change": 500000,
    "cashier_name": "Kasir 1"
  }
}
```

#### Process Refund
```http
POST /payment/refund
Content-Type: application/json

{
  "receipt_id": "receipt_123",
  "amount": 500000,
  "reason": "Pembatalan layanan",
  "approver_id": "user_admin"
}

Response: 201 Created
{
  "refund_id": "refund_456",
  "status": "approved"
}
```

### Claims

#### Get Claims
```http
GET /claims/cases?status=

Response: 200 OK
[
  {
    "id": "claim_123",
    "patient_name": "Patient Name",
    "sep_number": "SEP-001",
    "diagnosis": "Dengue Fever",
    "icd_code": "A97.0",
    "payer": "BPJS",
    "claim_amount": 10000000,
    "status": "submitted",
    "denial_reason": null,
    "documents": [
      {
        "name": "Resume Medis.pdf",
        "url": "/files/resume_123.pdf"
      }
    ]
  },
  ...
]
```

#### Get Claim Statistics
```http
GET /claims/stats

Response: 200 OK
{
  "approved": 120,
  "pending": 45,
  "blocked": 23,
  "appeal": 8
}
```

#### Submit Claim
```http
POST /claims/submit
Content-Type: application/json

{
  "claim_id": "claim_123"
}

Response: 200 OK
{
  "status": "submitted",
  "submission_date": "2024-01-15T15:00:00Z"
}
```

#### Get Denial Statistics
```http
GET /claims/denial-stats

Response: 200 OK
[
  {
    "reason": "Dokumen tidak lengkap",
    "count": 45
  },
  {
    "reason": "Kode ICD tidak sesuai",
    "count": 32
  },
  ...
]
```

### AR/AP

#### Get AR Aging
```http
GET /ar/aging?asOf=2024-01-15

Response: 200 OK
[
  {
    "payer": "BPJS",
    "current": 100000000,
    "days_1_30": 50000000,
    "days_31_60": 30000000,
    "days_61_90": 20000000,
    "days_over_90": 10000000,
    "total": 210000000
  },
  ...
]
```

#### Get AR Summary
```http
GET /ar/summary

Response: 200 OK
{
  "total": 500000000,
  "current": 300000000,
  "overdue": 100000000,
  "items": [
    {
      "id": "ar_123",
      "name": "BPJS",
      "invoice_number": "INV-2024-001",
      "date": "2024-01-01",
      "due_date": "2024-01-31",
      "amount": 50000000,
      "status": "current"
    },
    ...
  ]
}
```

#### Send Payment Reminder
```http
POST /ar/reminder
Content-Type: application/json

{
  "ar_id": "ar_123",
  "method": "email"
}

Response: 200 OK
{
  "sent": true,
  "sent_at": "2024-01-15T16:00:00Z"
}
```

### Budget

#### Get Budget Summary
```http
GET /budget/summary

Response: 200 OK
{
  "allocated": 10000000000,
  "realized": 7500000000
}
```

#### Get Budget Programs
```http
GET /budget/programs

Response: 200 OK
[
  {
    "id": "prog_123",
    "name": "Pelayanan Medis",
    "activity": "Rawat Inap",
    "allocated": 5000000000,
    "realized": 3750000000
  },
  ...
]
```

### General Ledger

#### Get Trial Balance
```http
GET /gl/trial-balance?period=2024-01

Response: 200 OK
{
  "accounts": [
    {
      "code": "1-1000",
      "name": "Kas",
      "debit": 500000000,
      "credit": 300000000,
      "balance": 200000000
    },
    ...
  ],
  "total_debit": 10000000000,
  "total_credit": 10000000000,
  "total_balance": 0
}
```

#### Get Journals
```http
GET /gl/journals?period=2024-01

Response: 200 OK
[
  {
    "id": "journal_123",
    "number": "JV-2024-001",
    "date": "2024-01-15",
    "description": "Payment received",
    "type": "auto",
    "amount": 5000000,
    "status": "posted"
  },
  ...
]
```

#### Create Auto Journal
```http
POST /gl/journal/auto
Content-Type: application/json

{
  "transaction_id": "txn_123",
  "transaction_type": "payment"
}

Response: 201 Created
{
  "journal_id": "journal_456",
  "entries": [
    {
      "account": "1-1000",
      "debit": 5000000,
      "credit": 0
    },
    {
      "account": "4-1000",
      "debit": 0,
      "credit": 5000000
    }
  ]
}
```

### Assets

#### Get Asset List
```http
GET /asset/list

Response: 200 OK
[
  {
    "id": "asset_123",
    "code": "AST-001",
    "name": "CT Scan Machine",
    "category": "Medical Equipment",
    "acquisition_date": "2020-01-15",
    "acquisition_value": 5000000000,
    "accumulated_depreciation": 1000000000,
    "book_value": 4000000000,
    "status": "active"
  },
  ...
]
```

### PNBP

#### Get PNBP Summary
```http
GET /pnbp/summary?period=2024-01

Response: 200 OK
{
  "total_receipt": 500000000,
  "remitted": 450000000,
  "pending": 50000000
}
```

#### Get PNBP Transactions
```http
GET /pnbp/transactions?period=2024-01

Response: 200 OK
[
  {
    "id": "pnbp_123",
    "account_code": "423111",
    "description": "Jasa Pelayanan Rumah Sakit",
    "date": "2024-01-15",
    "amount": 10000000,
    "remitted": true
  },
  ...
]
```

#### Remit PNBP
```http
POST /pnbp/remit
Content-Type: application/json

{
  "transaction_ids": ["pnbp_123", "pnbp_124"],
  "bank_account": "1234567890",
  "remittance_date": "2024-01-15"
}

Response: 201 Created
{
  "remittance_id": "rem_456",
  "total_amount": 50000000
}
```

### Admin

#### Get Payers
```http
GET /admin/payers

Response: 200 OK
[
  {
    "id": "payer_1",
    "name": "BPJS",
    "type": "insurance",
    "active": true
  },
  ...
]
```

#### Get Charge Master
```http
GET /admin/charge-master?search=

Response: 200 OK
[
  {
    "id": "charge_123",
    "code": "CHG-001",
    "name": "Konsultasi Dokter Spesialis",
    "category": "Jasa Dokter",
    "price": 250000,
    "active": true
  },
  ...
]
```

#### Get Audit Trail
```http
GET /admin/audit-trail?search=&action=

Response: 200 OK
[
  {
    "id": "audit_123",
    "timestamp": "2024-01-15T16:30:00Z",
    "user_name": "Kasir 1",
    "action": "payment",
    "module": "payment",
    "description": "Payment received: Rp 5,000,000",
    "ip_address": "192.168.1.100"
  },
  ...
]
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Bad Request",
  "message": "Invalid input data",
  "details": {
    "field": "amount",
    "issue": "must be greater than 0"
  }
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "error": "Forbidden",
  "message": "You don't have permission to perform this action"
}
```

### 404 Not Found
```json
{
  "error": "Not Found",
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal Server Error",
  "message": "An unexpected error occurred"
}
```

## Rate Limiting

API endpoints are rate-limited to prevent abuse:
- Authentication: 5 requests per minute
- Standard endpoints: 100 requests per minute
- Reporting endpoints: 20 requests per minute

Rate limit headers:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1705334400
```

## Pagination

List endpoints support pagination:
```http
GET /billing/encounters?page=1&limit=20

Response Headers:
X-Total-Count: 150
X-Page: 1
X-Per-Page: 20
```

## Idempotency

Financial operations support idempotency keys to prevent duplicate transactions:
```http
POST /payment/collect
Idempotency-Key: unique-key-123
```

If the same key is used within 24 hours, the original response is returned without creating a duplicate transaction.

# Hisaab

Invoice tracking for small businesses in India. Upload bills, see what is paid, due or overdue, remind customers before they are late, and export a GST-ready report for your accountant.

> **Status:** early development. The invoice rules (GST, payment status, dashboard totals) are built and tested; the API and web app are being added next. See the [roadmap](#roadmap).

## Why

A shop, workshop or agency with a handful of people loses hours every week to invoices: bills arrive as WhatsApp photos, email PDFs and paper, nobody is sure which ones are paid, customers need chasing, and every month someone retypes it all into Excel for GST. Hisaab keeps every invoice in one place and does that bookkeeping for you.

## What it will do

| Feature | Description |
| --- | --- |
| Invoice register | Every invoice with its status: draft, due, partially paid, overdue, paid or cancelled |
| Upload and auto-fill | Read the invoice number, dates, amounts, GST and party name from a PDF or photo |
| Reminders | Email (and later WhatsApp) reminders before and after the due date |
| GST report | Monthly Excel/PDF with taxable value, CGST, SGST and IGST |
| Bank reconciliation | Match payments from a bank statement CSV to open invoices |
| Dashboard | Outstanding and overdue money, slow payers, monthly cash flow |

## Project layout

```
packages/core   Invoice rules shared by the API and the web app (no I/O, fully unit-tested)
packages/db     Database schema, migrations and demo seed (Prisma + PostgreSQL)
apps/api        REST API (NestJS)                                    — next
apps/web        Web app (Next.js)                                    — next
```

### Rules in `@hisaab/core`

- **Money is stored in paise** (whole numbers), so totals never pick up floating-point errors.
- **GST per line**: intra-state supplies split tax into CGST and SGST (the odd paisa goes to SGST so the two always add up); inter-state supplies charge IGST.
- **Payment status is derived, not stored**: an issued invoice is *paid* once settled, *overdue* once its due date has passed with money owed, otherwise *partially paid* or *due*. Drafts and cancelled invoices keep their own state.
- **Dates are calendar dates** (`YYYY-MM-DD`), and "today" is read in Indian time, so an invoice does not turn overdue at 5:30 am.

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run build      # build all packages
npm test           # run the test suites
npm run lint
npm run typecheck
```

## Roadmap

1. **Foundations** — monorepo, invoice rules, CI ✅
2. **Database** — businesses, customers, invoices, line items and payments ✅
3. **API** — list, create and update invoices; dashboard summary
4. **Web app** — invoice list and dashboard
5. **Upload and auto-fill** from PDF, then photos
6. **Reminders** by email, then WhatsApp
7. **GST report** export
8. **Bank reconciliation**
9. **Demo** with sample data, hosted on GitHub Pages

## License

[MIT](LICENSE) © 2026 Katrine Daniel

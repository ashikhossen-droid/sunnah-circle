# Sunnah Circle (সুন্নাহ সার্কেল) Multi-Vendor Islamic & Sunnah Tech Marketplace

Authentic Halal, Islamic lifestyle, and Sunnah-compatible smart technology multi-vendor e-commerce ecosystem deployed on **Cloudflare Workers + D1 Database** with full local Node/Express/SQLite development support.

## Live Cloudflare Deployment
- **Customer Storefront:** https://sunnah-circle.first-takbir-app.workers.dev
- **Vendor Seller Center:** https://sunnah-circle-vendor.first-takbir-app.workers.dev
- **Super Admin Control Tower:** https://sunnah-circle-admin.first-takbir-app.workers.dev
- **Edge API (Workers + D1):** https://sunnah-circle-api.first-takbir-app.workers.dev/api/health
- **Cloudflare D1 Database:** `sunnah-circle-db` (210 products across 7 verified vendors, 2022–2026 history)

## Repository Structure
- `cloudflare-api/` — Cloudflare Worker (Hono + WebCrypto PBKDF2/JWT + D1 + Workers Static Assets for `/uploads/products/*`)
- `customer-portal/` — React + Vite + Tailwind customer storefront (207 approved products, Sunnah Tech showcase, heritage bar, paginated catalog)
- `vendor-portal/` — Multi-vendor merchant dashboard (products, orders, payouts)
- `admin-portal/` — Super Admin governance dashboard (vendor approvals, product moderation, audit logs, security overview)
- `backend-api/` — Local Node.js + Express + SQLite API & seeder (`node src/seed.js`, `npm test`)

## Local Development
```bash
# 1. Seed local SQLite DB (210 products)
cd backend-api && npm install && node src/seed.js

# 2. Launch all 4 local servers (ports 5000, 3000, 3001, 3002)
cd .. && ./start-all.sh
```

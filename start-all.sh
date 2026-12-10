#!/usr/bin/env bash
set -e
BASE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo "Starting Sunnah Circle Multi-Vendor Marketplace..."
pkill -f "node src/server.js" 2>/dev/null || true
pkill -f "vite.*300[012]" 2>/dev/null || true

(cd "$BASE_DIR/backend-api" && nohup node src/server.js > /tmp/sunnah_backend.log 2>&1 &)
(cd "$BASE_DIR/customer-portal" && nohup npm run dev -- --port 3000 --host 0.0.0.0 > /tmp/sunnah_customer.log 2>&1 &)
(cd "$BASE_DIR/vendor-portal" && nohup npm run dev -- --port 3001 --host 0.0.0.0 > /tmp/sunnah_vendor.log 2>&1 &)
(cd "$BASE_DIR/admin-portal" && nohup npm run dev -- --port 3002 --host 0.0.0.0 > /tmp/sunnah_admin.log 2>&1 &)

sleep 3
echo "All 4 Sunnah Circle services launched:"
echo "- Backend API:       http://localhost:5000/api/health"
echo "- Customer Portal:   http://localhost:3000"
echo "- Vendor Portal:     http://localhost:3001"
echo "- Admin Portal:      http://localhost:3002"

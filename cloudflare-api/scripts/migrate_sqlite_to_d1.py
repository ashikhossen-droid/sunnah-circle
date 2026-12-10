#!/usr/bin/env python3
import hashlib
import json
import os
import secrets
import sqlite3
import subprocess
import tempfile

DB_UUID = "663fe97b-1179-457d-a49d-8c35533e99b1"
LOCAL_DB = "/home/don01/Business Site/backend-api/data/ecommerce.db"
API_UPLOAD_PREFIX = "https://sunnah-circle-api.first-takbir-app.workers.dev/uploads/"

SCHEMA_STATEMENTS = [
    """CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT CHECK(role IN ('customer', 'vendor', 'admin')) DEFAULT 'customer',
      phone TEXT,
      avatar TEXT,
      address TEXT,
      status TEXT DEFAULT 'active',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )""",
    """CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      actor_name TEXT NOT NULL,
      actor_role TEXT NOT NULL,
      action TEXT NOT NULL,
      target TEXT,
      details TEXT,
      ip_address TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )""",
    """CREATE TABLE IF NOT EXISTS vendors (
      id TEXT PRIMARY KEY,
      user_id TEXT UNIQUE NOT NULL,
      store_name TEXT NOT NULL,
      store_slug TEXT UNIQUE NOT NULL,
      description TEXT,
      logo TEXT,
      banner TEXT,
      commission_rate REAL DEFAULT 10.0,
      balance REAL DEFAULT 0.0,
      status TEXT CHECK(status IN ('pending', 'approved', 'rejected', 'suspended')) DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    )""",
    """CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      icon TEXT,
      image TEXT,
      description TEXT,
      featured INTEGER DEFAULT 0
    )""",
    """CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      vendor_id TEXT NOT NULL,
      category_id TEXT NOT NULL,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      discount_price REAL,
      stock INTEGER NOT NULL DEFAULT 0,
      sku TEXT,
      images TEXT,
      status TEXT CHECK(status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
      is_flash_sale INTEGER DEFAULT 0,
      flash_discount_percent INTEGER DEFAULT 0,
      rating REAL DEFAULT 5.0,
      review_count INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(vendor_id) REFERENCES vendors(id) ON DELETE CASCADE,
      FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE CASCADE
    )""",
    """CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      order_number TEXT UNIQUE NOT NULL,
      user_id TEXT,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      shipping_address TEXT NOT NULL,
      city TEXT NOT NULL,
      payment_method TEXT CHECK(payment_method IN ('COD', 'bKash', 'Nagad', 'Card')) DEFAULT 'COD',
      payment_status TEXT CHECK(payment_status IN ('unpaid', 'paid', 'refunded')) DEFAULT 'unpaid',
      order_status TEXT CHECK(order_status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')) DEFAULT 'pending',
      subtotal REAL NOT NULL,
      shipping_fee REAL NOT NULL DEFAULT 60.0,
      discount REAL DEFAULT 0.0,
      total REAL NOT NULL,
      tracking_timeline TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )""",
    """CREATE TABLE IF NOT EXISTS order_items (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      product_id TEXT NOT NULL,
      vendor_id TEXT NOT NULL,
      product_title TEXT NOT NULL,
      product_image TEXT,
      price REAL NOT NULL,
      quantity INTEGER NOT NULL,
      total REAL NOT NULL,
      commission_rate REAL DEFAULT 10.0,
      commission_amount REAL DEFAULT 0.0,
      vendor_earnings REAL DEFAULT 0.0,
      status TEXT CHECK(status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')) DEFAULT 'pending',
      FOREIGN KEY(order_id) REFERENCES orders(id) ON DELETE CASCADE,
      FOREIGN KEY(product_id) REFERENCES products(id),
      FOREIGN KEY(vendor_id) REFERENCES vendors(id)
    )""",
    """CREATE TABLE IF NOT EXISTS reviews (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      user_id TEXT,
      user_name TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE CASCADE
    )""",
    """CREATE TABLE IF NOT EXISTS payouts (
      id TEXT PRIMARY KEY,
      vendor_id TEXT NOT NULL,
      amount REAL NOT NULL,
      payment_method TEXT NOT NULL,
      account_details TEXT NOT NULL,
      status TEXT CHECK(status IN ('pending', 'approved', 'paid', 'rejected')) DEFAULT 'pending',
      note TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY(vendor_id) REFERENCES vendors(id) ON DELETE CASCADE
    )""",
    """CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    )""",
    "CREATE INDEX IF NOT EXISTS idx_products_vendor ON products(vendor_id)",
    "CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id)",
    "CREATE INDEX IF NOT EXISTS idx_products_status ON products(status)",
    "CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id)",
    "CREATE INDEX IF NOT EXISTS idx_orders_number ON orders(order_number)",
    "CREATE INDEX IF NOT EXISTS idx_order_items_vendor ON order_items(vendor_id)"
]


def pbkdf2_hash(password: str) -> str:
    salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), bytes.fromhex(salt), 100000)
    return f"pbkdf2$100000${salt}${dk.hex()}"


def rewrite_url(val):
    if isinstance(val, str):
        return (
            val.replace("http://localhost:5000/uploads/", API_UPLOAD_PREFIX)
            .replace("http://127.0.0.1:5000/uploads/", API_UPLOAD_PREFIX)
        )
    return val


def run_d1_batch(stmts):
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
        json.dump(stmts, tf, ensure_ascii=False)
        path = tf.name
    try:
        res = subprocess.run(
            ["cf", "d1", "query", DB_UUID, "--batch", f"@{path}"],
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
        )
        if res.returncode != 0:
            raise RuntimeError(f"cf d1 query failed: {res.stderr}\n{res.stdout}")
    finally:
        if os.path.exists(path):
            os.remove(path)


def main():
    conn = sqlite3.connect(LOCAL_DB)
    cur = conn.cursor()

    print("1. Creating schema on Cloudflare D1...")
    run_d1_batch([{"sql": s} for s in SCHEMA_STATEMENTS])

    print("2. Clearing D1 tables cleanly in FK order...")
    clear_tables = [
        "order_items", "reviews", "orders", "payouts",
        "products", "categories", "vendors", "audit_logs", "users", "settings"
    ]
    run_d1_batch([{"sql": f"DELETE FROM {t}"} for t in clear_tables])

    admin_hash = pbkdf2_hash("admin123")
    vendor_hash = pbkdf2_hash("vendor123")
    customer_hash = pbkdf2_hash("customer123")

    tables_in_order = [
        "users", "audit_logs", "vendors", "categories",
        "products", "orders", "order_items", "reviews", "payouts", "settings"
    ]

    for table in tables_in_order:
        rows = cur.execute(f"SELECT * FROM {table}").fetchall()
        cols = [d[0] for d in cur.description]
        placeholders = ",".join(["?"] * len(cols))
        insert_sql = f"INSERT INTO {table} ({','.join(cols)}) VALUES ({placeholders})"

        batch = []
        for row in rows:
            vals = list(row)
            if table == "users":
                role_idx = cols.index("role")
                pw_idx = cols.index("password")
                role = vals[role_idx]
                vals[pw_idx] = admin_hash if role == "admin" else (vendor_hash if role == "vendor" else customer_hash)
            vals = [rewrite_url(v) for v in vals]
            batch.append({"sql": insert_sql, "params": vals})

        # Send in chunks of 25 statements for reliability
        chunk_size = 25
        for i in range(0, len(batch), chunk_size):
            run_d1_batch(batch[i:i + chunk_size])
        print(f"   Migrated {table}: {len(batch)} rows")

    conn.close()

    # Verify remote D1 counts
    verify_stmts = [{"sql": f"SELECT '{t}' as tbl, COUNT(*) as cnt FROM {t}"} for t in tables_in_order]
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
        json.dump(verify_stmts, tf)
        vpath = tf.name
    res = subprocess.run(["cf", "d1", "query", DB_UUID, "--batch", f"@{vpath}"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
    os.remove(vpath)
    print("3. Remote D1 verification:", res.stdout)


if __name__ == "__main__":
    main()

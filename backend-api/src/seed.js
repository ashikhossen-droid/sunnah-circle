const bcrypt = require('bcryptjs');
const { randomUUID: uuidv4 } = require('crypto');
const { run, query, initDB, db } = require('./config/db');
const {
  EXTRA_PRODUCTS,
  EXTRA_CUSTOMERS,
  buildExtraOrders,
  EXTRA_REVIEWS,
  EXTRA_PAYOUTS,
  EXTRA_AUDIT_LOGS
} = require('./extendedCatalog');

async function seed() {
  console.log('🚀 Initializing Sunnah Circle database schema...');
  await initDB();

  console.log('🧹 Clearing existing data for fresh Sunnah Circle seed...');
  await run('DELETE FROM audit_logs');
  await run('DELETE FROM reviews');
  await run('DELETE FROM order_items');
  await run('DELETE FROM orders');
  await run('DELETE FROM payouts');
  await run('DELETE FROM products');
  await run('DELETE FROM categories');
  await run('DELETE FROM vendors');
  await run('DELETE FROM users');

  const salt = await bcrypt.genSalt(10);
  const adminPassword = await bcrypt.hash('admin123', salt);
  const vendorPassword = await bcrypt.hash('vendor123', salt);
  const customerPassword = await bcrypt.hash('customer123', salt);

  console.log('👤 Seeding Sunnah Circle Users & Vendors (7 Distinct Vendors)...');

  // 1. Super Admin
  const adminId = 'usr-admin-001';
  await run(`
    INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    adminId,
    'Sunnah Circle Super Administrator',
    'admin@sunnahcircle.com',
    adminPassword,
    'admin',
    '+880 1700-000000',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    'Sunnah Circle Tower, Gulshan-2, Dhaka',
    'active'
  ]);

  // Vendor 1: Madinah Dates & Organic Foods
  const vendor1UserId = 'usr-vendor-001';
  const vendor1Id = 'ven-001';
  await run(`
    INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor1UserId,
    'Sheikh Abdullah Al-Mansur',
    'madinah@sunnahcircle.com',
    vendorPassword,
    'vendor',
    '+880 1811-111111',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    'Shop 12, Baitul Mukarram Market, Dhaka',
    'active'
  ]);

  await run(`
    INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, commission_rate, balance, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor1Id,
    vendor1UserId,
    'Madinah Dates & Organic Foods',
    'madinah-organic-foods',
    'মদিনা শরিফের সরাসরি আমদানিকৃত ১০০% আসল ভিআইপি আজওয়া, আম্বার ও মরিয়ম খেজুর এবং সুন্দরবনের প্রাকৃতিক চাকের খাঁটি মধু।',
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=150',
    'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=1200',
    8.0,
    42500.0,
    'approved',
    '2022-09-15 10:00:00'
  ]);

  // Vendor 2: Al-Haramain Attar & Oud House
  const vendor2UserId = 'usr-vendor-002';
  const vendor2Id = 'ven-002';
  await run(`
    INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor2UserId,
    'Al-Haramain Fragrance Co.',
    'attar@sunnahcircle.com',
    vendorPassword,
    'vendor',
    '+880 1822-222222',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    'Level 3, Jamuna Future Park, Dhaka',
    'active'
  ]);

  await run(`
    INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, commission_rate, balance, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor2Id,
    vendor2UserId,
    'Al-Haramain Attar & Oud House',
    'al-haramain-attar',
    'অ্যালকোহলমুক্ত প্রিমিয়াম এরাবিয়ান দাহন আল-উদ, খাঁটি কস্তুরী, হোয়াইট মাস্ক ও রাজকীয় সুন্নাহ আতর সম্ভার।',
    'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=150',
    'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=1200',
    10.0,
    28600.0,
    'approved',
    '2022-10-05 11:00:00'
  ]);

  // Vendor 3: Sunnah Attire & Heritage
  const vendor3UserId = 'usr-vendor-003';
  const vendor3Id = 'ven-003';
  await run(`
    INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor3UserId,
    'Sunnah Heritage Lifestyle',
    'attire@sunnahcircle.com',
    vendorPassword,
    'vendor',
    '+880 1833-333333',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    'Road 11, Banani, Dhaka',
    'active'
  ]);

  await run(`
    INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, commission_rate, balance, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor3Id,
    vendor3UserId,
    'Sunnah Attire & Heritage',
    'sunnah-attire-heritage',
    '১০০% পিওর সুতি কাবলি ও পাঞ্জাবি, সৌদি আমদানিকৃত ক্লাসিক জুব্বা, আরামদায়ক নামাজি টুপি ও তুর্কি জায়নামাজ।',
    'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=150',
    'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200',
    10.0,
    51200.0,
    'approved',
    '2022-10-20 12:00:00'
  ]);

  // Vendor 4: Maktabah Al-Bayan (NEW)
  const vendor4UserId = 'usr-vendor-004';
  const vendor4Id = 'ven-004';
  await run(`
    INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor4UserId,
    'Maulana Mahmudul Hasan',
    'books@sunnahcircle.com',
    vendorPassword,
    'vendor',
    '+880 1844-444444',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=150',
    'Islamic Complex, Bangla Bazar, Dhaka',
    'active'
  ]);

  await run(`
    INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, commission_rate, balance, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor4Id,
    vendor4UserId,
    'Maktabah Al-Bayan (মাকতাবাতুল বায়ান)',
    'maktabah-al-bayan',
    'পবিত্র কুরআনুল কারীম তাজবীদ প্রিন্ট, সহীহ বুখারী, মুসলিম, তাফসীরে ইবনে কাসীর ও নির্ভরযোগ্য ইসলামিক কিতাবাত সম্ভার।',
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=150',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200',
    8.0,
    19800.0,
    'approved',
    '2022-11-10 09:30:00'
  ]);

  // Vendor 5: Rawdah Herbal & Wellness (NEW)
  const vendor5UserId = 'usr-vendor-005';
  const vendor5Id = 'ven-005';
  await run(`
    INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor5UserId,
    'Hakim Muhibbur Rahman',
    'herbal@sunnahcircle.com',
    vendorPassword,
    'vendor',
    '+880 1855-555555',
    'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=150',
    'Herbal Market, Chawkbazar, Chittagong',
    'active'
  ]);

  await run(`
    INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, commission_rate, balance, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor5Id,
    vendor5UserId,
    'Rawdah Herbal & Sunnah Wellness',
    'rawdah-herbal-wellness',
    'প্রাকৃতিক ত্বীন ফল (ডুমুর), কুস্ত আল-হিন্দ শিকড়, জয়তুন মিসওয়াক, পুষ্টিকর তালবিনা ও আজওয়া খেজুরের বিচির পাউডার।',
    'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=150',
    'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=1200',
    10.0,
    22400.0,
    'approved',
    '2022-12-01 10:15:00'
  ]);

  // Vendor 6: Al-Aqsa Islamic Decor & Essentials
  const vendor6UserId = 'usr-vendor-006';
  const vendor6Id = 'ven-006';
  await run(`
    INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor6UserId,
    'Engr. Tariqul Islam',
    'decor@sunnahcircle.com',
    vendorPassword,
    'vendor',
    '+880 1866-666666',
    'http://localhost:5000/uploads/products/alaqsa-decor-logo.jpg',
    'Mirpur 10 Islamic Lifestyle Mall, Dhaka',
    'active'
  ]);

  await run(`
    INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, commission_rate, balance, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor6Id,
    vendor6UserId,
    'Al-Aqsa Islamic Decor & Essentials',
    'al-aqsa-islamic-decor',
    'হাতে খোদাইকৃত শীশম কাঠের রেহাল, আকিক তসবিহ, ভিন্টেজ ব্রাস মাখবারাহ ও স্বয়ংক্রিয় ডিজিটাল আজান ঘড়ি।',
    'http://localhost:5000/uploads/products/alaqsa-decor-logo.jpg',
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1200',
    10.0,
    31500.0,
    'approved',
    '2023-01-12 11:45:00'
  ]);

  // Vendor 7: Sunnah Tech & Smart Innovation (NEW)
  const vendor7UserId = 'usr-vendor-007';
  const vendor7Id = 'ven-007';
  await run(`
    INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor7UserId,
    'Engr. Salman Farshi',
    'tech@sunnahcircle.com',
    vendorPassword,
    'vendor',
    '+880 1877-777777',
    'http://localhost:5000/uploads/products/islamic-smartwatch.jpg',
    'BCS Computer City, IDB Bhaban, Agargaon, Dhaka',
    'active'
  ]);

  await run(`
    INSERT INTO vendors (id, user_id, store_name, store_slug, description, logo, banner, commission_rate, balance, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `, [
    vendor7Id,
    vendor7UserId,
    'Sunnah Tech & Smart Innovation',
    'sunnah-tech-innovation',
    'সুন্নাহ ও আধুনিক প্রযুক্তির সমন্বয়ে স্মার্ট জিকির তসবিহ রিং, ডিজিটাল কুরআন পেন রিডার, কিবলা স্মার্টওয়াচ, মুন কুরআন স্পিকার ও ই-ইঙ্ক কিতাব রিডার।',
    'http://localhost:5000/uploads/products/islamic-smartwatch.jpg',
    'http://localhost:5000/uploads/products/eink-islamic-reader.jpg',
    10.0,
    48500.0,
    'approved',
    '2023-05-01 11:30:00'
  ]);

  // Customers (Multiple rich accounts for Customer Management)
  const customerId = 'usr-cust-001';
  const customersList = [
    {
      id: customerId,
      name: 'Tanvir Ahmed',
      email: 'customer@sunnahcircle.com',
      phone: '+880 1911-111111',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      address: 'House 42, Road 11, Block D, Banani, Dhaka',
      status: 'active'
    },
    {
      id: 'usr-cust-002',
      name: 'Dr. Hassan Mahmud',
      email: 'hassan@example.com',
      phone: '+880 1711-223344',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
      address: 'House 14, Sector 4, Uttara, Dhaka',
      status: 'active'
    },
    {
      id: 'usr-cust-003',
      name: 'Fatima Begum',
      email: 'fatima@example.com',
      phone: '+880 1819-556677',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      address: 'Road 27 (Old), Dhanmondi, Dhaka',
      status: 'active'
    },
    {
      id: 'usr-cust-004',
      name: 'Ayesha Siddiqua',
      email: 'ayesha@example.com',
      phone: '+880 1912-334455',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      address: 'Avenue 5, Mirpur DOHS, Dhaka',
      status: 'active'
    },
    {
      id: 'usr-cust-005',
      name: 'Rafiqul Islam',
      email: 'rafiq@example.com',
      phone: '+880 1611-998877',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      address: 'Agrabad Commercial Area, Chittagong',
      status: 'blocked'
    },
    ...EXTRA_CUSTOMERS
  ];

  for (const c of customersList) {
    await run(`
      INSERT INTO users (id, name, email, password, role, phone, avatar, address, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [c.id, c.name, c.email, customerPassword, 'customer', c.phone, c.avatar, c.address, c.status]);
  }

  console.log('📦 Seeding Sunnah Circle Categories (7 Authentic Categories)...');
  const categories = [
    {
      id: 'cat-dates',
      name: 'মদিনার খেজুর ও ড্রাই ফ্রুটস',
      slug: 'dates-dry-fruits',
      icon: 'Apple',
      image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400',
      description: 'সরাসরি মদিনা শরিফের ভিআইপি আজওয়া, আম্বার, মরিয়ম, সুক্কারী ও প্রিমিয়াম ড্রাই ফ্রুটস।',
      featured: 1
    },
    {
      id: 'cat-honey',
      name: 'খাঁটি মধু ও কোল্ড-প্রেসড তেল',
      slug: 'honey-natural-oils',
      icon: 'Droplets',
      image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400',
      description: 'সুন্দরবনের প্রাকৃতিক চাকের মধু, এক্সট্রা ভার্জিন অলিভ অয়েল ও কোল্ড প্রেসড কালোজিরা তেল।',
      featured: 1
    },
    {
      id: 'cat-attar',
      name: 'প্রিমিয়াম আতর ও হালাল সুগন্ধি',
      slug: 'attar-oud-fragrances',
      icon: 'Sparkles',
      image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400',
      description: 'অ্যালকোহলমুক্ত খাঁটি এরাবিয়ান দাহন আল-উদ, কস্তুরী, হোয়াইট মাস্ক ও তায়েফ গোলাপ আতর।',
      featured: 1
    },
    {
      id: 'cat-apparel',
      name: 'সুন্নাহ পাঞ্জাবি ও জুব্বা',
      slug: 'sunnah-apparel-thobes',
      icon: 'Shirt',
      image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400',
      description: '১০০% পিওর সুতি কাবলি, ক্লাসিক সৌদি জুব্বা, আরামদায়ক নামাজি টুপি ও মার্জিত পোশাক।',
      featured: 1
    },
    {
      id: 'cat-books',
      name: 'পবিত্র কুরআন ও ইসলামিক গ্রন্থ',
      slug: 'quran-islamic-books',
      icon: 'BookOpen',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
      description: 'কালার কোডেড তাজবীদ কুরআন, তাফসীরে ইবনে কাসীর, সহীহ বুখারী ও সীরাত সাহিত্য সম্ভার।',
      featured: 1
    },
    {
      id: 'cat-lifestyle',
      name: 'জায়নামাজ ও ইসলামিক লাইফস্টাইল',
      slug: 'prayer-mats-lifestyle',
      icon: 'Bookmark',
      image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400',
      description: 'অর্থোপেডিক ভেলভেট জায়নামাজ, হাতে খোদাই কাঠের রেহাল, আকিক তসবিহ ও হাদিয়া উপহার।',
      featured: 1
    },
    {
      id: 'cat-gadgets',
      name: 'স্মার্ট তসবিহ ও ইসলামিক টেক',
      slug: 'islamic-smart-gadgets',
      icon: 'Watch',
      image: 'http://localhost:5000/uploads/products/islamic-smartwatch.jpg',
      description: 'OLED স্মার্ট জিকির তসবিহ রিং, ডিজিটাল কুরআন পেন, কিবলা স্মার্টওয়াচ, মুন কুরআন স্পিকার ও ওয়াইফাই আজান ক্লক।',
      featured: 1
    }
  ];

  for (const cat of categories) {
    await run(`
      INSERT INTO categories (id, name, slug, icon, image, description, featured)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [cat.id, cat.name, cat.slug, cat.icon, cat.image, cat.description, cat.featured]);
  }

  console.log('✨ Seeding 42 Authentic Sunnah Circle Products with Perfectly Matched Real Images...');
  const products = [
    // --- VENDOR 1: Madinah Dates & Organic Foods (6 Products) ---
    {
      id: 'prod-001',
      vendor_id: vendor1Id,
      category_id: 'cat-dates',
      title: 'মদিনা শরিফের আসল ভিআইপি আজওয়া খেজুর (১ কেজি প্রিমিয়াম বক্স)',
      slug: 'madinah-vip-ajwa-dates-1kg',
      description: 'রাসূলুল্লাহ (সাঃ) এর বরকতময় সুন্নাহ মদিনার আলিয়া অঞ্চলের মূল বাগান থেকে সরাসরি সংগৃহীত। ১০০% প্রাকৃতিক ও ফ্রেশ ভিআইপি জাম্বো সাইজ আজওয়া খেজুর।',
      price: 1850,
      discount_price: 1450,
      stock: 45,
      sku: 'AJW-VIP-1KG',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800',
        'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 21,
      rating: 5.0,
      review_count: 184
    },
    {
      id: 'prod-002',
      vendor_id: vendor1Id,
      category_id: 'cat-honey',
      title: 'সুন্দরবনের প্রাকৃতিক চাকের খাঁটি খলিসা মধু (১০০০ গ্রাম কাঁচের জার)',
      slug: 'sundarban-raw-wildflower-khalisa-honey-1kg',
      description: 'কোনো রকম প্রসেসিং বা হিটিং ছাড়া সুন্দরবনের গহীন অরণ্য থেকে মৌয়ালদের দ্বারা আহরিত শতভাগ খাঁটি ও প্রাকৃতিক খলিসা ফুলের চাকের মধু।',
      price: 1400,
      discount_price: 1150,
      stock: 60,
      sku: 'HNY-RAW-1KG',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800',
        'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 18,
      rating: 4.9,
      review_count: 142
    },
    {
      id: 'prod-007',
      vendor_id: vendor1Id,
      category_id: 'cat-honey',
      title: '১০০% কোল্ড প্রেসড প্রিমিয়াম কালোজিরা তেল (Black Seed Oil - ৫০০ মিলি)',
      slug: 'cold-pressed-organic-black-seed-oil-500ml',
      description: 'মৃত্যু ব্যতীত সকল রোগের মহৌষধ স্বরূপ কালোজিরার প্রথম চাপের নির্ভেজাল ও ঘন তেল। কোনো প্রকার কেমিক্যাল বা গন্ধযুক্ত রিফাইনিং ছাড়া প্রস্তুতকৃত।',
      price: 950,
      discount_price: 780,
      stock: 80,
      sku: 'BSO-PRM-500',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 18,
      rating: 4.9,
      review_count: 88
    },
    {
      id: 'prod-009',
      vendor_id: vendor1Id,
      category_id: 'cat-dates',
      title: 'মদিনার আল-আম্বার ভিআইপি খেজুর (Al-Madinah Amber Dates - ১ কেজি)',
      slug: 'al-madinah-amber-dates-1kg',
      description: 'সবচেয়ে বড় আকারের নরম ও মিষ্টি খেজুর যা খেতে অপূর্ব সুস্বাদু। সরাসরি মদিনার কৃষকদের কাছ থেকে নিয়ন্ত্রিত তাপমাত্রায় সংরক্ষিত ও প্যাকেজড।',
      price: 2400,
      discount_price: 1950,
      stock: 25,
      sku: 'AMB-VIP-1KG',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 19,
      rating: 4.9,
      review_count: 49
    },
    {
      id: 'prod-012',
      vendor_id: vendor1Id,
      category_id: 'cat-dates',
      title: 'রয়েল সুক্কারী রুতাব সফট খেজুর (Saudi Sukkari Rutab - ১ কেজি বক্স)',
      slug: 'saudi-royal-sukkari-rutab-dates-1kg',
      description: 'প্রাকৃতিক ক্যারামেল ও মধুর মতো মিষ্টি নরম সোনালী সুক্কারী রুতাব খেজুর। কাসিম অঞ্চলের সেরা বাগানের সতেজ ফল।',
      price: 1300,
      discount_price: 1050,
      stock: 35,
      sku: 'SKR-RTB-1KG',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/sukkari-dates.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.8,
      review_count: 36
    },
    {
      id: 'prod-013',
      vendor_id: vendor1Id,
      category_id: 'cat-dates',
      title: 'মদিনা মুনাওয়ারার মাশরুক ও সফাভী খেজুর কম্বো (Madinah Safawi 1kg)',
      slug: 'madinah-safawi-dates-pack-1kg',
      description: 'ঘন কালো চকচকে সুস্বাদু সফাভী খেজুর। আয়রন ও পটাশিয়ামে ভরপুর স্বাস্থ্যকর ও বরকতময় সুন্নাহ খেজুর।',
      price: 1100,
      discount_price: 890,
      stock: 50,
      sku: 'SFW-MDN-1KG',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/safawi-dates.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 19,
      rating: 4.7,
      review_count: 29
    },

    // --- VENDOR 2: Al-Haramain Attar & Oud House (6 Products) ---
    {
      id: 'prod-003',
      vendor_id: vendor2Id,
      category_id: 'cat-attar',
      title: 'রয়েল দাহন আল-উদ কম্বোডি (Royal Dehn Al-Oud Cambodi - ১২ মিলি)',
      slug: 'royal-dehn-al-oud-cambodi-12ml',
      description: 'অ্যালকোহলমুক্ত সম্পূর্ণ খাঁটি ও দীর্ঘস্থায়ী কম্বোডিয়ান আগরউড থেকে ডিস্টিল করা রাজকীয় সুগন্ধি। সারাদিন কাপড়ে স্নিগ্ধ সুবাস বজায় রাখে।',
      price: 3500,
      discount_price: 2850,
      stock: 25,
      sku: 'OUD-CMB-12M',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800',
        'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 19,
      rating: 5.0,
      review_count: 98
    },
    {
      id: 'prod-008',
      vendor_id: vendor2Id,
      category_id: 'cat-attar',
      title: 'হোয়াইট মাস্ক আল-কুরআশী (White Musk Tahara - ১২ মিলি সুন্নাহ আতর)',
      slug: 'white-musk-tahara-attar-12ml',
      description: 'পবিত্রতা ও স্নিগ্ধতার প্রতীক বিখ্যাত কস্তুরী আতর। সুমধুর মৃদু সৌরভ যা মনকে প্রশান্ত করে এবং ঘণ্টার পর ঘণ্টা সৌরভ ছড়ায়।',
      price: 1800,
      discount_price: 1350,
      stock: 55,
      sku: 'MSK-THR-12M',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/white-musk-attar.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.8,
      review_count: 67
    },
    {
      id: 'prod-017',
      vendor_id: vendor2Id,
      category_id: 'cat-attar',
      title: 'তায়েফি লাল গোলাপের নির্ভেজাল সুবাস (Pure Taif Rose Attar - ৬ মিলি)',
      slug: 'pure-taif-rose-attar-6ml',
      description: 'সৌদি আরবের তায়েফের ঐতিহাসিক পাহাড়ি গোলাপ থেকে আহরিত শতভাগ খাঁটি ও ফ্রেশ গোলাপের আতর। মন মাতানো স্নিগ্ধ অনুভূতি।',
      price: 2200,
      discount_price: 1750,
      stock: 30,
      sku: 'ROSE-TAIF-6M',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 20,
      rating: 4.9,
      review_count: 45
    },
    {
      id: 'prod-018',
      vendor_id: vendor2Id,
      category_id: 'cat-attar',
      title: 'রয়েল ব্ল্যাক অ্যাম্বার ও চন্দন পারফিউম অয়েল (Amber & Sandalwood - ১২ মিলি)',
      slug: 'royal-black-amber-sandalwood-12ml',
      description: 'উষ্ণ অ্যাম্বার ও মহীশূর চন্দনের নিখুঁত ব্লেন্ডে তৈরি দীর্ঘস্থায়ী ওরিয়েন্টাল সুগন্ধি। শীত ও নামাজে ব্যবহার উপযোগী।',
      price: 2600,
      discount_price: 2100,
      stock: 40,
      sku: 'AMB-SND-12M',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.9,
      review_count: 52
    },
    {
      id: 'prod-019',
      vendor_id: vendor2Id,
      category_id: 'cat-attar',
      title: 'কাশ্মীরি জাফরান ও কস্তূরী সুন্নাহ আতর (Kashmiri Saffron Kasturi - ৬ মিলি)',
      slug: 'kashmiri-saffron-kasturi-attar-6ml',
      description: 'খাঁটি কাশ্মীরি জাফরান ও ব্ল্যাক ডিয়ার মাস্কের সমন্বয়ে প্রস্তুতকৃত বিরল ও ঐতিহ্যবাহী সুগন্ধি তেল। ১০০% নন-অ্যালকোহলিক।',
      price: 3200,
      discount_price: 2650,
      stock: 20,
      sku: 'SFR-KST-6M',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 17,
      rating: 5.0,
      review_count: 38
    },
    {
      id: 'prod-020-attar',
      vendor_id: vendor2Id,
      category_id: 'cat-attar',
      title: 'মদিনা হারব বাখুর সুগন্ধি তেল (Madinah Herb Floral Attar - ১২ মিলি)',
      slug: 'madinah-herb-floral-attar-12ml',
      description: 'মদিনার বাগানের সুগন্ধি গুল্ম ও বুনো ফুলের নির্যাস থেকে ডিস্টিল করা স্নিগ্ধ ও পবিত্র অনুভূতির সুন্নাহ আতর।',
      price: 1600,
      discount_price: 1250,
      stock: 35,
      sku: 'MDN-FLR-12M',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800'
      ]),
      status: 'pending', // Pending moderation
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 5.0,
      review_count: 0
    },

    // --- VENDOR 3: Sunnah Attire & Heritage (6 Products) ---
    {
      id: 'prod-004',
      vendor_id: vendor3Id,
      category_id: 'cat-apparel',
      title: 'প্রিমিয়াম সুতি হ্যান্ডলুম কাবলি পাঞ্জাবি সেট - রয়েল হোয়াইট',
      slug: 'premium-cotton-handloom-kabli-panjabi-royal-white',
      description: '১০০% ১০০-কাউন্ট প্রিমিয়াম গিজা কটন ফেব্রিকে তৈরি। নিখুঁত হ্যান্ডমেড মেটালিক বাটন ও জর্জেট ফিনিশ কলার ডিজাইন। অত্যন্ত আরামদায়ক ও মার্জিত।',
      price: 3800,
      discount_price: 2950,
      stock: 35,
      sku: 'SNH-KBL-WHT-42',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800',
        'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 22,
      rating: 4.8,
      review_count: 76
    },
    {
      id: 'prod-005',
      vendor_id: vendor3Id,
      category_id: 'cat-apparel',
      title: 'সৌদি ক্লাসিক আল-আসিল জুব্বা (Al-Aseel Saudi Style Thobe - Cream)',
      slug: 'saudi-al-aseel-classic-thobe-cream',
      description: 'আমদানিকৃত রিংকল-ফ্রি পলি-কটন ব্লেন্ড। সৌদি আরবের ঐতিহ্যবাহী মার্জিত স্টিচিং, সাইড পকেট ও কমফোর্ট নেকলাইন।',
      price: 4500,
      discount_price: 3600,
      stock: 30,
      sku: 'SNH-THB-CRM-56',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.9,
      review_count: 53
    },
    {
      id: 'prod-020',
      vendor_id: vendor3Id,
      category_id: 'cat-apparel',
      title: 'এক্সক্লুসিভ ডিপ নেভি ব্লু গিজা কটন কাবলি সেট (Navy Blue Kabli Panjabi)',
      slug: 'exclusive-deep-navy-blue-kabli-panjabi-set',
      description: 'উচ্চমানের লাক্সারি মিসরীয় সুতি কটন। স্লিম-ফিট ট্রাউজার ও ম্যাট ফিনিশ বোতামযুক্ত দৃষ্টিনন্দন সুন্নাহ পোশাক।',
      price: 3950,
      discount_price: 3100,
      stock: 28,
      sku: 'SNH-KBL-NVY-40',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 21,
      rating: 4.8,
      review_count: 42
    },
    {
      id: 'prod-021',
      vendor_id: vendor3Id,
      category_id: 'cat-apparel',
      title: 'তুর্কি হস্তনির্মিত সূচিকর্ম টুপি ও কুফি ক্যাপ (Turkish Hand-Embroidered Kufi)',
      slug: 'turkish-hand-embroidered-kufi-prayer-cap',
      description: 'তুর্কি কারিগরদের নিখুঁত সুতোর কাজে বোনা নরম ও বায়ু চলাচলকারী ১০০% সুতি নামাজি টুপি।',
      price: 650,
      discount_price: 480,
      stock: 75,
      sku: 'TRK-KUFI-WHT',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.9,
      review_count: 65
    },
    {
      id: 'prod-022',
      vendor_id: vendor3Id,
      category_id: 'cat-apparel',
      title: 'ওমানি ঐতিহ্যবাহী তাসেল জুব্বা - ডার্ক অলিভ গ্রিন (Omani Dishdasha Olive)',
      slug: 'omani-traditional-dishdasha-thobe-olive-green',
      description: 'ওমানি ফ্রন্ট টারাসিল এমব্রয়ডারি ট্যাসেলসহ আরামদায়ক পিওর লিনেন ফেব্রিক জুব্বা। রাজকীয় রূপ ও মার্জিত প্রকাশ।',
      price: 4800,
      discount_price: 3900,
      stock: 22,
      sku: 'OMN-THB-OLV-54',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 19,
      rating: 5.0,
      review_count: 31
    },
    {
      id: 'prod-023-apparel',
      vendor_id: vendor3Id,
      category_id: 'cat-apparel',
      title: 'প্রিমিয়াম সুতি নামাজি পাজামা - ডাবল পকেট ড্রস্ট্রিং (White Pajama)',
      slug: 'premium-cotton-namazi-pajama-drawstring-white',
      description: '১০০% সুতি আরামদায়ক ঢিলেঢালা পায়জামা, উভয় পাশে জিপার পকেট এবং টেকসই এলাস্টিক ড্র-স্ট্রিং।',
      price: 850,
      discount_price: 650,
      stock: 60,
      sku: 'SNH-PJM-WHT-L',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.7,
      review_count: 24
    },

    // --- VENDOR 4: Maktabah Al-Bayan (6 Products - Books & Quran) ---
    {
      id: 'prod-023',
      vendor_id: vendor4Id,
      category_id: 'cat-books',
      title: 'মদিনা প্রিন্ট উসমানী স্ক্রিপ্ট তাজবীদ কুরআনুল কারীম (কালার কোডেড তাজবীদ)',
      slug: 'madinah-print-uthmani-tajweed-quran-hardcover',
      description: 'মুসহাফুল মদিনা সংস্করণ। উচ্চমানের অফসেট কাগজে মুদ্রিত, সাতটি রঙে তাজবীদ নিয়মের কালার-কোডেড নির্দেশনা ও বিলাসবহুল স্বর্ণালী এমবসড হার্ডবাউন্ড কভার।',
      price: 1850,
      discount_price: 1450,
      stock: 45,
      sku: 'QRN-MDN-TJW',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 21,
      rating: 5.0,
      review_count: 114
    },
    {
      id: 'prod-024',
      vendor_id: vendor4Id,
      category_id: 'cat-books',
      title: 'তাফসীরে ইবনে কাসীর - পূর্ণাঙ্গ ৮ খণ্ড সেট (ইসলামিক ফাউন্ডেশন সংস্করণ)',
      slug: 'tafseer-ibn-katheer-complete-8-volumes-set',
      description: 'কুরআনের সর্বকালের সর্বাধিক বিশুদ্ধ ও প্রামাণ্য তাফসির গ্রন্থ। বিশুদ্ধ অনুবাদ ও টীকাসহ সুদৃশ্য হার্ডবাউন্ডে বাঁধাইকৃত পূর্ণাঙ্গ ৮ খণ্ডের সেট।',
      price: 5200,
      discount_price: 4350,
      stock: 20,
      sku: 'TFS-IBN-8VOL',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 16,
      rating: 5.0,
      review_count: 82
    },
    {
      id: 'prod-025',
      vendor_id: vendor4Id,
      category_id: 'cat-books',
      title: 'সহীহ আল-বুখারী পূর্ণাঙ্গ হাদিস সম্ভার (হার্ডবাউন্ড লেদার ফিনিশ - ৬ খণ্ড)',
      slug: 'sahih-al-bukhari-complete-6-volumes-hadith-set',
      description: 'কুরআনের পর বিশুদ্ধতম কিতাব সহীহুল বুখারী। আরবি মূল পাঠ, সহজ-সরল বাংলা অনুবাদ ও প্রয়োজনীয় ব্যাখ্যাসহ ৬ খণ্ডের রাজকীয় হাদিস সংগ্রহ।',
      price: 4600,
      discount_price: 3850,
      stock: 25,
      sku: 'HDT-BKH-6VOL',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 5.0,
      review_count: 95
    },
    {
      id: 'prod-026',
      vendor_id: vendor4Id,
      category_id: 'cat-books',
      title: 'আর-রাহীকুল মাখতূম - বিশ্বজয়ী সীরাত গ্রন্থ (আল্লামা ছফিউর রহমান মোবারকপুরী)',
      slug: 'ar-raheeq-al-makhtum-seerat-book-hardcover',
      description: 'রাবেতা আল-আলম আল-ইসলামী আয়োজিত আন্তর্জাতিক সীরাত প্রতিযোগিতায় প্রথম স্থান অধিকারী বিশ্বখ্যাত সীরাতুন্নবী (সাঃ) গ্রন্থ।',
      price: 850,
      discount_price: 650,
      stock: 70,
      sku: 'SRT-RHK-MKH',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 23,
      rating: 5.0,
      review_count: 160
    },
    {
      id: 'prod-027',
      vendor_id: vendor4Id,
      category_id: 'cat-books',
      title: 'হিসনুল মুসলিম - কুরআন ও সহীহ হাদিস ভিত্তিক দৈনন্দিন দুআ ও যিকির (পকেট লেদার)',
      slug: 'hisnul-muslim-fortress-of-the-muslim-pocket-leather',
      description: 'প্রাত্যহিক জীবনের সকল প্রয়োজনীয় দোয়া ও মোনাজাতের নির্ভরযোগ্য সংকলন। প্রিমিয়াম লেদার জিপার কভার পকেট সংস্করণ।',
      price: 320,
      discount_price: 240,
      stock: 120,
      sku: 'DUA-HSN-MSL',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/hisnul-muslim.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.9,
      review_count: 210
    },
    {
      id: 'prod-028-book',
      vendor_id: vendor4Id,
      category_id: 'cat-books',
      title: 'রিয়াদুস সালেহীন - ইমাম আন-নববী (পূর্ণাঙ্গ ২ খণ্ড হার্ডকভার সেট)',
      slug: 'riyad-us-saliheen-complete-2-volumes-set',
      description: 'দৈনন্দিন ইবাদত ও আখলাক সংশোধনের অমূল্য হাদিস গ্রন্থ। বিশিষ্ট ইসলামিক স্কলারদের নিরীক্ষিত বিশুদ্ধ বাংলা সংস্করণ।',
      price: 1950,
      discount_price: 1550,
      stock: 30,
      sku: 'HDT-RYD-2VOL',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800'
      ]),
      status: 'pending', // Pending moderation
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 5.0,
      review_count: 0
    },

    // --- VENDOR 5: Rawdah Herbal & Wellness (6 Products - Herbal, Miswak, Figs) ---
    {
      id: 'prod-028',
      vendor_id: vendor5Id,
      category_id: 'cat-dates',
      title: 'তুরস্কের প্রাকৃতিক প্রিমিয়াম শুকনো ত্বীন ফল বা ডুমুর (Turkish Sun-Dried Figs - ৫০০ গ্রাম)',
      slug: 'turkish-sun-dried-figs-tin-fol-500g',
      description: 'পবিত্র কুরআনে উল্লেখিত বরকতময় ত্বীন ফল (ডুমুর)। তুরস্কে সূর্যের আলোতে প্রাকৃতিকভাবে শুকানো, চিনি ও প্রিজারভেটিভমুক্ত পুষ্টিকর ফল।',
      price: 1100,
      discount_price: 890,
      stock: 55,
      sku: 'HRB-TIN-500',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 19,
      rating: 4.9,
      review_count: 73
    },
    {
      id: 'prod-029',
      vendor_id: vendor5Id,
      category_id: 'cat-lifestyle',
      title: 'প্রাকৃতিক অলিভ মিসওয়াক বান্ডিল (সৌদি আমদানিকৃত তাজা জাইতুন মেসওয়াক - ৫ পিস প্যাক)',
      slug: 'natural-olive-miswak-bundle-saudi-5pcs',
      description: 'রাসূলুল্লাহ (সাঃ) এর গুরুত্বপূর্ণ সুন্নাহ। প্রাকৃতিকভাবে ব্যাকটেরিয়ারোধী ও মাড়ি মজবুতকারী তাজা জায়তুন ডালের মিসওয়াক। ভ্যাকুয়াম সিল করা।',
      price: 450,
      discount_price: 350,
      stock: 150,
      sku: 'MSW-OLV-5PC',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.9,
      review_count: 128
    },
    {
      id: 'prod-030',
      vendor_id: vendor5Id,
      category_id: 'cat-honey',
      title: 'খাঁটি কুস্ত আল-হিন্দ শিকড়ের প্রাকৃতিক পাউডার (Qust Al-Hind Herbal Root Powder - ২০০ গ্রাম)',
      slug: 'pure-qust-al-hind-root-powder-200g',
      description: 'সহীহ হাদিসে বর্ণিত সাতটি রোগের মহৌষধ কুস্ত আল-হিন্দ। প্রাকৃতিক শ্বাসযন্ত্রের সুস্থতা ও ফুসফুসের সুরক্ষায় কার্যকর ভেষজ গুঁড়ো।',
      price: 650,
      discount_price: 520,
      stock: 45,
      sku: 'QST-HND-200',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 20,
      rating: 4.8,
      review_count: 41
    },
    {
      id: 'prod-031',
      vendor_id: vendor5Id,
      category_id: 'cat-honey',
      title: 'পুষ্টিকর সুন্নাহ তালবিনা খাদ্য মিশ্রণ (খাঁটি গম, যব ও ড্রাই ফ্রুটস - ৫০০ গ্রাম জার)',
      slug: 'wholesome-sunnah-talbina-barley-powder-500g',
      description: 'মনকে প্রশান্ত ও বিষণ্ণতা দূর করতে রাসূলুল্লাহ (সাঃ) এর নির্দেশিত তালবিনা। অর্গানিক যব, কাঠবাদাম, কাজুবাদাম ও কিশমিশের সমৃদ্ধ পুষ্টি মিশ্রণ।',
      price: 750,
      discount_price: 590,
      stock: 65,
      sku: 'TLB-SNH-500',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/talbina-honey.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 21,
      rating: 4.9,
      review_count: 57
    },
    {
      id: 'prod-032',
      vendor_id: vendor5Id,
      category_id: 'cat-dates',
      title: 'মদিনার আজওয়া খেজুরের বিচির অর্গানিক পাউডার (Ajwa Date Seed Superfood Powder - ২৫০ গ্রাম)',
      slug: 'madinah-ajwa-date-seed-powder-superfood-250g',
      description: 'হৃদযন্ত্র ও কোলেস্টেরল নিয়ন্ত্রণে অত্যন্ত কার্যকরী মদিনার আসল আজওয়া খেজুরের শক্ত বিচি মিহি করে তৈরি শতভাগ অর্গানিক পাউডার।',
      price: 950,
      discount_price: 790,
      stock: 40,
      sku: 'AJW-SED-250',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.9,
      review_count: 34
    },
    {
      id: 'prod-011',
      vendor_id: vendor5Id,
      category_id: 'cat-honey',
      title: 'প্যালেস্টাইন আমদানিকৃত এক্সট্রা ভার্জিন অলিভ অয়েল (Palestinian Olive Oil - ১ লিটার বোতল)',
      slug: 'palestinian-extra-virgin-olive-oil-1l',
      description: 'ঐতিহাসিক বরকতময় জায়তুনের গাছ থেকে কোল্ড এক্সট্রাকশন পদ্ধতিতে প্রস্তুতকৃত কাঁচা অলিভ অয়েল। অত্যন্ত স্বাস্থ্যকর ও রোগপ্রতিরোধক।',
      price: 2200,
      discount_price: 1750,
      stock: 35,
      sku: 'PLT-OLV-1L',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 20,
      rating: 5.0,
      review_count: 48
    },

    // --- VENDOR 6: Al-Aqsa Islamic Decor & Essentials (6 Products - Rehal, Azan Clock, Tasbeeh, Prayer Rugs) ---
    {
      id: 'prod-006',
      vendor_id: vendor6Id,
      category_id: 'cat-lifestyle',
      title: 'তুর্কি অর্থোপেডিক মেমরি ফোম ভেলভেট জায়নামাজ (রয়েল এমারেল্ড গ্রিন)',
      slug: 'turkish-orthopedic-memory-foam-velvet-prayer-mat-green',
      description: 'নামাজে হাঁটু ও পায়ের ব্যথা নিরাময়ে ২০ মিলিমিটার পুরু প্রিমিয়াম মেমরি ফোম কুশনযুক্ত বিলাসবহুল তুর্কি ভেলভেট জায়নামাজ। অ্যান্টিক ইসলামিক আর্চ মোটিফ।',
      price: 2800,
      discount_price: 2250,
      stock: 40,
      sku: 'TRK-JYM-GRN',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 20,
      rating: 5.0,
      review_count: 112
    },
    {
      id: 'prod-010',
      vendor_id: vendor6Id,
      category_id: 'cat-gadgets',
      title: 'স্মার্ট ওএলইডি ডিজিটাল তসবিহ রিং (OLED Smart Tasbeeh Ring Counter)',
      slug: 'oled-smart-tasbeeh-ring-counter-bluetooth',
      description: 'আঙুলে পরার মতো হালকা ও ওয়াটারপ্রুফ ব্লুটুথ স্মার্ট রিং। ৩৩, ৬৬ ও ৯৯ গণনায় স্বয়ংক্রিয় ভাইব্রেশন সিগন্যাল ও ৫ দিন ব্যাটারি লাইফ।',
      price: 1850,
      discount_price: 1450,
      stock: 60,
      sku: 'TSB-SMT-RNG',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 21,
      rating: 4.9,
      review_count: 135
    },
    {
      id: 'prod-033',
      vendor_id: vendor6Id,
      category_id: 'cat-lifestyle',
      title: 'প্রিমিয়াম শীশম কাঠের হাত খোদাই রেহাল (Handcrafted Sheesham Wood Holy Rehal)',
      slug: 'handcrafted-sheesham-wood-holy-rehal-quran-stand',
      description: 'প্রাকৃতিক শীশম কাঠে খোদাইকৃত ঐতিহ্যবাহী ফোল্ডিং রেহাল। মসৃণ পলিশ ও জটিল ইসলামিক জ্যামিতিক নকশা। পবিত্র কুরআন তেলাওয়াতের সম্মানজনক ভিত্তি।',
      price: 1650,
      discount_price: 1280,
      stock: 35,
      sku: 'RHL-SHM-14IN',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 22,
      rating: 4.9,
      review_count: 51
    },
    {
      id: 'prod-034',
      vendor_id: vendor6Id,
      category_id: 'cat-lifestyle',
      title: 'প্রাকৃতিক ব্রাউন আকিক পাথরের ৯৯ দানার হস্তনির্মিত তসবিহ (Natural Agate Stone Tasbeeh)',
      slug: 'natural-agate-stone-tasbeeh-99-beads-handcrafted',
      description: 'আসল আকিক (Agate) পাথরের পালিশ করা দানায় তৈরি তসবিহ। রৌপ্য রঙের টার্সেল ও শক্ত টেকসই সিল্কেন থ্রেড।',
      price: 1250,
      discount_price: 980,
      stock: 50,
      sku: 'TSB-AGT-99B',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 5.0,
      review_count: 62
    },
    {
      id: 'prod-035',
      vendor_id: vendor6Id,
      category_id: 'cat-gadgets',
      title: 'স্বয়ংক্রিয় ডিজিটাল আজান ক্লক ও কিবলা কম্পাস (Al-Fajr Automatic Azan Wall Clock)',
      slug: 'automatic-digital-azan-clock-qibla-compass',
      description: 'প্রতিটি ওয়াক্তে স্বয়ংক্রিয় মধুর আজান ধ্বনি, হিজরি ক্যালেন্ডার ও তাপমাত্রা নির্দেশক বিলাসবহুল ডিজিটাল ঘড়ি। বিশ্বব্যাপী সব শহরের ওয়াক্ত সাপোর্ট।',
      price: 3600,
      discount_price: 2950,
      stock: 25,
      sku: 'CLK-AZN-DIGI',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 18,
      rating: 4.8,
      review_count: 44
    },
    {
      id: 'prod-036',
      vendor_id: vendor6Id,
      category_id: 'cat-lifestyle',
      title: 'ভিন্টেজ অ্যান্টিক ব্রাস বখুর ও লোবান মাখবারাহ বার্নার (Antique Brass Mabkhara)',
      slug: 'vintage-antique-brass-mabkhara-incense-burner',
      description: 'ঘরে বা মসজিদে লোবান ও বাখুর সুগন্ধি প্রজ্বলনের ঐতিহ্যবাহী অ্যান্টিক মেটাল মাখবারাহ। ইসলামিক স্থাপত্য মোটিফে অলংকৃত।',
      price: 1550,
      discount_price: 1200,
      stock: 30,
      sku: 'MBK-BRS-VNT',
      images: JSON.stringify([
        'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800'
      ]),
      status: 'pending', // Pending moderation
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.9,
      review_count: 0
    },

    // --- VENDOR 7: Sunnah Tech & Smart Innovation (6 Sunnah-Compatible Tech Products) ---
    {
      id: 'prod-037',
      vendor_id: vendor7Id,
      category_id: 'cat-gadgets',
      title: 'iQibla স্মার্ট OLED জিকির তসবিহ রিং প্রো (USB-C Fast Charge)',
      slug: 'iqibla-oled-smart-zikr-tasbih-ring-pro',
      description: 'হালকা অ্যালুমিনিয়াম অ্যালয় বডি, ০.৪৯ ইঞ্চি OLED স্ক্রিন, ৩৩/৬৬/৯৯ জিকিরে মৃদু ভাইব্রেশন অ্যালার্ট এবং স্মার্টফোন অ্যাপে নামাজ রিমাইন্ডার সিঙ্ক।',
      price: 2950,
      discount_price: 2450,
      stock: 48,
      sku: 'SNC-TECH-RING',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/smart-zikr-ring.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 17,
      rating: 5.0,
      review_count: 92
    },
    {
      id: 'prod-038',
      vendor_id: vendor7Id,
      category_id: 'cat-gadgets',
      title: 'স্মার্ট ডিজিটাল কুরআন পেন রিডার ১৬জিবি (বাংলা তাফসির ও তিলাওয়াত)',
      slug: 'smart-digital-quran-pen-reader-16gb-bangla',
      description: 'কালার-কোডেড তাজবীদ কুরআন শরিফের আয়াতে পেন রাখলেই ১৫+ বিশ্বখ্যাত কারীর তিলাওয়াত ও বাংলা-ইংরেজি অনুবাদ শোনা যায়। শিশু ও প্রবীণদের জন্য অমূল্য উপহার।',
      price: 5200,
      discount_price: 4450,
      stock: 30,
      sku: 'SNC-TECH-PEN16',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/quran-pen-reader.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 14,
      rating: 5.0,
      review_count: 78
    },
    {
      id: 'prod-039',
      vendor_id: vendor7Id,
      category_id: 'cat-gadgets',
      title: 'সুন্নাহ প্রো AMOLED ইসলামিক স্মার্টওয়াচ (Qibla Compass & Azan Watch)',
      slug: 'sunnah-pro-amoled-islamic-smartwatch-qibla',
      description: 'ব্রাশড টাইটেনিয়াম ফিনিশ ও প্রিমিয়াম লেদার স্ট্র্যাপসহ স্মার্টওয়াচ। বিল্ট-ইন জিপিএস কিবলা নির্দেশক, ৫ ওয়াক্ত নামাজের অ্যালার্ম ও হিজরি ক্যালেন্ডার।',
      price: 6500,
      discount_price: 5490,
      stock: 22,
      sku: 'SNC-TECH-WTCH',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/islamic-smartwatch.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 16,
      rating: 4.9,
      review_count: 64
    },
    {
      id: 'prod-040',
      vendor_id: vendor7Id,
      category_id: 'cat-gadgets',
      title: 'থ্রিডি মুন লাইট টাচ ডিজিটাল কুরআন ব্লুটুথ স্পিকার ল্যাম্প',
      slug: '3d-moon-light-quran-bluetooth-speaker-lamp',
      description: 'অর্ধচন্দ্রাকৃতি কাঠের স্ট্যান্ডে থ্রিডি মুন নাইট ল্যাম্প ও সম্পূর্ণ ৩০ পারা HD কুরআন অডিও প্লেয়ার, রুকিয়াহ তিলাওয়াত এবং মোবাইল অ্যাপ কন্ট্রোল।',
      price: 3400,
      discount_price: 2850,
      stock: 38,
      sku: 'SNC-TECH-MOON',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/moon-quran-speaker.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 1,
      flash_discount_percent: 16,
      rating: 4.9,
      review_count: 53
    },
    {
      id: 'prod-041',
      vendor_id: vendor7Id,
      category_id: 'cat-gadgets',
      title: 'আল-ফজর স্মার্ট ওয়াইফাই ডিজিটাল আজান ডেস্ক ও ওয়াল ক্লক',
      slug: 'al-fajr-smart-wifi-digital-azan-desk-clock',
      description: 'জিপিএস ও ওয়াইফাই অটো সিঙ্কযুক্ত মক্কা-মদিনার আজান ঘড়ি। তাহাজ্জুদ, ইশরাক ও সেহরি-ইফতার অ্যালার্ট এবং হিজরি তারিখ প্রদর্শন।',
      price: 4300,
      discount_price: 3650,
      stock: 28,
      sku: 'SNC-TECH-CLK',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/digital-azan-clock.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 4.9,
      review_count: 41
    },
    {
      id: 'prod-042',
      vendor_id: vendor7Id,
      category_id: 'cat-gadgets',
      title: 'নূর ই-ইঙ্ক ৭.৮" ইসলামিক কুরআন ও তাফসির রিডার ট্যাবলেট (Eye-Care)',
      slug: 'noor-e-ink-islamic-quran-tafsir-reader-tablet',
      description: 'চোখের কোনো ক্লান্তি ছাড়া কাগজের মতো পঠন অভিজ্ঞতায় ১০০+ সহীহ কিতাব, তাজবীদ কুরআন ও তাফসীরে ইবনে কাসীর সমৃদ্ধ স্টাইলাস সাপোর্টেড ই-রিডার।',
      price: 14800,
      discount_price: 12900,
      stock: 15,
      sku: 'SNC-TECH-EINK',
      images: JSON.stringify([
        'http://localhost:5000/uploads/products/eink-islamic-reader.jpg'
      ]),
      status: 'approved',
      is_flash_sale: 0,
      flash_discount_percent: 0,
      rating: 5.0,
      review_count: 27
    }
  ];

  const allProducts = [...products, ...EXTRA_PRODUCTS];
  const allProductsMap = Object.fromEntries(allProducts.map((p) => [p.id, p]));

  for (const prod of allProducts) {
    const createdAt = prod.created_at || (prod.vendor_id === vendor7Id ? '2025-11-18 10:00:00' : '2023-03-10 10:00:00');
    await run(`
      INSERT INTO products (
        id, vendor_id, category_id, title, slug, description,
        price, discount_price, stock, sku, images, status,
        is_flash_sale, flash_discount_percent, rating, review_count, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      prod.id, prod.vendor_id, prod.category_id, prod.title, prod.slug, prod.description,
      prod.price, prod.discount_price, prod.stock, prod.sku, prod.images, prod.status,
      prod.is_flash_sale, prod.flash_discount_percent, prod.rating, prod.review_count, createdAt
    ]);
  }

  console.log('🛍️ Seeding Realistic Sunnah Circle Orders Across Multiple Customers...');
  const ordersData = [
    {
      id: 'ord-1001',
      order_number: 'SNC-2026-77192',
      user_id: customerId,
      customer_name: 'Tanvir Ahmed',
      customer_email: 'customer@sunnahcircle.com',
      customer_phone: '+880 1911-111111',
      shipping_address: 'House 42, Road 11, Block D, Banani',
      city: 'Dhaka',
      payment_method: 'bKash',
      payment_status: 'paid',
      order_status: 'delivered',
      subtotal: 1450,
      shipping_fee: 60,
      discount: 0,
      total: 1510,
      created_at: '2026-11-14 09:30:00',
      items: [
        {
          id: 'item-001',
          product_id: 'prod-001',
          vendor_id: vendor1Id,
          product_title: 'মদিনা শরিফের আসল ভিআইপি আজওয়া খেজুর (১ কেজি প্রিমিয়াম বক্স)',
          product_image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800',
          price: 1450,
          quantity: 1,
          commission_rate: 8.0,
          commission_amount: 116,
          vendor_earnings: 1334,
          status: 'delivered'
        }
      ]
    },
    {
      id: 'ord-1002',
      order_number: 'SNC-2026-88301',
      user_id: 'usr-cust-002',
      customer_name: 'Dr. Hassan Mahmud',
      customer_email: 'hassan@example.com',
      customer_phone: '+880 1711-223344',
      shipping_address: 'House 14, Sector 4, Uttara',
      city: 'Dhaka',
      payment_method: 'Card',
      payment_status: 'paid',
      order_status: 'delivered',
      subtotal: 5800,
      shipping_fee: 0, // Free shipping above 2000
      discount: 0,
      total: 5800,
      created_at: '2026-11-15 11:20:00',
      items: [
        {
          id: 'item-002',
          product_id: 'prod-023',
          vendor_id: vendor4Id,
          product_title: 'মদিনা প্রিন্ট উসমানী স্ক্রিপ্ট তাজবীদ কুরআনুল কারীম',
          product_image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800',
          price: 1450,
          quantity: 1,
          commission_rate: 8.0,
          commission_amount: 116,
          vendor_earnings: 1334,
          status: 'delivered'
        },
        {
          id: 'item-003',
          product_id: 'prod-024',
          vendor_id: vendor4Id,
          product_title: 'তাফসীরে ইবনে কাসীর - পূর্ণাঙ্গ ৮ খণ্ড সেট',
          product_image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
          price: 4350,
          quantity: 1,
          commission_rate: 8.0,
          commission_amount: 348,
          vendor_earnings: 4002,
          status: 'delivered'
        }
      ]
    },
    {
      id: 'ord-1003',
      order_number: 'SNC-2026-91420',
      user_id: 'usr-cust-003',
      customer_name: 'Fatima Begum',
      customer_email: 'fatima@example.com',
      customer_phone: '+880 1819-556677',
      shipping_address: 'Road 27 (Old), Dhanmondi',
      city: 'Dhaka',
      payment_method: 'Nagad',
      payment_status: 'paid',
      order_status: 'processing',
      subtotal: 3600,
      shipping_fee: 0,
      discount: 0,
      total: 3600,
      created_at: '2026-11-16 14:10:00',
      items: [
        {
          id: 'item-004',
          product_id: 'prod-005',
          vendor_id: vendor3Id,
          product_title: 'সৌদি ক্লাসিক আল-আসিল জুব্বা (Al-Aseel Saudi Style Thobe - Cream)',
          product_image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800',
          price: 3600,
          quantity: 1,
          commission_rate: 10.0,
          commission_amount: 360,
          vendor_earnings: 3240,
          status: 'processing'
        }
      ]
    },
    {
      id: 'ord-1004',
      order_number: 'SNC-2026-95514',
      user_id: 'usr-cust-004',
      customer_name: 'Ayesha Siddiqua',
      customer_email: 'ayesha@example.com',
      customer_phone: '+880 1912-334455',
      shipping_address: 'Avenue 5, Mirpur DOHS',
      city: 'Dhaka',
      payment_method: 'COD',
      payment_status: 'unpaid',
      order_status: 'pending',
      subtotal: 2170,
      shipping_fee: 0,
      discount: 0,
      total: 2170,
      created_at: '2026-11-16 18:45:00',
      items: [
        {
          id: 'item-005',
          product_id: 'prod-028',
          vendor_id: vendor5Id,
          product_title: 'তুরস্কের প্রাকৃতিক প্রিমিয়াম শুকনো ত্বীন ফল (৫০০ গ্রাম)',
          product_image: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=800',
          price: 890,
          quantity: 1,
          commission_rate: 10.0,
          commission_amount: 89,
          vendor_earnings: 801,
          status: 'pending'
        },
        {
          id: 'item-006',
          product_id: 'prod-033',
          vendor_id: vendor6Id,
          product_title: 'প্রিমিয়াম শীশম কাঠের হাত খোদাই রেহাল',
          product_image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800',
          price: 1280,
          quantity: 1,
          commission_rate: 10.0,
          commission_amount: 128,
          vendor_earnings: 1152,
          status: 'pending'
        }
      ]
    }
  ];

  const allOrdersData = [...ordersData, ...buildExtraOrders(allProductsMap)];

  for (const o of allOrdersData) {
    const timeline = JSON.stringify([
      { status: 'Order Placed', timestamp: o.created_at, note: `Order placed via ${o.payment_method}` },
      ...(o.order_status === 'processing' || o.order_status === 'delivered' ? [
        { status: 'Processing', timestamp: o.created_at, note: 'Vendor verified item inventory and packaging' }
      ] : []),
      ...(o.order_status === 'delivered' ? [
        { status: 'Delivered', timestamp: '2026-11-16 16:00:00', note: 'Package successfully received by customer.' }
      ] : [])
    ]);

    await run(`
      INSERT INTO orders (
        id, order_number, user_id, customer_name, customer_email, customer_phone,
        shipping_address, city, payment_method, payment_status, order_status,
        subtotal, shipping_fee, discount, total, tracking_timeline, created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      o.id, o.order_number, o.user_id, o.customer_name, o.customer_email, o.customer_phone,
      o.shipping_address, o.city, o.payment_method, o.payment_status, o.order_status,
      o.subtotal, o.shipping_fee, o.discount, o.total, timeline, o.created_at
    ]);

    for (const it of o.items) {
      await run(`
        INSERT INTO order_items (
          id, order_id, product_id, vendor_id, product_title, product_image,
          price, quantity, total, commission_rate, commission_amount, vendor_earnings, status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        it.id, o.id, it.product_id, it.vendor_id, it.product_title,
        it.product_image, it.price, it.quantity, it.price * it.quantity,
        it.commission_rate, it.commission_amount, it.vendor_earnings, it.status
      ]);
    }
  }

  console.log('⭐ Seeding Product Reviews...');
  const reviews = [
    {
      id: 'rev-001',
      product_id: 'prod-001',
      user_id: customerId,
      user_name: 'Tanvir Ahmed',
      rating: 5,
      comment: 'মাশাআল্লাহ! খেজুরগুলো অত্যন্ত নরম, মিষ্টি ও টাটকা। সুন্নাহ সার্কেলের প্যাকেজিং ও দ্রুততম ডেলিভারি প্রশংসনীয়।'
    },
    {
      id: 'rev-002',
      product_id: 'prod-003',
      user_id: customerId,
      user_name: 'Tanvir Ahmed',
      rating: 5,
      comment: 'দাহন আল-উদের চমৎকার সুবাস। একদম আসল ও দীর্ঘস্থায়ী। জাযাকাল্লাহু খাইরান।'
    },
    {
      id: 'rev-003',
      product_id: 'prod-023',
      user_id: 'usr-cust-002',
      user_name: 'Dr. Hassan Mahmud',
      rating: 5,
      comment: 'তাজবীদ কুরআনুল কারীমের ছাপার মান আন্তর্জাতিক মানের। সুন্দর ফন্ট এবং সহজে পাঠযোগ্য।'
    },
    {
      id: 'rev-004',
      product_id: 'prod-028',
      user_id: 'usr-cust-003',
      user_name: 'Fatima Begum',
      rating: 5,
      comment: 'ত্বীন ফলগুলো অনেক টাটকা এবং প্রাকৃতিকভাবে মিষ্টি। কোনো কৃত্রিম গন্ধ নেই।'
    }
  ];

  const extraReviewsObjects = EXTRA_REVIEWS.map(([id, product_id, user_id, user_name, rating, comment, created_at]) => ({
    id, product_id, user_id, user_name, rating, comment, created_at
  }));

  for (const r of [...reviews, ...extraReviewsObjects]) {
    await run(`
      INSERT INTO reviews (id, product_id, user_id, user_name, rating, comment, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [r.id, r.product_id, r.user_id, r.user_name, r.rating, r.comment, r.created_at || '2026-11-16 12:00:00']);
  }

  console.log('💸 Seeding Vendor Payout Requests...');
  await run(`
    INSERT INTO payouts (id, vendor_id, amount, payment_method, account_details, status, note)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `, [
    'pay-001', vendor1Id, 15000, 'bKash Merchant', '01811111111', 'paid',
    'সাপ্তাহিক খেজুর ও মধু বিক্রয়ের উত্তোলন পরিশোধ সম্পন্ন।'
  ]);

  await run(`
    INSERT INTO payouts (id, vendor_id, amount, payment_method, account_details, status, note)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `, [
    'pay-002', vendor2Id, 10000, 'Bank Transfer', 'Islami Bank Bangladesh - A/C 2050119281', 'pending',
    'আতর বিক্রয়ের উইথড্রয়াল আবেদন (অ্যাডমিন ক্লিয়ারেন্স অপেক্ষমাণ)।'
  ]);

  await run(`
    INSERT INTO payouts (id, vendor_id, amount, payment_method, account_details, status, note)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `, [
    'pay-003', vendor3Id, 25000, 'Nagad Merchant', '01833333333', 'paid',
    'পাঞ্জাবি ও জুব্বা বিক্রির সাপ্তাহিক উত্তোলন সফল।'
  ]);

  for (const [id, vendor_id, amount, payment_method, account_details, status, note] of EXTRA_PAYOUTS) {
    await run(`
      INSERT INTO payouts (id, vendor_id, amount, payment_method, account_details, status, note)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [id, vendor_id, amount, payment_method, account_details, status, note]);
  }

  console.log('🛡️ Seeding Super Admin Audit Logs...');
  const auditLogs = [
    {
      id: 'log-001',
      actor_name: 'Sunnah Circle Super Administrator',
      actor_role: 'admin',
      action: 'SYSTEM_STARTUP',
      target: 'STIX_THREAT_SHIELD',
      details: 'STIX 2.1 Threat Model and OWASP Security Shields initialized with 0 violations.',
      ip_address: '127.0.0.1'
    },
    {
      id: 'log-002',
      actor_name: 'Sunnah Circle Super Administrator',
      actor_role: 'admin',
      action: 'APPROVE_VENDOR',
      target: 'ven-004 (Maktabah Al-Bayan)',
      details: 'Vendor verified with Islamic Book Trade License and approved to list books.',
      ip_address: '103.25.120.4'
    },
    {
      id: 'log-003',
      actor_name: 'Sunnah Circle Super Administrator',
      actor_role: 'admin',
      action: 'APPROVE_VENDOR',
      target: 'ven-005 (Rawdah Herbal)',
      details: 'Herbal supplier verified for pure organic certification and approved.',
      ip_address: '103.25.120.4'
    },
    {
      id: 'log-004',
      actor_name: 'Sunnah Circle Super Administrator',
      actor_role: 'admin',
      action: 'BLOCK_CUSTOMER',
      target: 'usr-cust-005 (Rafiqul Islam)',
      details: 'Customer blocked due to repeated fraudulent fake COD cancellation attempts.',
      ip_address: '103.25.120.4'
    },
    {
      id: 'log-005',
      actor_name: 'Sunnah Circle Super Administrator',
      actor_role: 'admin',
      action: 'UPDATE_SETTINGS',
      target: 'free_shipping_threshold',
      details: 'Free shipping threshold set to ৳2,000 to encourage higher cart conversion.',
      ip_address: '103.25.120.4'
    }
  ];

  const extraAuditObjects = EXTRA_AUDIT_LOGS.map(([id, actor_name, actor_role, action, target, details, ip_address, created_at]) => ({
    id, actor_name, actor_role, action, target, details, ip_address, created_at
  }));

  for (const log of [...auditLogs, ...extraAuditObjects]) {
    await run(`
      INSERT INTO audit_logs (id, actor_name, actor_role, action, target, details, ip_address, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [log.id, log.actor_name, log.actor_role, log.action, log.target, log.details, log.ip_address, log.created_at || '2026-11-16 09:00:00']);
  }

  console.log(`✅ SUNNAH CIRCLE SEEDING COMPLETE WITH 7 VENDORS & ${allProducts.length} AUTHENTIC PRODUCTS (2022–2026 HISTORY)!`);
  console.log('--------------------------------------------------');
  console.log('Brand: Sunnah Circle (সুন্নাহ সার্কেল)');
  console.log('👑 Admin:    admin@sunnahcircle.com / Password: admin123');
  console.log('🏪 Vendor 1: madinah@sunnahcircle.com / Password: vendor123 (Madinah Dates & Foods)');
  console.log('🌸 Vendor 2: attar@sunnahcircle.com / Password: vendor123 (Al-Haramain Attar)');
  console.log('👗 Vendor 3: attire@sunnahcircle.com / Password: vendor123 (Sunnah Attire)');
  console.log('📚 Vendor 4: books@sunnahcircle.com / Password: vendor123 (Maktabah Al-Bayan - Quran & Books)');
  console.log('🌿 Vendor 5: herbal@sunnahcircle.com / Password: vendor123 (Rawdah Herbal & Sunnah Wellness)');
  console.log('🕌 Vendor 6: decor@sunnahcircle.com / Password: vendor123 (Al-Aqsa Islamic Decor & Essentials)');
  console.log('⚡ Vendor 7: tech@sunnahcircle.com / Password: vendor123 (Sunnah Tech & Smart Innovation)');
  console.log('🛒 Customer: customer@sunnahcircle.com / Password: customer123');
  console.log('--------------------------------------------------');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});

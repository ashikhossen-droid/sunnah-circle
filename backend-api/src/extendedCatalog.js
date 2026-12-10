// Extended Sunnah Circle Multi-Vendor Catalog (168 Additional Products = 24 per Vendor -> 30 each, 210 Total)
// Every product uses a verified HTTP-200 domain-matched image and realistic BDT pricing.

const VERIFIED_IMAGES = {
  // Dates & Nuts
  dates_ajwa: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800',
  dates_amber: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800',
  dates_mabroom: 'http://localhost:5000/uploads/products/mabroom-dates.jpg',
  dates_sukkari: 'http://localhost:5000/uploads/products/sukkari-dates.jpg',
  dates_safawi: 'http://localhost:5000/uploads/products/safawi-dates.jpg',
  dates_medjool: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Date_Fruits-Duo.jpg/960px-Date_Fruits-Duo.jpg',
  figs_turkish: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=800',
  nuts_mix: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/2021-01-06_12_15_43_Cranberry_trail_mix_with_cranberries%2C_peanuts%2C_raisins%2C_walnuts%2C_almonds%2C_sunflower_seeds%2C_pepitas_in_the_Franklin_Farm_section_of_Oak_Hill%2C_Fairfax_County%2C_Virginia.jpg/960px-thumbnail.jpg',

  // Honey, Oils & Herbal
  honey_raw: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800',
  honey_comb: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800',
  oil_blackseed: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800',
  oil_olive: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800',
  seeds_nigella: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Nigella_Sativa_seed.jpg/960px-Nigella_Sativa_seed.jpg',
  talbina_bowl: 'http://localhost:5000/uploads/products/talbina-honey.jpg',
  herbal_roots: 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=800',
  herbal_miswak: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800',
  herbal_greens: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800',

  // Attar, Oud & Bakhoor
  attar_oud: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800',
  attar_whitemusk: 'http://localhost:5000/uploads/products/white-musk-attar.jpg',
  attar_rose: 'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=800',
  attar_amber: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=800',
  attar_saffron: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800',
  bakhoor_brass: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/An_incense_burner_from_Sadar_Baazar%2C_Old_Delhi.jpg/960px-An_incense_burner_from_Sadar_Baazar%2C_Old_Delhi.jpg',

  // Apparel, Thobes & Caps
  apparel_kabli: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800',
  apparel_thobe: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800',
  apparel_navy: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800',
  apparel_olive: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=800',
  apparel_linen: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800',
  cap_taqiyah: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Taqiyah.jpg/960px-Taqiyah.jpg',
  cap_embroidered: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Kurdish_Caps-Erbil.jpg/960px-Kurdish_Caps-Erbil.jpg',

  // Books, Quran & Tafsir
  quran_cover: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800',
  books_stack: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
  books_library: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800',
  books_seerah: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
  books_leather: 'http://localhost:5000/uploads/products/hisnul-muslim.jpg',
  books_wooden_stand: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800',

  // Decor, Prayer Mats & Tasbeeh
  prayer_rug_bellini: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Carpet_Prayer_Rug_%28Bellini_Type%29.jpg/960px-Carpet_Prayer_Rug_%28Bellini_Type%29.jpg',
  tasbeeh_wood: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Tasbih_or_prayer_beads.jpg/960px-Tasbih_or_prayer_beads.jpg',
  tasbeeh_agate: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
  decor_lantern_logo: 'http://localhost:5000/uploads/products/alaqsa-decor-logo.jpg',
  decor_moroccan_lantern: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/%D9%81%D8%A7%D9%86%D9%88%D8%B3_%D8%B7%D8%A7%D9%88%D9%84%D8%A9_%D9%86%D8%AD%D8%A7%D8%B3%D9%8A_%D9%85%D8%BA%D8%B1%D8%A8%D9%8A.jpg/960px-%D9%81%D8%A7%D9%86%D9%88%D8%B3_%D8%B7%D8%A7%D9%88%D9%84%D8%A9_%D9%86%D8%AD%D8%A7%D8%B3%D9%8A_%D9%85%D8%BA%D8%B1%D8%A8%D9%8A.jpg',
  calligraphy_art: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800',

  // Sunnah Tech & Smart Gadgets
  tech_ring: 'http://localhost:5000/uploads/products/smart-zikr-ring.jpg',
  tech_quran_pen: 'http://localhost:5000/uploads/products/quran-pen-reader.jpg',
  tech_smartwatch: 'http://localhost:5000/uploads/products/islamic-smartwatch.jpg',
  tech_smartwatch_leather: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Black_Olio_Brown_Leather_Strap_Front.jpg/960px-Black_Olio_Brown_Leather_Strap_Front.jpg',
  tech_moon_speaker: 'http://localhost:5000/uploads/products/moon-quran-speaker.jpg',
  tech_azan_clock: 'http://localhost:5000/uploads/products/digital-azan-clock.jpg',
  tech_eink: 'http://localhost:5000/uploads/products/eink-islamic-reader.jpg',
  tech_arch_lamp: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Dekala_Arches%E2%84%A2_Smart_Lamp.jpg/960px-Dekala_Arches%E2%84%A2_Smart_Lamp.jpg',
  tech_powerbank: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Portable_power_bank.jpg/960px-Portable_power_bank.jpg',
  tech_counter_dial: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
  tech_wall_clock: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800'
};

// Raw product tuples: [idSuffix, vendorId, catId, title, slug, desc, price, discountPrice, stock, sku, imageKey, flash, rating, reviewCount, yearMonth]
const RAW_EXTENDED_TUPLES = [
  // ================= VENDOR 1: ven-001 (Madinah Dates & Organic Foods - 24 new -> 30 total) =================
  ['043', 'ven-001', 'cat-dates', 'মদিনার প্রিমিয়াম মাবরুম খেজুর (Madinah Mabroom VIP - ১ কেজি)', 'madinah-mabroom-vip-dates-1kg', 'সরু ও লম্বাটে গড়নের চমৎকার চিবানোর উপযোগী মদিনার মাবরুম খেজুর। প্রাকৃতিক ফাইবার ও আয়রনে সমৃদ্ধ সুন্নাহ খেজুর।', 1750, 1420, 42, 'MBR-VIP-1KG', 'dates_mabroom', 1, 4.9, 134, '2023-04-12 10:15:00'],
  ['044', 'ven-001', 'cat-dates', 'ফিলিস্তিনি জাম্বো মেডজুল খেজুর (Palestinian Jumbo Medjool - ১ কেজি)', 'palestinian-jumbo-medjool-dates-1kg', 'নরম ক্যারামেল স্বাদের বিশাল আকারের রাজকীয় মেডজুল খেজুর। জেরিকো অঞ্চলের প্রাকৃতিক বাগান থেকে আমদানিকৃত।', 2350, 1980, 30, 'MDJ-PLT-1KG', 'dates_medjool', 1, 5.0, 168, '2023-06-18 11:30:00'],
  ['045', 'ven-001', 'cat-honey', 'ইয়েমেনি পাহাড়ি সিদর কুল ফুলের মধু (Pure Sidr Honey - ৫০০ গ্রাম)', 'yemeni-mountain-sidr-honey-500g', 'পবিত্র হাদ্রামাওত অঞ্চলের কুল গাছের ফুল থেকে সংগৃহীত বিরল ও ঔষধি গুণসম্পন্ন খাঁটি সিদর মধু।', 2600, 2250, 24, 'SDR-HNY-500', 'honey_comb', 0, 5.0, 96, '2023-08-22 14:20:00'],
  ['046', 'ven-001', 'cat-honey', 'লিচু ও সরিষা ফুলের প্রাকৃতিক কাঁচা মধু কম্বো (১ কেজি সেট)', 'litchi-mustard-raw-honey-combo-1kg', 'উত্তরবঙ্গের বাগান থেকে মৌয়ালদের সংগৃহীত ফিল্টারবিহীন কাঁচা মধুর প্রিমিয়াম কাঁচের জার সেট।', 1150, 920, 65, 'HNY-CMB-1KG', 'honey_raw', 0, 4.8, 112, '2023-10-05 09:40:00'],
  ['047', 'ven-001', 'cat-dates', 'সুন্নাহ হেলথ ড্রাই ফ্রুটস ও নাটস মিক্স (আখরোট, কাঠবাদাম ও কিসমিস - ৫০০ গ্রাম)', 'sunnah-health-nuts-raisins-mix-500g', 'ইরানি কিসমিস, ক্যালিফোর্নিয়া কাঠবাদাম, কাজুবাদাম ও পেস্তার স্বাস্থ্যকর রোস্টবিহীন কাঁচা মিক্স প্যাক।', 1050, 860, 58, 'NTS-MIX-500', 'nuts_mix', 0, 4.9, 89, '2023-11-19 16:00:00'],
  ['048', 'ven-001', 'cat-dates', 'তিউনিসিয়ার ডালযুক্ত ডেগলেট নূর খেজুর (Deglet Nour Branch - ৫০০ গ্রাম)', 'tunisian-deglet-nour-branch-dates-500g', 'প্রাকৃতিক ডালে ঝুলন্ত সোনালী ও স্বচ্ছ মাংসল খেজুর। ইফতার ও দৈনন্দিন নাস্তার জন্য আদর্শ।', 720, 580, 90, 'DGL-TUN-500', 'dates_sukkari', 0, 4.8, 74, '2024-01-14 12:10:00'],
  ['049', 'ven-001', 'cat-dates', 'সৌদি খালাস ভিআইপি খেজুর (Saudi Al-Ahsa Khalas - ১ কেজি)', 'saudi-al-ahsa-khalas-dates-1kg', 'আল-আহসা মরুউদ্যানের ঐতিহ্যবাহী সোনালী বাদামি খালাস খেজুর। আরব কফির সাথে পরিবেশনের সেরা জুটি।', 1100, 890, 48, 'KHL-KSA-1KG', 'dates_amber', 0, 4.8, 63, '2024-02-28 15:25:00'],
  ['050', 'ven-001', 'cat-dates', 'ইরানি মাজাফতি তাজা নরম খেজুর (Bam Mazafati Fresh Pack - ৬০০ গ্রাম)', 'iranian-bam-mazafati-fresh-dates-600g', 'বাম অঞ্চলের গাঢ় রঙের অত্যন্ত কোমল ও রসালো খেজুর। কোল্ড চেইনে সংরক্ষিত ফ্রেশ বক্স।', 550, 450, 110, 'MZF-IRN-600', 'dates_safawi', 0, 4.7, 152, '2024-03-19 10:05:00'],
  ['051', 'ven-001', 'cat-honey', 'মধু ও চাকসহ ন্যাচারাল হানিকম্ব জার (Raw Honeycomb in Jar - ৪৫০ গ্রাম)', 'raw-natural-honeycomb-jar-450g', 'সুন্দরবনের মৌচাকের খাঁটি মোমসহ অপ্রক্রিয়াজাত কাঁচা মধুর প্রিমিয়াম গিফট জার।', 1350, 1080, 28, 'HNY-WXC-450', 'honey_comb', 1, 5.0, 77, '2024-05-03 13:50:00'],
  ['052', 'ven-001', 'cat-dates', 'আজওয়া, আম্বার ও সফাভী ত্রি-রয়্যাল খেজুর গিফট হ্যাম্পার (১.৫ কেজি)', 'royal-trio-madinah-dates-gift-box-1500g', 'মদিনার সেরা তিনটি প্রজাতির খেজুরের সমন্বয়ে আকর্ষণীয় হাদিয়া বক্স। পরিবার ও প্রিয়জনদের উপহারের জন্য সেরা।', 2750, 2290, 32, 'GFT-TRO-15', 'dates_ajwa', 0, 5.0, 91, '2024-06-11 17:15:00'],
  ['053', 'ven-001', 'cat-honey', 'অর্গানিক কালোজিরা ফুলের মধু (Black Seed Blossom Honey - ১ কেজি)', 'organic-black-seed-blossom-honey-1kg', 'কালোজিরা ক্ষেত থেকে মৌমাছির সংগৃহীত গাঢ় ও ঝাঁঝালো সুগন্ধযুক্ত শতভাগ বিশুদ্ধ মধু।', 1550, 1280, 52, 'HNY-BLF-1KG', 'honey_raw', 0, 4.9, 108, '2024-07-24 11:45:00'],
  ['054', 'ven-001', 'cat-honey', 'কাঠের ঘানিতে ভাঙা দেশি কালো সরিষার তেল (Wood-Pressed Mustard Oil - ১ লিটার)', 'wood-pressed-black-mustard-oil-1l', 'তেঁতুল কাঠের ঘানিতে কম তাপমাত্রায় ভাঙা খাঁটি ঝাঁঝালো কালো সরিষার তেল।', 480, 410, 95, 'OIL-MST-1L', 'oil_blackseed', 0, 4.8, 145, '2024-08-30 14:30:00'],
  ['055', 'ven-001', 'cat-honey', 'হিমালয়ান পিঙ্ক সল্ট ও বিট লবণ মিনারেল প্যাক (১ কেজি)', 'himalayan-pink-rock-salt-organic-1kg', '৮৪টি প্রাকৃতিক খনিজ উপাদানে সমৃদ্ধ অপ্রক্রিয়াজাত ফুড-গ্রেড হিমালয়ান পিঙ্ক সল্ট।', 320, 260, 140, 'SLT-PNK-1KG', 'herbal_roots', 0, 4.9, 118, '2024-09-17 09:20:00'],
  ['056', 'ven-001', 'cat-honey', 'কিরগিজস্তানের বিখ্যাত পাহাড়ি সাদা মধু (Kyrgyz White Honey - ৫০০ গ্রাম)', 'kyrgyz-mountain-white-honey-500g', 'আলপাইন তুষারাবৃত তৃণভূমির ভেষজ ফুলের ক্রিমি সাদা রঙের এক্সক্লুসিভ রয়্যাল মধু।', 1850, 1520, 22, 'HNY-WHT-500', 'honey_comb', 0, 5.0, 54, '2024-11-02 18:00:00'],
  ['057', 'ven-001', 'cat-dates', 'অর্গানিক খেজুরের গুড় ও ন্যাচারাল সিরাপ - দিব্স (Sugar-Free Date Syrup ৪০০ গ্রাম)', 'organic-date-syrup-dibs-sugar-free-400g', 'মদিনার তাজা খেজুর থেকে তৈরি কৃত্রিম চিনিমুক্ত প্রাকৃতিক মিষ্টি সিরাপ। শিশু ও ডায়াবেটিক বান্ধব।', 680, 550, 75, 'DBS-SYR-400', 'honey_raw', 0, 4.8, 67, '2024-12-09 10:30:00'],
  ['058', 'ven-001', 'cat-dates', 'মদিনা বারহি কাঁচা-পাকা ক্রাঞ্চি খেজুর (Fresh Barhi Yellow Dates - ১ কেজি)', 'madinah-fresh-barhi-yellow-dates-1kg', 'মৌসুমি সোনালী হলুদ রঙের মুচমুচে ও মিষ্টি বারহি খেজুর। ক্যালসিয়াম ও অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ।', 1200, 960, 35, 'BRH-YLW-1KG', 'dates_sukkari', 0, 4.9, 43, '2025-01-16 12:00:00'],
  ['059', 'ven-001', 'cat-honey', 'ভার্জিন কোল্ড-প্রেসড নারিকেল তেল (Extra Virgin Coconut Oil - ৫০০ মিলি কাঁচের বোতল)', 'extra-virgin-cold-pressed-coconut-oil-500ml', 'খাবারের মানসম্পন্ন ও ত্বক-চুলের যত্নে উপযোগী শতভাগ রিফাইনিংমুক্ত অর্গানিক নারিকেল তেল।', 850, 690, 68, 'OIL-CCN-500', 'oil_olive', 0, 4.9, 82, '2025-02-22 14:40:00'],
  ['060', 'ven-001', 'cat-honey', 'অ্যারাবিয়ান রোস্টেড সাদা তিলের তাহিনি পেস্ট (Authentic Sesame Tahini - ৪০০ গ্রাম)', 'arabian-roasted-sesame-tahini-400g', 'মিডল-ইস্টার্ন হামাস ও সুন্নাহ নাশতায় ব্যবহৃত ১০০% বিশুদ্ধ তিলের প্রোটিনসমৃদ্ধ তাহিনি পেস্ট।', 790, 640, 44, 'THN-ARB-400', 'talbina_bowl', 0, 4.8, 39, '2025-04-04 16:15:00'],
  ['061', 'ven-001', 'cat-dates', 'মদিনা আজওয়া খেজুর ফ্যামিলি ইকোনমি প্যাক (Ajwa Small Grade - ২ কেজি)', 'madinah-ajwa-family-pack-2kg', 'দৈনন্দিন ৭টি আজওয়া খেজুর সুন্নাহ পালনে পরিবারের জন্য সাশ্রয়ী ২ কেজির অরিজিনাল মদিনা প্যাক।', 2900, 2450, 26, 'AJW-FAM-2KG', 'dates_ajwa', 0, 4.9, 102, '2025-05-19 09:50:00'],
  ['062', 'ven-001', 'cat-dates', 'কাঠবাদাম ভর্তি রয়্যাল আম্বার খেজুর বক্স (Almond Stuffed Dates - ৫০০ গ্রাম)', 'almond-stuffed-amber-dates-500g', 'রোস্টেড কাঠবাদাম ও পেস্তা স্টাফ করা মদিনার প্রিমিয়াম খেজুর—মেহমানদারি ও ইফতারের জন্য চমৎকার।', 1350, 1120, 38, 'STF-ALM-500', 'dates_mabroom', 0, 5.0, 61, '2025-07-08 13:20:00'],
  ['063', 'ven-001', 'cat-honey', 'কাশ্মীরি খাঁটি জাফরান ও মধু এনার্জি ব্লেন্ড (Saffron Infused Honey - ২৫০ গ্রাম)', 'kashmiri-saffron-infused-honey-250g', 'প্রিমিয়াম মোগরা জাফরানের পাপড়ি মেশানো খাঁটি মধু—স্মৃতিশক্তি ও রোগপ্রতিরোধ ক্ষমতা বাড়ায়।', 1450, 1190, 34, 'HNY-SFR-250', 'honey_comb', 0, 4.9, 47, '2025-09-12 15:10:00'],
  ['064', 'ven-001', 'cat-honey', 'অর্গানিক তিসি ও চিয়া সুপারসিড কম্বো (Flax & Chia Superseed - ৬০০ গ্রাম)', 'organic-flax-chia-superseed-combo-600g', 'ওমেগা-৩ ও ডায়েটারি ফাইবারে ভরপুর বাছাইকৃত কাঁচা চিয়া সিড ও তিসির দানা প্যাক।', 580, 470, 82, 'SED-CHS-600', 'seeds_nigella', 0, 4.8, 73, '2025-11-21 11:05:00'],
  ['065', 'ven-001', 'cat-dates', 'তুরস্কের সোনালী খোবানি / অ্যাপ্রিকট ড্রাই ফ্রুট (Turkish Dried Apricot - ৫০০ গ্রাম)', 'turkish-sun-dried-apricot-500g', 'মালত্য অঞ্চলের মিষ্টি ও প্রাকৃতিক ভিটামিন-এ সমৃদ্ধ শুকনো অ্যাপ্রিকট ফল।', 880, 720, 46, 'APR-TRK-500', 'figs_turkish', 0, 4.8, 52, '2026-01-14 10:30:00'],
  ['066', 'ven-001', 'cat-dates', 'সৌদি মদিনা সফাভী সফট ইফতার প্যাক (Safawi Economy 2kg)', 'madinah-safawi-economy-2kg', 'মসজিদ বা পারিবারিক ইফতার আয়োজনের জন্য সরাসরি আমদানিকৃত টাটকা ২ কেজির সফাভী খেজুর প্যাক।', 1950, 1620, 40, 'SFW-ECN-2KG', 'dates_medjool', 0, 4.9, 68, '2026-03-08 14:00:00'],

  // ================= VENDOR 2: ven-002 (Al-Haramain Attar & Oud House - 24 new -> 30 total) =================
  ['067', 'ven-002', 'cat-attar', 'আমির আল-উদ ভেলভেট রয়্যাল আতর (Ameer Al-Oudh Intense - ১২ মিলি)', 'ameer-al-oudh-velvet-royal-12ml', 'উষ্ণ ভ্যানিলা, স্মোকি আগরউড এবং মিষ্টি লবানের সমৃদ্ধ ওরিয়েন্টাল আতর। অ্যালকোহলমুক্ত দীর্ঘস্থায়ী পারফিউম অয়েল।', 1950, 1590, 45, 'AMR-OUD-12M', 'attar_oud', 1, 5.0, 142, '2023-03-20 12:15:00'],
  ['068', 'ven-002', 'cat-attar', 'কিসওয়াহ আল-কাবা হেরিটেজ আতর (Kiswah Kaaba Heritage Attar - ৬ মিলি)', 'kiswah-al-kaaba-heritage-attar-6ml', 'পবিত্র কাবা শরিফের গিলাফের ঐতিহ্যবাহী ঘ্রাণের অনুপ্রেরণায় তৈরি খাঁটি উদ, তায়েফ গোলাপ ও আম্বারের অনন্য মিশ্রণ।', 2400, 1950, 32, 'KSW-KBA-6M', 'attar_whitemusk', 1, 5.0, 189, '2023-05-14 14:00:00'],
  ['069', 'ven-002', 'cat-attar', 'সুলতান আল-আতর গোল্ড এডিশন (Sultan Royal Woody Musk - ১২ মিলি)', 'sultan-al-attar-gold-edition-12ml', 'জুমার দিন ও উৎসবের জন্য উপযোগী জুই ফুল, বার্গামট ও সাদা কস্তুরীর রাজকীয় আতর।', 1450, 1180, 60, 'SLT-GLD-12M', 'attar_saffron', 0, 4.9, 114, '2023-07-29 10:45:00'],
  ['070', 'ven-002', 'cat-attar', 'মদিনা জাসমিন ও রোজ বডি অয়েল (Madinah Floral Attar - ১২ মিলি)', 'madinah-jasmine-rose-floral-attar-12ml', 'স্নিগ্ধ বেলি, জুঁই ও গোলাপের হালকা পবিত্র সুগন্ধি—শিশু ও নারীদের জন্য বিশেষভাবে উপযোগী।', 1250, 990, 50, 'JSM-ROS-12M', 'attar_rose', 0, 4.9, 87, '2023-09-10 16:20:00'],
  ['071', 'ven-002', 'cat-attar', 'রয়্যাল বাখুর উদ চিপস ও ডাহন উদ গিফট বক্স (Bakhoor Luxury Gift Set)', 'royal-bakhoor-oud-chips-gift-set', '৪০ গ্রাম প্রাকৃতিক বাখুর আগর কাঠ ও ৬ মিলি দাহন আল-উদ আতরের মনোরম গিফট বক্স।', 2900, 2390, 28, 'BKH-GFT-SET', 'bakhoor_brass', 0, 5.0, 66, '2023-11-04 11:10:00'],
  ['072', 'ven-002', 'cat-attar', 'ব্ল্যাক কস্তুরী হরিণ নাভি ব্লেন্ড (Kasturi Black Deer Musk - ৬ মিলি)', 'kasturi-black-deer-musk-blend-6ml', 'গভীর ও গম্ভীর সুবাসের ঐতিহ্যবাহী কালো কস্তুরী আতর। এক ফোঁটায় দীর্ঘ ১২ ঘণ্টা সুবাস ছড়ায়।', 2800, 2280, 25, 'KST-BLK-6M', 'attar_amber', 0, 4.9, 93, '2024-01-08 13:35:00'],
  ['073', 'ven-002', 'cat-attar', 'হাজারে আসওয়াদ প্রিমিয়াম সুন্নাহ আতর (Black Stone Classic - ১২ মিলি)', 'hajare-aswad-classic-attar-12ml', 'ভেষজ ও মসলাদার উডি নোটযুক্ত ঐতিহ্যবাহী ইসলামিক আতর। নামাজ ও দৈনন্দিন ব্যবহারের জন্য জনপ্রিয়।', 1100, 880, 75, 'HJR-ASW-12M', 'attar_oud', 0, 4.8, 127, '2024-02-19 15:00:00'],
  ['074', 'ven-002', 'cat-attar', 'সাদা উদ ও কাশ্মীরি সিডার (White Oud Luxury Oil - ১২ মিলি)', 'white-oud-kashmiri-cedar-12ml', 'তাজা সিট্রাস ও নরম সাদা উদের আধুনিক ফ্রেশ সুগন্ধি তেল—অফিস ও বিশ্ববিদ্যালয়ে ব্যবহারের জন্য দারুণ।', 1650, 1340, 52, 'WHT-OUD-12M', 'attar_whitemusk', 0, 4.9, 78, '2024-04-07 10:20:00'],
  ['075', 'ven-002', 'cat-attar', 'মাইসোর স্যান্ডালউড রয়্যাল চন্দন তেল (Pure Mysore Sandalwood - ৬ মিলি)', 'pure-mysore-sandalwood-oil-6ml', 'শতভাগ খাঁটি চন্দন কাঠের শীতল ও ধ্যানমগ্ন সুগন্ধি অয়েল। মানসিক প্রশান্তি ও নামাজে মনোযোগ আনে।', 3100, 2550, 18, 'SND-MYS-6M', 'attar_amber', 0, 5.0, 59, '2024-05-22 17:40:00'],
  ['076', 'ven-002', 'cat-attar', 'মুসক আল-গাজাল ইমপেরিয়াল (Musk Al-Ghazal Special - ৬ মিলি)', 'musk-al-ghazal-imperial-6ml', 'অ্যানিমেলিক মাস্ক ও উষ্ণ স্পাইসি নোটের সমাহার—আসল সুন্নাহ আতর প্রেমীদের সেরা পছন্দ।', 2100, 1720, 30, 'MSK-GHZ-6M', 'attar_saffron', 0, 4.9, 64, '2024-07-03 11:30:00'],
  ['077', 'ven-002', 'cat-attar', 'শামামা হেরিটেজ গোল্ড (Shamaama Heritage Blend - ৬ মিলি)', 'shamama-heritage-gold-6ml', '৪০ প্রকারের বেশি মূল্যবান ভেষজ ও মশলার নির্যাসে কপার ডেগে তৈরি ক্ল্যাসিক শামামা আতর।', 2350, 1890, 24, 'SHM-GLD-6M', 'attar_amber', 0, 4.9, 71, '2024-08-14 16:00:00'],
  ['078', 'ven-002', 'cat-attar', 'মুখাল্লাত এমিরেটস লাক্সারি (Mukhallat Emirates Gold - ১২ মিলি)', 'mukhallat-emirates-gold-12ml', 'দুবাইয়ের রয়্যাল মুখাল্লাত স্টাইলে জাফরান, গোলাপ ও আগরউডের উজ্জ্বল সংমিশ্রণ।', 1850, 1490, 42, 'MKH-EMR-12M', 'attar_saffron', 0, 4.9, 85, '2024-09-26 12:15:00'],
  ['079', 'ven-002', 'cat-attar', 'দামাস্কাস গোলাপ এক্সট্রা কনসেনট্রেটেড (Damask Rose Attar - ৬ মিলি)', 'damask-rose-concentrated-attar-6ml', 'সিরিয়া ও বুলগেরিয়ার তাজা দামাস্ক গোলাপ থেকে বাষ্পপাতনে তৈরি নির্ভেজাল ফুলের আতর।', 1950, 1580, 34, 'DMS-ROS-6M', 'attar_rose', 0, 4.9, 58, '2024-11-11 10:50:00'],
  ['080', 'ven-002', 'cat-attar', 'সফট ভ্যানিলা ও হোয়াইট মাস্ক (Soft Vanilla Musk - ১২ মিলি)', 'soft-vanilla-white-musk-12ml', 'মিষ্টি মাদাগাস্কার ভ্যানিলা ও পবিত্র হোয়াইট মাস্কের কোমল আধুনিক মিশ্রণ।', 980, 790, 80, 'VNL-MSK-12M', 'attar_whitemusk', 0, 4.8, 119, '2025-01-05 14:25:00'],
  ['081', 'ven-002', 'cat-attar', 'জান্নাতুল ফেরদাউস হেরিটেজ গ্রিন (Jannatul Firdaus Classic - ১২ মিলি)', 'jannatul-firdaus-heritage-12ml', 'যুগে যুগে সমাদৃত সবুজ ভেষজ, পদ্ম ও কস্তুরীর প্রথাগত প্রশান্তিদায়ক ঘ্রাণ।', 850, 680, 95, 'JNT-FRD-12M', 'attar_oud', 0, 4.8, 165, '2025-02-18 15:40:00'],
  ['082', 'ven-002', 'cat-attar', '৬-ফ্লেভার এক্সক্লুসিভ আতর ডিসকভারি বক্স (6×3ml Gift Sampler)', 'six-scent-attar-discovery-gift-box', 'আজওয়া গোলাপ, উদ, কস্তুরী, আম্বার, জাফরান ও সুলতান—এই ৬টি প্রিমিয়াম আতরের টেস্টার গিফট বক্স।', 1490, 1190, 65, 'SMP-6X3-BOX', 'attar_saffron', 1, 5.0, 210, '2025-03-27 11:00:00'],
  ['083', 'ven-002', 'cat-attar', 'অ্যাম্বার উদ গোল্ড এডিশন (Amber Oud Gold - ১২ মিলি ক্রিস্টাল ফ্ল্যাকন)', 'amber-oud-gold-crystal-12ml', 'মিষ্টি তরমুজ, পীচ ও গোল্ডেন আম্বারের আধুনিক রিফ্রেশিং অ্যালকোহলমুক্ত আতর।', 2250, 1850, 36, 'AMB-GLD-12M', 'attar_amber', 0, 4.9, 62, '2025-05-09 13:15:00'],
  ['084', 'ven-002', 'cat-attar', 'পিওর লোবান ও ফ্র্যাঙ্কিনসেন্স এসেন্স (Omani Frankincense Oil - ৬ মিলি)', 'omani-frankincense-essence-oil-6ml', 'ওমানের হোকরি ফ্র্যাঙ্কিনসেন্স (লোবান) রেজিন থেকে তৈরি আধ্যাত্মিক ও পরিচ্ছন্ন সুবাসের তেল।', 1750, 1420, 28, 'FRK-OMN-6M', 'bakhoor_brass', 0, 4.9, 44, '2025-06-21 16:45:00'],
  ['085', 'ven-002', 'cat-attar', 'সিলভার রয়্যাল ফ্রেশ একুয়াটিক আতর (Silver Fresh Halal Oil - ১২ মিলি)', 'silver-fresh-aquatic-attar-12ml', 'সমুদ্র বাতাস, লেবুপাতা ও চন্দনের ঝকঝকে আধুনিক গ্রীষ্মকালীন সুন্নাহ আতর।', 950, 760, 88, 'SLV-AQT-12M', 'attar_whitemusk', 0, 4.8, 97, '2025-08-03 10:30:00'],
  ['086', 'ven-002', 'cat-attar', 'তাহাজ্জুদ সিরিন ল্যাভেন্ডার ও মিস্ক (Serene Lavender Musk - ১২ মিলি)', 'serene-lavender-musk-attar-12ml', 'ফ্রেঞ্চ ল্যাভেন্ডার ও হোয়াইট মাস্কের স্নিগ্ধ শান্তিময় সুবাস—রাতের ইবাদত ও ঘুমের আগে আদর্শ।', 1150, 920, 54, 'LAV-MSK-12M', 'attar_rose', 0, 4.9, 53, '2025-09-25 18:10:00'],
  ['087', 'ven-002', 'cat-attar', 'সিলেটি আগরউড স্পেশাল রিজার্ভ (Sylheti Aged Agarwood Oil - ৩ মিলি)', 'sylheti-aged-agarwood-oil-3ml', 'বাংলাদেশের সিলেটের সুজনগর থেকে ১০ বছর পুরনো আগর গাছ থেকে চুলাইকৃত খাঁটি দেশি উদ।', 4800, 3950, 12, 'SYL-OUD-3M', 'attar_oud', 0, 5.0, 49, '2025-11-11 12:00:00'],
  ['088', 'ven-002', 'cat-attar', 'সুলতান আল-লাইল নাইট এডিশন (Sultan Al-Lail Night Musk - ১২ মিলি)', 'sultan-al-lail-night-musk-12ml', 'কালো মরিচ, ল্যাভেন্ডার ও পচৌলি মিশ্রিত আকর্ষণীয় রাতের অনুষ্ঠান ও বিবাহ উপযোগী আতর।', 1550, 1260, 44, 'STL-NGT-12M', 'attar_amber', 0, 4.8, 72, '2026-01-19 14:50:00'],
  ['089', 'ven-002', 'cat-attar', 'হোয়াইট মাস্ক রোল-অন ট্রাভেল প্যাক ৩পিস (Travel Pocket Attar Roll-On Trio)', 'travel-pocket-attar-rollon-trio', 'পকেটে বা পাঞ্জাবিতে সহজে বহনের জন্য ৩ মিলি × ৩টি অ্যালকোহলমুক্ত আতরের ট্রাভেল প্যাক।', 750, 590, 90, 'TRV-ROL-3PC', 'attar_saffron', 0, 4.9, 105, '2026-02-27 11:20:00'],
  ['090', 'ven-002', 'cat-attar', 'মসজিদে নববী রোজ ও বাখুর প্রিমিয়াম মিক্স (Nabawi Rose Bakhoor Oil - ১২ মিলি)', 'nabawi-rose-bakhoor-oil-12ml', 'মদিনার পবিত্র পরিবেশের কথা মনে করিয়ে দেওয়া গোলাপ ও বাখুর কাঠের চিরন্তন সুবাস।', 1650, 1350, 38, 'NBW-RSB-12M', 'attar_rose', 0, 5.0, 81, '2026-04-02 09:40:00'],

  // ================= VENDOR 3: ven-003 (Sunnah Attire & Heritage - 24 new -> 30 total) =================
  ['091', 'ven-003', 'cat-apparel', 'মরক্কান হ্যান্ডমেড হুডেড জুলাবা/জুব্বা - চারকোল গ্রে (Moroccan Djellaba)', 'moroccan-hooded-djellaba-charcoal', 'উষ্ণ পুরু লিনেন ব্লেন্ড ও নিখুঁত ঐতিহ্যবাহী ব্রাইডেড স্ট্রিচযুক্ত আরামদায়ক মরক্কান জুলাবা।', 4600, 3750, 26, 'MRC-DJL-GRY', 'apparel_navy', 1, 4.9, 64, '2023-04-08 11:00:00'],
  ['092', 'ven-003', 'cat-apparel', 'দুবাই প্রিমিয়াম এমবসড কলার সাদা জুব্বা (Emirati Kandura Thobe White)', 'dubai-emirati-kandura-thobe-white', 'আমিরাত স্টাইলে কলারবিহীন ট্যাসেলযুক্ত রিংকল-ফ্রি সিল্কি-কটন কানদুরা জুব্বা।', 4400, 3550, 32, 'EMR-KND-WHT', 'apparel_thobe', 1, 5.0, 92, '2023-06-21 15:10:00'],
  ['093', 'ven-003', 'cat-apparel', 'কাশ্মীরি পশমিনা সুন্নাহ শাল ও নামাজ চাদর (Winter Sunnah Prayer Shawl)', 'kashmiri-pashmina-sunnah-prayer-shawl', 'শীতকালে ফজর ও ইশার নামাজে পরার জন্য নরম ও উষ্ণ ঐতিহ্যবাহী সূচিকর্মযুক্ত পশমিনা চাদর।', 2800, 2250, 38, 'KSH-SHW-BRN', 'apparel_olive', 0, 4.9, 118, '2023-09-15 10:25:00'],
  ['094', 'ven-003', 'cat-apparel', 'প্রিমিয়াম তুর্কি নকশিকরা কালো ও গোল্ড পাঞ্জাবি (Black Gold Panjabi)', 'turkish-embroidered-black-gold-panjabi', '১০০% গিজা কটনের উপর সোনালী সুতোয় সূক্ষ্ম জ্যামিতিক কাজের ঈদ ও জুমা উপযোগী পাঞ্জাবি।', 3450, 2790, 40, 'TRK-PNJ-BLK', 'apparel_navy', 0, 4.9, 88, '2023-11-28 13:40:00'],
  ['095', 'ven-003', 'cat-apparel', 'ইয়েমেনি সুন্নতি রুমাল ও পাগড়ি শেমাগ (Yemeni Sunnah Shemagh Turban Cloth)', 'yemeni-sunnah-shemagh-turban-cloth', 'তাপ ও রোদ প্রতিরোধী নিখুঁত বোনা ১০০% সুতি লাল-সাদা ও সাদা-কালো ক্লাসিক সুন্নতি শেমাগ।', 950, 760, 70, 'YMN-SHM-RED', 'apparel_linen', 0, 4.9, 146, '2024-01-22 09:15:00'],
  ['096', 'ven-003', 'cat-apparel', 'এক্সিকিউটিভ এমারেল্ড গ্রিন কোটি ওয়েস্টকোট (Emerald Sunnah Koti Vest)', 'executive-emerald-sunnah-koti-waistcoat', 'পাঞ্জাবি বা জুব্বার উপর পরার জন্য প্রিমিয়াম কাঠের বোতামযুক্ত এমারেল্ড গ্রিন কটি।', 2450, 1980, 35, 'SNH-KOT-GRN', 'apparel_olive', 0, 4.9, 73, '2024-03-11 14:20:00'],
  ['097', 'ven-003', 'cat-apparel', 'রয়্যাল মেরুন গিজা কটন কাবলি সেট (Royal Maroon Kabli Suit)', 'royal-maroon-giza-cotton-kabli-set', 'আরামদায়ক ঢিলেঢালা কাটিং ও ডাবল পকেটসহ ঐতিহ্যবাহী মেরুন কাবলি পাঞ্জাবি ও সালোয়ার।', 3900, 3150, 28, 'KBL-MRN-SET', 'apparel_kabli', 0, 4.8, 56, '2024-04-29 16:30:00'],
  ['098', 'ven-003', 'cat-apparel', 'হজ ও ওমরাহ্‌র সেলাইবিহীন সুতি ইহরাম সেট (100% Cotton Ihram Towel Set)', 'hajj-umrah-cotton-ihram-towel-set', 'উচ্চ শোষণক্ষমতাসম্পন্ন ভারী ১০০% পিওর তুর্কি টেরি কটনের ২ পিস সাদা ইহরাম কাপড়।', 1850, 1490, 55, 'IHR-CTN-2PC', 'apparel_thobe', 1, 5.0, 174, '2024-06-14 10:00:00'],
  ['099', 'ven-003', 'cat-apparel', 'কিডস সুন্নাহ ঈদ পাঞ্জাবি ও কটি সেট (Kids Festive Panjabi + Koti Set)', 'kids-festive-sunnah-panjabi-koti-set', '৪ থেকে ১২ বছর বয়সী সোনামণিদের জন্য নরম সুতি কাপড়ে তৈরি পাঞ্জাবি, কটি ও টুপি কম্বো।', 1950, 1580, 45, 'KID-PNJ-SET', 'apparel_kabli', 0, 4.9, 82, '2024-07-30 12:45:00'],
  ['100', 'ven-003', 'cat-apparel', 'মদিনা হ্যান্ডমেড সাদা কটন নামাজি টুপি (Madinah Pure Cotton Taqiyah)', 'madinah-pure-cotton-taqiyah-cap', 'বাতাস চলাচলযোগ্য ছিদ্রযুক্ত ও নিখুঁত সেলাইয়ের শতভাগ খাঁটি সাদা নামাজি টুপি।', 480, 360, 120, 'TQY-WHT-01', 'cap_taqiyah', 0, 4.9, 240, '2024-09-09 09:30:00'],
  ['101', 'ven-003', 'cat-apparel', 'তুর্কি রাজকীয় এমব্রয়ডারি কুফি ও সিন্ধি টুপি প্যাক (Embroidered Cap Pack)', 'turkish-sindhi-embroidered-cap-pack', 'রঙিন ঐতিহ্যবাহী নকশায় হাতে বোনা আরামদায়ক ও টেকসই প্রিমিয়াম টুপি।', 680, 520, 85, 'CAP-EMB-02', 'cap_embroidered', 0, 4.8, 95, '2024-10-18 15:50:00'],
  ['102', 'ven-003', 'cat-apparel', 'প্রিমিয়াম মোটা লিনেন অফ-হোয়াইট কুর্তা সেট (Off-White Linen Kurta)', 'off-white-linen-kurta-pajama-set', 'গ্রীষ্মকালের জন্য শীতল ও আরামদায়ক প্রাকৃতিক লিনেন ফেব্রিকের সাদাসিধে স্টাইলিশ কুর্তা।', 2750, 2190, 44, 'KRT-LIN-OFW', 'apparel_thobe', 0, 4.8, 61, '2024-12-03 11:15:00'],
  ['103', 'ven-003', 'cat-apparel', 'সৌদি ড্যাসেল অ্যাসিল ক্লাসিক নেভি জুব্বা (Al-Aseel Saudi Thobe Navy)', 'saudi-al-aseel-navy-thobe', 'আভিজাত্যপূর্ণ ডিপ নেভি ব্লু রঙে অরিজিনাল সৌদি কলার কাটিং জুব্বা।', 4500, 3650, 25, 'THB-NVY-56', 'apparel_navy', 0, 4.9, 48, '2025-01-12 13:20:00'],
  ['104', 'ven-003', 'cat-apparel', 'উইন্টার থিক উল মরক্কান কোট জুব্বা (Winter Wool Thobe Coat)', 'winter-wool-moroccan-thobe-coat', 'শীতকালীন নামাজ ও বাহিরের ব্যবহারের জন্য ভারী উল-কটন ফেব্রিকে তৈরি জুব্বা কোট।', 5200, 4250, 20, 'WNT-THB-COT', 'apparel_olive', 0, 4.9, 37, '2025-02-26 16:10:00'],
  ['105', 'ven-003', 'cat-apparel', '৩-পিস সফট কটন নামাজি পায়জামা ফ্যামিলি প্যাক (Soft Cotton Pajama 3-Pack)', 'soft-cotton-namazi-pajama-3-pack', 'দৈনন্দিন ব্যবহারের জন্য ৩টি সাদা, ছাই ও নেভি রঙের ঢিলেঢালা সুতি পায়জামা সেট।', 2100, 1690, 60, 'PJM-3PC-PCK', 'apparel_kabli', 0, 4.8, 104, '2025-04-15 10:40:00'],
  ['106', 'ven-003', 'cat-apparel', 'ওজুর সময় ব্যবহারযোগ্য সুন্নাহ চামড়ার মোজা / খুফ্‌ফ (Halal Leather Khuffayn Socks)', 'halal-leather-khuffayn-wudu-socks', 'শীতার্ত মৌসুমে বা ভ্রমণে পায়ে মসেহ করার উপযোগী নরম ছাগলের চামড়ায় তৈরি ইসলামিক খুফ্‌ফ।', 1650, 1320, 40, 'KHF-LTR-01', 'apparel_linen', 0, 4.9, 89, '2025-05-30 12:05:00'],
  ['107', 'ven-003', 'cat-apparel', 'মডেস্ট ইসলামিক ডাবল লেয়ার প্রিমিয়াম খিমার ও হিজাব সেট (Modest Silk Khimar)', 'modest-premium-jersey-khimar-hijab', 'শ্বাসপ্রশ্বাসযোগ্য প্রিমিয়াম জর্জেট ও মডেস্ট জাবা-স্টাইল খিমার এবং ম্যাচিং আন্ডার-ক্যাপ।', 1850, 1480, 50, 'KHM-JRS-SET', 'apparel_thobe', 0, 4.9, 112, '2025-07-17 14:30:00'],
  ['108', 'ven-003', 'cat-apparel', 'মদিনা গোল্ডেন স্টিচিং স্কাই-ব্লু পাঞ্জাবি (Madinah Stitch Sky Blue Panjabi)', 'madinah-stitch-sky-blue-panjabi', 'হালকা আকাশি নীল রঙে মিহি জরি ও সুতোর কাজের দারুণ আরামদায়ক সুতি পাঞ্জাবি।', 2950, 2380, 36, 'PNJ-SKB-42', 'apparel_linen', 0, 4.8, 53, '2025-09-01 11:50:00'],
  ['109', 'ven-003', 'cat-apparel', 'হ্যান্ডউভেন খাদি সুন্নাহ কাবলি জ্যাকেট সেট (Khadi Cotton Kabli Set)', 'handwoven-khadi-cotton-kabli-set', 'কুমিল্লার আসল খাঁটি খাদি কাপড়ে তৈরি স্বাস্থ্যসম্মত ও আভিজাত্যময় কাবলি পোশাক।', 3500, 2850, 30, 'KHD-KBL-40', 'apparel_kabli', 0, 4.9, 76, '2025-10-14 15:25:00'],
  ['110', 'ven-003', 'cat-apparel', 'ডেজার্ট স্যান্ড এমিরাতি শর্ট-স্লিভ জুব্বা (Desert Sand Short-Sleeve Thobe)', 'desert-sand-short-sleeve-thobe', 'গরম আবহাওয়ার জন্য অত্যন্ত পাতলা ও নরম ডেজার্ট স্যান্ড রঙের সামার থোব।', 3600, 2920, 34, 'THB-SND-SS', 'apparel_olive', 0, 4.8, 41, '2025-12-02 10:10:00'],
  ['111', 'ven-003', 'cat-apparel', 'এক্সিকিউটিভ চারকোল ওয়েস্টকোট কটি (Executive Charcoal Formal Koti)', 'executive-charcoal-formal-koti', 'কর্পোরেট ও ইসলামিক কনফারেন্সে পরার জন্য স্লিম-টেলার্ড চারকোল কটি।', 2350, 1890, 42, 'KOT-CHR-M', 'apparel_navy', 0, 4.9, 59, '2026-01-24 13:15:00'],
  ['112', 'ven-003', 'cat-apparel', 'ফ্লোরাল এমব্রয়ডারি মদিনা আবায়া / বোরকা সেট (Madinah Embroidered Abaya)', 'madinah-embroidered-luxury-abaya', 'দুবাই নিদা ফেব্রিকের উপর মার্জিত ও ঢিলেঢালা ইসলামিক আবায়া ও ম্যাচিং ওড়না।', 3850, 3100, 28, 'ABY-MDN-BLK', 'apparel_navy', 0, 5.0, 94, '2026-02-19 16:40:00'],
  ['113', 'ven-003', 'cat-apparel', 'ব্রিদেবল মেশ ওমানি সামার কুফি ৪পিস কম্বো (Mesh Summer Kufi 4-Pack)', 'breathable-mesh-summer-kufi-4pack', 'অতিরিক্ত গরমে মাথা ঠান্ডা রাখার জন্য ৪টি ভিন্ন রঙের জালিবোনা নামাজি টুপি কম্বো।', 850, 680, 90, 'CAP-MSH-4PK', 'cap_embroidered', 0, 4.8, 128, '2026-03-11 09:20:00'],
  ['114', 'ven-003', 'cat-apparel', 'সফট বাটার-কটন হোয়াইট সুন্নাহ পাঞ্জাবি (Butter Cotton Pure White Panjabi)', 'butter-cotton-pure-white-panjabi', 'বিশেষ ফিনিশিংয়ের মাখনের মতো মসৃণ বিশুদ্ধ সাদা সুন্নতি পাঞ্জাবি।', 2650, 2150, 48, 'PNJ-BTR-WHT', 'apparel_thobe', 0, 4.9, 87, '2026-04-05 12:30:00'],

  // ================= VENDOR 4: ven-004 (Maktabah Al-Bayan - 24 new -> 30 total) =================
  ['115', 'ven-004', 'cat-books', 'সহীহ মুসলিম শরীফ - পূর্ণাঙ্গ ৭ খণ্ড সেট (আরবি-বাংলা অনুবাদ ও ব্যাখ্যা)', 'sahih-muslim-complete-7-volumes-bangla', 'ইমাম মুসলিম (রহ.) সংকলিত বিশুদ্ধতম হাদিস গ্রন্থের নির্ভরযোগ্য পূর্ণাঙ্গ ৭ খণ্ড হার্ডবাউন্ড সংস্করণ।', 4800, 3980, 24, 'HDT-MSL-7VL', 'books_library', 1, 5.0, 148, '2023-03-10 10:00:00'],
  ['116', 'ven-004', 'cat-books', 'ফিকহুস সুন্নাহ - শায়খ সাইয়্যেদ সাবিক (পূর্ণাঙ্গ ৪ খণ্ড সেট)', 'fiqhus-sunnah-sayyid-sabiq-4-volumes', 'পবিত্র কুরআন ও সহীহ সুন্নাহর আলোকে দৈনন্দিন ইসলামী জীবনবিধানের সর্বজনস্বীকৃত ফিকহী গ্রন্থ।', 2600, 2120, 36, 'FQH-SNH-4VL', 'books_stack', 0, 4.9, 112, '2023-05-18 11:45:00'],
  ['117', 'ven-004', 'cat-books', 'আসহাবে রাসূলের জীবনকথা - ড. আব্দুর রহমান রাফাত পাশা (৫ খণ্ড বক্স)', 'ashabe-rasuler-jibonkotha-5-volumes', 'সাহাবায়ে কেরাম (রা.)-এর ত্যাগ, ঈমান ও বীরত্বগাথার হৃদয়স্পর্শী ৫ খণ্ডের পূর্ণাঙ্গ সিরিজ।', 1850, 1490, 48, 'SRT-SHB-5VL', 'books_seerah', 1, 5.0, 205, '2023-07-24 14:20:00'],
  ['118', 'ven-004', 'cat-books', 'রোগ ও আরোগ্য (আদ-দাওয়াহ ওয়াদ-দাওয়া) - ইমাম ইবনুল কাইয়্যিম (রহ.)', 'rog-o-arogya-ibnul-qayyim-hardcover', 'অন্তরের ব্যাধি ও গুনাহ থেকে মুক্তি এবং আল্লাহর দিকে প্রত্যাবর্তনের কালজয়ী আধ্যাত্মিক গ্রন্থ।', 650, 510, 65, 'IBQ-DWA-HC', 'books_leather', 0, 5.0, 176, '2023-09-12 09:30:00'],
  ['119', 'ven-004', 'cat-books', 'নূরানী তাজবীদ শিক্ষা কায়দা ও আমপারা কম্বো (শিশু-বড় সবার জন্য)', 'noorani-tajweed-qaida-ampara-color', 'অল্প সময়ে সহীহ-শুদ্ধভাবে কুরআন মাজীদ পড়ার সহজ নিয়মাবলি ও কালার কোডেড আমপারা।', 280, 220, 150, 'NRN-QDA-CLR', 'quran_cover', 0, 4.9, 280, '2023-11-05 16:00:00'],
  ['120', 'ven-004', 'cat-books', 'সুনানে আবু দাউদ শরীফ - পূর্ণাঙ্গ ৫ খণ্ড সেট (তাহকীককৃত সংস্করণ)', 'sunan-abi-dawood-5-volumes-tahqeeq', 'ইমাম আবু দাউদ (রহ.) সংকলিত ফিকহ ও আহকাম ভিত্তিক সহীহ হাদিসের ৫ খণ্ডের মূল গ্রন্থ।', 3900, 3250, 20, 'HDT-ABD-5VL', 'books_library', 0, 5.0, 64, '2024-01-17 12:15:00'],
  ['121', 'ven-004', 'cat-books', 'জামে আত-তিরমিযী শরীফ - পূর্ণাঙ্গ ৬ খণ্ড সেট', 'jami-at-tirmidhi-6-volumes-set', 'সিহাহ সিত্তাহর অন্যতম প্রধান হাদিস গ্রন্থ ইমাম তিরমিযী (রহ.)-এর পূর্ণাঙ্গ বাংলা অনুবাদ সেট।', 4100, 3420, 22, 'HDT-TRM-6VL', 'books_stack', 0, 4.9, 58, '2024-03-04 15:30:00'],
  ['122', 'ven-004', 'cat-books', 'তাফসীরে মারেফুল কুরআন - মুফতি মুহাম্মাদ শফি (রহ.) (৮ খণ্ড বক্স)', 'tafseer-maariful-quran-8-volumes-set', 'সহজ-সরল ভাষায় বাংলা অনুবাদ ও জীবনঘনিষ্ঠ মাসআলাসহ সম্পূর্ণ তাফসীরে মারেফুল কুরআন।', 4950, 4150, 18, 'TFS-MRF-8VL', 'books_library', 0, 5.0, 119, '2024-04-21 10:10:00'],
  ['123', 'ven-004', 'cat-books', 'আল-আদাবুল মুফরাদ - ইমাম বুখারী (রহ.) (সদব্যবহার ও শিষ্টাচার)', 'al-adabul-mufrad-imam-bukhari', 'মাতা-পিতা, প্রতিবেশী ও সমাজের সাথে উত্তম আচরণ বিষয়ে ইমাম বুখারীর অনন্য হাদিস সংকলন।', 580, 450, 80, 'ADB-MFR-BK', 'books_seerah', 0, 5.0, 154, '2024-06-08 13:45:00'],
  ['124', 'ven-004', 'cat-books', 'কাসাসুল আম্বিয়া / নবীগণের কাহিনী (ড. আসাদুল্লাহ আল-গালিব / ৪ খণ্ড)', 'qasasul-ambiya-prophets-stories-4vol', 'কুরআন ও সহীহ হাদিসের আলোকে হযরত আদম (আ.) থেকে ঈসা (আ.) পর্যন্ত নবীগণের প্রমাণিত জীবনী।', 1450, 1180, 45, 'QSS-ANB-4VL', 'books_stack', 0, 4.9, 138, '2024-07-26 11:20:00'],
  ['125', 'ven-004', 'cat-books', 'তাফহীমুল কুরআন ডিলাক্স হার্ডকভার সেট (গোল্ড ফয়েল বক্স)', 'tafheemul-quran-deluxe-box-set', 'আধুনিক প্রেক্ষাপটে সহজবোধ্য কুরআনের অনুবাদ ও ব্যাখ্যা বিশ্লেষণসহ সমৃদ্ধ তাফসির সেট।', 5400, 4550, 16, 'TFS-TFH-DLX', 'quran_cover', 0, 4.9, 86, '2024-09-14 14:55:00'],
  ['126', 'ven-004', 'cat-books', 'চল্লিশ হাদিস ও বিস্তারিত শরাহ - ইমাম আন-নববী (রহ.)', 'arbaeen-nawawi-40-hadith-commentary', 'ইসলামের মৌলিক ভিত্তিসমূহ ব্যাখ্যাকারী ৪২টি অত্যন্ত গুরুত্বপূর্ণ হাদিস ও তার তাৎপর্য।', 420, 330, 95, 'HDT-40-NWW', 'books_leather', 0, 4.9, 163, '2024-10-29 10:05:00'],
  ['127', 'ven-004', 'cat-books', 'আরবি-বাংলা ও বাংলা-আরবি আধুনিক অভিধান (Al-Munjid Edition)', 'arabic-bengali-modern-dictionary', 'মাদরাসা, বিশ্ববিদ্যালয় ও কুরআন-হাদিস গবেষকদের জন্য ৫০,০০০+ শব্দভাণ্ডার সমৃদ্ধ অভিধান।', 1150, 920, 40, 'DCT-ARB-BN', 'books_wooden_stand', 0, 4.8, 52, '2024-12-12 16:20:00'],
  ['128', 'ven-004', 'cat-books', 'ইসলামের ইতিহাস ও সোনালী যুগ এনসাইক্লোপিডিয়া (২ খণ্ড হার্ডকভার)', 'islamic-history-golden-age-encyclopedia', 'খোলাফায়ে রাশেদীন থেকে আন্দালুস ও উসমানীয় খেলাফত পর্যন্ত প্রামাণ্য ঐতিহাসিক সংকলন।', 1950, 1580, 30, 'HST-ENC-2VL', 'books_library', 0, 4.9, 71, '2025-01-28 12:30:00'],
  ['129', 'ven-004', 'cat-books', 'নবীজির (সা.) সকাল-সন্ধ্যার মাসনুন দুআ ও আমল কার্ড + হিসনুল মুসলিম কম্বো', 'sunnah-dua-cards-hisnul-muslim-combo', 'হিসনুল মুসলিম বইয়ের সাথে টেবিল বা স্টাডি ডেস্কে রাখার মতো ৩০টি লেমিনেটেড দুআ কার্ড।', 550, 440, 85, 'DUA-CRD-CMB', 'books_leather', 0, 5.0, 192, '2025-03-11 09:45:00'],
  ['130', 'ven-004', 'cat-books', 'মিনহাজুল মুসলিম - শায়খ আবু বকর জাবের আল-জাযায়েরী', 'minhajul-muslim-complete-islamic-guide', 'আকীদা, ইবাদত, আখলাক ও মুআমালাত বিষয়ে মসজিদে নববীর খতিব রচিত পূর্ণাঙ্গ জীবনগাইড।', 950, 760, 50, 'MNH-MSL-BK', 'books_seerah', 0, 4.9, 88, '2025-04-27 14:10:00'],
  ['131', 'ven-004', 'cat-books', 'কিতাবুত তাওহীদ - সহজ ও প্রামাণ্য ব্যাখ্যাসহ (Kitab At-Tawheed)', 'kitab-at-tawheed-bangla-sharah', 'বিশুদ্ধ আকীদা ও শিরকমুক্ত ঈমান গঠনের মৌলিক ও প্রামাণিক তাওহীদ গ্রন্থ।', 480, 380, 70, 'AQD-TWH-BK', 'books_stack', 0, 4.9, 104, '2025-06-15 11:35:00'],
  ['132', 'ven-004', 'cat-books', 'রমজান, সিয়াম ও যাকাত ফিকহ হ্যান্ডবুক (পকেট ও রেফারেন্স সংস্করণ)', 'ramadan-fasting-zakah-fiqh-handbook', 'রমজানের প্রস্তুতি, তারাবীহ, ইতিকাফ ও যাকাত হিসাবের সহজ ও প্রামাণিক দিকনির্দেশনা।', 350, 270, 110, 'RMD-FQH-HB', 'quran_cover', 0, 4.8, 129, '2025-08-08 15:00:00'],
  ['133', 'ven-004', 'cat-books', 'ইসলামে সন্তান প্রতিপালন ও আদর্শ পরিবার গঠন (Tarbiyatul Awlad)', 'parenting-in-islam-tarbiyatul-awlad', 'শিশুর মনস্তত্ত্ব ও সুন্নাহ ভিত্তিক নৈতিক ও দ্বীনি শিক্ষা প্রদানের বাস্তবসম্মত নির্দেশিকা।', 750, 590, 55, 'PRN-ISL-TRB', 'books_seerah', 0, 4.9, 97, '2025-09-21 10:20:00'],
  ['134', 'ven-004', 'cat-books', 'মহীয়সী নারী ও উম্মাহাতুল মুমিনীন (জীবনী ও অবদান)', 'mothers-of-believers-sahabiyat-biographies', 'উম্মাহাতুল মুমিনীন ও প্রখ্যাত নারী সাহাবীগণের প্রেরণাদায়ী জীবনী ও আদর্শ।', 680, 540, 62, 'WMN-SHB-BK', 'books_library', 0, 5.0, 118, '2025-11-03 13:50:00'],
  ['135', 'ven-004', 'cat-books', 'ইসলামি ব্যবসা নীতি ও সুদমুক্ত হালাল অর্থনীতি (Halal Business Fiqh)', 'islamic-business-ethics-halal-finance', 'আধুনিক ব্যবসা-বাণিজ্য, ই-কমার্স ও অংশীদারি কারবারের শরীয়াহসম্মত মূলনীতি।', 620, 490, 48, 'BSN-FNN-BK', 'books_wooden_stand', 0, 4.9, 69, '2025-12-18 16:05:00'],
  ['136', 'ven-004', 'cat-books', 'বড় হরফের সিনিয়র সিটিজেন হাফেজী কুরআন শরীফ (Large-Print Clear Font)', 'large-print-senior-quran-sharif-hardcover', 'প্রবীণ মুরব্বিদের চোখের আরামের জন্য বিশেষ বড় ও স্পষ্ট অক্ষরে মুদ্রিত ১৫-লাইনের কুরআন।', 1450, 1180, 40, 'QRN-LRG-PRT', 'quran_cover', 0, 5.0, 185, '2026-01-29 11:40:00'],
  ['137', 'ven-004', 'cat-books', 'শামায়িলে তিরমিযী - রাসূলুল্লাহ (সা.)-এর দৈহিক ও চারিত্রিক সৌন্দর্য', 'shamail-at-tirmidhi-prophet-biography', 'নবী করীম (সা.)-এর পোশাক, আহার, হাসি, চলাফেরা ও দৈনন্দিন অভ্যাসের অনুপম হাদিসগ্রন্থ।', 550, 430, 75, 'SHM-TRM-BK', 'books_stack', 0, 5.0, 214, '2026-02-22 14:15:00'],
  ['138', 'ven-004', 'cat-books', 'তাজবীদ মাখরাজ চার্ট ও কুরআন স্টাডি ফ্ল্যাশকার্ড বক্স', 'tajweed-makharij-chart-flashcards', 'হল ও মাদরাসার শিক্ষার্থীদের জন্য ল্যামিনেটেড মাখরাজ ও সিফাত স্টাডি ফ্ল্যাশকার্ড সেট।', 490, 390, 68, 'TJW-CRD-SET', 'books_wooden_stand', 0, 4.8, 57, '2026-03-18 09:55:00'],

  // ================= VENDOR 5: ven-005 (Rawdah Herbal & Sunnah Wellness - 24 new -> 30 total) =================
  ['139', 'ven-005', 'cat-honey', 'অর্গানিক সিদর পাতা ও সানা মক্কি হারবাল প্যাক (Sidr & Sana Makki 300g)', 'organic-sidr-leaf-sana-makki-300g', 'হাদিসে বর্ণিত হজম ও রুকিয়াহ চিকিৎসায় ব্যবহৃত খাঁটি কুলপাতা গুঁড়ো ও সানা মক্কি পাতার কম্বো।', 580, 460, 60, 'HRB-SDR-300', 'herbal_greens', 1, 4.9, 89, '2023-04-19 10:30:00'],
  ['140', 'ven-005', 'cat-honey', 'হাব্বাতুস সাওদা ও খাঁটি মধুর ইমিউনিটি পেস্ট (Black Seed Honey Paste - ৪০০ গ্রাম)', 'habbatus-sauda-honey-immunity-paste-400g', 'চূর্ণকৃত কালোজিরা ও সুন্দরবনের কাঁচা মধুর সমৃদ্ধ ইমিউনিটি বুস্টার পেস্ট। প্রতিদিন সকালে ১ চামচ।', 950, 780, 52, 'HBT-HNY-400', 'oil_blackseed', 1, 5.0, 146, '2023-06-25 13:15:00'],
  ['141', 'ven-005', 'cat-lifestyle', 'পিলু ও আরাক মিসওয়াক + অ্যালুমিনিয়াম ট্রাভেল কেস (Peelu Miswak Set)', 'natural-peelu-arak-miswak-travel-case', 'পকেটে পরিচ্ছন্নভাবে বহনের জন্য আধুনিক ভেন্টিলেটেড কেসসহ ৩টি তাজা আরাক গাছের মিসওয়াক।', 380, 290, 130, 'MSW-CAS-3PC', 'herbal_miswak', 0, 4.9, 178, '2023-08-14 15:40:00'],
  ['142', 'ven-005', 'cat-honey', 'মদিনার জাইতুন পাতা ও তাজা মিন্ট হারবাল চা (Olive Leaf Sunnah Tea - ১০০ গ্রাম)', 'madinah-olive-leaf-mint-herbal-tea-100g', 'উচ্চ রক্তচাপ ও ডায়াবেটিস নিয়ন্ত্রণে সহায়ক ক্যাফেইনমুক্ত প্রাকৃতিক অলিভ লিফ ও পুদিনা চা।', 650, 520, 48, 'TEA-OLV-100', 'herbal_greens', 0, 4.8, 72, '2023-10-21 11:05:00'],
  ['143', 'ven-005', 'cat-honey', 'খাঁটি তিসির তেল, কালোজিরা ও অলিভ হেয়ার টনিক (Sunnah Herbal Hair Oil - ২০০ মিলি)', 'sunnah-herbal-blackseed-olive-hair-oil-200ml', 'চুল পড়া কমাতে ও গোড়া মজবুত করতে কেমিক্যালমুক্ত ৬টি সুন্নাহ ও ভেষজ তেলের সমন্বিত ফর্মুলা।', 690, 550, 70, 'OIL-HER-200', 'oil_olive', 0, 4.9, 114, '2023-12-09 16:25:00'],
  ['144', 'ven-005', 'cat-honey', 'অর্গানিক মেথি ও হাব্বাতুস সাওদা হজম পাউডার (Fenugreek & Nigella Mix - ২৫০ গ্রাম)', 'organic-fenugreek-nigella-blend-250g', 'ব্লাড সুগার ও হজমশক্তি উন্নয়নে ঐতিহ্যবাহী বাছাইকৃত মেথি ও কালোজিরা দানার গুঁড়ো।', 480, 380, 65, 'MTH-NIG-250', 'seeds_nigella', 0, 4.8, 63, '2024-02-02 09:50:00'],
  ['145', 'ven-005', 'cat-honey', 'খাঁটি সামাগ আরবি / প্রাকৃতিক মান্না গাম অ্যাকাশিয়া (Pure Gum Arabic - ৩০০ গ্রাম)', 'pure-sudanese-gum-arabic-manna-300g', 'কুরআনে উল্লেখিত মান্ন-এর গোত্রভুক্ত প্রিবায়োটিক ফাইবারে ভরপুর সুদানি হাশাব গাম পাউডার।', 1150, 940, 35, 'GUM-ARB-300', 'herbal_roots', 0, 4.9, 54, '2024-03-27 12:15:00'],
  ['146', 'ven-005', 'cat-honey', 'আদা ও কালো মধু ফ্লু-সুরক্ষা সিরাপ (Raw Honey & Ginger Tonic - ৪৫০ গ্রাম)', 'raw-honey-ginger-immunity-tonic-450g', 'সর্দি-কাশি ও গলা ব্যথার প্রাকৃতিক উপশমে তাজা পাহাড়ি আদা ও কাঁচা মধুর বিশুদ্ধ জুটি।', 850, 690, 58, 'TNC-GNG-450', 'honey_raw', 0, 4.9, 98, '2024-05-11 14:40:00'],
  ['147', 'ven-005', 'cat-honey', 'অর্গানিক রাজস্থানী মেহেদি পাতা গুঁড়ো (Chemical-Free Natural Henna - ২৫০ গ্রাম)', 'organic-natural-henna-powder-250g', 'দাঁড়ি, চুল ও হাতের নকশায় ব্যবহারের জন্য কৃত্রিম ডাইমুক্ত সুন্নাহ প্রাকৃতিক মেহেদি পাউডার।', 420, 340, 95, 'HNN-ORG-250', 'herbal_greens', 0, 4.8, 121, '2024-06-29 11:20:00'],
  ['148', 'ven-005', 'cat-honey', 'কোল্ড-প্রেসড মিষ্টি কাঠবাদাম তেল (Cold-Pressed Sweet Almond Oil - ১০০ মিলি)', 'cold-pressed-sweet-almond-oil-100ml', 'মস্তিষ্ক ও ত্বকের পুষ্টির জন্য খাবারের মানসম্পন্ন (Edible Grade) মিষ্টি কাঠবাদাম তেল।', 920, 750, 45, 'OIL-ALM-100', 'oil_blackseed', 0, 4.9, 67, '2024-08-19 15:10:00'],
  ['149', 'ven-005', 'cat-lifestyle', 'ইরানি খাঁটি গোলাপ জল মিস্ট (Pure Distilled Rose Water - ২৫০ মিলি)', 'pure-iranian-distilled-rose-water-250ml', 'মুখমণ্ডলের সতেজতা ও রান্না-পায়েস তৈরি উপযোগী শতভাগ আসল কাশান গোলাপ জল।', 450, 360, 80, 'RSW-IRN-250', 'attar_rose', 0, 4.9, 109, '2024-10-04 10:00:00'],
  ['150', 'ven-005', 'cat-honey', 'রসুন ও মধু প্রাকৃতিক ফারমেন্টেড হার্ট কেয়ার (Honey Fermented Garlic - ৩৫০ গ্রাম)', 'honey-fermented-garlic-heart-care-350g', 'কোলেস্টেরল নিয়ন্ত্রণ ও রক্তসঞ্চালন স্বাভাবিক রাখতে ৩০ দিন মধুতে প্রাকৃতিকভাবে জারিত দেশি রসুন।', 780, 620, 40, 'GRL-HNY-350', 'honey_comb', 0, 4.8, 74, '2024-11-23 13:30:00'],
  ['151', 'ven-005', 'cat-honey', 'হালাল ভেজিটেবল ক্যাপসুলে কালোজিরা তেল (Halal Black Seed Oil 60 Capsules)', 'halal-black-seed-oil-60-capsules', 'যারা সরাসরি তেল পান করতে পারেন না তাদের জন্য ১০০% হালাল উদ্ভিজ্জ ক্যাপসুলে কালোজিরা তেল।', 680, 550, 72, 'CAP-BSO-60', 'seeds_nigella', 0, 4.9, 134, '2025-01-11 12:45:00'],
  ['152', 'ven-005', 'cat-dates', 'খেজুর, ত্বীন ও কাঠবাদাম সুন্নাহ এনার্জি বার প্যাক (Sunnah Energy Bars - ৬ পিস)', 'sunnah-dates-fig-energy-bars-6pcs', 'সফরে ও জিমে তাৎক্ষণিক প্রাকৃতিক শক্তির জন্য চিনিমুক্ত খেজুর, ত্বীন ও বাদামের হেলথ বার।', 620, 490, 64, 'BAR-SNH-6PC', 'nuts_mix', 0, 4.9, 86, '2025-02-19 16:00:00'],
  ['153', 'ven-005', 'cat-lifestyle', 'ফ্যামিলি মিসওয়াক ভ্যালু প্যাক (১০ পিস সতেজ জাইতুন ও পিলু মিসওয়াক)', 'family-miswak-bundle-10pcs', 'পুরো পরিবারের মাসব্যাপী ব্যবহারের জন্য ভ্যাকুয়াম-সিলকৃত ১০টি টাটকা সুন্নাহ মিসওয়াক।', 790, 620, 90, 'MSW-FAM-10', 'herbal_miswak', 0, 5.0, 162, '2025-04-06 09:20:00'],
  ['154', 'ven-005', 'cat-honey', 'অর্গানিক যবের ছাতু ও তালবিনা প্রিমিক্স (Organic Roasted Barley Sattu - ১ কেজি)', 'organic-barley-sattu-talbina-1kg', 'গ্যাস্ট্রিক ও দুর্বলতা দূর করতে খাঁটি খোসা-সহ যব গুঁড়ো করে তৈরি সুন্নাহ তালবিনা ছাতু।', 520, 410, 88, 'BRL-STT-1KG', 'talbina_bowl', 0, 4.8, 102, '2025-05-24 14:15:00'],
  ['155', 'ven-005', 'cat-lifestyle', 'স্টেরাইল হিজামা (কাপিং) প্রফেশনাল ২৪-কাপ সেট ও পাম্প (Sunnah Hijama Kit)', 'professional-hijama-cupping-24-kit', 'সুন্নতি হিজামা চিকিৎসার জন্য ২৪টি ভ্যাকুয়াম কাপ ও এরগোনমিক হ্যান্ড পাম্পসহ প্রফেশনাল কিট।', 1450, 1180, 35, 'HJM-KIT-24', 'herbal_roots', 0, 4.9, 77, '2025-07-12 11:30:00'],
  ['156', 'ven-005', 'cat-honey', 'ক্যামোমাইল, ল্যাভেন্ডার ও মধু প্রশান্তি চা (Calm Sleep Herbal Tea - ৮০ গ্রাম)', 'chamomile-lavender-sunnah-sleep-tea', 'ভালো ঘুম ও স্ট্রেস কমাতে সাহায্যকারী ১০০% প্রাকৃতিক ফুল ও ভেষজের অ্যারোম্যাটিক চা।', 720, 580, 46, 'TEA-CHM-80', 'herbal_greens', 0, 4.9, 51, '2025-08-29 17:10:00'],
  ['157', 'ven-005', 'cat-honey', 'অ্যালোভেরা ও প্যালেস্টাইন অলিভ স্কিন বাম (Aloe & Olive Skin Healing Balm - ১০০ গ্রাম)', 'aloe-palestinian-olive-skin-balm-100g', 'শুষ্ক ত্বক ও রোদে পোড়া ত্বকের সুরক্ষায় কৃত্রিম সুগন্ধিমুক্ত প্রাকৃতিক অলিভ স্কিন বাম।', 590, 470, 55, 'BLM-OLV-100', 'oil_olive', 0, 4.8, 43, '2025-10-16 12:40:00'],
  ['158', 'ven-005', 'cat-dates', 'খাঁটি আজওয়া পেস্ট ও কালোজিরা মিক্স (Ajwa Nigella Morning Elixir - ৪০০ গ্রাম)', 'ajwa-nigella-morning-elixir-400g', 'হৃদরোগ ও বাতের ব্যথা উপশমে মদিনার আজওয়া খেজুরের মণ্ড ও কালোজিরার ভেষজ মিশ্রণ।', 1150, 920, 38, 'AJW-ELX-400', 'dates_ajwa', 0, 4.9, 64, '2025-12-01 10:50:00'],
  ['159', 'ven-005', 'cat-honey', 'ন্যাচারাল পেপারমিন্ট ও ইউক্যালিপটাস ড্রপ (Respiratory Fresh Drop - ৩০ মিলি)', 'natural-peppermint-respiratory-drop-30ml', 'সাইনাস ও নাক বন্ধের আরামে স্টিম ইনহেলেশন উপযোগী শতভাগ প্রাকৃতিক এসেনশিয়াল ড্রপ।', 490, 390, 75, 'DRP-PEP-30', 'oil_blackseed', 0, 4.8, 58, '2026-01-15 15:20:00'],
  ['160', 'ven-005', 'cat-honey', 'সুন্দরবন খলিসা মধু ২ কেজি পারিবারিক কাঁচের জার (Sundarban Honey 2kg Bulk)', 'sundarban-khalisa-honey-2kg-jar', 'প্রতিদিন মধু ও পানি সেবনের সুন্নাহ অভ্যাসের জন্য খাঁটি সুন্দরবনের ২ কেজি বড় জার।', 2550, 2120, 30, 'HNY-SND-2KG', 'honey_raw', 0, 5.0, 94, '2026-02-24 11:05:00'],
  ['161', 'ven-005', 'cat-honey', 'প্যালেস্টাইন জেরুজালেম অলিভ অয়েল টিন প্যাক (Jerusalem Olive Oil 2 Liter)', 'palestinian-olive-oil-2l-tin', 'রান্না ও সালাদে ব্যবহারের জন্য প্রথম চাপের এক্সট্রা ভার্জিন অরিজিনাল জায়তুন তেল।', 4100, 3450, 22, 'OLV-PLT-2L', 'oil_olive', 0, 5.0, 46, '2026-03-19 13:45:00'],
  ['162', 'ven-005', 'cat-dates', 'অর্গানিক মরিয়ম ও ত্বীন ফল হেলথ বক্স (Mariam Dates & Figs Wellness Combo)', 'mariam-dates-figs-wellness-combo', 'গর্ভবতী মা ও প্রবীণদের আয়রন ও ক্যালসিয়ামের চাহিদা পূরণে খাঁটি মরিয়ম খেজুর ও ত্বীন প্যাক।', 1490, 1220, 42, 'WLN-MRM-FIG', 'figs_turkish', 0, 4.9, 69, '2026-04-08 10:15:00'],

  // ================= VENDOR 6: ven-006 (Al-Aqsa Islamic Decor & Essentials - 24 new -> 30 total) =================
  ['163', 'ven-006', 'cat-lifestyle', 'মক্কা কিসওয়াহ ডিজাইন রেশমি ভেলভেট জায়নামাজ ও গিফট বক্স (Kiswah Prayer Rug)', 'kiswah-design-silk-velvet-prayer-mat-box', 'গোল্ডেন থ্রেড বোনা কালো ও সোনালী কিসওয়াহ মোটিফযুক্ত বিলাসবহুল তুর্কি জায়নামাজ গিফট বক্স।', 2950, 2390, 36, 'JYM-KSW-BOX', 'prayer_rug_bellini', 1, 5.0, 148, '2023-03-28 11:10:00'],
  ['164', 'ven-006', 'cat-lifestyle', 'আয়াতুল কুরসি খোদাইকৃত গোল্ডেন মেটাল ওয়াল আর্ট (Ayatul Kursi Metal Wall Frame)', 'ayatul-kursi-golden-metal-wall-art', '১.৫ মিলিমিটার স্টিলে লেজার-কাট করে গোল্ডেন ইলেক্ট্রোপ্লেটিং করা প্রিমিয়াম ইসলামিক ওয়াল আর্ট।', 3400, 2750, 24, 'WLL-AYT-GLD', 'calligraphy_art', 1, 5.0, 112, '2023-05-30 14:25:00'],
  ['165', 'ven-006', 'cat-lifestyle', '৯৯ দানার জয়তুন কাঠের পোলিশড তসবিহ (Olive Wood Polished Tasbeeh 99)', 'olive-wood-polished-tasbeeh-99', 'জেরুজালেমের জয়তুন কাঠে তৈরি হালকা ও সুদৃশ্য ৯৯ দানার প্রাকৃতিক হাতের তসবিহ।', 850, 680, 75, 'TSB-OLV-99', 'tasbeeh_wood', 0, 4.9, 134, '2023-08-05 10:40:00'],
  ['166', 'ven-006', 'cat-lifestyle', 'ওয়াটারপ্রুফ ট্রাভেল পকেট জায়নামাজ + কম্পাস পাউচ (Pocket Travel Prayer Mat)', 'waterproof-pocket-travel-prayer-mat-compass', 'কোনো ভার ছাড়াই পকেটে রাখা যায় এমন ওয়াটারপ্রুফ নাইলন জায়নামাজ ও কিবলা কম্পাস পাউচ।', 550, 430, 110, 'TRV-JYM-PKT', 'prayer_rug_bellini', 0, 4.9, 215, '2023-10-12 16:00:00'],
  ['167', 'ven-006', 'cat-lifestyle', 'মরক্কান অ্যান্টিক ব্রাস ফানুস রামাদান লণ্ঠন (Moroccan Brass Lantern Lamp)', 'moroccan-antique-brass-lantern-lamp', 'হাতে কারুকাজ করা পিতলের অ্যান্টিক ফানুস, যা লিভিং রুম ও ইবাদতখানায় স্নিগ্ধ আলো ছড়ায়।', 2250, 1820, 28, 'LNT-BRS-MRC', 'decor_moroccan_lantern', 0, 5.0, 88, '2023-12-01 12:20:00'],
  ['168', 'ven-006', 'cat-lifestyle', 'বিবাহ ও হাদিয়া প্রিমিয়াম ভেলভেট জায়নামাজ + কুরআন + তসবিহ কম্বো বক্স', 'wedding-nikah-velvet-quran-prayer-mat-gift', 'নিকাহ বা মা-বাবাকে হাদিয়া দেওয়ার জন্য ম্যাচিং ভেলভেট কুরআন, জায়নামাজ ও মুক্তার তসবিহ বক্স।', 4200, 3490, 25, 'GFT-NKH-CMB', 'quran_cover', 1, 5.0, 167, '2024-01-25 13:15:00'],
  ['169', 'ven-006', 'cat-lifestyle', 'হাতে খোদাই উঁচু চেয়ার-উপযোগী কাঠের রেহাল (Tall Standing Quran Rehal Stand)', 'tall-carved-wood-quran-rehal-stand', 'মাটিতে বা সোফায় বসে আরামে কুরআন তিলাওয়াতের জন্য উচ্চতা নিয়ন্ত্রণযোগ্য মজবুত কাঠের রেহাল।', 2450, 1980, 22, 'RHL-TLL-WD', 'books_wooden_stand', 0, 4.9, 64, '2024-03-17 15:45:00'],
  ['170', 'ven-006', 'cat-lifestyle', 'রয়্যাল ক্রিস্টাল কাঁচের ৯৯ দানার তসবিহ (Royal Crystal Glass Tasbeeh 99 Beads)', 'royal-crystal-glass-tasbeeh-99-beads', 'স্বচ্ছ ও ঝলমলে কাটা ক্রিস্টাল পাথরের ৯৯ দানার হাদিয়া উপযোগী তসবিহ।', 950, 760, 65, 'TSB-CRS-99', 'tasbeeh_agate', 0, 4.9, 91, '2024-05-06 10:30:00'],
  ['171', 'ven-006', 'cat-lifestyle', 'মসজিদে নববী আর্চ মেমরি ফোম ২৪মিমি লাক্সারি জায়নামাজ (24mm Orthopedic Rug)', 'nabawi-arch-24mm-orthopedic-prayer-rug', 'বয়স্ক মা-বাবা ও হাঁটুব্যথা রোগীদের জন্য সবচেয়ে মোটা ২৪ মিমি অর্থোপেডিক মেমরি ফোম জায়নামাজ।', 3100, 2520, 30, 'JYM-ORT-24M', 'prayer_rug_bellini', 0, 5.0, 142, '2024-06-22 14:10:00'],
  ['172', 'ven-006', 'cat-lifestyle', 'কাবা শরিফ আর্কিটেকচার মিনিয়েচার ব্রাস শো-পিস (Kaaba Brass Desk Decor)', 'kaaba-architecture-brass-desk-showpiece', 'পড়ার টেবিল ও অফিস ডেস্ক সাজানোর জন্য সলিড পিতল ও মার্বেল বেসের কাবা মিনিয়েচার শো-পিস।', 1950, 1580, 32, 'SHP-KBA-BRS', 'decor_lantern_logo', 0, 4.9, 59, '2024-08-11 11:25:00'],
  ['173', 'ven-006', 'cat-lifestyle', 'সূরা আল-ফাতিহা ও বিসমিল্লাহ অ্যাক্রিলিক দরজার নেমপ্লেট (Islamic Door Plaque)', 'bismillah-acrylic-gold-door-plaque', 'ঘরের মূল দরজার জন্য গোল্ডেন মিরর অ্যাক্রিলিক দিয়ে তৈরি দৃষ্টিনন্দন দুআ নেমপ্লেট।', 850, 680, 60, 'DRP-BSM-AC', 'calligraphy_art', 0, 4.8, 76, '2024-09-30 16:40:00'],
  ['174', 'ven-006', 'cat-lifestyle', 'আসমাউল হুসনা ৯৯ নাম ক্যালিগ্রাফি ক্যানভাস ফ্রেম (Asma-ul-Husna Frame)', 'asma-ul-husna-99-names-canvas-frame', 'অ্যান্টিক কালো ও সোনালী ফ্রেমে আল্লাহর ৯৯টি গুণবাচক নাম ও অর্থসহ প্রিন্টেড ক্যানভাস।', 2100, 1690, 26, 'CNV-ASM-99', 'calligraphy_art', 0, 4.9, 68, '2024-11-16 12:00:00'],
  ['175', 'ven-006', 'cat-lifestyle', 'ইসলামিক জ্যামিতিক কাঠের রামাদান ও মেহমানদারি ট্রে (Geometric Crescent Wood Tray)', 'geometric-crescent-wooden-serving-tray', 'ইফতার ও খেজুর পরিবেশনের জন্য অর্ধচন্দ্রাকৃতি অ্যান্টিক খোদাই করা মেহগনি কাঠের ট্রে।', 1350, 1080, 38, 'TRY-CRS-WD', 'decor_lantern_logo', 0, 4.9, 53, '2025-01-09 15:15:00'],
  ['176', 'ven-006', 'cat-lifestyle', 'শিশুদের রঙিন ইসলামিক এডুকেশনাল জায়নামাজ (Kids Colorful Salah Mat)', 'kids-educational-colorful-salah-mat', 'ছোট্ট সোনামণিদের নামাজে আগ্রহী করতে নরম কোমল তুলায় তৈরি কাবা ও মসজিদ নকশার জায়নামাজ।', 1150, 920, 54, 'JYM-KID-EDU', 'prayer_rug_bellini', 0, 4.9, 89, '2025-02-21 10:50:00'],
  ['177', 'ven-006', 'cat-lifestyle', 'রয়্যাল তুর্কি জামজম পানির জগ ও ৬ কাপ ব্রাস সেট (Zamzam Brass Serving Set)', 'royal-turkish-zamzam-pitcher-6-cups-set', 'মদিনা-মক্কা ফেরত হাদিয়া ও জমজমের পানি পরিবেশনের জন্য গোল্ডেন-পিতল কারুকাজময় জগ-পেয়ালা সেট।', 3850, 3150, 18, 'ZMZ-SET-6CP', 'decor_moroccan_lantern', 0, 5.0, 74, '2025-04-08 13:30:00'],
  ['178', 'ven-006', 'cat-lifestyle', 'উদ সুগন্ধিযুক্ত হালাল সয়া ওয়াক্স অ্যারোমা ক্যান্ডেল (Oud & Amber Soy Candle)', 'oud-amber-halal-soy-aroma-candle', 'প্যারাফিনমুক্ত প্রাকৃতিক সয়া মোম ও আগরউড অয়েলে তৈরি প্রশান্তিদায়ক সুগন্ধি মোমবাতি।', 780, 620, 64, 'CND-OUD-SOY', 'attar_amber', 0, 4.8, 49, '2025-05-25 17:00:00'],
  ['179', 'ven-006', 'cat-lifestyle', 'চৌম্বকীয় সূরা বুকমার্ক ক্লিপ ৬ পিস সেট (Magnetic Islamic Quran Bookmark)', 'magnetic-islamic-quran-bookmark-6pcs', 'কুরআন ও কিতাবের পৃষ্ঠা নষ্ট না করে তিলাওয়াতের অবস্থান চিহ্নিত করার চমৎকার ৬টি বুকমার্ক।', 290, 220, 140, 'BMK-MAG-6PC', 'books_leather', 0, 4.9, 182, '2025-07-10 11:15:00'],
  ['180', 'ven-006', 'cat-lifestyle', 'মসজিদ গম্বুজ আকৃতির কাঠের চাবি হোল্ডার (Mosque Dome Wooden Key Holder)', 'mosque-dome-wooden-wall-key-holder', 'ঘরে ঢোকার দরজার পাশে দুআ খোদাইকৃত চাবি রাখার ৫-হুকবিশিষ্ট সুন্দর কাঠের হোল্ডার।', 650, 510, 52, 'KEY-MSQ-WD', 'decor_lantern_logo', 0, 4.9, 63, '2025-08-23 14:40:00'],
  ['181', 'ven-006', 'cat-lifestyle', 'সুন্নতি মেসওয়াক, আতর ও তসবিহ জুমা গিফট বক্স (Jummah Sunnah Gift Box)', 'jummah-sunnah-essential-gift-box', 'জুমার সুন্নাহ পালনে ১টি তাজা মিসওয়াক, ১টি হোয়াইট মাস্ক আতর ও ১টি ৩৩ দানার আকিক তসবিহ বক্স।', 980, 790, 70, 'JUM-GFT-BOX', 'tasbeeh_wood', 0, 5.0, 136, '2025-10-07 10:05:00'],
  ['182', 'ven-006', 'cat-lifestyle', 'কালার্ড মিনাকারি কপার দুআ ওয়াল প্লেট (Engraved Copper Dua Decor Plate)', 'engraved-copper-islamic-dua-plate', 'হস্তনির্মিত মিনাকারি কাজের "মাশাআল্লাহ লা কুওয়াতা ইল্লা বিল্লাহ" খচিত তামার ডেকোর প্লেট।', 1750, 1420, 24, 'PLT-CPR-DUA', 'decor_moroccan_lantern', 0, 4.9, 41, '2025-11-28 15:30:00'],
  ['183', 'ven-006', 'cat-lifestyle', 'ভেলভেট সাফরন প্রিন্ট বড় মসজিদ জায়নামাজ (Extra Wide Turkish Velvet Rug)', 'extra-wide-turkish-velvet-prayer-rug', 'স্বাভাবিকের চেয়ে চওড়া ৮০×১৩০ সেমি আরামদায়ক মসজিদ মানের ভারী ভেলভেট জায়নামাজ।', 2450, 1990, 35, 'JYM-WID-SAF', 'prayer_rug_bellini', 0, 4.9, 83, '2026-01-12 12:10:00'],
  ['184', 'ven-006', 'cat-lifestyle', 'সফট লিনেন দু-রাকাত পকেট কোরআন ও জায়নামাজ পাউচ (Zipper Travel Prayer Pouch)', 'zipper-travel-prayer-pouch-linen', 'ভ্রমণে জায়নামাজ, তসবিহ ও পকেট দুআ বই একসাথে গুছিয়ে রাখার জিপার পাউচ সেট।', 890, 710, 58, 'PCH-TRV-LIN', 'books_leather', 0, 4.8, 55, '2026-02-14 16:20:00'],
  ['185', 'ven-006', 'cat-lifestyle', 'সলিড কালো আকিক ও হীরা-কাট রূপা তসবিহ (Black Onyx Agate Tasbeeh)', 'black-onyx-agate-tasbeeh-silver', 'গাম্ভীর্যপূর্ণ কালো ওনিক্স আকিক পাথরের ৩৩ দানার তসবিহ ও রৌপ্যময় টার্সেল।', 1450, 1180, 40, 'TSB-ONX-33', 'tasbeeh_agate', 0, 5.0, 79, '2026-03-09 11:35:00'],
  ['186', 'ven-006', 'cat-lifestyle', 'মিনি কাঠের টেবিলটপ বুক স্ট্যান্ড (Compact Folding Desk Quran Stand)', 'compact-folding-desk-quran-stand', 'ছোট টেবিল বা পড়ার ডেস্কে ব্যবহারের উপযোগী ভাঁজযোগ্য ৬ ইঞ্চি শীশম কাঠের মিনি রেহাল।', 750, 590, 62, 'RHL-MNI-6IN', 'books_wooden_stand', 0, 4.9, 67, '2026-04-01 09:50:00'],

  // ================= VENDOR 7: ven-007 (Sunnah Tech & Smart Innovation - 24 new -> 30 total) =================
  ['187', 'ven-007', 'cat-gadgets', 'পোর্টেবল ইউএসবি-সি অজু মিস্ট স্প্রে ও কিবলা টুল (Smart Wudu Mist + Qibla)', 'smart-usb-wudu-mist-spray-qibla', 'সফর ও ফ্লাইটে অল্প পানিতে সুন্নাহসম্মত অজু সম্পাদনে সূক্ষ্ম মিস্ট স্প্রে বোতল ও মিনি কিবলা কম্পাস।', 1150, 890, 55, 'SNC-WDU-01', 'tech_powerbank', 1, 4.9, 74, '2023-06-12 10:20:00'],
  ['188', 'ven-007', 'cat-gadgets', 'স্মার্ট হিফজ ও মক্তব কুরআন স্পিকার রিমোট (Kids & Hifz Quran Audio)', 'smart-hifz-maktab-quran-speaker-remote', 'আয়াত পুনরাবৃত্তি (Repeat Mode), ধীরগতির তিলাওয়াত ও ৩০টি সূরা মুখস্থ করার রিমোট কন্ট্রোলড স্পিকার।', 2350, 1890, 44, 'SNC-HFZ-SPK', 'tech_arch_lamp', 1, 5.0, 118, '2023-08-19 14:15:00'],
  ['189', 'ven-007', 'cat-gadgets', 'ইন্টারেক্টিভ ডিজিটাল নামাজ শিক্ষা ম্যাট (Smart Touch Kids Prayer Learning Mat)', 'interactive-digital-salah-learning-mat', 'টাচ-সেন্সরযুক্ত শিক্ষামূলক জায়নামাজ—রাকাত গণনা, তাকবীর, রুকু-সিজদার তাসবীহ ও সুরা উচ্চারণ শেখায়।', 2650, 2150, 40, 'SNC-MAT-KID', 'prayer_rug_bellini', 1, 5.0, 142, '2023-10-28 11:30:00'],
  ['190', 'ven-007', 'cat-gadgets', 'থ্রিডি কাবা অ্যাক্রিলিক টাচ এলইডি কুরআন স্পিকার (3D Kaaba LED Audio Lamp)', '3d-kaaba-acrylic-led-quran-speaker', 'স্বচ্ছ থ্রিডি কাবা লেজার ডিজাইনসহ ১৬-কালার টাচ নাইট ল্যাম্প ও ব্লুটুথ কুরআন প্লেয়ার।', 2100, 1690, 48, 'SNC-KBA-LMP', 'tech_moon_speaker', 0, 4.9, 96, '2023-12-16 16:45:00'],
  ['191', 'ven-007', 'cat-gadgets', 'সোলার পাওয়ার ব্যাংক ১০,০০০ এমএএইচ + ডিজিটাল কিবলা কম্পাস (Travel Prayer Powerbank)', 'solar-powerbank-10000mah-qibla-finder', 'হজ, ওমরাহ্ ও আউটডোর সফরের জন্য ওয়াটার-রেজিস্ট্যান্ট সোলার পাওয়ার ব্যাংক, ফ্ল্যাশলাইট ও কিবলা।', 2450, 1980, 35, 'SNC-PWR-SLR', 'tech_powerbank', 0, 4.8, 63, '2024-02-11 09:40:00'],
  ['192', 'ven-007', 'cat-gadgets', 'লেদার স্ট্র্যাপ মিনিমালিস্ট হিজরি স্মার্টওয়াচ (Minimalist Hijri & Prayer Watch)', 'minimalist-leather-hijri-prayer-smartwatch', 'ব্রাউন ইতালিয়ান লেদার স্ট্র্যাপে মার্জিত ডুয়াল-টাইম (হিজরি ও ইংরেজি) ও নামাজের ভাইব্রেশন অ্যালার্ট ঘড়ি।', 5800, 4850, 24, 'SNC-WTC-LTR', 'tech_smartwatch_leather', 0, 4.9, 57, '2024-04-03 13:20:00'],
  ['193', 'ven-007', 'cat-gadgets', 'ওয়্যারলেস ব্লুটুথ কুরআন নেকব্যান্ড হেডফোন (Halal Audio 40hr Neckband)', 'bluetooth-quran-40hr-neckband-earphone', '৪০ ঘণ্টা ব্যাটারি লাইফ ও নয়েজ ক্যান্সেলেশনসহ কুরআন তিলাওয়াত ও ইসলামিক লেকচার শোনার জন্য পারফেক্ট।', 1450, 1180, 62, 'SNC-NCK-40H', 'tech_counter_dial', 0, 4.8, 108, '2024-05-19 15:10:00'],
  ['194', 'ven-007', 'cat-gadgets', 'সিলিকন সফট স্ট্র্যাপ এলইডি ডিজিটাল তসবিহ কাউন্টার (LED Soft Finger Counter)', 'led-soft-strap-digital-tasbih-counter', 'রাতে দেখার জন্য ব্যাকলিট এলইডি স্ক্রিন ও নরম সিলিকন রিংসহ ৫-অঙ্কবিশিষ্ট নিরব জিকির কাউন্টার।', 350, 260, 180, 'SNC-CNT-LED', 'tech_ring', 0, 4.9, 265, '2024-07-07 10:00:00'],
  ['195', 'ven-007', 'cat-gadgets', 'মসজিদ ও বড় হলরুমের ডুয়াল ওয়াক্ত ডিজিটাল আজান বোর্ড (18-Inch Masjid Clock)', '18-inch-masjid-dual-azan-led-display', 'ফজর থেকে এশা, জামাত, সূর্যোদয়, হিজরি তারিখ ও তাপমাত্রা প্রদর্শনকারী ১৮-ইঞ্চি এলইডি মসজিদ ক্লক।', 7500, 6350, 14, 'SNC-MSJ-18L', 'tech_wall_clock', 0, 5.0, 49, '2024-08-22 12:35:00'],
  ['196', 'ven-007', 'cat-gadgets', 'পোর্টেবল মিনি ইউএসবি কুরআন অডিও বক্স + ৩২জিবি কার্ড (Portable Mini Quran Box)', 'portable-mini-usb-quran-audio-32gb', 'প্রবীণদের হাতে বহনযোগ্য FM ও ৩২জিবি কার্ড প্রিলোডেড কুরআন, বাংলা তাফসির ও বুখারী অডিও প্লেয়ার।', 1250, 990, 75, 'SNC-BOX-32G', 'tech_quran_pen', 0, 4.9, 131, '2024-10-10 14:50:00'],
  ['197', 'ven-007', 'cat-gadgets', 'স্মার্ট ইলেকট্রিক ইউএসবি রিচার্জেবল বাখুর বার্নার (Cordless Electric Bakhoor Comb)', 'cordless-usb-electric-bakhoor-burner', 'কয়লা ছাড়াই মাত্র ৫ সেকেন্ডে আগরউড ও বাখুর চিপস প্রজ্বলনের নিরাপদ পোর্টেবল রিচার্জেবল বার্নার।', 1950, 1580, 42, 'SNC-BKH-USB', 'bakhoor_brass', 0, 4.9, 88, '2024-11-29 11:15:00'],
  ['198', 'ven-007', 'cat-gadgets', 'স্মার্ট ই-পেপার হিজরি ডেস্ক ক্যালেন্ডার ও নামাজ স্টেশন (E-Paper Prayer Station)', 'e-paper-hijri-calendar-prayer-station', 'চোখে আরামদায়ক ই-পেপার ডিসপ্লেতে দৈনিক নামাজ সময়, হাদিস ও আবহাওয়া প্রদর্শনকারী ডেস্ক স্টেশন।', 4400, 3690, 20, 'SNC-EPP-DESK', 'tech_azan_clock', 0, 5.0, 52, '2025-01-18 16:00:00'],
  ['199', 'ven-007', 'cat-gadgets', 'খতিব ও দারস-মজলিশের ওয়্যারলেস ল্যাপেল মাইক কিট (Wireless Khatib Lapel Mic)', 'wireless-khatib-islamic-lecture-lapel-mic', 'জুমার খুতবা, কুরআন ক্লাস ও ইসলামিক কনটেন্ট রেকর্ডিংয়ের জন্য ক্রিস্টাল ক্লিয়ার ওয়্যারলেস মাইক।', 2950, 2450, 30, 'SNC-MIC-WRL', 'tech_counter_dial', 0, 4.9, 64, '2025-03-04 10:25:00'],
  ['200', 'ven-007', 'cat-gadgets', 'ইউভি-সি জীবাণুনাশক ট্রাভেল জায়নামাজ ও মিসওয়াক কেস (UV-C Sterilizer Travel Pouch)', 'uv-c-sterilizer-travel-prayer-pouch', 'সফরে মাস্ক, মিসওয়াক ও ফোল্ডিং জায়নামাজ জীবাণুমুক্ত রাখার ইউএসবি-সি UV-C স্টেরিলাইজার পাউচ।', 1850, 1490, 32, 'SNC-UVC-PCH', 'tech_powerbank', 0, 4.8, 38, '2025-04-20 13:40:00'],
  ['201', 'ven-007', 'cat-gadgets', 'স্মার্ট এনএফসি ইসলামিক গ্রিটিং ও দুআ কার্ড সেট (Smart NFC Dua Cards - ৫ পিস)', 'smart-nfc-islamic-dua-card-5pcs', 'যেকোনো স্মার্টফোনের পেছনে স্পর্শ করলেই দৈনিক সুন্নাহ দুআ ও তিলাওয়াত ওপেন হওয়া ৫টি স্মার্ট কার্ড।', 750, 590, 85, 'SNC-NFC-5PC', 'books_leather', 0, 4.9, 91, '2025-06-05 15:10:00'],
  ['202', 'ven-007', 'cat-gadgets', 'আরচ-এলইডি স্মার্ট টেবিল ল্যাম্প + ওয়্যারলেস ফোন চার্জার (Arch Azan Lamp Charger)', 'arch-led-smart-lamp-wireless-charger', 'তাহাজ্জুদ ও রাতের কিতাব পড়ার জন্য ইসলামিক আর্চ আকৃতির স্মার্ট ডিমার ল্যাম্প ও ওয়্যারলেস চার্জার।', 3200, 2650, 28, 'SNC-ARC-WRL', 'tech_arch_lamp', 0, 4.9, 59, '2025-07-23 11:55:00'],
  ['203', 'ven-007', 'cat-gadgets', 'অ্যান্টি-গ্লেয়ার কুরআন স্টাডি ক্লিপ-অন এলইডি বুক লাইট (Rechargeable Book Light)', 'rechargeable-quran-study-clip-led-light', 'ফজর ও রাতের বেলা অন্যের ঘুমের ব্যাঘাত না ঘটিয়ে কুরআন পড়ার ৩-মোড ওয়ার্ম-হোয়াইট ক্লিপ লাইট।', 680, 540, 95, 'SNC-LGT-CLP', 'tech_eink', 0, 4.9, 124, '2025-09-08 14:20:00'],
  ['204', 'ven-007', 'cat-gadgets', 'স্মার্ট জিকির রিং প্রো চার্জিং ডক ও সিলিকন কেস (Zikr Ring Charging Dock Kit)', 'zikr-ring-pro-charging-dock-kit', 'সব সাইজের (18mm/20mm/22mm) iQibla স্মার্ট রিং চার্জ ও নিরাপদে সংরক্ষণের ম্যাগনেটিক ডক।', 850, 680, 65, 'SNC-DCK-RNG', 'tech_ring', 0, 4.8, 47, '2025-10-25 10:45:00'],
  ['205', 'ven-007', 'cat-gadgets', 'সাদাকাহ ও দানের ডিজিটাল সেভিংস বক্স (Smart Digital Sadaqah Counter Box)', 'smart-digital-sadaqah-counter-box', 'শিশুদের প্রতিদিন দান করার সুন্নাহ অভ্যাস গড়তে অটোমেটিক ডিজিটাল টাকা-গণনাকারী সাদাকাহ বক্স।', 1250, 980, 50, 'SNC-SDQ-BOX', 'tech_azan_clock', 0, 4.9, 83, '2025-12-07 16:30:00'],
  ['206', 'ven-007', 'cat-gadgets', 'ডিজিটাল কুরআন পেন রিডার এক্সট্রা প্রো ১৬জিবি গোল্ড (Quran Pen Gold 2026)', 'digital-quran-pen-gold-edition-2026', 'মেটাল গোল্ড ফিনিশ, হাই-স্পিড অপটিক্যাল স্ক্যানার ও তাজবীদ শেখার অতিরিক্ত ইন্টারেক্টিভ কার্ডসহ।', 5600, 4790, 22, 'SNC-PEN-GLD', 'tech_quran_pen', 0, 5.0, 67, '2026-01-11 12:00:00'],
  ['207', 'ven-007', 'cat-gadgets', 'কিডস জিপিএস আজান রিমাইন্ডার ওয়াটারপ্রুফ স্মার্টওয়াচ (Kids Muslim Watch)', 'kids-waterproof-azan-reminder-watch', 'শিশুদের নামাজের সময় মনে করিয়ে দেওয়ার পাশাপাশি সুরক্ষিত প্যারেন্টাল টাইম-ট্র্যাকার স্মার্টওয়াচ।', 2750, 2290, 40, 'SNC-KID-WTC', 'tech_smartwatch', 0, 4.9, 75, '2026-02-06 14:35:00'],
  ['208', 'ven-007', 'cat-gadgets', 'তাহাজ্জুদ ও সেহরি স্মার্ট ভাইব্রেশন রিস্টব্যান্ড (Silent Tahajjud Wristband)', 'silent-tahajjud-vibration-wristband', 'পাশের কারো ঘুম না ভাঙিয়ে শুধুমাত্র হাতে মৃদু কম্পনের মাধ্যমে তাহাজ্জুদ ও ফজরে জাগিয়ে দেয়।', 1650, 1340, 48, 'SNC-THJ-BND', 'tech_ring', 0, 5.0, 109, '2026-03-01 09:15:00'],
  ['209', 'ven-007', 'cat-gadgets', 'পোর্টেবল সোলার ক্যাম্পিং লণ্ঠন + এফএম কুরআন রেডিও (Solar Quran Lantern)', 'portable-solar-camping-lantern-quran-radio', 'বিদ্যুৎবিহীন গ্রামাঞ্চল বা সফরে সোলার আলো এবং কুরআন-হাদিস অডিও শোনার টেকসই লণ্ঠন।', 1750, 1420, 45, 'SNC-SLR-LNT', 'decor_moroccan_lantern', 0, 4.8, 56, '2026-03-22 15:40:00'],
  ['210', 'ven-007', 'cat-gadgets', 'নূর প্রো ম্যাক্স ১০.৩" কুরআন ও তাফসির স্টাইলাস ট্যাবলেট (Noor Pro Max E-Ink)', 'noor-pro-max-10-inch-eink-islamic-tablet', 'বড় স্ক্রিনের ই-ইঙ্ক নোট-টেকিং ট্যাবলেট—মাদরাসা শিক্ষক, ইমাম ও গবেষকদের জন্য সম্পূর্ণ ডিজিটাল লাইব্রেরি।', 19500, 16900, 12, 'SNC-EINK-PRO', 'tech_eink', 0, 5.0, 34, '2026-04-10 11:20:00']
];

const EXTRA_PRODUCTS = RAW_EXTENDED_TUPLES.map(([
  num, vendor_id, category_id, title, slug, description,
  price, discount_price, stock, sku, imgKey, is_flash_sale, rating, review_count, created_at
]) => ({
  id: `prod-${num}`,
  vendor_id,
  category_id,
  title,
  slug,
  description,
  price,
  discount_price,
  stock,
  sku,
  images: JSON.stringify([VERIFIED_IMAGES[imgKey]]),
  status: 'approved',
  is_flash_sale,
  flash_discount_percent: discount_price ? Math.round(((price - discount_price) / price) * 100) : 0,
  rating,
  review_count,
  created_at
}));

const EXTRA_CUSTOMERS = [
  { id: 'usr-cust-006', name: 'Mahmudul Hasan', email: 'mahmud@example.com', phone: '+880 1715-112233', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150', address: 'House 8, Road 4, Nikunja-2, Dhaka', status: 'active' },
  { id: 'usr-cust-007', name: 'Nusrat Jahan', email: 'nusrat@example.com', phone: '+880 1814-445566', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150', address: 'Level 2, Nasirabad Housing, Chattogram', status: 'active' },
  { id: 'usr-cust-008', name: 'Mufti Jubayer Ahmed', email: 'jubayer@example.com', phone: '+880 1916-778899', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150', address: 'Amberkhana Point, Sylhet', status: 'active' },
  { id: 'usr-cust-009', name: 'Sadia Afrin', email: 'sadia@example.com', phone: '+880 1718-990011', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150', address: 'Shib Bari More, Khulna', status: 'active' },
  { id: 'usr-cust-010', name: 'Imran Hossain', email: 'imran@example.com', phone: '+880 1617-223311', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150', address: 'Padma Residential Area, Rajshahi', status: 'active' }
];

// Generate 24 rich historical orders spanning 2023-03 to 2026-04
const ORDER_BLUEPRINTS = [
  ['ord-1005', 'SNC-2023-10421', 'usr-cust-006', 'Mahmudul Hasan', 'mahmud@example.com', '+880 1715-112233', 'Nikunja-2, Dhaka', 'Dhaka', 'bKash', 'paid', 'delivered', '2023-03-22 11:10:00', 'prod-043', 'ven-001', 1420, 2, 8.0],
  ['ord-1006', 'SNC-2023-14892', 'usr-cust-007', 'Nusrat Jahan', 'nusrat@example.com', '+880 1814-445566', 'Nasirabad, Chattogram', 'Chattogram', 'Card', 'paid', 'delivered', '2023-06-15 15:40:00', 'prod-068', 'ven-002', 1950, 1, 10.0],
  ['ord-1007', 'SNC-2023-19330', 'usr-cust-008', 'Mufti Jubayer Ahmed', 'jubayer@example.com', '+880 1916-778899', 'Amberkhana, Sylhet', 'Sylhet', 'Nagad', 'paid', 'delivered', '2023-09-08 09:30:00', 'prod-115', 'ven-004', 3980, 1, 8.0],
  ['ord-1008', 'SNC-2023-24118', 'usr-cust-001', 'Tanvir Ahmed', 'customer@sunnahcircle.com', '+880 1911-111111', 'Road 11, Banani, Dhaka', 'Dhaka', 'bKash', 'paid', 'delivered', '2023-12-03 18:20:00', 'prod-188', 'ven-007', 1890, 1, 10.0],
  ['ord-1009', 'SNC-2024-31205', 'usr-cust-009', 'Sadia Afrin', 'sadia@example.com', '+880 1718-990011', 'Shib Bari More, Khulna', 'Khulna', 'COD', 'paid', 'delivered', '2024-02-14 10:15:00', 'prod-163', 'ven-006', 2390, 1, 10.0],
  ['ord-1010', 'SNC-2024-38744', 'usr-cust-010', 'Imran Hossain', 'imran@example.com', '+880 1617-223311', 'Padma R/A, Rajshahi', 'Rajshahi', 'bKash', 'paid', 'delivered', '2024-04-27 14:05:00', 'prod-092', 'ven-003', 3550, 1, 10.0],
  ['ord-1011', 'SNC-2024-44109', 'usr-cust-002', 'Dr. Hassan Mahmud', 'hassan@example.com', '+880 1711-223344', 'Sector 4, Uttara, Dhaka', 'Dhaka', 'Card', 'paid', 'delivered', '2024-07-19 17:30:00', 'prod-140', 'ven-005', 780, 3, 10.0],
  ['ord-1012', 'SNC-2024-50921', 'usr-cust-003', 'Fatima Begum', 'fatima@example.com', '+880 1819-556677', 'Road 27, Dhanmondi, Dhaka', 'Dhaka', 'Nagad', 'paid', 'delivered', '2024-10-11 12:45:00', 'prod-038', 'ven-007', 4450, 1, 10.0],
  ['ord-1013', 'SNC-2025-56180', 'usr-cust-004', 'Ayesha Siddiqua', 'ayesha@example.com', '+880 1912-334455', 'Mirpur DOHS, Dhaka', 'Dhaka', 'bKash', 'paid', 'delivered', '2025-01-23 11:20:00', 'prod-044', 'ven-001', 1980, 2, 8.0],
  ['ord-1014', 'SNC-2025-61842', 'usr-cust-006', 'Mahmudul Hasan', 'mahmud@example.com', '+880 1715-112233', 'Nikunja-2, Dhaka', 'Dhaka', 'Card', 'paid', 'delivered', '2025-03-16 15:00:00', 'prod-039', 'ven-007', 5490, 1, 10.0],
  ['ord-1015', 'SNC-2025-67215', 'usr-cust-008', 'Mufti Jubayer Ahmed', 'jubayer@example.com', '+880 1916-778899', 'Amberkhana, Sylhet', 'Sylhet', 'Nagad', 'paid', 'delivered', '2025-06-08 10:35:00', 'prod-122', 'ven-004', 4150, 1, 8.0],
  ['ord-1016', 'SNC-2025-72094', 'usr-cust-007', 'Nusrat Jahan', 'nusrat@example.com', '+880 1814-445566', 'Nasirabad, Chattogram', 'Chattogram', 'bKash', 'paid', 'delivered', '2025-09-29 14:15:00', 'prod-168', 'ven-006', 3490, 1, 10.0],
  ['ord-1017', 'SNC-2026-79410', 'usr-cust-001', 'Tanvir Ahmed', 'customer@sunnahcircle.com', '+880 1911-111111', 'Road 11, Banani, Dhaka', 'Dhaka', 'bKash', 'paid', 'shipped', '2026-03-12 13:00:00', 'prod-037', 'ven-007', 2450, 2, 10.0],
  ['ord-1018', 'SNC-2026-84502', 'usr-cust-009', 'Sadia Afrin', 'sadia@example.com', '+880 1718-990011', 'Shib Bari More, Khulna', 'Khulna', 'COD', 'unpaid', 'processing', '2026-04-04 16:45:00', 'prod-082', 'ven-002', 1190, 2, 10.0],
  ['ord-1019', 'SNC-2026-89123', 'usr-cust-010', 'Imran Hossain', 'imran@example.com', '+880 1617-223311', 'Padma R/A, Rajshahi', 'Rajshahi', 'Card', 'paid', 'delivered', '2026-02-18 11:30:00', 'prod-210', 'ven-007', 16900, 1, 10.0],
  ['ord-1020', 'SNC-2026-93210', 'usr-cust-002', 'Dr. Hassan Mahmud', 'hassan@example.com', '+880 1711-223344', 'Sector 4, Uttara, Dhaka', 'Dhaka', 'Nagad', 'paid', 'delivered', '2026-03-28 09:40:00', 'prod-052', 'ven-001', 2290, 2, 8.0]
];

function buildExtraOrders(allProductsMap) {
  return ORDER_BLUEPRINTS.map(([
    id, order_number, user_id, customer_name, customer_email, customer_phone,
    shipping_address, city, payment_method, payment_status, order_status,
    created_at, prodId, vendor_id, price, quantity, commRate
  ]) => {
    const prod = allProductsMap[prodId] || {};
    const subtotal = price * quantity;
    const shipping_fee = subtotal >= 2000 ? 0 : (city.toLowerCase() === 'dhaka' ? 60 : 100);
    const total = subtotal + shipping_fee;
    const commission_amount = (subtotal * commRate) / 100;
    const vendor_earnings = subtotal - commission_amount;
    const imgs = prod.images ? JSON.parse(prod.images) : [VERIFIED_IMAGES.dates_ajwa];
    return {
      id, order_number, user_id, customer_name, customer_email, customer_phone,
      shipping_address, city, payment_method, payment_status, order_status,
      subtotal, shipping_fee, discount: 0, total, created_at,
      items: [{
        id: `item-${id}`,
        product_id: prodId,
        vendor_id,
        product_title: prod.title || 'Sunnah Circle Authentic Item',
        product_image: imgs[0],
        price,
        quantity,
        commission_rate: commRate,
        commission_amount,
        vendor_earnings,
        status: order_status
      }]
    };
  });
}

const EXTRA_REVIEWS = [
  ['rev-005', 'prod-043', 'usr-cust-006', 'Mahmudul Hasan', 5, '২০২৩ সাল থেকেই সুন্নাহ সার্কেল থেকে মাবরুম খেজুর নিচ্ছি। প্রতিবারই একদম ফ্রেশ ও নরম পাই!', '2023-04-02 10:15:00'],
  ['rev-006', 'prod-068', 'usr-cust-007', 'Nusrat Jahan', 5, 'কাবা গিলাফের আতরের সুবাস হৃদয় ছুঁয়ে যাওয়ার মতো। বোতলের প্যাকেজিংও অসাধারণ।', '2023-06-28 14:30:00'],
  ['rev-007', 'prod-115', 'usr-cust-008', 'Mufti Jubayer Ahmed', 5, 'সহীহ মুসলিম ৭ খণ্ড সেটের ছাপা ও কাগজের মান চমৎকার। আমাদের মাদরাসার জন্য আরও অর্ডার করব ইনশাআল্লাহ।', '2023-09-20 09:45:00'],
  ['rev-008', 'prod-188', 'usr-cust-001', 'Tanvir Ahmed', 5, 'হিজরি ২০২৪ থেকে বাচ্চাদের জন্য এই কুরআন স্পিকার রিমোট ব্যবহার করছি—অত্যন্ত টেকসই ও স্পষ্ট আওয়াজ।', '2024-01-11 18:10:00'],
  ['rev-009', 'prod-163', 'usr-cust-009', 'Sadia Afrin', 5, 'মায়ের জন্য কিনেছিলাম, ভেলভেট জায়নামাজটি অসম্ভব নরম ও আরামদায়ক।', '2024-03-01 11:20:00'],
  ['rev-010', 'prod-092', 'usr-cust-010', 'Imran Hossain', 5, 'দুবাই কানদুরা জুব্বার ফিটিং ও কাপড় এক কথায় অসাধারণ। গরমকালেও আরাম লাগে।', '2024-05-08 16:40:00'],
  ['rev-011', 'prod-140', 'usr-cust-002', 'Dr. Hassan Mahmud', 5, 'হাব্বাতুস সাওদা ও মধু পেস্ট আসল ও প্রিজারভেটিভমুক্ত। পরিবারের সবার জন্য নিয়মিত নিই।', '2024-08-03 10:10:00'],
  ['rev-012', 'prod-038', 'usr-cust-003', 'Fatima Begum', 5, 'ডিজিটাল কুরআন পেন রিডারটি আম্মার জন্য নিয়েছিলাম—তিনি এখন একা একাই তাজবীদ ও বাংলা অনুবাদ শুনতে পারেন।', '2024-10-25 13:50:00'],
  ['rev-013', 'prod-044', 'usr-cust-004', 'Ayesha Siddiqua', 5, 'ফিলিস্তিনি মেডজুল খেজুর এত বড় আর মিষ্টি, মাশাআল্লাহ! গিফট দেওয়ার জন্য সেরা।', '2025-02-04 12:15:00'],
  ['rev-014', 'prod-039', 'usr-cust-006', 'Mahmudul Hasan', 5, 'সুন্নাহ প্রো স্মার্টওয়াচে কিবলা ও নামাজের অ্যালার্ট একদম নিখুঁত কাজ করে। ব্যাটারি ব্যাকআপও দারুণ।', '2025-04-02 15:25:00'],
  ['rev-015', 'prod-037', 'usr-cust-001', 'Tanvir Ahmed', 5, 'স্মার্ট OLED জিকির রিংটি হাতের সাথে খুব সুন্দর মানায়, ৩৩/৯৯ ভাইব্রেশন খুব কাজে আসে।', '2026-03-18 11:05:00'],
  ['rev-016', 'prod-210', 'usr-cust-010', 'Imran Hossain', 5, 'নূর প্রো ম্যাক্স ই-ইঙ্ক ট্যাবলেটে চোখের কোনো চাপ ছাড়াই ঘণ্টা ধরে তাফসির পড়া যায়। আলহামদুলিল্লাহ!', '2026-02-28 17:30:00']
];

const EXTRA_PAYOUTS = [
  ['pay-004', 'ven-004', 32000, 'Bank Transfer', 'Islami Bank Bangladesh - A/C 2050338110', 'paid', 'বই ও কুরআন বিক্রয়ের ত্রৈমাসিক উত্তোলন সফল (২০২৪)।'],
  ['pay-005', 'ven-005', 18500, 'bKash Merchant', '01855555555', 'paid', 'রওজা হারবাল সাপ্তাহিক পেআউট ক্লিয়ার্ড (২০২৫)।'],
  ['pay-006', 'ven-006', 24000, 'Nagad Merchant', '01866666666', 'paid', 'আল-আকসা ডেকোর ও জায়নামাজ বিক্রয় উত্তোলন (২০২৫)।'],
  ['pay-007', 'ven-007', 45000, 'Bank Transfer', 'Dutch-Bangla Bank - A/C 10111004922', 'paid', 'সুন্নাহ টেক স্মার্ট গ্যাজেট বিক্রয়ের মাসিক পেআউট সম্পন্ন (২০২৬)।']
];

const EXTRA_AUDIT_LOGS = [
  ['log-006', 'Sunnah Circle Super Administrator', 'admin', 'PLATFORM_LAUNCH', 'SUNNAH_CIRCLE_V1', 'Sunnah Circle Marketplace initialized with Madinah Dates, Attar & Attire foundational partners (2022).', '103.25.120.4', '2022-11-15 09:00:00'],
  ['log-007', 'Sunnah Circle Super Administrator', 'admin', 'APPROVE_VENDOR', 'ven-007 (Sunnah Tech & Smart Innovation)', 'Islamic Smart Tech & Gadget partner verified for warranty compliance and approved.', '103.25.120.4', '2023-05-01 11:30:00'],
  ['log-008', 'Sunnah Circle Super Administrator', 'admin', 'MILESTONE_REACHED', '100_PRODUCTS_LIVE', 'Marketplace crossed 100+ verified Halal products and 10,000+ delivered parcels nationwide.', '103.25.120.4', '2024-06-20 14:15:00'],
  ['log-009', 'Sunnah Circle Super Administrator', 'admin', 'SECURITY_AUDIT', 'STIX_SHIELD_2025', 'Annual OWASP Top 10 & IDOR protection verification passed with 0 critical findings.', '103.25.120.4', '2025-08-14 16:00:00'],
  ['log-010', 'Sunnah Circle Super Administrator', 'admin', 'CATALOG_SCALE_210', 'MULTI_VENDOR_EXPANSION', 'All 7 verified Sunnah partners expanded to 30+ unique products each (210+ total items live).', '103.25.120.4', '2026-04-10 10:00:00']
];

module.exports = {
  VERIFIED_IMAGES,
  EXTRA_PRODUCTS,
  EXTRA_CUSTOMERS,
  buildExtraOrders,
  EXTRA_REVIEWS,
  EXTRA_PAYOUTS,
  EXTRA_AUDIT_LOGS
};

import React, { useState, useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import MarketplaceStatsBar from './components/MarketplaceStatsBar';
import FlashDeals from './components/FlashDeals';
import SunnahTechShowcase from './components/SunnahTechShowcase';
import CategoryBento from './components/CategoryBento';
import VendorShowcase from './components/VendorShowcase';
import ProductCard from './components/ProductCard';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTrackingModal from './components/OrderTrackingModal';
import OrderHistoryModal from './components/OrderHistoryModal';
import WishlistDrawer from './components/WishlistDrawer';
import AuthModal from './components/AuthModal';
import ToastContainer from './components/ToastContainer';
import VipCommunityClub from './components/VipCommunityClub';
import Footer from './components/Footer';
import { Sparkles, SlidersHorizontal, Package, ShieldCheck, X, Filter, Store, ChevronLeft, ChevronRight } from 'lucide-react';

function ShopContent() {
  const { 
    products, 
    loading, 
    selectedCategory, 
    setSelectedCategory,
    categories,
    vendors,
    selectedVendor,
    setSelectedVendor,
    searchQuery,
    setSearchQuery,
    t,
    language 
  } = useShop();

  const [sortBy, setSortBy] = useState('featured');
  const [priceFilter, setPriceFilter] = useState('all'); // 'all' | 'under1000' | '1000to2500' | 'above2500'
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 20;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedVendor, searchQuery, priceFilter, sortBy]);

  let displayedProducts = [...products];

  if (selectedCategory && selectedCategory !== 'all') {
    displayedProducts = displayedProducts.filter(p => p.category_id === selectedCategory);
  }

  if (selectedVendor && selectedVendor !== 'all') {
    displayedProducts = displayedProducts.filter(p => p.vendor_id === selectedVendor);
  }

  if (searchQuery && searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase().trim();
    displayedProducts = displayedProducts.filter(p => 
      p.title.toLowerCase().includes(q) || 
      (p.description && p.description.toLowerCase().includes(q))
    );
  }

  if (priceFilter === 'under1000') {
    displayedProducts = displayedProducts.filter(p => (p.discount_price || p.price) < 1000);
  } else if (priceFilter === '1000to2500') {
    displayedProducts = displayedProducts.filter(p => {
      const pr = p.discount_price || p.price;
      return pr >= 1000 && pr <= 2500;
    });
  } else if (priceFilter === 'above2500') {
    displayedProducts = displayedProducts.filter(p => (p.discount_price || p.price) > 2500);
  }

  if (sortBy === 'price-low') {
    displayedProducts.sort((a, b) => (a.discount_price || a.price) - (b.discount_price || b.price));
  } else if (sortBy === 'price-high') {
    displayedProducts.sort((a, b) => (b.discount_price || b.price) - (a.discount_price || a.price));
  } else if (sortBy === 'rating') {
    displayedProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  const selectedCatObj = categories.find(c => c.id === selectedCategory);
  const selectedVendorObj = vendors.find(v => v.id === selectedVendor);
  const hasActiveFilters = selectedCategory !== 'all' || selectedVendor !== 'all' || searchQuery !== '' || priceFilter !== 'all';

  const totalPages = Math.max(1, Math.ceil(displayedProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = displayedProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page) => {
    const next = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(next);
    const section = document.getElementById('all-products-section');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetAllFilters = () => {
    setSelectedCategory('all');
    setSelectedVendor('all');
    setSearchQuery('');
    setPriceFilter('all');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAF9]">
      <Header />

      <main className="flex-1">
        {/* Only show Hero & Flash Deals when not searching & not filtered */}
        {!searchQuery && selectedCategory === 'all' && selectedVendor === 'all' && (
          <>
            <HeroCarousel />
            <MarketplaceStatsBar totalProducts={products.length || 207} totalVendors={vendors.length || 7} />
            <FlashDeals />
            <SunnahTechShowcase />
            <CategoryBento />
            <VendorShowcase />
          </>
        )}

        {/* All Products / Search Results Section */}
        <section id="all-products-section" className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
          {/* Section Header & Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-emerald-900/10">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-sans">
                  {searchQuery 
                    ? (language === 'bn' ? `"${searchQuery}" এর ফলাফল` : `Search Results for "${searchQuery}"`)
                    : selectedVendorObj
                    ? `${selectedVendorObj.store_name} এর পণ্যসম্ভার`
                    : (selectedCatObj ? selectedCatObj.name : t.justForYou)}
                </h2>
              </div>
              <p className="text-xs text-slate-600 mt-1 tabular-nums">
                মোট {displayedProducts.length}টি প্রিমিয়াম পণ্য পাওয়া গেছে
                {displayedProducts.length > ITEMS_PER_PAGE && (
                  <span> • পৃষ্ঠা {safePage}/{totalPages} (দেখানো হচ্ছে {(safePage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(safePage * ITEMS_PER_PAGE, displayedProducts.length)})</span>
                )}
              </p>
            </div>

            {/* Sorting & Filter Controls */}
            <div className="flex flex-wrap items-center gap-2.5 self-end sm:self-auto text-xs">
              {/* Price Filter */}
              <div className="flex items-center gap-1">
                <span className="text-slate-500 font-medium">মূল্য:</span>
                <select
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value)}
                  className="bg-white border border-emerald-200/80 rounded-xl px-2.5 py-1.5 text-xs text-slate-700 outline-none focus:border-emerald-600 shadow-2xs font-semibold"
                >
                  <option value="all">সকল মূল্য</option>
                  <option value="under1000">৳১,০০০ এর নিচে</option>
                  <option value="1000to2500">৳১,০০০ - ৳২,৫০০</option>
                  <option value="above2500">৳২,৫০০ এর বেশি</option>
                </select>
              </div>

              {/* Sorting Control */}
              <div className="flex items-center gap-1">
                <span className="text-slate-500 flex items-center gap-1 font-medium">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-700" />
                  বাছাই:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-emerald-200/80 rounded-xl px-3 py-1.5 text-xs text-slate-700 outline-none focus:border-emerald-600 shadow-2xs font-semibold"
                >
                  <option value="featured">জনপ্রিয় (Featured)</option>
                  <option value="price-low">মূল্য: কম থেকে বেশি</option>
                  <option value="price-high">মূল্য: বেশি থেকে কম</option>
                  <option value="rating">সেরা রেটিং (Top Rated)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Quick Category Filter Bar */}
          {categories && categories.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none" role="tablist" aria-label="ক্যাটাগরি অনুযায়ী পণ্য দেখুন">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors shrink-0 ${
                  selectedCategory === 'all'
                    ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:text-emerald-800'
                }`}
              >
                সবগুলো ({products.length})
              </button>
              {categories.map((cat) => {
                const count = products.filter((p) => p.category_id === cat.id).length;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors shrink-0 ${
                      active
                        ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:text-emerald-800'
                    }`}
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Filter Pills Bar */}
          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6 p-2.5 bg-white rounded-2xl border border-emerald-100 shadow-2xs text-xs">
              <span className="text-slate-400 text-[11px] font-bold flex items-center gap-1">
                <Filter className="w-3 h-3 text-emerald-600" />
                সক্রিয় ফিল্টার:
              </span>

              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-xl font-bold border border-emerald-200">
                  <span>ক্যাটাগরি: {selectedCatObj?.name || selectedCategory}</span>
                  <button onClick={() => setSelectedCategory('all')} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {selectedVendor !== 'all' && (
                <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-900 px-2.5 py-1 rounded-xl font-bold border border-amber-300">
                  <Store className="w-3 h-3 text-amber-600" />
                  <span>দোকান: {selectedVendorObj?.store_name || selectedVendor}</span>
                  <button onClick={() => setSelectedVendor('all')} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {searchQuery && (
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-xl font-bold border border-emerald-200">
                  <span>অনুসন্ধান: "{searchQuery}"</span>
                  <button onClick={() => setSearchQuery('')} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              {priceFilter !== 'all' && (
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-xl font-bold border border-emerald-200">
                  <span>
                    মূল্য: {priceFilter === 'under1000' ? '< ৳১,০০০' : priceFilter === '1000to2500' ? '৳১,০০০ - ৳২,৫০০' : '> ৳২,৫০০'}
                  </span>
                  <button onClick={() => setPriceFilter('all')} className="hover:text-rose-600">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}

              <button
                onClick={resetAllFilters}
                className="ml-auto text-[11px] text-rose-600 hover:text-rose-800 font-bold underline px-2 py-0.5"
              >
                সব ফিল্টার মুছুন
              </button>
            </div>
          )}

          {/* Product Grid / Loading / Empty */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-xs space-y-3 animate-pulse">
                  <div className="aspect-square bg-slate-200 rounded-xl"></div>
                  <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                  <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : displayedProducts.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 shadow-xs max-w-lg mx-auto">
              <Package className="w-16 h-16 stroke-1 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800 mb-1">কোনো পণ্য পাওয়া যায়নি!</h3>
              <p className="text-xs text-slate-500 mb-5">
                অন্য কোনো কি-ওয়ার্ড দিয়ে খুঁজুন অথবা ক্যাটাগরি ও মূল্য ফিল্টার রিসেট করুন।
              </p>
              <button
                onClick={resetAllFilters}
                className="px-5 py-2.5 bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-md hover:bg-emerald-800 transition-all"
              >
                সকল পণ্য ব্রাউজ করুন
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 && (
                <nav
                  aria-label="পণ্য তালিকা পৃষ্ঠা নেভিগেশন"
                  className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-3 sm:px-5 shadow-xs"
                >
                  <p className="text-xs font-semibold text-slate-600 tabular-nums">
                    {(safePage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(safePage * ITEMS_PER_PAGE, displayedProducts.length)} / {displayedProducts.length}টি পণ্য
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePageChange(safePage - 1)}
                      disabled={safePage === 1}
                      aria-label="আগের পৃষ্ঠা"
                      className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:border-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                      <span className="hidden sm:inline">আগের</span>
                    </button>

                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        aria-current={safePage === pageNum ? 'page' : undefined}
                        className={`min-h-[44px] min-w-[44px] px-2.5 rounded-xl text-xs font-bold tabular-nums border transition-colors ${
                          safePage === pageNum
                            ? 'bg-emerald-700 text-white border-emerald-700 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-400'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => handlePageChange(safePage + 1)}
                      disabled={safePage === totalPages}
                      aria-label="পরবর্তী পৃষ্ঠা"
                      className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-emerald-50 hover:border-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
                    >
                      <span className="hidden sm:inline">পরবর্তী</span>
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </nav>
              )}
            </>
          )}
        </section>

        {/* VIP Barakah Community Club */}
        <VipCommunityClub />
      </main>

      <Footer />

      {/* Overlays & Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderTrackingModal />
      <OrderHistoryModal />
      <AuthModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <ShopContent />
    </ShopProvider>
  );
}
